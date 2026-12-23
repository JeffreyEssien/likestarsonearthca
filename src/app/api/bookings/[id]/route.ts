import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { mutateDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";
import { mockCloverRefund } from "@/server/services/checkout";
import { sendEmail } from "@/server/services/mailer";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ success?: boolean; cancelPolicy?: Record<string, unknown> }>(
      `bookings/cancel/${encodeURIComponent(id)}`,
      { method: "POST" }
    );
    if (!res.ok) {
      return NextResponse.json({ error: res.error || "Unable to cancel booking." }, { status: res.status || 400 });
    }
    return NextResponse.json({ ok: true, refundNote: "Booking cancelled in test database.", ...res.data });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const result = await mutateDb(async (db) => {
    const booking = db.bookings.find((b) => b.id === id && b.userId === user.id);
    if (!booking) return null;

    booking.status = "cancelled";
    if (booking.slotId) {
      const slot = db.slots.find((s) => s.id === booking.slotId);
      if (slot) slot.bookedCount = Math.max(0, slot.bookedCount - booking.participants);
    }

    let refundNote = "Booking cancelled.";
    const dbUser = db.users.find((u) => u.id === user.id);

    if (booking.paymentMethod === "credit" && dbUser) {
      dbUser.playCredits += booking.participants;
      refundNote = `Returned ${booking.participants} Play Credit(s) to your account.`;
    } else if (booking.paymentMethod === "card" && booking.total > 0) {
      const ref = await mockCloverRefund(booking.id, booking.total);
      refundNote = `Clover refund (${ref.refundId}) queued for $${booking.total.toFixed(2)}.`;
    }

    return { booking, refundNote, playCredits: dbUser?.playCredits ?? 0 };
  });

  if (!result) return NextResponse.json({ error: "Booking not found." }, { status: 404 });

  await sendEmail({
    to: user.email,
    subject: `Booking Cancelled: ${result.booking.title}`,
    body: `Your reservation for ${result.booking.dateLabel} at ${result.booking.timeLabel} was cancelled. ${result.refundNote}`,
  });

  return NextResponse.json(result);
}

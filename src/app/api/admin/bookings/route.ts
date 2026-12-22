import { NextResponse } from "next/server";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, recordAudit, recordMail } from "@/server/db/adminStore";
import { mutateDb, readDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const appDb = await readDb();
  return NextResponse.json({ bookings: appDb.bookings });
}

export async function PATCH(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    id?: string;
    action?: "mark_paid" | "confirm" | "complete" | "cancel" | "resend";
  };
  if (!body.id || !body.action) {
    return NextResponse.json({ error: "Booking ID and action required." }, { status: 400 });
  }

  if (isPhpApiEnabled() && body.action === "resend") {
    const res = await phpFetch(`bookings/${encodeURIComponent(body.id)}/resend-confirmation`, { method: "POST" });
    if (!res.ok) return NextResponse.json({ error: res.error || "Resend failed." }, { status: res.status || 400 });
    return NextResponse.json({ ok: true });
  }

  let restoredCredits = 0;
  const updated = await mutateDb((appDb) => {
    const b = appDb.bookings.find((x) => x.id === body.id);
    if (!b) return null;

    if (body.action === "mark_paid") {
      b.status = "current";
      b.paymentMethod = "card";
      b.paymentLabel = `Paid at venue · $${b.total.toFixed(2)}`;
    } else if (body.action === "confirm") {
      b.status = "current";
    } else if (body.action === "complete") {
      b.status = "past";
    } else if (body.action === "cancel") {
      if (b.status !== "cancelled") {
        b.status = "cancelled";
        if (b.slotId) {
          const slot = appDb.slots.find((s) => s.id === b.slotId);
          if (slot) slot.bookedCount = Math.max(0, slot.bookedCount - b.participants);
        }
        if (b.paymentMethod === "credit" && b.userId) {
          const u = appDb.users.find((x) => x.id === b.userId);
          if (u) {
            u.playCredits += b.participants;
            restoredCredits = b.participants;
          }
        }
      }
    }
    return b;
  });

  if (!updated) return NextResponse.json({ error: "Booking not found." }, { status: 404 });

  await mutateAdminDb((adminDb) => {
    if (body.action === "resend") {
      recordMail(adminDb, {
        kind: "booking_confirmed",
        recipient: updated.contactEmail,
        subject: `Booking Confirmation: ${updated.title} (${updated.dateLabel})`,
        ok: true,
        error: "",
      });
    }
    if (restoredCredits > 0) {
      adminDb.ledger.unshift({
        id: `led_${Date.now().toString(36)}`,
        userId: updated.userId || "guest",
        userName: updated.contactName,
        kind: "bundle",
        action: "restored",
        delta: restoredCredits,
        note: `Cancelled booking ${updated.id} · +${restoredCredits} credit restored`,
        createdAt: "Just now",
      });
    }
    recordAudit(adminDb, {
      actor: actor.name,
      actorRole: actor.role,
      category: body.action === "mark_paid" || body.action === "cancel" ? "money" : "record",
      action: `booking_${body.action}`,
      target: `${updated.contactName} · ${updated.id}`,
      detail:
        restoredCredits > 0
          ? `Cancelled · +${restoredCredits} Play Credit restored`
          : `Action "${body.action}" applied to ${updated.title}`,
      source: "Admin Portal",
    });
  });

  return NextResponse.json({ booking: updated });
}

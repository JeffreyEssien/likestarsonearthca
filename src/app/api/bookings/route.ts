import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { makeId, mutateDb, readDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";
import { mapPhpBookings } from "@/server/phpMappers";
import { calculateBookingPrice, mockCloverCharge } from "@/server/services/checkout";
import { sendEmail } from "@/server/services/mailer";

const UNIT_PRICE_MAP: Record<string, number> = {
  "50 min": 18,
  "90 min": 25,
  "120 min": 32,
  "Weekly session": 25,
};

export async function GET() {
  if (isPhpApiEnabled()) {
    const res = await phpFetch<Array<Record<string, unknown>>>("bookings");
    if (!res.ok) return NextResponse.json({ error: res.error || "Unauthorized" }, { status: res.status || 401 });
    return NextResponse.json({ bookings: mapPhpBookings(Array.isArray(res.data) ? res.data : []) });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await readDb();
  const bookings = db.bookings
    .filter((b) => b.userId === user.id)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return NextResponse.json({ bookings });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();

  try {
    const body = (await request.json()) as {
      programId?: string;
      title?: string;
      durationLabel?: string;
      dateLabel?: string;
      timeLabel?: string;
      participants?: number;
      contactName?: string;
      contactEmail?: string;
      contactPhone?: string;
      sensoryNotes?: string;
    };

    const programId = body.programId || "sensory-play";
    const durationLabel = body.durationLabel || "90 min";
    const dateLabel = body.dateLabel || "Tue 22 Dec 2026";
    const timeLabel = body.timeLabel || "9:00 AM";
    const participants = Math.max(1, Math.min(6, Number(body.participants || 1)));
    const contactName = body.contactName?.trim() || user?.fullName || "Guest Family";
    const contactEmail = body.contactEmail?.trim() || user?.email || "";

    if (!contactEmail) {
      return NextResponse.json({ error: "Contact email is required." }, { status: 400 });
    }

    if (isPhpApiEnabled()) {
      const sessRes = await phpFetch<Array<Record<string, unknown>>>("sessions", { token: null });
      const sessions = Array.isArray(sessRes.data) ? sessRes.data : [];
      const phpProg = programId === "enrichment-club" ? "enrichment" : programId === "therapeutic-support" ? "supported-care" : "sensory-play";
      const match = sessions.find((s) => String(s.program) === phpProg) || sessions[0];
      if (!match) {
        return NextResponse.json({ error: "No active sessions available in test database." }, { status: 400 });
      }
      const digits = (body.contactPhone || "").replace(/\D/g, "");
      const emergencyContact = digits.length >= 10 ? `${contactName} ${body.contactPhone}` : `${contactName} (902) 412-9400`;
      const playMinutes = durationLabel.includes("50") ? 50 : durationLabel.includes("120") ? 120 : 90;
      const phpRes = await phpFetch<{ booking?: Record<string, unknown> }>("bookings", {
        method: "POST",
        body: {
          sessionId: Number(match.id),
          userName: contactName,
          userEmail: contactEmail,
          emergencyContact,
          specialNeeds: body.sensoryNotes?.trim() || "",
          participantCount: participants,
          playMinutes,
          payInPerson: true,
        },
      });
      if (!phpRes.ok || !phpRes.data?.booking) {
        return NextResponse.json({ error: phpRes.error || "Please sign in first to book on the test database." }, { status: phpRes.status || 400 });
      }
      const mapped = mapPhpBookings([phpRes.data.booking])[0];
      return NextResponse.json({ booking: mapped, receipt: { id: `BKG-${mapped.id}`, amount: mapped.paymentLabel, date: mapped.dateLabel }, remainingCredits: 0 }, { status: 201 });
    }

    const unitPrice = UNIT_PRICE_MAP[durationLabel] ?? 25;
    const pricing = calculateBookingPrice(programId, unitPrice, participants);
    const today = new Intl.DateTimeFormat("en-CA", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date());

    const outcome = await mutateDb(async (db) => {
      const slot = db.slots.find(
        (s) => s.programId === programId && s.dateLabel === dateLabel && s.timeLabel === timeLabel
      );
      if (slot && slot.bookedCount + participants > slot.capacity) {
        return { error: "Not enough openings left for that time slot.", status: 409 as const };
      }

      const dbUser = user ? db.users.find((u) => u.id === user.id) : undefined;
      const activeMembership = dbUser
        ? db.memberships.find((m) => m.userId === dbUser.id && m.status === "active")
        : undefined;

      let paymentMethod: "card" | "credit" | "membership" | "clinician" = "card";
      let paymentLabel = `$${pricing.total.toFixed(2)} (Clover Mock)`;
      let finalTotal = pricing.total;

      if (programId === "therapeutic-support") {
        paymentMethod = "clinician";
        paymentLabel = "Billed with clinician";
        finalTotal = 0;
      } else if (programId === "sensory-play" && activeMembership && durationLabel === "90 min") {
        paymentMethod = "membership";
        paymentLabel = "Covered by Membership";
        finalTotal = 0;
      } else if (programId === "sensory-play" && dbUser && dbUser.playCredits >= participants) {
        dbUser.playCredits -= participants;
        paymentMethod = "credit";
        paymentLabel = `${participants} Play Credit${participants > 1 ? "s" : ""} used`;
        finalTotal = 0;
      }

      if (slot) slot.bookedCount += participants;

      const charge =
        paymentMethod === "card"
          ? await mockCloverCharge(finalTotal, `${body.title || "Sensory Session"} (${dateLabel})`)
          : null;

      const now = new Date().toISOString();
      const booking = {
        id: makeId("bkg"),
        userId: dbUser?.id,
        slotId: slot?.id,
        programId,
        title: body.title || "Open Sensory Experience",
        durationLabel,
        dateLabel,
        timeLabel,
        participants,
        contactName,
        contactEmail,
        contactPhone: body.contactPhone?.trim() || undefined,
        sensoryNotes: body.sensoryNotes?.trim() || undefined,
        subtotal: pricing.subtotal,
        discount: pricing.discount,
        hst: pricing.hst,
        total: finalTotal,
        paymentMethod,
        paymentLabel,
        status: "current" as const,
        createdAt: now,
      };
      db.bookings.unshift(booking);

      const receipt = {
        id: `RCPT-${Date.now().toString().slice(-5)}`,
        userId: dbUser?.id,
        transactionId: charge?.transactionId || `CRED-${Date.now().toString(36).toUpperCase()}`,
        item: `${booking.title} (${dateLabel} · ${timeLabel})`,
        subtotal: pricing.subtotal,
        hst: finalTotal > 0 ? pricing.hst : 0,
        total: finalTotal,
        amount: finalTotal > 0 ? `$${finalTotal.toFixed(2)} (incl. HST)` : paymentLabel,
        date: today,
        method: charge ? "Clover Card (Mock)" : paymentLabel,
        createdAt: now,
      };
      db.receipts.unshift(receipt);

      return { booking, receipt, remainingCredits: dbUser?.playCredits ?? 0 };
    });

    if ("error" in outcome) {
      return NextResponse.json({ error: outcome.error }, { status: outcome.status });
    }

    await sendEmail({
      to: contactEmail,
      subject: `Booking Confirmed: ${outcome.booking.title} — ${dateLabel}`,
      body: `Hi ${contactName}, your reservation at 521-1550 Bedford Highway for ${dateLabel} at ${timeLabel} (${participants} participant(s)) is confirmed. Payment: ${outcome.booking.paymentLabel}.`,
    });

    return NextResponse.json(outcome, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to create booking." }, { status: 400 });
  }
}

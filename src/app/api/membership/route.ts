import { NextResponse } from "next/server";
import { getCurrentUser, setSessionCookie } from "@/server/auth/session";
import { makeId, mutateDb } from "@/server/db/store";
import { calculateWithHst, mockCloverCharge } from "@/server/services/checkout";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";
import { sendEmail } from "@/server/services/mailer";

export async function POST(request: Request) {
  const current = await getCurrentUser();

  try {
    const body = (await request.json()) as {
      firstName?: string;
      lastName?: string;
      email?: string;
      phone?: string;
      whoFor?: string;
      province?: string;
      quantity?: number;
      starName?: string;
    };

    const email = (body.email?.trim() || current?.email || "").toLowerCase();
    const fullName =
      `${body.firstName?.trim() || ""} ${body.lastName?.trim() || ""}`.trim() ||
      current?.fullName ||
      "Member Family";
    const quantity = Math.max(1, Math.min(5, Number(body.quantity || 1)));

    if (isPhpApiEnabled()) {
      const res = await phpFetch<{ purchase?: { id: string; amountPaid: number; transactionId?: string } }>(
        "purchases/test",
        { method: "POST", body: { kind: "membership", quantity } }
      );
      if (!res.ok) {
        return NextResponse.json(
          { error: res.error || "Please sign in first to enroll in membership on the test database." },
          { status: res.status || 401 }
        );
      }
      const p = res.data?.purchase;
      return NextResponse.json(
        {
          ok: true,
          receipt: {
            id: `PUR-${p?.id || "MEM"}`,
            transactionId: p?.transactionId || "TEST-DB",
            item: `Sensory Play & Exploration Membership (${quantity}x)`,
            amount: `$${Number(p?.amountPaid || 0).toFixed(2)} bi-weekly (Test DB)`,
            date: new Date().toISOString().slice(0, 10),
            method: "Test DB Checkout",
          },
        },
        { status: 201 }
      );
    }

    if (!email) {
      return NextResponse.json({ error: "Email address is required." }, { status: 400 });
    }

    const { subtotal, hst, total } = calculateWithHst(49.99 * quantity);
    const charge = await mockCloverCharge(total, `Sensory Play Membership (${quantity}x)`);
    const today = new Intl.DateTimeFormat("en-CA", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date());

    const outcome = await mutateDb((db) => {
      const now = new Date().toISOString();
      let dbUser = current
        ? db.users.find((u) => u.id === current.id)
        : db.users.find((u) => u.email.toLowerCase() === email);

      if (!dbUser) {
        dbUser = {
          id: makeId("usr"),
          fullName,
          email,
          phone: body.phone?.trim() || undefined,
          country: "Canada",
          city: "Bedford",
          province: body.province || "Nova Scotia",
          playCredits: 0,
          createdAt: now,
          updatedAt: now,
        };
        db.users.push(dbUser);
      }

      const existing = db.memberships.find((m) => m.userId === dbUser!.id);
      if (existing) {
        existing.status = "active";
        existing.quantity = quantity;
        existing.whoFor = body.whoFor;
        existing.starName = body.starName;
      } else {
        db.memberships.push({
          id: makeId("mem"),
          userId: dbUser.id,
          planName: "Sensory Play & Exploration Membership",
          status: "active",
          quantity,
          biweeklyPrice: 49.99,
          whoFor: body.whoFor,
          starName: body.starName,
          startedAt: now,
        });
      }

      const receipt = {
        id: `RCPT-${Date.now().toString().slice(-5)}`,
        userId: dbUser.id,
        transactionId: charge.transactionId,
        item: `Sensory Play & Exploration Membership (${quantity}x)`,
        subtotal,
        hst,
        total,
        amount: `$${total.toFixed(2)} bi-weekly (incl. HST)`,
        date: today,
        method: "Clover Card (Mock)",
        createdAt: now,
      };
      db.receipts.unshift(receipt);
      return { userId: dbUser.id, receipt };
    });

    await setSessionCookie(outcome.userId, { fullName, email });
    await sendEmail({
      to: email,
      subject: "Welcome to Like Stars on Earth Membership",
      body: `Hi ${fullName}, your Sensory Play & Exploration Membership (${quantity}x, $${total.toFixed(2)} due today incl. HST) is now active.`,
    });

    return NextResponse.json({ ok: true, receipt: outcome.receipt }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Membership enrollment failed." }, { status: 400 });
  }
}

import { NextResponse } from "next/server";
import { getCurrentUser, setSessionCookie } from "@/server/auth/session";
import { makeId, mutateDb, readDb } from "@/server/db/store";
import { calculateWithHst, mockCloverCharge } from "@/server/services/checkout";
import { sendEmail } from "@/server/services/mailer";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await readDb();
  const membership = db.memberships.find((m) => m.userId === user.id && m.status === "active") || null;
  const purchases = db.receipts.filter(
    (r) => r.userId === user.id && (r.item.includes("Bundle") || r.item.includes("Membership"))
  );
  return NextResponse.json({ playCredits: user.playCredits, membership, purchases });
}

export async function POST(request: Request) {
  const current = await getCurrentUser();

  try {
    const body = (await request.json()) as {
      type?: "bundle" | "membership";
      fullName?: string;
      email?: string;
    };
    const type = body.type;
    if (type !== "bundle" && type !== "membership") {
      return NextResponse.json({ error: "Invalid purchase type." }, { status: 400 });
    }

    const email = (current?.email || body.email?.trim() || "").toLowerCase();
    const fullName = current?.fullName || body.fullName?.trim() || "Participant Family";
    if (!email) {
      return NextResponse.json({ error: "Please enter your email address to complete checkout." }, { status: 400 });
    }

    const subtotal = type === "bundle" ? 200 : 49.99;
    const { hst, total } = calculateWithHst(subtotal);
    const label =
      type === "bundle"
        ? "10-Visit Sensory Play Bundle"
        : "Sensory Play & Exploration Membership";
    const charge = await mockCloverCharge(total, label);
    const today = new Intl.DateTimeFormat("en-CA", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date());

    const result = await mutateDb((db) => {
      const now = new Date().toISOString();
      let dbUser = current
        ? db.users.find((u) => u.id === current.id)
        : db.users.find((u) => u.email.toLowerCase() === email);

      if (!dbUser) {
        dbUser = {
          id: makeId("usr"),
          fullName,
          email,
          country: "Canada",
          city: "Bedford",
          province: "Nova Scotia",
          playCredits: 0,
          createdAt: now,
          updatedAt: now,
        };
        db.users.push(dbUser);
      }

      if (type === "bundle") {
        dbUser.playCredits += 10;
      } else {
        const existing = db.memberships.find((m) => m.userId === dbUser!.id);
        if (existing) {
          existing.status = "active";
        } else {
          db.memberships.push({
            id: makeId("mem"),
            userId: dbUser.id,
            planName: label,
            status: "active",
            quantity: 1,
            biweeklyPrice: 49.99,
            startedAt: now,
          });
        }
      }

      const receipt = {
        id: `RCPT-${Date.now().toString().slice(-5)}`,
        userId: dbUser.id,
        transactionId: charge.transactionId,
        item: label,
        subtotal,
        hst,
        total,
        amount:
          type === "bundle"
            ? `$${total.toFixed(2)} (incl. HST)`
            : `$${total.toFixed(2)} bi-weekly (incl. HST)`,
        date: today,
        method: "Clover Card (Test)",
        createdAt: now,
      };
      db.receipts.unshift(receipt);

      const membership = db.memberships.find((m) => m.userId === dbUser!.id && m.status === "active") || null;
      return {
        userId: dbUser.id,
        fullName: dbUser.fullName,
        email: dbUser.email,
        playCredits: dbUser.playCredits,
        membership,
        receipt,
      };
    });

    await setSessionCookie(result.userId, { fullName: result.fullName, email: result.email });
    await sendEmail({
      to: result.email,
      subject: `Receipt: ${label}`,
      body: `Thank you for purchasing ${label} (${result.receipt.amount}). Transaction: ${charge.transactionId}.`,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error("[LSOE Credits Checkout] Error:", err);
    return NextResponse.json({ error: "Checkout failed. Please try again." }, { status: 500 });
  }
}

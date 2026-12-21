import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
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
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = (await request.json()) as { type?: "bundle" | "membership" };
    const type = body.type;
    if (type !== "bundle" && type !== "membership") {
      return NextResponse.json({ error: "Invalid purchase type." }, { status: 400 });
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
      const dbUser = db.users.find((u) => u.id === user.id);
      if (!dbUser) return null;
      const now = new Date().toISOString();

      if (type === "bundle") {
        dbUser.playCredits += 10;
      } else {
        const existing = db.memberships.find((m) => m.userId === user.id);
        if (existing) {
          existing.status = "active";
        } else {
          db.memberships.push({
            id: makeId("mem"),
            userId: user.id,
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
        userId: user.id,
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
        method: "Clover Card (Mock)",
        createdAt: now,
      };
      db.receipts.unshift(receipt);

      const membership = db.memberships.find((m) => m.userId === user.id && m.status === "active") || null;
      return { playCredits: dbUser.playCredits, membership, receipt };
    });

    if (!result) return NextResponse.json({ error: "User not found." }, { status: 404 });

    await sendEmail({
      to: user.email,
      subject: `Receipt: ${label}`,
      body: `Thank you for purchasing ${label} (${result.receipt.amount}). Transaction: ${charge.transactionId}.`,
    });

    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Purchase failed." }, { status: 400 });
  }
}

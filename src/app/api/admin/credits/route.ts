import { NextResponse } from "next/server";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb, recordAudit } from "@/server/db/adminStore";
import { mutateDb, readDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") {
    return NextResponse.json({ error: "Super admin access required." }, { status: 403 });
  }

  if (isPhpApiEnabled()) {
    const res = await phpFetch("purchases/all");
    if (res.ok && res.data) return NextResponse.json(res.data);
  }

  const [adminDb, appDb] = await Promise.all([readAdminDb(), readDb()]);
  const families = appDb.users.map((u) => ({
    userId: u.id,
    name: u.fullName,
    email: u.email,
    bundleLeft: u.playCredits,
    bundleUsed: appDb.bookings.filter((b) => b.userId === u.id && b.paymentMethod === "credit").length,
    membershipActive: appDb.memberships.some((m) => m.userId === u.id && m.status === "active"),
    clubName: appDb.clubEnrollments.filter((c) => c.userId === u.id).map((c) => c.clubName).join(" · ") || null,
  }));

  const purchases = appDb.receipts
    .filter((r) => r.item.includes("Bundle") || r.item.includes("Membership"))
    .map((r) => {
      const u = appDb.users.find((x) => x.id === r.userId);
      return {
        id: r.id,
        name: u?.fullName || "Family Member",
        email: u?.email || "",
        item: r.item,
        amount: r.amount,
        total: r.total,
        date: r.date,
        method: r.method,
      };
    });

  return NextResponse.json({
    stats: {
      activeMemberships: families.filter((f) => f.membershipActive).length,
      bundleVisitsLeft: families.reduce((s, f) => s + f.bundleLeft, 0),
      prepaidCollected: +purchases.reduce((s, p) => s + p.total, 0).toFixed(2),
      clubMembers: appDb.clubEnrollments.length,
    },
    families,
    purchases,
    ledger: adminDb.ledger,
  });
}

export async function POST(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") {
    return NextResponse.json({ error: "Super admin access required." }, { status: 403 });
  }

  const body = (await request.json()) as { userId?: string; delta?: number; reason?: string };
  const delta = Number(body.delta || 0);
  if (!body.userId || !delta) {
    return NextResponse.json({ error: "Family account and non-zero credit change required." }, { status: 400 });
  }

  const updatedUser = await mutateDb((appDb) => {
    const u = appDb.users.find((x) => x.id === body.userId);
    if (!u) return null;
    const before = u.playCredits;
    u.playCredits = Math.max(0, u.playCredits + delta);
    return { id: u.id, name: u.fullName, before, after: u.playCredits };
  });
  if (!updatedUser) return NextResponse.json({ error: "User not found." }, { status: 404 });

  await mutateAdminDb((db) => {
    db.ledger.unshift({
      id: `led_${Date.now().toString(36)}`,
      userId: updatedUser.id,
      userName: updatedUser.name,
      kind: "adjustment",
      action: "adjusted",
      delta,
      balanceAfter: updatedUser.after,
      note: body.reason?.trim() || "Manual admin credit adjustment",
      createdAt: "Just now",
    });
    recordAudit(db, {
      actor: actor.name,
      actorRole: actor.role,
      category: "money",
      action: "credit_adjusted",
      target: updatedUser.name,
      detail: `${updatedUser.before} → ${updatedUser.after} credits · ${body.reason?.trim() || "Manual adjustment"}`,
      source: "Admin Portal",
    });
  });

  return NextResponse.json({ ok: true, balanceAfter: updatedUser.after });
}

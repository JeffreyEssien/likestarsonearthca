import { NextResponse } from "next/server";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb, recordAudit } from "@/server/db/adminStore";
import { readDb } from "@/server/db/store";
import { fetchPhpAdminReports } from "@/server/phpAdminReports";
import { isPhpApiEnabled } from "@/server/phpBridge";

export async function GET(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") {
    return NextResponse.json({ error: "Super admin access required." }, { status: 403 });
  }

  const url = new URL(request.url);
  const preset = url.searchParams.get("preset") || "month";
  const pillar = url.searchParams.get("pillar") || "all";

  if (isPhpApiEnabled()) {
    const phpRep = await fetchPhpAdminReports(preset, pillar);
    if (phpRep) return NextResponse.json(phpRep);
  }

  const [adminDb, appDb] = await Promise.all([readAdminDb(), readDb()]);
  const hstRate = adminDb.settings.hstRate || 0.14;

  const matchingBookings = appDb.bookings.filter(
    (b) => pillar === "all" || b.programId === pillar
  );
  const drop50 = matchingBookings.filter((b) => b.programId === "sensory-play" && b.durationLabel.includes("50") && b.status !== "cancelled");
  const drop90 = matchingBookings.filter((b) => b.programId === "sensory-play" && b.durationLabel.includes("90") && b.status !== "cancelled");
  const drop120 = matchingBookings.filter((b) => b.programId === "sensory-play" && b.durationLabel.includes("120") && b.status !== "cancelled");
  const clubBkgs = matchingBookings.filter((b) => b.programId === "enrichment-club" && b.status !== "cancelled");
  const therapyBkgs = matchingBookings.filter((b) => b.programId === "therapeutic-support" && b.status !== "cancelled");
  const cancelledBkgs = matchingBookings.filter((b) => b.status === "cancelled");

  const bundleReceipts = appDb.receipts.filter((r) => r.item.includes("Bundle"));
  const memberReceipts = appDb.receipts.filter((r) => r.item.includes("Membership"));
  const discountsTotal = matchingBookings.reduce((s, b) => s + b.discount, 0);

  const sumSub = (rows: Array<{ subtotal: number }>) => +rows.reduce((s, r) => s + r.subtotal, 0).toFixed(2);
  const sumHst = (rows: Array<{ hst: number }>) => +rows.reduce((s, r) => s + r.hst, 0).toFixed(2);
  const sumTot = (rows: Array<{ total: number }>) => +rows.reduce((s, r) => s + r.total, 0).toFixed(2);

  const streams = [
    { key: "dropin50", label: "Drop-in · 50 min", count: drop50.length, subtotal: sumSub(drop50), hst: sumHst(drop50), total: sumTot(drop50) },
    { key: "dropin90", label: "Drop-in · 90 min", count: drop90.length, subtotal: sumSub(drop90), hst: sumHst(drop90), total: sumTot(drop90) },
    { key: "dropin120", label: "Drop-in · 120 min", count: drop120.length, subtotal: sumSub(drop120), hst: sumHst(drop120), total: sumTot(drop120) },
    { key: "bundle", label: "Play Credit Bundles", count: bundleReceipts.length, subtotal: sumSub(bundleReceipts), hst: sumHst(bundleReceipts), total: sumTot(bundleReceipts) },
    { key: "membership", label: "Memberships · bi-weekly", count: memberReceipts.length, subtotal: sumSub(memberReceipts), hst: sumHst(memberReceipts), total: sumTot(memberReceipts) },
    { key: "club", label: "Enrichment & Social Clubs", count: clubBkgs.length, subtotal: sumSub(clubBkgs), hst: sumHst(clubBkgs), total: sumTot(clubBkgs) },
    { key: "therapy", label: "Guided Therapy", count: therapyBkgs.length, subtotal: 0, hst: 0, total: 0 },
    { key: "discount", label: "Household / Promo discounts", count: matchingBookings.filter((b) => b.discount > 0).length, subtotal: -discountsTotal, hst: +(-discountsTotal * hstRate).toFixed(2), total: +(-discountsTotal * (1 + hstRate)).toFixed(2) },
    { key: "cancelled", label: "Cancelled bookings", count: cancelledBkgs.length, subtotal: -sumSub(cancelledBkgs), hst: -sumHst(cancelledBkgs), total: -sumTot(cancelledBkgs) },
  ];

  const netSubtotal = +streams.reduce((a, b) => a + b.subtotal, 0).toFixed(2);
  const netHst = +streams.reduce((a, b) => a + b.hst, 0).toFixed(2);
  const netTotal = +streams.reduce((a, b) => a + b.total, 0).toFixed(2);

  const totalCredits = appDb.users.reduce((s, u) => s + u.playCredits, 0);
  const waiversSigned = appDb.documents.filter((d) => d.docType === "liability_waiver" && d.status === "accepted").length;
  const waiversMissing = Math.max(0, appDb.users.length - waiversSigned);

  const fsaMap = new Map<string, number>();
  for (const u of appDb.users) {
    const fsa = (u.postalCode || "").trim().slice(0, 3).toUpperCase() || (u.city || "Other");
    fsaMap.set(fsa, (fsaMap.get(fsa) || 0) + 1);
  }
  const fsaBreakdown = Array.from(fsaMap.entries()).map(([area, count]) => ({ area, count }));

  return NextResponse.json({
    preset,
    pillar,
    hstRate,
    summary: {
      revenueBeforeHst: netSubtotal,
      hstCollected: netHst,
      netTotal,
      bookingsTotal: matchingBookings.length,
      attended: matchingBookings.filter((b) => b.status === "past").length,
      noShow: 0,
      cancelled: cancelledBkgs.length,
      activeMemberships: appDb.memberships.filter((m) => m.status === "active").length,
      creditLiabilityCredits: totalCredits,
      creditLiabilityValue: +(totalCredits * (adminDb.settings.bundlePrice / 10)).toFixed(2),
    },
    streams,
    billingPeriods: memberReceipts.map((r) => ({
      period: r.date,
      charged: `1 · ${r.amount}`,
      failed: 0,
      refunded: "$0.00",
      net: `$${r.total.toFixed(2)}`,
    })),
    utilization: appDb.slots.slice(0, 8).map((s) => ({
      slot: `${s.title} · ${s.dateLabel} ${s.timeLabel}`,
      sessions: 1,
      booked: s.bookedCount,
      capacity: s.capacity,
      noShows: 0,
      fillPct: Math.min(100, Math.round((s.bookedCount / Math.max(1, s.capacity)) * 100)),
    })),
    growth: {
      accountsCount: appDb.users.length,
      starsCount: appDb.familyMembers.length,
      fsaBreakdown,
    },
    compliance: {
      waiversSigned,
      waiversTotal: appDb.users.length,
      waiversMissing,
      agreementsSigned: appDb.memberships.filter((m) => m.status === "active").length,
      emailsSent: adminDb.mailLog.length,
      emailsFailed: adminDb.mailLog.filter((m) => !m.ok).length,
    },
    auditLog: adminDb.auditLog,
  });
}

export async function POST(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as { target?: string; format?: string; detail?: string };
  await mutateAdminDb((db) => {
    recordAudit(db, {
      actor: actor.name,
      actorRole: actor.role,
      category: "data",
      action: "export_downloaded",
      target: body.target || "Admin Report",
      detail: `${body.format || "CSV"} · ${body.detail || "Filtered view"}`,
      source: "Admin Portal",
    });
  });
  return NextResponse.json({ ok: true });
}

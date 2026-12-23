import type { AdminAuditEntry } from "@/lib/adminTypes";
import { phpFetch } from "./phpBridge";

export async function fetchPhpAdminReports(preset: string, pillar: string) {
  const mappedPillar =
    pillar === "enrichment-club" ? "enrichment" : pillar === "therapeutic-support" ? "supported-care" : pillar;
  const [repRes, audRes] = await Promise.all([
    phpFetch<Record<string, unknown>>(`reports?preset=${encodeURIComponent(preset)}&pillar=${encodeURIComponent(mappedPillar)}`),
    phpFetch<{ rows?: Array<Record<string, unknown>> }>("audit-log?limit=150"),
  ]);

  if (!repRes.ok || !repRes.data) return null;
  const d = repRes.data;
  const s = (d.summary || {}) as Record<string, unknown>;
  const rawStreams = Array.isArray(d.streams) ? (d.streams as Array<Record<string, unknown>>) : [];
  const rawBilling = Array.isArray(d.membershipBillingPeriods)
    ? (d.membershipBillingPeriods as Array<Record<string, unknown>>)
    : [];
  const rawUtil = Array.isArray(d.utilization) ? (d.utilization as Array<Record<string, unknown>>) : [];
  const growth = (d.participantGrowth || {}) as Record<string, unknown>;
  const growthRows = Array.isArray(growth.rows) ? (growth.rows as Array<Record<string, unknown>>) : [];
  const rawAudit = Array.isArray(audRes.data?.rows) ? audRes.data.rows : [];

  const streams = rawStreams.map((r, idx) => {
    const subtotal = Number(r.subtotal || 0);
    const hst = Number(r.hst || 0);
    return {
      key: String(r.key || `s_${idx}`),
      label: String(r.label || ""),
      count: Number(r.count || 0),
      subtotal,
      hst,
      total: +(subtotal + hst).toFixed(2),
    };
  });

  const auditLog: AdminAuditEntry[] = rawAudit.map((a, idx) => ({
    id: String(a.id || `aud_${idx}`),
    when: String(a.createdAt || a.created_at || ""),
    actor: String(a.actorEmail || a.actor_email || a.actorName || "Admin"),
    actorRole: String(a.actorRole || a.actor_role || "admin"),
    category: (["money", "access", "record", "data"].includes(String(a.category)) ? String(a.category) : "record") as AdminAuditEntry["category"],
    action: String(a.action || ""),
    target: String(a.targetLabel || a.target_label || a.targetType || ""),
    detail: String(a.summary || a.detail || ""),
    source: "Test MySQL DB",
  }));

  const revPre = Number(s.revenuePreTax || 0);
  const hstCol = Number(s.hstCollected || 0);

  return {
    preset,
    pillar,
    hstRate: Number(s.hstRate || 0.14),
    summary: {
      revenueBeforeHst: revPre,
      hstCollected: hstCol,
      netTotal: +(revPre + hstCol).toFixed(2),
      bookingsTotal: Number(s.bookings || 0),
      attended: Number(s.attended || 0),
      noShow: Number(s.noShows || 0),
      cancelled: Number(s.cancelled || 0),
      activeMemberships: Number(s.activeMemberships || 0),
      creditLiabilityCredits: Number(s.creditLiabilityCredits || 0),
      creditLiabilityValue: Number(s.creditLiabilityDollars || 0),
    },
    streams,
    billingPeriods: rawBilling.map((b) => ({
      period: String(b.period || ""),
      charged: `${Number(b.charged || 0)} · $${Number(b.chargedAmount || 0).toFixed(2)}`,
      failed: Number(b.failed || 0),
      refunded: `$${Number(b.refunded || 0).toFixed(2)}`,
      net: `$${Number(b.net || 0).toFixed(2)}`,
    })),
    utilization: rawUtil.map((u) => ({
      slot: `${String(u.slot || "")} · ${String(u.when || "")}`,
      sessions: Number(u.sessions || 1),
      booked: Number(u.booked || 0),
      capacity: Number(u.capacity || 0),
      noShows: Number(u.noShows || 0),
      fillPct: Math.round(Number(u.fill || 0)),
    })),
    growth: {
      accountsCount: Number(growth.totalAccounts || growth.newAccounts || 0),
      starsCount: Number(growth.totalStars || 0),
      fsaBreakdown: growthRows
        .filter((r) => typeof r.count === "number")
        .map((r) => ({ area: String(r.label || ""), count: Number(r.count || 0) })),
    },
    compliance: {
      waiversSigned: Number(d.waiversSigned || 0),
      waiversTotal: Number(d.waiversTotal || 0),
      waiversMissing: Number(s.waiversMissing || 0),
      agreementsSigned: Number(d.agreementsSigned || 0),
      emailsSent: 0,
      emailsFailed: Number(s.emailFailures || 0),
    },
    auditLog,
  };
}

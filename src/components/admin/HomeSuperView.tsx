"use client";

import type { AdminTabId } from "@/lib/adminTypes";
import { cn } from "@/lib/cn";
import type { AdminOverviewDto } from "./useAdminData";

interface HomeSuperViewProps {
  overview: AdminOverviewDto;
  onNavigate: (tab: AdminTabId) => void;
}

const PAY_PILL: Record<string, { label: string; cls: string }> = {
  venue: { label: "Pay at venue", cls: "bg-accent-coral/20 text-primary" },
  card: { label: "Paid · Card", cls: "bg-accent-teal/15 text-primary" },
  credit: { label: "Play credit", cls: "bg-accent-gold/25 text-on-accent-gold" },
  membership: { label: "Membership", cls: "bg-secondary/15 text-secondary" },
  pay_link: { label: "Pay link", cls: "bg-secondary/15 text-secondary" },
};

export function HomeSuperView({ overview, onNavigate }: HomeSuperViewProps) {
  const m = overview.metrics;
  const kpis = [
    { label: "Revenue collected", value: `$${m.revenueCollected.toFixed(2)}`, sub: `${m.paidCount} paid orders`, accent: "border-t-accent-teal", tab: "reports" as AdminTabId },
    { label: "Pending payment", value: `${m.pendingVenueCount} · $${m.pendingVenueTotal.toFixed(2)}`, sub: "Pay at venue → collect", accent: "border-t-accent-coral", alert: m.pendingVenueCount > 0, tab: "bookings" as AdminTabId },
    { label: "Total bookings", value: String(m.totalBookings), sub: "Play · Clubs · Therapy", accent: "border-t-primary", tab: "bookings" as AdminTabId },
    { label: "Active memberships", value: String(m.activeMemberships), sub: "Bi-weekly renewals active", accent: "border-t-secondary", tab: "credits" as AdminTabId },
    { label: "Credit liability", value: `${m.creditLiabilityCredits} · $${m.creditLiabilityValue}`, sub: "Unused Play Credits", accent: "border-t-accent-gold", tab: "credits" as AdminTabId },
    { label: "Active participants", value: String(m.activeParticipants), sub: "Families & STARs", accent: "border-t-accent-teal", tab: "people" as AdminTabId },
    { label: "Club roster", value: `${m.clubRosterCount} enrolled`, sub: "Across 5 sensory clubs", accent: "border-t-secondary", tab: "clubs" as AdminTabId },
    { label: "Email delivery", value: `${m.emailsSent} sent`, sub: m.emailsFailed > 0 ? `${m.emailsFailed} failed · check log` : "All delivered", accent: m.emailsFailed > 0 ? "border-t-accent-coral" : "border-t-primary", tab: "mail" as AdminTabId },
  ];

  const byType = overview.byProgram.map((row) => ({
    label: row.label,
    count: row.count,
    max: Math.max(1, ...overview.byProgram.map((x) => x.count)),
  }));

  const byLength = overview.byLength.map((r) => ({
    length: r.length,
    count: r.count,
    rev: `$${r.revenue.toFixed(2)}`,
  }));

  return (
    <div className="flex flex-col gap-6">
      {/* 8 KPI Cards (2 rows of 4) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <button
            key={k.label}
            type="button"
            onClick={() => onNavigate(k.tab)}
            className={cn(
              "bg-surface border border-outline border-t-4 p-5 text-left hover:border-primary transition-colors cursor-pointer lsoe-card",
              k.accent
            )}
          >
            <p className="font-label text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">{k.label}</p>
            <p className={cn("font-display text-2xl font-extrabold mt-1 tabular-nums", k.alert ? "text-accent-coral" : "text-primary")}>
              {k.value}
            </p>
            <p className="font-body text-xs text-on-surface-variant mt-1">{k.sub}</p>
          </button>
        ))}
      </div>

      {/* 2x2 Operational Breakdowns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-surface border border-outline p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-lg font-bold text-primary">Bookings by program</h2>
            <span className="font-label text-xs text-on-surface-variant">Current period</span>
          </div>
          <div className="flex flex-col gap-3">
            {byType.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-4 text-sm">
                <span className="font-body text-on-surface">{row.label}</span>
                <div className="flex items-center gap-3 shrink-0">
                  <div className="w-28 h-2 bg-surface-alt overflow-hidden">
                    <div className="h-full bg-accent-teal" style={{ width: `${Math.min(100, Math.round((row.count / row.max) * 100))}%` }} />
                  </div>
                  <span className="font-title font-bold text-primary w-6 text-right tabular-nums">{row.count}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-surface border border-outline p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-lg font-bold text-primary">Drop-in bookings by length</h2>
            <button type="button" onClick={() => onNavigate("reports")} className="font-label text-xs font-bold text-secondary hover:underline cursor-pointer">
              Full reports →
            </button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
                <th className="py-2">Length</th>
                <th className="py-2 text-right">Bookings</th>
                <th className="py-2 text-right">Revenue</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {byLength.map((r) => (
                <tr key={r.length}>
                  <td className="py-2.5 text-on-surface">{r.length}</td>
                  <td className="py-2.5 text-right tabular-nums font-semibold text-primary">{r.count}</td>
                  <td className="py-2.5 text-right tabular-nums font-bold text-primary">{r.rev}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      {/* Recent Bookings Table */}
      <section className="bg-surface border border-outline p-6 flex flex-col gap-4 overflow-x-auto">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-title text-lg font-bold text-primary">Recent bookings</h2>
          <button type="button" onClick={() => onNavigate("bookings")} className="font-label text-xs font-bold text-secondary hover:underline cursor-pointer">
            Manage all bookings →
          </button>
        </div>
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">STAR / Guardian</th>
              <th className="py-2">Session</th>
              <th className="py-2">When</th>
              <th className="py-2">Payment</th>
              <th className="py-2 text-right">Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {overview.bookings.slice(0, 8).map((b) => {
              const pill = PAY_PILL[b.paymentMethod] || PAY_PILL.card;
              return (
                <tr key={b.id}>
                  <td className="py-2.5">
                    <p className="font-semibold text-primary">{b.starName}</p>
                    <p className="text-xs text-on-surface-variant">{b.guardianName}</p>
                  </td>
                  <td className="py-2.5 text-on-surface">{b.sessionTitle}</td>
                  <td className="py-2.5 text-xs tabular-nums text-on-surface-variant">{b.date} · {b.time}</td>
                  <td className="py-2.5">
                    <span className={cn("inline-block px-2.5 py-0.5 text-xs font-label font-bold", pill.cls)}>{pill.label}</span>
                  </td>
                  <td className="py-2.5 text-right tabular-nums font-bold text-primary">
                    {b.amountPaid > 0 ? `$${b.amountPaid.toFixed(2)}` : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Download, Lock, Printer } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { ReportsOpsSection } from "./ReportsOpsSection";
import type { AdminReportsDto } from "./useAdminData";

interface ReportsTabProps {
  report: AdminReportsDto | null;
  onReload: (preset: string, pillar: string) => Promise<void>;
  onExported: (msg: string) => void;
}

export function ReportsTab({ report, onReload, onExported }: ReportsTabProps) {
  const [preset, setPreset] = useState(report?.preset || "month");
  const [pillar, setPillar] = useState(report?.pillar || "all");

  if (!report) {
    return <p className="font-body text-sm text-on-surface-variant">Loading financial &amp; operational reports…</p>;
  }

  const handleFilter = (nextPreset: string, nextPillar: string) => {
    setPreset(nextPreset);
    setPillar(nextPillar);
    void onReload(nextPreset, nextPillar);
  };

  const exportCsv = async () => {
    const rows = [
      ["Stream", "Count", "Subtotal", "HST", "Total"],
      ...report.streams.map((s) => [s.label, String(s.count), s.subtotal.toFixed(2), s.hst.toFixed(2), s.total.toFixed(2)]),
      ["Net", "—", report.summary.revenueBeforeHst.toFixed(2), report.summary.hstCollected.toFixed(2), report.summary.netTotal.toFixed(2)],
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `likestars-report-${preset}-${pillar}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    await apiFetch("/api/admin/reports", {
      method: "POST",
      body: JSON.stringify({ target: "Revenue by Stream Report", format: "CSV", detail: `preset=${preset} · pillar=${pillar}` }),
    }).catch(() => {});
    onExported("Report CSV downloaded (logged to Audit Log).");
  };

  const exportPdf = async () => {
    await apiFetch("/api/admin/reports", {
      method: "POST",
      body: JSON.stringify({ target: "Full Financial & Ops Report", format: "PDF/Print", detail: `preset=${preset} · pillar=${pillar}` }),
    }).catch(() => {});
    window.print();
    onExported("Print / PDF dialog opened (logged to Audit Log).");
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="bg-surface border border-outline p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2.5">
          <select value={preset} onChange={(e) => handleFilter(e.target.value, pillar)} className="border border-outline px-3 py-2 text-xs font-label font-bold text-primary">
            <option value="month">This month</option>
            <option value="billing">This bi-weekly billing period</option>
            <option value="last_month">Last month</option>
            <option value="quarter">Quarter</option>
            <option value="ytd">Year to date</option>
          </select>
          <select value={pillar} onChange={(e) => handleFilter(preset, e.target.value)} className="border border-outline px-3 py-2 text-xs font-label font-bold text-primary">
            <option value="all">All programs</option>
            <option value="sensory-play">Sensory Play &amp; Exploration</option>
            <option value="enrichment-club">Enrichment &amp; Social Clubs</option>
            <option value="therapeutic-support">Guided Therapy</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => void exportCsv()} className="inline-flex items-center gap-1.5 px-4 py-2 border border-primary text-primary font-label text-xs font-bold uppercase cursor-pointer">
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
          <button type="button" onClick={() => void exportPdf()} className="inline-flex items-center gap-1.5 px-4 py-2 bg-primary text-on-primary font-label text-xs font-bold uppercase cursor-pointer lsoe-press">
            <Printer className="w-3.5 h-3.5" /> Print / PDF
          </button>
        </div>
      </div>

      <div className="bg-accent-teal/15 border border-accent-teal/30 px-4 py-2.5 flex items-center gap-2 text-xs font-label font-bold text-primary">
        <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
        Every report export is logged to the Audit Log with the active date &amp; program filters.
      </div>

      {/* Period Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-surface border border-outline border-t-4 border-t-accent-teal p-5">
          <p className="font-label text-[11px] font-bold uppercase text-on-surface-variant">Revenue (before HST)</p>
          <p className="font-display text-2xl font-extrabold text-primary tabular-nums mt-1">${report.summary.revenueBeforeHst.toFixed(2)}</p>
          <p className="text-xs text-on-surface-variant mt-1">${report.summary.hstCollected.toFixed(2)} HST collected</p>
        </div>
        <div className="bg-surface border border-outline border-t-4 border-t-primary p-5">
          <p className="font-label text-[11px] font-bold uppercase text-on-surface-variant">Bookings</p>
          <p className="font-display text-2xl font-extrabold text-primary tabular-nums mt-1">{report.summary.bookingsTotal}</p>
          <p className="text-xs text-on-surface-variant mt-1">{report.summary.attended} attended · {report.summary.noShow} no-show · {report.summary.cancelled} cancelled</p>
        </div>
        <div className="bg-surface border border-outline border-t-4 border-t-secondary p-5">
          <p className="font-label text-[11px] font-bold uppercase text-on-surface-variant">Active Memberships</p>
          <p className="font-display text-2xl font-extrabold text-primary tabular-nums mt-1">{report.summary.activeMemberships}</p>
          <p className="text-xs text-on-surface-variant mt-1">Bi-weekly auto-renew</p>
        </div>
        <div className="bg-surface border border-outline border-t-4 border-t-accent-gold p-5">
          <p className="font-label text-[11px] font-bold uppercase text-on-surface-variant">Credit Liability</p>
          <p className="font-display text-2xl font-extrabold text-primary tabular-nums mt-1">${report.summary.creditLiabilityValue.toFixed(2)}</p>
          <p className="text-xs text-on-surface-variant mt-1">{report.summary.creditLiabilityCredits} unused credits</p>
        </div>
      </div>

      {/* Revenue by Stream */}
      <section className="bg-surface border border-outline p-6 overflow-x-auto">
        <h2 className="font-title text-lg font-bold text-primary mb-1">Revenue by stream</h2>
        <p className="font-body text-xs text-on-surface-variant mb-4">
          For the accountant and Nova Scotia HST filing ({(report.hstRate * 100).toFixed(0)}% HST).
        </p>
        <table className="w-full text-sm min-w-[580px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">Stream</th>
              <th className="py-2 text-right">Count</th>
              <th className="py-2 text-right">Subtotal</th>
              <th className="py-2 text-right">HST</th>
              <th className="py-2 text-right">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {report.streams.map((s) => (
              <tr key={s.key}>
                <td className="py-2.5 text-on-surface">{s.label}</td>
                <td className="py-2.5 text-right tabular-nums">{s.count}</td>
                <td className="py-2.5 text-right tabular-nums">${s.subtotal.toFixed(2)}</td>
                <td className="py-2.5 text-right tabular-nums">${s.hst.toFixed(2)}</td>
                <td className="py-2.5 text-right tabular-nums font-bold text-primary">${s.total.toFixed(2)}</td>
              </tr>
            ))}
            <tr className="border-t-2 border-primary font-bold text-primary">
              <td className="py-3">Net</td>
              <td className="py-3 text-right">—</td>
              <td className="py-3 text-right tabular-nums">${report.summary.revenueBeforeHst.toFixed(2)}</td>
              <td className="py-3 text-right tabular-nums">${report.summary.hstCollected.toFixed(2)}</td>
              <td className="py-3 text-right tabular-nums">${report.summary.netTotal.toFixed(2)}</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Bi-weekly Membership Billing */}
      <section className="bg-surface border border-outline p-6 overflow-x-auto">
        <h2 className="font-title text-lg font-bold text-primary mb-1">Bi-weekly membership billing</h2>
        <p className="font-body text-xs text-on-surface-variant mb-4">Grouped by fortnightly billing cycle.</p>
        <table className="w-full text-sm min-w-[520px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">Period</th>
              <th className="py-2 text-right">Charged</th>
              <th className="py-2 text-right">Failed</th>
              <th className="py-2 text-right">Refunded</th>
              <th className="py-2 text-right">Net</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {report.billingPeriods.map((bp) => (
              <tr key={bp.period}>
                <td className="py-2.5 font-semibold text-primary">{bp.period}</td>
                <td className="py-2.5 text-right tabular-nums">{bp.charged}</td>
                <td className="py-2.5 text-right tabular-nums">{bp.failed}</td>
                <td className="py-2.5 text-right tabular-nums">{bp.refunded}</td>
                <td className="py-2.5 text-right font-bold tabular-nums text-primary">{bp.net}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <ReportsOpsSection report={report} />
    </div>
  );
}

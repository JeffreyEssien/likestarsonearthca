"use client";

import type { AdminReportsDto } from "./useAdminData";

export function ReportsOpsSection({ report }: { report: AdminReportsDto }) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="font-label text-xs font-bold uppercase tracking-[0.2em] text-secondary pt-2">
        Operations
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-surface border border-outline p-6 overflow-x-auto">
          <h2 className="font-title text-lg font-bold text-primary mb-1">Attendance &amp; utilization</h2>
          <p className="font-body text-xs text-on-surface-variant mb-4">Live fill rate from scheduled studio slots.</p>
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
                <th className="py-2">Slot</th>
                <th className="py-2 text-right">Booked / Cap</th>
                <th className="py-2 text-right">Fill</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {report.utilization.map((u) => (
                <tr key={u.slot}>
                  <td className="py-2.5 text-on-surface">{u.slot}</td>
                  <td className="py-2.5 text-right tabular-nums text-on-surface-variant">{u.booked} / {u.capacity}</td>
                  <td className="py-2.5 text-right tabular-nums font-bold text-primary">
                    <span className="inline-flex items-center gap-2">
                      <span className="w-16 h-2 bg-surface-alt overflow-hidden inline-block">
                        <span className="block h-full bg-accent-teal" style={{ width: `${u.fillPct}%` }} />
                      </span>
                      {u.fillPct}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="bg-surface border border-outline p-6">
          <h2 className="font-title text-lg font-bold text-primary mb-1">Participant growth (Bedford &amp; HRM)</h2>
          <p className="font-body text-xs text-on-surface-variant mb-4">Computed live from registered accounts &amp; postal FSA.</p>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-outline">
              <tr><td className="py-2 text-on-surface">Registered family accounts</td><td className="py-2 text-right font-bold text-primary tabular-nums">{report.growth.accountsCount}</td></tr>
              <tr><td className="py-2 text-on-surface">Linked STARs / family members</td><td className="py-2 text-right font-bold text-primary tabular-nums">{report.growth.starsCount}</td></tr>
              {report.growth.fsaBreakdown.map((row) => (
                <tr key={row.area}>
                  <td className="py-2 text-on-surface-variant">Area: {row.area}</td>
                  <td className="py-2 text-right font-semibold text-primary tabular-nums">{row.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>

      <h3 className="font-label text-xs font-bold uppercase tracking-[0.2em] text-secondary pt-2">
        Compliance
      </h3>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-surface border border-outline p-6">
          <h2 className="font-title text-lg font-bold text-primary mb-1">Waivers &amp; agreements</h2>
          <p className="font-body text-xs text-on-surface-variant mb-3">Computed from signed document records.</p>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-outline">
              <tr>
                <td className="py-2">Accounts with signed liability waiver</td>
                <td className="py-2 text-right font-bold text-primary tabular-nums">{report.compliance.waiversSigned} / {report.compliance.waiversTotal}</td>
              </tr>
              <tr>
                <td className="py-2">Active memberships</td>
                <td className="py-2 text-right font-bold text-primary tabular-nums">{report.compliance.agreementsSigned}</td>
              </tr>
              <tr>
                <td className="py-2">Pending / missing waiver</td>
                <td className="py-2 text-right"><span className="px-2.5 py-0.5 bg-error/15 text-error font-label text-xs font-bold">{report.compliance.waiversMissing}</span></td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="bg-surface border border-outline p-6">
          <h2 className="font-title text-lg font-bold text-primary mb-1">Email delivery compliance</h2>
          <p className="font-body text-xs text-on-surface-variant mb-3">Live counts from outbound Mail Log.</p>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-outline">
              <tr>
                <td className="py-2">Emails logged</td>
                <td className="py-2 text-right font-bold text-primary tabular-nums">{report.compliance.emailsSent}</td>
              </tr>
              <tr>
                <td className="py-2">Bounced or failed sends</td>
                <td className="py-2 text-right"><span className="px-2.5 py-0.5 bg-error/15 text-error font-label text-xs font-bold">{report.compliance.emailsFailed}</span></td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

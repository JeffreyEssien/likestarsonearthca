"use client";

import type { AdminTabId } from "@/lib/adminTypes";
import { cn } from "@/lib/cn";
import type { AdminOverviewDto } from "./useAdminData";

interface HomeStaffViewProps {
  overview: AdminOverviewDto;
  onMarkPaid: (bookingId: string) => void;
  onNavigate: (tab: AdminTabId) => void;
}

export function HomeStaffView({ overview, onMarkPaid, onNavigate }: HomeStaffViewProps) {
  const todaySessions = overview.sessions.filter((s) => s.active).slice(0, 4);
  const toCollect = overview.bookings.filter((b) => b.paymentMethod === "venue" && b.status === "pending");
  const arriving = overview.bookings.filter((b) => b.status !== "cancelled").slice(0, 6);

  return (
    <div className="flex flex-col gap-6">
      {/* Sessions Today */}
      <section className="bg-surface border border-outline p-6 flex flex-col gap-4 overflow-x-auto">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-title text-lg font-bold text-primary">Sessions today</h2>
            <p className="font-body text-xs text-on-surface-variant">
              {todaySessions.length} active slots · {arriving.length} arriving · {toCollect.length} pay-at-venue to collect
            </p>
          </div>
          <button type="button" onClick={() => onNavigate("times")} className="font-label text-xs font-bold text-secondary hover:underline cursor-pointer">
            Manage times →
          </button>
        </div>
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">Time</th>
              <th className="py-2">Session</th>
              <th className="py-2">Lead</th>
              <th className="py-2 text-right">Booked</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {todaySessions.map((s) => (
              <tr key={s.id}>
                <td className="py-2.5 tabular-nums font-semibold text-primary">{s.time} – {s.endTime}</td>
                <td className="py-2.5 text-on-surface">{s.title}</td>
                <td className="py-2.5 text-xs text-on-surface-variant">{s.lead || "Bedford Team"}</td>
                <td className="py-2.5 text-right">
                  <span className="inline-flex items-center gap-2.5 font-title font-bold text-primary tabular-nums">
                    <span className="w-24 h-2 bg-surface-alt overflow-hidden inline-block">
                      <span className="block h-full bg-accent-teal" style={{ width: `${Math.min(100, Math.round((s.booked / s.spots) * 100))}%` }} />
                    </span>
                    {s.booked} / {s.spots}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Arriving Next + Quick Desk Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-8 bg-surface border border-outline p-6 flex flex-col gap-4 overflow-x-auto">
          <h2 className="font-title text-lg font-bold text-primary">Arriving next</h2>
          <table className="w-full text-sm min-w-[520px]">
            <thead>
              <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
                <th className="py-2">STAR / Guardian</th>
                <th className="py-2">Time</th>
                <th className="py-2">Waiver</th>
                <th className="py-2 text-right">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {arriving.map((b) => (
                <tr key={b.id}>
                  <td className="py-2.5">
                    <p className="font-semibold text-primary">{b.starName}</p>
                    <p className="text-xs text-on-surface-variant">{b.guardianName}</p>
                  </td>
                  <td className="py-2.5 text-xs tabular-nums">{b.time}</td>
                  <td className="py-2.5">
                    <span className={cn("px-2.5 py-0.5 text-xs font-label font-bold", b.waiverSigned ? "bg-accent-teal/15 text-primary" : "bg-error/15 text-error")}>
                      {b.waiverSigned ? "Signed" : "Missing"}
                    </span>
                  </td>
                  <td className="py-2.5 text-right text-xs font-label font-bold">
                    {b.paymentMethod === "venue" && b.status === "pending"
                      ? `Collect $${b.amountPaid.toFixed(2)}`
                      : b.paymentMethod === "credit"
                        ? "Play credit"
                        : b.paymentMethod === "membership"
                          ? "Membership"
                          : "Paid"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="lg:col-span-4 bg-surface border border-outline p-6 flex flex-col gap-3">
          <h2 className="font-title text-lg font-bold text-primary">Quick desk actions</h2>
          {([
            ["Manage all bookings & check-ins", "bookings"],
            ["Create or edit session times", "times"],
            ["Find a STAR / family profile", "people"],
            ["Send a held-spot Pay Link", "paylinks"],
            ["View club rosters", "clubs"],
          ] as const).map(([label, tab]) => (
            <button
              key={tab}
              type="button"
              onClick={() => onNavigate(tab)}
              className="w-full text-left px-4 py-3 bg-surface-alt border border-outline hover:border-primary font-label text-xs font-bold text-primary transition-colors cursor-pointer lsoe-press"
            >
              {label} →
            </button>
          ))}
        </section>
      </div>

      {/* Still To Collect Today */}
      <section className="bg-surface border border-outline border-l-4 border-l-accent-coral p-6 flex flex-col gap-4 overflow-x-auto">
        <div>
          <h2 className="font-title text-lg font-bold text-primary">Still to collect at venue</h2>
          <p className="font-body text-xs text-on-surface-variant">
            Mark paid once cash or Clover terminal card payment is taken at the front desk.
          </p>
        </div>
        {toCollect.length === 0 ? (
          <p className="font-body text-sm text-on-surface-variant">All pay-at-venue bookings for today are collected.</p>
        ) : (
          <table className="w-full text-sm min-w-[540px]">
            <thead>
              <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
                <th className="py-2">STAR</th>
                <th className="py-2">Session</th>
                <th className="py-2 text-right">Due (incl. HST)</th>
                <th className="py-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {toCollect.map((b) => (
                <tr key={b.id}>
                  <td className="py-2.5 font-semibold text-primary">{b.starName}</td>
                  <td className="py-2.5 text-on-surface">{b.sessionTitle} · {b.time}</td>
                  <td className="py-2.5 text-right font-bold tabular-nums text-primary">${b.amountPaid.toFixed(2)}</td>
                  <td className="py-2.5 text-right">
                    <button
                      type="button"
                      onClick={() => onMarkPaid(b.id)}
                      className="px-4 py-1.5 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-wider hover:bg-primary-hover cursor-pointer lsoe-press"
                    >
                      Mark Paid
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

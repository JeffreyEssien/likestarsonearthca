"use client";

import { useState } from "react";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";
import type { AdminCreditsDto } from "./useAdminData";

interface CreditsMoneyTabProps {
  credits: AdminCreditsDto | null;
  onChanged: (msg: string) => void;
}

export function CreditsMoneyTab({ credits, onChanged }: CreditsMoneyTabProps) {
  const [busyUid, setBusyUid] = useState<string | null>(null);

  if (!credits) {
    return <p className="font-body text-sm text-on-surface-variant">Loading credits &amp; memberships…</p>;
  }

  const adjustCredit = async (userId: string, delta: number, name: string) => {
    setBusyUid(userId);
    try {
      await apiFetch("/api/admin/credits", {
        method: "POST",
        body: JSON.stringify({
          userId,
          delta,
          reason: delta > 0 ? "Admin manual credit grant" : "Admin manual credit deduction",
        }),
      });
      onChanged(`${delta > 0 ? "+1" : "-1"} Play Credit applied for ${name} (logged to ledger & audit).`);
    } finally {
      setBusyUid(null);
    }
  };

  const kpis = [
    { label: "Active Memberships", value: String(credits.stats.activeMemberships), accent: "border-t-secondary" },
    { label: "Bundle Visits Left", value: String(credits.stats.bundleVisitsLeft), accent: "border-t-accent-gold" },
    { label: "Prepaid Collected", value: `$${credits.stats.prepaidCollected.toFixed(2)}`, accent: "border-t-accent-teal" },
    { label: "Club Members", value: String(credits.stats.clubMembers), accent: "border-t-accent-coral" },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <div key={k.label} className={cn("bg-surface border border-outline border-t-4 p-5", k.accent)}>
            <p className="font-label text-[11px] font-bold uppercase tracking-wider text-on-surface-variant">{k.label}</p>
            <p className="font-display text-2xl font-extrabold text-primary mt-1 tabular-nums">{k.value}</p>
          </div>
        ))}
      </div>

      {/* Family Balances + Manual Adjustment */}
      <section className="bg-surface border border-outline p-6 overflow-x-auto">
        <h2 className="font-title text-lg font-bold text-primary mb-1">Family credits &amp; memberships</h2>
        <p className="font-body text-xs text-on-surface-variant mb-4">
          Every manual adjustment writes an immutable entry to both the Credit Ledger and Audit Log.
        </p>
        <table className="w-full text-sm min-w-[680px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">Family</th>
              <th className="py-2">Membership</th>
              <th className="py-2">Club</th>
              <th className="py-2 text-right">Credits Left</th>
              <th className="py-2 text-right">Adjust</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {credits.families.map((f) => (
              <tr key={f.userId}>
                <td className="py-3">
                  <p className="font-semibold text-primary">{f.name}</p>
                  <p className="text-xs text-on-surface-variant">{f.email}</p>
                </td>
                <td className="py-3">
                  <span className={cn("px-2.5 py-0.5 text-xs font-label font-bold", f.membershipActive ? "bg-secondary/15 text-secondary" : "bg-surface-alt text-on-surface-variant")}>
                    {f.membershipActive ? "Active · Bi-weekly" : "None"}
                  </span>
                </td>
                <td className="py-3 text-xs text-on-surface-variant">{f.clubName || "—"}</td>
                <td className="py-3 text-right font-title font-bold text-primary tabular-nums">{f.bundleLeft}</td>
                <td className="py-3 text-right">
                  <div className="inline-flex gap-1.5">
                    <button
                      type="button"
                      disabled={busyUid === f.userId}
                      onClick={() => void adjustCredit(f.userId, 1, f.name)}
                      className="px-2.5 py-1 bg-primary text-on-primary text-xs font-label font-bold cursor-pointer"
                    >
                      +1
                    </button>
                    <button
                      type="button"
                      disabled={busyUid === f.userId || f.bundleLeft === 0}
                      onClick={() => void adjustCredit(f.userId, -1, f.name)}
                      className="px-2.5 py-1 border border-outline text-primary text-xs font-label font-bold disabled:opacity-40 cursor-pointer"
                    >
                      −1
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Purchases + Credit Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-surface border border-outline p-6 overflow-x-auto">
          <h2 className="font-title text-lg font-bold text-primary mb-3">Recent prepaid purchases</h2>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-outline text-left font-label text-on-surface-variant">
                <th className="py-2">Family</th>
                <th className="py-2">Item</th>
                <th className="py-2 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {credits.purchases.map((p) => (
                <tr key={p.id}>
                  <td className="py-2.5 font-semibold text-primary">{p.name}<span className="block font-normal text-on-surface-variant">{p.date}</span></td>
                  <td className="py-2.5 text-on-surface">{p.item}</td>
                  <td className="py-2.5 text-right font-bold tabular-nums text-primary">{p.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="bg-surface border border-outline p-6 overflow-x-auto">
          <h2 className="font-title text-lg font-bold text-primary mb-3">Credit ledger activity</h2>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-outline text-left font-label text-on-surface-variant">
                <th className="py-2">When / Family</th>
                <th className="py-2">Detail</th>
                <th className="py-2 text-right">Δ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {credits.ledger.map((l) => (
                <tr key={l.id}>
                  <td className="py-2.5 font-semibold text-primary">{l.userName}<span className="block font-normal text-on-surface-variant">{l.createdAt}</span></td>
                  <td className="py-2.5 text-on-surface">{l.note}</td>
                  <td className={cn("py-2.5 text-right font-bold tabular-nums", l.delta > 0 ? "text-success" : "text-accent-coral")}>
                    {l.delta > 0 ? `+${l.delta}` : l.delta}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
}

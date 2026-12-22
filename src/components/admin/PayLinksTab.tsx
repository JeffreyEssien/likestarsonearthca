"use client";

import { useState, type FormEvent } from "react";
import { Copy, Plus } from "lucide-react";
import type { AdminPayLink } from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";

interface PayLinksTabProps {
  payLinks: AdminPayLink[];
  onChanged: (msg: string) => void;
}

export function PayLinksTab({ payLinks, onChanged }: PayLinksTabProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [sessionTitle, setSessionTitle] = useState("Open Sensory Play · 90 min");
  const [sessionDate, setSessionDate] = useState("Thu 24 Dec 2026 · 11:30 AM");
  const [amount, setAmount] = useState("28.50");
  const [saving, setSaving] = useState(false);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/api/admin/pay-links", {
        method: "POST",
        body: JSON.stringify({ name, email, sessionTitle, sessionDate, amount: Number(amount), participants: 1 }),
      });
      setName("");
      setEmail("");
      onChanged("Held-spot Pay Link created & emailed to family.");
    } finally {
      setSaving(false);
    }
  };

  const runAction = async (id: string, action: "resend" | "mark_paid" | "release", msg: string) => {
    await apiFetch("/api/admin/pay-links", { method: "PATCH", body: JSON.stringify({ id, action }) });
    onChanged(msg);
  };

  const copyUrl = (token: string) => {
    const url = `${window.location.origin}/checkout?payLink=${token}`;
    void navigator.clipboard?.writeText(url);
    onChanged("Payment link copied to clipboard.");
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleCreate} className="bg-surface border border-outline p-6 flex flex-col gap-4">
        <div>
          <h2 className="font-title text-lg font-bold text-primary">Create held-spot Pay Link</h2>
          <p className="font-body text-xs text-on-surface-variant">
            Hold a spot for a family and email them an online payment link valid for 24 hours.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Guardian name" className="border border-outline px-3 py-2 text-sm" />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Family email" className="border border-outline px-3 py-2 text-sm" />
          <input required value={sessionTitle} onChange={(e) => setSessionTitle(e.target.value)} placeholder="Session title" className="border border-outline px-3 py-2 text-sm" />
          <input value={sessionDate} onChange={(e) => setSessionDate(e.target.value)} placeholder="Date & time" className="border border-outline px-3 py-2 text-sm" />
          <input type="number" step="0.01" required value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Total CAD (incl. HST)" className="border border-outline px-3 py-2 text-sm" />
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 px-5 py-2 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover cursor-pointer lsoe-press"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            {saving ? "Sending…" : "Hold & Send Link"}
          </button>
        </div>
      </form>

      <section className="bg-surface border border-outline p-6 overflow-x-auto">
        <h2 className="font-title text-lg font-bold text-primary mb-4">All Pay Links ({payLinks.length})</h2>
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">Family</th>
              <th className="py-2">Held Spot</th>
              <th className="py-2 text-right">Amount</th>
              <th className="py-2">Status</th>
              <th className="py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {payLinks.map((pl) => (
              <tr key={pl.id}>
                <td className="py-3">
                  <p className="font-semibold text-primary">{pl.name}</p>
                  <p className="text-xs text-on-surface-variant">{pl.email}</p>
                </td>
                <td className="py-3">
                  <p className="text-on-surface">{pl.sessionTitle}</p>
                  <p className="text-xs text-on-surface-variant">{pl.sessionDate}</p>
                </td>
                <td className="py-3 text-right font-bold tabular-nums text-primary">${pl.amount.toFixed(2)}</td>
                <td className="py-3">
                  <span className={cn(
                    "px-2.5 py-0.5 text-xs font-label font-bold uppercase",
                    pl.status === "paid" ? "bg-accent-teal/15 text-primary" : pl.status === "open" ? "bg-accent-gold/25 text-on-accent-gold" : "bg-outline text-on-surface-variant"
                  )}>
                    {pl.status}
                  </span>
                </td>
                <td className="py-3 text-right">
                  <div className="inline-flex flex-wrap justify-end gap-1.5">
                    <button type="button" onClick={() => copyUrl(pl.token)} className="inline-flex items-center gap-1 px-2.5 py-1 border border-outline text-[11px] font-label font-bold text-primary cursor-pointer">
                      <Copy className="w-3 h-3" /> Copy
                    </button>
                    {pl.status === "open" && (
                      <>
                        <button type="button" onClick={() => void runAction(pl.id, "resend", "Extended +24h and resent link.")} className="px-2.5 py-1 bg-secondary text-on-secondary text-[11px] font-label font-bold uppercase cursor-pointer">
                          Resend +24h
                        </button>
                        <button type="button" onClick={() => void runAction(pl.id, "mark_paid", "Marked Pay Link paid.")} className="px-2.5 py-1 bg-primary text-on-primary text-[11px] font-label font-bold uppercase cursor-pointer">
                          Mark Paid
                        </button>
                        <button type="button" onClick={() => void runAction(pl.id, "release", "Released held spot & emailed family.")} className="px-2.5 py-1 border border-error text-error text-[11px] font-label font-bold uppercase cursor-pointer">
                          Release
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

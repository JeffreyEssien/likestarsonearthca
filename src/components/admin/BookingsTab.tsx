"use client";

import { useState } from "react";
import { Mail, Search } from "lucide-react";
import type { AdminBooking } from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";

interface BookingsTabProps {
  bookings: AdminBooking[];
  onChanged: (msg: string) => void;
}

export function BookingsTab({ bookings, onChanged }: BookingsTabProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [busyId, setBusyId] = useState<string | null>(null);

  const filtered = bookings.filter((b) => {
    if (statusFilter !== "all" && b.status !== statusFilter) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      b.starName.toLowerCase().includes(q) ||
      b.guardianName.toLowerCase().includes(q) ||
      b.email.toLowerCase().includes(q) ||
      b.sessionTitle.toLowerCase().includes(q) ||
      b.id.toLowerCase().includes(q)
    );
  });

  const runAction = async (
    id: string,
    action: "mark_paid" | "confirm" | "complete" | "cancel" | "resend",
    msg: string
  ) => {
    setBusyId(id);
    try {
      await apiFetch("/api/admin/bookings", {
        method: "PATCH",
        body: JSON.stringify({ id, action }),
      });
      onChanged(msg);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-surface border border-outline p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by STAR, guardian, email, or booking ID…"
            className="w-full border border-outline pl-9 pr-3 py-2 text-sm font-body"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-outline px-3 py-2 text-xs font-label font-bold uppercase text-primary"
        >
          <option value="all">All statuses</option>
          <option value="pending">Pending / Pay at venue</option>
          <option value="confirmed">Confirmed</option>
          <option value="completed">Attended</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <section className="bg-surface border border-outline p-6 overflow-x-auto">
        <table className="w-full text-sm min-w-[780px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">Booking / STAR</th>
              <th className="py-2">Session &amp; When</th>
              <th className="py-2">Waiver</th>
              <th className="py-2">Status &amp; Payment</th>
              <th className="py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {filtered.map((b) => (
              <tr key={b.id} className={cn(b.status === "cancelled" && "opacity-60")}>
                <td className="py-3">
                  <p className="font-semibold text-primary">{b.starName}</p>
                  <p className="text-xs text-on-surface-variant">
                    {b.guardianName} · <span className="font-mono">{b.id}</span>
                  </p>
                </td>
                <td className="py-3">
                  <p className="text-on-surface">{b.sessionTitle}</p>
                  <p className="text-xs text-on-surface-variant tabular-nums">
                    {b.date} · {b.time} ({b.participants}x)
                  </p>
                </td>
                <td className="py-3">
                  <span className={cn("px-2 py-0.5 text-xs font-label font-bold", b.waiverSigned ? "bg-accent-teal/15 text-primary" : "bg-error/15 text-error")}>
                    {b.waiverSigned ? "Signed" : "Missing"}
                  </span>
                </td>
                <td className="py-3">
                  <span className={cn(
                    "inline-block px-2.5 py-0.5 text-xs font-label font-bold uppercase",
                    b.status === "confirmed" || b.status === "completed"
                      ? "bg-accent-teal/15 text-primary"
                      : b.status === "cancelled"
                        ? "bg-outline text-on-surface-variant"
                        : "bg-accent-coral/20 text-primary"
                  )}>
                    {b.status}
                  </span>
                  <p className="text-xs text-on-surface-variant mt-0.5 tabular-nums">
                    {b.paymentMethod} {b.amountPaid > 0 ? `· $${b.amountPaid.toFixed(2)}` : ""}
                  </p>
                </td>
                <td className="py-3 text-right">
                  <div className="inline-flex flex-wrap justify-end gap-1.5">
                    {b.status === "pending" && (
                      <button
                        type="button"
                        disabled={busyId === b.id}
                        onClick={() => void runAction(b.id, "mark_paid", `Marked ${b.starName} paid & confirmed.`)}
                        className="px-2.5 py-1 bg-primary text-on-primary text-[11px] font-label font-bold uppercase cursor-pointer"
                      >
                        Mark Paid
                      </button>
                    )}
                    {b.status === "confirmed" && (
                      <button
                        type="button"
                        disabled={busyId === b.id}
                        onClick={() => void runAction(b.id, "complete", `Marked ${b.starName} attended.`)}
                        className="px-2.5 py-1 bg-accent-teal text-on-accent-teal text-[11px] font-label font-bold uppercase cursor-pointer"
                      >
                        Attended
                      </button>
                    )}
                    {b.status !== "cancelled" && (
                      <button
                        type="button"
                        disabled={busyId === b.id}
                        onClick={() => void runAction(b.id, "cancel", `Cancelled ${b.id} (credit/refund logged).`)}
                        className="px-2.5 py-1 border border-error text-error text-[11px] font-label font-bold uppercase cursor-pointer"
                      >
                        Cancel
                      </button>
                    )}
                    <button
                      type="button"
                      disabled={busyId === b.id}
                      title="Resend confirmation email"
                      onClick={() => void runAction(b.id, "resend", `Confirmation resent to ${b.email}.`)}
                      className="p-1.5 border border-outline text-primary hover:border-primary cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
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

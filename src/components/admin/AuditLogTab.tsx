"use client";

import { useState } from "react";
import { Download, Lock, Search } from "lucide-react";
import type { AdminAuditEntry } from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";

interface AuditLogTabProps {
  entries: AdminAuditEntry[];
  onExported: (msg: string) => void;
}

const CAT_BADGE: Record<AdminAuditEntry["category"], string> = {
  money: "bg-accent-gold/25 text-on-accent-gold",
  access: "bg-secondary/15 text-secondary",
  record: "bg-accent-teal/15 text-primary",
  data: "bg-accent-coral/20 text-primary",
};

export function AuditLogTab({ entries, onExported }: AuditLogTabProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = entries.filter((e) => {
    if (category !== "all" && e.category !== category) return false;
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      e.actor.toLowerCase().includes(q) ||
      e.action.toLowerCase().includes(q) ||
      e.target.toLowerCase().includes(q) ||
      e.detail.toLowerCase().includes(q)
    );
  });

  const exportCsv = async () => {
    const rows = [
      ["When", "Actor", "Role", "Category", "Action", "Target", "Detail", "Source"],
      ...filtered.map((e) => [e.when, e.actor, e.actorRole, e.category, e.action, e.target, e.detail, e.source]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "likestars-audit-log.csv";
    a.click();
    URL.revokeObjectURL(url);
    await apiFetch("/api/admin/reports", {
      method: "POST",
      body: JSON.stringify({ target: "Audit Log", format: "CSV", detail: `${filtered.length} rows exported` }),
    }).catch(() => {});
    onExported("Audit log CSV downloaded and logged.");
  };

  const moneyCount = entries.filter((e) => e.category === "money").length;
  const accessCount = entries.filter((e) => e.category === "access").length;
  const failedLogins = entries.filter((e) => e.action === "login_failed").length;
  const exportCount = entries.filter((e) => e.category === "data").length;

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-accent-teal/15 border border-accent-teal/30 px-4 py-3 flex items-center gap-2.5 text-xs font-label font-bold text-primary">
        <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
        Append-only. Entries cannot be edited or deleted by anyone, including Super Admins. Retained 7 years.
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-outline border-t-4 border-t-primary p-4">
          <p className="font-label text-[11px] font-bold uppercase text-on-surface-variant">Entries Logged</p>
          <p className="font-display text-2xl font-extrabold text-primary tabular-nums mt-1">{entries.length}</p>
        </div>
        <div className="bg-surface border border-outline border-t-4 border-t-accent-gold p-4">
          <p className="font-label text-[11px] font-bold uppercase text-on-surface-variant">Money Actions</p>
          <p className="font-display text-2xl font-extrabold text-primary tabular-nums mt-1">{moneyCount}</p>
        </div>
        <div className="bg-surface border border-outline border-t-4 border-t-secondary p-4">
          <p className="font-label text-[11px] font-bold uppercase text-on-surface-variant">Access Events</p>
          <p className="font-display text-2xl font-extrabold text-primary tabular-nums mt-1">{accessCount}</p>
          {failedLogins > 0 && <p className="text-xs font-bold text-error mt-0.5">{failedLogins} failed login(s)</p>}
        </div>
        <div className="bg-surface border border-outline border-t-4 border-t-accent-coral p-4">
          <p className="font-label text-[11px] font-bold uppercase text-on-surface-variant">Data Exports</p>
          <p className="font-display text-2xl font-extrabold text-primary tabular-nums mt-1">{exportCount}</p>
        </div>
      </div>

      <div className="bg-surface border border-outline p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by actor, STAR, booking ID, or action…" className="w-full border border-outline pl-9 pr-3 py-2 text-sm" />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border border-outline px-3 py-2 text-xs font-label font-bold uppercase text-primary">
          <option value="all">All categories</option>
          <option value="money">Money</option>
          <option value="access">Access</option>
          <option value="record">Records</option>
          <option value="data">Data exports</option>
        </select>
        <button type="button" onClick={() => void exportCsv()} className="inline-flex items-center gap-2 px-4 py-2 border border-primary text-primary font-label text-xs font-bold uppercase cursor-pointer">
          <Download className="w-3.5 h-3.5" /> Export CSV
        </button>
      </div>

      <section className="bg-surface border border-outline p-6 overflow-x-auto">
        <table className="w-full text-xs sm:text-sm min-w-[760px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">When</th>
              <th className="py-2">Actor</th>
              <th className="py-2">Category</th>
              <th className="py-2">Action</th>
              <th className="py-2">Target</th>
              <th className="py-2">Before → After · Detail</th>
              <th className="py-2 text-right">Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {filtered.map((e) => (
              <tr key={e.id}>
                <td className="py-2.5 text-xs text-on-surface-variant whitespace-nowrap">{e.when}</td>
                <td className="py-2.5 font-semibold text-primary">{e.actor}<span className="block text-[11px] font-normal text-on-surface-variant">{e.actorRole}</span></td>
                <td className="py-2.5">
                  <span className={cn("px-2 py-0.5 text-[11px] font-label font-bold uppercase", CAT_BADGE[e.category])}>
                    {e.category}
                  </span>
                </td>
                <td className="py-2.5 font-mono text-xs text-on-surface">{e.action}</td>
                <td className="py-2.5 text-on-surface">{e.target}</td>
                <td className="py-2.5 text-xs text-on-surface-variant">{e.detail}</td>
                <td className="py-2.5 text-right text-xs text-on-surface-variant whitespace-nowrap">{e.source}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

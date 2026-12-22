"use client";

import { useState } from "react";
import { Download, Search } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";
import type { AdminOverviewDto } from "./useAdminData";

interface PeopleTabProps {
  people: AdminOverviewDto["people"];
  onExported: (msg: string) => void;
}

export function PeopleTab({ people, onExported }: PeopleTabProps) {
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = people.filter((p) => {
    if (!query.trim()) return true;
    const q = query.toLowerCase();
    return (
      p.fullName.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      p.relationships.some((r) => `${r.firstName} ${r.lastName}`.toLowerCase().includes(q))
    );
  });

  const exportCsv = async () => {
    const rows = [
      ["Name", "Email", "Phone", "City", "Play Credits", "Waiver", "Membership", "Linked STARs"],
      ...filtered.map((p) => [
        p.fullName,
        p.email,
        p.phone,
        p.city,
        String(p.playCredits),
        p.waiverStatus,
        p.hasMembership ? "Active" : "None",
        p.relationships.map((r) => `${r.firstName} ${r.lastName} (${r.relationship})`).join("; "),
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "likestars-families.csv";
    a.click();
    URL.revokeObjectURL(url);
    await apiFetch("/api/admin/reports", {
      method: "POST",
      body: JSON.stringify({ target: "People Directory", format: "CSV", detail: `${filtered.length} families exported` }),
    }).catch(() => {});
    onExported(`Exported ${filtered.length} families (logged to Audit Log).`);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="bg-surface border border-outline p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search family guardian, STAR name, or email…"
            className="w-full border border-outline pl-9 pr-3 py-2 text-sm font-body"
          />
        </div>
        <button
          type="button"
          onClick={() => void exportCsv()}
          className="inline-flex items-center gap-2 px-4 py-2 border border-primary text-primary font-label text-xs font-bold uppercase tracking-wider hover:bg-primary hover:text-on-primary transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          Export CSV
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {filtered.map((p) => {
          const open = expandedId === p.id;
          return (
            <div key={p.id} className="bg-surface border border-outline p-5 flex flex-col gap-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-title text-base font-bold text-primary">{p.fullName}</p>
                  <p className="font-body text-xs text-on-surface-variant">
                    {p.email} {p.phone ? `· ${p.phone}` : ""} · {p.city} ({p.postalCode.slice(0, 3)})
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 bg-accent-gold/25 text-on-accent-gold font-label text-xs font-bold tabular-nums">
                    {p.playCredits} Credits
                  </span>
                  {p.hasMembership && (
                    <span className="px-2.5 py-1 bg-secondary/15 text-secondary font-label text-xs font-bold">
                      Member
                    </span>
                  )}
                  <span className={cn("px-2.5 py-1 font-label text-xs font-bold", p.waiverStatus === "accepted" ? "bg-accent-teal/15 text-primary" : "bg-error/15 text-error")}>
                    Waiver: {p.waiverStatus}
                  </span>
                  <button
                    type="button"
                    onClick={() => setExpandedId(open ? null : p.id)}
                    className="px-3 py-1 border border-outline text-xs font-label font-bold text-primary cursor-pointer"
                  >
                    {open ? "Hide" : `STARs (${p.relationships.length})`}
                  </button>
                </div>
              </div>

              {open && (
                <div className="pt-3 border-t border-outline grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {p.relationships.length === 0 ? (
                    <p className="text-xs text-on-surface-variant">No linked family members added yet.</p>
                  ) : (
                    p.relationships.map((r) => (
                      <div key={r.id} className="bg-surface-alt border border-outline p-3 text-xs">
                        <p className="font-bold text-primary">
                          {r.firstName} {r.lastName} <span className="font-normal text-secondary">({r.relationship})</span>
                        </p>
                        <p className="text-on-surface-variant mt-0.5">
                          {r.pronouns ? `Pronouns: ${r.pronouns}` : "No pronouns listed"}
                          {r.dob ? ` · DOB: ${r.dob}` : ""}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { AdminSession } from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";

interface TimesTabProps {
  sessions: AdminSession[];
  onChanged: (msg: string) => void;
}

export function TimesTab({ sessions, onChanged }: TimesTabProps) {
  const [program, setProgram] = useState<AdminSession["program"]>("sensory-play");
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("2026-12-26");
  const [time, setTime] = useState("10:00 AM");
  const [endTime, setEndTime] = useState("11:30 AM");
  const [spots, setSpots] = useState(10);
  const [price, setPrice] = useState("$25");
  const [ageGroup, setAgeGroup] = useState("All ages");
  const [saving, setSaving] = useState(false);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/api/admin/sessions", {
        method: "POST",
        body: JSON.stringify({ program, title, date, time, endTime, spots, price, ageGroup }),
      });
      setTitle("");
      onChanged("Session time added to schedule.");
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (s: AdminSession) => {
    await apiFetch("/api/admin/sessions", {
      method: "PUT",
      body: JSON.stringify({ id: s.id, active: !s.active }),
    });
    onChanged(`${s.title} is now ${!s.active ? "live" : "hidden from public"}.`);
  };

  const removeSession = async (id: string) => {
    await apiFetch(`/api/admin/sessions?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    onChanged("Session removed.");
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleCreate} className="bg-surface border border-outline p-6 flex flex-col gap-4">
        <h2 className="font-title text-lg font-bold text-primary">Add new session time</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
            Program
            <select value={program} onChange={(e) => setProgram(e.target.value as AdminSession["program"])} className="border border-outline px-3 py-2 font-body text-sm text-on-surface font-normal">
              <option value="sensory-play">Sensory Play</option>
              <option value="enrichment-club">Enrichment Club</option>
              <option value="therapeutic-support">Guided Therapy</option>
            </select>
          </label>
          <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant sm:col-span-2">
            Session Title
            <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Open Sensory Play · 90 min" className="border border-outline px-3 py-2 font-body text-sm text-on-surface font-normal" />
          </label>
          <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
            Date
            <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className="border border-outline px-3 py-2 font-body text-sm text-on-surface font-normal" />
          </label>
          <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
            Start Time
            <input required value={time} onChange={(e) => setTime(e.target.value)} className="border border-outline px-3 py-2 font-body text-sm text-on-surface font-normal" />
          </label>
          <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
            End Time
            <input required value={endTime} onChange={(e) => setEndTime(e.target.value)} className="border border-outline px-3 py-2 font-body text-sm text-on-surface font-normal" />
          </label>
          <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
            Capacity / Price
            <div className="grid grid-cols-2 gap-2">
              <input type="number" min={1} max={30} value={spots} onChange={(e) => setSpots(Number(e.target.value))} className="border border-outline px-3 py-2 font-body text-sm text-on-surface font-normal" />
              <input value={price} onChange={(e) => setPrice(e.target.value)} className="border border-outline px-3 py-2 font-body text-sm text-on-surface font-normal" />
            </div>
          </label>
          <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
            Age Group
            <input value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)} className="border border-outline px-3 py-2 font-body text-sm text-on-surface font-normal" />
          </label>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-fit inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-50 cursor-pointer lsoe-press"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          {saving ? "Saving…" : "Add Session"}
        </button>
      </form>

      <section className="bg-surface border border-outline p-6 overflow-x-auto">
        <h2 className="font-title text-lg font-bold text-primary mb-4">
          Scheduled times ({sessions.length})
        </h2>
        <table className="w-full text-sm min-w-[700px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">Session</th>
              <th className="py-2">Date &amp; Time</th>
              <th className="py-2">Price / Ages</th>
              <th className="py-2 text-right">Fill</th>
              <th className="py-2 text-right">Visibility</th>
              <th className="py-2 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {sessions.map((s) => (
              <tr key={s.id} className={cn(!s.active && "opacity-60")}>
                <td className="py-3">
                  <p className="font-semibold text-primary">{s.title}</p>
                  <p className="text-xs text-on-surface-variant">{s.program} · {s.venue}</p>
                </td>
                <td className="py-3 tabular-nums text-xs">
                  <p className="font-semibold text-on-surface">{s.date}</p>
                  <p className="text-on-surface-variant">{s.time} – {s.endTime}</p>
                </td>
                <td className="py-3 text-xs">
                  <span className="font-bold text-primary">{s.price}</span> · {s.ageGroup}
                </td>
                <td className="py-3 text-right tabular-nums font-bold text-primary">
                  {s.booked} / {s.spots}
                </td>
                <td className="py-3 text-right">
                  <button
                    type="button"
                    onClick={() => void toggleActive(s)}
                    className={cn(
                      "px-3 py-1 text-xs font-label font-bold uppercase cursor-pointer",
                      s.active ? "bg-accent-teal/15 text-primary" : "bg-outline text-on-surface-variant"
                    )}
                  >
                    {s.active ? "Live" : "Hidden"}
                  </button>
                </td>
                <td className="py-3 text-right">
                  <button
                    type="button"
                    onClick={() => void removeSession(s.id)}
                    aria-label={`Delete ${s.title}`}
                    className="p-1.5 text-error hover:bg-error/10 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" aria-hidden="true" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

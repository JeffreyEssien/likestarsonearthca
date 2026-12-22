"use client";

import { useState, type FormEvent } from "react";
import { Save } from "lucide-react";
import type { AdminSiteSettings } from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";

interface WebsiteSettingsTabProps {
  initialSettings: AdminSiteSettings | null;
  onSaved: (msg: string) => void;
}

export function WebsiteSettingsTab({ initialSettings, onSaved }: WebsiteSettingsTabProps) {
  const [form, setForm] = useState<AdminSiteSettings>(
    initialSettings || {
      hstRate: 0.14,
      siblingDiscount: 0.1,
      playPrices: { "50": 18, "90": 25, "120": 32 },
      clubPrices: { afterSchoolDay: 30, afterSchoolMonth: 480, story: 25, beats: 30, arts: 30, lego: 30, neon: 30 },
      bundlePrice: 200,
      membershipPrice: 49.99,
    }
  );
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/api/admin/settings", { method: "PUT", body: JSON.stringify(form) });
      onSaved("Website pricing & tax settings updated (logged to Audit Log).");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-surface border border-outline p-6 flex flex-col gap-4">
          <h2 className="font-title text-lg font-bold text-primary">Tax, Discounts &amp; Passes</h2>
          <div className="grid grid-cols-2 gap-3.5">
            <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
              NS HST Rate (%)
              <input
                type="number"
                step="0.5"
                value={+(form.hstRate * 100).toFixed(2)}
                onChange={(e) => setForm({ ...form, hstRate: Number(e.target.value) / 100 })}
                className="border border-outline px-3 py-2 text-sm font-body text-on-surface font-normal"
              />
            </label>
            <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
              Sibling Discount (%)
              <input
                type="number"
                step="1"
                value={+(form.siblingDiscount * 100).toFixed(2)}
                onChange={(e) => setForm({ ...form, siblingDiscount: Number(e.target.value) / 100 })}
                className="border border-outline px-3 py-2 text-sm font-body text-on-surface font-normal"
              />
            </label>
            <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
              10-Visit Bundle ($ CAD)
              <input
                type="number"
                step="1"
                value={form.bundlePrice}
                onChange={(e) => setForm({ ...form, bundlePrice: Number(e.target.value) })}
                className="border border-outline px-3 py-2 text-sm font-body text-on-surface font-normal"
              />
            </label>
            <label className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
              Bi-Weekly Membership ($)
              <input
                type="number"
                step="0.01"
                value={form.membershipPrice}
                onChange={(e) => setForm({ ...form, membershipPrice: Number(e.target.value) })}
                className="border border-outline px-3 py-2 text-sm font-body text-on-surface font-normal"
              />
            </label>
          </div>
        </section>

        <section className="bg-surface border border-outline p-6 flex flex-col gap-4">
          <h2 className="font-title text-lg font-bold text-primary">Open Sensory Play Drop-In Rates</h2>
          <div className="grid grid-cols-3 gap-3.5">
            {(["50", "90", "120"] as const).map((mins) => (
              <label key={mins} className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
                {mins} min ($)
                <input
                  type="number"
                  step="1"
                  value={form.playPrices[mins]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      playPrices: { ...form.playPrices, [mins]: Number(e.target.value) },
                    })
                  }
                  className="border border-outline px-3 py-2 text-sm font-body text-on-surface font-normal"
                />
              </label>
            ))}
          </div>
          <p className="font-body text-xs text-on-surface-variant">
            Prices shown before HST. Syncs directly with live PHP `PUT /settings` when bridged.
          </p>
        </section>
      </div>

      <section className="bg-surface border border-outline p-6 flex flex-col gap-4">
        <h2 className="font-title text-lg font-bold text-primary">Enrichment &amp; Social Club Rates ($ CAD)</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {([
            ["afterSchoolDay", "After School (Day)"],
            ["afterSchoolMonth", "After School (Month)"],
            ["story", "Story & Reading"],
            ["beats", "Beats & Rhythms"],
            ["arts", "Arts & Crafts"],
            ["lego", "Lego Sensory"],
            ["neon", "Neon & Memory"],
          ] as const).map(([key, label]) => (
            <label key={key} className="flex flex-col gap-1 font-label text-xs font-semibold uppercase text-on-surface-variant">
              {label}
              <input
                type="number"
                step="1"
                value={form.clubPrices[key]}
                onChange={(e) =>
                  setForm({
                    ...form,
                    clubPrices: { ...form.clubPrices, [key]: Number(e.target.value) },
                  })
                }
                className="border border-outline px-3 py-2 text-sm font-body text-on-surface font-normal"
              />
            </label>
          ))}
        </div>
      </section>

      <button
        type="submit"
        disabled={saving}
        className="w-fit inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-50 cursor-pointer lsoe-press"
      >
        <Save className="w-4 h-4" aria-hidden="true" />
        {saving ? "Saving Settings…" : "Save Website & Pricing Settings"}
      </button>
    </form>
  );
}

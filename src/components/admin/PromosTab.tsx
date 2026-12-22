"use client";

import { useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import type { AdminPromoCode } from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";

interface PromosTabProps {
  promos: AdminPromoCode[];
  onChanged: (msg: string) => void;
}

export function PromosTab({ promos, onChanged }: PromosTabProps) {
  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"percent" | "fixed">("percent");
  const [discountValue, setDiscountValue] = useState("15");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await apiFetch("/api/admin/promos", {
        method: "POST",
        body: JSON.stringify({ code, discountType, discountValue: Number(discountValue), description }),
      });
      setCode("");
      setDescription("");
      onChanged("Promo code created.");
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (p: AdminPromoCode) => {
    await apiFetch("/api/admin/promos", { method: "PUT", body: JSON.stringify({ id: p.id, active: !p.active }) });
    onChanged(`${p.code} is now ${!p.active ? "active" : "disabled"}.`);
  };

  const removePromo = async (id: string) => {
    await apiFetch(`/api/admin/promos?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    onChanged("Promo code deleted.");
  };

  return (
    <div className="flex flex-col gap-6">
      <form onSubmit={handleCreate} className="bg-surface border border-outline p-6 flex flex-col gap-4">
        <h2 className="font-title text-lg font-bold text-primary">Create promo code</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <input required value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="SPRING15" className="border border-outline px-3 py-2 text-sm font-mono uppercase" />
          <select value={discountType} onChange={(e) => setDiscountType(e.target.value as "percent" | "fixed")} className="border border-outline px-3 py-2 text-sm">
            <option value="percent">Percent (%)</option>
            <option value="fixed">Fixed ($ CAD)</option>
          </select>
          <input type="number" step="0.01" required value={discountValue} onChange={(e) => setDiscountValue(e.target.value)} placeholder="15" className="border border-outline px-3 py-2 text-sm" />
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Applies to…" className="border border-outline px-3 py-2 text-sm" />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-fit inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover cursor-pointer lsoe-press"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          {saving ? "Creating…" : "Create Promo"}
        </button>
      </form>

      <section className="bg-surface border border-outline p-6 overflow-x-auto">
        <table className="w-full text-sm min-w-[600px]">
          <thead>
            <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
              <th className="py-2">Code</th>
              <th className="py-2">Discount</th>
              <th className="py-2">Description</th>
              <th className="py-2 text-right">Uses</th>
              <th className="py-2 text-right">Status</th>
              <th className="py-2 text-right">Delete</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline">
            {promos.map((p) => (
              <tr key={p.id}>
                <td className="py-3 font-mono font-bold text-primary">{p.code}</td>
                <td className="py-3 font-bold text-secondary tabular-nums">
                  {p.discountType === "percent" ? `${p.discountValue}%` : `$${p.discountValue.toFixed(2)}`}
                </td>
                <td className="py-3 text-on-surface">{p.description}</td>
                <td className="py-3 text-right tabular-nums">{p.uses}</td>
                <td className="py-3 text-right">
                  <button
                    type="button"
                    onClick={() => void toggleActive(p)}
                    className={cn("px-3 py-1 text-xs font-label font-bold uppercase cursor-pointer", p.active ? "bg-accent-teal/15 text-primary" : "bg-outline text-on-surface-variant")}
                  >
                    {p.active ? "Active" : "Disabled"}
                  </button>
                </td>
                <td className="py-3 text-right">
                  <button type="button" onClick={() => void removePromo(p.id)} aria-label={`Delete ${p.code}`} className="p-1.5 text-error hover:bg-error/10 cursor-pointer">
                    <Trash2 className="w-4 h-4" />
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

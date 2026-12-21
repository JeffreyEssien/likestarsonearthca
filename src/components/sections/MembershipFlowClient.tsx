"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Minus, Plus } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";

const PROVINCES = [
  "Nova Scotia", "New Brunswick", "Prince Edward Island", "Newfoundland and Labrador",
  "Ontario", "Quebec", "Manitoba", "Saskatchewan", "Alberta", "British Columbia",
];

export function MembershipFlowClient() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [qty, setQty] = useState(1);
  const [whoFor, setWhoFor] = useState("My child or a child in my care");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [province, setProvince] = useState("Nova Scotia");
  const [starName, setStarName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [receiptId, setReceiptId] = useState<string | null>(null);

  const subtotal = 49.99 * qty;
  const hst = +(subtotal * 0.14).toFixed(2);
  const total = (subtotal + hst).toFixed(2);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    if (step < 3) {
      setStep((s) => (s + 1) as 1 | 2 | 3);
      return;
    }
    setSubmitting(true);
    try {
      const res = await apiFetch<{ receipt: { id: string } }>("/api/membership", {
        method: "POST",
        body: JSON.stringify({ firstName, lastName, email, phone, whoFor, province, quantity: qty, starName }),
      });
      setReceiptId(res.receipt.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Enrollment failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <form onSubmit={handleSubmit} className="lg:col-span-8 bg-surface-alt border border-outline p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex items-center gap-3 border-b border-outline pb-4 font-label text-xs font-semibold uppercase tracking-wider">
          {([
            [1, "1 Your info"],
            [2, "2 Your STAR"],
            [3, "3 Payment"],
          ] as const).map(([num, label]) => (
            <button
              key={num}
              type="button"
              onClick={() => setStep(num)}
              className={cn("px-3 py-1.5 cursor-pointer", step === num ? "bg-primary text-on-primary" : "text-on-surface-variant")}
            >
              {label}
            </button>
          ))}
        </div>

        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
              First name
              <input required value={firstName} onChange={(e) => setFirstName(e.target.value)} className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface font-normal" />
            </label>
            <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
              Last name
              <input required value={lastName} onChange={(e) => setLastName(e.target.value)} className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface font-normal" />
            </label>
            <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
              Email
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface font-normal" />
            </label>
            <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
              Phone number
              <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(902) 412-9400" className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface font-normal" />
            </label>
            <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant sm:col-span-2">
              This membership is for
              <select value={whoFor} onChange={(e) => setWhoFor(e.target.value)} className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface font-normal">
                <option>My child or a child in my care</option>
                <option>Myself</option>
                <option>An adult I support</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
              Province / Territory
              <select value={province} onChange={(e) => setProvince(e.target.value)} className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface font-normal">
                {PROVINCES.map((p) => <option key={p}>{p}</option>)}
              </select>
            </label>
            <div className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
              Memberships (for siblings)
              <div className="inline-flex items-center border border-outline bg-surface w-fit">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="px-3 py-2.5 hover:bg-surface-alt cursor-pointer">
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 font-title text-sm font-bold text-primary tabular-nums">{qty}</span>
                <button type="button" onClick={() => setQty((q) => Math.min(5, q + 1))} aria-label="Increase quantity" className="px-3 py-2.5 hover:bg-surface-alt cursor-pointer">
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
              STAR&apos;s Name
              <input required value={starName} onChange={(e) => setStarName(e.target.value)} placeholder="Participant name" className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface font-normal" />
            </label>
            <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
              Sensory Preferences &amp; Comfort Notes
              <textarea rows={4} placeholder="Lighting, sound levels, favorite activities, or communication cues..." className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface font-normal" />
            </label>
          </div>
        )}

        {step === 3 && (
          <div className="flex flex-col gap-4">
            <p className="font-body text-sm text-on-surface-variant">
              Bi-weekly billing (${subtotal.toFixed(2)} + HST) via local test checkout with 30-day cancellation notice per our{" "}
              <Link href="/membership-agreement" className="underline text-primary font-semibold">Membership Agreement</Link>.
            </p>
            <label className="flex items-center gap-2.5 font-body text-sm text-on-surface">
              <input type="checkbox" required className="w-4 h-4 accent-primary" />
              <span>I agree to the Like Stars on Earth (Sensory Centre) Inc. Membership Agreement.</span>
            </label>
          </div>
        )}

        {error && <p role="alert" className="text-xs font-body font-semibold text-error">{error}</p>}

        {receiptId ? (
          <div role="status" className="bg-surface border border-success p-4 flex flex-col gap-2 text-success">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span className="font-body text-sm text-on-surface">
                Membership active! Receipt <strong>{receiptId}</strong> saved to your portal.
              </span>
            </div>
            <Link href="/dashboard?tab=membership" className="font-label text-xs font-semibold text-primary underline">
              Open Participant Portal →
            </Link>
          </div>
        ) : (
          <button type="submit" disabled={submitting} className="w-full sm:w-fit px-8 py-4 bg-primary text-on-primary font-label text-sm font-semibold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-50 cursor-pointer lsoe-press">
            {submitting ? "Enrolling…" : step < 3 ? "Continue" : `Complete Enrollment ($${total})`}
          </button>
        )}
      </form>

      <aside className="lg:col-span-4 bg-primary text-on-primary p-7 flex flex-col gap-4">
        <span className="font-label text-xs font-semibold uppercase tracking-widest text-accent-gold">Membership Summary</span>
        <h3 className="font-display text-2xl font-bold lowercase">sensory play &amp; exploration membership</h3>
        <dl className="flex flex-col gap-2 text-sm border-y border-white/15 py-4 tabular-nums">
          <div className="flex justify-between"><dt>Bi-weekly ({qty}x)</dt><dd>${subtotal.toFixed(2)}</dd></div>
          <div className="flex justify-between"><dt>HST (14%)</dt><dd>${hst.toFixed(2)}</dd></div>
          <div className="flex justify-between font-bold text-base pt-2 border-t border-white/15"><dt>Due today</dt><dd>${total}</dd></div>
        </dl>
        <p className="font-body text-xs text-on-primary/85">
          Cancel anytime with 30 days&apos; notice. Pause 2–8 weeks per year with 7 days&apos; notice.
        </p>
      </aside>
    </div>
  );
}

"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, CreditCard, Lock } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";
import type { PublicUser } from "@/server/db/types";
import {
  CHECKOUT_ITEMS,
  CheckoutSummaryAside,
  type CheckoutItem,
} from "./CheckoutSummaryAside";

export function CheckoutClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawItem = searchParams.get("item");
  const initialItem: CheckoutItem = rawItem === "membership" ? "membership" : "bundle";

  const [item, setItem] = useState<CheckoutItem>(initialItem);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ receiptId: string; credits: number } | null>(null);

  useEffect(() => {
    void apiFetch<{ user: PublicUser | null }>("/api/auth/me")
      .then((res) => {
        if (!res.user) return;
        setFullName((v) => v || res.user!.fullName);
        setEmail((v) => v || res.user!.email);
      })
      .catch(() => {});
  }, []);

  const current = CHECKOUT_ITEMS[item];
  const total = (current.subtotal + +(current.subtotal * 0.14).toFixed(2)).toFixed(2);

  const handlePay = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await apiFetch<{ playCredits: number; receipt: { id: string } }>("/api/credits", {
        method: "POST",
        body: JSON.stringify({ type: item, fullName, email }),
      });
      setDone({ receiptId: res.receipt.id, credits: res.playCredits });
      window.setTimeout(() => {
        router.push(`/dashboard?tab=membership&purchased=${item}`);
      }, 1500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment could not be completed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 bg-surface-alt border border-outline p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline pb-4">
          <div className="flex gap-2">
            {(["bundle", "membership"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => { setItem(key); setDone(null); setError(null); }}
                className={cn(
                  "px-4 py-2 font-label text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors",
                  item === key
                    ? "bg-primary text-on-primary"
                    : "bg-surface border border-outline text-on-surface hover:border-primary"
                )}
              >
                {key === "bundle" ? "10-Visit Bundle" : "Membership"}
              </button>
            ))}
          </div>
          <Link
            href="/dashboard?tab=membership"
            className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to Portal
          </Link>
        </div>

        {done ? (
          <div role="status" className="bg-surface border border-success p-6 flex flex-col gap-4">
            <div className="flex items-start gap-3 text-success">
              <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" />
              <div className="flex flex-col gap-1 text-on-surface">
                <h2 className="font-display text-2xl font-bold text-primary">
                  Purchase Confirmed!
                </h2>
                <p className="font-body text-sm text-on-surface-variant">
                  Receipt <strong>{done.receiptId}</strong> saved to your account.
                  {item === "bundle"
                    ? ` Your Play Credits balance is now ${done.credits}.`
                    : " Your unlimited standard play membership is now active."}
                </p>
                <p className="font-label text-xs font-semibold text-secondary pt-1">
                  Redirecting you to your Participant Portal…
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/dashboard?tab=membership&purchased=${item}`}
                className="px-6 py-3 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover lsoe-press"
              >
                Open Credits &amp; Receipts →
              </Link>
              <Link
                href="/book"
                className="px-6 py-3 border border-outline bg-surface-alt text-primary font-label text-xs font-bold uppercase tracking-widest hover:border-primary"
              >
                Book a Session
              </Link>
            </div>
          </div>
        ) : (
          <form onSubmit={handlePay} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
                Full Name
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Maya MacLeod"
                  className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface font-normal"
                />
              </label>
              <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
                Receipt Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="demo@likestarsonearth.ca"
                  className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm text-on-surface font-normal"
                />
              </label>
            </div>

            <div className="bg-surface border border-outline p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-label text-xs font-bold uppercase tracking-wider text-primary">
                  <CreditCard className="w-4 h-4 text-secondary" aria-hidden="true" />
                  Clover Test Card (Preview Mode)
                </span>
                <span className="inline-flex items-center gap-1 font-label text-[11px] text-on-surface-variant">
                  <Lock className="w-3 h-3" aria-hidden="true" />
                  No real charge
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs text-on-surface-variant bg-surface-alt border border-outline px-3 py-2.5">
                <span>•••• •••• •••• 4242</span>
                <span>EXP 12/29</span>
                <span>CVC 424</span>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-body font-semibold text-error">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 bg-primary text-on-primary font-label text-xs sm:text-sm font-bold uppercase tracking-[0.16em] hover:bg-primary-hover disabled:opacity-50 cursor-pointer lsoe-press"
            >
              {submitting ? "Processing Payment…" : `Complete Purchase — $${total} CAD`}
            </button>
          </form>
        )}
      </div>

      <CheckoutSummaryAside item={item} />
    </div>
  );
}

"use client";

import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { CREDIT_PRICE_CARDS, type PurchaseRecord } from "@/data/dashboard";
import { cn } from "@/lib/cn";

interface CreditsTabProps {
  playCredits: number;
  hasMembership: boolean;
  purchases: PurchaseRecord[];
  purchased?: string | null;
}

export function CreditsTab({
  playCredits,
  hasMembership,
  purchases,
  purchased,
}: CreditsTabProps) {
  return (
    <div className="flex flex-col gap-7">
      {purchased && (
        <div role="status" className="bg-surface border border-success p-4 flex items-center gap-3 text-success">
          <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
          <p className="font-body text-sm text-on-surface">
            {purchased === "bundle"
              ? "10-Visit Sensory Play Bundle confirmed! Your 10 Play Credits and receipt have been added below."
              : "Sensory Play & Exploration Membership is now active! Your receipt has been added below."}
          </p>
        </div>
      )}
      <p className="font-body text-sm text-on-surface-variant max-w-3xl leading-relaxed">
        These are in-app credits on this account for participants to use for
        Sensory Play and Exploration Sessions. A 10-visit bundle gives you 10
        Sensory Play credits, each good for a standard 90-minute visit. The
        Sensory Play and Exploration Membership gives unlimited standard
        90-minute visits, billed bi-weekly. Both apply automatically at Sensory
        Play checkout.
      </p>

      {/* Account Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-surface border border-outline p-5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
            Play credits
          </span>
          <p className="font-display text-3xl font-extrabold text-primary mt-1 tabular-nums">
            {playCredits}
          </p>
          <p className="font-body text-xs text-on-surface-variant mt-1">
            Remaining on this account
          </p>
        </div>
        <div className="bg-surface border border-outline p-5">
          <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
            Membership
          </span>
          <p className="font-display text-3xl font-extrabold text-primary mt-1">
            {hasMembership ? "Active" : "None"}
          </p>
          <p className="font-body text-xs text-on-surface-variant mt-1">
            {hasMembership
              ? "Unlimited 90-min standard visits ($49.99 bi-weekly)"
              : "Sign up below for unlimited standard visits"}
          </p>
        </div>
      </div>

      {/* Purchase History */}
      <section className="bg-surface border border-outline p-6 flex flex-col gap-4">
        <div>
          <h3 className="font-title text-base font-bold text-primary">
            Purchase history
          </h3>
          <p className="font-body text-xs text-on-surface-variant">
            Bundles and memberships purchased on this account.
          </p>
        </div>
        {purchases.length === 0 ? (
          <p className="font-body text-sm text-on-surface-variant py-3">
            No purchases yet. Buy a bundle or membership below and it will appear here.
          </p>
        ) : (
          <div className="flex flex-col divide-y divide-outline border-t border-outline">
            {purchases.map((p) => (
              <div key={p.id} className="py-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                <div>
                  <p className="font-semibold text-primary">{p.item}</p>
                  <p className="text-xs text-on-surface-variant">{p.date} · {p.method}</p>
                </div>
                <span className="font-title font-bold text-primary tabular-nums">{p.amount}</span>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Visit Prices Reference Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CREDIT_PRICE_CARDS.map((card) => (
          <div
            key={card.title}
            className={cn(
              "p-5 border flex flex-col gap-2",
              card.popular ? "bg-surface border-primary" : "bg-surface border-outline"
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-title text-sm font-bold text-primary">{card.title}</span>
              {card.popular && (
                <span className="px-2 py-0.5 bg-accent-gold text-on-accent-gold font-label text-[10px] font-bold uppercase tracking-wider">
                  Most popular
                </span>
              )}
            </div>
            <p className="font-display text-2xl font-extrabold text-primary tabular-nums">
              {card.price} <span className="text-xs font-body font-normal text-on-surface-variant">+ HST</span>
            </p>
            <p className="font-body text-xs text-on-surface-variant">{card.note}</p>
          </div>
        ))}
      </div>

      {/* Buy Credits / Membership Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article className="bg-accent-gold text-on-accent-gold p-7 flex flex-col justify-between gap-5 lsoe-card">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-semibold uppercase tracking-widest">
              $20 / visit · Save 20%
            </span>
            <h3 className="font-display text-2xl font-bold">10-Visit Bundle</h3>
            <p className="font-display text-3xl font-extrabold tabular-nums">
              $200 one-time
            </p>
            <p className="font-label text-xs font-semibold">$228 including HST</p>
            <p className="font-body text-sm leading-relaxed mt-1">
              Adds 10 Sensory Play credits to this account. Each credit covers
              one standard visit. Credits do not expire. Cancel at least 24 hours
              before the session and the credit returns automatically.
            </p>
          </div>
          <Link
            href="/checkout?item=bundle"
            className="w-fit px-7 py-3.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press"
          >
            Buy bundle →
          </Link>
        </article>

        <article className="bg-secondary text-on-secondary p-7 flex flex-col justify-between gap-5 lsoe-card">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-semibold uppercase tracking-widest text-accent-gold">
              + HST · Renews automatically every two weeks
            </span>
            <h3 className="font-display text-2xl font-bold">
              Sensory Play &amp; Exploration Membership
            </h3>
            <p className="font-display text-3xl font-extrabold tabular-nums">
              $49.99 bi-weekly
            </p>
            <p className="font-body text-sm leading-relaxed mt-1 text-on-secondary/90">
              Enjoy unlimited standard visits (90 minutes of immersive sensory
              play experiences) plus early access registration for our enrichment
              clubs and special offers on sensory-friendly birthday parties.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={hasMembership ? "/membership" : "/checkout?item=membership"}
              className="px-7 py-3.5 bg-accent-coral text-on-accent-coral font-label text-xs font-semibold uppercase tracking-widest hover:bg-accent-gold lsoe-press"
            >
              {hasMembership ? "Active · Add Sibling →" : "Buy membership →"}
            </Link>
            <Link href="/membership" className="font-label text-xs underline">
              Multi-sibling checkout →
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}

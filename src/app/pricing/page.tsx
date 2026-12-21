import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { InnerPageHero } from "@/components/ui/InnerPageHero";
import { CLUB_RATES, SENSORY_PLAY_RATES } from "@/data/pricing";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Sensory Play Pricing in Bedford, NS",
};

export default function PricingPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="Visit · Rates & Passes"
        title="pricing"
        subtitle="Open play, clubs, and memberships. Guided Therapy is billed separately. Prices shown before HST."
        ctaLabel="Book a Visit"
        ctaHref="/book"
        imageSrc="/images/image_1.png"
        imageAlt="Calm sunlit sensory play studio in Bedford"
        tint="secondary"
      />

      {/* Sensory Play Rates */}
      <section id="pricing" className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-primary lowercase">
              sensory play
            </h2>
            <span className="font-label text-xs sm:text-sm font-semibold text-secondary">
              Two or more from the same household: 10% off the visit total.
            </span>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {SENSORY_PLAY_RATES.map((rate, idx) => (
              <Reveal key={rate.duration} delay={idx * 0.08} className="h-full">
                <article
                  className={cn(
                    "h-full p-8 border flex flex-col justify-between gap-6 lsoe-card",
                    rate.popular
                      ? "bg-primary text-on-primary border-primary"
                      : "bg-surface-alt text-on-surface border-outline"
                  )}
                >
                  <div className="flex flex-col gap-2">
                    {rate.popular && (
                      <span className="w-fit px-3 py-1 bg-accent-gold text-on-accent-gold font-label text-xs font-semibold uppercase tracking-widest">
                        Most popular
                      </span>
                    )}
                    <h3 className="font-display text-2xl font-bold">{rate.duration}</h3>
                    <p className="font-display text-4xl font-extrabold tabular-nums">
                      {rate.price}
                    </p>
                    <p className={cn("font-body text-sm", rate.popular ? "text-on-primary/85" : "text-on-surface-variant")}>
                      {rate.note}
                    </p>
                  </div>
                  <Link
                    href="/book?program=sensory-play"
                    className={cn(
                      "w-full inline-flex items-center justify-center px-6 py-3.5 font-label text-xs font-semibold uppercase tracking-widest transition-colors lsoe-press",
                      rate.popular
                        ? "bg-accent-coral text-on-accent-coral hover:bg-accent-gold"
                        : "bg-primary text-on-primary hover:bg-primary-hover"
                    )}
                  >
                    Book {rate.duration}
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bundles & Membership */}
      <section className="bg-surface-alt py-16 sm:py-24 px-6 sm:px-8 border-t border-outline">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">
              bundles &amp; membership
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <Reveal className="h-full">
              <article className="h-full bg-accent-gold text-on-accent-gold p-8 flex flex-col justify-between gap-6 lsoe-card">
                <div className="flex flex-col gap-3">
                  <span className="font-label text-xs font-semibold uppercase tracking-widest">
                    Save 20% vs 90-minute drop-in
                  </span>
                  <h3 className="font-display text-3xl font-bold lowercase">10-visit bundle</h3>
                  <p className="font-display text-4xl font-extrabold tabular-nums">$200</p>
                  <p className="font-body text-sm">
                    $20 / visit. Credits never expire and are applied
                    automatically at Sensory Play checkout. HST added at checkout.
                  </p>
                </div>
                <Link
                  href="/dashboard?tab=membership"
                  className="w-full sm:w-fit inline-flex items-center justify-center px-8 py-4 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press"
                >
                  Buy 10-Visit Bundle
                </Link>
              </article>
            </Reveal>

            <Reveal delay={0.1} className="h-full">
              <article className="h-full bg-secondary text-on-secondary p-8 flex flex-col justify-between gap-6 lsoe-card">
                <div className="flex flex-col gap-3">
                  <span className="font-label text-xs font-semibold uppercase tracking-widest text-accent-gold">
                    Unlimited Standard Play
                  </span>
                  <h3 className="font-display text-3xl font-bold lowercase">
                    sensory play &amp; exploration membership
                  </h3>
                  <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums">
                    $49.99 bi-weekly + HST
                  </p>
                  <ul className="flex flex-col gap-2 pt-1 font-body text-sm">
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 shrink-0 mt-0.5 text-accent-gold" />Unlimited 90-minute standard visits</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 shrink-0 mt-0.5 text-accent-gold" />Early access registration for clubs and events</li>
                    <li className="flex items-start gap-2"><Check className="w-4 h-4 shrink-0 mt-0.5 text-accent-gold" />Special offers for sensory-friendly birthday parties</li>
                  </ul>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href="/membership" className="inline-flex items-center justify-center px-8 py-4 bg-accent-coral text-on-accent-coral font-label text-xs font-semibold uppercase tracking-widest hover:bg-accent-gold lsoe-press">
                    Join Membership
                  </Link>
                  <Link href="/membership-agreement" className="font-label text-xs font-semibold underline">
                    Membership Agreement
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Clubs Pricing */}
      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8 border-t border-outline">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <Reveal className="flex flex-col gap-2 max-w-3xl">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">
              enrichment &amp; social clubs
            </h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant">
              Join a club first to go on the roster — checkout will only accept
              that club&apos;s times until you leave. Club session fees are charged
              when you book. Club join is not a membership pass.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLUB_RATES.map((club, idx) => (
              <Reveal key={club.name} delay={idx * 0.05}>
                <div className="bg-surface-alt border border-outline p-6 flex flex-col justify-between gap-4 h-full">
                  <div>
                    <span className="font-label text-xs font-semibold uppercase tracking-wider text-secondary">
                      {club.ages}
                    </span>
                    <h3 className="font-title text-lg font-bold text-primary mt-1">
                      {club.name}
                    </h3>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <span className="font-title text-base font-bold text-primary tabular-nums">
                      {club.price}
                    </span>
                    <Link href="/dashboard?tab=clubs" className="font-label text-xs font-semibold uppercase tracking-wider text-secondary hover:underline">
                      Join roster →
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FullBleedBanner
        title="we believe access matters."
        subtitle="Limited partner support is available for select memberships and programs."
        ctaLabel="Contact us about support"
        ctaHref="/contact"
        imageSrc="/images/image_5.png"
        imageAlt="Supportive sensory facilitator at Like Stars on Earth"
      />
    </main>
  );
}

"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { InnerPageHero } from "@/components/ui/InnerPageHero";
import { cn } from "@/lib/cn";

export function PricingPageView() {
  const { content } = useSiteContent();
  const pr = content.pricing;

  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow={pr.pricingHero.eyebrow}
        title={pr.pricingHero.title}
        subtitle={pr.pricingHero.subtitle}
        ctaLabel={pr.pricingHero.ctaLabel}
        ctaHref={pr.pricingHero.ctaHref}
        imageSrc={pr.pricingHero.imageSrc}
        imageAlt={pr.pricingHero.imageAlt}
        tint="secondary"
      />

      <section id="pricing" className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-primary lowercase">{pr.playHeading}</h2>
            <span className="font-label text-xs sm:text-sm font-semibold text-secondary">{pr.householdNote}</span>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {pr.playRates.map((rate, idx) => (
              <Reveal key={`${rate.duration}-${idx}`} delay={idx * 0.08} className="h-full">
                <article className={cn("h-full p-8 border flex flex-col justify-between gap-6 lsoe-card", rate.popular ? "bg-primary text-on-primary border-primary" : "bg-surface-alt text-on-surface border-outline")}>
                  <div className="flex flex-col gap-2">
                    {rate.popular && (
                      <span className="w-fit px-3 py-1 bg-accent-gold text-on-accent-gold font-label text-xs font-semibold uppercase tracking-widest">
                        Most popular
                      </span>
                    )}
                    <h3 className="font-display text-2xl font-bold">{rate.duration}</h3>
                    <p className="font-display text-4xl font-extrabold tabular-nums">{rate.price}</p>
                    <p className={cn("font-body text-sm", rate.popular ? "text-on-primary/85" : "text-on-surface-variant")}>{rate.note}</p>
                  </div>
                  <Link
                    href="/book?program=sensory-play"
                    className={cn(
                      "w-full inline-flex items-center justify-center px-6 py-3.5 font-label text-xs font-semibold uppercase tracking-widest transition-colors lsoe-press",
                      rate.popular ? "bg-accent-coral text-on-accent-coral hover:bg-accent-gold" : "bg-primary text-on-primary hover:bg-primary-hover"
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

      <section className="bg-surface-alt py-16 sm:py-24 px-6 sm:px-8 border-t border-outline">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">{pr.bundlesHeading}</h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <Reveal className="h-full">
              <article className="h-full bg-accent-gold text-on-accent-gold p-8 flex flex-col justify-between gap-6 lsoe-card">
                <div className="flex flex-col gap-3">
                  <span className="font-label text-xs font-semibold uppercase tracking-widest">{pr.bundleCard.eyebrow}</span>
                  <h3 className="font-display text-3xl font-bold lowercase">{pr.bundleCard.title}</h3>
                  <p className="font-display text-4xl font-extrabold tabular-nums">{pr.bundleCard.price}</p>
                  <p className="font-body text-sm">{pr.bundleCard.body}</p>
                </div>
                <Link href="/checkout?item=bundle" className="w-full sm:w-fit inline-flex items-center justify-center px-8 py-4 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press">
                  {pr.bundleCard.ctaLabel}
                </Link>
              </article>
            </Reveal>

            <Reveal delay={0.1} className="h-full">
              <article className="h-full bg-secondary text-on-secondary p-8 flex flex-col justify-between gap-6 lsoe-card">
                <div className="flex flex-col gap-3">
                  <span className="font-label text-xs font-semibold uppercase tracking-widest text-accent-gold">{pr.membershipCard.eyebrow}</span>
                  <h3 className="font-display text-3xl font-bold lowercase">{pr.membershipCard.title}</h3>
                  <p className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums">{pr.membershipCard.price}</p>
                  <ul className="flex flex-col gap-2 pt-1 font-body text-sm">
                    {pr.membershipCard.perks.map((perk) => (
                      <li key={perk} className="flex items-start gap-2">
                        <Check className="w-4 h-4 shrink-0 mt-0.5 text-accent-gold" />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap items-center gap-4">
                  <Link href="/membership" className="inline-flex items-center justify-center px-8 py-4 bg-accent-coral text-on-accent-coral font-label text-xs font-semibold uppercase tracking-widest hover:bg-accent-gold lsoe-press">
                    {pr.membershipCard.ctaLabel}
                  </Link>
                  <Link href="/membership-agreement" className="font-label text-xs font-semibold underline">
                    {pr.membershipCard.agreementLabel}
                  </Link>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8 border-t border-outline">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <Reveal className="flex flex-col gap-2 max-w-3xl">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">{pr.clubsHeading}</h2>
            <p className="font-body text-sm sm:text-base text-on-surface-variant">{pr.clubsBody}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {pr.clubRates.map((club, idx) => (
              <Reveal key={`${club.name}-${idx}`} delay={idx * 0.05}>
                <div className="bg-surface-alt border border-outline p-6 flex flex-col justify-between gap-4 h-full">
                  <div>
                    <span className="font-label text-xs font-semibold uppercase tracking-wider text-secondary">{club.ages}</span>
                    <h3 className="font-title text-lg font-bold text-primary mt-1">{club.name}</h3>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-outline">
                    <span className="font-title text-base font-bold text-primary tabular-nums">{club.price}</span>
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
        title={pr.pricingBanner.title}
        subtitle={pr.pricingBanner.subtitle}
        ctaLabel={pr.pricingBanner.ctaLabel}
        ctaHref={pr.pricingBanner.ctaHref}
        imageSrc={pr.pricingBanner.imageSrc}
        imageAlt={pr.pricingBanner.imageAlt}
      />
    </main>
  );
}

"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { ComplianceTabsClient } from "@/components/sections/ComplianceTabsClient";
import { CheckmarkItem } from "@/components/ui/CheckmarkItem";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

const PILLAR_TONES = [
  "bg-accent-gold text-on-accent-gold lsoe-angled-left",
  "bg-accent-coral text-on-accent-coral lsoe-angled-right",
  "bg-accent-teal text-on-accent-teal lsoe-angled-left",
];

export function CareersPageView() {
  const { content } = useSiteContent();
  const v = content.visit;

  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow={v.careersHero.eyebrow}
        title={v.careersHero.title}
        subtitle={v.careersHero.subtitle}
        ctaLabel={v.careersHero.ctaLabel}
        ctaHref={v.careersHero.ctaHref}
        imageSrc={v.careersHero.imageSrc}
        imageAlt={v.careersHero.imageAlt}
        tint="secondary"
      />

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-10">
            <Reveal className="lg:col-span-8 flex flex-col gap-6">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-primary lowercase">{v.careersHeading}</h2>
              <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">{v.careersBody}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 pt-2">
                {v.benefits.map((item) => (
                  <CheckmarkItem key={item} label={item} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-4 flex lg:justify-end">
              <a href={v.careersHero.ctaHref} className="inline-flex items-center justify-center px-8 py-4 rounded-none bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-widest hover:bg-secondary-hover lsoe-press">
                {v.careersCtaLabel}
              </a>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {v.culturePillars.map((item, idx) => (
              <Reveal key={`${item.title}-${idx}`} delay={idx * 0.08} className="h-full">
                <article className={`h-full p-7 pt-10 flex flex-col gap-3 shadow-sm ${PILLAR_TONES[idx % PILLAR_TONES.length]}`}>
                  <h3 className="font-display text-2xl font-extrabold lowercase">{item.title}</h3>
                  <p className="font-body text-sm sm:text-base leading-relaxed">{item.body}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="bg-surface-alt border border-outline p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-primary lowercase">{v.openPositionsHeading}</h3>
              <p className="font-body text-sm text-on-surface-variant mt-1 max-w-xl">{v.openPositionsBody}</p>
            </div>
            <Link href="/contact" className="px-7 py-3.5 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover shrink-0 lsoe-press">
              {v.openPositionsCta}
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export function AccessibilityPageView() {
  const { content } = useSiteContent();
  const h = content.visit.accessibilityHero;
  return (
    <main className="flex-1">
      <InnerPageHero eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} ctaLabel={h.ctaLabel} ctaHref={h.ctaHref} imageSrc={h.imageSrc} imageAlt={h.imageAlt} />
      <ComplianceTabsClient />
    </main>
  );
}

export function PrivacyPageView() {
  const { content } = useSiteContent();
  const v = content.visit;
  const h = v.privacyHero;
  return (
    <main className="flex-1">
      <InnerPageHero eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} ctaLabel={h.ctaLabel} ctaHref={h.ctaHref} imageSrc={h.imageSrc} imageAlt={h.imageAlt} />

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          {v.privacySections.map((s, idx) => (
            <Reveal key={`${s.title}-${idx}`} delay={idx * 0.05}>
              <article className="bg-surface-alt border border-outline border-l-4 border-l-secondary p-6 flex flex-col gap-2">
                <h2 className="font-title text-lg font-bold text-primary">{s.title}</h2>
                <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">{s.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}

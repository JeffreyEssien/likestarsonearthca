"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export function GuidedTherapyPageView() {
  const { content } = useSiteContent();
  const gt = content.programs.guidedTherapy;

  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow={gt.hero.eyebrow}
        title={gt.hero.title}
        subtitle={gt.hero.subtitle}
        ctaLabel={gt.hero.ctaLabel}
        ctaHref={gt.hero.ctaHref}
        imageSrc={gt.hero.imageSrc}
        imageAlt={gt.hero.imageAlt}
      />

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">{gt.modesHeading}</h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal className="h-full">
              <article className="h-full bg-accent-gold text-on-accent-gold p-8 flex flex-col justify-between gap-6 lsoe-card">
                <div className="flex flex-col gap-3">
                  <span className="font-label text-xs font-semibold uppercase tracking-widest">{gt.bringCard.eyebrow}</span>
                  <h3 className="font-display text-3xl font-bold lowercase">{gt.bringCard.title}</h3>
                  <p className="font-body text-base leading-relaxed">{gt.bringCard.body}</p>
                </div>
                <Link href="/membership" className="w-fit px-8 py-4 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press">
                  {gt.bringCard.ctaLabel}
                </Link>
              </article>
            </Reveal>

            <Reveal delay={0.1} className="h-full">
              <article className="h-full bg-accent-teal text-on-accent-teal p-8 flex flex-col justify-between gap-6 lsoe-card">
                <div className="flex flex-col gap-3">
                  <span className="font-label text-xs font-semibold uppercase tracking-widest">{gt.bookWithUsCard.eyebrow}</span>
                  <h3 className="font-display text-3xl font-bold lowercase">{gt.bookWithUsCard.title}</h3>
                  <p className="font-body text-base leading-relaxed">{gt.bookWithUsCard.body}</p>
                </div>
                <Link href="/contact" className="w-fit px-8 py-4 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press">
                  {gt.bookWithUsCard.ctaLabel}
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-surface-alt py-16 sm:py-24 px-6 sm:px-8 border-t border-outline">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">{gt.disciplinesHeading}</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gt.disciplines.map((d, idx) => (
              <Reveal key={`${d.name}-${idx}`} delay={idx * 0.06}>
                <div className="h-full bg-surface border border-outline border-l-4 border-l-secondary p-6 flex flex-col gap-2">
                  <h3 className="font-title text-xl font-bold text-primary">{d.name}</h3>
                  <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FullBleedBanner
        title={gt.banner.title}
        subtitle={gt.banner.subtitle}
        ctaLabel={gt.banner.ctaLabel}
        ctaHref={gt.banner.ctaHref}
        imageSrc={gt.banner.imageSrc}
        imageAlt={gt.banner.imageAlt}
      />
    </main>
  );
}

"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { QuickBookingWidget } from "@/components/sections/QuickBookingWidget";
import { CheckmarkItem } from "@/components/ui/CheckmarkItem";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export function SensoryPlayPageView() {
  const { content } = useSiteContent();
  const sp = content.programs.sensoryPlay;

  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow={sp.hero.eyebrow}
        title={sp.hero.title}
        subtitle={sp.hero.subtitle}
        ctaLabel={sp.hero.ctaLabel}
        ctaHref={sp.hero.ctaHref}
        imageSrc={sp.hero.imageSrc}
        imageAlt={sp.hero.imageAlt}
      />

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sp.stats.map((stat, idx) => (
              <Reveal key={`${stat.value}-${idx}`} delay={idx * 0.08}>
                <div className="h-full rounded-xl bg-accent-coral text-on-accent-coral p-7 flex flex-col gap-2 shadow-sm">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold">{stat.value}</span>
                  <p className="font-body text-sm font-medium leading-relaxed">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary lowercase">{sp.introHeading}</h2>
              <p className="font-body text-base text-on-surface-variant leading-relaxed">{sp.introBody}</p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {sp.offerings.map((item) => (
                <CheckmarkItem key={item} label={item} />
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section id="guidelines" className="bg-surface-alt py-16 sm:py-24 px-6 sm:px-8 border-t border-outline">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
          <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-primary lowercase">{sp.guidelinesHeading}</h2>
            <Link href="/pricing" className="font-label text-xs font-bold uppercase tracking-wider text-secondary hover:underline">
              {sp.guidelinesLinkLabel}
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {sp.guidelines.map((g, idx) => (
              <Reveal key={`${g.title}-${idx}`} delay={idx * 0.04}>
                <div className="h-full bg-surface border border-outline pt-8 p-5 lsoe-angled-left flex flex-col gap-2">
                  <h3 className="font-title text-base font-bold text-primary">{g.title}</h3>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">{g.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-6 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
          <h2 className="font-display text-3xl font-extrabold text-primary lowercase">{sp.upcomingHeading}</h2>
          <QuickBookingWidget />
        </div>
      </section>
    </main>
  );
}

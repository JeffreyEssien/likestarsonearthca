"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export function EnrichmentClubPageView() {
  const { content } = useSiteContent();
  const ec = content.programs.enrichmentClub;

  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow={ec.hero.eyebrow}
        title={ec.hero.title}
        subtitle={ec.hero.subtitle}
        ctaLabel={ec.hero.ctaLabel}
        ctaHref={ec.hero.ctaHref}
        imageSrc={ec.hero.imageSrc}
        imageAlt={ec.hero.imageAlt}
        tint="secondary"
      />

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal className="flex flex-col gap-3 max-w-3xl">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">{ec.sectionHeading}</h2>
            <p className="font-body text-base text-on-surface-variant">{ec.sectionBody}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ec.clubs.map((club, idx) => (
              <Reveal key={`${club.name}-${idx}`} delay={idx * 0.06} className="h-full">
                <article className="h-full bg-surface-alt border border-outline border-t-4 border-t-accent-coral p-7 flex flex-col justify-between gap-6 lsoe-card">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-label font-semibold uppercase tracking-wider text-secondary">
                      <span>{club.ages}</span>
                      <span>{club.price}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-primary">{club.name}</h3>
                    <p className="font-label text-xs font-semibold text-primary/80">{club.schedule}</p>
                    <p className="font-body text-sm text-on-surface-variant leading-relaxed">{club.note}</p>
                  </div>

                  <Link href={club.href} className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover transition-colors lsoe-press">
                    {club.price === "Enquire" ? "Enquire Separately" : "Join Roster"}
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FullBleedBanner
        title={ec.banner.title}
        subtitle={ec.banner.subtitle}
        ctaLabel={ec.banner.ctaLabel}
        ctaHref={ec.banner.ctaHref}
        imageSrc={ec.banner.imageSrc}
        imageAlt={ec.banner.imageAlt}
      />
    </main>
  );
}

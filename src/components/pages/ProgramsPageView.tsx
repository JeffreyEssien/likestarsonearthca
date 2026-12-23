"use client";

import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { InnerPageHero } from "@/components/ui/InnerPageHero";
import { cn } from "@/lib/cn";

export function ProgramsPageView() {
  const { content } = useSiteContent();
  const { programs } = content;

  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow={programs.overviewHero.eyebrow}
        title={programs.overviewHero.title}
        subtitle={programs.overviewHero.subtitle || undefined}
        ctaLabel={programs.overviewHero.ctaLabel}
        ctaHref={programs.overviewHero.ctaHref}
        imageSrc={programs.overviewHero.imageSrc}
        imageAlt={programs.overviewHero.imageAlt}
        tint="secondary"
      />

      {programs.sections.map((program, idx) => {
        const imageRight = program.imageSide === "right";
        return (
          <section
            key={`${program.id}-${idx}`}
            id={program.id}
            className={cn("grid grid-cols-1 lg:grid-cols-12 items-stretch", program.bgClass || "bg-accent-gold", program.textClass || "text-on-accent-gold")}
          >
            <div className={cn("lg:col-span-5 relative min-h-[260px] sm:min-h-[360px] overflow-hidden", imageRight && "lg:order-2")}>
              <Image src={program.imageSrc} alt={program.imageAlt} fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
            </div>

            <Reveal className={cn("lg:col-span-7 px-6 sm:px-12 lg:px-16 py-12 lg:py-20 flex flex-col justify-center gap-6", imageRight && "lg:order-1")}>
              <span className="font-label text-xs sm:text-sm font-semibold uppercase tracking-widest opacity-90">{program.meta}</span>
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight lowercase">{program.title}</h2>
              <p className="font-body text-base sm:text-lg max-w-prose leading-relaxed">{program.description}</p>

              <ul className="flex flex-col gap-3 pt-1">
                {program.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3 font-title text-base font-semibold">
                    <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link href={program.ctaHref} className="inline-flex items-center justify-center px-8 py-4 rounded-none bg-primary text-on-primary font-label text-xs sm:text-sm font-semibold uppercase tracking-widest hover:bg-primary-hover transition-colors lsoe-press">
                  {program.ctaLabel}
                </Link>
                <Link href={program.detailsHref} className="inline-flex items-center justify-center px-8 py-4 rounded-none bg-surface/90 text-primary font-label text-xs sm:text-sm font-semibold uppercase tracking-widest hover:bg-surface transition-colors lsoe-press">
                  Full Details
                </Link>
              </div>
            </Reveal>
          </section>
        );
      })}

      <FullBleedBanner
        title={programs.overviewBanner.title}
        subtitle={programs.overviewBanner.subtitle || undefined}
        ctaLabel={programs.overviewBanner.ctaLabel}
        ctaHref={programs.overviewBanner.ctaHref}
        imageSrc={programs.overviewBanner.imageSrc}
        imageAlt={programs.overviewBanner.imageAlt}
      />
    </main>
  );
}

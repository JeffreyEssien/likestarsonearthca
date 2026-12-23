"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { StudioTourSection } from "@/components/sections/StudioTourSection";
import { InnerPageHero } from "@/components/ui/InnerPageHero";
import { cn } from "@/lib/cn";

const VALUE_TONES = [
  { tone: "bg-accent-coral text-on-accent-coral lsoe-angled-left", icon: Sparkles },
  { tone: "bg-accent-gold text-on-accent-gold lsoe-angled-right", icon: Heart },
  { tone: "bg-accent-teal text-on-accent-teal lsoe-angled-left", icon: ShieldCheck },
];

export function AboutPageView() {
  const { content } = useSiteContent();
  const { about } = content;

  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow={about.hero.eyebrow}
        title={about.hero.title}
        subtitle={about.hero.subtitle}
        imageSrc={about.hero.imageSrc}
        imageAlt={about.hero.imageAlt}
        tint="secondary"
      />

      <section className="bg-primary text-on-primary pt-14 pb-28 px-6 sm:px-8 lsoe-grain">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-gold">{about.intro.eyebrow}</span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight lowercase">{about.intro.heading}</h2>
            <p className="font-body text-base text-on-primary/90 leading-relaxed max-w-2xl">{about.intro.body}</p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
            <Link href="/our-story" className="px-8 py-4 bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-widest -skew-x-12 hover:bg-secondary-hover transition-colors lsoe-press">
              <span className="inline-block skew-x-12">{about.intro.primaryCta}</span>
            </Link>
            <Link href="/book" className="px-8 py-4 bg-accent-coral text-on-accent-coral font-label text-xs font-bold uppercase tracking-widest -skew-x-12 hover:bg-accent-gold transition-colors lsoe-press">
              <span className="inline-block skew-x-12">{about.intro.secondaryCta}</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="bg-surface px-6 sm:px-8 pb-20">
        <div className="max-w-[1200px] mx-auto -mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal>
            <article className="h-full bg-accent-coral text-on-accent-coral p-8 sm:p-10 pt-12 lsoe-angled-left shadow-md flex flex-col gap-3">
              <h3 className="font-display text-3xl font-extrabold lowercase">{about.todayCard.title}</h3>
              <p className="font-body text-base leading-relaxed">{about.todayCard.body}</p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="h-full bg-accent-gold text-on-accent-gold p-8 sm:p-10 pt-12 lsoe-angled-right shadow-md flex flex-col gap-3">
              <h3 className="font-display text-3xl font-extrabold lowercase">{about.whoWeServeCard.title}</h3>
              <p className="font-body text-base leading-relaxed">{about.whoWeServeCard.body}</p>
            </article>
          </Reveal>
        </div>

        <div className="max-w-[1200px] mx-auto pt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {about.audiences.map((item, idx) => (
            <Reveal key={`${item.title}-${idx}`} delay={idx * 0.06} className="h-full">
              <article className={cn("h-full bg-surface-alt border border-outline p-8 flex flex-col gap-3 lsoe-card", item.accent || "border-t-4 border-accent-gold")}>
                <h3 className="font-display text-2xl font-bold text-primary lowercase">{item.title}</h3>
                <p className="font-body text-base text-on-surface-variant leading-relaxed">{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <StudioTourSection />

      <section className="relative pt-24 pb-20 px-6 sm:px-8 overflow-hidden lsoe-grain">
        <Image src={about.inclusion.imageSrc} alt={about.inclusion.imageAlt} fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-primary/80" aria-hidden="true" />

        <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col gap-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.valuesCards.map((card, idx) => {
              const style = VALUE_TONES[idx % VALUE_TONES.length];
              const Icon = style.icon;
              return (
                <Reveal key={`${card.title}-${idx}`} delay={idx * 0.08} className="h-full">
                  <article className={cn("h-full p-7 pt-10 flex flex-col gap-3 shadow-md", style.tone)}>
                    <Icon className="w-7 h-7" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-extrabold lowercase">{card.title}</h3>
                    <p className="font-body text-sm leading-relaxed">{card.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="max-w-2xl flex flex-col gap-4 text-on-primary">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold lowercase">{about.inclusion.heading}</h2>
            <p className="font-body text-base sm:text-lg text-on-primary/90 leading-relaxed">{about.inclusion.body}</p>
            <Link href="/contact" className="w-fit mt-2 px-8 py-3.5 bg-accent-gold text-on-accent-gold font-label text-xs font-bold uppercase tracking-widest hover:bg-accent-gold-hover lsoe-press">
              {about.inclusion.ctaLabel}
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

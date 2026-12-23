"use client";

import Link from "next/link";
import { Clock, MapPin, Mail, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { ContactFormClient } from "@/components/sections/ContactFormClient";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

const CONTACT_ICONS = [MapPin, Clock, Phone];

export function FaqPageView() {
  const { content } = useSiteContent();
  const v = content.visit;

  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow={v.faqHero.eyebrow}
        title={v.faqHero.title}
        subtitle={v.faqHero.subtitle}
        ctaLabel={v.faqHero.ctaLabel}
        ctaHref={v.faqHero.ctaHref}
        imageSrc={v.faqHero.imageSrc}
        imageAlt={v.faqHero.imageAlt}
      />

      <section className="bg-surface-alt py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">{v.faqHeading}</h2>
            <Link href="/contact" className="font-label text-xs font-semibold uppercase tracking-wider text-secondary hover:underline">
              {v.faqAskLabel}
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <FaqAccordion items={v.faqItems} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}

export function ContactPageView() {
  const { content } = useSiteContent();
  const { brand, visit: v } = content;

  return (
    <main className="flex-1">
      <section className="bg-primary text-on-primary py-14 sm:py-20 px-6 text-center">
        <Reveal immediate className="max-w-2xl mx-auto flex flex-col items-center gap-3">
          <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-gold">{v.contactHero.eyebrow}</span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold lowercase">{v.contactHero.title}</h1>
          <p className="font-body text-base text-on-primary/90">{v.contactHero.subtitle}</p>
        </Reveal>
      </section>

      <section id="contact-form" className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-primary lowercase">{v.contactIntroHeading}</h2>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">{v.contactIntroBody}</p>

            <div className="flex flex-col gap-3 font-body text-sm text-on-surface">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary shrink-0" />
                <a href={brand.phoneHref} className="font-semibold hover:underline tabular-nums">{brand.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-secondary shrink-0" />
                <a href={`mailto:${brand.email}`} className="font-semibold hover:underline">{brand.email}</a>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              {brand.socialLinks.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary font-title text-sm font-bold hover:bg-secondary transition-colors">
                  {s.short}
                </a>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-3 border-t border-outline text-xs font-label font-bold uppercase tracking-wider text-primary">
              <Link href="/book" className="underline hover:text-secondary">Book a visit</Link>
              <span>·</span>
              <Link href="/programs/therapeutic-support" className="underline hover:text-secondary">Guided Therapy</Link>
              <span>·</span>
              <Link href="/pricing" className="underline hover:text-secondary">Financial assistance</Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactFormClient />
          </Reveal>
        </div>

        <div className="max-w-[1200px] mx-auto pt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {v.contactCards.map((card, idx) => {
            const Icon = CONTACT_ICONS[idx % CONTACT_ICONS.length];
            return (
              <Reveal key={`${card.title}-${idx}`} delay={idx * 0.06}>
                <div className="h-full bg-surface-alt border border-outline border-t-4 border-t-secondary p-6 flex flex-col gap-2">
                  <Icon className="w-5 h-5 text-secondary" aria-hidden="true" />
                  <h3 className="font-title text-base font-bold text-primary">{card.title}</h3>
                  {card.lines.map((line, lIdx) => (
                    <p key={`${line}-${lIdx}`} className="font-body text-sm text-on-surface-variant">{line}</p>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}

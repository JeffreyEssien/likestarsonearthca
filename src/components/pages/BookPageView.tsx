"use client";

import { Suspense } from "react";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { BookingFlowClient } from "@/components/sections/BookingFlowClient";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export function BookPageView() {
  const { content } = useSiteContent();
  const pr = content.pricing;

  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow={pr.bookHero.eyebrow}
        title={pr.bookHero.title}
        subtitle={pr.bookHero.subtitle}
        ctaLabel={pr.bookHero.ctaLabel}
        ctaHref={pr.bookHero.ctaHref}
        imageSrc={pr.bookHero.imageSrc}
        imageAlt={pr.bookHero.imageAlt}
      />

      <section id="booking-flow" className="bg-surface py-14 sm:py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <Suspense fallback={<div className="bg-surface-alt border border-outline p-8 font-body text-on-surface-variant">Loading booking options…</div>}>
            <BookingFlowClient />
          </Suspense>
        </div>
      </section>

      <section className="bg-surface-alt py-14 sm:py-20 px-6 sm:px-8 border-t border-outline">
        <div className="max-w-7xl mx-auto flex flex-col gap-8">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary lowercase">{pr.beforeArriveHeading}</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pr.beforeArriveItems.map((item, idx) => (
              <Reveal key={`${item.title}-${idx}`} delay={idx * 0.08}>
                <article className="bg-surface border border-outline overflow-hidden lsoe-card">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={item.imageSrc} alt={item.imageAlt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-title text-lg font-bold text-primary">{item.title}</h3>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
import { MembershipFlowClient } from "@/components/sections/MembershipFlowClient";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export function MembershipPageView() {
  const { content } = useSiteContent();
  const h = content.pricing.membershipHero;
  return (
    <main className="flex-1">
      <InnerPageHero eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} ctaLabel={h.ctaLabel} ctaHref={h.ctaHref} imageSrc={h.imageSrc} imageAlt={h.imageAlt} />
      <section className="bg-surface py-14 sm:py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <MembershipFlowClient />
        </div>
      </section>
    </main>
  );
}

export function MembershipAgreementPageView() {
  const { content } = useSiteContent();
  const pr = content.pricing;
  const h = pr.agreementHero;
  return (
    <main className="flex-1">
      <InnerPageHero eyebrow={h.eyebrow} title={h.title} subtitle={h.subtitle} ctaLabel={h.ctaLabel} ctaHref={h.ctaHref} imageSrc={h.imageSrc} imageAlt={h.imageAlt} />

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto flex flex-col gap-5">
          {pr.agreementClauses.map((c, idx) => (
            <Reveal key={`${c.num}-${idx}`} delay={idx * 0.03}>
              <article className="bg-surface-alt border border-outline p-6 flex flex-col gap-2">
                <h2 className="font-title text-lg font-bold text-primary">
                  {c.num}. {c.title}
                </h2>
                <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">{c.body}</p>
              </article>
            </Reveal>
          ))}

          <div className="flex flex-wrap gap-4 pt-6">
            <Link href="/membership" className="px-7 py-3.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press">
              Join membership
            </Link>
            <Link href="/programs/sensory-play#guidelines" className="px-7 py-3.5 border border-outline text-primary font-label text-xs font-semibold uppercase tracking-widest hover:border-primary">
              Shared Space Guidelines
            </Link>
            <Link href="/privacy" className="px-7 py-3.5 border border-outline text-primary font-label text-xs font-semibold uppercase tracking-widest hover:border-primary">
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { InnerPageHero } from "@/components/ui/InnerPageHero";
import { FAQ_ITEMS } from "@/data/pricing";

export const metadata: Metadata = {
  title: "FAQ | Sensory Centre in Bedford, Nova Scotia",
};

export default function FaqPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="Visit · Common Questions"
        title="faq"
        subtitle="Short answers for your first visit."
        ctaLabel="Book a Visit"
        ctaHref="/book"
        imageSrc="/images/image_2.png"
        imageAlt="Quiet sensory studio corner in Bedford, NS"
      />

      <section className="bg-surface-alt py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">
              frequently asked questions
            </h2>
            <Link
              href="/contact"
              className="font-label text-xs font-semibold uppercase tracking-wider text-secondary hover:underline"
            >
              Ask another question →
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <FaqAccordion items={FAQ_ITEMS} />
          </Reveal>
        </div>
      </section>
    </main>
  );
}

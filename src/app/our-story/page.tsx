import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { InnerPageHero } from "@/components/ui/InnerPageHero";
import { STORY_CHAPTERS } from "@/data/about";

export const metadata: Metadata = {
  title: "Our Story",
};

export default function OurStoryPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="Who We Are"
        title="our story"
        subtitle="We exist because everyone deserves a place to shine."
        ctaLabel="Book a Session"
        ctaHref="/book"
        imageSrc="/images/image_5.png"
        imageAlt="Sensory facilitator warmly supporting a participant"
        tint="secondary"
      />

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {STORY_CHAPTERS.map((ch, idx) => (
            <Reveal key={ch.heading} delay={idx * 0.08}>
              <article className="h-full bg-surface-alt border border-outline border-l-4 border-l-secondary p-8 flex flex-col gap-3 lsoe-card">
                <span className="font-display text-sm font-bold text-secondary">
                  0{idx + 1}
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-primary lowercase">
                  {ch.heading}
                </h2>
                <p className="font-body text-base text-on-surface-variant leading-relaxed">
                  {ch.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <div className="max-w-[1200px] mx-auto flex flex-wrap gap-4 pt-12">
          <Link
            href="/book"
            className="px-9 py-4 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover lsoe-press"
          >
            Book a session
          </Link>
          <Link
            href="/about"
            className="px-9 py-4 bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-widest hover:bg-secondary-hover lsoe-press"
          >
            About us
          </Link>
        </div>
      </section>
    </main>
  );
}

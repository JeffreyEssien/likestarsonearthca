import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { InnerPageHero } from "@/components/ui/InnerPageHero";
import { ENRICHMENT_CLUBS } from "@/data/programs";

export const metadata: Metadata = {
  title: "Sensory Clubs in Bedford, NS | After School & Weekly",
};

export default function EnrichmentClubPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="What We Do · Clubs"
        title="enrichment and social club"
        subtitle="Growth, friendship, and fun in one place. After-school and weekly sensory-friendly clubs."
        ctaLabel="Join a Club Roster"
        ctaHref="/dashboard?tab=clubs"
        imageSrc="/images/image_3.png"
        imageAlt="Small-group enrichment club at Like Stars on Earth"
        tint="secondary"
      />

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal className="flex flex-col gap-3 max-w-3xl">
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">
              after school &amp; weekly clubs
            </h2>
            <p className="font-body text-base text-on-surface-variant">
              Join a club first to go on the roster — checkout will only accept
              that club&apos;s times until you leave. Club session fees ($25–$30)
              are charged when you book. Club join is not a membership pass.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ENRICHMENT_CLUBS.map((club, idx) => (
              <Reveal key={club.name} delay={idx * 0.06} className="h-full">
                <article className="h-full bg-surface-alt border border-outline border-t-4 border-t-accent-coral p-7 flex flex-col justify-between gap-6 lsoe-card">
                  <div className="flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-label font-semibold uppercase tracking-wider text-secondary">
                      <span>{club.ages}</span>
                      <span>{club.price}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold text-primary">
                      {club.name}
                    </h3>
                    <p className="font-label text-xs font-semibold text-primary/80">
                      {club.schedule}
                    </p>
                    <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                      {club.note}
                    </p>
                  </div>

                  <Link
                    href={club.href}
                    className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover transition-colors lsoe-press"
                  >
                    {club.price === "Enquire" ? "Enquire Separately" : "Join Roster"}
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FullBleedBanner
        title="ready to join a club?"
        subtitle="Have questions about group fit or our After School Sensory Club (Mon–Fri, 2:30pm–5:30pm)?"
        ctaLabel="Contact Our Team"
        ctaHref="/contact"
        imageSrc="/images/image_5.png"
        imageAlt="Bedford sensory club facilitator"
      />
    </main>
  );
}

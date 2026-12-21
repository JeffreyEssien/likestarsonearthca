import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { FullBleedBanner } from "@/components/ui/FullBleedBanner";
import { InnerPageHero } from "@/components/ui/InnerPageHero";
import { THERAPY_DISCIPLINES } from "@/data/programs";

export const metadata: Metadata = {
  title: "OT, Physio & Speech in a Sensory Centre | Bedford, NS",
};

export default function GuidedTherapyPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="What We Do · Clinical Support"
        title="guided therapy"
        subtitle="Occupational therapy, speech-language pathology, paediatric physiotherapy, and counselling in a calm sensory environment."
        ctaLabel="Ask About Intake"
        ctaHref="/contact"
        imageSrc="/images/image_4.png"
        imageAlt="Guided clinical therapy session in Bedford, NS"
      />

      {/* Two Modes matching likestarsonearth.ca */}
      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">
              two ways to work with us
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Reveal className="h-full">
              <article className="h-full bg-accent-gold text-on-accent-gold p-8 flex flex-col justify-between gap-6 lsoe-card">
                <div className="flex flex-col gap-3">
                  <span className="font-label text-xs font-semibold uppercase tracking-widest">
                    Available to members
                  </span>
                  <h3 className="font-display text-3xl font-bold lowercase">
                    bring your therapist
                  </h3>
                  <p className="font-body text-base leading-relaxed">
                    Use our space, your therapist. Members can bring their
                    existing clinician to work inside our purpose-built sensory
                    rooms.
                  </p>
                </div>
                <Link
                  href="/membership"
                  className="w-fit px-8 py-4 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press"
                >
                  Explore Membership
                </Link>
              </article>
            </Reveal>

            <Reveal delay={0.1} className="h-full">
              <article className="h-full bg-accent-teal text-on-accent-teal p-8 flex flex-col justify-between gap-6 lsoe-card">
                <div className="flex flex-col gap-3">
                  <span className="font-label text-xs font-semibold uppercase tracking-widest">
                    Private or small group
                  </span>
                  <h3 className="font-display text-3xl font-bold lowercase">
                    book with us
                  </h3>
                  <p className="font-body text-base leading-relaxed">
                    Book one of our therapists for private or small-group
                    sessions tailored collaboratively with your family and billed
                    directly with your clinician.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="w-fit px-8 py-4 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press"
                >
                  Request Intake
                </Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4 Disciplines */}
      <section className="bg-surface-alt py-16 sm:py-24 px-6 sm:px-8 border-t border-outline">
        <div className="max-w-7xl mx-auto flex flex-col gap-10">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-primary lowercase">
              clinical disciplines
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {THERAPY_DISCIPLINES.map((d, idx) => (
              <Reveal key={d.name} delay={idx * 0.06}>
                <div className="h-full bg-surface border border-outline border-l-4 border-l-secondary p-6 flex flex-col gap-2">
                  <h3 className="font-title text-xl font-bold text-primary">{d.name}</h3>
                  <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                    {d.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FullBleedBanner
        title="still have questions?"
        subtitle="Reach out to our Bedford team to discuss Guided Therapy availability and intake."
        ctaLabel="Contact Us"
        ctaHref="/contact"
        imageSrc="/images/image_2.png"
        imageAlt="Calm dimmed sensory therapy corner"
      />
    </main>
  );
}

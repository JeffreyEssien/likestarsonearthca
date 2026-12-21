import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { CheckmarkItem } from "@/components/ui/CheckmarkItem";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export const metadata: Metadata = {
  title: "Careers | Sensory Centre Jobs in Bedford, NS",
};

const WORK_BENEFITS = [
  "Judgment-free neuro-affirming culture",
  "Collaborative facilitator & clinician team",
  "Meaningful community impact in Bedford, NS",
  "Sensory-friendly calm workplace environment",
];

const CULTURE_PILLARS = [
  {
    title: "judgment-free culture",
    body: "A calm, neuro-affirming workplace where empathy, patience, and authenticity guide every interaction.",
    tone: "bg-accent-gold text-on-accent-gold lsoe-angled-left",
  },
  {
    title: "collaborative team",
    body: "Facilitators, educators, and clinicians supporting each other across play sessions, clubs, and therapy.",
    tone: "bg-accent-coral text-on-accent-coral lsoe-angled-right",
  },
  {
    title: "meaningful work",
    body: "Help STARs of all ages and abilities explore, regulate, connect, and shine in Bedford, Nova Scotia.",
    tone: "bg-accent-teal text-on-accent-teal lsoe-angled-left",
  },
];

export default function CareersPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="Work With Us"
        title="help stars shine"
        subtitle="Careers at Like Stars on Earth in Bedford, Nova Scotia."
        ctaLabel="Send General Interest"
        ctaHref="mailto:hello@likestarsonearth.ca?subject=General%20Career%20Interest"
        imageSrc="/images/image_5.png"
        imageAlt="Sensory facilitator supporting a child in Bedford"
        tint="secondary"
      />

      {/* Thompson /careers/ Signature 2-Column Circular-Bordered Checkmark Benefits */}
      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-10">
            <Reveal className="lg:col-span-8 flex flex-col gap-6">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-primary lowercase">
                work with us
              </h2>
              <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
                When our facilitators and clinicians feel supported, families
                feel at home. We are an equal opportunity employer committed to
                a diverse, inclusive team.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5 pt-2">
                {WORK_BENEFITS.map((item) => (
                  <CheckmarkItem key={item} label={item} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-4 flex lg:justify-end">
              <a
                href="mailto:hello@likestarsonearth.ca?subject=General%20Career%20Interest"
                className="inline-flex items-center justify-center px-8 py-4 rounded-none bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-widest hover:bg-secondary-hover lsoe-press"
              >
                Email General Interest
              </a>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CULTURE_PILLARS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08} className="h-full">
                <article className={`h-full p-7 pt-10 flex flex-col gap-3 shadow-sm ${item.tone}`}>
                  <h3 className="font-display text-2xl font-extrabold lowercase">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm sm:text-base leading-relaxed">
                    {item.body}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="bg-surface-alt border border-outline p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-primary lowercase">
                open positions
              </h3>
              <p className="font-body text-sm text-on-surface-variant mt-1 max-w-xl">
                No specific roles are posted right now, but we always love
                hearing from compassionate facilitators and clinicians.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-7 py-3.5 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover shrink-0 lsoe-press"
            >
              Contact Team
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShieldCheck, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { StudioTourSection } from "@/components/sections/StudioTourSection";
import { InnerPageHero } from "@/components/ui/InnerPageHero";
import { ABOUT_AUDIENCES } from "@/data/about";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "About Us",
};

const VALUES_CARDS = [
  {
    title: "our mission",
    body: "Provide a purpose-built sensory centre where every individual can explore, regulate, learn, and connect without overwhelm.",
    tone: "bg-accent-coral text-on-accent-coral lsoe-angled-left",
    icon: Sparkles,
  },
  {
    title: "our vision",
    body: "A Nova Scotia community where sensory-inclusive spaces are expected, welcoming, and accessible to all ages.",
    tone: "bg-accent-gold text-on-accent-gold lsoe-angled-right",
    icon: Heart,
  },
  {
    title: "our values",
    body: "Calm over chaos. Dignity over judgment. Free mind, free body, free to become, and free choice at every visit.",
    tone: "bg-accent-teal text-on-accent-teal lsoe-angled-left",
    icon: ShieldCheck,
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1">
      {/* Thompson /about-us/ Pattern: Full-bleed tinted hero with radial watermark */}
      <InnerPageHero
        eyebrow="About Like Stars on Earth"
        title="about us"
        subtitle="An inclusive sensory experience for individuals of all ages and abilities in Bedford, Nova Scotia."
        imageSrc="/images/image_4.png"
        imageAlt="Calm Bedford sensory environment"
        tint="secondary"
      />

      {/* Forest Teal Split Intro + Right-Aligned Skewed Trapezoid CTAs */}
      <section className="bg-primary text-on-primary pt-14 pb-28 px-6 sm:px-8 lsoe-grain">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-gold">
              Proudly Canadian
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight lowercase">
              a space built for how your star feels the world
            </h2>
            <p className="font-body text-base text-on-primary/90 leading-relaxed max-w-2xl">
              Instead of asking families, adults, and seniors to adapt to loud,
              fluorescent spaces, we built a calm sensory studio from the ground
              up on Bedford Highway.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
            <Link
              href="/our-story"
              className="px-8 py-4 bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-widest -skew-x-12 hover:bg-secondary-hover transition-colors lsoe-press"
            >
              <span className="inline-block skew-x-12">Read Our Story</span>
            </Link>
            <Link
              href="/book"
              className="px-8 py-4 bg-accent-coral text-on-accent-coral font-label text-xs font-bold uppercase tracking-widest -skew-x-12 hover:bg-accent-gold transition-colors lsoe-press"
            >
              <span className="inline-block skew-x-12">Book a Visit</span>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Overlapping Angled Cards straddling Forest Teal -> White seam */}
      <section className="bg-surface px-6 sm:px-8 pb-20">
        <div className="max-w-[1200px] mx-auto -mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Reveal>
            <article className="h-full bg-accent-coral text-on-accent-coral p-8 sm:p-10 pt-12 lsoe-angled-left shadow-md flex flex-col gap-3">
              <h3 className="font-display text-3xl font-extrabold lowercase">today</h3>
              <p className="font-body text-base leading-relaxed">
                Timed open sensory play, small-group after-school &amp; weekly
                enrichment clubs, and clinician-guided therapy — all capped on
                purpose so every room stays calm.
              </p>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="h-full bg-accent-gold text-on-accent-gold p-8 sm:p-10 pt-12 lsoe-angled-right shadow-md flex flex-col gap-3">
              <h3 className="font-display text-3xl font-extrabold lowercase">who we serve</h3>
              <p className="font-body text-base leading-relaxed">
                Children, youth, adults 18+, seniors living with memory change,
                families, schools, and care organizations across Halifax
                Regional Municipality — no diagnosis required.
              </p>
            </article>
          </Reveal>
        </div>

        <div className="max-w-[1200px] mx-auto pt-16 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {ABOUT_AUDIENCES.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.06} className="h-full">
              <article className={cn("h-full bg-surface-alt border border-outline p-8 flex flex-col gap-3 lsoe-card", item.accent)}>
                <h3 className="font-display text-2xl font-bold text-primary lowercase">
                  {item.title}
                </h3>
                <p className="font-body text-base text-on-surface-variant leading-relaxed">
                  {item.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Bedford Studio Tour Poster & Room Preview Modal */}
      <StudioTourSection />

      {/* Mission / Vision / Values angled cards straddling Full-Bleed Inclusion Band */}
      <section className="relative pt-24 pb-20 px-6 sm:px-8 overflow-hidden lsoe-grain">
        <Image src="/images/image_5.png" alt="Inclusive Bedford studio" fill sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-primary/80" aria-hidden="true" />

        <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col gap-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VALUES_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={idx * 0.08} className="h-full">
                  <article className={cn("h-full p-7 pt-10 flex flex-col gap-3 shadow-md", card.tone)}>
                    <Icon className="w-7 h-7" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-extrabold lowercase">{card.title}</h3>
                    <p className="font-body text-sm leading-relaxed">{card.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="max-w-2xl flex flex-col gap-4 text-on-primary">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold lowercase">
              inclusion statement
            </h2>
            <p className="font-body text-base sm:text-lg text-on-primary/90 leading-relaxed">
              Every star experiences the world differently. We welcome
              neurodivergent and neurotypical participants, caregivers, and
              seniors alike — with zero judgment, step-free access, and limited
              partner support for families who need financial assistance.
            </p>
            <Link href="/contact" className="w-fit mt-2 px-8 py-3.5 bg-accent-gold text-on-accent-gold font-label text-xs font-bold uppercase tracking-widest hover:bg-accent-gold-hover lsoe-press">
              Contact Our Team
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

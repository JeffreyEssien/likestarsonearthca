import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { QuickBookingWidget } from "@/components/sections/QuickBookingWidget";
import { CheckmarkItem } from "@/components/ui/CheckmarkItem";
import { InnerPageHero } from "@/components/ui/InnerPageHero";
import { SHARED_SPACE_GUIDELINES } from "@/data/programs";

export const metadata: Metadata = {
  title: "Sensory Play in Bedford, Nova Scotia",
};

const PLAY_STATS = [
  { value: "50 / 90 / 120", label: "Minute timed sessions starting from $18 + HST" },
  { value: "10% Off", label: "Automatic household discount for 2+ from same home" },
  { value: "All Ages", label: "No diagnosis required — children, adults & seniors" },
];

const PLAY_OFFERINGS = [
  "Parent and child play",
  "Adult sensory sessions",
  "Soft play",
  "Interactive sensory play",
  "Calm zones",
  "Outdoor shoes off · Grip or regular socks",
];

export default function SensoryPlayPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="What We Do · Open Play"
        title="sensory play"
        subtitle="Open play in a sensory-friendly space that adapts to calm, movement, or social time."
        ctaLabel="Book Sensory Play"
        ctaHref="/book?program=sensory-play"
        imageSrc="/images/image_1.png"
        imageAlt="Parent and child exploring open sensory play in Bedford"
      />

      {/* Thompson /mental-health/ Pattern: Rounded Coral Stat Callouts + Checkmarks */}
      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLAY_STATS.map((stat, idx) => (
              <Reveal key={stat.value} delay={idx * 0.08}>
                <div className="h-full rounded-xl bg-accent-coral text-on-accent-coral p-7 flex flex-col gap-2 shadow-sm">
                  <span className="font-display text-3xl sm:text-4xl font-extrabold">
                    {stat.value}
                  </span>
                  <p className="font-body text-sm font-medium leading-relaxed">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5 flex flex-col gap-4">
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary lowercase">
                open play that adapts to your star
              </h2>
              <p className="font-body text-base text-on-surface-variant leading-relaxed">
                Online reservation keeps capacity intentionally low so rooms
                stay quiet and predictable. Caregivers stay with their STAR and
                let them explore at their own pace.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {PLAY_OFFERINGS.map((item) => (
                <CheckmarkItem key={item} label={item} />
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Slanted-Top Shared Space Guidelines */}
      <section id="guidelines" className="bg-surface-alt py-16 sm:py-24 px-6 sm:px-8 border-t border-outline">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-10">
          <Reveal className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-primary lowercase">
              our shared space guidelines
            </h2>
            <Link href="/pricing" className="font-label text-xs font-bold uppercase tracking-wider text-secondary hover:underline">
              View pricing &amp; bundles →
            </Link>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SHARED_SPACE_GUIDELINES.map((g, idx) => (
              <Reveal key={g.title} delay={idx * 0.04}>
                <div className="h-full bg-surface border border-outline pt-8 p-5 lsoe-angled-left flex flex-col gap-2">
                  <h3 className="font-title text-base font-bold text-primary">{g.title}</h3>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">{g.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-surface py-16 px-6 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-6">
          <h2 className="font-display text-3xl font-extrabold text-primary lowercase">upcoming times</h2>
          <QuickBookingWidget />
        </div>
      </section>
    </main>
  );
}

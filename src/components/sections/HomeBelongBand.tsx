"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Plus } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { BedfordMapCard } from "@/components/sections/BedfordMapCard";

const PILLAR_DRAWERS = [
  {
    label: "Free Mind · Quiet Regulation Zones",
    summary:
      "Dimmed warm lighting, acoustic panels, and quiet reset nooks let every STAR regulate without fluorescent glare or crowds.",
    highlights: ["Tactile & Texture Room", "Quiet Reset Nooks", "Noise-Reducing Headphones", "Scent-Free Studio"],
    href: "/programs/sensory-play",
    cta: "Explore Sensory Play",
  },
  {
    label: "Free Body · Movement & Soft Play",
    summary:
      "Platform swings, soft play paths, and proprioceptive equipment designed for safe, joyful movement at your own rhythm.",
    highlights: ["Movement & Swing Studio", "Soft Play Mats", "Weighted Lap Pads", "Parent & Child Play"],
    href: "/book?program=sensory-play",
    cta: "Book Open Play",
  },
  {
    label: "Free to Become · Enrichment Clubs",
    summary:
      "Small weekly clubs and After School Sensory Club (Mon–Fri, 2:30–5:30pm) built around shared interests and zero social pressure.",
    highlights: ["After School Club (Ages 4–10)", "Sensory Story & Reading", "Lego Sensory Club", "Neon & Memory Club"],
    href: "/programs/enrichment-club",
    cta: "Explore Clubs",
  },
  {
    label: "Free Choice · All Ages & Abilities",
    summary:
      "Serving children, youth, adults 18+, seniors, families, and care organizations across Bedford and HRM — no diagnosis required.",
    highlights: ["Children & Youth", "Adults 18+", "Seniors & Dementia Care", "Schools & Care Groups"],
    href: "/about",
    cta: "Who We Serve",
  },
];

export function HomeBelongBand() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const active = selectedIdx !== null ? PILLAR_DRAWERS[selectedIdx] : null;

  return (
    <>
      <section className="relative min-h-[480px] sm:min-h-[600px] flex items-center overflow-hidden">
        <Image
          src="/images/image_5.png"
          alt="Sensory facilitator sitting warmly with a child on a soft studio mat"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(90deg, rgba(25,28,27,0.78) 0%, rgba(25,28,27,0.52) 48%, rgba(25,28,27,0.82) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto w-full px-6 sm:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 items-end lg:items-center gap-10 lg:gap-16">
          <Reveal className="lg:col-span-5 flex flex-col gap-3 lg:self-end">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.06] tracking-tight text-on-primary lowercase">
              freedom to be yourself
            </h2>
            <p className="font-body text-base text-on-primary/90 max-w-md">
              A sensory centre for exploration, regulation, learning, and
              connection. All ages and abilities.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 flex flex-col gap-5">
            {PILLAR_DRAWERS.map((pillar, idx) => (
              <button
                key={pillar.label}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className="flex items-center gap-4 group text-left w-fit cursor-pointer"
              >
                <span className="inline-flex items-center justify-center w-[30px] h-[30px] rounded-full bg-secondary text-on-secondary shrink-0 group-hover:scale-110 transition-transform">
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </span>
                <span className="font-title text-sm sm:text-lg font-bold text-on-primary uppercase tracking-wider group-hover:underline">
                  {pillar.label}
                </span>
              </button>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Thompson-style left-anchored off-canvas detail drawer */}
      <AnimatePresence>
        {active && (
          <div role="dialog" aria-modal="true" className="fixed inset-0 z-50 flex">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0 }}
              onClick={() => setSelectedIdx(null)}
              className="absolute inset-0 bg-on-surface/55"
            />
            <motion.div
              initial={prefersReducedMotion ? false : { x: "-100%" }}
              animate={{ x: 0 }}
              exit={prefersReducedMotion ? undefined : { x: "-100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-xl bg-surface h-full overflow-y-auto p-8 sm:p-12 shadow-2xl flex flex-col justify-between gap-8"
            >
              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                    All Programs · Bedford, NS
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedIdx(null)}
                    aria-label="Close drawer"
                    className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary text-on-primary hover:bg-primary-hover cursor-pointer lsoe-press"
                  >
                    <ArrowLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                </div>

                <h3 className="font-display text-3xl sm:text-4xl font-extrabold text-primary lowercase">
                  {active.label}
                </h3>
                <p className="font-body text-base text-on-surface-variant leading-relaxed">
                  {active.summary}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {active.highlights.map((h) => (
                    <div key={h} className="bg-surface-alt border border-outline px-4 py-3 font-label text-sm font-semibold text-primary">
                      {h}
                    </div>
                  ))}
                </div>

                <BedfordMapCard />
              </div>

              <div className="flex flex-wrap gap-3 pt-6 border-t border-outline">
                <Link
                  href={active.href}
                  onClick={() => setSelectedIdx(null)}
                  className="px-8 py-4 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover lsoe-press"
                >
                  {active.cta}
                </Link>
                <Link
                  href="/book"
                  onClick={() => setSelectedIdx(null)}
                  className="px-8 py-4 bg-accent-coral text-on-accent-coral font-label text-xs font-bold uppercase tracking-widest hover:bg-accent-gold lsoe-press"
                >
                  Book a Visit
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

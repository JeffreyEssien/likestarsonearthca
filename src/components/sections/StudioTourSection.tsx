"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

export function StudioTourSection() {
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { content } = useSiteContent();
  const tour = content.about.studioTour;
  const rooms = tour.rooms.length > 0 ? tour.rooms : [{ name: "Studio Room", caption: "", imageSrc: tour.posterImageSrc }];
  const safeIdx = idx % rooms.length;
  const room = rooms[safeIdx];

  const prev = () => setIdx((i) => (i - 1 + rooms.length) % rooms.length);
  const next = () => setIdx((i) => (i + 1) % rooms.length);

  return (
    <>
      <section className="bg-surface-alt py-16 sm:py-24 px-6 sm:px-8 border-t border-outline relative overflow-hidden">
        <Image
          src="/textures/halftone-corner.png"
          alt=""
          aria-hidden="true"
          width={240}
          height={240}
          className="hidden lg:block absolute top-0 right-0 w-44 h-44 rotate-90 opacity-30 pointer-events-none select-none"
        />

        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-secondary">{tour.eyebrow}</span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-primary lowercase">{tour.heading}</h2>
            <blockquote className="border-l-4 border-accent-gold pl-5 font-body text-base italic text-on-surface-variant leading-relaxed">
              &ldquo;{tour.quote}&rdquo;
            </blockquote>
            <div className="pt-1">
              <Link href={tour.ctaHref} className="inline-flex items-center justify-center px-8 py-3.5 rounded-none bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover lsoe-press">
                {tour.ctaLabel}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open interactive Bedford studio room tour"
              className="group relative w-full h-72 sm:h-96 overflow-hidden border border-outline shadow-md cursor-pointer block text-left"
            >
              <Image src={tour.posterImageSrc} alt={tour.posterImageAlt} fill sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0 bg-primary/35 group-hover:bg-primary/25 transition-colors" />
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                <span className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-surface text-primary shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-primary ml-1" aria-hidden="true" />
                </span>
                <span className="px-4 py-1.5 bg-primary/90 text-on-primary font-label text-xs font-bold uppercase tracking-widest">
                  {tour.posterButtonLabel}
                </span>
              </span>
            </button>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <div role="dialog" aria-modal="true" aria-label="Bedford studio photo tour" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={prefersReducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={prefersReducedMotion ? undefined : { opacity: 0 }} onClick={() => setOpen(false)} className="absolute inset-0 bg-on-surface/75" />
            <motion.div initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96 }} className="relative z-10 w-full max-w-3xl bg-surface border border-outline overflow-hidden shadow-2xl">
              <div className="relative h-72 sm:h-[420px]">
                <Image src={room.imageSrc} alt={room.name} fill sizes="800px" className="object-cover" />
                <button type="button" onClick={() => setOpen(false)} aria-label="Close studio tour" className="absolute top-3 right-3 w-10 h-10 rounded-full bg-primary text-on-primary inline-flex items-center justify-center cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="font-label text-xs font-bold uppercase tracking-widest text-secondary">
                    Room {safeIdx + 1} of {rooms.length}
                  </span>
                  <h3 className="font-display text-xl font-bold text-primary">{room.name}</h3>
                  <p className="font-body text-sm text-on-surface-variant">{room.caption}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button type="button" onClick={prev} aria-label="Previous room" className="w-10 h-10 border border-outline hover:border-primary inline-flex items-center justify-center cursor-pointer">
                    <ChevronLeft className="w-5 h-5 text-primary" />
                  </button>
                  <button type="button" onClick={next} aria-label="Next room" className="w-10 h-10 border border-outline hover:border-primary inline-flex items-center justify-center cursor-pointer">
                    <ChevronRight className="w-5 h-5 text-primary" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

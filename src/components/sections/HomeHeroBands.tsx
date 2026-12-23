"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

export function HomeHeroBands() {
  const { content } = useSiteContent();
  const { band1, band2, band3, band4 } = content.home;

  return (
    <>
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-secondary text-on-secondary lg:min-h-[360px] overflow-hidden lsoe-grain">
        <div className="lg:col-span-3 relative h-64 lg:h-auto overflow-hidden">
          <Image src={band1.imageSrc} alt={band1.imageAlt} fill priority sizes="(max-width: 1024px) 100vw, 25vw" className="object-cover" />
        </div>
        <div className="lg:col-span-9 px-6 sm:px-12 lg:px-16 py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          <Reveal immediate className="max-w-xl">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-on-secondary lowercase">
              {band1.heading}
            </h1>
          </Reveal>
          <Reveal immediate delay={0.12} className="shrink-0">
            <div className="lsoe-bracket-wrap">
              <Link href={band1.ctaHref} className="relative inline-flex items-center justify-center px-11 py-4 rounded-none bg-accent-coral text-on-accent-coral font-label text-sm font-bold uppercase tracking-[0.18em] hover:bg-primary hover:text-on-primary transition-colors lsoe-press">
                {band1.ctaLabel}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-primary text-on-primary lg:min-h-[320px] overflow-hidden lsoe-grain">
        <div className="lg:col-span-9 px-6 sm:px-12 lg:px-16 py-12 flex flex-col sm:flex-row items-center justify-between lg:justify-center gap-8 sm:gap-16">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-on-primary lowercase">
              {band2.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="relative flex items-center justify-center shrink-0">
            <Image src="/textures/halftone-ring-gold.png" alt="" aria-hidden="true" width={280} height={280} className="hidden sm:block absolute w-72 h-72 max-w-none pointer-events-none select-none lsoe-halftone-pulse" />
            <Link href={band2.ctaHref} className="relative inline-flex items-center justify-center w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-secondary text-on-secondary font-body text-base sm:text-lg font-semibold lowercase hover:bg-secondary-hover hover:scale-105 transition-all shadow-md lsoe-press">
              {band2.ctaLabel}
            </Link>
          </Reveal>
        </div>
        <div className="hidden lg:block lg:col-span-3 relative overflow-hidden">
          <Image src={band2.imageSrc} alt={band2.imageAlt} fill sizes="25vw" className="object-cover" />
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-accent-coral text-on-primary lg:min-h-[360px] overflow-hidden">
        <div className="lg:col-span-3 relative h-64 lg:h-auto overflow-hidden">
          <Image src={band3.imageSrc} alt={band3.imageAlt} fill sizes="(max-width: 1024px) 100vw, 25vw" className="object-cover" />
        </div>
        <div className="lg:col-span-9 px-6 sm:px-12 lg:px-16 py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          <Reveal className="max-w-lg">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-on-primary lowercase">
              {band3.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="shrink-0">
            <Link href={band3.ctaHref} className="inline-flex items-center justify-center px-10 py-4 rounded-none bg-primary text-on-primary font-label text-sm font-bold uppercase tracking-[0.18em] hover:bg-primary-hover transition-all lsoe-grow lsoe-press">
              {band3.ctaLabel}
            </Link>
          </Reveal>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-accent-gold text-on-accent-gold lg:min-h-[320px] overflow-hidden">
        <div className="lg:col-span-9 px-6 sm:px-12 lg:px-16 py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-primary lowercase">
              {band4.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="shrink-0">
            <Link href={band4.ctaHref} className="inline-flex items-center justify-center px-10 py-4 rounded-none bg-secondary text-on-secondary font-label text-sm font-bold uppercase tracking-[0.18em] hover:bg-secondary-hover transition-all lsoe-grow lsoe-press">
              {band4.ctaLabel}
            </Link>
          </Reveal>
        </div>
        <div className="hidden lg:block lg:col-span-3 relative overflow-hidden">
          <Image src={band4.imageSrc} alt={band4.imageAlt} fill sizes="25vw" className="object-cover" />
        </div>
      </section>
    </>
  );
}

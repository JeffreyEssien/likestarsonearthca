import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { HomeBelongBand } from "@/components/sections/HomeBelongBand";
import { HomeEventsBand } from "@/components/sections/HomeEventsBand";
import { HomeHeroBands } from "@/components/sections/HomeHeroBands";
import { HomeStoriesBand } from "@/components/sections/HomeStoriesBand";
import { HOME_PROGRAMS } from "@/data/homepage";
import { cn } from "@/lib/cn";

const TONE_CLASSES = {
  gold: "bg-accent-gold text-on-accent-gold",
  coral: "bg-accent-coral text-on-accent-coral",
  teal: "bg-accent-teal text-on-accent-teal",
};

export default function HomePage() {
  return (
    <main className="flex-1">
      {/* Bands 1–4: Alternating 25%/75% & 75%/25% Photo + Color Split Blocks */}
      <HomeHeroBands />

      {/* Band 5: Centered Mission Statement with Left-Bleed Dotted Halftone Ring */}
      <section
        id="here"
        className="bg-surface py-20 sm:py-28 px-6 sm:px-8 relative overflow-hidden"
      >
        <Image
          src="/textures/halftone-ring.png"
          alt=""
          width={360}
          height={360}
          aria-hidden="true"
          className="hidden sm:block absolute -left-40 top-1/2 -translate-y-1/2 w-[340px] h-[340px] opacity-80 pointer-events-none select-none"
        />
        <Reveal className="relative z-10 max-w-[1080px] mx-auto text-center flex flex-col items-center gap-6">
          <h2 className="font-display text-3xl sm:text-5xl lg:text-[50px] font-extrabold leading-[1.12] tracking-tight text-primary lowercase text-balance">
            like stars on earth is a proudly canadian sensory centre built for calm
          </h2>
          <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-[720px] leading-relaxed text-pretty">
            Located in Bedford, Nova Scotia, we provide a purpose-built sensory
            environment for neurological, emotional, and developmental needs —
            welcoming children, adults, and seniors of all abilities.
          </p>
          <div className="pt-2">
            <Link
              href="/our-story"
              className="inline-flex items-center justify-center px-10 py-4 rounded-none bg-secondary text-on-secondary font-label text-xs sm:text-sm font-bold uppercase tracking-[0.18em] hover:bg-secondary-hover transition-all lsoe-grow lsoe-press"
            >
              More About Like Stars
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Band 6: Full-Bleed Overlay + Off-Canvas Drawer */}
      <HomeBelongBand />

      {/* Band 7: "what we do" 3-Column Sharp Color Cards */}
      <section id="what-we-do" className="bg-surface py-20 sm:py-24 px-6 sm:px-8">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
          <Reveal className="text-center">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-primary lowercase">
              what we do
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
            {HOME_PROGRAMS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.08} className="h-full">
                <article
                  className={cn(
                    "h-full min-h-[480px] rounded-none flex flex-col overflow-hidden lsoe-card",
                    TONE_CLASSES[item.tone]
                  )}
                >
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-3">
                      <span className="font-label text-xs font-bold uppercase tracking-widest opacity-85">
                        {item.price}
                      </span>
                      <h3 className="font-display text-3xl font-extrabold leading-tight lowercase">
                        {item.title}
                      </h3>
                      <p className="font-body text-sm sm:text-base leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <Link
                      href={item.detailsHref}
                      className="w-full inline-flex items-center justify-center px-6 py-4 rounded-none bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-[0.18em] hover:bg-primary-hover transition-colors lsoe-press"
                    >
                      Learn More
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Band 8: "what's going on?" Torn-Paper Forest Teal Events & Quick Booking */}
      <HomeEventsBand />

      {/* Band 9: "how a visit works" Asymmetric Double-Ringed Circular Photo Frames */}
      <HomeStoriesBand />
    </main>
  );
}

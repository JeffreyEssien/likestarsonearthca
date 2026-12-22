import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { QuickBookingWidget } from "@/components/sections/QuickBookingWidget";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";

const FEATURED_SESSIONS = [
  {
    badge: "Bedford Studio · Daily",
    title: "Open Sensory Play Sessions",
    meta: "50, 90, or 120 minutes · From $18 + HST",
    imageSrc: "/images/image_1.png",
    imageAlt: "Open sensory play session in Bedford",
    href: "/book?program=sensory-play",
  },
  {
    badge: "Weekly & After School",
    title: "Enrichment & Social Clubs",
    meta: "Story, Art, Lego, Beats & Neon Memory · From $25",
    imageSrc: "/images/image_3.png",
    imageAlt: "Weekly sensory club session",
    href: "/programs/enrichment-club",
  },
];

export function HomeEventsBand() {
  return (
    <div id="whats-going-on">
      <TornPaperEdge position="top" />

      <section className="relative bg-primary text-on-primary py-14 sm:py-20 px-6 sm:px-8 overflow-hidden lsoe-grain">
        <Image
          src="/textures/halftone-corner.png"
          alt=""
          width={300}
          height={300}
          aria-hidden="true"
          className="hidden md:block absolute -top-12 -right-12 w-64 h-64 opacity-20 pointer-events-none select-none rotate-180"
        />
        <div className="relative z-10 max-w-[1200px] mx-auto flex flex-col gap-12">
          <Reveal className="text-center flex flex-col items-center gap-3">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight lowercase">
              what&apos;s going on?
            </h2>
            <p className="font-body text-base sm:text-lg text-on-primary/90 max-w-xl">
              Stay up to date with open sensory play, weekly clubs, and timed
              reservations in Bedford, Nova Scotia.
            </p>
          </Reveal>

          {/* Thompson Band 8: Side-by-side sharp-cornered soft-plum session cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FEATURED_SESSIONS.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.1}>
                <article className="bg-secondary/90 border border-white/15 rounded-none overflow-hidden flex flex-col h-full lsoe-card">
                  <div className="relative h-60 overflow-hidden">
                    <Image
                      src={item.imageSrc}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                    <span className="absolute top-4 left-4 px-3 py-1 bg-accent-gold text-on-accent-gold font-label text-xs font-bold uppercase tracking-wider">
                      {item.badge}
                    </span>
                  </div>
                  <div className="p-7 text-center flex-1 flex flex-col items-center justify-between gap-5">
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-2xl font-bold text-on-primary">
                        {item.title}
                      </h3>
                      <p className="font-label text-xs sm:text-sm font-semibold text-accent-gold">
                        {item.meta}
                      </p>
                    </div>
                    <Link
                      href={item.href}
                      className="inline-flex items-center justify-center px-9 py-3.5 rounded-none bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-[0.18em] hover:bg-primary-hover transition-colors lsoe-press"
                    >
                      Learn More
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Embedded live booking selector */}
          <Reveal className="text-on-surface">
            <QuickBookingWidget />
          </Reveal>
        </div>
      </section>

      <TornPaperEdge position="bottom" />
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export function HomeHeroBands() {
  return (
    <>
      {/* Band 1: 360px | 25% Photo Left / 75% Lavender Plum Right */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-secondary text-on-secondary lg:min-h-[360px] overflow-hidden lsoe-grain">
        <div className="lg:col-span-3 relative h-64 lg:h-auto overflow-hidden">
          <Image
            src="/images/image_1.png"
            alt="Parent and child smiling together in a sunlit sensory play studio"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 25vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-9 px-6 sm:px-12 lg:px-16 py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          <Reveal immediate className="max-w-xl">
            <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-on-secondary lowercase">
              every star experiences the world differently.
            </h1>
          </Reveal>

          <Reveal immediate delay={0.12} className="shrink-0">
            <div className="lsoe-bracket-wrap">
              <Link
                href="/book"
                className="relative inline-flex items-center justify-center px-11 py-4 rounded-none bg-accent-coral text-on-accent-coral font-label text-sm font-bold uppercase tracking-[0.18em] hover:bg-primary hover:text-on-primary transition-colors lsoe-press"
              >
                Book
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Band 2: 320px | 75% Deep Forest Teal Left / 25% Photo Right */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-primary text-on-primary lg:min-h-[320px] overflow-hidden lsoe-grain">
        <div className="lg:col-span-9 px-6 sm:px-12 lg:px-16 py-12 flex flex-col sm:flex-row items-center justify-between lg:justify-center gap-8 sm:gap-16">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-on-primary lowercase">
              be a part of it.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="relative flex items-center justify-center shrink-0">
            <Image
              src="/textures/halftone-ring-gold.png"
              alt=""
              aria-hidden="true"
              width={280}
              height={280}
              className="hidden sm:block absolute w-72 h-72 max-w-none pointer-events-none select-none lsoe-halftone-pulse"
            />
            <Link
              href="#whats-going-on"
              className="relative inline-flex items-center justify-center w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-secondary text-on-secondary font-body text-base sm:text-lg font-semibold lowercase hover:bg-secondary-hover hover:scale-105 transition-all shadow-md lsoe-press"
            >
              reserve
            </Link>
          </Reveal>
        </div>

        <div className="hidden lg:block lg:col-span-3 relative overflow-hidden">
          <Image
            src="/images/image_2.png"
            alt="Serene sensory room corner with soft glowing lights"
            fill
            sizes="25vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Band 3: 360px | 25% Photo Left / 75% Terracotta Coral Right */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-accent-coral text-on-primary lg:min-h-[360px] overflow-hidden">
        <div className="lg:col-span-3 relative h-64 lg:h-auto overflow-hidden">
          <Image
            src="/images/image_3.png"
            alt="Children building calmly together in an enrichment club"
            fill
            sizes="(max-width: 1024px) 100vw, 25vw"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-9 px-6 sm:px-12 lg:px-16 py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          <Reveal className="max-w-lg">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-on-primary lowercase">
              create calm that radiates.
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="shrink-0">
            <Link
              href="/programs/enrichment-club"
              className="inline-flex items-center justify-center px-10 py-4 rounded-none bg-primary text-on-primary font-label text-sm font-bold uppercase tracking-[0.18em] hover:bg-primary-hover transition-all lsoe-grow lsoe-press"
            >
              Join a Club
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Band 4: 320px | 75% Warm Gold Left / 25% Photo Right */}
      <section className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-accent-gold text-on-accent-gold lg:min-h-[320px] overflow-hidden">
        <div className="lg:col-span-9 px-6 sm:px-12 lg:px-16 py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          <Reveal>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-extrabold leading-[1.08] tracking-tight text-primary lowercase">
              need guided therapy?
            </h2>
          </Reveal>

          <Reveal delay={0.1} className="shrink-0">
            <Link
              href="/programs/therapeutic-support"
              className="inline-flex items-center justify-center px-10 py-4 rounded-none bg-secondary text-on-secondary font-label text-sm font-bold uppercase tracking-[0.18em] hover:bg-secondary-hover transition-all lsoe-grow lsoe-press"
            >
              Connect
            </Link>
          </Reveal>
        </div>

        <div className="hidden lg:block lg:col-span-3 relative overflow-hidden">
          <Image
            src="/images/image_4.png"
            alt="Clinician guiding a child in a calm therapy room"
            fill
            sizes="25vw"
            className="object-cover"
          />
        </div>
      </section>
    </>
  );
}

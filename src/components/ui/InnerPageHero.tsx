import Image from "next/image";
import Link from "next/link";
import { StarburstIcon } from "@/components/layout/StarburstIcon";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

interface InnerPageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageSrc: string;
  imageAlt: string;
  tint?: "primary" | "secondary";
}

export function InnerPageHero({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  imageSrc,
  imageAlt,
  tint = "primary",
}: InnerPageHeroProps) {
  return (
    <section className="relative min-h-[300px] sm:min-h-[360px] flex items-center justify-center overflow-hidden text-center px-6 py-16">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0",
          tint === "secondary"
            ? "bg-secondary/80"
            : "bg-primary/82"
        )}
      />

      {/* Subtle centered radial starburst watermark matching Thompson inner heroes */}
      <StarburstIcon className="absolute w-72 h-72 sm:w-96 sm:h-96 text-white/10 pointer-events-none" />

      <Reveal immediate className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-4 text-on-primary">
        {eyebrow && (
          <span className="font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-accent-gold">
            {eyebrow}
          </span>
        )}
        <h1 className="font-display text-4xl sm:text-5xl lg:text-[58px] font-extrabold leading-[1.08] tracking-tight lowercase">
          {title}
        </h1>
        {subtitle && (
          <p className="font-body text-base sm:text-lg text-on-primary/90 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
        {ctaLabel && ctaHref && (
          <div className="pt-2 lsoe-bracket-wrap">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center px-9 py-3.5 rounded-none bg-accent-coral text-on-accent-coral font-label text-xs sm:text-sm font-semibold uppercase tracking-widest hover:bg-accent-gold hover:text-on-accent-gold transition-colors lsoe-press"
            >
              {ctaLabel}
            </Link>
          </div>
        )}
      </Reveal>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

interface SplitHeroProps {
  title: string;
  subtitle?: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  tone?: "secondary" | "primary";
  framedCta?: boolean;
}

export function SplitHero({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  imageSrc,
  imageAlt,
  tone = "secondary",
  framedCta = true,
}: SplitHeroProps) {
  const isPrimary = tone === "primary";

  return (
    <section
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 items-stretch lg:min-h-[380px]",
        isPrimary
          ? "bg-primary text-on-primary"
          : "bg-secondary text-on-secondary"
      )}
    >
      <div className="lg:col-span-3 relative h-56 sm:h-72 lg:h-auto overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 25vw"
          className="object-cover"
        />
      </div>

      <div className="lg:col-span-9 px-6 sm:px-12 lg:px-16 py-10 lg:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
        <Reveal immediate className="flex flex-col gap-3 max-w-xl">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[56px] font-extrabold leading-[1.1] tracking-tight lowercase">
            {title}
          </h1>
          {subtitle && (
            <p className="font-body text-base sm:text-lg opacity-95">
              {subtitle}
            </p>
          )}
        </Reveal>

        <Reveal immediate delay={0.12} className="shrink-0">
          <div className="relative inline-block">
            {framedCta && (
              <span
                className="hidden sm:block absolute -inset-2 border-2 border-accent-coral pointer-events-none"
                aria-hidden="true"
              />
            )}
            <Link
              href={ctaHref}
              className={cn(
                "relative inline-flex items-center justify-center px-8 sm:px-10 py-3.5 sm:py-4 rounded-none bg-accent-coral text-on-accent-coral font-label text-sm font-semibold uppercase tracking-widest transition-colors lsoe-press",
                isPrimary
                  ? "hover:bg-accent-gold hover:text-on-accent-gold"
                  : "hover:bg-primary hover:text-on-primary"
              )}
            >
              {ctaLabel}
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

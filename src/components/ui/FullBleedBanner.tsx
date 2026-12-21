import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

interface FullBleedBannerProps {
  title: string;
  subtitle?: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  ctaTone?: "coral" | "gold";
}

export function FullBleedBanner({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  imageSrc,
  imageAlt,
  ctaTone = "coral",
}: FullBleedBannerProps) {
  return (
    <section className="relative min-h-[340px] sm:min-h-[400px] flex items-center overflow-hidden">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(90deg, rgba(25,28,27,0.78) 0%, rgba(25,28,27,0.58) 55%, rgba(25,28,27,0.75) 100%)",
        }}
        aria-hidden="true"
      />

      <Reveal className="relative z-10 max-w-7xl mx-auto w-full px-6 sm:px-8 py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div className="flex flex-col gap-3 max-w-2xl">
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight text-on-primary lowercase">
            {title}
          </h2>
          {subtitle && (
            <p className="font-body text-base sm:text-lg text-on-primary/90">
              {subtitle}
            </p>
          )}
        </div>

        <Link
          href={ctaHref}
          className={cn(
            "inline-flex items-center justify-center px-8 sm:px-10 py-4 rounded-none font-label text-sm font-semibold uppercase tracking-widest transition-colors shrink-0 w-fit lsoe-press",
            ctaTone === "gold"
              ? "bg-accent-gold text-on-accent-gold hover:bg-accent-gold-hover"
              : "bg-accent-coral text-on-accent-coral hover:bg-accent-coral-hover"
          )}
        >
          {ctaLabel}
        </Link>
      </Reveal>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

export type CardTone = "gold" | "coral" | "teal";

interface ColorFeatureCardProps {
  title: string;
  badge?: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  imageSrc: string;
  imageAlt: string;
  tone: CardTone;
  delay?: number;
}

const TONE_CLASSES: Record<CardTone, string> = {
  gold: "bg-accent-gold text-on-accent-gold",
  coral: "bg-accent-coral text-on-accent-coral",
  teal: "bg-accent-teal text-on-accent-teal",
};

export function ColorFeatureCard({
  title,
  badge,
  description,
  ctaLabel,
  ctaHref,
  imageSrc,
  imageAlt,
  tone,
  delay = 0,
}: ColorFeatureCardProps) {
  return (
    <Reveal delay={delay} className="h-full">
      <article
        className={cn(
          "h-full flex flex-col overflow-hidden lsoe-card",
          TONE_CLASSES[tone]
        )}
      >
        <div className="relative h-52 sm:h-64 overflow-hidden">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
        <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6 sm:gap-8">
          <div className="flex flex-col gap-3">
            {badge && (
              <span className="font-label text-xs font-semibold uppercase tracking-widest opacity-90">
                {badge}
              </span>
            )}
            <h3 className="font-display text-2xl sm:text-[32px] font-bold leading-tight tracking-tight lowercase">
              {title}
            </h3>
            <p className="font-body text-sm sm:text-base leading-relaxed text-pretty">
              {description}
            </p>
          </div>
          <Link
            href={ctaHref}
            className="w-full inline-flex items-center justify-center px-6 py-3.5 sm:py-4 rounded-none bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover transition-colors lsoe-press"
          >
            {ctaLabel}
          </Link>
        </div>
      </article>
    </Reveal>
  );
}

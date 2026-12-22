import Image from "next/image";
import { SITE_INFO } from "@/data/navigation";
import { cn } from "@/lib/cn";

interface BrandLogoProps {
  variant?: "horizontal" | "on-dark" | "stacked";
  showLocation?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "horizontal",
  showLocation = false,
  className,
}: BrandLogoProps) {
  if (variant === "stacked") {
    return (
      <div className={cn("inline-flex flex-col items-center", className)}>
        <Image
          src="/logo.png"
          alt={SITE_INFO.brandFull}
          width={200}
          height={170}
          priority
          className="h-auto w-36 sm:w-44"
        />
      </div>
    );
  }

  if (variant === "on-dark") {
    return (
      <div className={cn("inline-flex items-center gap-3", className)}>
        <span className="inline-flex items-center justify-center rounded-lg bg-surface px-2 py-1.5 shadow-xs shrink-0">
          <Image
            src="/logo-mark.png"
            alt=""
            aria-hidden="true"
            width={52}
            height={23}
            className="h-6 w-auto"
          />
        </span>
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-on-primary lowercase">
            {SITE_INFO.brand}
          </span>
          <span className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-gold mt-0.5">
            on earth
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-3 sm:gap-4", className)}>
      <div className="flex items-center gap-2.5">
        <Image
          src="/logo-mark.png"
          alt=""
          aria-hidden="true"
          width={72}
          height={32}
          priority
          className="h-8 sm:h-9 w-auto shrink-0"
        />
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-primary lowercase">
            {SITE_INFO.brand}
          </span>
          <span className="font-label text-[10px] font-bold uppercase tracking-[0.18em] text-accent-coral">
            on earth
          </span>
        </div>
      </div>
      {showLocation && (
        <>
          <span className="hidden sm:inline-block h-7 w-px bg-outline" aria-hidden="true" />
          <span className="hidden sm:inline-block font-body text-xs font-semibold text-primary uppercase tracking-widest">
            {SITE_INFO.locationShort}
          </span>
        </>
      )}
    </div>
  );
}

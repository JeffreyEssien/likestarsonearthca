"use client";

import Image from "next/image";
import { useSiteContent } from "@/components/providers/SiteContentProvider";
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
  const { content } = useSiteContent();
  const { brand } = content;

  if (variant === "stacked") {
    return (
      <div className={cn("inline-flex flex-col items-center", className)}>
        <Image
          src={brand.logoUrl}
          alt={brand.brandFull}
          width={140}
          height={140}
          priority
          className="h-auto w-28 sm:w-32 object-contain"
        />
      </div>
    );
  }

  if (variant === "on-dark") {
    return (
      <div className={cn("inline-flex items-center gap-3", className)}>
        <span className="inline-flex items-center justify-center rounded-lg bg-surface px-2 py-1.5 shadow-xs shrink-0">
          <Image
            src={brand.logoMarkUrl}
            alt=""
            aria-hidden="true"
            width={36}
            height={25}
            className="h-6 w-auto object-contain"
          />
        </span>
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-on-primary lowercase">
            {brand.brand}
          </span>
          <span className="font-label text-[10px] font-semibold uppercase tracking-[0.18em] text-accent-gold mt-0.5">
            {brand.brandSub}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("inline-flex items-center gap-3 sm:gap-4", className)}>
      <div className="flex items-center gap-2.5">
        <Image
          src={brand.logoMarkUrl}
          alt=""
          aria-hidden="true"
          width={48}
          height={33}
          priority
          className="h-8 sm:h-9 w-auto shrink-0 object-contain"
        />
        <div className="flex flex-col leading-none">
          <span className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-primary lowercase">
            {brand.brand}
          </span>
          <span className="font-label text-[10px] font-bold uppercase tracking-[0.18em] text-accent-coral">
            {brand.brandSub}
          </span>
        </div>
      </div>
      {showLocation && (
        <>
          <span className="hidden sm:inline-block h-7 w-px bg-outline" aria-hidden="true" />
          <span className="hidden sm:inline-block font-body text-xs font-semibold text-primary uppercase tracking-widest">
            {brand.locationShort}
          </span>
        </>
      )}
    </div>
  );
}

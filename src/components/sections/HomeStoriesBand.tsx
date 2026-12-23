"use client";

import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

const CIRCLE_SIZES = [
  { sizeClass: "w-44 h-44 sm:w-52 sm:h-52", offsetClass: "sm:mt-6" },
  { sizeClass: "w-48 h-48 sm:w-60 sm:h-60", offsetClass: "sm:-mt-6" },
  { sizeClass: "w-40 h-40 sm:w-48 sm:h-48", offsetClass: "sm:mt-10" },
];

export function HomeStoriesBand() {
  const { content } = useSiteContent();
  const { stories } = content.home;

  return (
    <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
        <Reveal className="lg:col-span-4 flex flex-col gap-5">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-primary lowercase">
            {stories.heading}
          </h2>
          <p className="font-body text-base text-on-surface-variant leading-relaxed">
            {stories.body}
          </p>
          <div className="pt-1">
            <Link
              href={stories.ctaHref}
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-[0.18em] hover:bg-secondary-hover transition-colors lsoe-press"
            >
              {stories.ctaLabel}
            </Link>
          </div>
        </Reveal>

        <div className="lg:col-span-8 flex flex-wrap sm:flex-nowrap items-center justify-center gap-8 sm:gap-6">
          {stories.circles.map((story, idx) => {
            const layout = CIRCLE_SIZES[idx % CIRCLE_SIZES.length];
            return (
              <Reveal key={`${story.step}-${idx}`} delay={idx * 0.1} className={`flex flex-col items-center gap-4 ${layout.offsetClass}`}>
                <Link href={story.href} className="group relative flex items-center justify-center">
                  <span aria-hidden="true" className="absolute -inset-3 rounded-full border border-secondary/35 pointer-events-none transition-transform duration-300 group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute -inset-1.5 rounded-full border border-secondary/65 pointer-events-none" />

                  <div className={`relative rounded-full overflow-hidden ${layout.sizeClass}`}>
                    <Image src={story.imageSrc} alt={story.imageAlt} fill sizes="240px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>

                  <span className="absolute -bottom-3 inline-flex items-center justify-center w-9 h-9 rounded-full bg-secondary text-on-secondary shadow-md group-hover:bg-primary transition-colors">
                    <Plus className="w-4 h-4" aria-hidden="true" />
                  </span>
                </Link>

                <div className="text-center pt-2 max-w-[180px]">
                  <p className="font-title text-sm font-bold text-primary">{story.step}</p>
                  <p className="font-body text-xs text-on-surface-variant">{story.caption}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

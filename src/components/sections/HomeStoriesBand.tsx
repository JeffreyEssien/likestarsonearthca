import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";

const CIRCLE_STORIES = [
  {
    step: "01 Book online",
    caption: "50, 90, or 120-min timed visits",
    imageSrc: "/images/image_1.png",
    imageAlt: "Book timed sensory play online",
    href: "/book",
    sizeClass: "w-44 h-44 sm:w-52 sm:h-52",
    offsetClass: "sm:mt-6",
  },
  {
    step: "02 Arrive together",
    caption: "Shoes off, calm greeting at Bedford Hwy",
    imageSrc: "/images/image_2.png",
    imageAlt: "Calm arrival in Bedford sensory studio",
    href: "/programs/sensory-play",
    sizeClass: "w-48 h-48 sm:w-60 sm:h-60",
    offsetClass: "sm:-mt-6",
  },
  {
    step: "03 Explore your way",
    caption: "No set route — staff always nearby",
    imageSrc: "/images/image_4.png",
    imageAlt: "Self-paced sensory exploration",
    href: "/faq",
    sizeClass: "w-40 h-40 sm:w-48 sm:h-48",
    offsetClass: "sm:mt-10",
  },
];

export function HomeStoriesBand() {
  return (
    <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-12">
        {/* Left (~380px / 4 cols) */}
        <Reveal className="lg:col-span-4 flex flex-col gap-5">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-primary lowercase">
            how a visit works
          </h2>
          <p className="font-body text-base text-on-surface-variant leading-relaxed">
            We keep numbers low on purpose. Book a timed visit, arrive together,
            and let your STAR set the pace.
          </p>
          <div className="pt-1">
            <Link
              href="/faq"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-none bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-[0.18em] hover:bg-secondary-hover transition-colors lsoe-press"
            >
              Read Visit FAQ
            </Link>
          </div>
        </Reveal>

        {/* Right (~760px / 8 cols): 3 Staggered Double-Ringed Circular Photo Frames */}
        <div className="lg:col-span-8 flex flex-wrap sm:flex-nowrap items-center justify-center gap-8 sm:gap-6">
          {CIRCLE_STORIES.map((story, idx) => (
            <Reveal
              key={story.step}
              delay={idx * 0.1}
              className={`flex flex-col items-center gap-4 ${story.offsetClass}`}
            >
              <Link href={story.href} className="group relative flex items-center justify-center">
                {/* Double thin concentric rings matching Thompson Band 9 */}
                <span
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-full border border-secondary/35 pointer-events-none transition-transform duration-300 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute -inset-1.5 rounded-full border border-secondary/65 pointer-events-none"
                />

                <div className={`relative rounded-full overflow-hidden ${story.sizeClass}`}>
                  <Image
                    src={story.imageSrc}
                    alt={story.imageAlt}
                    fill
                    sizes="240px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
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
          ))}
        </div>
      </div>
    </section>
  );
}

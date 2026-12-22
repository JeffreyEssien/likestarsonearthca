import Image from "next/image";
import { MapPin } from "lucide-react";

export function BedfordMapCard() {
  return (
    <div className="relative bg-primary text-on-primary p-5 overflow-hidden border border-primary/20 lsoe-grain">
      <Image
        src="/textures/halftone-corner.png"
        alt=""
        width={180}
        height={180}
        aria-hidden="true"
        className="absolute -bottom-8 -right-8 w-36 h-36 opacity-25 pointer-events-none select-none"
      />

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        {/* Stylized Bedford Basin & Highway map graphic */}
        <div className="sm:col-span-5 relative h-28 bg-primary-hover/80 border border-white/15 overflow-hidden">
          <svg
            viewBox="0 0 220 130"
            className="w-full h-full"
            aria-hidden="true"
          >
            {/* Bedford Basin water */}
            <path
              d="M118,0 C134,28 158,42 152,72 C146,98 168,112 184,130 L220,130 L220,0 Z"
              fill="#1E7A72"
              opacity="0.65"
            />
            {/* Subtle shoreline contour */}
            <path
              d="M118,0 C134,28 158,42 152,72 C146,98 168,112 184,130"
              fill="none"
              stroke="#E5AE32"
              strokeWidth="1.5"
              strokeDasharray="4 4"
              opacity="0.7"
            />
            {/* Bedford Highway / Route 2 */}
            <path
              d="M16,120 Q72,88 104,58 T136,8"
              fill="none"
              stroke="#F7F4EC"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.8"
            />
            {/* Cross streets */}
            <path
              d="M36,36 L124,62 M24,84 L132,96"
              fill="none"
              stroke="#F7F4EC"
              strokeWidth="1"
              opacity="0.3"
            />
            {/* Bedford Studio Pin */}
            <circle cx="104" cy="58" r="14" fill="#E87C5C" opacity="0.28" className="animate-ping motion-reduce:animate-none" />
            <circle cx="104" cy="58" r="6" fill="#E5AE32" stroke="#FFFFFF" strokeWidth="2" />
          </svg>
          <span className="absolute bottom-1.5 right-2 font-label text-[10px] uppercase tracking-widest text-on-primary/75">
            Bedford Basin
          </span>
        </div>

        <div className="sm:col-span-7 flex flex-col gap-1.5">
          <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-[0.18em] text-accent-gold">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            Serving Bedford &amp; HRM
          </span>
          <p className="font-title text-sm font-bold text-on-primary">
            521–1550 Bedford Highway
          </p>
          <p className="font-body text-xs text-on-primary/85 leading-relaxed">
            Bedford, NS B4A 1E6 · Free accessible parking &amp; step-free entry.
          </p>
        </div>
      </div>
    </div>
  );
}

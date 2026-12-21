import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import {
  FOOTER_PROGRAM_LINKS,
  FOOTER_VISIT_LINKS,
  SITE_INFO,
  SOCIAL_LINKS,
} from "@/data/navigation";
import { StarburstIcon } from "./StarburstIcon";

export function Footer() {
  return (
    <>
      {/* Smooth asymmetric Thompson S-wave rising left to right */}
      <div className="bg-surface overflow-hidden leading-none -mb-px">
        <svg
          viewBox="0 0 1440 120"
          className="w-full h-16 sm:h-28 text-primary block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            d="M0,96 C360,120 880,10 1440,28 L1440,120 L0,120 Z"
          />
        </svg>
      </div>

      <footer
        id="footer-contact"
        className="bg-primary text-on-primary pt-8 pb-14 px-6 sm:px-8"
      >
        <div className="max-w-[1200px] mx-auto flex flex-col gap-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            {/* Column 1 (~488px): Brand + White Social Circles + White Rounded Bedford Badge */}
            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="flex items-center gap-4">
                <Link href="/" className="flex items-center gap-2.5 w-fit">
                  <StarburstIcon className="w-9 h-9 text-on-primary shrink-0" />
                  <span className="font-display text-2xl font-extrabold tracking-tight text-on-primary lowercase">
                    {SITE_INFO.brand}
                  </span>
                </Link>
                <span className="h-7 w-px bg-white/30" aria-hidden="true" />
                <span className="font-body text-xs font-semibold text-on-primary uppercase tracking-widest">
                  {SITE_INFO.locationShort}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface text-primary font-title text-sm font-bold hover:bg-accent-gold hover:text-on-accent-gold transition-colors lsoe-press"
                  >
                    {item.short}
                  </a>
                ))}
              </div>

              {/* Thompson-style white rounded badge with vertical left colored label */}
              <div className="inline-flex items-stretch bg-surface text-primary rounded-[10px] overflow-hidden max-w-xs shadow-sm">
                <span className="bg-secondary text-on-secondary px-2.5 py-3 font-label text-[10px] font-bold uppercase tracking-widest flex items-center [writing-mode:vertical-rl] rotate-180">
                  Bedford
                </span>
                <div className="px-4 py-3 flex flex-col justify-center gap-0.5 text-xs font-body">
                  <span className="font-title font-bold text-primary uppercase tracking-wider">
                    {SITE_INFO.hoursLabel}
                  </span>
                  <span className="text-on-surface-variant">{SITE_INFO.hoursWeekday}</span>
                  <span className="text-on-surface-variant">{SITE_INFO.hoursSunday}</span>
                </div>
              </div>
            </div>

            {/* Column 2 (~316px): Join Us / Visit Links */}
            <div className="md:col-span-3 flex flex-col gap-3">
              <h3 className="font-title text-2xl font-bold text-on-primary">
                Visit &amp; Programs
              </h3>
              {[...FOOTER_VISIT_LINKS, ...FOOTER_PROGRAM_LINKS].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-body text-sm text-on-primary/90 hover:underline w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            {/* Column 3 (~316px): Contact */}
            <div className="md:col-span-4 flex flex-col gap-4">
              <h3 className="font-title text-2xl font-bold text-on-primary">
                Contact
              </h3>
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="w-5 h-5 text-accent-gold shrink-0 mt-0.5" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="w-5 h-5 text-accent-gold shrink-0" aria-hidden="true" />
                <a href={`mailto:${SITE_INFO.email}`} className="hover:underline">
                  {SITE_INFO.email}
                </a>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="w-5 h-5 text-accent-gold shrink-0" aria-hidden="true" />
                <a href={SITE_INFO.phoneHref} className="tabular-nums hover:underline">
                  {SITE_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/15 text-center flex flex-wrap items-center justify-center gap-3 font-body text-xs sm:text-sm text-on-primary">
            <span>© 2026 Like Stars on Earth. All Rights Reserved</span>
            <span aria-hidden="true">|</span>
            <Link href="/dashboard" className="underline hover:text-accent-gold">
              Family Dashboard
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/privacy" className="underline hover:text-accent-gold">
              Privacy Policy
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/membership-agreement" className="underline hover:text-accent-gold">
              Membership Agreement
            </Link>
            <span aria-hidden="true">|</span>
            <Link href="/accessibility" className="underline hover:text-accent-gold">
              Accessibility
            </Link>
          </div>
        </div>
      </footer>
      <div className="bg-accent-gold h-3 w-full" />
    </>
  );
}

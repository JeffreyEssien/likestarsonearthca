import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { ContactFormClient } from "@/components/sections/ContactFormClient";
import { SITE_INFO, SOCIAL_LINKS } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Contact | Bedford Sensory Centre",
};

const STUDIO_CARDS = [
  {
    title: "Bedford Sensory Studio",
    lines: [SITE_INFO.address, "Ground-level step-free entry & free parking"],
    icon: MapPin,
  },
  {
    title: "Hours (By Reservation)",
    lines: [SITE_INFO.hoursWeekday, SITE_INFO.hoursSunday],
    icon: Clock,
  },
  {
    title: "Direct Contact",
    lines: [SITE_INFO.phone, SITE_INFO.email],
    icon: Phone,
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1">
      {/* Thompson /contact/ Pattern: Compact Centered Deep Forest Teal Header */}
      <section className="bg-primary text-on-primary py-14 sm:py-20 px-6 text-center">
        <Reveal immediate className="max-w-2xl mx-auto flex flex-col items-center gap-3">
          <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-accent-gold">
            Bedford, Nova Scotia
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold lowercase">
            contact
          </h1>
          <p className="font-body text-base text-on-primary/90">
            Questions about Sensory Play, Enrichment Clubs, Guided Therapy,
            assisted booking, or financial assistance? We reply within 1–2
            business days.
          </p>
        </Reveal>
      </section>

      {/* Split Get in Touch + 2-Column Tinted Form */}
      <section id="contact-form" className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-primary lowercase">
              get in touch
            </h2>
            <p className="font-body text-base text-on-surface-variant leading-relaxed">
              Need a hand booking? Tell us the day, time, and how many are
              coming — our Bedford team is happy to reserve it for you.
            </p>

            <div className="flex flex-col gap-3 font-body text-sm text-on-surface">
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary shrink-0" />
                <a href={SITE_INFO.phoneHref} className="font-semibold hover:underline tabular-nums">{SITE_INFO.phone}</a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-secondary shrink-0" />
                <a href={`mailto:${SITE_INFO.email}`} className="font-semibold hover:underline">{SITE_INFO.email}</a>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary font-title text-sm font-bold hover:bg-secondary transition-colors"
                >
                  {s.short}
                </a>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-3 border-t border-outline text-xs font-label font-bold uppercase tracking-wider text-primary">
              <Link href="/book" className="underline hover:text-secondary">Book a visit</Link>
              <span>·</span>
              <Link href="/programs/therapeutic-support" className="underline hover:text-secondary">Guided Therapy</Link>
              <span>·</span>
              <Link href="/pricing" className="underline hover:text-secondary">Financial assistance</Link>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactFormClient />
          </Reveal>
        </div>

        {/* Thompson /contact/ 3-Column Location/Info Cards above S-Wave Footer */}
        <div className="max-w-[1200px] mx-auto pt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {STUDIO_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.title} delay={idx * 0.06}>
                <div className="h-full bg-surface-alt border border-outline border-t-4 border-t-secondary p-6 flex flex-col gap-2">
                  <Icon className="w-5 h-5 text-secondary" aria-hidden="true" />
                  <h3 className="font-title text-base font-bold text-primary">{card.title}</h3>
                  {card.lines.map((line) => (
                    <p key={line} className="font-body text-sm text-on-surface-variant">{line}</p>
                  ))}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </main>
  );
}

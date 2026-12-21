import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export const metadata: Metadata = {
  title: "Membership Agreement",
};

const CLAUSES = [
  { num: "1", title: "Membership Scope", body: "This agreement is between the member/guardian and Like Stars on Earth (Sensory Centre) Inc. covering Sensory Play & Exploration Membership benefits including unlimited 90-minute standard visits, early club/event access, and sensory-friendly party offers." },
  { num: "2", title: "Billing & Fees", body: "Membership is billed at $49.99 + HST bi-weekly (26 billing cycles per year). Card transactions and refunds are processed via Clover." },
  { num: "3", title: "Cancellation (30 Days' Notice)", body: "You may cancel anytime with 30 days' written notice through the Participant Portal or by emailing hello@likestarsonearth.ca." },
  { num: "4", title: "Annual Pause", body: "Members may pause their membership for 2 to 8 weeks per calendar year with at least 7 days' advance notice." },
  { num: "5", title: "Visit Cancellations & Arrival Window", body: "Please cancel reserved visits at least 12 hours ahead to release your spot. Reservations are held for a 15-minute arrival window." },
  { num: "6", title: "Shared Space Safety", body: "Members agree to follow our Shared Space Guidelines, including footwear removal, caregiver-on-site supervision, and respectful use of all rooms." },
  { num: "7", title: "STAR Data Privacy", body: "Participant profiles and sensory preferences are handled strictly under our Privacy Policy." },
  { num: "8", title: "Notice of Changes", body: "Like Stars on Earth will provide at least 30 days' advance notice of any material changes to membership pricing or terms." },
  { num: "9", title: "Governing Law", body: "This agreement is governed by the laws of the Province of Nova Scotia and the applicable federal laws of Canada." },
];

export default function MembershipAgreementPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="Legal Agreement"
        title="membership agreement"
        subtitle="Like Stars on Earth (Sensory Centre) Inc. · Bedford, Nova Scotia"
        ctaLabel="Join Membership"
        ctaHref="/membership"
        imageSrc="/images/image_1.png"
        imageAlt="Families enjoying Like Stars on Earth"
      />

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto flex flex-col gap-5">
          {CLAUSES.map((c, idx) => (
            <Reveal key={c.num} delay={idx * 0.03}>
              <article className="bg-surface-alt border border-outline p-6 flex flex-col gap-2">
                <h2 className="font-title text-lg font-bold text-primary">
                  {c.num}. {c.title}
                </h2>
                <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {c.body}
                </p>
              </article>
            </Reveal>
          ))}

          <div className="flex flex-wrap gap-4 pt-6">
            <Link href="/membership" className="px-7 py-3.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press">
              Join membership
            </Link>
            <Link href="/programs/sensory-play#guidelines" className="px-7 py-3.5 border border-outline text-primary font-label text-xs font-semibold uppercase tracking-widest hover:border-primary">
              Shared Space Guidelines
            </Link>
            <Link href="/privacy" className="px-7 py-3.5 border border-outline text-primary font-label text-xs font-semibold uppercase tracking-widest hover:border-primary">
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

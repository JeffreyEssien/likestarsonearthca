import type { Metadata } from "next";
import { Reveal } from "@/components/motion/Reveal";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

const PRIVACY_SECTIONS = [
  {
    title: "How we use your information",
    body: "We collect only the contact, booking, waiver, and sensory preference information needed to deliver safe, supportive visits, clubs, and therapeutic services at our Bedford centre.",
  },
  {
    title: "No sale of personal information",
    body: "Like Stars on Earth never sells, rents, or trades your family's personal information or intake details to third-party advertisers or data brokers.",
  },
  {
    title: "Staff-limited access",
    body: "Access to participant profiles and sensory notes is restricted to the Like Stars on Earth staff and assigned clinicians supporting your visit.",
  },
  {
    title: "Therapeutic confidentiality",
    body: "Clinical records for Guided Therapy follow applicable Canadian and Nova Scotia health-privacy and professional confidentiality standards.",
  },
  {
    title: "Questions or deletion requests",
    body: "Email hello@likestarsonearth.ca at any time to review, update, export, or request removal of your personal information.",
  },
];

export default function PrivacyPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="Legal & Trust"
        title="privacy policy"
        subtitle="How Like Stars on Earth protects your family's records and sensory preferences."
        ctaLabel="Contact Us"
        ctaHref="/contact"
        imageSrc="/images/image_2.png"
        imageAlt="Calm private sensory room in Bedford"
      />

      <section className="bg-surface py-16 sm:py-24 px-6 sm:px-8">
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          {PRIVACY_SECTIONS.map((s, idx) => (
            <Reveal key={s.title} delay={idx * 0.05}>
              <article className="bg-surface-alt border border-outline border-l-4 border-l-secondary p-6 flex flex-col gap-2">
                <h2 className="font-title text-lg font-bold text-primary">{s.title}</h2>
                <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                  {s.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import { MembershipFlowClient } from "@/components/sections/MembershipFlowClient";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export const metadata: Metadata = {
  title: "Membership",
};

export default function MembershipPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="Unlimited Standard Play"
        title="sensory play & exploration membership"
        subtitle="$49.99 bi-weekly + HST · Unlimited 90-minute standard visits and early club registration."
        ctaLabel="View Agreement"
        ctaHref="/membership-agreement"
        imageSrc="/images/image_1.png"
        imageAlt="Families enjoying unlimited sensory play at Like Stars on Earth"
      />
      <section className="bg-surface py-14 sm:py-20 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <MembershipFlowClient />
        </div>
      </section>
    </main>
  );
}

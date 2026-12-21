import type { Metadata } from "next";
import { ComplianceTabsClient } from "@/components/sections/ComplianceTabsClient";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export const metadata: Metadata = {
  title: "Accessibility",
};

export default function AccessibilityPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="Studio Commitments"
        title="accessibility"
        subtitle="Our commitment to inclusive spaces in Bedford and an accessible website—use the bottom-right button anytime to adjust text size, contrast, or link underlines."
        ctaLabel="Read Commitments"
        ctaHref="#policies"
        imageSrc="/images/image_2.png"
        imageAlt="Softly lit quiet sensory regulation room"
      />
      <ComplianceTabsClient />
    </main>
  );
}

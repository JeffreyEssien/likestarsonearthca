import { Suspense } from "react";
import type { Metadata } from "next";
import { CheckoutClient } from "@/components/sections/CheckoutClient";
import { InnerPageHero } from "@/components/ui/InnerPageHero";

export const metadata: Metadata = {
  title: "Checkout — Passes & Membership",
};

export default function CheckoutPage() {
  return (
    <main className="flex-1">
      <InnerPageHero
        eyebrow="Secure Checkout · Bedford, NS"
        title="passes & membership checkout"
        subtitle="Purchase a 10-Visit Sensory Play Bundle or activate Unlimited Standard Play. 14% Nova Scotia HST calculated automatically."
        imageSrc="/images/image_1.png"
        imageAlt="Like Stars on Earth Bedford sensory studio"
        tint="secondary"
      />
      <section className="bg-surface py-14 sm:py-20 px-6 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <Suspense
            fallback={
              <div className="bg-surface-alt border border-outline p-8 font-body text-sm text-on-surface-variant">
                Loading checkout…
              </div>
            }
          >
            <CheckoutClient />
          </Suspense>
        </div>
      </section>
    </main>
  );
}

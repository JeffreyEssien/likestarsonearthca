import type { Metadata } from "next";
import { PricingPageView } from "@/components/pages/PricingPageView";

export const metadata: Metadata = {
  title: "Sensory Play Pricing in Bedford, NS",
};

export default function PricingPage() {
  return <PricingPageView />;
}

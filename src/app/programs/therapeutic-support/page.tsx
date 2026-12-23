import type { Metadata } from "next";
import { GuidedTherapyPageView } from "@/components/pages/GuidedTherapyPageView";

export const metadata: Metadata = {
  title: "OT, Physio & Speech in a Sensory Centre | Bedford, NS",
};

export default function GuidedTherapyPage() {
  return <GuidedTherapyPageView />;
}

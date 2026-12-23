import type { Metadata } from "next";
import { EnrichmentClubPageView } from "@/components/pages/EnrichmentClubPageView";

export const metadata: Metadata = {
  title: "Sensory Clubs in Bedford, NS | After School & Weekly",
};

export default function EnrichmentClubPage() {
  return <EnrichmentClubPageView />;
}

import type { Metadata } from "next";
import { CareersPageView } from "@/components/pages/CareersLegalViews";

export const metadata: Metadata = {
  title: "Careers | Sensory Centre Jobs in Bedford, NS",
};

export default function CareersPage() {
  return <CareersPageView />;
}

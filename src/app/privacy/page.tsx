import type { Metadata } from "next";
import { PrivacyPageView } from "@/components/pages/CareersLegalViews";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPage() {
  return <PrivacyPageView />;
}

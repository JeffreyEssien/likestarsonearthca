import type { Metadata } from "next";
import { AccessibilityPageView } from "@/components/pages/CareersLegalViews";

export const metadata: Metadata = {
  title: "Accessibility",
};

export default function AccessibilityPage() {
  return <AccessibilityPageView />;
}

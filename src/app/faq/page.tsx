import type { Metadata } from "next";
import { FaqPageView } from "@/components/pages/FaqContactViews";

export const metadata: Metadata = {
  title: "FAQ | Sensory Centre in Bedford, Nova Scotia",
};

export default function FaqPage() {
  return <FaqPageView />;
}

import type { Metadata } from "next";
import { SensoryPlayPageView } from "@/components/pages/SensoryPlayPageView";

export const metadata: Metadata = {
  title: "Sensory Play in Bedford, Nova Scotia",
};

export default function SensoryPlayPage() {
  return <SensoryPlayPageView />;
}

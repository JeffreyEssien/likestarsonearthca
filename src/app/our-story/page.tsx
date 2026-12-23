import type { Metadata } from "next";
import { OurStoryPageView } from "@/components/pages/OurStoryPageView";

export const metadata: Metadata = {
  title: "Our Story",
};

export default function OurStoryPage() {
  return <OurStoryPageView />;
}

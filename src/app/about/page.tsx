import type { Metadata } from "next";
import { AboutPageView } from "@/components/pages/AboutPageView";

export const metadata: Metadata = {
  title: "About Us",
};

export default function AboutPage() {
  return <AboutPageView />;
}

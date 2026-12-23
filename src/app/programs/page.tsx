import type { Metadata } from "next";
import { ProgramsPageView } from "@/components/pages/ProgramsPageView";

export const metadata: Metadata = {
  title: "Programs",
};

export default function ProgramsPage() {
  return <ProgramsPageView />;
}

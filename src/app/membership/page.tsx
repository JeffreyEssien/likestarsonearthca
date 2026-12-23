import type { Metadata } from "next";
import { MembershipPageView } from "@/components/pages/MembershipViews";

export const metadata: Metadata = {
  title: "Membership",
};

export default function MembershipPage() {
  return <MembershipPageView />;
}

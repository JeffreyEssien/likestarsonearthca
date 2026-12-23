import type { Metadata } from "next";
import { MembershipAgreementPageView } from "@/components/pages/MembershipViews";

export const metadata: Metadata = {
  title: "Membership Agreement",
};

export default function MembershipAgreementPage() {
  return <MembershipAgreementPageView />;
}

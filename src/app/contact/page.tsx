import type { Metadata } from "next";
import { ContactPageView } from "@/components/pages/FaqContactViews";

export const metadata: Metadata = {
  title: "Contact | Bedford Sensory Centre",
};

export default function ContactPage() {
  return <ContactPageView />;
}

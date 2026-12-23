import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { AccessibilityWidget } from "@/components/layout/AccessibilityWidget";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { SiteContentProvider } from "@/components/providers/SiteContentProvider";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sensory Centre in Bedford, NS | Like Stars on Earth",
    template: "%s | Like Stars on Earth",
  },
  description:
    "An inclusive sensory experience for individuals of all ages and abilities in Bedford, Nova Scotia. Open sensory play, enrichment clubs, and guided therapy.",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body">
        <SiteContentProvider>
          <ScrollProgressBar />
          <SiteChrome>{children}</SiteChrome>
          <AccessibilityWidget />
        </SiteContentProvider>
      </body>
    </html>
  );
}

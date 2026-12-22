"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { TopUtilityBar } from "./TopUtilityBar";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isPortal = pathname?.startsWith("/dashboard") || pathname?.startsWith("/admin");

  if (isPortal) {
    return <div id="top" className="flex-1 flex flex-col">{children}</div>;
  }

  return (
    <>
      <TopUtilityBar />
      <Navbar />
      <div id="top" className="flex-1 flex flex-col">
        {children}
      </div>
      <Footer />
    </>
  );
}

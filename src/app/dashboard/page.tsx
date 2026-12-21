import { Suspense } from "react";
import type { Metadata } from "next";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Participant Portal",
};

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-surface-alt flex items-center justify-center font-body text-sm text-on-surface-variant">
          Loading Participant Portal…
        </div>
      }
    >
      <DashboardShell />
    </Suspense>
  );
}

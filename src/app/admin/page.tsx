import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";

export const metadata: Metadata = {
  title: "Admin Portal | Like Stars on Earth",
};

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-dvh bg-surface-alt flex items-center justify-center font-body text-sm text-on-surface-variant">
          Loading Admin Portal…
        </div>
      }
    >
      <AdminShell />
    </Suspense>
  );
}

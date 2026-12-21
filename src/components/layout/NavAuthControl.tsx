"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { apiFetch } from "@/lib/api";
import type { PublicUser } from "@/server/db/types";

interface NavAuthControlProps {
  onOpenSignIn: () => void;
  refreshKey: number;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || "")
    .join("") || "ME";
}

export function NavAuthControl({ onOpenSignIn, refreshKey }: NavAuthControlProps) {
  const [user, setUser] = useState<PublicUser | null>(null);

  useEffect(() => {
    void apiFetch<{ user: PublicUser | null }>("/api/auth/me")
      .then((res) => setUser(res.user))
      .catch(() => setUser(null));
  }, [refreshKey]);

  if (user) {
    return (
      <Link
        href="/dashboard"
        title={`Signed in as ${user.fullName} — Open Portal`}
        aria-label={`Open Participant Portal (${user.fullName})`}
        className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-secondary text-on-secondary font-title text-xs font-bold hover:bg-secondary-hover transition-colors lsoe-press"
      >
        {getInitials(user.fullName)}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onOpenSignIn}
      className="font-label text-sm font-semibold text-primary hover:text-secondary transition-colors cursor-pointer px-2 py-1.5"
    >
      Sign in
    </button>
  );
}

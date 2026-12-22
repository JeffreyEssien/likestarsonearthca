"use client";

import { Sparkles } from "lucide-react";
import { DEMO_CLIENT } from "@/lib/demoAccount";

interface DemoClientCardProps {
  loading: boolean;
  onDemoLogin: () => void;
}

export function DemoClientCard({ loading, onDemoLogin }: DemoClientCardProps) {
  return (
    <div className="bg-surface-alt border border-primary/25 p-4 flex flex-col gap-3">
      <div className="flex flex-col gap-0.5">
        <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold uppercase tracking-widest text-secondary">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          Client Preview Account
        </span>
        <p className="font-body text-xs text-on-surface-variant">
          Pre-loaded with bookings, family members, Play Credits, clubs, and receipts.
        </p>
      </div>
      <div className="font-mono text-[11px] text-on-surface bg-surface border border-outline px-3 py-2 flex flex-wrap gap-x-4 gap-y-1">
        <span>Email: {DEMO_CLIENT.email}</span>
        <span>Pass: {DEMO_CLIENT.password}</span>
      </div>
      <button
        type="button"
        disabled={loading}
        onClick={onDemoLogin}
        className="w-full py-3 bg-accent-gold text-on-accent-gold font-label text-xs font-bold uppercase tracking-widest hover:bg-accent-gold-hover disabled:opacity-50 cursor-pointer lsoe-press"
      >
        {loading ? "Opening Demo Portal…" : `Enter Demo Portal (${DEMO_CLIENT.fullName})`}
      </button>
    </div>
  );
}

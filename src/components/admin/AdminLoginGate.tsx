"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ShieldCheck, UserCheck } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Reveal } from "@/components/motion/Reveal";
import { apiFetch } from "@/lib/api";

interface AdminLoginGateProps {
  onSignedIn: () => void;
}

export function AdminLoginGate({ onSignedIn }: AdminLoginGateProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const doLogin = async (loginEmail: string, loginPass: string) => {
    setError(null);
    setLoading(true);
    try {
      await apiFetch("/api/admin/auth", {
        method: "POST",
        body: JSON.stringify({ email: loginEmail, password: loginPass }),
      });
      onSignedIn();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid admin credentials.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void doLogin(email, password);
  };

  return (
    <main className="min-h-dvh bg-primary lsoe-grain flex flex-col items-center justify-center px-6 py-16">
      <Reveal immediate className="w-full max-w-lg bg-surface border border-outline p-8 sm:p-10 shadow-xl flex flex-col gap-6">
        <Link href="/" className="self-center">
          <BrandLogo variant="stacked" />
        </Link>

        <div className="flex flex-col gap-1.5 text-center">
          <span className="font-label text-xs font-bold uppercase tracking-[0.2em] text-secondary">
            Staff &amp; Owner Operations
          </span>
          <h1 className="font-display text-3xl font-extrabold text-primary lowercase">
            admin portal
          </h1>
          <p className="font-body text-sm text-on-surface-variant">
            Manage Bedford sessions, check-ins, pay-at-venue collections, credits, promos, and financial reports.
          </p>
        </div>

        {/* One-Click Preview Roles */}
        <div className="bg-surface-alt border border-primary/25 p-4 flex flex-col gap-3">
          <span className="font-label text-[11px] font-bold uppercase tracking-widest text-secondary">
            Quick Demo Sign-In (Client Preview)
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={loading}
              onClick={() => void doLogin("admin@likestarsonearth.ca", "AdminStar2026!")}
              className="flex items-center justify-center gap-2 py-3 px-4 bg-accent-gold text-on-accent-gold font-label text-xs font-bold uppercase tracking-wider hover:bg-accent-gold-hover disabled:opacity-50 cursor-pointer lsoe-press"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Super Admin
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => void doLogin("assumpta@likestarsonearth.ca", "StaffStar2026!")}
              className="flex items-center justify-center gap-2 py-3 px-4 bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-wider hover:bg-secondary-hover disabled:opacity-50 cursor-pointer lsoe-press"
            >
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              Staff Desk
            </button>
          </div>
          <p className="font-mono text-[11px] text-on-surface-variant leading-relaxed">
            Super: admin@likestarsonearth.ca / AdminStar2026!
            <br />
            Staff: assumpta@likestarsonearth.ca / StaffStar2026!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2 border-t border-outline">
          <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
            Admin Email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@likestarsonearth.ca"
              className="border border-outline px-3.5 py-2.5 font-body text-sm text-on-surface font-normal"
            />
          </label>
          <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
            Password
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="border border-outline px-3.5 py-2.5 font-body text-sm text-on-surface font-normal"
            />
          </label>

          {error && (
            <p role="alert" className="text-xs font-body font-semibold text-error">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-50 cursor-pointer lsoe-press"
          >
            {loading ? "Signing in…" : "Sign In to Admin"}
          </button>
        </form>

        <div className="flex items-center justify-between text-xs font-label font-semibold text-on-surface-variant pt-1">
          <Link href="/" className="hover:text-primary">← Back to website</Link>
          <Link href="/dashboard" className="hover:text-primary">Family Portal →</Link>
        </div>
      </Reveal>
    </main>
  );
}

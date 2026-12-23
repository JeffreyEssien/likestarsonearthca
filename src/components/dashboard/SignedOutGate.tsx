"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { DemoClientCard } from "@/components/dashboard/DemoClientCard";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { Reveal } from "@/components/motion/Reveal";
import { apiFetch } from "@/lib/api";
import { DEMO_CLIENT } from "@/lib/demoAccount";

interface SignedOutGateProps {
  onSignedIn: () => void;
}

export function SignedOutGate({ onSignedIn }: SignedOutGateProps) {
  const [mode, setMode] = useState<"signin" | "signup" | null>(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const endpoint = mode === "signin" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        mode === "signin" ? { email, password } : { fullName, email, password };
      await apiFetch(endpoint, { method: "POST", body: JSON.stringify(payload) });
      onSignedIn();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async () => {
    setError(null);
    setLoading(true);
    try {
      await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({
          email: DEMO_CLIENT.email,
          password: DEMO_CLIENT.password,
        }),
      });
      onSignedIn();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to launch demo portal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-dvh bg-surface-alt flex flex-col items-center justify-center px-6 py-16">
      <Reveal immediate className="w-full max-w-lg bg-surface border border-outline p-8 sm:p-10 shadow-sm flex flex-col gap-6">
        <Link href="/" className="self-center">
          <BrandLogo variant="stacked" />
        </Link>

        <div className="flex flex-col gap-2">
          <span className="font-label text-xs font-semibold uppercase tracking-widest text-secondary">
            Participant access
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-primary">
            Participant Portal
          </h1>
          <p className="font-body text-base text-on-surface-variant">
            Sign in to view your bookings, manage your profile, and add family
            members.
          </p>
        </div>

        <DemoClientCard loading={loading} onDemoLogin={handleDemoLogin} />

        {mode ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2 border-t border-outline">
            {mode === "signup" && (
              <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
                Full Name
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Maya MacLeod"
                  className="border border-outline px-3.5 py-2.5 font-body text-sm text-on-surface font-normal"
                />
              </label>
            )}
            <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
              Email address
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={DEMO_CLIENT.email}
                className="border border-outline px-3.5 py-2.5 font-body text-sm text-on-surface font-normal"
              />
            </label>
            <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase text-on-surface-variant">
              Password
              <input
                type="password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
                className="border border-outline px-3.5 py-2.5 font-body text-sm text-on-surface font-normal"
              />
            </label>

            {error && (
              <p role="alert" className="text-xs font-body text-error font-semibold">
                {error}
              </p>
            )}

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-50 cursor-pointer lsoe-press"
              >
                {loading ? "Signing in…" : mode === "signin" ? "Sign In" : "Create Account"}
              </button>
              <button
                type="button"
                onClick={() => { setMode(null); setError(null); }}
                className="px-5 py-3.5 border border-outline text-on-surface font-label text-xs font-semibold uppercase tracking-wider cursor-pointer"
              >
                Back
              </button>
            </div>
          </form>
        ) : (
          <div className="flex flex-col gap-3 pt-1">
            {error && (
              <p role="alert" className="text-xs font-body text-error font-semibold">
                {error}
              </p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setEmail(DEMO_CLIENT.email);
                  setPassword(DEMO_CLIENT.password);
                  setMode("signin");
                }}
                className="py-3.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover cursor-pointer lsoe-press"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("");
                  setPassword("");
                  setMode("signup");
                }}
                className="py-3.5 bg-secondary text-on-secondary font-label text-xs font-semibold uppercase tracking-widest hover:bg-secondary-hover cursor-pointer lsoe-press"
              >
                Create Account
              </button>
            </div>
            <a
              href="/api/auth/google"
              className="py-3 border border-outline bg-surface-alt hover:border-primary font-label text-xs font-semibold text-primary text-center transition-colors lsoe-press"
            >
              Continue with Google
            </a>
            <Link
              href="/"
              className="text-center font-label text-xs font-semibold text-on-surface-variant hover:text-primary pt-2"
            >
              ← Back to website
            </Link>
          </div>
        )}
      </Reveal>
    </main>
  );
}

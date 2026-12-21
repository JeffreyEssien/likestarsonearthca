"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { apiFetch } from "@/lib/api";

interface SignInModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export function SignInModal({ open, onClose, onSuccess }: SignInModalProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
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
      onSuccess?.();
      onClose();
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="signin-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-on-surface/55"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md bg-surface border border-outline p-6 sm:p-8 shadow-xl flex flex-col gap-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="signin-modal-title" className="font-display text-2xl font-bold text-primary">
                  {mode === "signin" ? "Welcome back" : "Create your account"}
                </h2>
                <p className="font-body text-sm text-on-surface-variant mt-1">
                  Sign in to open your dashboard and bookings.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close sign in dialog"
                className="p-1.5 text-on-surface-variant hover:text-primary cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <a
              href="/api/auth/google"
              className="w-full py-3 px-4 border border-outline bg-surface-alt hover:border-primary font-label text-sm font-semibold text-on-surface text-center transition-colors lsoe-press"
            >
              Continue with Google
            </a>

            <div className="flex items-center gap-3 text-xs font-label uppercase tracking-wider text-on-surface-variant">
              <span className="h-px flex-1 bg-outline" />
              <span>or email</span>
              <span className="h-px flex-1 bg-outline" />
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              {mode === "signup" && (
                <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                  Full name
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Maya MacLeod"
                    className="border border-outline px-3.5 py-2.5 font-body text-sm font-normal text-on-surface"
                  />
                </label>
              )}

              <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                Email address
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jeffrey@likestarsonearth.ca"
                  className="border border-outline px-3.5 py-2.5 font-body text-sm font-normal text-on-surface"
                />
              </label>

              <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
                Password
                <input
                  type="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="border border-outline px-3.5 py-2.5 font-body text-sm font-normal text-on-surface"
                />
              </label>

              {error && (
                <p role="alert" className="text-xs font-body text-error font-semibold">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-primary text-on-primary font-label text-sm font-semibold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-50 transition-colors cursor-pointer lsoe-press"
              >
                {loading ? "Please wait…" : mode === "signin" ? "Sign In" : "Sign Up"}
              </button>
            </form>

            <p className="text-center font-body text-sm text-on-surface-variant">
              {mode === "signin" ? "New to Like Stars? " : "Already have an account? "}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === "signin" ? "signup" : "signin");
                  setError(null);
                }}
                className="font-semibold text-primary hover:underline cursor-pointer"
              >
                {mode === "signin" ? "Sign Up" : "Sign In"}
              </button>
            </p>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

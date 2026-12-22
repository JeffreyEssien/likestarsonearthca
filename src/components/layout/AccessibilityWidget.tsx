"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Accessibility, RotateCcw, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { VisitPromptBubble } from "@/components/layout/VisitPromptBubble";
import { cn } from "@/lib/cn";

type TextScale = "default" | "lg" | "xl";

export function AccessibilityWidget() {
  const [open, setOpen] = useState(false);
  const [textSize, setTextSize] = useState<TextScale>("default");
  const [highContrast, setHighContrast] = useState(false);
  const [underlineLinks, setUnderlineLinks] = useState(false);
  const [cookieDismissed, setCookieDismissed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const root = document.documentElement;
    if (textSize === "default") root.removeAttribute("data-a11y-text");
    else root.setAttribute("data-a11y-text", textSize);
    root.setAttribute("data-a11y-contrast", String(highContrast));
    root.setAttribute("data-a11y-underline", String(underlineLinks));
  }, [textSize, highContrast, underlineLinks]);

  const resetAll = () => {
    setTextSize("default");
    setHighContrast(false);
    setUnderlineLinks(false);
  };

  return (
    <>
      <AnimatePresence>
        {!cookieDismissed && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 left-4 right-20 sm:right-auto sm:max-w-md z-40 bg-surface border border-outline shadow-lg px-4 py-3 flex items-center justify-between gap-4"
          >
            <p className="font-body text-xs text-on-surface leading-snug">
              We use cookies to run the site and remember your preferences.{" "}
              <Link href="/privacy" className="underline font-semibold text-primary">
                Privacy policy
              </Link>
            </p>
            <button
              type="button"
              onClick={() => setCookieDismissed(true)}
              className="px-3.5 py-1.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-wider shrink-0 hover:bg-primary-hover cursor-pointer lsoe-press"
            >
              Accept
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom-right stack: Thompson skewed BOOK ribbon + Accessibility FAB */}
      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 6, scale: 0.96 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="w-72 bg-surface border border-outline shadow-xl p-5 flex flex-col gap-4 origin-bottom-right"
            >
              <div className="flex items-center justify-between">
                <span className="font-title text-sm font-bold text-primary">
                  Accessibility options
                </span>
                <button type="button" onClick={() => setOpen(false)} aria-label="Close accessibility options" className="p-1 text-on-surface-variant hover:text-primary cursor-pointer">
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-2">
                <span className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">Text size</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {([["default", "Default"], ["lg", "Large"], ["xl", "Larger"]] as const).map(([val, label]) => (
                    <button
                      key={val}
                      type="button"
                      aria-pressed={textSize === val}
                      onClick={() => setTextSize(val)}
                      className={cn(
                        "py-2 text-xs font-label font-semibold border cursor-pointer transition-colors",
                        textSize === val ? "bg-primary text-on-primary border-primary" : "bg-surface-alt text-on-surface border-outline hover:border-primary"
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  aria-pressed={highContrast}
                  onClick={() => setHighContrast((v) => !v)}
                  className={cn("w-full px-3.5 py-2.5 text-left text-xs font-label font-semibold border cursor-pointer transition-colors", highContrast ? "bg-primary text-on-primary border-primary" : "bg-surface-alt text-on-surface border-outline hover:border-primary")}
                >
                  High contrast: {highContrast ? "On" : "Off"}
                </button>
                <button
                  type="button"
                  aria-pressed={underlineLinks}
                  onClick={() => setUnderlineLinks((v) => !v)}
                  className={cn("w-full px-3.5 py-2.5 text-left text-xs font-label font-semibold border cursor-pointer transition-colors", underlineLinks ? "bg-primary text-on-primary border-primary" : "bg-surface-alt text-on-surface border-outline hover:border-primary")}
                >
                  Underline links: {underlineLinks ? "On" : "Off"}
                </button>
              </div>

              <button type="button" onClick={resetAll} className="inline-flex items-center justify-center gap-1.5 py-2 text-xs font-label font-semibold text-primary hover:underline cursor-pointer">
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <VisitPromptBubble />

        <div className="flex items-center gap-2.5">
          <Link
            href="/book"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-widest shadow-md -skew-x-12 hover:bg-secondary-hover transition-colors lsoe-press"
          >
            <span className="skew-x-12">Book</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Open accessibility options"
            className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-on-primary shadow-md hover:bg-primary-hover hover:-translate-y-0.5 transition-all cursor-pointer lsoe-press"
          >
            <Accessibility className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}

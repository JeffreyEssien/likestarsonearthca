"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MOBILE_NAV_LINKS } from "@/data/navigation";
import { cn } from "@/lib/cn";

interface MobileNavDrawerProps {
  open: boolean;
  pathname: string;
  onClose: () => void;
  onOpenSignIn: () => void;
}

export function MobileNavDrawer({
  open,
  pathname,
  onClose,
  onOpenSignIn,
}: MobileNavDrawerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <motion.nav
          aria-label="Mobile navigation"
          initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:hidden overflow-hidden border-t border-outline bg-surface"
        >
          <div className="px-4 py-4 grid grid-cols-2 gap-2.5">
            {MOBILE_NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={cn(
                  "font-label text-sm font-semibold py-1.5",
                  pathname === link.href ? "text-secondary" : "text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenSignIn();
              }}
              className="col-span-2 mt-2 py-2.5 border border-primary text-primary font-label text-xs font-semibold uppercase tracking-widest cursor-pointer"
            >
              Sign in
            </button>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
}

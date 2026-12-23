"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSiteContent } from "@/components/providers/SiteContentProvider";

export function VisitPromptBubble() {
  const [dismissed, setDismissed] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { content } = useSiteContent();
  const { brand } = content;

  return (
    <div className="flex items-center gap-2.5">
      <AnimatePresence>
        {!dismissed && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 10, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, x: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="relative hidden sm:flex items-center"
          >
            <Link
              href="/contact"
              className="bg-surface text-on-surface border border-outline shadow-lg rounded-full px-4 py-2 font-body text-xs font-medium hover:border-primary transition-colors lsoe-press"
            >
              {brand.visitPromptText}
            </Link>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label="Dismiss visit question prompt"
              className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-on-surface text-surface inline-flex items-center justify-center shadow hover:bg-primary cursor-pointer"
            >
              <X className="w-3 h-3" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Link
        href="/contact"
        aria-label="Ask Like Stars on Earth a question"
        className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-surface border-2 border-primary shadow-md hover:-translate-y-0.5 transition-all lsoe-press overflow-hidden"
      >
        <Image
          src={brand.logoMarkUrl}
          alt={brand.brandFull}
          width={32}
          height={22}
          className="object-contain"
        />
      </Link>
    </div>
  );
}

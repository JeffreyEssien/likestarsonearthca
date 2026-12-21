"use client";

import { useState } from "react";
import Link from "next/link";
import { SITE_INFO } from "@/data/navigation";

export function TopUtilityBar() {
  const [lang, setLang] = useState("en");

  return (
    <div className="bg-accent-gold text-on-accent-gold px-4 sm:px-10 py-3 sm:py-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
      <a
        href={SITE_INFO.phoneHref}
        className="font-title text-sm sm:text-base font-bold text-on-accent-gold hover:underline text-center sm:text-left"
      >
        <span className="hidden md:inline">
          Sensory Centre in Bedford, NS · Call {SITE_INFO.phone}
        </span>
        <span className="md:hidden">
          Bedford, NS · Call {SITE_INFO.phone}
        </span>
      </a>

      <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
        <label htmlFor="lsoe-lang-select" className="sr-only">
          Language
        </label>
        <select
          id="lsoe-lang-select"
          value={lang}
          onChange={(e) => setLang(e.target.value)}
          className="hidden sm:block bg-transparent text-on-accent-gold font-body text-sm font-semibold px-2 py-1 border-0 cursor-pointer"
        >
          <option value="en">English</option>
          <option value="fr">Français</option>
        </select>

        <Link
          href="/membership"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-none bg-accent-teal text-on-accent-teal font-label text-xs font-bold uppercase tracking-widest hover:bg-accent-teal-hover transition-all lsoe-grow lsoe-press"
        >
          Membership
        </Link>

        <Link
          href="/contact"
          className="inline-flex items-center justify-center px-5 py-2.5 rounded-none bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-widest hover:bg-secondary-hover transition-all lsoe-grow lsoe-press"
        >
          Contact
        </Link>
      </div>
    </div>
  );
}

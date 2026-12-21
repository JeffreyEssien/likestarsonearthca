"use client";

import { useState } from "react";
import Link from "next/link";
import {
  QUICK_DAYS,
  QUICK_PROGRAMS,
  QUICK_TIMES,
  type QuickCategory,
} from "@/data/homepage";
import { cn } from "@/lib/cn";

const CATEGORIES: QuickCategory[] = ["All", "Play", "Clubs", "Therapy"];

export function QuickBookingWidget() {
  const [cat, setCat] = useState<QuickCategory>("All");
  const [day, setDay] = useState(QUICK_DAYS[0].full);
  const [time, setTime] = useState(QUICK_TIMES[0].range);

  const active = QUICK_PROGRAMS[cat];
  const bookingUrl = `/book?program=${active.bookingSlug}`;

  return (
    <div
      id="reserve"
      className="bg-surface-alt border border-outline rounded-none p-5 sm:p-8 flex flex-col gap-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline pb-5 sm:pb-6">
        <div
          className="flex items-center gap-2 overflow-x-auto scroll-snap-row"
          role="tablist"
          aria-label="Program category filter"
        >
          {CATEGORIES.map((item) => {
            const selected = cat === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setCat(item)}
                className={cn(
                  "px-4 py-2 rounded-none font-label text-xs font-semibold uppercase tracking-wider shrink-0 transition-colors cursor-pointer lsoe-press",
                  selected
                    ? "bg-primary text-on-primary"
                    : "bg-surface text-on-surface border border-outline hover:border-primary"
                )}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-3 font-label text-xs font-semibold text-on-surface-variant tabular-nums">
          <span className="text-primary">1 Program</span>
          <span>→</span>
          <span className="text-secondary">2 Slot</span>
          <span>→</span>
          <span>3 Continue</span>
        </div>
      </div>

      {!active.available ? (
        <div className="bg-surface border border-outline p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-label text-xs font-semibold uppercase tracking-wider text-secondary">
              {active.tag}
            </span>
            <h3 className="font-title text-xl font-bold text-primary">
              No upcoming times for this program yet.
            </h3>
            <p className="font-body text-sm text-on-surface-variant">
              Guided Therapy is booked separately with your clinician. Reach out
              to our Bedford team to start intake.
            </p>
          </div>
          <Link
            href="/programs/therapeutic-support"
            className="inline-flex items-center justify-center px-6 py-3 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover shrink-0 lsoe-press"
          >
            Guided Therapy Details
          </Link>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-title text-lg font-semibold text-primary">
                Dec 2026
              </span>
              <span className="font-label text-xs font-semibold text-on-surface-variant">
                Month → Day → Time · Bedford, NS (AST)
              </span>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto scroll-snap-row pb-1">
              {QUICK_DAYS.map((d) => (
                <button
                  key={d.full}
                  type="button"
                  onClick={() => setDay(d.full)}
                  className={cn(
                    "px-4 py-3 rounded-none font-label text-xs font-semibold shrink-0 tabular-nums transition-colors cursor-pointer lsoe-press",
                    day === d.full
                      ? "bg-primary text-on-primary"
                      : "bg-surface text-on-surface border border-outline hover:border-primary"
                  )}
                >
                  {d.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <span className="font-label text-xs font-semibold text-on-surface-variant">
                Start time:
              </span>
              {QUICK_TIMES.map((t) => (
                <button
                  key={t.range}
                  type="button"
                  onClick={() => setTime(t.range)}
                  className={cn(
                    "px-4 py-2 rounded-none font-label text-xs font-semibold tabular-nums transition-colors cursor-pointer lsoe-press",
                    time === t.range
                      ? "bg-secondary text-on-secondary"
                      : "bg-surface text-on-surface border border-outline hover:border-primary"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-surface border border-outline rounded-none p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 sm:gap-8">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-label font-semibold uppercase tracking-wider text-primary tabular-nums">
                <span>
                  {active.openings} {active.openings === 1 ? "opening" : "openings"} · {day}
                </span>
                <span className="text-on-surface-variant" aria-hidden="true">•</span>
                <span>{active.tag}</span>
              </div>
              <h3 className="font-title text-xl sm:text-2xl font-bold text-primary">
                {active.title}
              </h3>
              <p className="font-body text-sm text-on-surface-variant max-w-prose">
                {active.desc}
              </p>
              <div className="flex flex-wrap items-center gap-5 pt-1 font-label text-sm font-semibold text-primary tabular-nums">
                <span>{time}</span>
                <span>{active.price}</span>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-2 shrink-0">
              <Link
                href={bookingUrl}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 rounded-none bg-primary text-on-primary font-label text-sm font-semibold uppercase tracking-wider hover:bg-primary-hover transition-colors lsoe-press"
              >
                Continue
              </Link>
              <Link
                href="/book"
                className="font-label text-xs font-semibold text-primary hover:underline text-center sm:text-right"
              >
                Full booking page →
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import type { PortalBooking } from "@/data/dashboard";
import { cn } from "@/lib/cn";

interface BookingsTabProps {
  bookings: PortalBooking[];
  onCancelBooking: (id: string) => Promise<string>;
}

export function BookingsTab({ bookings, onCancelBooking }: BookingsTabProps) {
  const [filter, setFilter] = useState<"current" | "past">("current");
  const [notice, setNotice] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const currentList = bookings.filter((b) => b.status === "current");
  const pastList = bookings.filter((b) => b.status !== "current");
  const shown = filter === "current" ? currentList : pastList;

  const handleCancel = async (id: string) => {
    setBusyId(id);
    try {
      const msg = await onCancelBooking(id);
      setNotice(msg);
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <p className="font-body text-sm text-on-surface-variant max-w-3xl leading-relaxed">
        Current visits you still have coming up, and past visits including
        completed and cancelled ones. Need to cancel? Email{" "}
        <a href="mailto:hello@likestarsonearth.ca" className="underline text-primary font-semibold">
          hello@likestarsonearth.ca
        </a>{" "}
        at least 24 hours before — card payments refund automatically through
        Clover when eligible.
      </p>

      {notice && (
        <p role="status" className="bg-surface border border-success px-4 py-3 text-sm font-body text-on-surface">
          {notice}
        </p>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-outline pb-4">
        <div role="tablist" aria-label="Booking status filter" className="flex items-center gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "current"}
            onClick={() => setFilter("current")}
            className={cn(
              "px-4 py-2 font-label text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-colors",
              filter === "current"
                ? "bg-primary text-on-primary border-primary"
                : "bg-surface text-on-surface border-outline hover:border-primary"
            )}
          >
            Current ({currentList.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "past"}
            onClick={() => setFilter("past")}
            className={cn(
              "px-4 py-2 font-label text-xs font-semibold uppercase tracking-wider border cursor-pointer transition-colors",
              filter === "past"
                ? "bg-primary text-on-primary border-primary"
                : "bg-surface text-on-surface border-outline hover:border-primary"
            )}
          >
            Past ({pastList.length})
          </button>
        </div>

        <Link
          href="/book"
          className="px-5 py-2.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press"
        >
          Book a session
        </Link>
      </div>

      {shown.length === 0 ? (
        <div className="bg-surface border border-outline p-10 text-center flex flex-col items-center gap-4">
          <p className="font-body text-sm text-on-surface-variant">
            {filter === "current"
              ? "No current bookings. Reserve a session to see it here."
              : "No past or cancelled bookings on file yet."}
          </p>
          <Link
            href="/book"
            className="px-6 py-3 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover lsoe-press"
          >
            Book a session
          </Link>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {shown.map((b) => (
            <article key={b.id} className="bg-surface border border-outline p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-title text-base font-bold text-primary">{b.title}</h3>
                <p className="font-body text-sm text-on-surface-variant">
                  {b.date} · {b.time} · {b.participant}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-label text-xs font-semibold px-3 py-1 bg-surface-alt border border-outline text-primary">
                  {b.paymentLabel}
                </span>
                {b.status === "current" && (
                  <button
                    type="button"
                    disabled={busyId === b.id}
                    onClick={() => handleCancel(b.id)}
                    className="px-3.5 py-1.5 border border-outline text-xs font-label font-semibold uppercase tracking-wider text-on-surface hover:border-error hover:text-error cursor-pointer"
                  >
                    {busyId === b.id ? "Cancelling…" : "Cancel"}
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import Link from "next/link";
import { AlertTriangle, Calendar, CreditCard, Ticket, Users } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import type { DashboardTabId, PortalBooking } from "@/data/dashboard";

interface OverviewTabProps {
  firstName: string;
  waiverSigned: boolean;
  bookings: PortalBooking[];
  familyCount: number;
  playCredits: number;
  hasMembership: boolean;
  clubCount: number;
  onNavigate: (tab: DashboardTabId) => void;
}

export function OverviewTab({
  firstName,
  waiverSigned,
  bookings,
  familyCount,
  playCredits,
  hasMembership,
  clubCount,
  onNavigate,
}: OverviewTabProps) {
  const upcoming = bookings.filter((b) => b.status === "current");

  const metrics = [
    { label: "UPCOMING SESSIONS", value: String(upcoming.length), sub: "On our schedule", icon: Calendar },
    { label: "TOTAL BOOKINGS", value: String(bookings.length), sub: "All-time", icon: Ticket },
    { label: "FAMILY MEMBERS", value: String(familyCount), sub: "Linked to your account", icon: Users },
    { label: "PLAY CREDITS", value: String(playCredits), sub: clubCount > 0 ? `${clubCount} club enrolled` : "No club enrolled", icon: CreditCard },
  ];

  return (
    <div className="flex flex-col gap-7">
      <div className="flex flex-col gap-1">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary">
          Welcome back, {firstName}!
        </h2>
        <p className="font-body text-sm sm:text-base text-on-surface-variant">
          Here&apos;s what&apos;s happening with your family at Like Stars on Earth.
        </p>
      </div>

      {/* Conditional Liability Waiver Alert */}
      {!waiverSigned && (
        <Reveal immediate className="bg-accent-gold/25 border border-accent-gold p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-warning shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-title text-sm font-bold text-on-surface">
                Liability waiver required
              </p>
              <p className="font-body text-sm text-on-surface-variant">
                Sign once on Documents before you can book sessions.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate("documents")}
            className="px-5 py-2.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-wider hover:bg-primary-hover shrink-0 cursor-pointer lsoe-press"
          >
            Go to Documents →
          </button>
        </Reveal>
      )}

      {/* Row 1: 4 Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <Reveal key={m.label} immediate delay={idx * 0.05}>
              <div className="bg-surface border border-outline p-5 flex flex-col gap-2">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span className="font-label text-[11px] font-semibold uppercase tracking-wider">
                    {m.label}
                  </span>
                  <Icon className="w-4 h-4 text-secondary" aria-hidden="true" />
                </div>
                <span className="font-display text-3xl font-extrabold text-primary tabular-nums">
                  {m.value}
                </span>
                <span className="font-body text-xs text-on-surface-variant">{m.sub}</span>
              </div>
            </Reveal>
          );
        })}
      </div>

      {/* Row 2: 3 Clickable Status Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => onNavigate("membership")}
          className="bg-surface border border-outline border-t-4 border-t-accent-gold p-5 text-left hover:border-primary transition-colors cursor-pointer lsoe-card"
        >
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
            PLAY CREDITS
          </span>
          <p className="font-display text-2xl font-bold text-primary mt-1 tabular-nums">
            {playCredits}
          </p>
          <p className="font-body text-xs text-on-surface-variant mt-1">
            Remaining on this account
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("membership")}
          className="bg-surface border border-outline border-t-4 border-t-secondary p-5 text-left hover:border-primary transition-colors cursor-pointer lsoe-card"
        >
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
            MEMBERSHIP
          </span>
          <p className="font-display text-2xl font-bold text-primary mt-1">
            {hasMembership ? "Active" : "None"}
          </p>
          <p className="font-body text-xs text-on-surface-variant mt-1">
            {hasMembership
              ? "Unlimited 90-min standard visits ($49.99 bi-weekly)"
              : "Sign up below for unlimited standard visits"}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("clubs")}
          className="bg-surface border border-outline border-t-4 border-t-accent-coral p-5 text-left hover:border-primary transition-colors cursor-pointer lsoe-card"
        >
          <span className="font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
            CLUB ENROLLMENT
          </span>
          <p className="font-display text-2xl font-bold text-primary mt-1">
            {clubCount > 0 ? `${clubCount} Enrolled` : "Not enrolled"}
          </p>
          <p className="font-body text-xs text-on-surface-variant mt-1">
            Join clubs to go on the roster and book their times
          </p>
        </button>
      </div>

      {/* Bottom Panel: Upcoming sessions */}
      <section className="bg-surface border border-outline p-6 flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-outline pb-4">
          <h3 className="font-title text-lg font-bold text-primary">
            Upcoming sessions
          </h3>
          <div className="flex items-center gap-4 text-xs font-label font-semibold">
            <button type="button" onClick={() => onNavigate("bookings")} className="text-primary hover:underline cursor-pointer">
              View all →
            </button>
            <Link href="/book" className="text-secondary hover:underline">
              Book →
            </Link>
          </div>
        </div>

        {upcoming.length === 0 ? (
          <div className="py-6 flex flex-col items-center text-center gap-4">
            <p className="font-body text-sm text-on-surface-variant">
              No upcoming sessions booked yet.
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
            {upcoming.map((b) => (
              <div key={b.id} className="bg-surface-alt border border-outline p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-title text-sm font-bold text-primary">{b.title}</p>
                  <p className="font-body text-xs text-on-surface-variant">
                    {b.date} · {b.time} · {b.participant}
                  </p>
                </div>
                <span className="font-label text-xs font-semibold text-secondary">{b.paymentLabel}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

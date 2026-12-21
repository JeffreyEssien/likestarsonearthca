import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MapPin } from "lucide-react";
import type { BookingProgramOption } from "@/data/booking";

interface BookingSummaryCardProps {
  program: BookingProgramOption;
  remainingSpots?: number;
  duration: string;
  dayFull: string;
  slot: string;
  childrenCount: number;
  totalLabel: string;
  submitting: boolean;
  error: string | null;
  confirmationNote: string | null;
  onConfirm: () => void;
}

export function BookingSummaryCard({
  program,
  remainingSpots,
  duration,
  dayFull,
  slot,
  childrenCount,
  totalLabel,
  submitting,
  error,
  confirmationNote,
  onConfirm,
}: BookingSummaryCardProps) {
  const openings = remainingSpots ?? program.openings;

  return (
    <aside className="bg-surface-alt border border-outline p-6 flex flex-col gap-5 lg:sticky lg:top-6">
      <div className="relative h-44 overflow-hidden">
        <Image
          src={program.imageSrc}
          alt={program.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="flex items-center justify-between text-xs font-label font-semibold uppercase tracking-wider text-primary">
        <span>{openings} {openings === 1 ? "opening" : "openings"} left</span>
        <span className="inline-flex items-center gap-1 text-on-surface-variant">
          <MapPin className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
          521-1550 Bedford Hwy
        </span>
      </div>

      <div className="flex flex-col gap-1 border-b border-outline pb-4">
        <h3 className="font-display text-2xl font-bold text-primary">
          {program.sessionTitle}
        </h3>
        <p className="font-body text-sm text-on-surface-variant">
          {program.name} · {duration}
        </p>
      </div>

      <dl className="flex flex-col gap-2.5 text-sm font-body border-b border-outline pb-4">
        <div className="flex justify-between gap-2">
          <dt className="text-on-surface-variant">Date</dt>
          <dd className="font-semibold text-on-surface tabular-nums">{dayFull}</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-on-surface-variant">Start time</dt>
          <dd className="font-semibold text-on-surface tabular-nums">{slot} (AST)</dd>
        </div>
        <div className="flex justify-between gap-2">
          <dt className="text-on-surface-variant">Participants</dt>
          <dd className="font-semibold text-on-surface">{childrenCount}</dd>
        </div>
        <div className="flex justify-between gap-2 pt-2 border-t border-outline">
          <dt className="font-semibold text-primary">Estimated total</dt>
          <dd className="font-title text-base font-bold text-primary tabular-nums">
            {totalLabel}
          </dd>
        </div>
      </dl>

      {error && (
        <p role="alert" className="text-xs font-body font-semibold text-error">
          {error}
        </p>
      )}

      {confirmationNote ? (
        <div
          role="status"
          className="bg-surface border border-success p-4 flex flex-col gap-2 text-success"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-body text-sm text-on-surface">{confirmationNote}</p>
          </div>
          <Link href="/dashboard?tab=bookings" className="font-label text-xs font-semibold text-primary underline">
            View in My Bookings →
          </Link>
        </div>
      ) : (
        <button
          type="button"
          disabled={submitting}
          onClick={onConfirm}
          className="w-full inline-flex items-center justify-center px-6 py-4 rounded-none bg-primary text-on-primary font-label text-sm font-semibold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-50 transition-colors cursor-pointer lsoe-press"
        >
          {submitting ? "Confirming…" : "Confirm Reservation"}
        </button>
      )}
    </aside>
  );
}

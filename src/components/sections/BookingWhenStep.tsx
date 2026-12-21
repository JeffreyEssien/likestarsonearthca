import { BOOKING_DAYS, BOOKING_SLOTS, PLAY_DURATIONS, type BookingProgramId } from "@/data/booking";
import { cn } from "@/lib/cn";

interface BookingWhenStepProps {
  programId: BookingProgramId;
  durationIdx: number;
  dayIndex: number;
  slot: string;
  onSelectDuration: (idx: number) => void;
  onSelectDay: (idx: number) => void;
  onSelectSlot: (slot: string) => void;
}

export function BookingWhenStep({
  programId,
  durationIdx,
  dayIndex,
  slot,
  onSelectDuration,
  onSelectDay,
  onSelectSlot,
}: BookingWhenStepProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary lowercase">
          2. when
        </h2>
        <span className="font-label text-xs font-semibold text-on-surface-variant">
          Tap a month, day, and time · Bedford, NS (AST)
        </span>
      </div>

      {programId === "sensory-play" && (
        <div className="flex flex-wrap items-center gap-3">
          {PLAY_DURATIONS.map((d, idx) => (
            <button
              key={d.label}
              type="button"
              onClick={() => onSelectDuration(idx)}
              className={cn(
                "px-4 py-2 font-label text-xs font-semibold border transition-colors cursor-pointer lsoe-press",
                durationIdx === idx
                  ? "bg-secondary text-on-secondary border-secondary"
                  : "bg-surface text-on-surface border-outline hover:border-primary"
              )}
            >
              {d.label} · ${d.price}
            </button>
          ))}
        </div>
      )}

      <div className="flex items-center gap-3 overflow-x-auto scroll-snap-row pb-1">
        {BOOKING_DAYS.map((d, idx) => (
          <button
            key={d.full}
            type="button"
            onClick={() => onSelectDay(idx)}
            className={cn(
              "px-5 py-3 font-label text-sm font-semibold shrink-0 border tabular-nums transition-colors cursor-pointer lsoe-press",
              dayIndex === idx
                ? "bg-primary text-on-primary border-primary"
                : "bg-surface text-on-surface border-outline hover:border-primary"
            )}
          >
            {d.short}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        {BOOKING_SLOTS.map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => onSelectSlot(s)}
            className={cn(
              "px-5 py-2.5 font-label text-sm font-semibold border tabular-nums transition-colors cursor-pointer lsoe-press",
              slot === s
                ? "bg-secondary text-on-secondary border-secondary"
                : "bg-surface text-on-surface border-outline hover:border-primary"
            )}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

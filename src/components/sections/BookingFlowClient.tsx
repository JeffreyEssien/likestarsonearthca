"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  BOOKING_DAYS,
  BOOKING_PROGRAMS,
  BOOKING_SLOTS,
  PLAY_DURATIONS,
  type BookingProgramId,
} from "@/data/booking";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";
import type { PublicUser } from "@/server/db/types";
import { BookingDetailsFields } from "./BookingDetailsFields";
import { BookingSummaryCard } from "./BookingSummaryCard";
import { BookingWhenStep } from "./BookingWhenStep";

const LEGACY_MAP: Record<string, BookingProgramId> = {
  play: "sensory-play",
  clubs: "enrichment-club",
  therapy: "therapeutic-support",
};

interface SlotDto {
  id: string;
  programId: string;
  dateLabel: string;
  timeLabel: string;
  remaining: number;
}

export function BookingFlowClient() {
  const searchParams = useSearchParams();
  const mapped = LEGACY_MAP[searchParams.get("program") || ""] || searchParams.get("program") || "sensory-play";
  const initialId: BookingProgramId = ["sensory-play", "enrichment-club", "therapeutic-support"].includes(mapped)
    ? (mapped as BookingProgramId)
    : "sensory-play";

  const [programId, setProgramId] = useState<BookingProgramId>(initialId);
  const [durationIdx, setDurationIdx] = useState(1);
  const [dayIndex, setDayIndex] = useState(0);
  const [slot, setSlot] = useState(BOOKING_SLOTS[0]);
  const [participants, setParticipants] = useState(1);
  const [parentName, setParentName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [slots, setSlots] = useState<SlotDto[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmationNote, setConfirmationNote] = useState<string | null>(null);

  useEffect(() => {
    void apiFetch<{ slots: SlotDto[] }>("/api/slots").then((r) => setSlots(r.slots)).catch(() => {});
    void apiFetch<{ user: PublicUser | null }>("/api/auth/me").then((r) => {
      if (!r.user) return;
      setParentName((p) => p || r.user!.fullName);
      setEmail((e) => e || r.user!.email);
      setPhone((ph) => ph || r.user!.phone || "");
    }).catch(() => {});
  }, []);

  const selectedProgram = BOOKING_PROGRAMS.find((p) => p.id === programId) || BOOKING_PROGRAMS[0];
  const durationObj = PLAY_DURATIONS[durationIdx];
  const activeDayFull = BOOKING_DAYS[dayIndex].full;
  const matchedSlot = slots.find(
    (s) => s.programId === programId && s.dateLabel === activeDayFull && s.timeLabel === slot
  );

  const unitPrice = programId === "enrichment-club" ? 25 : durationObj.price;
  const subtotal = unitPrice * participants;
  const discount = participants >= 2 && programId === "sensory-play" ? subtotal * 0.1 : 0;
  const totalLabel = programId === "therapeutic-support" ? "Priced with clinician" : `$${(subtotal - discount).toFixed(2)} + HST`;

  const handleConfirm = async () => {
    setError(null);
    setSubmitting(true);
    try {
      const res = await apiFetch<{ booking: { paymentLabel: string }; receipt: { id: string } }>("/api/bookings", {
        method: "POST",
        body: JSON.stringify({
          programId,
          title: selectedProgram.sessionTitle,
          durationLabel: programId === "sensory-play" ? durationObj.label : "Weekly session",
          dateLabel: activeDayFull,
          timeLabel: slot,
          participants,
          contactName: parentName || "Guest Family",
          contactEmail: email || "guest@likestarsonearth.ca",
          contactPhone: phone,
          sensoryNotes: notes,
        }),
      });
      setConfirmationNote(`Confirmed for ${activeDayFull} at ${slot} (${res.booking.paymentLabel} · Receipt ${res.receipt.id}).`);
      const refreshed = await apiFetch<{ slots: SlotDto[] }>("/api/slots");
      setSlots(refreshed.slots);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not complete booking.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col gap-10">
      <div className="bg-surface-alt border border-outline p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <p className="font-body text-sm sm:text-base text-on-surface">
          <strong className="text-primary">Need a hand booking?</strong> Tell us the day, time and how many are coming. We will book it for you.
        </p>
        <Link href="/contact" className="inline-flex items-center justify-center px-6 py-2.5 bg-secondary text-on-secondary font-label text-xs font-semibold uppercase tracking-widest hover:bg-secondary-hover shrink-0 lsoe-press">
          Book for me
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-primary lowercase">1. category</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {BOOKING_PROGRAMS.map((item) => {
                const active = item.id === programId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => { setProgramId(item.id); setConfirmationNote(null); setError(null); }}
                    className={cn(
                      "p-5 text-left border transition-colors cursor-pointer flex flex-col gap-1.5 lsoe-press",
                      active ? "bg-primary text-on-primary border-primary" : "bg-surface-alt text-on-surface border-outline hover:border-primary"
                    )}
                  >
                    <span className="font-title text-base font-bold">{item.name}</span>
                    <span className={cn("font-body text-xs sm:text-sm", active ? "text-on-primary/90" : "text-on-surface-variant")}>{item.subtitle}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {programId === "therapeutic-support" ? (
            <div className="bg-surface-alt border border-outline p-6 flex flex-col gap-4 items-start">
              <h2 className="font-display text-2xl font-bold text-primary lowercase">guided therapy intake</h2>
              <p className="font-body text-sm sm:text-base text-on-surface-variant">
                No upcoming times for this program yet. Guided Therapy is scheduled directly with our clinicians or through a membership when bringing your own therapist.
              </p>
              <Link href="/contact" className="px-6 py-3 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover">
                Request Therapy Intake
              </Link>
            </div>
          ) : (
            <>
              <BookingWhenStep
                programId={programId}
                durationIdx={durationIdx}
                dayIndex={dayIndex}
                slot={slot}
                onSelectDuration={(idx) => { setDurationIdx(idx); setConfirmationNote(null); }}
                onSelectDay={(idx) => { setDayIndex(idx); setConfirmationNote(null); }}
                onSelectSlot={(s) => { setSlot(s); setConfirmationNote(null); }}
              />
              <BookingDetailsFields
                parentName={parentName}
                email={email}
                phone={phone}
                participants={participants}
                notes={notes}
                onParentNameChange={setParentName}
                onEmailChange={setEmail}
                onPhoneChange={setPhone}
                onParticipantsChange={setParticipants}
                onNotesChange={setNotes}
              />
            </>
          )}
        </div>

        <div className="lg:col-span-4">
          <BookingSummaryCard
            program={selectedProgram}
            remainingSpots={matchedSlot?.remaining}
            duration={programId === "sensory-play" ? durationObj.label : "Weekly session"}
            dayFull={activeDayFull}
            slot={slot}
            childrenCount={participants}
            totalLabel={totalLabel}
            submitting={submitting}
            error={error}
            confirmationNote={confirmationNote}
            onConfirm={() => void handleConfirm()}
          />
        </div>
      </div>
    </div>
  );
}

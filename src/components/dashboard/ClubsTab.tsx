"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, X } from "lucide-react";
import {
  DASHBOARD_CLUB_OPTIONS,
  type ClubEnrollment,
  type FamilyMember,
} from "@/data/dashboard";

interface ClubsTabProps {
  userName: string;
  familyMembers: FamilyMember[];
  enrollments: ClubEnrollment[];
  onJoinClub: (clubName: string, participantName: string) => void;
  onLeaveClub: (id: string) => void;
}

export function ClubsTab({
  userName,
  familyMembers,
  enrollments,
  onJoinClub,
  onLeaveClub,
}: ClubsTabProps) {
  const [selectedClub, setSelectedClub] = useState("");
  const [participant, setParticipant] = useState(userName);

  const participantOptions = [
    userName,
    ...familyMembers.map((m) => `${m.firstName} ${m.lastName}`),
  ];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedClub) return;
    onJoinClub(selectedClub, participant || userName);
    setSelectedClub("");
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <p className="font-body text-sm text-on-surface-variant leading-relaxed">
        Join as many Enrichment clubs as you like. Enrollment puts you on that
        club&apos;s roster so you can book its listed times. Sessions are still
        paid per visit — this is not a membership pass. Tell us which STAR each
        club is for so staff know who to expect.
      </p>

      <form onSubmit={handleSubmit} className="bg-surface border border-outline p-6 flex flex-col gap-5">
        <div>
          <h3 className="font-title text-lg font-bold text-primary">Join a club</h3>
          <p className="font-body text-xs text-on-surface-variant mt-1">
            Enrolls you on the roster. You still book and pay each listed time.
            Interest is noted for staff follow-up — no extra Google Form.
          </p>
        </div>

        <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Club
          <select
            value={selectedClub}
            onChange={(e) => setSelectedClub(e.target.value)}
            className="border border-outline bg-surface px-4 py-2.5 font-body text-sm font-normal text-on-surface"
          >
            <option value="">Select a club</option>
            {DASHBOARD_CLUB_OPTIONS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Who is this club for?
          <select
            value={participant}
            onChange={(e) => setParticipant(e.target.value)}
            className="border border-outline bg-surface px-4 py-2.5 font-body text-sm font-normal text-on-surface"
          >
            <option value="">Select participant (optional)</option>
            {participantOptions.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <span className="font-body text-xs normal-case font-normal text-on-surface-variant">
            Helps staff know which STAR to expect. Add family members under
            Family &amp; Participants if needed.
          </span>
        </label>

        <button
          type="submit"
          disabled={!selectedClub}
          className="w-fit px-6 py-3 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed lsoe-press"
        >
          Join this club
        </button>
      </form>

      {enrollments.length > 0 && (
        <section className="flex flex-col gap-3">
          <h3 className="font-title text-base font-bold text-primary">
            Active club rosters ({enrollments.length})
          </h3>
          {enrollments.map((enr) => (
            <div key={enr.id} className="bg-surface border border-outline border-l-4 border-l-accent-coral p-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-title text-sm font-bold text-primary">{enr.clubName}</p>
                  <p className="font-body text-xs text-on-surface-variant">
                    STAR: {enr.participantName} · Joined {enr.joinedDate}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/book?program=enrichment-club" className="px-4 py-2 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-wider">
                  Book times
                </Link>
                <button type="button" onClick={() => onLeaveClub(enr.id)} aria-label={`Leave ${enr.clubName}`} className="p-1.5 text-on-surface-variant hover:text-error cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

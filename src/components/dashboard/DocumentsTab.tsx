"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { MEDIA_CONSENT_TEXT, WAIVER_SECTIONS } from "@/data/dashboard";

interface DocumentsTabProps {
  waiverStatus: "pending" | "accepted" | "declined";
  mediaStatus: "pending" | "accepted" | "declined";
  onWaiverChange: (status: "accepted" | "declined") => void;
  onMediaChange: (status: "accepted" | "declined") => void;
}

function StatusPill({ status }: { status: "pending" | "accepted" | "declined" }) {
  if (status === "accepted") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-success/10 text-success font-label text-xs font-semibold uppercase tracking-wider">
        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
        Accepted
      </span>
    );
  }
  if (status === "declined") {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-error/10 text-error font-label text-xs font-semibold uppercase tracking-wider">
        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
        Declined
      </span>
    );
  }
  return (
    <span className="px-3 py-1 bg-accent-gold/25 text-on-accent-gold font-label text-xs font-semibold uppercase tracking-wider">
      Signature pending
    </span>
  );
}

export function DocumentsTab({
  waiverStatus,
  mediaStatus,
  onWaiverChange,
  onMediaChange,
}: DocumentsTabProps) {
  return (
    <div className="flex flex-col gap-7 max-w-4xl">
      {/* Document 1: Liability Waiver */}
      <article className="bg-surface border border-outline p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="font-title text-lg font-bold text-primary max-w-2xl">
            Release of Liability, Waiver of Claims, Assumption of Risk, and
            Indemnity Agreement For Participation in Activities and Use of Space.
          </h3>
          <StatusPill status={waiverStatus} />
        </div>

        <div className="max-h-64 overflow-y-auto border border-outline bg-surface-alt p-5 flex flex-col gap-4 text-sm font-body text-on-surface-variant leading-relaxed">
          <p className="font-semibold text-primary">
            Like Stars on Earth (Sensory Centre) Inc. (&ldquo;LSOE&rdquo;) — Bedford, Nova Scotia
          </p>
          {WAIVER_SECTIONS.map((sec) => (
            <div key={sec.heading}>
              <h4 className="font-label text-xs font-bold uppercase tracking-wider text-primary mb-1">
                {sec.heading}
              </h4>
              <p>{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onWaiverChange("accepted")}
            className="px-6 py-2.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover cursor-pointer lsoe-press"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => onWaiverChange("declined")}
            className="px-6 py-2.5 border border-outline text-on-surface font-label text-xs font-semibold uppercase tracking-widest hover:border-error hover:text-error cursor-pointer"
          >
            Decline
          </button>
        </div>
      </article>

      {/* Document 2: Media Release */}
      <article className="bg-surface border border-outline p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <h3 className="font-title text-lg font-bold text-primary">
            Media Release and Consent Form (Optional)
          </h3>
          <StatusPill status={mediaStatus} />
        </div>

        <div className="max-h-44 overflow-y-auto border border-outline bg-surface-alt p-5 text-sm font-body text-on-surface-variant leading-relaxed">
          <p>{MEDIA_CONSENT_TEXT}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onMediaChange("accepted")}
            className="px-6 py-2.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover cursor-pointer lsoe-press"
          >
            Accept
          </button>
          <button
            type="button"
            onClick={() => onMediaChange("declined")}
            className="px-6 py-2.5 border border-outline text-on-surface font-label text-xs font-semibold uppercase tracking-widest hover:border-primary cursor-pointer"
          >
            Decline
          </button>
        </div>
      </article>
    </div>
  );
}

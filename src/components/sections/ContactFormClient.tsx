"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { CONTACT_TOPICS } from "@/data/about";
import { apiFetch } from "@/lib/api";

export function ContactFormClient() {
  const [topic, setTopic] = useState(CONTACT_TOPICS[0]);
  const [name, setName] = useState("");
  const [participantName, setParticipantName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await apiFetch("/api/contact", {
        method: "POST",
        body: JSON.stringify({ topic, name, participantName, email, phone, message }),
      });
      setSubmitted(true);
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send message.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass =
    "border border-transparent bg-secondary/10 focus:bg-surface focus:border-primary px-4 py-3.5 font-body text-sm font-normal text-on-surface transition-colors";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5 font-label text-xs font-bold uppercase tracking-wider text-primary">
        Topic *
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className={fieldClass}>
          {CONTACT_TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 font-label text-xs font-bold uppercase tracking-wider text-primary">
          Your name *
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex MacDonald" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-1.5 font-label text-xs font-bold uppercase tracking-wider text-primary">
          Participant&apos;s name (optional)
          <input type="text" value={participantName} onChange={(e) => setParticipantName(e.target.value)} placeholder="STAR's name" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-1.5 font-label text-xs font-bold uppercase tracking-wider text-primary">
          Email *
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="alex@example.ca" className={fieldClass} />
        </label>
        <label className="flex flex-col gap-1.5 font-label text-xs font-bold uppercase tracking-wider text-primary">
          Phone
          <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(902) 412-9400" className={fieldClass} />
        </label>
      </div>

      <label className="flex flex-col gap-1.5 font-label text-xs font-bold uppercase tracking-wider text-primary">
        Message *
        <textarea rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us how we can help your family or STAR..." className={fieldClass} />
      </label>

      {error && <p role="alert" className="text-xs font-body font-semibold text-error">{error}</p>}

      <div className="flex flex-col gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-fit inline-flex items-center justify-center px-10 py-4 rounded-none bg-secondary text-on-secondary font-label text-xs font-bold uppercase tracking-[0.18em] hover:bg-secondary-hover disabled:opacity-50 transition-colors cursor-pointer lsoe-press"
        >
          {submitting ? "Sending…" : "Send Now"}
        </button>

        {submitted && (
          <div role="status" className="bg-surface-alt border border-success px-4 py-3 flex items-center gap-3 text-success">
            <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span className="font-body text-sm text-on-surface">
              Message saved and logged to hello@likestarsonearth.ca. Our Bedford
              team will reply within 1–2 business days.
            </span>
          </div>
        )}
      </div>
    </form>
  );
}

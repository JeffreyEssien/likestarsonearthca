"use client";

import { useState, type FormEvent } from "react";
import { Trash2, UserPlus, X } from "lucide-react";
import { RELATIONSHIPS, type FamilyMember } from "@/data/dashboard";

interface FamilyTabProps {
  members: FamilyMember[];
  onAdd: (member: Omit<FamilyMember, "id">) => void;
  onRemove: (id: string) => void;
}

export function FamilyTab({ members, onAdd, onRemove }: FamilyTabProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [relationship, setRelationship] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [preferredName, setPreferredName] = useState("");
  const [pronouns, setPronouns] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const canSubmit = Boolean(relationship && firstName.trim() && lastName.trim());

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;
    onAdd({
      relationship,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      preferredName: preferredName.trim() || undefined,
      pronouns: pronouns.trim() || undefined,
      dob: dob.trim() || undefined,
      email: email.trim() || undefined,
      phone: phone.trim() || undefined,
    });
    setRelationship("");
    setFirstName("");
    setLastName("");
    setPreferredName("");
    setPronouns("");
    setDob("");
    setEmail("");
    setPhone("");
    setFormOpen(false);
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="font-body text-sm text-on-surface-variant max-w-xl">
          Add children and caregivers you book for. Remove someone anytime —
          their past bookings stay on file.
        </p>
        {!formOpen && (
          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-wider hover:bg-primary-hover cursor-pointer lsoe-press"
          >
            <UserPlus className="w-4 h-4" aria-hidden="true" />
            <span>Add a Family Member or Participant</span>
          </button>
        )}
      </div>

      {formOpen && (
        <form onSubmit={handleSubmit} className="bg-surface border border-outline p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-outline pb-3">
            <h3 className="font-title text-base font-bold text-primary">
              New Family Member / Participant
            </h3>
            <button type="button" onClick={() => setFormOpen(false)} aria-label="Close form" className="p-1 text-on-surface-variant hover:text-primary cursor-pointer">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="sm:col-span-2 flex flex-col gap-1 font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
              Relationship to you *
              <select required value={relationship} onChange={(e) => setRelationship(e.target.value)} className="border border-outline bg-surface px-3.5 py-2.5 font-body text-sm font-normal text-on-surface">
                <option value="">Select relationship</option>
                {RELATIONSHIPS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </label>
            <label className="flex flex-col gap-1 font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
              First Name *
              <input required value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="First name" className="border border-outline px-3.5 py-2.5 font-body text-sm font-normal text-on-surface" />
            </label>
            <label className="flex flex-col gap-1 font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
              Last Name *
              <input required value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="Last name" className="border border-outline px-3.5 py-2.5 font-body text-sm font-normal text-on-surface" />
            </label>
            <label className="flex flex-col gap-1 font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
              Preferred Name (optional)
              <input value={preferredName} onChange={(e) => setPreferredName(e.target.value)} className="border border-outline px-3.5 py-2.5 font-body text-sm font-normal text-on-surface" />
            </label>
            <label className="flex flex-col gap-1 font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
              Pronouns (optional)
              <input value={pronouns} onChange={(e) => setPronouns(e.target.value)} placeholder="e.g. she/her, he/him, they/them" className="border border-outline px-3.5 py-2.5 font-body text-sm font-normal text-on-surface" />
            </label>
            <label className="flex flex-col gap-1 font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
              Date of Birth (optional)
              <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} className="border border-outline px-3.5 py-2.5 font-body text-sm font-normal text-on-surface" />
            </label>
            <label className="flex flex-col gap-1 font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
              Email (optional)
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="border border-outline px-3.5 py-2.5 font-body text-sm font-normal text-on-surface" />
            </label>
            <label className="sm:col-span-2 flex flex-col gap-1 font-label text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
              Phone Number (optional)
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="border border-outline px-3.5 py-2.5 font-body text-sm font-normal text-on-surface" />
            </label>
          </div>

          <button
            type="submit"
            disabled={!canSubmit}
            className="w-fit px-6 py-3 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed lsoe-press"
          >
            Add Family Member or Participant
          </button>
        </form>
      )}

      {members.length === 0 ? (
        <div className="bg-surface border border-outline p-10 text-center flex flex-col items-center gap-4">
          <p className="font-body text-sm text-on-surface-variant">
            No family members or participants added yet.
          </p>
          {!formOpen && (
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className="px-6 py-3 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover cursor-pointer lsoe-press"
            >
              Add a Family Member or Participant
            </button>
          )}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {members.map((m) => (
            <div key={m.id} className="bg-surface border border-outline p-5 flex items-center justify-between gap-4">
              <div>
                <p className="font-title text-base font-bold text-primary">
                  {m.preferredName ? `${m.preferredName} (${m.firstName} ${m.lastName})` : `${m.firstName} ${m.lastName}`}
                </p>
                <p className="font-body text-xs text-on-surface-variant">
                  {m.relationship}{m.pronouns ? ` · ${m.pronouns}` : ""}{m.dob ? ` · DOB: ${m.dob}` : ""}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRemove(m.id)}
                aria-label={`Remove ${m.firstName}`}
                className="p-2 text-on-surface-variant hover:text-error cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

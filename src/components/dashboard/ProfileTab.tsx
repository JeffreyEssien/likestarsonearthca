"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { CANADIAN_PROVINCES, COUNTRIES } from "@/data/dashboard";
import { apiFetch } from "@/lib/api";
import type { PublicUser } from "@/server/db/types";

interface ProfileTabProps {
  user: PublicUser;
  onUpdated: (user: PublicUser) => void;
}

export function ProfileTab({ user, onUpdated }: ProfileTabProps) {
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone || "");
  const [country, setCountry] = useState(user.country || "Canada");
  const [streetAddress, setStreetAddress] = useState(user.streetAddress || "");
  const [city, setCity] = useState(user.city || "Bedford");
  const [province, setProvince] = useState(user.province || "Nova Scotia");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSaved(false);
    try {
      const res = await apiFetch<{ user: PublicUser }>("/api/profile", {
        method: "PATCH",
        body: JSON.stringify({ email, phone, country, streetAddress, city, province }),
      });
      onUpdated(res.user);
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-surface border border-outline p-6 sm:p-8 max-w-2xl flex flex-col gap-5"
    >
      <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
        Full Name
        <input
          type="text"
          disabled
          value={user.fullName}
          className="border border-outline bg-surface-alt px-4 py-2.5 font-body text-sm font-normal text-on-surface-variant cursor-not-allowed"
        />
        <span className="font-body text-xs normal-case font-normal text-on-surface-variant">
          Name cannot be changed after registration.
        </span>
      </label>

      <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
        Email Address
        <input
          type="email"
          required
          value={email}
          onChange={(e) => { setEmail(e.target.value); setSaved(false); }}
          className="border border-outline bg-surface px-4 py-2.5 font-body text-sm font-normal text-on-surface"
        />
        <span className="font-body text-xs normal-case font-normal text-on-surface-variant">
          Used for booking confirmations and receipts.
        </span>
      </label>

      <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
        Phone Number
        <input
          type="tel"
          value={phone}
          onChange={(e) => { setPhone(e.target.value); setSaved(false); }}
          placeholder="+1 (902) 000-0000"
          className="border border-outline bg-surface px-4 py-2.5 font-body text-sm font-normal text-on-surface"
        />
        <span className="font-body text-xs normal-case font-normal text-on-surface-variant">
          Optional. Used if we need to reach you about a visit.
        </span>
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Country
          <select
            value={country}
            onChange={(e) => { setCountry(e.target.value); setSaved(false); }}
            className="border border-outline bg-surface px-4 py-2.5 font-body text-sm font-normal text-on-surface"
          >
            <option value="">Select your country</option>
            {COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Province
          <select
            value={province}
            onChange={(e) => { setProvince(e.target.value); setSaved(false); }}
            className="border border-outline bg-surface px-4 py-2.5 font-body text-sm font-normal text-on-surface"
          >
            <option value="">Select province</option>
            {CANADIAN_PROVINCES.map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
        </label>

        <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          Street Address
          <input
            type="text"
            value={streetAddress}
            onChange={(e) => { setStreetAddress(e.target.value); setSaved(false); }}
            placeholder="521-1550 Bedford Highway"
            className="border border-outline bg-surface px-4 py-2.5 font-body text-sm font-normal text-on-surface"
          />
        </label>

        <label className="flex flex-col gap-1.5 font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
          City
          <input
            type="text"
            value={city}
            onChange={(e) => { setCity(e.target.value); setSaved(false); }}
            className="border border-outline bg-surface px-4 py-2.5 font-body text-sm font-normal text-on-surface"
          />
        </label>
      </div>

      {error && <p role="alert" className="text-xs font-body text-error font-semibold">{error}</p>}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={saving}
          className="px-7 py-3.5 bg-primary text-on-primary font-label text-xs font-semibold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-50 cursor-pointer lsoe-press"
        >
          {saving ? "Saving…" : "Update Profile"}
        </button>

        {saved && (
          <span role="status" className="inline-flex items-center gap-2 font-body text-sm text-success">
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            Profile saved.
          </span>
        )}
      </div>
    </form>
  );
}

"use client";

import type { ChangeEvent } from "react";
import { ImagePlus, Link2, Plus, Trash2 } from "lucide-react";
import type { CampaignCtaLink } from "@/lib/adminTypes";
import { cn } from "@/lib/cn";

const STUDIO_PHOTOS = [
  { label: "Sensory Floor", url: "/images/image_1.png" },
  { label: "Calm Lounge", url: "/images/image_2.png" },
  { label: "Club Activity", url: "/images/image_3.png" },
  { label: "Tactile Studio", url: "/images/image_4.png" },
  { label: "Facilitator", url: "/images/image_5.png" },
];

export const QUICK_LINKS: CampaignCtaLink[] = [
  { label: "Book a Visit", url: "/book", tone: "primary" },
  { label: "Explore Clubs", url: "/programs/enrichment-club", tone: "secondary" },
  { label: "Buy 10-Visit Bundle", url: "/checkout?item=bundle", tone: "gold" },
  { label: "Join Membership", url: "/membership", tone: "coral" },
];

interface Props {
  heroImageUrl: string;
  heroImageLink: string;
  uploadNote: string | null;
  links: CampaignCtaLink[];
  onHeroUrlChange: (v: string) => void;
  onHeroLinkChange: (v: string) => void;
  onUploadFile: (e: ChangeEvent<HTMLInputElement>) => void;
  onLinksChange: (next: CampaignCtaLink[]) => void;
}

export function CampaignMediaLinksControls({
  heroImageUrl,
  heroImageLink,
  uploadNote,
  links,
  onHeroUrlChange,
  onHeroLinkChange,
  onUploadFile,
  onLinksChange,
}: Props) {
  const updateLink = (idx: number, patch: Partial<CampaignCtaLink>) => {
    onLinksChange(links.map((l, i) => (i === idx ? { ...l, ...patch } : l)));
  };

  return (
    <>
      <div className="border-t border-outline pt-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-label text-xs font-bold uppercase text-primary">
            <ImagePlus className="w-4 h-4 text-secondary" /> Header Picture
          </span>
          <label className="px-3 py-1.5 bg-surface-alt border border-outline hover:border-primary text-xs font-label font-bold text-primary cursor-pointer">
            Upload Picture
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={onUploadFile} className="sr-only" />
          </label>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {STUDIO_PHOTOS.map((p) => (
            <button key={p.url} type="button" onClick={() => onHeroUrlChange(p.url)} className={cn("px-2.5 py-1 text-[11px] font-label font-semibold border cursor-pointer", heroImageUrl === p.url ? "bg-secondary text-on-secondary border-secondary" : "border-outline text-on-surface-variant")}>
              {p.label}
            </button>
          ))}
          <button type="button" onClick={() => onHeroUrlChange("")} className="px-2.5 py-1 text-[11px] font-label border border-outline text-on-surface-variant cursor-pointer">
            No Image
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input value={heroImageUrl} onChange={(e) => onHeroUrlChange(e.target.value)} placeholder="Image URL (https://… or /images/…)" className="border border-outline px-3 py-2 text-xs font-mono" />
          <input value={heroImageLink} onChange={(e) => onHeroLinkChange(e.target.value)} placeholder="Picture click link (optional, e.g. /book)" className="border border-outline px-3 py-2 text-xs font-mono" />
        </div>
        {uploadNote && <p className="text-[11px] text-on-surface-variant">{uploadNote}</p>}
      </div>

      <div className="border-t border-outline pt-4 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-label text-xs font-bold uppercase text-primary">
            <Link2 className="w-4 h-4 text-secondary" /> Call-to-Action Buttons ({links.length}/4)
          </span>
          {links.length < 4 && (
            <button type="button" onClick={() => onLinksChange([...links, { label: "Learn More", url: "/pricing", tone: "gold" }])} className="inline-flex items-center gap-1 text-xs font-label font-bold text-secondary cursor-pointer">
              <Plus className="w-3.5 h-3.5" /> Add Button
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK_LINKS.map((q) => (
            <button key={q.label} type="button" onClick={() => links.length < 4 && onLinksChange([...links, q])} className="px-2 py-0.5 bg-surface-alt border border-outline text-[11px] font-label text-primary cursor-pointer">
              + {q.label}
            </button>
          ))}
        </div>
        {links.map((l, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <input value={l.label} onChange={(e) => updateLink(idx, { label: e.target.value })} placeholder="Button text" className="sm:col-span-4 border border-outline px-2.5 py-1.5 text-xs" />
            <input value={l.url} onChange={(e) => updateLink(idx, { url: e.target.value })} placeholder="/book or https://…" className="sm:col-span-5 border border-outline px-2.5 py-1.5 text-xs font-mono" />
            <select value={l.tone} onChange={(e) => updateLink(idx, { tone: e.target.value as CampaignCtaLink["tone"] })} className="sm:col-span-2 border border-outline px-2 py-1.5 text-xs">
              <option value="primary">Teal</option>
              <option value="gold">Gold</option>
              <option value="coral">Coral</option>
              <option value="secondary">Plum</option>
            </select>
            <button type="button" onClick={() => onLinksChange(links.filter((_, i) => i !== idx))} aria-label="Remove button" className="sm:col-span-1 p-1.5 text-error cursor-pointer">
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}

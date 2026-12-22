"use client";

import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import type { CampaignCtaLink } from "@/lib/adminTypes";
import { cn } from "@/lib/cn";

interface CampaignPreviewPaneProps {
  subject: string;
  previewText: string;
  headline: string;
  body: string;
  heroImageUrl: string;
  heroImageAlt: string;
  heroImageLink: string;
  links: CampaignCtaLink[];
  fromAddress: string;
}

const TONE_CLASSES: Record<CampaignCtaLink["tone"], string> = {
  primary: "bg-primary text-on-primary",
  gold: "bg-accent-gold text-on-accent-gold",
  coral: "bg-accent-coral text-on-accent-coral",
  secondary: "bg-secondary text-on-secondary",
};

export function CampaignPreviewPane({
  subject,
  previewText,
  headline,
  body,
  heroImageUrl,
  heroImageAlt,
  heroImageLink,
  links,
  fromAddress,
}: CampaignPreviewPaneProps) {
  const [viewport, setViewport] = useState<"desktop" | "mobile">("desktop");
  const paragraphs = body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <div className="bg-surface border border-outline p-5 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline pb-3">
        <div>
          <h3 className="font-title text-sm font-bold text-primary">Live Email Preview</h3>
          <p className="font-mono text-[11px] text-on-surface-variant truncate">
            From: {fromAddress}
          </p>
        </div>
        <div className="inline-flex border border-outline bg-surface-alt p-0.5">
          <button
            type="button"
            onClick={() => setViewport("desktop")}
            className={cn("px-2.5 py-1 inline-flex items-center gap-1 text-[11px] font-label font-bold cursor-pointer", viewport === "desktop" ? "bg-primary text-on-primary" : "text-on-surface-variant")}
          >
            <Monitor className="w-3.5 h-3.5" /> Desktop
          </button>
          <button
            type="button"
            onClick={() => setViewport("mobile")}
            className={cn("px-2.5 py-1 inline-flex items-center gap-1 text-[11px] font-label font-bold cursor-pointer", viewport === "mobile" ? "bg-primary text-on-primary" : "text-on-surface-variant")}
          >
            <Smartphone className="w-3.5 h-3.5" /> Mobile
          </button>
        </div>
      </div>

      {/* Inbox header simulation */}
      <div className="bg-surface-alt border border-outline px-3.5 py-2.5 text-xs">
        <p className="font-bold text-primary truncate">{subject || "Untitled Campaign Subject"}</p>
        <p className="text-on-surface-variant truncate">{previewText || headline || "Preview snippet shown in inbox…"}</p>
      </div>

      {/* Responsive Email Frame */}
      <div className="bg-surface-alt p-4 flex justify-center overflow-x-auto">
        <div className={cn("w-full bg-surface border border-outline shadow-sm transition-all", viewport === "mobile" ? "max-w-[340px]" : "max-w-[560px]")}>
          <div className="bg-primary py-5 px-6 flex justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Like Stars on Earth"
              className="h-14 w-auto bg-surface px-3 py-1.5 rounded-lg object-contain"
            />
          </div>

          {heroImageUrl && (
            <div className="relative bg-surface-alt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroImageUrl}
                alt={heroImageAlt || headline}
                className="w-full max-h-64 object-cover block"
              />
              {heroImageLink && (
                <span className="absolute bottom-2 right-2 bg-primary/90 text-on-primary px-2 py-0.5 text-[10px] font-mono">
                  Links to: {heroImageLink}
                </span>
              )}
            </div>
          )}

          <div className="p-6 flex flex-col gap-3.5">
            <h4 className="font-display text-xl sm:text-2xl font-extrabold text-primary leading-tight">
              {headline || "Your campaign headline appears here"}
            </h4>
            {paragraphs.length === 0 ? (
              <p className="font-body text-sm text-on-surface-variant">
                Write your announcement, seasonal schedule, or sensory club update on the left…
              </p>
            ) : (
              paragraphs.map((p, i) => (
                <p key={i} className="font-body text-sm text-on-surface leading-relaxed whitespace-pre-line">
                  {p}
                </p>
              ))
            )}

            {links.some((l) => l.label.trim() && l.url.trim()) && (
              <div className="flex flex-wrap gap-2.5 pt-2">
                {links
                  .filter((l) => l.label.trim() && l.url.trim())
                  .map((l, idx) => (
                    <span
                      key={idx}
                      className={cn(
                        "inline-block px-5 py-2.5 font-label text-xs font-bold uppercase tracking-widest",
                        TONE_CLASSES[l.tone]
                      )}
                    >
                      {l.label}
                    </span>
                  ))}
              </div>
            )}
          </div>

          <div className="bg-surface-alt border-t border-outline px-6 py-4 text-[11px] font-body text-on-surface-variant leading-relaxed">
            <strong className="text-primary">Like Stars on Earth (Sensory Centre) Inc.</strong>
            <br />
            521–1550 Bedford Highway, Bedford, NS B4A 1E6 · (902) 412-9400
            <br />
            <span className="underline text-secondary">Unsubscribe from marketing updates</span>
          </div>
        </div>
      </div>
    </div>
  );
}

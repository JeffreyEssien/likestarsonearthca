"use client";

import { Copy, Trash2 } from "lucide-react";
import type { AdminCampaign } from "@/lib/adminTypes";
import { cn } from "@/lib/cn";

export interface MarketingSubscriberDto {
  id: string;
  name: string;
  email: string;
  subscribed: boolean;
  playCredits: number;
  isMember: boolean;
}

interface CampaignHistoryCardProps {
  campaigns: AdminCampaign[];
  subscribers: MarketingSubscriberDto[];
  onLoadCampaign: (c: AdminCampaign) => void;
  onDeleteCampaign: (id: string) => void;
  onToggleOptOut: (email: string) => void;
}

export function CampaignHistoryCard({
  campaigns,
  subscribers,
  onLoadCampaign,
  onDeleteCampaign,
  onToggleOptOut,
}: CampaignHistoryCardProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <section className="lg:col-span-7 bg-surface border border-outline p-6 overflow-x-auto">
        <h3 className="font-title text-base font-bold text-primary mb-3">
          Campaigns &amp; drafts ({campaigns.length})
        </h3>
        {campaigns.length === 0 ? (
          <p className="font-body text-xs text-on-surface-variant">
            No campaigns saved or sent yet. Compose your first announcement above.
          </p>
        ) : (
          <table className="w-full text-xs sm:text-sm min-w-[460px]">
            <thead>
              <tr className="border-b border-outline text-left font-label text-xs text-on-surface-variant">
                <th className="py-2">Subject</th>
                <th className="py-2">Audience</th>
                <th className="py-2">Status</th>
                <th className="py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline">
              {campaigns.map((c) => (
                <tr key={c.id}>
                  <td className="py-2.5">
                    <p className="font-semibold text-primary">{c.subject}</p>
                    <p className="text-[11px] text-on-surface-variant">
                      {c.links.length} link(s) {c.heroImageUrl ? "· Hero image" : ""}
                    </p>
                  </td>
                  <td className="py-2.5 text-xs uppercase font-label text-on-surface-variant">
                    {c.audience} {c.status === "sent" ? `(${c.deliveredCount}/${c.recipientCount})` : ""}
                  </td>
                  <td className="py-2.5">
                    <span className={cn("px-2 py-0.5 text-[11px] font-label font-bold uppercase", c.status === "sent" ? "bg-accent-teal/15 text-primary" : "bg-accent-gold/25 text-on-accent-gold")}>
                      {c.status}
                    </span>
                  </td>
                  <td className="py-2.5 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => onLoadCampaign(c)}
                        title="Load into composer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 border border-outline text-[11px] font-label font-bold text-primary cursor-pointer"
                      >
                        <Copy className="w-3 h-3" /> Load
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteCampaign(c.id)}
                        aria-label={`Delete ${c.subject}`}
                        className="p-1 text-error hover:bg-error/10 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <section className="lg:col-span-5 bg-surface border border-outline p-6">
        <h3 className="font-title text-base font-bold text-primary mb-1">
          Family audience ({subscribers.length})
        </h3>
        <p className="font-body text-xs text-on-surface-variant mb-3">
          Sourced live from registered accounts. Toggle CASL marketing consent below.
        </p>
        <div className="flex flex-col divide-y divide-outline">
          {subscribers.map((s) => (
            <div key={s.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
              <div className="min-w-0">
                <p className="font-semibold text-primary truncate">{s.name}</p>
                <p className="text-on-surface-variant truncate">{s.email}</p>
              </div>
              <button
                type="button"
                onClick={() => onToggleOptOut(s.email)}
                className={cn(
                  "px-2.5 py-1 text-[10px] font-label font-bold uppercase shrink-0 cursor-pointer",
                  s.subscribed ? "bg-accent-teal/15 text-primary" : "bg-outline text-on-surface-variant"
                )}
              >
                {s.subscribed ? "Subscribed" : "Unsubscribed"}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

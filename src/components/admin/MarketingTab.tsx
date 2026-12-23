"use client";

import { useState, type ChangeEvent } from "react";
import { Save, Send } from "lucide-react";
import type { AdminCampaign, CampaignAudience, CampaignCtaLink } from "@/lib/adminTypes";
import { apiFetch } from "@/lib/api";
import { cn } from "@/lib/cn";
import { CampaignHistoryCard, type MarketingSubscriberDto } from "./CampaignHistoryCard";
import { CampaignMediaLinksControls, QUICK_LINKS } from "./CampaignMediaLinksControls";
import { CampaignPreviewPane } from "./CampaignPreviewPane";

export interface MarketingDataDto {
  resendConfigured: boolean;
  customSmtpConnected?: boolean;
  fromAddress: string;
  segments: Record<CampaignAudience, number>;
  subscribers: MarketingSubscriberDto[];
  campaigns: AdminCampaign[];
}

const AUDIENCES: ReadonlyArray<readonly [CampaignAudience, string]> = [
  ["all", "All Subscribed"],
  ["members", "Active Members"],
  ["clubs", "Club Families"],
  ["credits", "Credit Holders"],
];

export function MarketingTab({
  data,
  actorEmail,
  onChanged,
}: {
  data: MarketingDataDto | null;
  actorEmail: string;
  onChanged: (msg: string) => void;
}) {
  const [draftId, setDraftId] = useState<string | undefined>(undefined);
  const [audience, setAudience] = useState<CampaignAudience>("all");
  const [subject, setSubject] = useState("");
  const [previewText, setPreviewText] = useState("");
  const [headline, setHeadline] = useState("");
  const [body, setBody] = useState("");
  const [heroImageUrl, setHeroImageUrl] = useState("/images/image_1.png");
  const [heroImageAlt, setHeroImageAlt] = useState("Like Stars on Earth Bedford Sensory Studio");
  const [heroImageLink, setHeroImageLink] = useState("/book");
  const [links, setLinks] = useState<CampaignCtaLink[]>([QUICK_LINKS[0]]);
  const [testEmail, setTestEmail] = useState(actorEmail);
  const [busy, setBusy] = useState(false);
  const [uploadNote, setUploadNote] = useState<string | null>(null);

  if (!data) return <p className="font-body text-sm text-on-surface-variant">Loading email marketing studio…</p>;

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setUploadNote(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/uploads", { method: "POST", body: fd });
      const json = (await res.json()) as { url?: string; error?: string; note?: string };
      if (!res.ok || !json.url) throw new Error(json.error || "Upload failed");
      setHeroImageUrl(json.url);
      if (json.note) setUploadNote(json.note);
      onChanged("Campaign hero picture attached.");
    } catch (err) {
      onChanged(err instanceof Error ? err.message : "Image upload failed.");
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  const submitAction = async (action: "save_draft" | "send_test" | "send_campaign") => {
    setBusy(true);
    try {
      const res = await apiFetch<{ delivered?: number; total?: number; provider?: string }>(
        "/api/admin/campaigns",
        {
          method: "POST",
          body: JSON.stringify({
            action, id: draftId, audience, subject, previewText, headline: headline || subject,
            body, heroImageUrl, heroImageAlt, heroImageLink, links, testEmail,
          }),
        }
      );
      if (action === "save_draft") onChanged("Campaign draft saved to JSON store.");
      else if (action === "send_test") onChanged(`Test email sent to ${testEmail} (${res.provider}).`);
      else onChanged(`Campaign sent to ${res.delivered}/${res.total} families via ${res.provider}.`);
    } catch (err) {
      onChanged(err instanceof Error ? err.message : "Action failed.");
    } finally {
      setBusy(false);
    }
  };

  const loadCampaign = (c: AdminCampaign) => {
    setDraftId(c.status === "draft" ? c.id : undefined);
    setAudience(c.audience);
    setSubject(c.subject);
    setPreviewText(c.previewText);
    setHeadline(c.headline);
    setBody(c.body);
    setHeroImageUrl(c.heroImageUrl);
    setHeroImageAlt(c.heroImageAlt);
    setHeroImageLink(c.heroImageLink);
    setLinks(c.links.length ? c.links : [QUICK_LINKS[0]]);
    onChanged(`Loaded "${c.subject}" into composer.`);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className={cn("border px-4 py-3 text-xs font-body flex flex-wrap items-center justify-between gap-2", data.resendConfigured || data.customSmtpConnected ? "bg-accent-teal/15 border-accent-teal/30 text-primary" : "bg-accent-gold/20 border-accent-gold text-on-surface")}>
        <span>
          <strong>Delivery mode:</strong>{" "}
          {data.resendConfigured
            ? `Live Resend API active (sending from ${data.fromAddress})`
            : data.customSmtpConnected
              ? `Live Custom Mailbox connected (${data.fromAddress} via Namecheap SMTP)`
              : "JSON Test Log Mode — renders full responsive HTML & logs every send. Add RESEND_API_KEY or LSOE_PHP_API_URL to deliver live."}
        </span>
        <span className="font-label font-bold uppercase text-primary">CASL Unsubscribe Included</span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-6 bg-surface border border-outline p-6 flex flex-col gap-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {AUDIENCES.map(([key, label]) => (
              <button key={key} type="button" onClick={() => setAudience(key)} className={cn("p-2.5 border text-left cursor-pointer transition-colors", audience === key ? "bg-primary text-on-primary border-primary" : "bg-surface-alt border-outline text-on-surface")}>
                <span className="block font-label text-[10px] font-bold uppercase">{label}</span>
                <span className="font-display text-lg font-extrabold tabular-nums">{data.segments[key]}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <input value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Email subject line (e.g., Holiday Sensory Play Hours in Bedford!)" className="border border-outline px-3.5 py-2.5 text-sm font-semibold" />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input value={headline} onChange={(e) => setHeadline(e.target.value)} placeholder="Hero headline inside email" className="border border-outline px-3 py-2 text-sm" />
              <input value={previewText} onChange={(e) => setPreviewText(e.target.value)} placeholder="Inbox preview snippet" className="border border-outline px-3 py-2 text-sm" />
            </div>
            <textarea rows={5} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Write your message here. Separate paragraphs with a blank line…" className="border border-outline px-3.5 py-2.5 text-sm leading-relaxed" />
          </div>

          <CampaignMediaLinksControls
            heroImageUrl={heroImageUrl}
            heroImageLink={heroImageLink}
            uploadNote={uploadNote}
            links={links}
            onHeroUrlChange={setHeroImageUrl}
            onHeroLinkChange={setHeroImageLink}
            onUploadFile={(e) => void handleUpload(e)}
            onLinksChange={setLinks}
          />

          <div className="border-t border-outline pt-4 flex flex-col gap-3">
            <div className="flex flex-wrap gap-2">
              <input type="email" value={testEmail} onChange={(e) => setTestEmail(e.target.value)} placeholder="Test recipient email" className="flex-1 min-w-[180px] border border-outline px-3 py-2 text-xs" />
              <button type="button" disabled={busy} onClick={() => void submitAction("send_test")} className="px-4 py-2 border border-primary text-primary font-label text-xs font-bold uppercase cursor-pointer">Send Test</button>
              <button type="button" disabled={busy} onClick={() => void submitAction("save_draft")} className="inline-flex items-center gap-1.5 px-4 py-2 border border-outline text-on-surface font-label text-xs font-bold uppercase cursor-pointer">
                <Save className="w-3.5 h-3.5" /> Save Draft
              </button>
            </div>
            <button type="button" disabled={busy || data.segments[audience] === 0} onClick={() => void submitAction("send_campaign")} className="w-full py-3.5 bg-primary text-on-primary font-label text-xs font-bold uppercase tracking-widest hover:bg-primary-hover disabled:opacity-50 inline-flex items-center justify-center gap-2 cursor-pointer lsoe-press">
              <Send className="w-4 h-4" />
              Send Campaign to {data.segments[audience]} Subscribed {data.segments[audience] === 1 ? "Family" : "Families"}
            </button>
          </div>
        </div>

        <div className="xl:col-span-6">
          <CampaignPreviewPane subject={subject} previewText={previewText} headline={headline || subject} body={body} heroImageUrl={heroImageUrl} heroImageAlt={heroImageAlt} heroImageLink={heroImageLink} links={links} fromAddress={data.fromAddress} />
        </div>
      </div>

      <CampaignHistoryCard
        campaigns={data.campaigns}
        subscribers={data.subscribers}
        onLoadCampaign={loadCampaign}
        onDeleteCampaign={(id) => void apiFetch("/api/admin/campaigns", { method: "POST", body: JSON.stringify({ action: "delete", id }) }).then(() => onChanged("Campaign deleted."))}
        onToggleOptOut={(email) => void apiFetch("/api/admin/campaigns", { method: "POST", body: JSON.stringify({ action: "toggle_opt_out", email }) }).then(() => onChanged(`Updated marketing consent for ${email}.`))}
      />
    </div>
  );
}

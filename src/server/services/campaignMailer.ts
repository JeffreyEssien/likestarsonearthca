import type { CampaignAudience, CampaignCtaLink } from "@/lib/adminTypes";
import type { DatabaseState } from "@/server/db/types";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export function resolveAudienceRecipients(
  audience: CampaignAudience,
  appDb: DatabaseState,
  unsubscribed: string[]
) {
  const unsubSet = new Set(unsubscribed.map((e) => e.toLowerCase()));
  const memberIds = new Set(appDb.memberships.filter((m) => m.status === "active").map((m) => m.userId));
  const clubIds = new Set(appDb.clubEnrollments.map((c) => c.userId));
  return appDb.users.filter((u) => {
    if (unsubSet.has(u.email.toLowerCase())) return false;
    if (audience === "members") return memberIds.has(u.id);
    if (audience === "clubs") return clubIds.has(u.id);
    if (audience === "credits") return u.playCredits > 0;
    return true;
  });
}

const TONE_BG: Record<CampaignCtaLink["tone"], { bg: string; fg: string }> = {
  primary: { bg: "#175046", fg: "#FFFFFF" },
  gold: { bg: "#E5AE32", fg: "#1C1A17" },
  coral: { bg: "#E87C5C", fg: "#FFFFFF" },
  secondary: { bg: "#6C5291", fg: "#FFFFFF" },
};

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function resolvePublicUrl(url: string, appOrigin: string): string {
  const trimmed = url.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed) || /^data:image\//i.test(trimmed)) return trimmed;
  return `${appOrigin.replace(/\/+$/, "")}/${trimmed.replace(/^\/+/, "")}`;
}

export function buildCampaignHtml(params: {
  subject: string;
  previewText: string;
  headline: string;
  body: string;
  heroImageUrl: string;
  heroImageAlt: string;
  heroImageLink: string;
  links: CampaignCtaLink[];
  recipientEmail: string;
  appOrigin: string;
}): string {
  const logoUrl = resolvePublicUrl("/logo.png", params.appOrigin);
  const heroSrc = resolvePublicUrl(params.heroImageUrl, params.appOrigin);
  const heroHref = resolvePublicUrl(params.heroImageLink, params.appOrigin);
  const unsubUrl = `${params.appOrigin.replace(/\/+$/, "")}/api/unsubscribe?email=${encodeURIComponent(params.recipientEmail)}`;

  const paragraphs = params.body
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map(
      (p) =>
        `<p style="margin:0 0 16px;font-size:15px;line-height:1.65;color:#2E3533;">${esc(p).replace(/\n/g, "<br/>")}</p>`
    )
    .join("");

  const buttons = params.links
    .filter((l) => l.label.trim() && l.url.trim())
    .map((l) => {
      const colors = TONE_BG[l.tone] || TONE_BG.primary;
      const href = resolvePublicUrl(l.url, params.appOrigin);
      return `<a href="${esc(href)}" style="display:inline-block;margin:6px 8px 6px 0;padding:13px 24px;background:${colors.bg};color:${colors.fg};text-decoration:none;font-weight:700;font-size:13px;letter-spacing:0.08em;text-transform:uppercase;">${esc(l.label)}</a>`;
    })
    .join("");

  const heroBlock = heroSrc
    ? heroHref
      ? `<a href="${esc(heroHref)}" style="display:block;text-decoration:none;"><img src="${esc(heroSrc)}" alt="${esc(params.heroImageAlt || params.headline)}" style="display:block;width:100%;max-height:320px;object-fit:cover;border:0;"/></a>`
      : `<img src="${esc(heroSrc)}" alt="${esc(params.heroImageAlt || params.headline)}" style="display:block;width:100%;max-height:320px;object-fit:cover;border:0;"/>`
    : "";

  return `<!doctype html><html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/><title>${esc(params.subject)}</title></head>
<body style="margin:0;padding:24px 12px;background:#F7F4EC;font-family:Inter,Arial,sans-serif;color:#191C1B;">
  <span style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(params.previewText || params.headline)}</span>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #DFDDD4;">
    <tr><td style="background:#175046;padding:24px 28px;text-align:center;">
      <img src="${esc(logoUrl)}" alt="Like Stars on Earth" width="136" style="display:inline-block;max-width:136px;height:auto;background:#FFFFFF;padding:8px 12px;border-radius:10px;"/>
    </td></tr>
    ${heroBlock ? `<tr><td style="padding:0;">${heroBlock}</td></tr>` : ""}
    <tr><td style="padding:32px 28px 24px;">
      <h1 style="margin:0 0 16px;font-family:Poppins,Arial,sans-serif;font-size:26px;line-height:1.2;color:#175046;font-weight:800;">${esc(params.headline)}</h1>
      ${paragraphs}
      ${buttons ? `<div style="margin-top:22px;">${buttons}</div>` : ""}
    </td></tr>
    <tr><td style="background:#F7F4EC;padding:20px 28px;border-top:1px solid #DFDDD4;font-size:12px;line-height:1.6;color:#545D5A;">
      <strong style="color:#175046;">Like Stars on Earth (Sensory Centre) Inc.</strong><br/>
      521–1550 Bedford Highway, Bedford, NS B4A 1E6 · (902) 412-9400 · hello@likestarsonearth.ca<br/>
      <a href="${esc(unsubUrl)}" style="color:#6C5291;text-decoration:underline;">Unsubscribe from marketing updates</a>
    </td></tr>
  </table>
</body></html>`;
}

export async function sendCampaignBatch(params: {
  recipients: Array<{ email: string }>;
  subject: string;
  previewText: string;
  headline: string;
  body: string;
  heroImageUrl: string;
  heroImageAlt: string;
  heroImageLink: string;
  links: CampaignCtaLink[];
  appOrigin: string;
}) {
  let delivered = 0;
  let provider = "json-test-log";
  const logs: Array<{ to: string; ok: boolean; error: string }> = [];
  for (const r of params.recipients) {
    const html = buildCampaignHtml({ ...params, recipientEmail: r.email });
    const sent = await deliverCampaignMessage({
      to: r.email,
      subject: params.subject,
      text: `${params.headline}\n\n${params.body}`,
      html,
    });
    provider = sent.provider;
    if (sent.ok) delivered += 1;
    logs.push({ to: r.email, ok: sent.ok, error: sent.error });
  }
  return { delivered, provider, logs };
}

export async function deliverCampaignMessage(params: {
  to: string;
  subject: string;
  text?: string;
  html: string;
}): Promise<{ ok: boolean; provider: string; error: string }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim() || "Like Stars on Earth <hello@likestarsonearth.ca>";

  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ from, to: [params.to], subject: params.subject, html: params.html }),
      });
      if (!res.ok) {
        const txt = await res.text();
        return { ok: false, provider: "resend", error: txt.slice(0, 240) };
      }
      return { ok: true, provider: "resend", error: "" };
    } catch (err) {
      return { ok: false, provider: "resend", error: err instanceof Error ? err.message : "Network error" };
    }
  }

  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ success?: boolean; from?: string; via?: string; error?: string }>(
      "mail/marketing",
      {
        method: "POST",
        body: {
          to: params.to,
          subject: params.subject,
          text: params.text || params.subject,
          html: params.html,
          kind: "marketing_campaign",
        },
      }
    );
    const ok = Boolean(res.ok && res.data?.success);
    return {
      ok,
      provider: res.data?.from ? `smtp:${res.data.from}` : "namecheap-smtp",
      error: ok ? String(res.data?.via || "") : String(res.data?.error || res.error || "SMTP send failed"),
    };
  }

  return { ok: true, provider: "json-test-log", error: "" };
}

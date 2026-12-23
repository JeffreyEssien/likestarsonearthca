import { NextResponse } from "next/server";
import type { AdminCampaign, CampaignAudience, CampaignCtaLink } from "@/lib/adminTypes";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb, recordAudit, recordMail } from "@/server/db/adminStore";
import { readDb } from "@/server/db/store";
import { isPhpApiEnabled } from "@/server/phpBridge";
import {
  buildCampaignHtml,
  deliverCampaignMessage,
  resolveAudienceRecipients,
  sendCampaignBatch,
} from "@/server/services/campaignMailer";

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const [adminDb, appDb] = await Promise.all([readAdminDb(), readDb()]);
  const unsub = adminDb.unsubscribedEmails || [];
  const unsubSet = new Set(unsub.map((e) => e.toLowerCase()));

  const segments = {
    all: resolveAudienceRecipients("all", appDb, unsub).length,
    members: resolveAudienceRecipients("members", appDb, unsub).length,
    clubs: resolveAudienceRecipients("clubs", appDb, unsub).length,
    credits: resolveAudienceRecipients("credits", appDb, unsub).length,
  };

  const subscribers = appDb.users.map((u) => ({
    id: u.id,
    name: u.fullName,
    email: u.email,
    subscribed: !unsubSet.has(u.email.toLowerCase()),
    playCredits: u.playCredits,
    isMember: appDb.memberships.some((m) => m.userId === u.id && m.status === "active"),
  }));

  return NextResponse.json({
    resendConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
    customSmtpConnected: isPhpApiEnabled(),
    fromAddress: process.env.EMAIL_FROM?.trim() || "hello@likestarsonearth.ca",
    segments,
    subscribers,
    campaigns: adminDb.campaigns || [],
  });
}

export async function POST(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    action?: "save_draft" | "send_test" | "send_campaign" | "toggle_opt_out" | "delete";
    id?: string; email?: string; testEmail?: string;
    subject?: string; previewText?: string; headline?: string; body?: string;
    heroImageUrl?: string; heroImageAlt?: string; heroImageLink?: string;
    links?: CampaignCtaLink[]; audience?: CampaignAudience;
  };
  const origin = process.env.NEXT_PUBLIC_APP_URL?.trim() || new URL(request.url).origin;

  if (body.action === "toggle_opt_out" && body.email) {
    const email = body.email.trim().toLowerCase();
    await mutateAdminDb((db) => {
      const idx = db.unsubscribedEmails.indexOf(email);
      if (idx === -1) db.unsubscribedEmails.push(email);
      else db.unsubscribedEmails.splice(idx, 1);
      recordAudit(db, {
        actor: actor.name, actorRole: actor.role, category: "record",
        action: idx === -1 ? "marketing_unsubscribed" : "marketing_resubscribed",
        target: email, detail: idx === -1 ? "Marked unsubscribed (CASL)" : "Restored marketing opt-in",
        source: "Email Marketing",
      });
    });
    return NextResponse.json({ ok: true });
  }

  if (body.action === "delete" && body.id) {
    await mutateAdminDb((db) => { db.campaigns = db.campaigns.filter((c) => c.id !== body.id); });
    return NextResponse.json({ ok: true });
  }

  const subject = body.subject?.trim() || "";
  const headline = body.headline?.trim() || subject;
  const content = body.body?.trim() || "";
  const audience: CampaignAudience = body.audience || "all";
  const links: CampaignCtaLink[] = Array.isArray(body.links) ? body.links.slice(0, 4) : [];
  if (!subject || !content) {
    return NextResponse.json({ error: "Subject line and message body are required." }, { status: 400 });
  }

  const shared = {
    subject, previewText: body.previewText?.trim() || "", headline, body: content,
    heroImageUrl: body.heroImageUrl?.trim() || "", heroImageAlt: body.heroImageAlt?.trim() || "",
    heroImageLink: body.heroImageLink?.trim() || "", links,
  };

  if (body.action === "send_test") {
    const to = body.testEmail?.trim() || actor.email;
    const html = buildCampaignHtml({ ...shared, subject: `[TEST] ${subject}`, recipientEmail: to, appOrigin: origin });
    const res = await deliverCampaignMessage({ to, subject: `[TEST] ${subject}`, html });
    await mutateAdminDb((db) => {
      recordMail(db, {
        kind: "campaign_test", recipient: to, subject: `[TEST] ${subject}`, ok: res.ok,
        error: res.error || (res.provider === "json-test-log" ? "Saved in JSON log (set RESEND_API_KEY to send live)" : ""),
      });
    });
    return NextResponse.json({ ok: res.ok, provider: res.provider, error: res.error, to });
  }

  if (body.action === "save_draft") {
    const draft = await mutateAdminDb((db) => {
      const now = new Date().toISOString();
      const existing = body.id ? db.campaigns.find((c) => c.id === body.id && c.status === "draft") : null;
      const item: AdminCampaign = {
        id: existing?.id || `cmp_${Date.now().toString(36)}`, ...shared, audience,
        status: "draft", recipientCount: 0, deliveredCount: 0, provider: "draft", updatedAt: now,
      };
      if (existing) Object.assign(existing, item);
      else db.campaigns.unshift(item);
      return item;
    });
    return NextResponse.json({ campaign: draft }, { status: 201 });
  }

  const [adminDb, appDb] = await Promise.all([readAdminDb(), readDb()]);
  const recipients = resolveAudienceRecipients(audience, appDb, adminDb.unsubscribedEmails || []);
  if (recipients.length === 0) {
    return NextResponse.json({ error: "No subscribed recipients match that audience." }, { status: 400 });
  }

  const { delivered, provider, logs } = await sendCampaignBatch({ ...shared, recipients, appOrigin: origin });

  const campaign = await mutateAdminDb((db) => {
    const now = new Date().toISOString();
    const record: AdminCampaign = {
      id: body.id || `cmp_${Date.now().toString(36)}`, ...shared, audience,
      status: "sent", recipientCount: recipients.length, deliveredCount: delivered,
      provider, sentAt: now, updatedAt: now,
    };
    db.campaigns = [record, ...db.campaigns.filter((c) => c.id !== record.id)];
    for (const l of logs) {
      recordMail(db, {
        kind: "marketing_campaign", recipient: l.to, subject, ok: l.ok,
        error: l.error || (provider === "json-test-log" ? "Logged in JSON test mode (add RESEND_API_KEY for live delivery)" : ""),
      });
    }
    recordAudit(db, {
      actor: actor.name, actorRole: actor.role, category: "record", action: "campaign_sent",
      target: subject, detail: `Audience: ${audience} · ${delivered}/${recipients.length} delivered via ${provider}`,
      source: "Email Marketing",
    });
    return record;
  });

  return NextResponse.json({ campaign, delivered, total: recipients.length, provider }, { status: 201 });
}

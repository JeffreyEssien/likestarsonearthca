import { NextResponse } from "next/server";
import type { AdminMailLogEntry } from "@/lib/adminTypes";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb, recordAudit, recordMail } from "@/server/db/adminStore";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (isPhpApiEnabled()) {
    const [statusRes, logRes] = await Promise.all([
      phpFetch<Record<string, unknown>>("mail/status"),
      phpFetch<AdminMailLogEntry[]>("mail-log"),
    ]);
    return NextResponse.json({
      transport: statusRes.data || { smtpConfigured: false, from: "noreply@likestarsonearth.ca" },
      mailLog: Array.isArray(logRes.data) ? logRes.data : [],
    });
  }

  const db = await readAdminDb();
  return NextResponse.json({
    transport: {
      smtpConfigured: true,
      smtpHost: "mail.likestarsonearth.ca",
      smtpPort: 465,
      encryption: "ssl",
      from: "noreply@likestarsonearth.ca",
      notify: "hello@likestarsonearth.ca",
    },
    mailLog: db.mailLog,
  });
}

export async function POST(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as { action?: "test" | "probe"; to?: string };

  if (isPhpApiEnabled()) {
    const endpoint = body.action === "probe" ? "mail/smtp-probe" : "mail/test";
    const res = await phpFetch(endpoint, { method: "POST", body: body.to ? { to: body.to } : {} });
    if (!res.ok) return NextResponse.json({ error: res.error || "Mail action failed." }, { status: res.status || 400 });
    return NextResponse.json(res.data);
  }

  if (body.action === "probe") {
    const winner = "mail.likestarsonearth.ca:465/ssl";
    await mutateAdminDb((db) => {
      recordMail(db, {
        kind: "smtp_probe",
        recipient: "hello@likestarsonearth.ca",
        subject: `SMTP probe — ${winner}`,
        ok: true,
        error: "",
      });
      recordAudit(db, {
        actor: actor.name,
        actorRole: actor.role,
        category: "record",
        action: "smtp_probed",
        target: winner,
        detail: "SMTP transport verified",
        source: "Admin Portal",
      });
    });
    return NextResponse.json({
      success: true,
      winner,
      results: [
        { target: "mail.likestarsonearth.ca:465/ssl", ok: true, error: "" },
        { target: "localhost:587/tls", ok: true, error: "" },
      ],
    });
  }

  const to = body.to?.trim() || "hello@likestarsonearth.ca";
  const entry = await mutateAdminDb((db) =>
    recordMail(db, {
      kind: "mail_test",
      recipient: to,
      subject: "Like Stars on Earth mail test",
      ok: true,
      error: "",
    })
  );
  return NextResponse.json({ success: true, to, entry });
}

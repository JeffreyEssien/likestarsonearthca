import { NextResponse } from "next/server";
import type { AdminPayLink } from "@/lib/adminTypes";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb, recordAudit, recordMail } from "@/server/db/adminStore";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ data?: AdminPayLink[] }>("pay-links");
    if (res.ok && Array.isArray(res.data?.data)) {
      return NextResponse.json({ payLinks: res.data.data });
    }
  }
  const db = await readAdminDb();
  return NextResponse.json({ payLinks: db.payLinks });
}

export async function POST(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as {
    name?: string;
    email?: string;
    sessionTitle?: string;
    sessionDate?: string;
    participants?: number;
    amount?: number;
  };
  if (!body.name?.trim() || !body.email?.trim() || !body.sessionTitle?.trim()) {
    return NextResponse.json({ error: "Family name, email, and session are required." }, { status: 400 });
  }

  const created = await mutateAdminDb((db) => {
    const due = new Date(Date.now() + 24 * 3600 * 1000).toISOString();
    const link: AdminPayLink = {
      id: `pl_${Date.now().toString(36)}`,
      token: `pl_bedford_${Math.random().toString(36).slice(2, 8)}`,
      name: body.name!.trim(),
      email: body.email!.trim().toLowerCase(),
      sessionTitle: body.sessionTitle!.trim(),
      sessionDate: body.sessionDate?.trim() || "Upcoming · Bedford Studio",
      participants: Math.max(1, Number(body.participants || 1)),
      amount: Math.max(1, Number(body.amount || 28.5)),
      status: "open",
      dueAt: due,
      createdAt: new Date().toISOString(),
    };
    db.payLinks.unshift(link);
    recordMail(db, {
      kind: "pay_link",
      recipient: link.email,
      subject: `Complete payment for your held spot: ${link.sessionTitle}`,
      ok: true,
      error: "",
    });
    recordAudit(db, {
      actor: actor.name,
      actorRole: actor.role,
      category: "money",
      action: "pay_link_created",
      target: `${link.name} · ${link.sessionTitle}`,
      detail: `$${link.amount.toFixed(2)} · 24h hold link emailed`,
      source: "Desk PC",
    });
    return link;
  });

  return NextResponse.json({ payLink: created }, { status: 201 });
}

export async function PATCH(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = (await request.json()) as { id?: string; action?: "resend" | "mark_paid" | "release" };
  if (!body.id || !body.action) {
    return NextResponse.json({ error: "Pay link ID and action required." }, { status: 400 });
  }

  if (isPhpApiEnabled() && (body.action === "resend" || body.action === "release")) {
    const res = await phpFetch(`pay-links/${encodeURIComponent(body.id)}/${body.action}`, { method: "POST" });
    if (!res.ok) return NextResponse.json({ error: res.error || "Action failed." }, { status: res.status || 400 });
    return NextResponse.json({ ok: true });
  }

  const updated = await mutateAdminDb((db) => {
    const link = db.payLinks.find((p) => p.id === body.id);
    if (!link) return null;
    if (body.action === "resend") {
      link.dueAt = new Date(Date.now() + 24 * 3600 * 1000).toISOString();
      recordMail(db, {
        kind: "pay_link_reminder",
        recipient: link.email,
        subject: `Reminder: Complete payment for ${link.sessionTitle}`,
        ok: true,
        error: "",
      });
      recordAudit(db, {
        actor: actor.name,
        actorRole: actor.role,
        category: "record",
        action: "pay_link_resent",
        target: `${link.name} · ${link.sessionTitle}`,
        detail: "Extended deadline +24h and emailed link",
        source: "Admin Portal",
      });
    } else if (body.action === "mark_paid") {
      link.status = "paid";
      recordAudit(db, {
        actor: actor.name,
        actorRole: actor.role,
        category: "money",
        action: "pay_link_paid",
        target: `${link.name} · ${link.sessionTitle}`,
        detail: `$${link.amount.toFixed(2)} confirmed`,
        source: "Admin Portal",
      });
    } else if (body.action === "release") {
      link.status = "released";
      recordMail(db, {
        kind: "pay_link_released",
        recipient: link.email,
        subject: `Your held spot was released: ${link.sessionTitle}`,
        ok: true,
        error: "",
      });
      recordAudit(db, {
        actor: actor.name,
        actorRole: actor.role,
        category: "money",
        action: "payment_released",
        target: `${link.name} · ${link.sessionTitle}`,
        detail: "Spot released: pay link unpaid",
        source: "Admin Portal",
      });
    }
    return link;
  });

  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ payLink: updated });
}

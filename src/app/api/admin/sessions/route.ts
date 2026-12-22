import { NextResponse } from "next/server";
import type { AdminSession } from "@/lib/adminTypes";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb, recordAudit } from "@/server/db/adminStore";
import { mutateDb, readDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (isPhpApiEnabled()) {
    const res = await phpFetch<AdminSession[]>("sessions");
    if (res.ok && Array.isArray(res.data)) return NextResponse.json({ sessions: res.data });
  }
  const [adminDb, appDb] = await Promise.all([readAdminDb(), readDb()]);
  const fromSlots: AdminSession[] = appDb.slots.map((s) => ({
    id: s.id,
    program: s.programId,
    title: s.title,
    description: "",
    date: s.dateIso,
    time: s.timeLabel,
    endTime: "",
    venue: "521-1550 Bedford Highway",
    spots: s.capacity,
    booked: s.bookedCount,
    price: `$${s.basePrice}`,
    ageGroup: "All ages",
    active: true,
    lead: "Bedford Studio",
  }));
  return NextResponse.json({ sessions: [...adminDb.sessions, ...fromSlots] });
}

export async function POST(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as Partial<AdminSession>;
  if (!body.title?.trim() || !body.date || !body.time || !body.endTime) {
    return NextResponse.json({ error: "Title, date, start time, and end time are required." }, { status: 400 });
  }

  if (isPhpApiEnabled()) {
    const res = await phpFetch("sessions", { method: "POST", body });
    if (!res.ok) return NextResponse.json({ error: res.error || "Unable to create session." }, { status: res.status || 400 });
    return NextResponse.json(res.data, { status: 201 });
  }

  const created = await mutateAdminDb((db) => {
    const session: AdminSession = {
      id: `ses_${Date.now().toString(36)}`,
      program: body.program || "sensory-play",
      title: body.title!.trim(),
      description: body.description?.trim() || "",
      date: body.date!,
      time: body.time!,
      endTime: body.endTime!,
      venue: body.venue?.trim() || "521-1550 Bedford Highway",
      spots: Math.max(1, Number(body.spots || 10)),
      booked: 0,
      price: body.price?.trim() || "$25",
      ageGroup: body.ageGroup?.trim() || "All ages",
      active: body.active !== false,
      lead: body.lead?.trim() || actor.name,
    };
    db.sessions.unshift(session);
    recordAudit(db, {
      actor: actor.name,
      actorRole: actor.role,
      category: "record",
      action: "session_created",
      target: `${session.title} · ${session.date}`,
      detail: `${session.time} – ${session.endTime} · ${session.spots} spots`,
      source: "Admin Portal",
    });
    return session;
  });
  return NextResponse.json({ session: created }, { status: 201 });
}

export async function PUT(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const body = (await request.json()) as Partial<AdminSession> & { id?: string };
  if (!body.id) return NextResponse.json({ error: "Session ID required." }, { status: 400 });

  if (isPhpApiEnabled()) {
    const res = await phpFetch(`sessions/${encodeURIComponent(body.id)}`, { method: "PUT", body });
    if (!res.ok) return NextResponse.json({ error: res.error || "Unable to update session." }, { status: res.status || 400 });
    return NextResponse.json({ ok: true });
  }

  const updated = await mutateAdminDb((db) => {
    const s = db.sessions.find((x) => x.id === body.id);
    if (!s) return null;
    if (body.title !== undefined) s.title = body.title;
    if (body.spots !== undefined) s.spots = Math.max(1, Number(body.spots));
    if (body.active !== undefined) s.active = body.active;
    recordAudit(db, {
      actor: actor.name,
      actorRole: actor.role,
      category: "record",
      action: "session_updated",
      target: `${s.title} · ${s.date}`,
      detail: `Active: ${s.active ? "Live" : "Hidden"} · Cap: ${s.spots}`,
      source: "Admin Portal",
    });
    return s;
  });
  return NextResponse.json({ ok: true, session: updated });
}

export async function DELETE(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Session ID required." }, { status: 400 });

  if (isPhpApiEnabled()) {
    const res = await phpFetch(`sessions/${encodeURIComponent(id)}`, { method: "DELETE" });
    if (!res.ok) return NextResponse.json({ error: res.error || "Delete failed." }, { status: res.status || 400 });
    return NextResponse.json({ ok: true });
  }

  await mutateDb((appDb) => {
    const idx = appDb.slots.findIndex((s) => s.id === id);
    if (idx !== -1) appDb.slots.splice(idx, 1);
  });
  await mutateAdminDb((db) => {
    const idx = db.sessions.findIndex((s) => s.id === id);
    if (idx !== -1) {
      const [removed] = db.sessions.splice(idx, 1);
      recordAudit(db, {
        actor: actor.name,
        actorRole: actor.role,
        category: "record",
        action: "session_deleted",
        target: `${removed.title} · ${removed.date}`,
        detail: "Removed from schedule",
        source: "Admin Portal",
      });
    }
  });
  return NextResponse.json({ ok: true });
}

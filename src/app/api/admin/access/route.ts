import { NextResponse } from "next/server";
import type { AdminRole } from "@/lib/adminTypes";
import { getAdminActor } from "@/server/auth/adminAuth";
import { mutateAdminDb, readAdminDb, recordAudit, recordMail } from "@/server/db/adminStore";
import { hashPassword } from "@/server/db/seed";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") {
    return NextResponse.json({ error: "Super admin access required." }, { status: 403 });
  }

  const db = await readAdminDb();
  return NextResponse.json({
    admins: db.admins.map((a) => ({
      id: a.id,
      name: a.name,
      email: a.email,
      role: a.role,
      lastLogin: a.lastLogin,
      invitedBy: a.invitedBy,
      active: a.active,
    })),
    invites: db.invites,
  });
}

export async function POST(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") {
    return NextResponse.json({ error: "Super admin access required." }, { status: 403 });
  }

  const body = (await request.json()) as { name?: string; email?: string; role?: AdminRole };
  const name = body.name?.trim() || "";
  const email = body.email?.trim().toLowerCase() || "";
  const role: AdminRole = body.role === "super" ? "super" : "admin";

  if (!email || !email.includes("@")) {
    return NextResponse.json({ error: "Valid email address is required." }, { status: 400 });
  }

  if (isPhpApiEnabled()) {
    const res = await phpFetch("admin/invite", { method: "POST", body: { name, email, role } });
    if (!res.ok) return NextResponse.json({ error: res.error || "Invite failed." }, { status: res.status || 400 });
    return NextResponse.json(res.data, { status: 201 });
  }

  const result = await mutateAdminDb((db) => {
    const existing = db.admins.find((a) => a.email.toLowerCase() === email);
    if (existing) {
      existing.role = role;
      existing.active = true;
    } else {
      db.admins.push({
        id: `adm_${Date.now().toString(36)}`,
        name: name || email.split("@")[0],
        email,
        passwordHash: hashPassword("StaffStar2026!"),
        role,
        lastLogin: "Invited (pending first login)",
        invitedBy: actor.name,
        active: true,
      });
    }
    db.invites.unshift({
      id: `inv_${Date.now().toString(36)}`,
      name: name || email.split("@")[0],
      email,
      role,
      invitedBy: actor.name,
      createdAt: new Date().toISOString().slice(0, 10),
    });
    recordMail(db, {
      kind: "admin_invite",
      recipient: email,
      subject: `You've been invited as ${role === "super" ? "Super Admin" : "Admin"} — Like Stars on Earth`,
      ok: true,
      error: "",
    });
    recordAudit(db, {
      actor: actor.name,
      actorRole: actor.role,
      category: "access",
      action: "admin_invited",
      target: email,
      detail: `Granted ${role} access (temp pass: StaffStar2026!)`,
      source: "Admin Portal",
    });
    return { ok: true, message: `Invite emailed to ${email} with ${role} access.` };
  });

  return NextResponse.json(result, { status: 201 });
}

export async function PATCH(request: Request) {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (actor.role !== "super") {
    return NextResponse.json({ error: "Super admin access required." }, { status: 403 });
  }

  const body = (await request.json()) as { id?: string; role?: AdminRole; active?: boolean };
  if (!body.id) return NextResponse.json({ error: "Admin ID required." }, { status: 400 });

  const updated = await mutateAdminDb((db) => {
    const row = db.admins.find((a) => a.id === body.id);
    if (!row) return null;
    const prev = `${row.role}/${row.active ? "active" : "revoked"}`;
    if (body.role) row.role = body.role;
    if (body.active !== undefined) row.active = body.active;
    recordAudit(db, {
      actor: actor.name,
      actorRole: actor.role,
      category: "access",
      action: "role_changed",
      target: row.email,
      detail: `${prev} → ${row.role}/${row.active ? "active" : "revoked"}`,
      source: "Admin Portal",
    });
    return row;
  });
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

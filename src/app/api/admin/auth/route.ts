import { NextResponse } from "next/server";
import {
  clearAdminSessionCookie,
  getAdminActor,
  setAdminSessionCookie,
} from "@/server/auth/adminAuth";
import { verifyPassword } from "@/server/auth/session";
import { mutateAdminDb, recordAudit } from "@/server/db/adminStore";
import { hashPassword } from "@/server/db/seed";
import { clearPhpTokenCookie, isPhpApiEnabled, phpFetch, setPhpTokenCookie } from "@/server/phpBridge";

export async function GET() {
  const actor = await getAdminActor();
  return NextResponse.json({ admin: actor });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      action?: "login" | "change_password";
      email?: string;
      password?: string;
      currentPassword?: string;
      newPassword?: string;
    };

    if (body.action === "change_password") {
      const actor = await getAdminActor();
      if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      if (!body.newPassword || body.newPassword.length < 8) {
        return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
      }
      if (isPhpApiEnabled()) {
        const res = await phpFetch("admins/change-password", {
          method: "POST",
          body: { currentPassword: body.currentPassword, newPassword: body.newPassword },
        });
        if (!res.ok) return NextResponse.json({ error: res.error || "Unable to change password." }, { status: res.status || 400 });
        return NextResponse.json({ ok: true });
      }
      const changed = await mutateAdminDb((db) => {
        const row = db.admins.find((a) => a.id === actor.id);
        if (!row) return false;
        if (body.currentPassword && !verifyPassword(body.currentPassword, row.passwordHash)) {
          return "bad_current" as const;
        }
        row.passwordHash = hashPassword(body.newPassword!);
        recordAudit(db, {
          actor: actor.name,
          actorRole: actor.role,
          category: "access",
          action: "password_changed",
          target: actor.email,
          detail: "Admin password updated",
          source: "Admin Portal",
        });
        return true;
      });
      if (changed === "bad_current") {
        return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
      }
      return NextResponse.json({ ok: true });
    }

    const email = body.email?.trim().toLowerCase() || "";
    const password = body.password || "";
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    if (isPhpApiEnabled()) {
      const res = await phpFetch<{
        token?: string;
        user?: { id: string; email: string; firstName?: string; lastName?: string; isAdmin?: boolean; adminRole?: string };
      }>("auth/login", { method: "POST", body: { email, password }, token: null });
      const u = res.data?.user;
      if (!res.ok || !res.data?.token || !u || !u.isAdmin) {
        return NextResponse.json({ error: res.error || "Invalid admin credentials." }, { status: 401 });
      }
      await setPhpTokenCookie(res.data.token);
      return NextResponse.json({
        admin: {
          id: String(u.id),
          name: `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.email,
          email: u.email,
          role: u.adminRole === "admin" ? "admin" : "super",
        },
      });
    }

    const found = await mutateAdminDb((db) => {
      const row = db.admins.find((a) => a.email.toLowerCase() === email && a.active);
      if (!row || !verifyPassword(password, row.passwordHash)) {
        recordAudit(db, {
          actor: "Unknown",
          actorRole: "none",
          category: "access",
          action: "login_failed",
          target: email,
          detail: "Invalid password attempt",
          source: "Admin Portal",
        });
        return null;
      }
      row.lastLogin = "Just now";
      recordAudit(db, {
        actor: row.name,
        actorRole: row.role,
        category: "access",
        action: "admin_login",
        target: row.email,
        detail: "Success",
        source: "Admin Portal",
      });
      return { id: row.id, name: row.name, email: row.email, role: row.role };
    });

    if (!found) {
      return NextResponse.json({ error: "Invalid admin email or password." }, { status: 401 });
    }

    await setAdminSessionCookie(found);
    return NextResponse.json({ admin: found });
  } catch {
    return NextResponse.json({ error: "Unable to sign in." }, { status: 500 });
  }
}

export async function DELETE() {
  if (isPhpApiEnabled()) {
    await phpFetch("auth/logout", { method: "POST" }).catch(() => {});
    await clearPhpTokenCookie();
  }
  await clearAdminSessionCookie();
  return NextResponse.json({ ok: true });
}

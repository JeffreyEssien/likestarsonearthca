import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { AdminRole } from "@/lib/adminTypes";
import { readAdminDb } from "@/server/db/adminStore";
import { getPhpToken, isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export const ADMIN_COOKIE = "lsoe_admin_session";
const MAX_AGE_SECONDS = 60 * 60 * 12;

export interface AdminActor {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
}

function getSecret(): string {
  return process.env.AUTH_SECRET || "dev-lsoe-session-secret-replace-in-production";
}

function signAdminToken(actor: AdminActor): string {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS;
  const payload = Buffer.from(JSON.stringify({ ...actor, exp })).toString("base64url");
  const sig = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): AdminActor | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const p = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8")) as Partial<
      AdminActor & { exp: number }
    >;
    if (!p.id || !p.email || !p.role || !p.exp || p.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return {
      id: p.id,
      name: p.name || p.email,
      email: p.email,
      role: p.role === "super" ? "super" : "admin",
    };
  } catch {
    return null;
  }
}

export async function setAdminSessionCookie(actor: AdminActor): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE, signAdminToken(actor), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function getAdminActor(): Promise<AdminActor | null> {
  if (isPhpApiEnabled()) {
    const token = await getPhpToken();
    if (!token) return null;
    const res = await phpFetch<{
      user?: { id: string; email: string; firstName?: string; lastName?: string; isAdmin?: boolean; adminRole?: string };
    }>("auth/me", { token });
    const u = res.data?.user;
    if (!res.ok || !u || !u.isAdmin) return null;
    return {
      id: String(u.id),
      name: `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.email,
      email: u.email,
      role: u.adminRole === "admin" ? "admin" : "super",
    };
  }

  const store = await cookies();
  const token = store.get(ADMIN_COOKIE)?.value;
  if (!token) return null;
  const parsed = verifyAdminToken(token);
  if (!parsed) return null;
  const db = await readAdminDb();
  const match = db.admins.find((a) => a.id === parsed.id && a.active);
  if (!match) return parsed;
  return { id: match.id, name: match.name, email: match.email, role: match.role };
}

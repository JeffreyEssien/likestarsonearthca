import { createHmac, scryptSync, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { mutateDb, readDb, sanitizeUser } from "@/server/db/store";
import type { PublicUser } from "@/server/db/types";

export const SESSION_COOKIE = "lsoe_session";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 14; // 14 days

interface SessionPayload {
  sub: string;
  exp: number;
  name?: string;
  email?: string;
}

function getSecret(): string {
  return process.env.AUTH_SECRET || "dev-lsoe-session-secret-replace-in-production";
}

export function verifyPassword(password: string, storedHash?: string): boolean {
  if (!storedHash || !storedHash.includes(":")) return false;
  const [salt, keyHex] = storedHash.split(":");
  const derived = scryptSync(password, salt, 64);
  const stored = Buffer.from(keyHex, "hex");
  return derived.length === stored.length && timingSafeEqual(derived, stored);
}

export function signSessionToken(
  userId: string,
  meta?: { fullName?: string; email?: string }
): string {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE_SECONDS;
  const data: SessionPayload = {
    sub: userId,
    exp,
    ...(meta?.fullName ? { name: meta.fullName } : {}),
    ...(meta?.email ? { email: meta.email } : {}),
  };
  const payload = Buffer.from(JSON.stringify(data)).toString("base64url");
  const sig = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionPayload(token: string): SessionPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expected = createHmac("sha256", getSecret()).update(payload).digest("base64url");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf-8")) as Partial<SessionPayload>;
    if (!parsed.sub || !parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return {
      sub: parsed.sub,
      exp: parsed.exp,
      name: parsed.name,
      email: parsed.email,
    };
  } catch {
    return null;
  }
}

export function verifySessionToken(token: string): string | null {
  return verifySessionPayload(token)?.sub ?? null;
}

export async function setSessionCookie(
  userId: string,
  meta?: { fullName?: string; email?: string }
): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, signSessionToken(userId, meta), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function clearSessionCookie(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function getCurrentUser(): Promise<PublicUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = verifySessionPayload(token);
  if (!session) return null;

  const db = await readDb();
  const existing = db.users.find((u) => u.id === session.sub);
  if (existing) return sanitizeUser(existing);

  // Rehydrate newly registered user cleanly if a different serverless instance handles the request
  if (!session.email) return null;
  return mutateDb((state) => {
    const byId = state.users.find((u) => u.id === session.sub);
    if (byId) return sanitizeUser(byId);
    const byEmail = state.users.find((u) => u.email.toLowerCase() === session.email!.toLowerCase());
    if (byEmail) return sanitizeUser(byEmail);
    const now = new Date().toISOString();
    const restored = {
      id: session.sub,
      fullName: session.name || session.email!.split("@")[0],
      email: session.email!,
      country: "Canada",
      city: "Bedford",
      province: "Nova Scotia",
      playCredits: 0,
      createdAt: now,
      updatedAt: now,
    };
    state.users.push(restored);
    return sanitizeUser(restored);
  });
}

import { cookies } from "next/headers";

export const PHP_TOKEN_COOKIE = "lsoe_php_token";
const MAX_AGE_SECONDS = 60 * 60 * 24 * 14;

export function getPhpApiBase(): string | null {
  const raw = process.env.LSOE_PHP_API_URL?.trim();
  if (!raw) return null;
  return raw.replace(/\/+$/, "");
}

export function isPhpApiEnabled(): boolean {
  return getPhpApiBase() !== null;
}

export async function getPhpToken(): Promise<string | null> {
  const store = await cookies();
  return store.get(PHP_TOKEN_COOKIE)?.value || null;
}

export async function setPhpTokenCookie(token: string): Promise<void> {
  const store = await cookies();
  store.set(PHP_TOKEN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  });
}

export async function clearPhpTokenCookie(): Promise<void> {
  const store = await cookies();
  store.set(PHP_TOKEN_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

export async function phpFetch<T = Record<string, unknown>>(
  endpoint: string,
  options: { method?: string; body?: unknown; token?: string | null } = {}
): Promise<{ ok: boolean; status: number; data: T | null; error?: string }> {
  const base = getPhpApiBase();
  if (!base) {
    return { ok: false, status: 503, data: null, error: "PHP API URL not configured." };
  }

  const token = options.token !== undefined ? options.token : await getPhpToken();
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const clean = endpoint.replace(/^\/+/, "");
  const res = await fetch(`${base}/${clean}`, {
    method: options.method || "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });

  const text = await res.text();
  let parsed: Record<string, unknown> | null = null;
  try {
    parsed = text ? (JSON.parse(text) as Record<string, unknown>) : null;
  } catch {
    parsed = null;
  }

  if (!res.ok) {
    const err =
      (parsed && typeof parsed.error === "string" && parsed.error) ||
      `Request failed (${res.status})`;
    return { ok: false, status: res.status, data: parsed as T | null, error: err };
  }

  return { ok: true, status: res.status, data: parsed as T };
}

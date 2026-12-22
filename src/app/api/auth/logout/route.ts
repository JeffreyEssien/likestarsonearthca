import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/server/auth/session";
import { clearPhpTokenCookie, isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function POST() {
  if (isPhpApiEnabled()) {
    await phpFetch("auth/logout", { method: "POST" }).catch(() => {});
    await clearPhpTokenCookie();
  }
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}

import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { setSessionCookie } from "@/server/auth/session";
import { getRequestOrigin } from "@/server/auth/requestOrigin";
import { makeId, mutateDb } from "@/server/db/store";

const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";

export async function GET(request: Request) {
  const origin = getRequestOrigin(request);
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

  // Live Google OAuth 2.0 flow when credentials are configured
  if (clientId && clientSecret) {
    const state = randomBytes(16).toString("hex");
    const cookieStore = await cookies();
    cookieStore.set("lsoe_oauth_state", state, {
      httpOnly: true,
      sameSite: "lax",
      secure: origin.startsWith("https://"),
      path: "/",
      maxAge: 600,
    });

    const params = new URLSearchParams({
      client_id: clientId,
      redirect_uri: `${origin}/api/auth/google/callback`,
      response_type: "code",
      scope: "openid email profile",
      state,
      prompt: "select_account",
    });

    return NextResponse.redirect(`${GOOGLE_AUTH_URL}?${params.toString()}`);
  }

  // Fallback preview sign-in (stays on current host — never redirects to old domain)
  const demo = await mutateDb((db) => {
    const existing = db.users.find((u) => u.email.toLowerCase() === "demo@likestarsonearth.ca");
    if (existing) return { id: existing.id, fullName: existing.fullName, email: existing.email };
    const now = new Date().toISOString();
    const created = {
      id: makeId("usr"),
      fullName: "Maya MacLeod",
      email: "demo@likestarsonearth.ca",
      googleId: "google-demo-sub",
      country: "Canada",
      city: "Bedford",
      province: "Nova Scotia",
      playCredits: 3,
      createdAt: now,
      updatedAt: now,
    };
    db.users.push(created);
    return { id: created.id, fullName: created.fullName, email: created.email };
  });

  await setSessionCookie(demo.id, { fullName: demo.fullName, email: demo.email });
  return NextResponse.redirect(`${origin}/dashboard`);
}

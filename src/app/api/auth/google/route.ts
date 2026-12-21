import { randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { setSessionCookie } from "@/server/auth/session";
import { makeId, mutateDb } from "@/server/db/store";

const GOOGLE_AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth";

export async function GET(request: Request) {
  const origin = process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;

  // Live Google OAuth 2.0 flow when credentials are present in .env
  if (clientId && clientSecret) {
    const state = randomBytes(16).toString("hex");
    const cookieStore = await cookies();
    cookieStore.set("lsoe_oauth_state", state, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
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

  // Dev fallback while GOOGLE_CLIENT_ID / GOOGLE_CLIENT_SECRET are not yet configured
  const userId = await mutateDb((db) => {
    const existing = db.users.find((u) => u.email === "jeffrey@likestarsonearth.ca");
    if (existing) return existing.id;
    const now = new Date().toISOString();
    const created = {
      id: makeId("usr"),
      fullName: "Jeffrey Essien",
      email: "jeffrey@likestarsonearth.ca",
      googleId: "google-demo-sub",
      country: "Canada",
      city: "Bedford",
      province: "Nova Scotia",
      playCredits: 0,
      createdAt: now,
      updatedAt: now,
    };
    db.users.push(created);
    return created.id;
  });

  await setSessionCookie(userId);
  return NextResponse.redirect(`${origin}/dashboard`);
}

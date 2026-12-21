import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { setSessionCookie } from "@/server/auth/session";
import { makeId, mutateDb } from "@/server/db/store";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = process.env.NEXT_PUBLIC_APP_URL || url.origin;
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  const cookieStore = await cookies();
  const savedState = cookieStore.get("lsoe_oauth_state")?.value;
  cookieStore.set("lsoe_oauth_state", "", { path: "/", maxAge: 0 });

  if (!code || !state || state !== savedState) {
    return NextResponse.redirect(`${origin}/dashboard?authError=invalid_state`);
  }

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    return NextResponse.redirect(`${origin}/dashboard?authError=oauth_unconfigured`);
  }

  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: `${origin}/api/auth/google/callback`,
        grant_type: "authorization_code",
      }),
    });

    if (!tokenRes.ok) {
      return NextResponse.redirect(`${origin}/dashboard?authError=token_exchange`);
    }

    const tokens = (await tokenRes.json()) as { access_token?: string };
    const profileRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${tokens.access_token}` },
    });
    const profile = (await profileRes.json()) as {
      sub?: string;
      email?: string;
      name?: string;
    };

    if (!profile.email) {
      return NextResponse.redirect(`${origin}/dashboard?authError=missing_email`);
    }

    const email = profile.email.toLowerCase();
    const userId = await mutateDb((db) => {
      const existing = db.users.find(
        (u) => u.googleId === profile.sub || u.email.toLowerCase() === email
      );
      if (existing) {
        existing.googleId = profile.sub || existing.googleId;
        existing.updatedAt = new Date().toISOString();
        return existing.id;
      }
      const now = new Date().toISOString();
      const created = {
        id: makeId("usr"),
        fullName: profile.name || email.split("@")[0],
        email,
        googleId: profile.sub,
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
  } catch {
    return NextResponse.redirect(`${origin}/dashboard?authError=callback_failed`);
  }
}

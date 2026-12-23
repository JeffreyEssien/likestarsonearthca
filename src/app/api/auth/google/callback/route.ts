import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { getRequestOrigin } from "@/server/auth/requestOrigin";
import { setSessionCookie } from "@/server/auth/session";
import { makeId, mutateDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch, setPhpTokenCookie } from "@/server/phpBridge";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origin = getRequestOrigin(request);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");

  const cookieStore = await cookies();
  const savedState = cookieStore.get("lsoe_oauth_state")?.value;
  cookieStore.set("lsoe_oauth_state", "", { path: "/", maxAge: 0 });

  if (!code || !state || state !== savedState) {
    return NextResponse.redirect(`${origin}/dashboard?authError=invalid_state`);
  }

  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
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

    const tokens = (await tokenRes.json()) as { access_token?: string; id_token?: string };

    // Bridge directly into Namecheap MySQL via PHP POST /auth/google when enabled
    if (isPhpApiEnabled() && tokens.id_token) {
      const phpRes = await phpFetch<{ token?: string }>("auth/google", {
        method: "POST",
        body: { credential: tokens.id_token },
        token: null,
      });
      if (phpRes.ok && phpRes.data?.token) {
        await setPhpTokenCookie(phpRes.data.token);
        return NextResponse.redirect(`${origin}/dashboard`);
      }
    }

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
    const user = await mutateDb((db) => {
      const existing = db.users.find(
        (u) => u.googleId === profile.sub || u.email.toLowerCase() === email
      );
      if (existing) {
        existing.googleId = profile.sub || existing.googleId;
        existing.updatedAt = new Date().toISOString();
        return { id: existing.id, fullName: existing.fullName, email: existing.email };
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
      return { id: created.id, fullName: created.fullName, email: created.email };
    });

    await setSessionCookie(user.id, { fullName: user.fullName, email: user.email });
    return NextResponse.redirect(`${origin}/dashboard`);
  } catch {
    return NextResponse.redirect(`${origin}/dashboard?authError=callback_failed`);
  }
}

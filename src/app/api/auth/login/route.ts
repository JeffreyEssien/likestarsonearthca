import { NextResponse } from "next/server";
import { setSessionCookie, verifyPassword } from "@/server/auth/session";
import { readDb, sanitizeUser } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch, setPhpTokenCookie } from "@/server/phpBridge";
import { mapPhpUser, type PhpUser } from "@/server/phpMappers";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = body.email?.trim().toLowerCase();
    const password = body.password || "";

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }

    if (isPhpApiEnabled()) {
      const res = await phpFetch<{ token?: string; user?: PhpUser }>("auth/login", {
        method: "POST",
        body: { email, password },
        token: null,
      });
      if (!res.ok || !res.data?.token || !res.data?.user) {
        return NextResponse.json({ error: res.error || "Invalid email or password." }, { status: res.status || 401 });
      }
      await setPhpTokenCookie(res.data.token);
      return NextResponse.json({ user: mapPhpUser(res.data.user) });
    }

    const db = await readDb();
    const user = db.users.find((u) => u.email.toLowerCase() === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
    }

    await setSessionCookie(user.id, {
      fullName: user.fullName,
      email: user.email,
    });
    return NextResponse.json({ user: sanitizeUser(user) });
  } catch {
    return NextResponse.json({ error: "Unable to sign in." }, { status: 400 });
  }
}

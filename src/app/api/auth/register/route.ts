import { NextResponse } from "next/server";
import { setSessionCookie } from "@/server/auth/session";
import { hashPassword } from "@/server/db/seed";
import { makeId, mutateDb, sanitizeUser } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch, setPhpTokenCookie } from "@/server/phpBridge";
import { mapPhpUser, splitFullName, type PhpUser } from "@/server/phpMappers";
import { sendEmail } from "@/server/services/mailer";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      fullName?: string;
      email?: string;
      password?: string;
      phone?: string;
    };
    const fullName = body.fullName?.trim();
    const email = body.email?.trim().toLowerCase();
    const password = body.password || "";

    if (!fullName || !email || password.length < 8) {
      return NextResponse.json(
        { error: "Full name, valid email, and password (8+ chars) are required." },
        { status: 400 }
      );
    }

    if (isPhpApiEnabled()) {
      const { firstName, lastName } = splitFullName(fullName);
      const res = await phpFetch<{ token?: string; user?: PhpUser }>("auth/register", {
        method: "POST",
        body: { firstName, lastName, email, password, phone: body.phone?.trim() || "" },
        token: null,
      });
      if (!res.ok || !res.data?.token || !res.data?.user) {
        return NextResponse.json({ error: res.error || "Registration failed." }, { status: res.status || 400 });
      }
      await setPhpTokenCookie(res.data.token);
      return NextResponse.json({ user: mapPhpUser(res.data.user) }, { status: 201 });
    }

    const created = await mutateDb((db) => {
      if (db.users.some((u) => u.email.toLowerCase() === email)) {
        return null;
      }
      const now = new Date().toISOString();
      const user = {
        id: makeId("usr"),
        fullName,
        email,
        passwordHash: hashPassword(password),
        phone: body.phone?.trim() || undefined,
        country: "Canada",
        city: "Bedford",
        province: "Nova Scotia",
        playCredits: 0,
        createdAt: now,
        updatedAt: now,
      };
      db.users.push(user);
      return sanitizeUser(user);
    });

    if (!created) {
      return NextResponse.json({ error: "An account with that email already exists." }, { status: 409 });
    }

    await setSessionCookie(created.id, {
      fullName: created.fullName,
      email: created.email,
    });
    await sendEmail({
      to: created.email,
      subject: "Welcome to Like Stars on Earth",
      body: `Hi ${created.fullName}, your Participant Portal account is ready.`,
    });

    return NextResponse.json({ user: created }, { status: 201 });
  } catch (err) {
    console.error("[LSOE Register] Error:", err);
    return NextResponse.json({ error: "Registration failed. Please try again." }, { status: 500 });
  }
}

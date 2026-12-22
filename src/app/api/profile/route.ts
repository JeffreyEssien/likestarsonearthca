import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { mutateDb, sanitizeUser } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";
import { mapPhpUser, type PhpUser } from "@/server/phpMappers";

export async function GET() {
  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ user?: PhpUser }>("auth/me");
    if (!res.ok || !res.data?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json({ user: mapPhpUser(res.data.user) });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
  if (isPhpApiEnabled()) {
    const body = (await request.json()) as Record<string, unknown>;
    const upd = await phpFetch("auth/profile", { method: "PUT", body });
    if (!upd.ok) return NextResponse.json({ error: upd.error || "Unable to update profile." }, { status: upd.status || 400 });
    const me = await phpFetch<{ user?: PhpUser }>("auth/me");
    return NextResponse.json({ user: me.data?.user ? mapPhpUser(me.data.user) : null });
  }

  const current = await getCurrentUser();
  if (!current) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = (await request.json()) as {
      email?: string;
      phone?: string;
      country?: string;
      streetAddress?: string;
      city?: string;
      province?: string;
    };

    const updated = await mutateDb((db) => {
      const user = db.users.find((u) => u.id === current.id);
      if (!user) return null;
      if (body.email?.trim()) user.email = body.email.trim().toLowerCase();
      if (body.phone !== undefined) user.phone = body.phone.trim();
      if (body.country !== undefined) user.country = body.country.trim();
      if (body.streetAddress !== undefined) user.streetAddress = body.streetAddress.trim();
      if (body.city !== undefined) user.city = body.city.trim();
      if (body.province !== undefined) user.province = body.province.trim();
      user.updatedAt = new Date().toISOString();
      return sanitizeUser(user);
    });

    return NextResponse.json({ user: updated });
  } catch {
    return NextResponse.json({ error: "Unable to update profile." }, { status: 400 });
  }
}

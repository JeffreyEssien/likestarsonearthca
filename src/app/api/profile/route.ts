import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { mutateDb, sanitizeUser } from "@/server/db/store";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ user });
}

export async function PATCH(request: Request) {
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

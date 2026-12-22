import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { makeId, mutateDb, readDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";
import { mapPhpRelationships, type PhpUser } from "@/server/phpMappers";

export async function GET() {
  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ user?: PhpUser }>("auth/me");
    if (!res.ok || !res.data?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    return NextResponse.json({ members: mapPhpRelationships(res.data.user.relationships, String(res.data.user.id)) });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await readDb();
  const members = db.familyMembers.filter((m) => m.userId === user.id);
  return NextResponse.json({ members });
}

export async function POST(request: Request) {
  if (isPhpApiEnabled()) {
    const body = (await request.json()) as Record<string, string | undefined>;
    const res = await phpFetch<{ relationship?: Record<string, unknown> }>("auth/relationships", {
      method: "POST",
      body: {
        firstName: body.firstName?.trim() || "",
        lastName: body.lastName?.trim() || "",
        preferredName: body.preferredName?.trim() || "",
        pronouns: body.pronouns?.trim() || "",
        dateOfBirth: body.dob?.trim() || "",
        email: body.email?.trim() || "",
        phone: body.phone?.trim() || "",
        useMyEmail: !body.email?.trim(),
        relationshipType: body.relationship || "Child",
      },
    });
    if (!res.ok || !res.data?.relationship) {
      return NextResponse.json({ error: res.error || "Unable to add family member." }, { status: res.status || 400 });
    }
    const r = res.data.relationship;
    return NextResponse.json({
      member: {
        id: String(r.id),
        relationship: String(r.relationshipType || "Child"),
        firstName: String(r.firstName || ""),
        lastName: String(r.lastName || ""),
        preferredName: String(r.preferredName || "") || undefined,
        pronouns: String(r.pronouns || "") || undefined,
        dob: String(r.dateOfBirth || "") || undefined,
        email: String(r.email || "") || undefined,
        phone: String(r.phone || "") || undefined,
      },
    }, { status: 201 });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = (await request.json()) as {
      relationship?: string;
      firstName?: string;
      lastName?: string;
      preferredName?: string;
      pronouns?: string;
      dob?: string;
      email?: string;
      phone?: string;
    };

    if (!body.relationship || !body.firstName?.trim() || !body.lastName?.trim()) {
      return NextResponse.json(
        { error: "Relationship, first name, and last name are required." },
        { status: 400 }
      );
    }

    const member = await mutateDb((db) => {
      const created = {
        id: makeId("fam"),
        userId: user.id,
        relationship: body.relationship!,
        firstName: body.firstName!.trim(),
        lastName: body.lastName!.trim(),
        preferredName: body.preferredName?.trim() || undefined,
        pronouns: body.pronouns?.trim() || undefined,
        dob: body.dob?.trim() || undefined,
        email: body.email?.trim() || undefined,
        phone: body.phone?.trim() || undefined,
        createdAt: new Date().toISOString(),
      };
      db.familyMembers.push(created);
      return created;
    });

    return NextResponse.json({ member }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to add family member." }, { status: 400 });
  }
}

import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { makeId, mutateDb, readDb } from "@/server/db/store";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await readDb();
  const members = db.familyMembers.filter((m) => m.userId === user.id);
  return NextResponse.json({ members });
}

export async function POST(request: Request) {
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

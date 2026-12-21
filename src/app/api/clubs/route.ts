import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { makeId, mutateDb, readDb } from "@/server/db/store";
import { sendEmail } from "@/server/services/mailer";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await readDb();
  const enrollments = db.clubEnrollments.filter((c) => c.userId === user.id);
  return NextResponse.json({ enrollments });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = (await request.json()) as {
      clubName?: string;
      participantName?: string;
    };
    const clubName = body.clubName?.trim();
    const participantName = body.participantName?.trim() || user.fullName;

    if (!clubName) {
      return NextResponse.json({ error: "Please select a club." }, { status: 400 });
    }

    const joinedDate = new Intl.DateTimeFormat("en-CA", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date());

    const enrollment = await mutateDb((db) => {
      const created = {
        id: makeId("club"),
        userId: user.id,
        clubName,
        participantName,
        joinedDate,
        joinedAt: new Date().toISOString(),
      };
      db.clubEnrollments.push(created);
      return created;
    });

    await sendEmail({
      to: user.email,
      subject: `Club Roster Confirmed: ${clubName}`,
      body: `${participantName} is now on the ${clubName} roster at Like Stars on Earth.`,
    });

    return NextResponse.json({ enrollment }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Unable to join club." }, { status: 400 });
  }
}

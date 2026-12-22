import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { makeId, mutateDb, readDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";
import { sendEmail } from "@/server/services/mailer";

export async function GET() {
  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ clubs?: Array<{ clubName: string; joinedAt: string; participantName?: string }> }>("club/me");
    if (!res.ok) return NextResponse.json({ error: res.error || "Unauthorized" }, { status: res.status || 401 });
    const enrollments = (res.data?.clubs || []).map((c) => ({
      id: encodeURIComponent(c.clubName),
      clubName: c.clubName,
      participantName: c.participantName || "Participant",
      joinedDate: String(c.joinedAt || "").slice(0, 10),
    }));
    return NextResponse.json({ enrollments });
  }
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await readDb();
  const enrollments = db.clubEnrollments.filter((c) => c.userId === user.id);
  return NextResponse.json({ enrollments });
}

export async function POST(request: Request) {
  if (isPhpApiEnabled()) {
    const body = (await request.json()) as { clubName?: string; participantName?: string };
    const res = await phpFetch<{ club?: string; joinedAt?: string; participantName?: string }>("club/join", {
      method: "POST",
      body: { clubName: body.clubName?.trim() || "", participantName: body.participantName?.trim() || "" },
    });
    if (!res.ok) return NextResponse.json({ error: res.error || "Unable to join club." }, { status: res.status || 400 });
    const clubName = res.data?.club || body.clubName?.trim() || "";
    return NextResponse.json({
      enrollment: {
        id: encodeURIComponent(clubName),
        clubName,
        participantName: res.data?.participantName || body.participantName?.trim() || "Participant",
        joinedDate: String(res.data?.joinedAt || "").slice(0, 10),
      },
    }, { status: 201 });
  }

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

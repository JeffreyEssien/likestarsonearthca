import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { makeId, mutateDb, readDb } from "@/server/db/store";
import { sendEmail } from "@/server/services/mailer";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await readDb();
  const docs = db.documents.filter((d) => d.userId === user.id);
  return NextResponse.json({
    waiverStatus: docs.find((d) => d.docType === "liability_waiver")?.status ?? "pending",
    mediaStatus: docs.find((d) => d.docType === "media_release")?.status ?? "pending",
  });
}

export async function POST(request: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = (await request.json()) as {
      docType?: "liability_waiver" | "media_release";
      status?: "accepted" | "declined";
    };

    if (
      (body.docType !== "liability_waiver" && body.docType !== "media_release") ||
      (body.status !== "accepted" && body.status !== "declined")
    ) {
      return NextResponse.json({ error: "Invalid document payload." }, { status: 400 });
    }

    const updated = await mutateDb((db) => {
      const now = new Date().toISOString();
      const existing = db.documents.find(
        (d) => d.userId === user.id && d.docType === body.docType
      );
      if (existing) {
        existing.status = body.status!;
        existing.updatedAt = now;
        return existing;
      }
      const created = {
        id: makeId("doc"),
        userId: user.id,
        docType: body.docType!,
        status: body.status!,
        updatedAt: now,
      };
      db.documents.push(created);
      return created;
    });

    await sendEmail({
      to: user.email,
      subject: `Document Updated: ${body.docType.replace("_", " ")}`,
      body: `Recorded status "${body.status}" for ${body.docType} on ${updated.updatedAt}.`,
    });

    return NextResponse.json({ document: updated });
  } catch {
    return NextResponse.json({ error: "Unable to save document status." }, { status: 400 });
  }
}

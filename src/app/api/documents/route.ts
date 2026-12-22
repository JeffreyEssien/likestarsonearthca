import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { makeId, mutateDb, readDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";
import { sendEmail } from "@/server/services/mailer";

export async function GET() {
  if (isPhpApiEnabled()) {
    const res = await phpFetch<{ waiver?: { status?: string } | null; mediaRelease?: { status?: string } | null }>("documents/status");
    if (!res.ok) return NextResponse.json({ error: "Unauthorized" }, { status: res.status || 401 });
    return NextResponse.json({
      waiverStatus: res.data?.waiver?.status ?? "pending",
      mediaStatus: res.data?.mediaRelease?.status ?? "pending",
    });
  }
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
  if (isPhpApiEnabled()) {
    const body = (await request.json()) as { docType?: "liability_waiver" | "media_release"; status?: "accepted" | "declined" };
    const endpoint = body.docType === "liability_waiver" ? "documents/waiver" : "documents/media-release";
    const today = new Date().toISOString().slice(0, 10);
    const payload =
      body.docType === "liability_waiver" && body.status === "accepted"
        ? { status: "accepted", signature: "Digital Portal Acceptance", signedDate: today }
        : { status: body.status };
    const res = await phpFetch(endpoint, { method: "POST", body: payload });
    if (!res.ok) return NextResponse.json({ error: res.error || "Unable to save document." }, { status: res.status || 400 });
    return NextResponse.json({ document: { docType: body.docType, status: body.status, updatedAt: new Date().toISOString() } });
  }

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

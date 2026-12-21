import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { readDb } from "@/server/db/store";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ user: null });
  }

  const db = await readDb();
  const membership = db.memberships.find((m) => m.userId === user.id && m.status === "active") || null;
  const documents = db.documents.filter((d) => d.userId === user.id);

  return NextResponse.json({
    user,
    membership,
    waiverStatus: documents.find((d) => d.docType === "liability_waiver")?.status ?? "pending",
    mediaStatus: documents.find((d) => d.docType === "media_release")?.status ?? "pending",
  });
}

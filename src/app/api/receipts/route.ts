import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { readDb } from "@/server/db/store";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await readDb();
  const receipts = db.receipts.filter((r) => r.userId === user.id);
  return NextResponse.json({ receipts });
}

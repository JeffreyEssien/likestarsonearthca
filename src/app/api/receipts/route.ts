import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { readDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";
import { mapPhpReceipts } from "@/server/phpMappers";

export async function GET() {
  if (isPhpApiEnabled()) {
    const [purRes, bkgRes] = await Promise.all([
      phpFetch<{ purchases?: Array<Record<string, unknown>> }>("purchases"),
      phpFetch<Array<Record<string, unknown>>>("bookings"),
    ]);
    if (!purRes.ok && !bkgRes.ok) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const receipts = mapPhpReceipts(
      purRes.data?.purchases || [],
      Array.isArray(bkgRes.data) ? bkgRes.data : []
    );
    return NextResponse.json({ receipts });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await readDb();
  const receipts = db.receipts.filter((r) => r.userId === user.id);
  return NextResponse.json({ receipts });
}

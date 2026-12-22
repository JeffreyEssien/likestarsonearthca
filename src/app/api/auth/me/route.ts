import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { readDb } from "@/server/db/store";
import { getPhpToken, isPhpApiEnabled, phpFetch } from "@/server/phpBridge";
import { mapPhpUser, type PhpUser } from "@/server/phpMappers";

export async function GET() {
  if (isPhpApiEnabled()) {
    const token = await getPhpToken();
    if (!token) return NextResponse.json({ user: null });
    const [meRes, purRes, docRes] = await Promise.all([
      phpFetch<{ user?: PhpUser }>("auth/me", { token }),
      phpFetch<{ entitlements?: { bundleVisitsLeft?: number; membershipActive?: boolean; membershipEnd?: string } }>("purchases", { token }),
      phpFetch<{ waiver?: { status?: string } | null; mediaRelease?: { status?: string } | null }>("documents/status", { token }),
    ]);
    if (!meRes.ok || !meRes.data?.user) {
      return NextResponse.json({ user: null });
    }
    const credits = Number(purRes.data?.entitlements?.bundleVisitsLeft || 0);
    const hasMem = Boolean(purRes.data?.entitlements?.membershipActive);
    return NextResponse.json({
      user: mapPhpUser(meRes.data.user, credits),
      membership: hasMem ? { status: "active", planName: "Sensory Play & Exploration Membership" } : null,
      waiverStatus: (docRes.data?.waiver?.status as "pending" | "accepted" | "declined") || "pending",
      mediaStatus: (docRes.data?.mediaRelease?.status as "pending" | "accepted" | "declined") || "pending",
    });
  }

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

import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { mutateDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  if (isPhpApiEnabled()) {
    const res = await phpFetch("club/leave", {
      method: "DELETE",
      body: { clubName: decodeURIComponent(id) },
    });
    if (!res.ok) return NextResponse.json({ error: res.error || "Not found" }, { status: res.status || 400 });
    return NextResponse.json({ ok: true });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const removed = await mutateDb((db) => {
    const idx = db.clubEnrollments.findIndex((c) => c.id === id && c.userId === user.id);
    if (idx === -1) return false;
    db.clubEnrollments.splice(idx, 1);
    return true;
  });

  if (!removed) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

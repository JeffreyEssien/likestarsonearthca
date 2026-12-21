import { NextResponse } from "next/server";
import { getCurrentUser } from "@/server/auth/session";
import { mutateDb } from "@/server/db/store";

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await context.params;
  const removed = await mutateDb((db) => {
    const idx = db.familyMembers.findIndex((m) => m.id === id && m.userId === user.id);
    if (idx === -1) return false;
    db.familyMembers.splice(idx, 1);
    return true;
  });

  if (!removed) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

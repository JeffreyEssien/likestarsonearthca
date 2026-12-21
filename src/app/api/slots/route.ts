import { NextResponse } from "next/server";
import { readDb } from "@/server/db/store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const program = searchParams.get("program");
  const db = await readDb();

  const slots = db.slots
    .filter((s) => (!program || program === "all" ? true : s.programId === program))
    .map((s) => ({
      ...s,
      remaining: Math.max(0, s.capacity - s.bookedCount),
    }));

  return NextResponse.json({ slots });
}

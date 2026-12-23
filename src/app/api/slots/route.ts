import { NextResponse } from "next/server";
import { readDb } from "@/server/db/store";
import { isPhpApiEnabled, phpFetch } from "@/server/phpBridge";

const PROGRAM_MAP: Record<string, string> = {
  "sensory-play": "sensory-play",
  enrichment: "enrichment-club",
  "supported-care": "therapeutic-support",
};

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const program = searchParams.get("program");

  if (isPhpApiEnabled()) {
    const res = await phpFetch<Array<Record<string, unknown>>>("sessions", { token: null });
    if (res.ok && Array.isArray(res.data)) {
      const mapped = res.data
        .map((s) => {
          const prog = PROGRAM_MAP[String(s.program || "sensory-play")] || "sensory-play";
          const capacity = Number(s.spots || 10);
          const remaining = Number(s.spotsLeft ?? capacity);
          return {
            id: String(s.id),
            programId: prog,
            title: String(s.title || "Sensory Session"),
            dateIso: String(s.date || ""),
            dateLabel: String(s.date || ""),
            timeLabel: String(s.time || ""),
            capacity,
            bookedCount: Math.max(0, capacity - remaining),
            remaining,
            basePrice: Number(String(s.price || "25").replace(/[^0-9.]/g, "")) || 25,
          };
        })
        .filter((s) => (!program || program === "all" ? true : s.programId === program));
      return NextResponse.json({ slots: mapped });
    }
  }

  const db = await readDb();
  const slots = db.slots
    .filter((s) => (!program || program === "all" ? true : s.programId === program))
    .map((s) => ({
      ...s,
      remaining: Math.max(0, s.capacity - s.bookedCount),
    }));

  return NextResponse.json({ slots });
}

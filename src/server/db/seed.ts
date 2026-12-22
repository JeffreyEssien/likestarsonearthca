import { scryptSync, randomBytes } from "node:crypto";
import { createDemoClientSeed as buildDemoSeed } from "./demoSeed";
import type { DatabaseState, DbSessionSlot } from "./types";

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function createDemoClientSeed() {
  return buildDemoSeed(hashPassword);
}

function buildInitialSlots(): DbSessionSlot[] {
  const days = [
    { iso: "2026-12-22", label: "Tue 22 Dec 2026" },
    { iso: "2026-12-23", label: "Wed 23 Dec 2026" },
    { iso: "2026-12-24", label: "Thu 24 Dec 2026" },
    { iso: "2026-12-26", label: "Sat 26 Dec 2026" },
    { iso: "2026-12-27", label: "Sun 27 Dec 2026" },
  ];
  const times = ["9:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"];
  const slots: DbSessionSlot[] = [];

  for (const day of days) {
    for (const time of times) {
      slots.push({
        id: `slot-play-${day.iso}-${time.replace(/[^0-9]/g, "")}`,
        programId: "sensory-play",
        title: "Open Sensory Experience",
        dateIso: day.iso,
        dateLabel: day.label,
        timeLabel: time,
        capacity: 6,
        bookedCount: time === "9:00 AM" ? 4 : 2,
        basePrice: 25,
      });
    }
    slots.push({
      id: `slot-club-${day.iso}-1400`,
      programId: "enrichment-club",
      title: "Sensory Story & Reading Club",
      dateIso: day.iso,
      dateLabel: day.label,
      timeLabel: "2:00 PM",
      capacity: 8,
      bookedCount: 5,
      basePrice: 25,
    });
  }
  return slots;
}

export function createSeedState(): DatabaseState {
  const now = new Date().toISOString();
  const demo = createDemoClientSeed();
  return {
    schemaVersion: 2,
    users: [
      demo.user,
      {
        id: "user-demo-1",
        fullName: "Jeffrey Essien",
        email: "jeffrey@likestarsonearth.ca",
        passwordHash: hashPassword("password123"),
        phone: "(902) 412-9400",
        country: "Canada",
        streetAddress: "521-1550 Bedford Highway",
        city: "Bedford",
        province: "Nova Scotia",
        playCredits: 0,
        createdAt: now,
        updatedAt: now,
      },
    ],
    familyMembers: demo.familyMembers,
    slots: buildInitialSlots(),
    bookings: demo.bookings,
    clubEnrollments: demo.clubEnrollments,
    memberships: demo.memberships,
    receipts: demo.receipts,
    documents: demo.documents,
    contactMessages: [],
  };
}

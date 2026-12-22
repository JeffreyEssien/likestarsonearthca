"use client";

import type { AdminOverviewDto } from "./useAdminData";

const OFFICIAL_CLUBS = [
  { name: "Sensory Story & Reading Club", schedule: "Wednesdays · 10:00 AM", cap: 10 },
  { name: "Sensory Beats & Rhythms", schedule: "Saturdays · 3:00 PM", cap: 10 },
  { name: "Sensory Arts & Crafts", schedule: "Saturdays · 11:00 AM", cap: 10 },
  { name: "Lego Sensory Club", schedule: "Saturdays · 1:00 PM", cap: 10 },
  { name: "Neon & Memory Club", schedule: "Fridays · 10:00 AM (Adults & Seniors)", cap: 10 },
];

export function ClubsAdminTab({ clubMembers }: { clubMembers: AdminOverviewDto["clubMembers"] }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {OFFICIAL_CLUBS.map((club) => {
          const members = clubMembers.filter((m) => m.clubName === club.name);
          return (
            <section key={club.name} className="bg-surface border border-outline p-6 flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3 border-b border-outline pb-3">
                <div>
                  <h2 className="font-title text-base font-bold text-primary">{club.name}</h2>
                  <p className="font-body text-xs text-on-surface-variant">{club.schedule}</p>
                </div>
                <span className="px-2.5 py-1 bg-secondary/15 text-secondary font-label text-xs font-bold tabular-nums">
                  {members.length} / {club.cap}
                </span>
              </div>

              {members.length === 0 ? (
                <p className="font-body text-xs text-on-surface-variant">
                  No families enrolled on this roster yet.
                </p>
              ) : (
                <div className="flex flex-col divide-y divide-outline">
                  {members.map((m) => (
                    <div key={m.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                      <div>
                        <p className="font-bold text-primary">{m.participantName}</p>
                        <p className="text-on-surface-variant">{m.guardianName} · {m.email}</p>
                      </div>
                      <span className="text-on-surface-variant tabular-nums">{m.joinedDate}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}

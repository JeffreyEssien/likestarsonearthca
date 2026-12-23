import type { AdminCampaign, CampaignAudience } from "@/lib/adminTypes";
import { phpFetch } from "./phpBridge";

export interface PhpSubscriber {
  id: string;
  name: string;
  email: string;
  subscribed: boolean;
  playCredits: number;
  isMember: boolean;
  inClub: boolean;
}

export async function fetchPhpCampaignState(): Promise<{
  subscribers: PhpSubscriber[];
  campaigns: AdminCampaign[];
  unsubscribedEmails: string[];
}> {
  const [usrRes, purRes, cmpRes] = await Promise.all([
    phpFetch<Array<Record<string, unknown>>>("users"),
    phpFetch<Record<string, unknown>>("purchases/all"),
    phpFetch<{ campaigns?: AdminCampaign[]; unsubscribedEmails?: string[] }>("mail/campaigns"),
  ]);

  const rawUsers = Array.isArray(usrRes.data) ? usrRes.data : [];
  const families = Array.isArray(purRes.data?.families) ? (purRes.data?.families as Array<Record<string, unknown>>) : [];
  const famById = new Map<string, Record<string, unknown>>();
  for (const f of families) famById.set(String(f.id || f.userId || ""), f);

  const campaigns = Array.isArray(cmpRes.data?.campaigns) ? cmpRes.data.campaigns : [];
  const unsubscribedEmails = Array.isArray(cmpRes.data?.unsubscribedEmails) ? cmpRes.data.unsubscribedEmails : [];
  const unsubSet = new Set(unsubscribedEmails.map((e) => e.toLowerCase()));

  const subscribers: PhpSubscriber[] = rawUsers
    .filter((u) => Boolean(u.email))
    .map((u) => {
      const id = String(u.id);
      const fam = famById.get(id);
      const email = String(u.email);
      return {
        id,
        name: `${String(u.firstName || "")} ${String(u.lastName || "")}`.trim() || email,
        email,
        subscribed: !unsubSet.has(email.toLowerCase()),
        playCredits: Number(fam?.bundleLeft || 0),
        isMember: Boolean(fam?.membershipActive),
        inClub: Boolean(fam?.clubName),
      };
    });

  return { subscribers, campaigns, unsubscribedEmails };
}

export function filterPhpAudience(subscribers: PhpSubscriber[], audience: CampaignAudience) {
  return subscribers.filter((s) => {
    if (!s.subscribed) return false;
    if (audience === "members") return s.isMember;
    if (audience === "clubs") return s.inClub;
    if (audience === "credits") return s.playCredits > 0;
    return true;
  });
}

export async function savePhpCampaignState(payload: {
  campaigns?: AdminCampaign[];
  unsubscribedEmails?: string[];
}) {
  return phpFetch("mail/campaigns", { method: "PUT", body: payload });
}

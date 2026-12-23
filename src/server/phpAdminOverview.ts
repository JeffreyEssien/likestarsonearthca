import type { AdminBooking, AdminSession } from "@/lib/adminTypes";
import { phpFetch } from "./phpBridge";

export async function fetchPhpAdminOverview() {
  const [sessRes, bkgRes, usrRes, purRes, mailRes] = await Promise.all([
    phpFetch<Array<Record<string, unknown>>>("sessions"),
    phpFetch<Array<Record<string, unknown>>>("bookings"),
    phpFetch<Array<Record<string, unknown>>>("users"),
    phpFetch<Record<string, unknown>>("purchases/all"),
    phpFetch<{ rows?: Array<Record<string, unknown>> }>("mail/log"),
  ]);

  const rawSessions = Array.isArray(sessRes.data) ? sessRes.data : [];
  const rawBookings = Array.isArray(bkgRes.data) ? bkgRes.data : [];
  const rawUsers = Array.isArray(usrRes.data) ? usrRes.data : [];
  const purData = purRes.data || {};
  const purFamilies = Array.isArray(purData.families) ? (purData.families as Array<Record<string, unknown>>) : [];
  const purList = Array.isArray(purData.purchases) ? (purData.purchases as Array<Record<string, unknown>>) : [];
  const purStats = (purData.stats || {}) as Record<string, unknown>;
  const mailRows = Array.isArray(mailRes.data?.rows) ? mailRes.data.rows : [];

  const famById = new Map<string, Record<string, unknown>>();
  for (const f of purFamilies) famById.set(String(f.id || f.userId || ""), f);

  const sessions: AdminSession[] = rawSessions.map((s) => {
    const rawProg = String(s.program || "sensory-play");
    const program: AdminSession["program"] =
      rawProg === "enrichment" || rawProg === "enrichment-club"
        ? "enrichment-club"
        : rawProg === "supported-care" || rawProg === "therapeutic-support"
          ? "therapeutic-support"
          : "sensory-play";
    return {
      id: String(s.id),
      program,
      title: String(s.title || "Session"),
      description: String(s.description || ""),
      date: String(s.date || ""),
      time: String(s.time || ""),
      endTime: "",
      venue: String(s.venue || "521-1550 Bedford Highway"),
      spots: Number(s.spots || 10),
      booked: Number(s.booked || 0),
      price: String(s.price || "$25"),
      ageGroup: String(s.ageGroup || "All ages"),
      active: s.active !== false,
      lead: "Bedford Studio",
    };
  });

  const bookings: AdminBooking[] = rawBookings.map((b) => {
    const title = String(b.sessionTitle || "Sensory Session");
    const lower = title.toLowerCase();
    const program = lower.includes("club") ? "enrichment-club" : lower.includes("therapy") ? "therapeutic-support" : "sensory-play";
    const pmRaw = String(b.paymentMethod || "card").toLowerCase();
    const paymentMethod: AdminBooking["paymentMethod"] =
      pmRaw === "in_person" || pmRaw === "venue" ? "venue" : pmRaw === "bundle" ? "credit" : pmRaw === "membership" ? "membership" : "card";
    const stRaw = String(b.status || "confirmed").toLowerCase();
    const status: AdminBooking["status"] =
      stRaw === "pending" || stRaw === "completed" || stRaw === "cancelled" ? stRaw : "confirmed";
    return {
      id: String(b.id),
      userId: String(b.userId || ""),
      sessionTitle: title,
      program,
      date: String(b.sessionDate || ""),
      time: "",
      duration: lower.includes("50") ? "50 min" : lower.includes("120") ? "120 min" : "90 min",
      starName: String(b.userName || ""),
      guardianName: String(b.userName || ""),
      email: String(b.userEmail || ""),
      participants: Number(b.participantCount || 1),
      waiverSigned: true,
      paymentMethod,
      status,
      amountPaid: Number(b.amountPaid || 0),
      bookedAt: String(b.bookedAt || ""),
    };
  });

  const people = rawUsers.map((u) => {
    const id = String(u.id);
    const fam = famById.get(id);
    const rels = Array.isArray(u.relationships) ? (u.relationships as Array<Record<string, unknown>>) : [];
    return {
      id,
      fullName: `${String(u.firstName || "")} ${String(u.lastName || "")}`.trim() || String(u.email || ""),
      email: String(u.email || ""),
      phone: String(u.phone || ""),
      city: "Bedford",
      postalCode: "",
      playCredits: Number(fam?.bundleLeft || 0),
      waiverStatus: "pending",
      hasMembership: Boolean(fam?.membershipActive),
      relationships: rels.map((r) => ({
        id: String(r.id),
        firstName: String(r.firstName || ""),
        lastName: String(r.lastName || ""),
        relationship: String(r.relationshipType || "Child"),
      })),
    };
  });

  const clubMembers = purFamilies
    .filter((f) => Boolean(f.clubName))
    .map((f, idx) => ({
      id: `clb_${String(f.id || idx)}`,
      clubName: String(f.clubName || ""),
      participantName: String(f.name || f.email || "Member"),
      guardianName: String(f.name || ""),
      email: String(f.email || ""),
      joinedDate: String(f.joinedAt || "").slice(0, 10),
    }));

  const pendingVenue = bookings.filter((b) => b.paymentMethod === "venue" && b.status === "pending");
  const bookingRevenue = bookings.filter((b) => b.status !== "cancelled").reduce((s, b) => s + b.amountPaid, 0);
  const purchaseRevenue = purList.reduce((s, p) => s + Number(p.amountPaid || 0), 0);
  const creditLeft = Number(purStats.bundleVisitsLeft || 0);

  return {
    metrics: {
      revenueCollected: +(bookingRevenue + purchaseRevenue).toFixed(2),
      paidCount: bookings.filter((b) => b.status === "confirmed" || b.status === "completed").length + purList.length,
      pendingVenueCount: pendingVenue.length,
      pendingVenueTotal: +pendingVenue.reduce((s, b) => s + b.amountPaid, 0).toFixed(2),
      totalBookings: bookings.length,
      activeMemberships: Number(purStats.activeMemberships || 0),
      creditLiabilityCredits: creditLeft,
      creditLiabilityValue: +(creditLeft * 20).toFixed(2),
      activeParticipants: people.length + people.reduce((s, p) => s + p.relationships.length, 0),
      clubRosterCount: Number(purStats.clubMembers || clubMembers.length),
      openPayLinksCount: 0,
      emailsSent: mailRows.length,
      emailsFailed: mailRows.filter((m) => !m.ok).length,
    },
    byProgram: [
      { label: "Open Sensory Play", count: bookings.filter((b) => b.program === "sensory-play").length },
      { label: "Enrichment & Social Clubs", count: bookings.filter((b) => b.program === "enrichment-club").length },
      { label: "Guided Therapy", count: bookings.filter((b) => b.program === "therapeutic-support").length },
    ],
    byLength: ["50", "90", "120"].map((m) => {
      const list = bookings.filter((b) => b.duration.includes(m));
      return { length: `${m} minutes`, count: list.length, revenue: +list.reduce((s, b) => s + b.amountPaid, 0).toFixed(2) };
    }),
    sessions,
    bookings,
    people,
    clubMembers,
    inquiries: [],
  };
}

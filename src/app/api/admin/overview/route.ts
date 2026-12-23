import { NextResponse } from "next/server";
import type { AdminBooking, AdminSession } from "@/lib/adminTypes";
import { getAdminActor } from "@/server/auth/adminAuth";
import { readAdminDb } from "@/server/db/adminStore";
import { readDb } from "@/server/db/store";
import { fetchPhpAdminOverview } from "@/server/phpAdminOverview";
import { isPhpApiEnabled } from "@/server/phpBridge";

export async function GET() {
  const actor = await getAdminActor();
  if (!actor) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (isPhpApiEnabled()) {
    const overview = await fetchPhpAdminOverview();
    return NextResponse.json(overview);
  }

  const [adminDb, appDb] = await Promise.all([readAdminDb(), readDb()]);

  const people = appDb.users.map((u) => {
    const rels = appDb.familyMembers.filter((f) => f.userId === u.id);
    const waiver =
      appDb.documents.find((d) => d.userId === u.id && d.docType === "liability_waiver")?.status ??
      "pending";
    const membership = appDb.memberships.find((m) => m.userId === u.id && m.status === "active");
    return {
      id: u.id,
      fullName: u.fullName,
      email: u.email,
      phone: u.phone || "",
      city: u.city || "Bedford",
      postalCode: u.postalCode || "",
      playCredits: u.playCredits,
      waiverStatus: waiver,
      hasMembership: Boolean(membership),
      relationships: rels,
      createdAt: u.createdAt,
    };
  });

  const bookings: AdminBooking[] = appDb.bookings.map((b) => {
    const waiver = b.userId
      ? appDb.documents.find((d) => d.userId === b.userId && d.docType === "liability_waiver")?.status === "accepted"
      : false;
    const status: AdminBooking["status"] =
      b.status === "cancelled"
        ? "cancelled"
        : b.status === "past"
          ? "completed"
          : b.paymentLabel.toLowerCase().includes("venue")
            ? "pending"
            : "confirmed";
    return {
      id: b.id,
      userId: b.userId,
      sessionTitle: b.title,
      program: b.programId,
      date: b.dateLabel,
      time: b.timeLabel,
      duration: b.durationLabel,
      starName: b.contactName,
      guardianName: b.contactName,
      email: b.contactEmail,
      participants: b.participants,
      waiverSigned: waiver,
      paymentMethod: b.paymentLabel.toLowerCase().includes("venue") ? "venue" : b.paymentMethod,
      status,
      amountPaid: b.total,
      bookedAt: b.createdAt,
    };
  });

  const sessions: AdminSession[] = [
    ...adminDb.sessions,
    ...appDb.slots.map((s) => ({
      id: s.id,
      program: s.programId,
      title: s.title,
      description: "Scheduled studio session from live booking calendar.",
      date: s.dateIso,
      time: s.timeLabel,
      endTime: "",
      venue: "521-1550 Bedford Highway",
      spots: s.capacity,
      booked: s.bookedCount,
      price: `$${s.basePrice}`,
      ageGroup: "All ages",
      active: true,
      lead: "Bedford Studio",
    })),
  ];

  const clubMembers = appDb.clubEnrollments.map((c) => {
    const u = appDb.users.find((x) => x.id === c.userId);
    return {
      id: c.id,
      clubName: c.clubName,
      participantName: c.participantName,
      guardianName: u?.fullName || "Family Member",
      email: u?.email || "",
      joinedDate: c.joinedDate,
    };
  });

  const pendingVenue = bookings.filter((b) => b.paymentMethod === "venue" && b.status === "pending");
  const totalRevenue = +appDb.receipts.reduce((sum, r) => sum + r.total, 0).toFixed(2);
  const totalCredits = appDb.users.reduce((sum, u) => sum + u.playCredits, 0);
  const activeMemberships = appDb.memberships.filter((m) => m.status === "active").length;

  const byProgram = [
    { label: "Open Sensory Play", count: bookings.filter((b) => b.program === "sensory-play").length },
    { label: "Enrichment & Social Clubs", count: bookings.filter((b) => b.program === "enrichment-club").length },
    { label: "Guided Therapy", count: bookings.filter((b) => b.program === "therapeutic-support").length },
  ];

  const lengthBuckets = ["50 min", "90 min", "120 min"].map((len) => {
    const matched = bookings.filter((b) => b.duration.toLowerCase().includes(len.split(" ")[0]));
    return {
      length: `${len.split(" ")[0]} minutes`,
      count: matched.length,
      revenue: +matched.reduce((s, b) => s + b.amountPaid, 0).toFixed(2),
    };
  });

  return NextResponse.json({
    metrics: {
      revenueCollected: totalRevenue,
      paidCount: appDb.receipts.length,
      pendingVenueCount: pendingVenue.length,
      pendingVenueTotal: +pendingVenue.reduce((s, b) => s + b.amountPaid, 0).toFixed(2),
      totalBookings: bookings.length,
      activeMemberships,
      creditLiabilityCredits: totalCredits,
      creditLiabilityValue: totalCredits * (adminDb.settings.bundlePrice / 10),
      activeParticipants: people.length + appDb.familyMembers.length,
      clubRosterCount: clubMembers.length,
      openPayLinksCount: adminDb.payLinks.filter((p) => p.status === "open").length,
      emailsSent: adminDb.mailLog.length,
      emailsFailed: adminDb.mailLog.filter((m) => !m.ok).length,
    },
    byProgram,
    byLength: lengthBuckets,
    sessions,
    bookings,
    people,
    clubMembers,
    inquiries: appDb.contactMessages,
  });
}

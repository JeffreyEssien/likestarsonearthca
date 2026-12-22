import type { DbBooking, DbFamilyMember, PublicUser } from "./db/types";

export interface PhpRelationship {
  id: string;
  firstName: string;
  lastName: string;
  preferredName?: string;
  pronouns?: string;
  dateOfBirth?: string;
  email?: string;
  phone?: string;
  relationshipType: string;
}

export interface PhpUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone?: string;
  country?: string;
  streetAddress?: string;
  city?: string;
  province?: string;
  postalCode?: string;
  relationships?: PhpRelationship[];
}

export function splitFullName(fullName: string): { firstName: string; lastName: string } {
  const cleaned = fullName.trim().replace(/\s+/g, " ");
  const parts = cleaned.split(" ");
  if (parts.length === 1) return { firstName: parts[0], lastName: "Member" };
  return { firstName: parts[0], lastName: parts.slice(1).join(" ") };
}

export function mapPhpUser(u: PhpUser, playCredits = 0): PublicUser {
  const now = new Date().toISOString();
  return {
    id: String(u.id),
    fullName: `${u.firstName || ""} ${u.lastName || ""}`.trim() || u.email,
    email: u.email,
    phone: u.phone || undefined,
    country: u.country || "Canada",
    streetAddress: u.streetAddress || undefined,
    city: u.city || "Bedford",
    province: u.province || "Nova Scotia",
    postalCode: u.postalCode || undefined,
    playCredits,
    createdAt: now,
    updatedAt: now,
  };
}

export function mapPhpRelationships(
  rels: PhpRelationship[] = [],
  userId: string
): DbFamilyMember[] {
  const now = new Date().toISOString();
  return rels.map((r) => ({
    id: String(r.id),
    userId,
    relationship: r.relationshipType || "Child",
    firstName: r.firstName,
    lastName: r.lastName,
    preferredName: r.preferredName || undefined,
    pronouns: r.pronouns || undefined,
    dob: r.dateOfBirth || undefined,
    email: r.email || undefined,
    phone: r.phone || undefined,
    createdAt: now,
  }));
}

export function mapPhpBookings(rows: Array<Record<string, unknown>> = []): DbBooking[] {
  return rows.map((b) => {
    const statusRaw = String(b.status || "confirmed");
    const status: DbBooking["status"] =
      statusRaw === "cancelled"
        ? "cancelled"
        : statusRaw === "completed"
          ? "past"
          : "current";
    const amount = Number(b.amountPaid || 0);
    const methodRaw = String(b.paymentMethod || "card");
    const paymentLabel =
      methodRaw === "membership"
        ? "Covered by Membership"
        : methodRaw === "bundle"
          ? "Paid via Play Credit"
          : amount > 0
            ? `$${amount.toFixed(2)} CAD`
            : "Confirmed";
    return {
      id: String(b.id),
      userId: String(b.userId || ""),
      slotId: String(b.sessionId || ""),
      programId: "sensory-play",
      title: String(b.sessionTitle || "Sensory Session"),
      durationLabel: "90 min",
      dateLabel: String(b.sessionDate || ""),
      timeLabel: "",
      participants: Number(b.participantCount || 1),
      contactName: String(b.userName || ""),
      contactEmail: String(b.userEmail || ""),
      sensoryNotes: String(b.specialNeeds || "") || undefined,
      subtotal: amount,
      discount: 0,
      hst: 0,
      total: amount,
      paymentMethod: methodRaw === "membership" ? "membership" : methodRaw === "bundle" ? "credit" : "card",
      paymentLabel,
      status,
      createdAt: String(b.bookedAt || new Date().toISOString()),
    };
  });
}

export function mapPhpReceipts(
  purchases: Array<Record<string, unknown>> = [],
  bookings: Array<Record<string, unknown>> = []
) {
  const fromPurchases = purchases.map((p) => {
    const amt = Number(p.amountPaid || 0);
    const kind = String(p.kind || "bundle");
    return {
      id: `PUR-${String(p.id)}`,
      item: kind === "membership" ? "Sensory Play & Exploration Membership" : "10-Visit Sensory Play Bundle",
      amount: `$${amt.toFixed(2)} CAD`,
      date: String(p.createdAt || "").slice(0, 10),
      method: "Clover Card",
    };
  });
  const fromBookings = bookings
    .filter((b) => Number(b.amountPaid || 0) > 0)
    .map((b) => ({
      id: `BKG-${String(b.id)}`,
      item: String(b.sessionTitle || "Sensory Session"),
      amount: `$${Number(b.amountPaid || 0).toFixed(2)} CAD`,
      date: String(b.sessionDate || String(b.bookedAt || "").slice(0, 10)),
      method: String(b.paymentMethod || "Clover Card"),
    }));
  return [...fromPurchases, ...fromBookings];
}

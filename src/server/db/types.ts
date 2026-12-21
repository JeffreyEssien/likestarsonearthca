export interface DbUser {
  id: string;
  fullName: string;
  email: string;
  passwordHash?: string;
  googleId?: string;
  phone?: string;
  country: string;
  streetAddress?: string;
  city: string;
  province: string;
  postalCode?: string;
  playCredits: number;
  createdAt: string;
  updatedAt: string;
}

export type PublicUser = Omit<DbUser, "passwordHash">;

export interface DbFamilyMember {
  id: string;
  userId: string;
  relationship: string;
  firstName: string;
  lastName: string;
  preferredName?: string;
  pronouns?: string;
  dob?: string;
  email?: string;
  phone?: string;
  createdAt: string;
}

export interface DbSessionSlot {
  id: string;
  programId: "sensory-play" | "enrichment-club" | "therapeutic-support";
  title: string;
  dateIso: string;
  dateLabel: string;
  timeLabel: string;
  capacity: number;
  bookedCount: number;
  basePrice: number;
}

export interface DbBooking {
  id: string;
  userId?: string;
  slotId?: string;
  programId: string;
  title: string;
  durationLabel: string;
  dateLabel: string;
  timeLabel: string;
  participants: number;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  sensoryNotes?: string;
  subtotal: number;
  discount: number;
  hst: number;
  total: number;
  paymentMethod: "card" | "credit" | "membership" | "clinician";
  paymentLabel: string;
  status: "current" | "past" | "cancelled";
  createdAt: string;
}

export interface DbClubEnrollment {
  id: string;
  userId: string;
  clubName: string;
  participantName: string;
  joinedDate: string;
  joinedAt: string;
}

export interface DbMembership {
  id: string;
  userId: string;
  planName: string;
  status: "active" | "paused" | "cancelled";
  quantity: number;
  biweeklyPrice: number;
  whoFor?: string;
  starName?: string;
  startedAt: string;
}

export interface DbReceipt {
  id: string;
  userId?: string;
  transactionId: string;
  item: string;
  subtotal: number;
  hst: number;
  total: number;
  amount: string;
  date: string;
  method: string;
  createdAt: string;
}

export interface DbDocumentConsent {
  id: string;
  userId: string;
  docType: "liability_waiver" | "media_release";
  status: "pending" | "accepted" | "declined";
  updatedAt: string;
}

export interface DbContactMessage {
  id: string;
  topic: string;
  name: string;
  participantName?: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
}

export interface DatabaseState {
  schemaVersion: number;
  users: DbUser[];
  familyMembers: DbFamilyMember[];
  slots: DbSessionSlot[];
  bookings: DbBooking[];
  clubEnrollments: DbClubEnrollment[];
  memberships: DbMembership[];
  receipts: DbReceipt[];
  documents: DbDocumentConsent[];
  contactMessages: DbContactMessage[];
}

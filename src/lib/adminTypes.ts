import type { CmsMediaItem, SiteContent } from "./siteContentTypes";

export type AdminRole = "super" | "admin";

export type AdminTabId =
  | "home"
  | "times"
  | "bookings"
  | "people"
  | "credits"
  | "paylinks"
  | "promos"
  | "clubs"
  | "marketing"
  | "content"
  | "website"
  | "mail"
  | "access"
  | "audit"
  | "reports";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  lastLogin: string;
  invitedBy: string;
  active: boolean;
}

export interface AdminInvite {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  invitedBy: string;
  createdAt: string;
}

export interface AdminSession {
  id: string;
  program: "sensory-play" | "enrichment-club" | "therapeutic-support";
  title: string;
  description: string;
  date: string;
  time: string;
  endTime: string;
  venue: string;
  spots: number;
  booked: number;
  price: string;
  ageGroup: string;
  active: boolean;
  lead?: string;
}

export interface AdminBooking {
  id: string;
  userId?: string;
  sessionTitle: string;
  program: string;
  date: string;
  time: string;
  duration: string;
  starName: string;
  guardianName: string;
  email: string;
  participants: number;
  waiverSigned: boolean;
  paymentMethod: "card" | "venue" | "credit" | "membership" | "pay_link" | "clinician";
  status: "pending" | "confirmed" | "completed" | "cancelled";
  amountPaid: number;
  bookedAt: string;
}

export interface AdminPromoCode {
  id: string;
  code: string;
  discountType: "percent" | "fixed";
  discountValue: number;
  description: string;
  uses: number;
  active: boolean;
  createdAt: string;
}

export interface AdminPayLink {
  id: string;
  token: string;
  name: string;
  email: string;
  sessionTitle: string;
  sessionDate: string;
  participants: number;
  amount: number;
  status: "open" | "paid" | "released";
  dueAt: string;
  createdAt: string;
}

export interface AdminCreditLedgerEntry {
  id: string;
  userId: string;
  userName: string;
  kind: "bundle" | "membership" | "club" | "adjustment";
  action: "purchase" | "used" | "restored" | "adjusted" | "join";
  delta: number;
  balanceAfter?: number;
  note: string;
  createdAt: string;
}

export interface AdminSiteSettings {
  hstRate: number;
  siblingDiscount: number;
  playPrices: { "50": number; "90": number; "120": number };
  clubPrices: {
    afterSchoolDay: number;
    afterSchoolMonth: number;
    story: number;
    beats: number;
    arts: number;
    lego: number;
    neon: number;
  };
  bundlePrice: number;
  membershipPrice: number;
}

export interface AdminMailLogEntry {
  id: string;
  kind: string;
  recipient: string;
  subject: string;
  ok: boolean;
  error: string;
  createdAt: string;
}

export interface AdminAuditEntry {
  id: string;
  when: string;
  actor: string;
  actorRole: string;
  category: "money" | "access" | "record" | "data";
  action: string;
  target: string;
  detail: string;
  source: string;
}

export interface CampaignCtaLink {
  label: string;
  url: string;
  tone: "primary" | "gold" | "coral" | "secondary";
}

export type CampaignAudience = "all" | "members" | "clubs" | "credits";

export interface AdminCampaign {
  id: string;
  subject: string;
  previewText: string;
  headline: string;
  body: string;
  heroImageUrl: string;
  heroImageAlt: string;
  heroImageLink: string;
  links: CampaignCtaLink[];
  audience: CampaignAudience;
  status: "draft" | "sent";
  recipientCount: number;
  deliveredCount: number;
  provider: string;
  sentAt?: string;
  updatedAt: string;
}

export interface AdminDatabaseState {
  sessions: AdminSession[];
  promos: AdminPromoCode[];
  payLinks: AdminPayLink[];
  ledger: AdminCreditLedgerEntry[];
  settings: AdminSiteSettings;
  mailLog: AdminMailLogEntry[];
  auditLog: AdminAuditEntry[];
  admins: Array<AdminUser & { passwordHash: string }>;
  invites: AdminInvite[];
  campaigns: AdminCampaign[];
  unsubscribedEmails: string[];
  siteContent?: Partial<SiteContent>;
  mediaLibrary?: CmsMediaItem[];
}

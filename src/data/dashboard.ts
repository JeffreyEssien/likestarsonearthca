export type DashboardTabId =
  | "overview"
  | "bookings"
  | "profile"
  | "family"
  | "clubs"
  | "membership"
  | "documents"
  | "receipts";

export interface PortalBooking {
  id: string;
  title: string;
  date: string;
  time: string;
  participant: string;
  status: "current" | "past";
  paymentLabel: string;
}

export interface FamilyMember {
  id: string;
  relationship: string;
  firstName: string;
  lastName: string;
  preferredName?: string;
  pronouns?: string;
  dob?: string;
  email?: string;
  phone?: string;
}

export interface ClubEnrollment {
  id: string;
  clubName: string;
  participantName: string;
  joinedDate: string;
}

export interface PurchaseRecord {
  id: string;
  item: string;
  amount: string;
  date: string;
  method: string;
}

export const RELATIONSHIPS = [
  "Carer", "Co-Parent", "Child", "Father", "Friend", "Grandchild",
  "Grandparent", "Guardian", "Mother", "Nanny", "Parent", "Sibling",
  "Spouse", "Step-Child", "Step-Parent", "Client", "Other",
];

export const CANADIAN_PROVINCES = [
  "British Columbia", "Alberta", "Saskatchewan", "Manitoba", "Ontario",
  "Quebec", "Nova Scotia", "New Brunswick", "Newfoundland and Labrador",
  "Prince Edward Island", "Northwest Territories", "Nunavut", "Yukon",
];

export const COUNTRIES = [
  "Canada", "United States", "United Kingdom", "Australia", "Nigeria",
  "India", "Ireland", "France", "Germany", "Other",
];

export const DASHBOARD_CLUB_OPTIONS = [
  "Sensory Story & Reading Club",
  "Sensory Beats & Rhythms",
  "Sensory Arts & Crafts",
  "Lego Sensory Club",
  "Neon & Memory Club",
];

export const CREDIT_PRICE_CARDS = [
  {
    title: "50 minutes",
    price: "$18",
    note: "A focused visit, great for a quick sensory reset.",
    popular: false,
  },
  {
    title: "90 minutes · standard visit",
    price: "$25",
    note: "Our most popular open play length. Plenty of time to explore.",
    popular: true,
  },
  {
    title: "120 minutes",
    price: "$32",
    note: "Extra time for participants who love to settle in.",
    popular: false,
  },
];

export const WAIVER_SECTIONS = [
  {
    heading: "ASSUMPTION OF RISK",
    body: "Participation in sensory play, movement equipment, and club activities with Like Stars on Earth (Sensory Centre) Inc. (\"LSOE\") involves physical movement and shared-space interaction. You voluntarily assume all ordinary risks associated with participation.",
  },
  {
    heading: "RELEASE, WAIVER OF LIABILITY, AND COVENANT NOT TO SUE",
    body: "You release and hold harmless LSOE, its directors, employees, facilitators, and clinicians from claims arising out of ordinary negligence during participation or use of the Bedford studio.",
  },
  {
    heading: "INDEMNIFICATION & MEDICAL CARE",
    body: "You agree to indemnify LSOE for claims brought on behalf of your registered STAR and authorize emergency medical assistance if required during a visit.",
  },
  {
    heading: "SUPERVISION & ILLNESS POLICY",
    body: "Caregivers remain on-site with their STAR during Sensory Play unless drop-off is explicitly allowed in writing. Please reschedule if anyone in your household has a fever or communicable illness.",
  },
  {
    heading: "POLICIES, FEES & GOVERNING LAW",
    body: "Outdoor shoes come off at check-in; clean grip or regular socks are worn inside. Cancel 24+ hours ahead for automatic credit return or Clover refund. Governed by the laws of the Province of Nova Scotia.",
  },
];

export const MEDIA_CONSENT_TEXT =
  "Optional consent: By accepting, you grant Like Stars on Earth (Sensory Centre) Inc. permission to capture occasional non-identifying or pre-approved studio photos/video for educational and community outreach materials. Declining has zero impact on participation, and consent may be withdrawn anytime by emailing hello@likestarsonearth.ca.";

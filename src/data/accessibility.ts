import type { CardTone } from "@/components/ui/ColorFeatureCard";

export type PolicyTabId = "accessibility" | "guidelines" | "privacy";

export interface CommitmentPillar {
  tabId: PolicyTabId;
  title: string;
  description: string;
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  tone: CardTone;
}

export const COMMITMENT_PILLARS: CommitmentPillar[] = [
  {
    tabId: "accessibility",
    title: "accessibility",
    description:
      "Dimmable warm lighting, acoustic baffling, step-free entry, and a strict scent-free policy across every room.",
    ctaLabel: "View Accommodations",
    imageSrc: "/images/image_2.png",
    imageAlt: "Warm dimmable lighting inside sensory studio",
    tone: "gold",
  },
  {
    tabId: "guidelines",
    title: "shared space guidelines",
    description:
      "Non-slip socks required, nut-free snack zone, 24-hour symptom-free illness policy, and caregiver-on-site supervision.",
    ctaLabel: "View Guidelines",
    imageSrc: "/images/image_3.png",
    imageAlt: "Clean organized sensory club room",
    tone: "coral",
  },
  {
    tabId: "privacy",
    title: "privacy & pipeda",
    description:
      "Canadian PIPEDA-compliant family records, encrypted intake notes, and zero third-party data sharing.",
    ctaLabel: "View Privacy Policy",
    imageSrc: "/images/image_1.png",
    imageAlt: "Parent and child smiling in sunlit studio",
    tone: "teal",
  },
];

export interface PolicyTabContent {
  id: PolicyTabId;
  tabLabel: string;
  heading: string;
  items: { title: string; body: string }[];
}

export const POLICY_TABS: PolicyTabContent[] = [
  {
    id: "accessibility",
    tabLabel: "Accessibility",
    heading: "sensory & physical accessibility",
    items: [
      {
        title: "Lighting & Acoustics",
        body: "No fluorescent bulbs or sudden background music. Rooms use warm dimmable lamps and soft acoustic panels.",
      },
      {
        title: "Mobility & Washrooms",
        body: "Ground-level step-free entry from Bedford Highway, wide turning corridors, and an accessible family washroom.",
      },
      {
        title: "Scent-Free Studio",
        body: "Please avoid perfumes, colognes, and strongly scented lotions before arriving for any session.",
      },
      {
        title: "Quiet Reset Room",
        body: "Every booking includes access to a low-stimulus reset corner with noise-reducing headphones and weighted blankets.",
      },
    ],
  },
  {
    id: "guidelines",
    tabLabel: "Shared Space Guidelines",
    heading: "shared space guidelines",
    items: [
      {
        title: "Footwear & Non-Slip Socks",
        body: "Outdoor shoes stay in the entry cubbies. Non-slip grip socks are required in sensory play zones for all children and caregivers.",
      },
      {
        title: "Nut-Free Food Policy",
        body: "Snacks and water bottles are welcome in the designated café nook only. All foods brought inside must be strictly nut-free.",
      },
      {
        title: "24-Hour Illness Policy",
        body: "If anyone in your household has a fever or contagious symptoms, please reschedule at least 24 hours ahead at no charge.",
      },
      {
        title: "Safety & Supervision",
        body: "Caregivers remain on-site during Sensory Play. Facilitators support room flow and sanitize tactile items between every group.",
      },
    ],
  },
  {
    id: "privacy",
    tabLabel: "Privacy Policy (PIPEDA)",
    heading: "privacy & pipeda compliance",
    items: [
      {
        title: "Canadian Data Residency",
        body: "All intake notes, sensory profiles, and booking records are stored in Canada under federal PIPEDA standards.",
      },
      {
        title: "Need-to-Know Access",
        body: "Only the Bedford facilitator or clinician assigned to your session can view your child's sensory preferences.",
      },
      {
        title: "Zero Third-Party Sharing",
        body: "We never sell, rent, or share family contact details or clinical notes with external advertisers or brokers.",
      },
      {
        title: "Right to Delete",
        body: "Email hello@likestarsonearth.ca at any time to export or permanently delete your family profile.",
      },
    ],
  },
];

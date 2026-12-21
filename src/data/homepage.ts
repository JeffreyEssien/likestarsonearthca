import type { CardTone } from "@/components/ui/ColorFeatureCard";

export const HERO_SLIDES = [
  {
    eyebrow: "Inclusive sensory experiences for all ages and abilities",
    heading: "every star experiences the world differently.",
    subcopy:
      "Calming, engaging sensory spaces for exploration, connection and growth.",
    primaryCta: { label: "Book", href: "/book" },
    secondaryCta: { label: "Our story", href: "/our-story" },
    imageSrc: "/images/image_1.png",
    imageAlt: "Parent and child smiling together in a sunlit sensory play studio",
    tags: [] as string[],
  },
  {
    eyebrow: "Play. Clubs. Guided therapy.",
    heading: "a place made for how your star feels the world.",
    subcopy:
      "Open sensory play, small enrichment clubs, and guided therapy in the same calm environment. Built for children, adults, and seniors.",
    primaryCta: { label: "Book a visit", href: "/book" },
    secondaryCta: { label: "Programs", href: "/programs" },
    imageSrc: "/images/image_3.png",
    imageAlt: "Calm sensory enrichment club and play space in Bedford, NS",
    tags: ["Inclusive", "Sensory", "Therapeutic"],
  },
];

export interface HomeProgramItem {
  title: string;
  price: string;
  description: string;
  bullets: string[];
  bookHref: string;
  detailsHref: string;
  imageSrc: string;
  imageAlt: string;
  tone: CardTone;
}

export const HOME_PROGRAMS: HomeProgramItem[] = [
  {
    title: "sensory play",
    price: "From $18",
    description:
      "Open play sessions that adapt to calm, movement, or social time. Caregivers stay with their STAR.",
    bullets: [
      "Parent and child play",
      "Adult sensory sessions",
      "Soft play",
      "Interactive sensory play",
      "Calm zones",
    ],
    bookHref: "/book?program=sensory-play",
    detailsHref: "/programs/sensory-play",
    imageSrc: "/images/image_1.png",
    imageAlt: "Open sensory play studio in Bedford",
    tone: "gold",
  },
  {
    title: "enrichment and social club",
    price: "From $25",
    description:
      "Small clubs for story, art, Lego, music, and after-school time in a flexible sensory space.",
    bullets: [
      "Sensory Story and Reading Club",
      "Sensory Art and Crafts",
      "Lego Sensory Club",
      "Neon and Memory Club",
      "Sensory Beats and Rhythm Club",
      "Little Glow Sensory Club",
    ],
    bookHref: "/book?program=enrichment-club",
    detailsHref: "/programs/enrichment-club",
    imageSrc: "/images/image_3.png",
    imageAlt: "Small-group enrichment club session",
    tone: "coral",
  },
  {
    title: "guided therapy",
    price: "Priced with your clinician",
    description:
      "Occupational therapy, counselling, and speech support in the same sensory environment. Booked separately from open play.",
    bullets: [
      "Sensory processing and fine motor",
      "Counselling",
      "Strength, balance, and movement",
      "Speech and communication",
      "Family coaching",
    ],
    bookHref: "/book?program=therapeutic-support",
    detailsHref: "/programs/therapeutic-support",
    imageSrc: "/images/image_4.png",
    imageAlt: "Clinician-guided sensory therapy session",
    tone: "teal",
  },
];

export const VISIT_STEPS = [
  {
    num: "01",
    title: "Book online",
    body: "Reserve a 50, 90, or 120 minute visit. Timed entry keeps the centre sensory friendly.",
  },
  {
    num: "02",
    title: "Arrive together",
    body: "Check in at Bedford Highway. Staff greet you and show you the rooms. Outdoor shoes come off.",
  },
  {
    num: "03",
    title: "Explore at your pace",
    body: "There is no set route. Stay in one zone or move between them.",
  },
  {
    num: "04",
    title: "Ask for help anytime",
    body: "Our team is nearby if you want a suggestion or a quieter corner.",
  },
];

export const BELONG_PILLARS = [
  "Free mind",
  "Free body",
  "Free to become",
  "Free choice",
];

export type QuickCategory = "All" | "Play" | "Clubs" | "Therapy";

export interface QuickProgramPreview {
  available: boolean;
  tag: string;
  title: string;
  desc: string;
  price: string;
  openings: number;
  bookingSlug: string;
}

export const QUICK_PROGRAMS: Record<QuickCategory, QuickProgramPreview> = {
  All: {
    available: true,
    tag: "Play",
    title: "Open Sensory Experience",
    desc: "Self-paced sensory play across our tactile, movement, and calm zones.",
    price: "From $18",
    openings: 1,
    bookingSlug: "sensory-play",
  },
  Play: {
    available: true,
    tag: "Play",
    title: "Open Sensory Experience",
    desc: "50, 90, or 120-minute open play. Two or more from the same household save 10%.",
    price: "From $18",
    openings: 2,
    bookingSlug: "sensory-play",
  },
  Clubs: {
    available: true,
    tag: "Clubs",
    title: "Sensory Story & Reading Club",
    desc: "Small weekly club in a calm, flexible sensory space. Join a club roster first.",
    price: "From $25",
    openings: 3,
    bookingSlug: "enrichment-club",
  },
  Therapy: {
    available: false,
    tag: "Therapy",
    title: "Guided Therapy",
    desc: "No upcoming times for this program yet.",
    price: "Priced with your clinician",
    openings: 0,
    bookingSlug: "therapeutic-support",
  },
};

export const QUICK_DAYS = [
  { label: "Tue 22", full: "Tue 22 Dec" },
  { label: "Wed 23", full: "Wed 23 Dec" },
  { label: "Thu 24", full: "Thu 24 Dec" },
  { label: "Sat 26", full: "Sat 26 Dec" },
  { label: "Sun 27", full: "Sun 27 Dec" },
];

export const QUICK_TIMES = [
  { label: "09:00", range: "9:00 AM – 11:00 AM" },
  { label: "11:30", range: "11:30 AM – 1:30 PM" },
  { label: "14:00", range: "2:00 PM – 4:00 PM" },
];

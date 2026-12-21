export type BookingProgramId =
  | "sensory-play"
  | "enrichment-club"
  | "therapeutic-support";

export interface BookingProgramOption {
  id: BookingProgramId;
  name: string;
  sessionTitle: string;
  subtitle: string;
  openings: number;
  imageSrc: string;
  imageAlt: string;
}

export const BOOKING_PROGRAMS: BookingProgramOption[] = [
  {
    id: "sensory-play",
    name: "Sensory Play",
    sessionTitle: "Open Sensory Experience",
    subtitle: "From $18 + HST · 50, 90, or 120 min",
    openings: 2,
    imageSrc: "/images/image_1.png",
    imageAlt: "Open sensory play room",
  },
  {
    id: "enrichment-club",
    name: "Enrichment and Social Club",
    sessionTitle: "Sensory Story & Reading Club",
    subtitle: "From $25 / session · Weekly clubs",
    openings: 3,
    imageSrc: "/images/image_3.png",
    imageAlt: "Small-group sensory enrichment club",
  },
  {
    id: "therapeutic-support",
    name: "Guided Therapy",
    sessionTitle: "1:1 Therapeutic Support",
    subtitle: "Priced with your clinician",
    openings: 0,
    imageSrc: "/images/image_4.png",
    imageAlt: "Guided therapy suite",
  },
];

export const PLAY_DURATIONS = [
  { label: "50 min", price: 18 },
  { label: "90 min", price: 25, popular: true },
  { label: "120 min", price: 32 },
] as const;

export const BOOKING_DAYS = [
  { short: "Tue 22", full: "Tue 22 Dec 2026" },
  { short: "Wed 23", full: "Wed 23 Dec 2026" },
  { short: "Thu 24", full: "Thu 24 Dec 2026" },
  { short: "Sat 26", full: "Sat 26 Dec 2026" },
  { short: "Sun 27", full: "Sun 27 Dec 2026" },
];

export const BOOKING_SLOTS = ["9:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"];

export const PARTICIPANT_COUNTS = [
  { count: 1, label: "1 participant" },
  { count: 2, label: "2 from same household (10% off)" },
  { count: 3, label: "3 from same household (10% off)" },
];

export const BEFORE_ARRIVE_ITEMS = [
  {
    title: "Timed entry for low stimulation",
    imageSrc: "/images/image_2.png",
    imageAlt: "Quiet regulation corner with soft lighting",
  },
  {
    title: "Outdoor shoes off — grip or regular socks",
    imageSrc: "/images/image_3.png",
    imageAlt: "Clean sensory play studio floor",
  },
  {
    title: "Sensory-trained staff nearby",
    imageSrc: "/images/image_5.png",
    imageAlt: "Sensory facilitator welcoming a family",
  },
];

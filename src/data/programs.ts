export interface ProgramDetail {
  id: string;
  title: string;
  meta: string;
  description: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
  detailsHref: string;
  imageSrc: string;
  imageAlt: string;
  imageSide: "left" | "right";
  bgClass: string;
  textClass: string;
}

export const PROGRAM_SECTIONS: ProgramDetail[] = [
  {
    id: "sensory-play",
    title: "sensory play",
    meta: "From $18 + HST · 50, 90, or 120-minute sessions",
    description:
      "Open play sessions that adapt to calm, movement, or social time. Caregivers stay with their STAR. No diagnosis required.",
    highlights: [
      "Parent and child play",
      "Adult sensory sessions",
      "Soft play & interactive sensory play",
      "Calm zones",
    ],
    ctaLabel: "Book Sensory Play",
    ctaHref: "/book?program=sensory-play",
    detailsHref: "/programs/sensory-play",
    imageSrc: "/images/image_1.png",
    imageAlt: "Children exploring calm sensory play materials",
    imageSide: "left",
    bgClass: "bg-accent-gold",
    textClass: "text-on-accent-gold",
  },
  {
    id: "enrichment-club",
    title: "enrichment and social club",
    meta: "From $25 / session · After school & weekly clubs",
    description:
      "Growth, friendship, and fun in one place. Small clubs for story, art, Lego, music, and after-school time in a flexible sensory space.",
    highlights: [
      "After School Sensory Club (Mon–Fri, 2:30pm–5:30pm, Ages 4–10)",
      "Sensory Story & Reading · Beats & Rhythms · Arts & Crafts",
      "Lego Sensory Club · Neon & Memory Club",
    ],
    ctaLabel: "Explore Clubs",
    ctaHref: "/programs/enrichment-club",
    detailsHref: "/programs/enrichment-club",
    imageSrc: "/images/image_3.png",
    imageAlt: "Children collaborating peacefully in Lego Sensory Club",
    imageSide: "right",
    bgClass: "bg-accent-coral",
    textClass: "text-on-accent-coral",
  },
  {
    id: "guided-therapy",
    title: "guided therapy",
    meta: "Priced with your clinician · Bring your therapist or book with us",
    description:
      "Occupational therapy, speech-language pathology, paediatric physiotherapy, and counselling in the same sensory environment.",
    highlights: [
      "Bring your therapist (available to members)",
      "Book one of our therapists (private or small group)",
    ],
    ctaLabel: "Explore Guided Therapy",
    ctaHref: "/programs/therapeutic-support",
    detailsHref: "/programs/therapeutic-support",
    imageSrc: "/images/image_4.png",
    imageAlt: "Clinician guiding a child in a calm therapy room",
    imageSide: "left",
    bgClass: "bg-accent-teal",
    textClass: "text-on-accent-teal",
  },
];

export const SHARED_SPACE_GUIDELINES = [
  { title: "Kindness & respect", body: "We treat every STAR, family, and staff member with patience, empathy, and zero judgment." },
  { title: "Caregiver responsibility", body: "A parent, guardian, or caregiver stays on-site with their STAR during Open Sensory Play." },
  { title: "Self-paced exploration", body: "There is no set route. Every participant chooses how and when to engage with each sensory zone." },
  { title: "Equipment care", body: "Please use sensory tools gently and let our team know right away if anything needs resetting." },
  { title: "Food & drinks", body: "Lidded water bottles are welcome. Please keep snacks inside designated break areas." },
  { title: "Illness policy", body: "If anyone in your household is unwell, please reschedule so we keep the studio safe for all." },
  { title: "Photography", body: "Please photograph only your own family so every guest's privacy is protected." },
  { title: "Footwear", body: "Outdoor shoes come off at check-in. Grip socks are best, and regular clean socks are welcome." },
];

export const ENRICHMENT_CLUBS = [
  { name: "After School Sensory Club", schedule: "Mon to Fri · 2:30pm to 5:30pm", ages: "Ages 4–10", note: "Limited Spots Available · Enquire separately", price: "Enquire", href: "/contact" },
  { name: "Sensory Story & Reading Club", schedule: "Weekly Sessions", ages: "All ages", note: "Gentle storytelling and sensory literacy", price: "$25 / session", href: "/dashboard?tab=clubs" },
  { name: "Sensory Beats & Rhythms", schedule: "Weekly Sessions", ages: "All ages", note: "Rhythm, gentle percussion, and movement", price: "$30 / session", href: "/dashboard?tab=clubs" },
  { name: "Sensory Arts & Crafts", schedule: "Weekly Sessions", ages: "All ages", note: "Tactile creative projects at your own pace", price: "$30 / session", href: "/dashboard?tab=clubs" },
  { name: "Lego Sensory Club", schedule: "Weekly Sessions", ages: "Children & Youth", note: "Collaborative building in a low-stimulus room", price: "$30 / session", href: "/dashboard?tab=clubs" },
  { name: "Neon & Memory Club", schedule: "Weekly Sessions", ages: "Seniors & Adults", note: "Calming sensory light, connection, and memory play", price: "$30 / session", href: "/dashboard?tab=clubs" },
];

export const THERAPY_DISCIPLINES = [
  { name: "Occupational Therapy", body: "Sensory processing, fine motor development, daily living skills, and calm regulation strategies." },
  { name: "Speech-Language Pathology", body: "Supportive communication, expressive/receptive language, and social interaction coaching." },
  { name: "Paediatric Physiotherapy", body: "Strength, balance, coordination, and gross motor confidence using our movement studio." },
  { name: "Counselling", body: "Emotional support, coping tools, and family coaching inside a low-stimulation space." },
];

export const SENSORY_PLAY_RATES = [
  { duration: "50 Minutes", price: "$18 + HST", note: "Short sensory visit", popular: false },
  { duration: "90 Minutes", price: "$25 + HST", note: "Most popular visit length", popular: true },
  { duration: "120 Minutes", price: "$32 + HST", note: "Extended calm exploration", popular: false },
];

export const CLUB_RATES = [
  { name: "Sensory Story & Reading Club", price: "$25 / session", ages: "All ages" },
  { name: "Sensory Beats & Rhythms", price: "$30 / session", ages: "All ages" },
  { name: "Sensory Arts & Crafts", price: "$30 / session", ages: "All ages" },
  { name: "Lego Sensory Club", price: "$30 / session", ages: "Children & Youth" },
  { name: "Neon & Memory Club", price: "$30 / session", ages: "Seniors & Adults" },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Do I need to book ahead?",
    answer:
      "Yes. Low capacity keeps the space sensory friendly, so walk-ins are not guaranteed. Book a timed session online before arriving.",
  },
  {
    question: "Does my STAR need a diagnosis?",
    answer:
      "No diagnosis is required. Like Stars on Earth welcomes individuals of all ages and abilities.",
  },
  {
    question: "Can I drop my child off?",
    answer:
      "A parent, guardian, or caregiver stays on-site with their STAR unless drop-off is explicitly stated in writing for a specific program.",
  },
  {
    question: "What should we wear?",
    answer:
      "Outdoor shoes come off at the entrance. Grip socks are best, and regular clean socks are welcome in all sensory rooms.",
  },
  {
    question: "How long is open play?",
    answer:
      "Open Sensory Play sessions run 50, 90 (our most common option), or 120 minutes.",
  },
  {
    question: "Can siblings come?",
    answer:
      "Yes, as long as each participant is registered. Two or more from the same household receive 10% off the visit total.",
  },
  {
    question: "What is your cancellation policy?",
    answer:
      "Cancel 24+ hours ahead for a card refund via Clover, bundle credits returned to your account, or membership visits released. Cancellations inside 24 hours may not be refunded. Memberships cancel with 30 days' notice via the portal or hello@likestarsonearth.ca.",
  },
  {
    question: "What if someone is unwell?",
    answer:
      "Please reschedule if anyone in your household is unwell. If someone becomes unwell during a visit, staff will help you head home and rebook.",
  },
  {
    question: "Is tax included?",
    answer:
      "Listed prices are shown before HST. Nova Scotia HST is added at checkout.",
  },
];

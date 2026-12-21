export interface NavSubItem {
  label: string;
  href: string;
  icon?: "sparkles" | "book" | "heart";
}

export interface NavDropdown {
  label: string;
  widthClass: string;
  items: NavSubItem[];
}

export const SITE_INFO = {
  brand: "like stars",
  brandFull: "Like Stars on Earth",
  legalName: "Like Stars on Earth (Sensory Centre) Inc.",
  taglinePrimary: "Every star experiences the world differently.",
  taglineSecondary:
    "An inclusive sensory experience for individuals of all ages and abilities.",
  locationShort: "Bedford, NS",
  address: "521-1550 Bedford Highway, Bedford, NS",
  addressBar: "Sensory Centre in Bedford, NS · 521-1550 Bedford Highway",
  addressBarMobile: "Bedford, NS · 521-1550 Bedford Hwy",
  email: "hello@likestarsonearth.ca",
  phone: "(902) 412-9400",
  phoneHref: "tel:+19024129400",
  hoursLabel: "By reservation",
  hoursWeekday: "Mon to Sat 9:00 AM to 7:00 PM",
  hoursSunday: "Sunday 10:00 AM to 4:00 PM",
  hoursPill: "Mon–Sat 9–7 • Sun 10–4",
};

export const SOCIAL_LINKS = [
  {
    label: "Facebook",
    short: "f",
    href: "https://www.facebook.com/profile.php?id=61592687150863",
  },
  {
    label: "Instagram",
    short: "IG",
    href: "https://www.instagram.com/likestarsonearth.ca",
  },
  {
    label: "LinkedIn",
    short: "in",
    href: "https://www.linkedin.com/company/like-stars-on-earth-sensory-centre/",
  },
];

export const NAV_DROPDOWNS: NavDropdown[] = [
  {
    label: "Visit",
    widthClass: "w-56",
    items: [
      { label: "Book", href: "/book" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    label: "Programs",
    widthClass: "w-72",
    items: [
      { label: "Sensory Play", href: "/programs/sensory-play", icon: "sparkles" },
      { label: "Enrichment and Social Club", href: "/programs/enrichment-club", icon: "book" },
      { label: "Guided Therapy", href: "/programs/therapeutic-support", icon: "heart" },
    ],
  },
  {
    label: "About",
    widthClass: "w-56",
    items: [
      { label: "Our story", href: "/our-story" },
      { label: "About us", href: "/about" },
      { label: "Location and hours", href: "/contact" },
    ],
  },
];

export const MOBILE_NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Book", href: "/book" },
  { label: "Pricing", href: "/pricing" },
  { label: "Membership", href: "/membership" },
  { label: "Sensory Play", href: "/programs/sensory-play" },
  { label: "Enrichment and Social Club", href: "/programs/enrichment-club" },
  { label: "Guided Therapy", href: "/programs/therapeutic-support" },
  { label: "Our Story", href: "/our-story" },
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Careers", href: "/careers" },
  { label: "Family Dashboard", href: "/dashboard" },
];

export const FOOTER_VISIT_LINKS = [
  { label: "Book", href: "/book" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ", href: "/faq" },
];

export const FOOTER_PROGRAM_LINKS = [
  { label: "Sensory Play", href: "/programs/sensory-play" },
  { label: "Enrichment and Social Club", href: "/programs/enrichment-club" },
  { label: "Guided Therapy", href: "/programs/therapeutic-support" },
  { label: "Careers", href: "/careers" },
];

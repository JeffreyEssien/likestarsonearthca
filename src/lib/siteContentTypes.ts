import type { CardTone } from "@/components/ui/ColorFeatureCard";
import type { PolicyTabId } from "@/data/accessibility";

export interface CmsImage { imageSrc: string; imageAlt: string }
export interface CmsHero extends CmsImage { eyebrow: string; title: string; subtitle: string; ctaLabel: string; ctaHref: string }
export interface CmsBanner extends CmsImage { title: string; subtitle: string; ctaLabel: string; ctaHref: string }
export interface CmsMediaItem { id: string; url: string; label: string; source: "studio" | "upload"; uploadedAt?: string }
export interface HeroBandItem extends CmsImage { heading: string; ctaLabel: string; ctaHref: string }

export interface BrandContent {
  logoUrl: string;
  logoMarkUrl: string;
  brand: string;
  brandSub: string;
  brandFull: string;
  legalName: string;
  locationShort: string;
  address: string;
  topBarDesktop: string;
  topBarMobile: string;
  topBarMembershipLabel: string;
  topBarContactLabel: string;
  navHomeLabel: string;
  navCareersLabel: string;
  navBookLabel: string;
  email: string;
  phone: string;
  phoneHref: string;
  hoursLabel: string;
  hoursWeekday: string;
  hoursSunday: string;
  visitPromptText: string;
  footerBadgeLabel: string;
  footerVisitHeading: string;
  footerContactHeading: string;
  footerCopyright: string;
  socialLinks: Array<{ label: string; short: string; href: string }>;
}

export interface HomeContent {
  band1: HeroBandItem;
  band2: HeroBandItem;
  band3: HeroBandItem;
  band4: HeroBandItem;
  mission: { heading: string; body: string; ctaLabel: string; ctaHref: string };
  belong: {
    heading: string;
    subtitle: string;
    imageSrc: string;
    imageAlt: string;
    drawerEyebrow: string;
    drawerSecondaryCta: string;
    pillars: Array<{ label: string; summary: string; highlights: string[]; href: string; cta: string }>;
  };
  whatWeDo: {
    heading: string;
    cardCtaLabel: string;
    programs: Array<{ title: string; price: string; description: string; detailsHref: string; imageSrc: string; imageAlt: string; tone: CardTone }>;
  };
  events: {
    heading: string;
    subtitle: string;
    cardCtaLabel: string;
    featuredSessions: Array<{ badge: string; title: string; meta: string; imageSrc: string; imageAlt: string; href: string }>;
  };
  stories: {
    heading: string;
    body: string;
    ctaLabel: string;
    ctaHref: string;
    circles: Array<{ step: string; caption: string; imageSrc: string; imageAlt: string; href: string }>;
  };
}

export interface AboutAndStoryContent {
  hero: CmsHero;
  intro: { eyebrow: string; heading: string; body: string; primaryCta: string; secondaryCta: string };
  todayCard: { title: string; body: string };
  whoWeServeCard: { title: string; body: string };
  audiences: Array<{ title: string; body: string; accent: string }>;
  studioTour: {
    eyebrow: string;
    heading: string;
    quote: string;
    ctaLabel: string;
    ctaHref: string;
    posterImageSrc: string;
    posterImageAlt: string;
    posterButtonLabel: string;
    rooms: Array<{ name: string; caption: string; imageSrc: string }>;
  };
  valuesCards: Array<{ title: string; body: string }>;
  inclusion: { heading: string; body: string; ctaLabel: string; imageSrc: string; imageAlt: string };
  storyHero: CmsHero;
  storyChapters: Array<{ heading: string; body: string }>;
  storyPrimaryCta: string;
  storySecondaryCta: string;
}

export interface ProgramsContent {
  overviewHero: CmsHero;
  sections: Array<{
    id: string; title: string; meta: string; description: string; highlights: string[];
    ctaLabel: string; ctaHref: string; detailsHref: string; imageSrc: string; imageAlt: string;
    imageSide: "left" | "right"; bgClass: string; textClass: string;
  }>;
  overviewBanner: CmsBanner;
  sensoryPlay: {
    hero: CmsHero;
    stats: Array<{ value: string; label: string }>;
    introHeading: string; introBody: string; offerings: string[];
    guidelinesHeading: string; guidelinesLinkLabel: string;
    guidelines: Array<{ title: string; body: string }>;
    upcomingHeading: string;
  };
  enrichmentClub: {
    hero: CmsHero;
    sectionHeading: string; sectionBody: string;
    clubs: Array<{ name: string; schedule: string; ages: string; note: string; price: string; href: string }>;
    banner: CmsBanner;
  };
  guidedTherapy: {
    hero: CmsHero;
    modesHeading: string;
    bringCard: { eyebrow: string; title: string; body: string; ctaLabel: string };
    bookWithUsCard: { eyebrow: string; title: string; body: string; ctaLabel: string };
    disciplinesHeading: string;
    disciplines: Array<{ name: string; body: string }>;
    banner: CmsBanner;
  };
}

export interface PricingAndBookingContent {
  pricingHero: CmsHero;
  playHeading: string; householdNote: string;
  playRates: Array<{ duration: string; price: string; note: string; popular: boolean }>;
  bundlesHeading: string;
  bundleCard: { eyebrow: string; title: string; price: string; body: string; ctaLabel: string };
  membershipCard: { eyebrow: string; title: string; price: string; perks: string[]; ctaLabel: string; agreementLabel: string };
  clubsHeading: string; clubsBody: string;
  clubRates: Array<{ name: string; price: string; ages: string }>;
  pricingBanner: CmsBanner;
  bookHero: CmsHero;
  beforeArriveHeading: string;
  beforeArriveItems: Array<{ title: string; imageSrc: string; imageAlt: string }>;
  membershipHero: CmsHero;
  agreementHero: CmsHero;
  agreementClauses: Array<{ num: string; title: string; body: string }>;
}

export interface VisitAndLegalContent {
  faqHero: CmsHero; faqHeading: string; faqAskLabel: string;
  faqItems: Array<{ question: string; answer: string }>;
  contactHero: { eyebrow: string; title: string; subtitle: string };
  contactIntroHeading: string; contactIntroBody: string;
  contactCards: Array<{ title: string; lines: string[] }>;
  careersHero: CmsHero; careersHeading: string; careersBody: string; careersCtaLabel: string;
  benefits: string[];
  culturePillars: Array<{ title: string; body: string }>;
  openPositionsHeading: string; openPositionsBody: string; openPositionsCta: string;
  accessibilityHero: CmsHero; accessibilityCommitmentsHeading: string;
  commitmentPillars: Array<{ tabId: PolicyTabId; title: string; description: string; ctaLabel: string; imageSrc: string; imageAlt: string; tone: CardTone }>;
  policyTabs: Array<{ id: PolicyTabId; tabLabel: string; heading: string; items: Array<{ title: string; body: string }> }>;
  privacyHero: CmsHero;
  privacySections: Array<{ title: string; body: string }>;
}

export interface SiteContent {
  brand: BrandContent;
  home: HomeContent;
  about: AboutAndStoryContent;
  programs: ProgramsContent;
  pricing: PricingAndBookingContent;
  visit: VisitAndLegalContent;
}

export type SiteContentSectionKey = keyof SiteContent;

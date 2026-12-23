import { DEFAULT_ABOUT_CONTENT, DEFAULT_PROGRAMS_CONTENT } from "@/data/cmsDefaultsAboutPrograms";
import { DEFAULT_BRAND_CONTENT, DEFAULT_HOME_CONTENT } from "@/data/cmsDefaultsHome";
import { DEFAULT_PRICING_CONTENT, DEFAULT_VISIT_CONTENT } from "@/data/cmsDefaultsVisitInfo";
import type { CmsMediaItem, SiteContent, SiteContentSectionKey } from "./siteContentTypes";

export const DEFAULT_SITE_CONTENT: SiteContent = {
  brand: DEFAULT_BRAND_CONTENT,
  home: DEFAULT_HOME_CONTENT,
  about: DEFAULT_ABOUT_CONTENT,
  programs: DEFAULT_PROGRAMS_CONTENT,
  pricing: DEFAULT_PRICING_CONTENT,
  visit: DEFAULT_VISIT_CONTENT,
};

export const BUILTIN_MEDIA_ITEMS: CmsMediaItem[] = [
  { id: "studio-logo", url: "/logo.png", label: "Main Logo (Full Sunburst)", source: "studio" },
  { id: "studio-logo-mark", url: "/logo-mark.png", label: "Logo Mark (Header / Badge)", source: "studio" },
  { id: "studio-1", url: "/images/image_1.png", label: "Studio Photo 1 · Sunlit Play Room", source: "studio" },
  { id: "studio-2", url: "/images/image_2.png", label: "Studio Photo 2 · Quiet Reset Nook", source: "studio" },
  { id: "studio-3", url: "/images/image_3.png", label: "Studio Photo 3 · Enrichment Club", source: "studio" },
  { id: "studio-4", url: "/images/image_4.png", label: "Studio Photo 4 · Guided Therapy", source: "studio" },
  { id: "studio-5", url: "/images/image_5.png", label: "Studio Photo 5 · Facilitator & Care", source: "studio" },
];

export const CMS_SECTION_META: Array<{
  key: SiteContentSectionKey;
  label: string;
  description: string;
  previewPath: string;
}> = [
  { key: "brand", label: "Brand, Logo & Chrome", description: "Logos, phone, email, address, hours, top bar, nav labels, footer & social links", previewPath: "/" },
  { key: "home", label: "Home Page", description: "4 hero bands, mission block, freedom pillars & drawer, what we do cards, events & visit steps", previewPath: "/" },
  { key: "about", label: "About & Our Story", description: "About hero, intro, today/who we serve, audience cards, studio room tour, values, inclusion & Our Story chapters", previewPath: "/about" },
  { key: "programs", label: "Programs (All 4 Pages)", description: "Programs overview, Sensory Play, Enrichment & Social Clubs, and Guided Therapy pages", previewPath: "/programs" },
  { key: "pricing", label: "Pricing, Book & Membership", description: "Rates, 10-visit bundle, membership card, Book hero, Before You Arrive & Membership Agreement clauses", previewPath: "/pricing" },
  { key: "visit", label: "FAQ, Contact, Careers & Legal", description: "FAQ accordion, Contact page, Careers page, Accessibility pillars/tabs & Privacy Policy", previewPath: "/faq" },
];

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return Boolean(v) && typeof v === "object" && !Array.isArray(v);
}

function deepMerge<T>(base: T, override: unknown): T {
  if (override === undefined || override === null) return structuredClone(base);
  if (Array.isArray(base)) {
    return (Array.isArray(override) ? structuredClone(override) : structuredClone(base)) as T;
  }
  if (isPlainObject(base) && isPlainObject(override)) {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(base)) {
      out[key] = deepMerge((base as Record<string, unknown>)[key], override[key]);
    }
    return out as T;
  }
  return (typeof override === typeof base ? override : base) as T;
}

export function mergeSiteContent(override?: Partial<SiteContent> | null): SiteContent {
  return deepMerge(DEFAULT_SITE_CONTENT, override || {});
}

export const IMAGE_KEYS = new Set(["imageSrc", "logoUrl", "logoMarkUrl", "posterImageSrc"]);
export const HIDDEN_STYLE_KEYS = new Set(["accent", "bgClass", "textClass", "id", "tabId"]);

const CUSTOM_LABELS: Record<string, string> = {
  band1: "Hero Band 1 (Plum)",
  band2: "Hero Band 2 (Forest Teal)",
  band3: "Hero Band 3 (Coral)",
  band4: "Hero Band 4 (Warm Gold)",
  ctaLabel: "Button Text",
  ctaHref: "Button Link (URL)",
  detailsHref: "Details Link (URL)",
  imageSrc: "Photo / Image",
  imageAlt: "Image Alt Text",
  logoUrl: "Main Stacked Logo",
  logoMarkUrl: "Header / Footer Logo Mark",
  posterImageSrc: "Studio Tour Poster Image",
  posterImageAlt: "Studio Tour Poster Alt Text",
  whatWeDo: "What We Do Cards",
  belong: "Freedom to Be Yourself Band",
  faqHero: "FAQ Hero",
  faqItems: "FAQ Questions & Answers",
  ourStory: "Our Story",
};

export function humanizeKey(key: string): string {
  if (CUSTOM_LABELS[key]) return CUSTOM_LABELS[key];
  return key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export function valueMatchesSearch(val: unknown, query: string): boolean {
  if (!query) return true;
  const q = query.toLowerCase();
  if (typeof val === "string") return val.toLowerCase().includes(q);
  if (Array.isArray(val)) return val.some((v) => valueMatchesSearch(v, q));
  if (val && typeof val === "object") {
    return Object.entries(val).some(([k, v]) => k.toLowerCase().includes(q) || valueMatchesSearch(v, q));
  }
  return false;
}

export function makeEmptyClone(sample: unknown): unknown {
  if (typeof sample === "string") return "";
  if (typeof sample === "boolean") return false;
  if (Array.isArray(sample)) return [];
  if (sample && typeof sample === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(sample as Record<string, unknown>)) {
      if (k === "tone") out[k] = "gold";
      else if (k === "imageSide") out[k] = "left";
      else if (k === "bgClass") out[k] = "bg-accent-gold";
      else if (k === "textClass") out[k] = "text-on-accent-gold";
      else if (k === "accent") out[k] = "border-t-4 border-accent-gold";
      else if (IMAGE_KEYS.has(k)) out[k] = "/images/image_1.png";
      else out[k] = makeEmptyClone(v);
    }
    return out;
  }
  return "";
}

export function getItemPreviewTitle(item: unknown): string {
  if (!item || typeof item !== "object") return "";
  const rec = item as Record<string, unknown>;
  for (const key of ["title", "name", "question", "label", "heading", "step"]) {
    if (typeof rec[key] === "string" && rec[key]) {
      return `· ${(rec[key] as string).slice(0, 44)}`;
    }
  }
  return "";
}

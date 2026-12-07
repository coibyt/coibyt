// Ad landing pages ("trang ưu đãi") — see model OfferPage in prisma/schema.prisma.

/** The text of an offer page in one language. */
export interface OfferContent {
  title: string;
  subtitle: string;
  bullets: string[];
  cta: string;
  /** Small print under the price, e.g. "New customers only". */
  terms?: string;
}

export type OfferContentMap = Record<string, OfferContent>;

/** Languages a page can be written in. The public page falls back to the
 * page's defaultLocale for any language it has no text for. */
export const OFFER_LOCALES = ["vi", "en", "fi", "de", "sv", "et", "pl", "fr", "es", "it", "nl", "ru", "uk", "th", "km", "zh", "ko", "ja"] as const;

export const OFFER_LOCALE_NAMES: Record<string, string> = {
  vi: "Tiếng Việt",
  en: "English",
  fi: "Suomi",
  de: "Deutsch",
  sv: "Svenska",
  et: "Eesti",
  pl: "Polski",
  fr: "Français",
  es: "Español",
  it: "Italiano",
  nl: "Nederlands",
  ru: "Русский",
  uk: "Українська",
  th: "ไทย",
  km: "ខ្មែរ",
  zh: "中文",
  ko: "한국어",
  ja: "日本語",
};

export function readContent(raw: unknown): OfferContentMap {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const out: OfferContentMap = {};
  for (const [loc, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!v || typeof v !== "object") continue;
    const c = v as Record<string, unknown>;
    out[loc] = {
      title: String(c.title ?? ""),
      subtitle: String(c.subtitle ?? ""),
      bullets: Array.isArray(c.bullets) ? c.bullets.map(String).filter(Boolean).slice(0, 6) : [],
      cta: String(c.cta ?? ""),
      terms: c.terms ? String(c.terms) : undefined,
    };
  }
  return out;
}

/** Content in the visitor's language, or the page's own default, or any. */
export function contentFor(map: OfferContentMap, locale: string, fallback: string): OfferContent | null {
  return map[locale]?.title ? map[locale] : map[fallback]?.title ? map[fallback] : (Object.values(map).find((c) => c.title) ?? null);
}

/** Whether the offer is running now: published and not past its end. */
export function offerRunning(o: { published: boolean; endsAt: Date | null }, now = new Date()) {
  return o.published && (!o.endsAt || o.endsAt > now);
}

export function slugify(s: string) {
  return (
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/đ/gi, "d")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "uu-dai"
  );
}

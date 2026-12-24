import type { Metadata } from "next";
import { ogImage } from "@/lib/og-image";
import { FALLBACK_LOCALE, alternatesFor, localizedUrl, metaDescription } from "@/lib/seo";
import { REGIONS, type Region } from "./regions";
import type { FoodLang } from "./types";

/** Finland: every page exists in vi, en and fi. Other countries: in their own languages (regions.ts), so
 * hreflang names those. The site's other languages show the English text and point to it. */
export function foodMeta(o: { title: string; description: string; path: string; lang: FoodLang; index?: boolean; region?: Region }): Metadata {
  const description = metaDescription(o.description);
  const alternates =
    (o.region ?? REGIONS.FI).id === "FI"
      ? alternatesFor(o.path, o.lang)
      : { canonical: localizedUrl(o.lang, o.path), languages: { ...regionLanguages(o.region!, o.path), "x-default": localizedUrl(FALLBACK_LOCALE, o.path) } };
  return {
    title: `${o.title} | VaraaAi`,
    description,
    alternates,
    ...(o.index === false ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title: o.title, description, type: "website", url: alternates?.canonical as string, images: [ogImage(o.lang)] },
  };
}

export const regionLanguages = (r: Region, path: string): Record<string, string> => Object.fromEntries(r.langs.map((l) => [l, localizedUrl(l, path)]));

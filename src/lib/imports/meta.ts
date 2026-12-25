import type { Metadata } from "next";
import { ogImage } from "@/lib/og-image";
import { FALLBACK_LOCALE, localizedUrl, metaDescription } from "@/lib/seo";
import type { Lang } from "./types";

export const importLanguages = (path: string) => ({ vi: localizedUrl("vi", path), en: localizedUrl("en", path), "x-default": localizedUrl(FALLBACK_LOCALE, path) });
/** The guide is written in Vietnamese and English; the site's other languages show the English text and point to it. */
export const importMeta = (o: { title: string; description: string; path: string; lang: Lang; index?: boolean }): Metadata => ({
  title: `${o.title} | VaraaAi`,
  description: metaDescription(o.description),
  alternates: { canonical: localizedUrl(o.lang, o.path), languages: importLanguages(o.path) },
  ...(o.index === false ? { robots: { index: false, follow: true } } : {}),
  openGraph: { title: o.title, description: metaDescription(o.description), type: "website", url: localizedUrl(o.lang, o.path), images: [ogImage(o.lang)] },
});

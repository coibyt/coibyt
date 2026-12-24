import type { Metadata } from "next";
import { ogImage } from "@/lib/og-image";
import { alternatesFor, metaDescription } from "@/lib/seo";
import type { Lang } from "./types";

/** Every page exists in vi, en and fi; the site's other languages show the English text and point to it. */
export function foodMeta(o: { title: string; description: string; path: string; lang: Lang; index?: boolean }): Metadata {
  const description = metaDescription(o.description);
  const alternates = alternatesFor(o.path, o.lang);
  return {
    title: `${o.title} | VaraaAi`,
    description,
    alternates,
    ...(o.index === false ? { robots: { index: false, follow: true } } : {}),
    openGraph: { title: o.title, description, type: "website", url: alternates?.canonical as string, images: [ogImage(o.lang)] },
  };
}

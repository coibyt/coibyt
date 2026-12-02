// Wiki articles shown under a directory page ("good to read before you
// book"): customer tips first, then the trade chapter of the same service.
import { categoryArticles } from "@/lib/wiki";
import type { WikiCategoryId } from "@/lib/wiki/types";
import type { ServiceSlug } from "@/lib/listings";

const CHAPTER: Partial<Record<ServiceSlug, WikiCategoryId>> = {
  ripsienpidennykset: "lash",
  geelikynnet: "nail",
  hieronta: "spa",
  kasvohoidot: "spa",
  kampaamo: "hair",
  parturi: "hair",
};

// Which customer tips belong to which service (the tips chapter mixes lashes and nails).
const TIP_MATCH: Partial<Record<ServiceSlug, RegExp>> = {
  ripsienpidennykset: /mi|lash|rips|brow/,
  geelikynnet: /mong|gel|son|nail|kyn/,
};

const SPA_MATCH: Partial<Record<ServiceSlug, RegExp>> = {
  hieronta: /massage|hieron|goi|matxa|thu-gian|da-nong/,
  kasvohoidot: /facial|da|kasvo|skin|mun|peel/,
  parturi: /nam|fade|barber|parturi|rau|men/,
  kampaamo: /^(?!.*(nam|fade|barber|rau)).*/,
};

export function relatedGuides(kind: ServiceSlug, locale: string, max = 4) {
  const chapter = CHAPTER[kind];
  const tipRe = TIP_MATCH[kind];
  const tips = tipRe ? categoryArticles(locale, "tips").filter((a) => tipRe.test(a.lesson)) : [];
  const more = chapter ? categoryArticles(locale, chapter) : [];
  const narrow = SPA_MATCH[kind];
  const preferred = narrow ? more.filter((a) => narrow.test(a.lesson) || narrow.test(a.slug)) : more;
  const seen = new Set<string>();
  return [...tips, ...preferred, ...more]
    .filter((a) => (seen.has(a.slug) ? false : (seen.add(a.slug), true)))
    .slice(0, max)
    .map((a) => ({ slug: a.slug, title: a.title, excerpt: a.excerpt, image: a.hero }));
}

import type { WikiArticle } from "@/lib/wiki/types";

/** The part of a paid article everyone may read: the first ~70% of its sections, without the steps and questions that come after them. */
export function lockArticle(a: WikiArticle): WikiArticle {
  const sections = a.sections.slice(0, Math.max(1, Math.floor(a.sections.length * 0.7)));
  const keepSteps = !!a.howTo?.after && sections.some((s) => s.id === a.howTo!.after);
  return { ...a, sections, howTo: keepSteps ? a.howTo : undefined, faq: [] };
}

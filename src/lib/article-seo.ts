import { slugify } from "@/lib/slugify";
import { articleHeadings, articlePlainText, countWords, parseDoc, type DocNode } from "@/lib/article-render";

/** SEO checks for a News article, like the traffic lights of WordPress SEO
 * plugins: each check is good, ok or bad, and together they give a score. */

export type SeoInput = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImageId: string | null;
  coverAlt: string;
  categoryId: string | null;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
};

export type SeoKey =
  | "keyword"
  | "kwTitle"
  | "kwDesc"
  | "kwSlug"
  | "kwIntro"
  | "kwHeading"
  | "density"
  | "titleLen"
  | "descLen"
  | "length"
  | "headings"
  | "cover"
  | "alts"
  | "links"
  | "taxonomy";

export type SeoCheck = { key: SeoKey; level: "good" | "ok" | "bad"; detail?: string };

const norm = (s: string) => ` ${slugify(s).replace(/-/g, " ")} `;
const has = (hay: string, kw: string) => !!kw.trim() && norm(hay).includes(norm(kw));

function walk(n: DocNode, f: (n: DocNode) => void) {
  f(n);
  (n.content ?? []).forEach((c) => walk(c, f));
}

export function seoTitleOf(a: Pick<SeoInput, "seoTitle" | "title">) {
  return (a.seoTitle || a.title).trim();
}

export function seoDescriptionOf(a: Pick<SeoInput, "seoDescription" | "excerpt" | "content">) {
  const d = (a.seoDescription || a.excerpt).trim();
  if (d) return d;
  const text = articlePlainText(parseDoc(a.content)).replace(/\s+/g, " ").trim();
  return text.length > 156 ? `${text.slice(0, 155).replace(/\s+\S*$/, "")}…` : text;
}

export function analyzeSeo(a: SeoInput): { checks: SeoCheck[]; score: number; words: number } {
  const doc = parseDoc(a.content);
  const text = articlePlainText(doc);
  const words = countWords(text);
  const kw = a.focusKeyword.trim();
  const title = seoTitleOf(a);
  const desc = (a.seoDescription || a.excerpt).trim();
  const heads = articleHeadings(doc);
  let images = 0;
  let noAlt = 0;
  let links = 0;
  if (doc)
    walk(doc, (n) => {
      if (n.type === "image") {
        images++;
        if (!String(n.attrs?.alt ?? "").trim()) noAlt++;
      }
      if (n.marks?.some((m) => m.type === "link")) links++;
    });
  const firstPara = text.split("\n").find((l) => l.trim().length > 0) ?? "";

  const checks: SeoCheck[] = [];
  const add = (key: SeoKey, level: SeoCheck["level"], detail?: string) => checks.push({ key, level, detail });

  add("keyword", kw ? "good" : "bad");
  if (kw) {
    add("kwTitle", has(title, kw) ? "good" : "bad");
    add("kwDesc", has(desc, kw) ? "good" : "bad");
    add("kwSlug", has(a.slug.replace(/-/g, " "), kw) ? "good" : "bad");
    add("kwIntro", has(firstPara, kw) ? "good" : "bad");
    add("kwHeading", heads.some((h) => has(h.text, kw)) ? "good" : "bad");
    const kwWords = Math.max(1, countWords(kw));
    const hits = (norm(text).match(new RegExp(norm(kw).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g")) ?? []).length;
    const density = words ? (hits * kwWords * 100) / words : 0;
    add("density", density >= 0.5 && density <= 3 ? "good" : density > 3 || (hits > 0 && density < 0.5) ? "ok" : "bad", `${density.toFixed(1)}% · ${hits}×`);
  }
  add("titleLen", title.length >= 30 && title.length <= 60 ? "good" : title.length > 0 && title.length <= 70 ? "ok" : "bad", `${title.length}/60`);
  add("descLen", desc.length >= 120 && desc.length <= 160 ? "good" : desc.length >= 60 && desc.length <= 200 ? "ok" : "bad", `${desc.length}/160`);
  add("length", words >= 600 ? "good" : words >= 300 ? "ok" : "bad", String(words));
  add("headings", heads.length >= 2 ? "good" : heads.length === 1 ? "ok" : "bad", String(heads.length));
  add("cover", a.coverImageId ? (a.coverAlt.trim() ? "good" : "ok") : "bad");
  add("alts", images === 0 ? "ok" : noAlt === 0 ? "good" : "bad", images ? `${images - noAlt}/${images}` : "0");
  add("links", links >= 1 ? "good" : "ok", String(links));
  add("taxonomy", a.categoryId && a.tags.length ? "good" : a.categoryId || a.tags.length ? "ok" : "bad");

  const pts = checks.reduce((s, c) => s + (c.level === "good" ? 2 : c.level === "ok" ? 1 : 0), 0);
  return { checks, score: Math.round((pts * 100) / (checks.length * 2)), words };
}

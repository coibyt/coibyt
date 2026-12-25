// The imported goods guide has a file of its own, /sitemaps/imported-goods-vietnam.xml, named in robots.txt.
import { SITE, localizedUrl } from "@/lib/seo";
import { importIndexable, loadImports } from "./data";
import { importLanguages } from "./meta";
import { CITIES } from "./names";
import { IMPORT_BASE, IMPORT_DAY, importPath } from "./types";

export const IMPORT_SITEMAP = `${SITE}/sitemaps/imported-goods-vietnam.xml`;
export async function importSitemapXml() {
  const lists = [IMPORT_BASE, ...Object.keys(CITIES).map((c) => `${IMPORT_BASE}/${c}`)];
  const stores = (await loadImports()).filter(importIndexable).map(importPath);
  const urls = [...lists, ...stores].flatMap((path, i) => {
    const alternates = Object.entries(importLanguages(path)).map(([l, u]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>`).join("");
    const top = i < lists.length;
    return (["vi", "en"] as const).map((l) => `<url><loc>${localizedUrl(l, path)}</loc>${alternates}<lastmod>${IMPORT_DAY}</lastmod><changefreq>${top ? "weekly" : "monthly"}</changefreq><priority>${top ? 0.7 : 0.5}</priority></url>`);
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}

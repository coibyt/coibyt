import { LIFE_LOCALES, LIFE_SECTORS } from "@/lib/life/strings";
import { SECTOR_SLUG } from "@/lib/life/sectors";

// sitemap.xml of life.varaaai.com (the middleware rewrites it here).
export function GET() {
  const origin = "https://life.varaaai.com";
  const paths = ["/", "/guide", "/guide/business", ...LIFE_SECTORS.map((k) => `/${SECTOR_SLUG[k]}`)];
  const urls = paths
    .map((p) => {
      const loc = `${origin}${p === "/" ? "" : p}`;
      const alts = LIFE_LOCALES.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${loc}?locale=${l}"/>`).join("");
      return `<url><loc>${loc}</loc>${alts}</url>`;
    })
    .join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { "content-type": "application/xml; charset=utf-8" } },
  );
}

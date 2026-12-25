import { shopRegionByPath } from "@/lib/groceries/regions";
import { shopSitemapXml } from "@/lib/groceries/sitemap";
import { importSitemapXml } from "@/lib/imports/sitemap";
import { regionByPath } from "@/lib/restaurants/regions";
import { regionSitemapXml } from "@/lib/restaurants/sitemap";

export const dynamic = "force-static";
export const generateStaticParams = () => [];

async function xml(file: string) {
  if (file === "imported-goods-vietnam.xml") return importSitemapXml();
  const [, guide, country] = /^(restaurants|groceries)-([a-z-]+)\.xml$/.exec(file) ?? [];
  if (guide === "groceries") {
    const region = shopRegionByPath(country);
    return region && shopSitemapXml(region);
  }
  const region = regionByPath(country ?? "");
  return region && regionSitemapXml(region);
}

/** /sitemaps/restaurants-<country>.xml and /sitemaps/groceries-<country>.xml and /sitemaps/imported-goods-vietnam.xml, named in robots.txt. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const body = await xml((await params).file);
  if (!body) return new Response("Not found", { status: 404 });
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}

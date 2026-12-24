import { regionByPath } from "@/lib/restaurants/regions";
import { regionSitemapXml } from "@/lib/restaurants/sitemap";

export const dynamic = "force-static";
export const generateStaticParams = () => [];

/** /sitemaps/restaurants-<country>.xml, named in robots.txt. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const region = regionByPath(/^restaurants-([a-z-]+)\.xml$/.exec((await params).file)?.[1] ?? "");
  if (!region) return new Response("Not found", { status: 404 });
  return new Response(await regionSitemapXml(region), { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}

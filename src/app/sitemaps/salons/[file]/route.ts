import { salonSitemapXml } from "@/lib/listings/sitemap";

export const dynamic = "force-dynamic";

/** /sitemaps/salons/<country>.xml: the directory's salons, named in robots.txt. */
export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const body = await salonSitemapXml((await params).file);
  if (!body) return new Response("Not found", { status: 404 });
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}

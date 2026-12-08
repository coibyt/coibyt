// robots.txt of life.varaaai.com (the middleware rewrites it here).
export function GET() {
  return new Response("User-agent: *\nAllow: /\n\nSitemap: https://life.varaaai.com/sitemap.xml\n", {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}

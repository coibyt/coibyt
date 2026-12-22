import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

// Link-preview robots of social apps. They must get the page in the language of the link
// they were given (an unprefixed link is Vietnamese), not the language of their own
// Accept-Language header — otherwise a shared Vietnamese link previews in English.
const PREVIEW_BOTS = /facebookexternalhit|facebot|meta-externalagent|zalo|whatsapp|telegrambot|twitterbot|linkedinbot|slackbot|discordbot|skypeuripreview|viber|pinterest/i;

// Paths the platform pages never touch: API routes, Next internals, the
// chrome-less embed/site pages, the /q/ short links printed in QR posters,
// the /s/ and /c/ short booking links salons send in messages, the /r/ invite links
// clients send to friends. Files (a dot
// in the path) are skipped too.
const SKIP = /^\/(api|trpc|_next|_vercel|embed|site|life(\/|$)|estate(\/|$)|q\/|r\/|g\/|s\/|c\/)/;

// VaraaAi Life (docs/LIFE-PLAN.md): restaurants, courts, pet hotels, classes
// and at-home services, on their own host. Same app, its own pages under
// /life; nothing below changes for any other host.
const LIFE_HOST = /^life\.(varaaai\.com|localhost)$/;
// VaraaAi Estate: the real-estate inventory and launch portal, pages under /estate.
const ESTATE_HOST = /^estate\.(varaaai\.com|localhost)$/;

// Our own hosts. Any other host may be a salon's own domain (SiteDomain).
const OWN_HOST = /(^|\.)varaaai\.com$|^localhost$|^127\.0\.0\.1$|^\[::1\]$|hostingersite\.com$|hstgr\.|^\d+\.\d+\.\d+\.\d+$/;
const hostCache = new Map<string, { slug: string | null; paused: string | null; at: number }>();

/** The salon slug a custom domain shows (or, when its paid plan has ended,
 * the salon whose "paused" notice it shows), cached for 5 minutes per host. */
async function slugForHost(host: string): Promise<{ slug: string | null; paused: string | null }> {
  const hit = hostCache.get(host);
  if (hit && Date.now() - hit.at < 5 * 60 * 1000) return hit;
  let found = { slug: hit?.slug ?? null, paused: hit?.paused ?? null };
  try {
    const res = await fetch(`https://varaaai.com/api/site-domain?host=${encodeURIComponent(host)}`, { cache: "no-store" });
    if (res.ok) {
      const j = (await res.json()) as { slug: string | null; paused?: string | null };
      found = { slug: j.slug, paused: j.paused ?? null };
    }
  } catch {
    // Keep the last answer if the lookup fails.
  }
  hostCache.set(host, { ...found, at: Date.now() });
  return found;
}

/** The visitor's languages with English added as the last choice, so someone whose
 * language we don't have gets English instead of Vietnamese. Null when there is nothing
 * to change: a link with a language, a language already chosen, or a robot that names
 * none (Google must keep getting Vietnamese at the unprefixed addresses). */
function withEnglishLast(req: NextRequest): string | null {
  if (req.method !== "GET" && req.method !== "HEAD") return null;
  const first = req.nextUrl.pathname.split("/")[1];
  if ((routing.locales as readonly string[]).includes(first) || req.cookies.has("NEXT_LOCALE")) return null;
  // "*" (any language) makes the matcher give up, so it is left out.
  const named = (req.headers.get("accept-language") ?? "")
    .split(",")
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith("*"));
  return named.length ? [...named, "en;q=0.001"].join(",") : null;
}

export default async function middleware(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl;
  const skipped = SKIP.test(pathname) || pathname.includes(".");

  // A salon's own domain (mojabeauty.fi) shows its website. Unknown hosts
  // that aren't registered fall through to the normal handling below.
  const host = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "")
    .split(",")[0]
    .split(":")[0]
    .trim()
    .toLowerCase()
    .replace(/^www\./, "");
  // One address for the platform: www.varaaai.com goes to varaaai.com.
  const asked = (req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? "").split(",")[0].trim().toLowerCase();
  if (asked === "www.varaaai.com" && !skipped && (req.method === "GET" || req.method === "HEAD")) {
    return NextResponse.redirect(`https://varaaai.com${pathname}${req.nextUrl.search}`, 308);
  }
  if (ESTATE_HOST.test(host)) {
    if (skipped && !/^\/estate(\/|$)/.test(pathname)) return NextResponse.next();
    const url = req.nextUrl.clone();
    url.pathname = pathname.startsWith("/estate") ? pathname : `/estate${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }
  if (LIFE_HOST.test(host)) {
    if (pathname === "/robots.txt" || pathname === "/sitemap.xml") {
      const url = req.nextUrl.clone();
      url.pathname = `/life${pathname}`;
      return NextResponse.rewrite(url);
    }
    if (skipped && !/^\/life(\/|$)/.test(pathname)) return NextResponse.next();
    // Login, account, dashboard and booking stay on varaaai.com (one account for both).
    if (/^\/([a-z]{2,3}\/)?(b|booking|account|auth|business|loyalty)(\/|$)/.test(pathname)) {
      return NextResponse.redirect(`https://varaaai.com${pathname}${req.nextUrl.search}`);
    }
    const url = req.nextUrl.clone();
    url.pathname = pathname.startsWith("/life") ? pathname : `/life${pathname === "/" ? "" : pathname}`;
    return NextResponse.rewrite(url);
  }
  if (host && !OWN_HOST.test(host) && !skipped) {
    const { slug, paused } = await slugForHost(host);
    if (!slug && paused) {
      const url = req.nextUrl.clone();
      url.pathname = `/site/${paused}/domain-paused`;
      return NextResponse.rewrite(url);
    }
    if (slug) {
      // Booking, account and dashboard pages live on varaaai.com itself.
      if (/^\/([a-z]{2,3}\/)?(b|booking|account|auth|business|loyalty)(\/|$)/.test(pathname)) {
        return NextResponse.redirect(`https://varaaai.com${pathname}${req.nextUrl.search}`);
      }
      const url = req.nextUrl.clone();
      url.pathname = `/site/${slug}${pathname === "/" ? "" : pathname}`;
      return NextResponse.rewrite(url);
    }
  }
  if (skipped) return NextResponse.next();

  // Loyalty QRs used to open the salon dashboard with ?code=; the card now
  // has its own page that everyone (and the salon's staff) can use.
  const oldCardQr = pathname.match(/^(\/[a-z]{2,3})?\/business\/dashboard\/loyalty\/?$/);
  const code = searchParams.get("code");
  if (oldCardQr && code) {
    const url = req.nextUrl.clone();
    url.pathname = `${oldCardQr[1] ?? ""}/loyalty/${encodeURIComponent(code.trim().toUpperCase())}`;
    url.search = "";
    return NextResponse.redirect(url);
  }
  if (PREVIEW_BOTS.test(req.headers.get("user-agent") ?? "")) {
    const headers = new Headers(req.headers);
    headers.delete("accept-language");
    return intl(new NextRequest(req.url, { headers }));
  }
  const languages = withEnglishLast(req);
  if (languages) {
    const headers = new Headers(req.headers);
    headers.set("accept-language", languages);
    return intl(new NextRequest(req.url, { headers }));
  }
  return intl(req);
}

export const config = {
  // Every path except static build files; SKIP above keeps the platform's
  // own handling exactly as before for our own hosts.
  matcher: ["/((?!_next/static|_next/image).*)"],
};

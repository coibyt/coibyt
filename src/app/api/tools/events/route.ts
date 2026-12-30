import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { isFoodId } from "@/lib/restaurants/data";
import { isFleaId } from "@/lib/flea/data";
import { isImportId } from "@/lib/imports/data";
import { isShopId } from "@/lib/groceries/data";
import { LISTING_IDS, MARKETS, VARAAAI_SLUGS, places, serviceSlugs } from "@/lib/listings";

// "<market>-<service>-<place>" of every directory page, as DirectoryMap counts them.
const DIRECTORY_PAGES = new Set(
  Object.values(MARKETS).flatMap((m) => serviceSlugs(m).flatMap((s) => places(m).map((p) => `${m.id}-${s}-${p}`))),
);

// Only these (tool, event) pairs are counted — anything else is ignored.
const ALLOWED: Record<string, string[]> = {
  price_list: ["open", "download_pdf", "download_png", "cta_click", "translate", "import"],
  qr_poster: ["open", "download_pdf", "download_png", "cta_click"],
  // /loyalty-lite: a page view, and closing the welcome sign-up card.
  loyalty_lite: ["open", "popup_close"],
  // /salon-quiz: page view, first question, start of part 2, the plan shown,
  // the sign-up button, and the spoken intro played.
  salon_quiz: ["open", "start", "halfway", "finish", "cta_click", "audio"],
};

/** Salon directory (/salongit/…): "out:<listing id>", "claim:<listing id>",
 * "book:<VaraaAi salon slug>", "map:<id>" / "gmaps:<id>" (opened the
 * Google map / Google Maps) — only ids that exist are counted. */
async function listingEventOk(event: string) {
  // A restaurant of the Asian restaurant guide: "out:food-<id>".
  const food = /^(?:out|gmaps|fb|fbshow|ig|tel|video):(food-[a-z0-9-]{2,100})$/.exec(event);
  if (food && (await isFoodId(food[1], "food-"))) return true;
  // A store of the Asian grocery guide: "out:shop-<id>".
  const shop = /^(?:out|gmaps|fb|fbshow|ig|tel|video):(shop-[a-z0-9-]{2,100})$/.exec(event);
  if (shop && (await isShopId(shop[1], "shop-"))) return true;
  // A place of the second-hand guide: "out:flea-<id>".
  const flea = /^(?:out|gmaps|fb|ig|tel):(flea-[a-z0-9-]{2,100})$/.exec(event);
  if (flea && (await isFleaId(flea[1], "flea-"))) return true;
  // A store with imported goods in Vietnam: "out:import-<id>".
  const imported = /^(?:out|gmaps|tel|video):(import-[a-z0-9-]{2,100})$/.exec(event);
  if (imported && (await isImportId(imported[1], "import-"))) return true;
  const m = /^(out|claim|book|map|gmaps|profile|newtab|zalo|wa|fb|fbshow|tt|ig|tab|closed|view|tel|msg|remind):([a-z0-9-]{2,80})$/.exec(event);
  if (!m) return false;
  if (m[1] === "map" && DIRECTORY_PAGES.has(m[2])) return true; // a directory page's map
  if (m[1] === "map" && m[2].startsWith("home-") && m[2].slice(5) in MARKETS) return true; // the home page map
  return m[1] === "book" ? VARAAAI_SLUGS.has(m[2]) : LISTING_IDS.has(m[2]) || VARAAAI_SLUGS.has(m[2]);
}

/** Salon-owner page (/business) quick sign-up: each step, optionally followed
 * by ":<utm_content of the ad>" so the funnel can be read per ad. */
function signupEventOk(event: string) {
  return /^(view|focus|open|submit|success|fail|exists|zalo|wa|chat|setup_focus|setup_submit|setup_success|setup_fail|self|proof|demo_open|demo_page|demo_time|demo_done|demo_form)(:[a-z0-9_-]{1,60})?$/.test(event);
}

/** /website (self-serve website plan): page view, a template previewed or
 * opened, the sheet submitted, success and failure — ":<template slug>" on some. */
function websitePlanEventOk(event: string) {
  return /^(page|view|about|open|submit|success|fail)(:[a-z0-9-]{2,80})?$/.test(event);
}

/** Public — anonymous usage counters for the free marketing tools. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const tool = typeof body?.tool === "string" ? body.tool : "";
  const event = typeof body?.event === "string" ? body.event : "";
  const ok =
    tool === "listing" ? await listingEventOk(event) : tool === "business_signup" ? signupEventOk(event) : tool === "website_plan" ? websitePlanEventOk(event) : !!ALLOWED[tool]?.includes(event);
  if (!ok) return NextResponse.json({ ok: false }, { status: 400 });
  if (!rateLimit(`tool-ev:${await clientIp()}`, 120, 60 * 60_000)) return NextResponse.json({ ok: false }, { status: 429 });
  const visitorId = typeof body?.visitorId === "string" && /^[\w-]{8,64}$/.test(body.visitorId) ? body.visitorId : null;
  await prisma.toolEvent.create({ data: { tool, event, visitorId } });
  return NextResponse.json({ ok: true });
}

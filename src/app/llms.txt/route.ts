import { prisma } from "@/lib/prisma";
import { SITE } from "@/lib/seo";
import { TOOLKIT_COUNTRIES } from "@/lib/toolkit/calc";
import { CONTRACT_TEXT, FORMS_PATHS, TRADES, TRADE_TEXT, contractPath } from "@/lib/toolkit/forms";
import { cityCounts, count, loadPlaces, sumsOf } from "@/lib/restaurants/data";
import { COUNTRIES, cityName } from "@/lib/restaurants/names";
import { MARKETS, countryOf, pagePath, serviceSlugs, type Country } from "@/lib/listings";
import { COUNTRY_NAME } from "@/lib/listings/regions";
import { BASE as FOOD_PATH, BUFFET, hasBuffet } from "@/lib/restaurants/types";
import { REGION_LIST } from "@/lib/restaurants/regions";
import { listTitle, scopePath, type Scope } from "@/lib/restaurants/titles";
import { MIN_CITY, liveShopRegions, loadStores } from "@/lib/groceries/data";
import { marketsOf } from "@/lib/groceries/markets";
import { shopBase } from "@/lib/groceries/regions";
import { groceryTitle, listPath } from "@/lib/groceries/titles";
import { SHOP_BASE } from "@/lib/groceries/types";
import { FLEA_MIN_CITY, loadFleas } from "@/lib/flea/data";
import { FLEA_BASE } from "@/lib/flea/types";
import { loadImports } from "@/lib/imports/data";
import { CHAINS, CITIES } from "@/lib/imports/names";
import { IMPORTS } from "@/lib/imports/strings";
import { IMPORT_BASE } from "@/lib/imports/types";
import { videoLlmsLines } from "@/lib/video/feeds";
import { wikiLlmsLines } from "@/lib/wiki/sitemap";

// Lists the live salons, so it is built per request (and cached for an hour).
export const dynamic = "force-dynamic";

/** The salon directory: one line per country, with its biggest cities. */
function directoryLines(): string[] {
  const all = Object.values(MARKETS);
  return [...new Set(all.map(countryOf))].map((c: Country) => {
    const cities = all.filter((m) => countryOf(m) === c).sort((a, b) => b.listings.length - a.listings.length);
    const links = cities.slice(0, 8).map((m) => `[${m.placeNames[m.city].en}](${SITE}/en${pagePath(m, serviceSlugs(m)[0], m.city)})`);
    const kind = c === "AU" || c === "TH" || c === "JP" ? "nail salons" : "beauty salons";
    return `- ${COUNTRY_NAME[c].en}: ${cities.reduce((n, m) => n + m.listings.length, 0)} ${kind} in ${cities.length} cities: ${links.join(", ")}`;
  });
}

/** /llms.txt — a short plain-text guide to VaraaAi for AI assistants
 * (llmstxt.org): what the site is, who it is for, and the pages worth reading. */
export async function GET() {
  const salons = await prisma.business
    .findMany({
      where: { status: "APPROVED", isDemo: false },
      select: { slug: true, name: true, city: true, categories: { select: { category: { select: { slug: true } } } } },
      orderBy: { updatedAt: "desc" },
      take: 200,
    })
    .catch(() => []);

  const food = await loadPlaces();
  const shops = await loadStores();
  const fleas = await loadFleas();
  const imports = await loadImports();
  // Every other country of the restaurant guide.
  const abroad = (
    await Promise.all(
      REGION_LIST.filter((r) => r.path).map(async (region) => {
        const s = await sumsOf(region);
        const line = (of: Scope, n: number) => `- [${listTitle({ ...of, region }, "en")}](${SITE}/en${scopePath({ ...of, region })}): ${n}`;
        return [
          region.base ? `## ${listTitle({ region }, "en")}` : `## Asian restaurants ${region.in.en}`,
          `${line({}, s.total)} restaurants with address, opening hours, dishes and prices where the restaurant publishes them. Data from OpenStreetMap and the restaurants' own websites; each page says when it was checked`,
          ...(region.halal ? [line({ halal: true }, s.halal)] : []),
          ...(region.lunch ? [line({ lunch: true }, s.lunch)] : []),
          ...(s.buffet ? [line({ buffet: true }, s.buffet)] : []),
          ...s.kitchens.filter(([c, n]) => c !== "asian" && n >= 3).map(([c, n]) => line({ country: c }, n)),
          ...cityCounts(s).slice(0, region.path === "france" ? 40 : 12).map(([c, n]) => line({ city: c }, n)),
          "",
        ];
      }),
    )
  ).flat();
  const shopsAbroad = (
    await Promise.all(
      (await liveShopRegions()).filter((x) => x.region.path).map(async ({ region: r, n }) => [
        `## ${groceryTitle(undefined, "en", r)}`,
        `- [${groceryTitle(undefined, "en", r)}](${SITE}/en${shopBase(r)}): ${n} stores with address, opening hours, countries of origin, what they sell and delivery where a source says so. Data from OpenStreetMap and the stores' own pages; each page says when it was checked`,
        ...marketsOf(r.id).map((m) => `- [${m.title.en ?? m.name}](${SITE}/en${shopBase(r)}/${m.slug}): ${m.lead.en ?? m.address}`),
        ...count((await loadStores(r)).map((p) => p.city)).filter(([, k]) => k >= MIN_CITY).slice(0, 12).map(([c, k]) => `- [${groceryTitle(c, "en", r)}](${SITE}/en${listPath(r, c)}): ${k}`),
        "",
      ]),
    )
  ).flat();
  const lines = [
    "# VaraaAi",
    "",
    "> VaraaAi (varaaai.com) is a free online booking platform and salon-management system for beauty businesses: nail salons, hair salons, lash and brow studios, spas, massage and skincare clinics. Customers find a salon and book an appointment 24/7; salon owners get an online booking page, a calendar, staff and income tools, loyalty cards, gift cards, marketing and their own website. It is available in Finnish, English and Vietnamese and is used mainly in Finland and Vietnam.",
    "",
    "Key facts:",
    "- For salon owners VaraaAi is free: sign-up, online bookings, staff, reminders, loyalty cards, gift cards and the salon's own website, with no credit card, no hidden fees and no booking limits.",
    "- Customers book without phone calls: real free times, instant confirmation, reminders, and reviews only from people who actually booked.",
    "- Languages: the main ones are Finnish (/fi), English (/en) and Vietnamese (no prefix); the interface is available in 35 languages. The same page exists in each language.",
    "- Each salon has a public profile at /b/{salon} with services, prices, opening hours, address, reviews and a Book button.",
    "",
    "## For customers",
    `- [Find and book a salon](${SITE}/en): search by service, city or \u201cnear me\u201d`,
    `- [Search salons](${SITE}/en/search): filter by category (nails, hair, lashes and brows, spa and massage, skincare, makeup, wellness) and city`,
    `- [All salons, services and cities](${SITE}/en/directory)`,
    `- [VaraaAi app](${SITE}/en/app): install on iPhone or Android`,
    "",
    "## Salon directory",
    "Salons by city with address, services, prices and booking link. Details come from the salons' own websites and Overture Maps open data; prices are the salons' own, in local currency, with the date they were checked.",
    ...directoryLines(),
    "",
    "## Asian restaurants in Finland",
    `- [Asian restaurants in Finland](${SITE}/en${FOOD_PATH}): ${food.length} restaurants with address, opening hours, dishes, prices, lunch buffet, owner and branches where the restaurant publishes them. Data from OpenStreetMap and the restaurants' own websites; each page says when it was checked`,
    `- [Asian buffets in Finland](${SITE}/en${BUFFET}): ${food.filter(hasBuffet).length} restaurants with a buffet; lunch buffet prices and times from their own websites, by town`,
    ...count(food.flatMap((p) => p.countries)).filter(([c, n]) => c !== "asian" && n >= 3).map(([c, n]) => `- [${COUNTRIES[c].adj.en} restaurants in Finland](${SITE}/en${FOOD_PATH}/${c}): ${n}`),
    ...count(food.map((p) => p.city)).slice(0, 12).map(([c, n]) => `- [Asian restaurants in ${cityName(c)}](${SITE}/en${FOOD_PATH}/${c}): ${n}`),
    "",
    ...abroad,
    "## Asian grocery stores in Finland",
    `- [Asian grocery stores in Finland](${SITE}/en${SHOP_BASE}): ${shops.length} stores with address, opening hours, countries of origin, what they sell (fresh herbs, fish sauce, rice, rice noodles, frozen food, seafood, spices, home goods) and delivery where a source says so. Data from OpenStreetMap, the company register and the stores' own pages; each page says when it was checked`,
    ...count(shops.map((p) => p.city)).filter(([, n]) => n >= MIN_CITY).map(([c, n]) => `- [Asian grocery stores in ${cityName(c)}](${SITE}/en${SHOP_BASE}/${c}): ${n}`),
    "",
    ...shopsAbroad,
    "## Flea markets and second-hand shops in Finland",
    `- [Flea markets and second-hand shops in Finland](${SITE}/en${FLEA_BASE}): ${fleas.length} self-service flea markets, charity shops, reuse centres, second-hand clothes shops and outlets with address, opening hours, what they sell, and student discounts and table prices where a source says so. Data from OpenStreetMap and the shops' own pages; each page says when it was checked`,
    ...count(fleas.map((p) => p.city)).filter(([, n]) => n >= FLEA_MIN_CITY).map(([c, n]) => `- [Flea markets and second-hand shops in ${cityName(c)}](${SITE}/en${FLEA_BASE}/${c}): ${n}`),
    "",
    "## Imported goods stores in Vietnam",
    `- [${IMPORTS.en.title}](${SITE}/en${IMPORT_BASE}): ${imports.length} stores of ${Object.values(CHAINS).map((c) => c.name).join(", ")} with address, opening hours, countries of origin and what they sell where the chain says so, and how to read the Vietnamese supplementary label (Decree 37/2026/NĐ-CP). Data from the chains' own sites. VaraaAi does not verify that goods are genuine`,
    ...Object.entries(CITIES).map(([c, { in: where }]) => `- [${IMPORTS.en.cityTitle(where.en)}](${SITE}/en${IMPORT_BASE}/${c}): ${imports.filter((p) => p.city === c).length}`),
    "",
    "## For salon owners",
    `- [VaraaAi for salons](${SITE}/en/business): every feature, how to start, and frequently asked questions`,
    `- [Free loyalty cards](${SITE}/en/loyalty-lite): QR stamp cards for salon customers, ready in 30 seconds`,
    `- [Salon booking software in Finland compared](${SITE}/en/ajanvarausjarjestelma-vertailu): Timma, Fresha, Vello, Booksalon and VaraaAi: monthly prices, commissions, limits, with sources`,
    `- [Salon toolkit](${SITE}/en/wiki/salon-toolkit): opening cost calculator, Excel and Word templates, checklists for opening a salon in Finland, Germany, the UK, Poland, Czechia and Vietnam`,
    ...TOOLKIT_COUNTRIES.map((c) => `- [${CONTRACT_TEXT[c].en.title}](${SITE}/en${contractPath(c)}): ${CONTRACT_TEXT[c].en.lead} Free Word drafts, with the rules on trial periods and notice`),
    ...TRADES.map((t) => `- [${TRADE_TEXT[t].en.title}](${SITE}/en${FORMS_PATHS[t]}): ${TRADE_TEXT[t].en.lead}`),
    `- [Nail salon opening file](${SITE}/en/wiki/salon-toolkit/nail-salon-plan): dated tasks, reserve fund, permits, shopping list and first-year tax dates for opening a nail salon in Vietnam or Finland`,
    `- [Nail salon premises](${SITE}/en/wiki/salon-toolkit/premises): scorecard for comparing three premises, nine lease checks, and a deposit note and handover record in Vietnamese for renting in Vietnam`,
    `- [Salon suppliers](${SITE}/en/wiki/salon-toolkit/suppliers): shops and wholesalers for salon products and equipment in the same six countries`,
    `- [Salon Market](${SITE}/en/market): free classifieds for salon jobs, salons for sale and used equipment`,
    `- [Free multilingual price list maker](${SITE}/en/tools/price-list): up to 3 languages side by side, AI translation, booking QR code, printable PDF`,
    `- [Free QR booking poster maker](${SITE}/en/tools/qr-poster)`,
    `- [Free salon check](${SITE}/en/salon-check): scores a salon's website, Google, Facebook and Instagram presence in 60 seconds`,
    `- [2-minute salon quiz](${SITE}/en/salon-quiz): 12 questions for salon owners, then a plan of what to set up first`,
    `- [Help centre](${SITE}/en/help/getting-started): step-by-step guides to every feature`,
    `- [Support](${SITE}/en/support)`,
    `- [VaraaAi Academy](${SITE}/en/academy): free video courses for salon owners, beauty professionals and customers`,
    "",
    ...videoLlmsLines(),
    ...wikiLlmsLines(),
    "## Salons on VaraaAi",
    ...salons.map((s) => {
      const cats = s.categories.map((c) => c.category.slug).join(", ");
      const where = [s.city?.trim(), cats].filter(Boolean).join(" \u2014 ");
      return `- [${s.name}](${SITE}/en/b/${s.slug})${where ? `: ${where}` : ""}`;
    }),
    "",
    "## Policies",
    `- [Privacy](${SITE}/en/privacy)`,
    `- [Terms](${SITE}/en/terms)`,
    `- [Sitemap](${SITE}/sitemap.xml)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}

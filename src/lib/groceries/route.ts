// What an address under /asian-groceries shows. The four page files hand over their parts:
//   Finland          <town>, <town>/<store>
//   other countries  <country>, <country>/<town | market>, <country>/<town>/<store | suburb>
import type { Metadata } from "next";
import { groceryLead, groceryTitle, listPath, type Suburb } from "./titles";
import { cityStores, loadStores, storeIndexable, suburbPages } from "./data";
import { marketsOf, type Market } from "./markets";
import { shopMeta } from "./meta";
import { cityName, inCity, inPlace } from "./names";
import { SHOP_REGIONS, shopBase, shopLangIn, shopRegionByPath, type ShopRegion } from "./regions";
import { storeName, storePath, type Lang, type Store } from "./types";

export type ShopPage = { region: ShopRegion; lang: Lang } & ({ kind: "list"; city?: string; suburb?: Suburb; stores: Store[] } | { kind: "store"; store: Store } | { kind: "market"; market: Market });

export async function findShopPage(locale: string, parts: string[]): Promise<ShopPage | null> {
  const abroad = shopRegionByPath(parts[0] ?? "");
  const region = abroad ?? SHOP_REGIONS.FI;
  const [city, slug, ...more] = abroad ? parts.slice(1) : parts;
  const all = await loadStores(region);
  if (more.length || !all.length) return null;
  const at = { region, lang: shopLangIn(locale, region) };
  if (!city) return { ...at, kind: "list", stores: all };
  if (slug) {
    const store = all.find((p) => p.city === city && p.slug === slug);
    if (store) return { ...at, kind: "store", store };
    // No store has the name of a suburb of its city (checked when the data is made).
    const suburb = suburbPages(all, city).find(([s]) => s === slug);
    return suburb ? { ...at, kind: "list", city, suburb: { slug, name: suburb[1] }, stores: all.filter((p) => p.city === city && p.district === slug) } : null;
  }
  const market = marketsOf(region.id).find((m) => m.slug === city);
  if (market) return { ...at, kind: "market", market };
  const stores = cityStores(all, city);
  return stores ? { ...at, kind: "list", city, stores } : null;
}

export async function shopPageMeta(locale: string, parts: string[]): Promise<Metadata> {
  const f = await findShopPage(locale, parts);
  if (!f) return {};
  const { region, lang } = f;
  if (f.kind === "list") return shopMeta({ title: groceryTitle(f.city, lang, region, f.suburb), description: groceryLead(f.city, f.stores, lang), path: listPath(region, f.city, f.suburb), lang, region });
  if (f.kind === "market") return shopMeta({ title: f.market.title[lang] ?? f.market.name, description: f.market.lead[lang] ?? "", path: `${shopBase(region)}/${f.market.slug}`, lang, region });
  const p = f.store;
  const what = { vi: `siêu thị châu Á ${inPlace(p, "vi", region)}`, en: `Asian grocery store ${inPlace(p, "en", region)}`, fi: `aasialainen ruokakauppa, ${cityName(p.city, region, "fi")}`, pl: `sklep azjatycki ${inCity(p.city, "pl", region)}`, de: `Asiamarkt ${inCity(p.city, "de", region)}`, cs: `asijské potraviny ${inCity(p.city, "cs", region)}` }[lang];
  const end = { vi: "Giờ mở cửa, hàng có bán, đường đi và đánh giá.", en: "Opening hours, goods, directions and reviews.", fi: "Aukioloajat, valikoima, reittiohjeet ja arvostelut.", pl: "Godziny otwarcia, asortyment, dojazd i opinie.", de: "Öffnungszeiten, Sortiment, Anfahrt und Bewertungen.", cs: "Otevírací doba, sortiment, trasa a recenze." }[lang];
  return shopMeta({ title: `${storeName(p)}: ${what}`, description: p.story?.[lang] ?? `${storeName(p)}, ${what}${p.address ? `, ${p.address}` : ""}. ${end}`, path: storePath(p), lang, region, index: storeIndexable(p) });
}

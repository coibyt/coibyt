// The written introduction of a store in Czech (see article.ts: only what is known, the rest is left out).
// Names are never inflected.
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import { hoursText, showHours } from "@/lib/restaurants/article";
import { distance, placePath, regionBase, type Place } from "@/lib/restaurants/types";
import { weekHours } from "./article";
import type { Market } from "./markets";
import { SHOP_COUNTRIES, goodsText, inCity, join } from "./names";
import { shopBase, shopRegionOf } from "./regions";
import { storeName, type Store } from "./types";

const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function storeArticleCs(p: Store, nearFood: { place: Place; km: number }[], hasCityPage: boolean, market?: Market): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const region = shopRegionOf(p.id);
  const base = shopBase(region);
  const n = storeName(p);
  const at = inCity(p.city, "cs", region);
  const h = hoursText(weekHours(p) as unknown as Place, "cs");
  const sections: ArticleSection[] = [];
  const add = (id: string, title: string, paragraphs: (string | false | null | undefined)[]) => {
    const ps = paragraphs.filter((x): x is string => !!x);
    if (ps.length) sections.push({ id, title, paragraphs: ps });
  };

  add("gioi-thieu", `${n}: o obchodu`, [
    `**${n}** je obchod s asijskými potravinami ${at}.${p.address ? ` Adresa: ${p.address}.` : ""}`,
    p.story?.cs,
    p.countries.length > 0 && `Zboží ze zemí: ${join(p.countries.map((c) => SHOP_COUNTRIES[c].name.cs), "cs")}.`,
    !!p.goods?.length && `Podle našich informací tu koupíte: ${goodsText(p.goods, "cs")}.`,
    !!p.since && `Obchod funguje od roku **${p.since}**.`,
    !!p.owner?.cs && `${upper(p.owner.cs).replace(/\.$/, "")}.`,
  ]);
  add("mua-online", "Rozvoz a e-shop", [p.deliveryNote?.cs]);
  add("vi-tri", "V okolí", [
    nearFood.length > 0 && `Kde se poblízku najíst: ${join(nearFood.map((x) => `[${x.place.name.replace(/[[\]()]/g, "")}](${placePath(x.place)}) (${distance(x.km, "cs")})`), "cs")}.`,
    market && `Obchod je v areálu [${market.name}](${base}/${market.slug}).`,
    hasCityPage ? `Podívejte se na všechny [asijské potraviny ${at}](${base}/${p.city}).` : `Podívejte se na všechny [asijské potraviny ${region.food.in.cs}](${base}) a [asijské restaurace](${regionBase(region.food)}).`,
  ]);

  // Answers only from the data
  const faq: ArticleFaq[] = [];
  const src = p.hoursFrom === "osm" ? " (podle OpenStreetMap)" : "";
  if (p.address) faq.push({ q: `Kde najdu ${n}?`, a: `Adresa: ${p.address}.` });
  if (p.hours && h) {
    const su = p.hours[6];
    faq.push({ q: `Kdy má ${n} otevřeno?`, a: upper(`${h}${src}.`) });
    faq.push({ q: `Má ${n} otevřeno v neděli?`, a: su ? `Ano, v neděli ${showHours(su)}${src}.` : `Ne, v neděli je zavřeno${src}.` });
  }
  if (p.onlineShop) faq.push({ q: `Má ${n} e-shop?`, a: `Ano, na adrese ${new URL(p.onlineShop).host.replace(/^www\./, "")}.` });
  if (p.phone) faq.push({ q: `Jak kontaktovat ${n}?`, a: `Zavolejte na číslo ${p.phone}.` });
  return { sections, faq };
}

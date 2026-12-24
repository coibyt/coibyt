// The written introduction of a store in German (see article.ts: only what is known, the rest is left out).
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import { hoursText, showHours } from "@/lib/restaurants/article";
import { distance, placePath, regionBase, type Place } from "@/lib/restaurants/types";
import { weekHours } from "./article";
import type { Market } from "./markets";
import { SHOP_COUNTRIES, goodsText, inCity, join } from "./names";
import { shopBase, shopRegionOf } from "./regions";
import { storeName, type Store } from "./types";

const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function storeArticleDe(p: Store, nearFood: { place: Place; km: number }[], hasCityPage: boolean, market?: Market): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const region = shopRegionOf(p.id);
  const base = shopBase(region);
  const n = storeName(p);
  const at = inCity(p.city, "de", region);
  const h = hoursText(weekHours(p) as unknown as Place, "de");
  const sections: ArticleSection[] = [];
  const add = (id: string, title: string, paragraphs: (string | false | null | undefined)[]) => {
    const ps = paragraphs.filter((x): x is string => !!x);
    if (ps.length) sections.push({ id, title, paragraphs: ps });
  };

  add("gioi-thieu", `Über ${n}`, [
    `**${n}** verkauft asiatische Lebensmittel ${at}${p.address && /\d{5}/.test(p.address) ? `. Adresse: ${p.address}` : ""}.`,
    p.story?.de,
    p.countries.length > 0 && `Waren aus: ${join(p.countries.map((c) => SHOP_COUNTRIES[c].name.de), "de")}.`,
    !!p.goods?.length && `Nach unseren Informationen gibt es hier: ${goodsText(p.goods, "de")}.`,
    !!p.since && `Den Laden gibt es seit **${p.since}**.`,
    !!p.owner?.de && `${upper(p.owner.de).replace(/\.$/, "")}.`,
  ]);
  add("mua-online", "Lieferung und Onlineshop", [p.deliveryNote?.de]);
  add("vi-tri", "In der Umgebung", [
    nearFood.length > 0 && `Essen gehen in der Nähe: ${join(nearFood.map((x) => `[${x.place.name.replace(/[[\]()]/g, "")}](${placePath(x.place)}) (${distance(x.km, "de")})`), "de")}.`,
    market && `Der Laden gehört zum Gelände [${market.name}](${base}/${market.slug}).`,
    hasCityPage ? `Alle [Asiamärkte ${at}](${base}/${p.city}) ansehen.` : `Alle [Asiamärkte ${region.food.in.de}](${base}) und [asiatischen Restaurants](${regionBase(region.food)}) ansehen.`,
  ]);

  // Answers only from the data
  const faq: ArticleFaq[] = [];
  const src = p.hoursFrom === "osm" ? " (laut OpenStreetMap)" : "";
  if (p.address) faq.push({ q: `Wo ist ${n}?`, a: `Die Adresse lautet ${p.address}.` });
  if (p.hours && h) {
    const su = p.hours[6];
    faq.push({ q: `Wann hat ${n} geöffnet?`, a: upper(`${h}${src}.`) });
    faq.push({ q: `Hat ${n} sonntags geöffnet?`, a: su ? `Ja, sonntags ${showHours(su)}${src}.` : `Nein, sonntags ist geschlossen${src}.` });
  }
  if (p.onlineShop) faq.push({ q: `Hat ${n} einen Onlineshop?`, a: `Ja, unter ${new URL(p.onlineShop).host.replace(/^www\./, "")}.` });
  if (p.phone) faq.push({ q: `Wie erreiche ich ${n}?`, a: `Telefonisch unter ${p.phone}.` });
  return { sections, faq };
}

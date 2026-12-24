// The written introduction of a restaurant in Polish (see article.ts: only what is known, the rest is
// left out). Grammar decides the sentences, so names are never inflected.
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import { hoursText, osmHours, pick, showHours } from "./article";
import { kitchenOf } from "./kitchens";
import { COUNTRIES, TAGS, cityName, cuisine, inCity, join } from "./names";
import { regionOf } from "./regions";
import { distance, money, moneyRange, placePath, regionBase, type Place } from "./types";
import { listTitle } from "./titles";
import { plCount } from "./strings";

const plain = (s: string) => s.replace(/[[\]()]/g, "");
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function articlePl(p: Place, near: { place: Place; km: number }[]): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const region = regionOf(p.id);
  const base = regionBase(region);
  const price = (n: number) => money(n, "pl", region);
  const n = p.name;
  const kind = cuisine(p.countries, "pl");
  const city = cityName(p.city, region, "pl");
  const at = inCity(p.city, "pl", region);
  const c0 = p.countries[0];
  const sections: ArticleSection[] = [];
  const add = (id: string, title: string, paragraphs: (string | false | null | undefined)[], list?: string[]) => {
    const ps = paragraphs.filter((x): x is string => !!x);
    if (ps.length || list?.length) sections.push({ id, title, paragraphs: ps, ...(list?.length ? { list } : {}) });
  };

  const street = p.address?.split(",")[0];
  const spot = street ? `${at}, pod adresem ${street}` : at;
  add("gioi-thieu", `${n}: kuchnia ${kind} ${at}`, [
    pick(p.id, "lead", [
      `**${n}** to lokal z kuchnią ${instrumental(p.countries)} ${spot}.`,
      `Kuchnia ${kind} ${at}? **${n}** znajdziesz ${street ? `pod adresem ${street}` : "na mapie na tej stronie"}.`,
    ]),
    p.story?.pl,
    !p.story?.pl && kitchenOf(c0, "pl", region).text,
    `Zobacz też: [${lowerFirst(listTitle({ region, country: c0 }, "pl"))}](${base}/${c0}) i [${lowerFirst(listTitle({ region, city: p.city }, "pl"))}](${base}/${p.city}).`,
  ]);

  const dishTags = (p.tags ?? []).filter((x) => !["buffet", "vegan", "vegetarian"].includes(x)).map((x) => TAGS[x].pl);
  const priced = p.dishes?.some((d) => d.price != null);
  add(
    "mon-an",
    priced || p.mains ? `Dania i ceny: ${n}` : `Dania: ${n}`,
    [
      p.mains && (p.mains[0] === p.mains[1] ? `Dania główne według strony restauracji kosztują około **${price(p.mains[0])}**.` : `Dania główne według strony restauracji kosztują od **${price(p.mains[0])}** do **${price(p.mains[1])}**.`),
      dishTags.length > 0 && `W ofercie między innymi: ${join(dishTags, "pl")}.`,
      p.dishes && "Kilka pozycji z karty:",
    ],
    p.dishes?.map((d) => `**${d.name}**${d.note?.pl ? `: ${d.note.pl}` : ""}${d.price != null ? `, ${price(d.price)}` : ""}`),
  );
  if (!p.dishes && !p.story?.pl)
    add("mon-thuong-gap", c0 === "asian" ? "Popularne dania azjatyckie" : `Kuchnia ${COUNTRIES[c0].adj.pl}: popularne dania`, ["Nie mamy jeszcze menu tego lokalu. W restauracjach z taką kuchnią często spotkasz te dania:"], kitchenOf(c0, "pl", region).dishes.map(([d, text]) => `**${d}**: ${text}`));

  const l = p.lunch;
  if (l || p.allDayBuffet)
    add("bua-trua", p.allDayBuffet || l?.buffet ? "Lunch i bufet" : "Lunch", [
      l && `W ofercie jest **${l.buffet ? "bufet lunchowy" : "lunch"}**${l.hours ? ` (${osmHours(l.hours, "pl")})` : ""}${l.price != null ? `, cena: ${price(l.price)}` : ""}.`,
      p.allDayBuffet && `Bufet jest dostępny także poza porą lunchu${p.buffetPrice ? `, cena za osobę: ${price(p.buffetPrice)}` : ""}.`,
    ]);

  const h = hoursText(p, "pl");
  const nearby = join(near.map((x) => `[${plain(x.place.name)}](${placePath(x.place)}) (${distance(x.km, "pl")})`), "pl");
  add(
    "vi-tri",
    p.branches ? "Adres, godziny otwarcia i inne lokale" : "Adres i godziny otwarcia",
    [
      p.address ? `Adres: **${p.address}**.` : `Miasto: ${city}. Dokładne miejsce pokazuje mapa na tej stronie.`,
      h && `Godziny otwarcia: ${h.replace(/\.$/, "")}.`,
      near.length > 0 && `W pobliżu są też: ${nearby}.`,
      p.branches && "Inne lokale według strony restauracji:",
    ],
    p.branches?.map((b) => `**${b.name}**${b.address && b.address !== b.name ? `: ${b.address}` : ""}`),
  );

  const g = p.groups;
  const suits: (string | false | undefined)[] = [
    g && `Grupy i przyjęcia: restauracja przyjmuje rezerwacje grupowe${g.seats ? `, liczba miejsc: ${g.seats}` : ""}${g.room ? `, jest osobna sala${typeof g.room === "number" ? ` (liczba miejsc: ${g.room})` : ""}` : ""}.`,
    p.kids && "Rodziny z dziećmi: są dania lub ceny dla dzieci.",
    p.tags?.includes("vegan") ? "Wegetarianie i weganie: znajdą coś w karcie." : p.tags?.includes("vegetarian") && "Wegetarianie: znajdą coś w karcie.",
    (p.takeaway || p.delivery) && `Osoby w pośpiechu: ${join([p.takeaway && "dania na wynos", p.delivery && "dowóz"].filter(Boolean) as string[], "pl")}.`,
    p.catering && "Firmy i wydarzenia: dostępny jest catering.",
    p.alcohol && "Dłuższy wieczór: w karcie są napoje alkoholowe.",
    p.wheelchair && "Osoby na wózkach: według OpenStreetMap lokal jest dostępny.",
    p.vietnamese && "Osoby mówiące po wietnamsku: strona restauracji ma wersję wietnamską.",
  ];
  add("phu-hop", "Dla kogo?", [], suits.filter((x): x is string => !!x));

  add("cong-ty", "Właściciele i firma", [
    !!p.since && `Działa od **${p.since}** roku.`,
    p.owner?.pl && `O właścicielach strona restauracji mówi: ${p.owner.pl}.`,
    p.branches && `Oprócz tego adresu strona wymienia jeszcze ${p.branches.length} ${plCount(p.branches.length, "lokal", "lokale", "lokali")}.`,
  ]);

  const faq: ArticleFaq[] = [];
  const src = p.hoursFrom === "osm" ? " (według OpenStreetMap)" : "";
  faq.push({ q: `Gdzie jest ${n}?`, a: p.address ? `Adres: ${p.address}.` : `Miasto: ${city}. Dokładne miejsce jest na mapie.` });
  if (p.hours && h) {
    faq.push({ q: `W jakich godzinach otwarta jest restauracja ${n}?`, a: `Godziny otwarcia: ${h.replace(/\.$/, "")}${src}.` });
    faq.push({ q: `Czy ${n} jest otwarte w niedzielę?`, a: p.hours[6] ? `Tak, w niedziele ${showHours(p.hours[6])}${src}.` : `Nie, w niedziele lokal jest zamknięty${src}.` });
  }
  if (l) faq.push({ q: `Czy ${n} ma lunch?`, a: `Tak${l.buffet ? ", w formie bufetu" : ""}${l.price != null ? `, cena: ${price(l.price)}` : ""}${l.hours ? `, ${osmHours(l.hours, "pl")}` : ""}.`.replace("..", ".") });
  if (p.mains) faq.push({ q: `Ile kosztuje jedzenie w ${n}?`, a: `Dania główne: ${moneyRange(p.mains, "pl", region)} według strony restauracji.` });
  if (p.tags?.includes("vegan") || p.tags?.includes("vegetarian")) faq.push({ q: `Czy ${n} ma dania wegetariańskie?`, a: p.tags.includes("vegan") ? "Tak, wegetariańskie i wegańskie." : "Tak, w karcie są dania wegetariańskie." });
  if (p.phone) faq.push({ q: `Jak skontaktować się z ${n}?`, a: `Telefon: ${p.phone}${p.website ? ". Restauracja ma też własną stronę" : ""}.` });
  return { sections, faq };
}

/** "z kuchnią wietnamską i tajską" */
const instrumental = (countries: string[]) => join(countries.slice(0, 3).map((c) => COUNTRIES[c].adj.pl.replace(/a$/, "ą")), "pl");

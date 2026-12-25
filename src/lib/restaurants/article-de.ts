// The written introduction of a restaurant in German (see article.ts: only what is known, the rest is
// left out). COUNTRIES[…].adj.de is the feminine/plural form ("vietnamesische"), as in "… Küche".
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import { hoursText, osmHours, pick, showHours } from "./article";
import { kitchenOf } from "./kitchens";
import { COUNTRIES, TAGS, cityName, cuisine, inCity, join } from "./names";
import { regionOf } from "./regions";
import { distance, money, moneyRange, placePath, regionBase, type Place } from "./types";
import { listTitle } from "./titles";

const plain = (s: string) => s.replace(/[[\]()]/g, "");
const dot = (s: string) => `${s.replace(/\.$/, "")}.`;

export function articleDe(p: Place, near: { place: Place; km: number }[]): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const region = regionOf(p.id);
  const base = regionBase(region);
  const price = (n: number) => money(n, "de", region);
  const n = p.name;
  const kind = cuisine(p.countries, "de");
  const city = cityName(p.city, region, "de");
  const at = inCity(p.city, "de", region);
  const c0 = p.countries[0];
  const sections: ArticleSection[] = [];
  const add = (id: string, title: string, paragraphs: (string | false | null | undefined)[], list?: string[]) => {
    const ps = paragraphs.filter((x): x is string => !!x);
    if (ps.length || list?.length) sections.push({ id, title, paragraphs: ps, ...(list?.length ? { list } : {}) });
  };

  const street = p.address?.split(",")[0];
  const spot = street ? `${at} (${street})` : at;
  add("gioi-thieu", `${n}: ${kind} Küche ${at}`, [
    pick(p.id, "lead", [
      `**${n}** bietet ${kind} Küche ${spot}.`,
      `Lust auf ${kind} Küche? **${n}** findest du ${spot}.`,
    ]),
    p.story?.de,
    !p.story?.de && kitchenOf(c0, "de", region).text,
    `Mehr davon: [${listTitle({ region, country: c0, city: p.city }, "de")}](${base}/${c0}/${p.city}) und [${listTitle({ region, city: p.city }, "de")}](${base}/${p.city}).`,
  ]);

  const dishTags = (p.tags ?? []).filter((x) => !["buffet", "vegan", "vegetarian"].includes(x)).map((x) => TAGS[x].de);
  const priced = p.dishes?.some((d) => d.price != null);
  add(
    "mon-an",
    priced || p.mains ? `Gerichte und Preise: ${n}` : `Gerichte: ${n}`,
    [
      p.mains && (p.mains[0] === p.mains[1] ? `Hauptgerichte kosten laut Website etwa **${price(p.mains[0])}**.` : `Hauptgerichte kosten laut Website zwischen **${price(p.mains[0])}** und **${price(p.mains[1])}**.`),
      dishTags.length > 0 && `Auf der Karte unter anderem: ${join(dishTags, "de")}.`,
      p.dishes && "Einige Gerichte von der Karte:",
    ],
    p.dishes?.map((d) => `**${d.name}**${d.note?.de ? `: ${d.note.de}` : ""}${d.price != null ? `, ${price(d.price)}` : ""}`),
  );
  if (!p.dishes && !p.story?.de)
    add("mon-thuong-gap", `Beliebte Gerichte der ${COUNTRIES[c0].adj.de.replace(/e$/, "en")} Küche`, ["Die Speisekarte dieses Restaurants haben wir noch nicht. Diese Gerichte findest du in solchen Restaurants häufig:"], kitchenOf(c0, "de", region).dishes.map(([d, text]) => `**${d}**: ${text}`));

  const l = p.lunch;
  if (l || p.allDayBuffet)
    add("bua-trua", p.allDayBuffet || l?.buffet ? "Mittagstisch und Buffet" : "Mittagstisch", [
      l && `Es gibt ${l.buffet ? "ein **Mittagsbuffet**" : "einen **Mittagstisch**"}${l.hours ? ` (${osmHours(l.hours, "de")})` : ""}${l.price != null ? ` ab ${price(l.price)}` : ""}.`,
      p.allDayBuffet && `Buffet oder „All you can eat“ gibt es auch außerhalb der Mittagszeit${p.buffetPrice != null ? `, ab ${price(p.buffetPrice)}` : ""}.`,
    ]);

  const h = hoursText(p, "de");
  const nearby = join(near.map((x) => `[${plain(x.place.name)}](${placePath(x.place)}) (${distance(x.km, "de")})`), "de");
  add(
    "vi-tri",
    p.branches ? "Adresse, Öffnungszeiten und weitere Standorte" : "Adresse und Öffnungszeiten",
    [
      p.address ? `Adresse: **${p.address}**.` : `Stadt: ${city}. Den genauen Ort zeigt die Karte auf dieser Seite.`,
      h && `Öffnungszeiten: ${dot(h)}`,
      near.length > 0 && `In der Nähe: ${nearby}.`,
      p.branches && "Weitere Standorte laut Website:",
    ],
    p.branches?.map((b) => `**${b.name}**${b.address && b.address !== b.name ? `: ${b.address}` : ""}`),
  );

  const g = p.groups;
  const suits: (string | false | undefined)[] = [
    g && `Gruppen und Feiern: Reservierungen für Gruppen sind möglich${g.seats ? `, ${g.seats} Plätze` : ""}${g.room ? `, mit eigenem Raum${typeof g.room === "number" ? ` für ${g.room} Personen` : ""}` : ""}.`,
    p.kids && "Familien: Es gibt Gerichte oder Preise für Kinder.",
    p.tags?.includes("vegan") ? "Vegetarisch und vegan: Passende Gerichte stehen auf der Karte." : p.tags?.includes("vegetarian") && "Vegetarisch: Passende Gerichte stehen auf der Karte.",
    (p.takeaway || p.delivery) && `Wenn es schnell gehen muss: ${join([p.takeaway && "Essen zum Mitnehmen", p.delivery && "Lieferung"].filter(Boolean) as string[], "de")}.`,
    p.catering && "Firmen und Veranstaltungen: Catering ist möglich.",
    p.alcohol && "Ein längerer Abend: Es gibt alkoholische Getränke.",
    p.wheelchair && "Mit Rollstuhl: laut OpenStreetMap zugänglich.",
    p.vietnamese && "Gäste, die Vietnamesisch sprechen: Die Website gibt es auch auf Vietnamesisch.",
  ];
  add("phu-hop", "Für wen passt es?", [], suits.filter((x): x is string => !!x));

  add("cong-ty", "Wer dahintersteht", [
    !!p.since && `Seit **${p.since}**.`,
    p.owner?.de && `Auf der Website steht dazu: ${dot(p.owner.de)}`,
    p.branches && `Neben dieser Adresse nennt die Website ${p.branches.length === 1 ? "einen weiteren Standort" : `${p.branches.length} weitere Standorte`}.`,
  ]);

  const faq: ArticleFaq[] = [];
  const src = p.hoursFrom === "osm" ? " (laut OpenStreetMap)" : p.hoursFrom === "social" ? " (laut Facebook-Seite des Restaurants)" : "";
  faq.push({ q: `Wo ist ${n}?`, a: p.address ? `Die Adresse ist ${p.address}.` : `In ${city}. Den genauen Ort zeigt die Karte.` });
  if (p.hours && h) {
    faq.push({ q: `Wann hat ${n} geöffnet?`, a: `Öffnungszeiten: ${h.replace(/\.$/, "")}${src}.` });
    faq.push({ q: `Hat ${n} sonntags geöffnet?`, a: p.hours[6] ? `Ja, sonntags ${showHours(p.hours[6])}${src}.` : `Nein, sonntags ist geschlossen${src}.` });
  }
  if (l) faq.push({ q: `Gibt es bei ${n} einen Mittagstisch?`, a: dot(`Ja${l.buffet ? ", als Buffet" : ""}${l.price != null ? `, ab ${price(l.price)}` : ""}${l.hours ? `, ${osmHours(l.hours, "de")}` : ""}`) });
  if (p.allDayBuffet) faq.push({ q: `Gibt es bei ${n} All you can eat?`, a: p.checked ? "Ja, laut Website gibt es ein Buffet oder „All you can eat“." : "Ja, nach eigenen Angaben bietet das Restaurant ein Buffet oder „All you can eat“ an." });
  if (p.mains) faq.push({ q: `Was kostet ein Essen bei ${n}?`, a: `Hauptgerichte: ${moneyRange(p.mains, "de", region)} laut Website des Restaurants.` });
  if (p.tags?.includes("vegan") || p.tags?.includes("vegetarian")) faq.push({ q: `Gibt es bei ${n} vegetarische Gerichte?`, a: p.tags.includes("vegan") ? "Ja, vegetarische und vegane." : "Ja, es gibt vegetarische Gerichte." });
  if (p.phone) faq.push({ q: `Wie erreiche ich ${n}?`, a: `Telefon: ${p.phone}.${p.website ? " Das Restaurant hat auch eine eigene Website." : ""}` });
  return { sections, faq };
}

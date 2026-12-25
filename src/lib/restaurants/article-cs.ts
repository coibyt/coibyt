// The written introduction of a restaurant in Czech (see article.ts: only what is known, the rest is
// left out). COUNTRIES[…].adj.cs is the feminine form ("vietnamská"), as in "… kuchyně"; names are never inflected.
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import { hoursText, osmHours, pick, showHours } from "./article";
import { kitchenOf } from "./kitchens";
import { COUNTRIES, TAGS, cityName, cuisine, inCity, join } from "./names";
import { regionOf } from "./regions";
import { csCount } from "./strings";
import { listTitle } from "./titles";
import { distance, money, moneyRange, placePath, regionBase, type Place } from "./types";

const plain = (s: string) => s.replace(/[[\]()]/g, "");
const dot = (s: string) => `${s.replace(/\.$/, "")}.`;
/** "vietnamskou a thajskou" */
const accusative = (countries: string[]) => join(countries.slice(0, 3).map((c) => COUNTRIES[c].adj.cs.replace(/á$/, "ou")), "cs");

export function articleCs(p: Place, near: { place: Place; km: number }[]): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const region = regionOf(p.id);
  const base = regionBase(region);
  const price = (n: number) => money(n, "cs", region);
  const n = p.name;
  const kind = cuisine(p.countries, "cs");
  const city = cityName(p.city, region, "cs");
  const at = inCity(p.city, "cs", region);
  const c0 = p.countries[0];
  const sections: ArticleSection[] = [];
  const add = (id: string, title: string, paragraphs: (string | false | null | undefined)[], list?: string[]) => {
    const ps = paragraphs.filter((x): x is string => !!x);
    if (ps.length || list?.length) sections.push({ id, title, paragraphs: ps, ...(list?.length ? { list } : {}) });
  };

  const street = p.address?.split(",")[0];
  const spot = street ? `${at} na adrese ${street}` : at;
  add("gioi-thieu", `${n}: ${kind} kuchyně ${at}`, [
    pick(p.id, "lead", [
      `**${n}** nabízí ${accusative(p.countries)} kuchyni ${spot}.`,
      `Máte chuť na ${accusative(p.countries)} kuchyni? Podnik **${n}** najdete ${spot}.`,
    ]),
    p.story?.cs,
    !p.story?.cs && kitchenOf(c0, "cs", region).text,
    `Další tipy: [${listTitle({ region, country: c0, city: p.city }, "cs")}](${base}/${c0}/${p.city}) a [${listTitle({ region, city: p.city }, "cs")}](${base}/${p.city}).`,
  ]);

  const dishTags = (p.tags ?? []).filter((x) => !["buffet", "vegan", "vegetarian"].includes(x)).map((x) => TAGS[x].cs);
  const priced = p.dishes?.some((d) => d.price != null);
  add(
    "mon-an",
    priced || p.mains ? `Jídla a ceny: ${n}` : `Jídla: ${n}`,
    [
      p.mains && (p.mains[0] === p.mains[1] ? `Hlavní jídla stojí podle webu restaurace asi **${price(p.mains[0])}**.` : `Hlavní jídla stojí podle webu restaurace od **${price(p.mains[0])}** do **${price(p.mains[1])}**.`),
      p.per100g != null && `Jídlo se platí podle váhy: **${price(p.per100g)}** za 100 g.`,
      dishTags.length > 0 && `V nabídce mimo jiné: ${join(dishTags, "cs")}.`,
      p.dishes && "Několik jídel z nabídky:",
    ],
    p.dishes?.map((d) => `**${d.name}**${d.note?.cs ? `: ${d.note.cs}` : ""}${d.price != null ? `, ${price(d.price)}` : ""}`),
  );
  if (!p.dishes && !p.story?.cs)
    add("mon-thuong-gap", c0 === "asian" ? "Oblíbená asijská jídla" : `${COUNTRIES[c0].adj.cs.replace(/^./, (x) => x.toUpperCase())} kuchyně: oblíbená jídla`, ["Jídelní lístek této restaurace zatím nemáme. V podnicích s touto kuchyní často najdete:"], kitchenOf(c0, "cs", region).dishes.map(([d, text]) => `**${d}**: ${text}`));

  const l = p.lunch;
  if (l || p.allDayBuffet)
    add("bua-trua", p.allDayBuffet || l?.buffet ? "Polední menu a bufet" : "Polední menu", [
      l && `V nabídce je **${l.buffet ? "polední bufet" : "polední menu"}**${l.hours ? ` (${osmHours(l.hours, "cs")})` : ""}${l.price != null ? `, cena od ${price(l.price)}` : ""}.`,
      p.allDayBuffet && `Bufet nebo all you can eat je i mimo dobu oběda${p.buffetPrice != null ? `, cena za osobu od ${price(p.buffetPrice)}` : ""}.`,
    ]);

  const h = hoursText(p, "cs");
  const nearby = join(near.map((x) => `[${plain(x.place.name)}](${placePath(x.place)}) (${distance(x.km, "cs")})`), "cs");
  add(
    "vi-tri",
    p.branches ? "Adresa, otevírací doba a další pobočky" : "Adresa a otevírací doba",
    [
      p.address ? `Adresa: **${p.address}**.` : `Město: ${city}. Přesné místo ukazuje mapa na této stránce.`,
      h && `Otevírací doba: ${dot(h)}`,
      near.length > 0 && `V okolí jsou také: ${nearby}.`,
      p.branches && "Další pobočky podle webu restaurace:",
    ],
    p.branches?.map((b) => `**${b.name}**${b.address && b.address !== b.name ? `: ${b.address}` : ""}`),
  );

  const g = p.groups;
  const suits: (string | false | undefined)[] = [
    g && `Skupiny a oslavy: restaurace přijímá rezervace pro skupiny${g.seats ? `, počet míst: ${g.seats}` : ""}${g.room ? `, má samostatný salonek${typeof g.room === "number" ? ` (počet míst: ${g.room})` : ""}` : ""}.`,
    p.kids && "Rodiny s dětmi: jsou tu jídla nebo ceny pro děti.",
    p.tags?.includes("vegan") ? "Vegetariáni a vegani: na lístku si vyberou." : p.tags?.includes("vegetarian") && "Vegetariáni: na lístku si vyberou.",
    (p.takeaway || p.delivery) && `Když spěcháte: ${join([p.takeaway && "jídlo s sebou", p.delivery && "rozvoz"].filter(Boolean) as string[], "cs")}.`,
    p.catering && "Firmy a akce: restaurace nabízí catering.",
    p.alcohol && "Delší večer: na lístku jsou alkoholické nápoje.",
    p.wheelchair && "Hosté na vozíku: podle OpenStreetMap je podnik přístupný.",
    p.vietnamese && "Hosté mluvící vietnamsky: web restaurace má vietnamskou verzi.",
  ];
  add("phu-hop", "Pro koho se hodí?", [], suits.filter((x): x is string => !!x));

  add("cong-ty", "Kdo za restaurací stojí", [
    !!p.since && `Funguje od roku **${p.since}**.`,
    p.owner?.cs && `Web restaurace k tomu uvádí: ${dot(p.owner.cs)}`,
    p.branches && `Kromě této adresy web uvádí ještě ${p.branches.length} ${csCount(p.branches.length, "pobočku", "pobočky", "poboček")}.`,
  ]);

  const faq: ArticleFaq[] = [];
  const src = p.hoursFrom === "osm" ? " (podle OpenStreetMap)" : "";
  faq.push({ q: `Kde je ${n}?`, a: p.address ? `Adresa: ${p.address}.` : `Město: ${city}. Přesné místo je na mapě.` });
  if (p.hours && h) {
    faq.push({ q: `Kdy má ${n} otevřeno?`, a: `Otevírací doba: ${h.replace(/\.$/, "")}${src}.` });
    faq.push({ q: `Má ${n} otevřeno v neděli?`, a: p.hours[6] ? `Ano, v neděli ${showHours(p.hours[6])}${src}.` : `Ne, v neděli je zavřeno${src}.` });
  }
  if (l) faq.push({ q: `Má ${n} polední menu?`, a: dot(`Ano${l.buffet ? ", formou bufetu" : ""}${l.price != null ? `, cena od ${price(l.price)}` : ""}${l.hours ? `, ${osmHours(l.hours, "cs")}` : ""}`) });
  if (p.allDayBuffet) faq.push({ q: `Nabízí ${n} all you can eat?`, a: "Ano, podle webu restaurace je v nabídce bufet nebo all you can eat." });
  if (p.mains) faq.push({ q: `Kolik stojí jídlo v podniku ${n}?`, a: `Hlavní jídla: ${moneyRange(p.mains, "cs", region)} podle webu restaurace.` });
  if (p.tags?.includes("vegan") || p.tags?.includes("vegetarian")) faq.push({ q: `Má ${n} vegetariánská jídla?`, a: p.tags.includes("vegan") ? "Ano, vegetariánská i veganská." : "Ano, na lístku jsou vegetariánská jídla." });
  if (p.phone) faq.push({ q: `Jak kontaktovat ${n}?`, a: `Telefon: ${p.phone}.${p.website ? " Restaurace má také vlastní web." : ""}` });
  return { sections, faq };
}

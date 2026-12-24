// The written introduction of a restaurant in French (see article.ts: only what is known, the rest
// is left out). Names keep their own article ("Le Lotus"), so no sentence contracts "de"/"à" with one.
import type { ArticleFaq, ArticleSection } from "@/lib/listings/article";
import { hoursText, osmHours, pick, showHours } from "./article";
import { kitchenOf } from "./kitchens";
import { COUNTRIES, TAGS, cityName, cuisine, inCity, join } from "./names";
import { regionOf } from "./regions";
import { distance, hasBuffet, money, moneyRange, placePath, regionBase, type Place } from "./types";
import { listTitle } from "./titles";

const plain = (s: string) => s.replace(/[[\]()]/g, "");
const lowerFirst = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);

export function articleFr(p: Place, near: { place: Place; km: number }[]): { sections: ArticleSection[]; faq: ArticleFaq[] } {
  const region = regionOf(p.id);
  const base = regionBase(region);
  const price = (n: number) => money(n, "fr", region);
  const n = p.name;
  const kind = cuisine(p.countries, "fr");
  const city = cityName(p.city, region, "fr");
  const at = inCity(p.city, "fr", region);
  const c0 = p.countries[0];
  const sections: ArticleSection[] = [];
  const add = (id: string, title: string, paragraphs: (string | false | null | undefined)[], list?: string[]) => {
    const ps = paragraphs.filter((x): x is string => !!x);
    if (ps.length || list?.length) sections.push({ id, title, paragraphs: ps, ...(list?.length ? { list } : {}) });
  };

  const street = p.address?.split(",")[0];
  add("gioi-thieu", `${n} : cuisine ${kind} ${at}`, [
    pick(p.id, "lead", [
      `**${n}** propose une cuisine ${kind} ${at}${street ? `, à l’adresse ${street}` : ""}.`,
      `Envie de cuisine ${kind} ${at} ? **${n}** se trouve ${street ? `à cette adresse : ${street}` : "sur la carte de cette page"}.`,
    ]),
    p.story?.fr,
    !p.story?.fr && kitchenOf(c0, "fr", region).text,
    `À voir aussi : [${lowerFirst(listTitle({ region, country: c0 }, "fr"))}](${base}/${c0}) et [${lowerFirst(listTitle({ region, city: p.city }, "fr"))}](${base}/${p.city}).`,
  ]);

  const dishTags = (p.tags ?? []).filter((x) => !["buffet", "vegan", "vegetarian"].includes(x)).map((x) => TAGS[x].fr);
  const priced = p.dishes?.some((d) => d.price != null);
  add(
    "mon-an",
    priced || p.mains ? `Plats et prix : ${n}` : `Plats : ${n}`,
    [
      p.mains && (p.mains[0] === p.mains[1] ? `D’après le site du restaurant, un plat principal coûte environ **${price(p.mains[0])}**.` : `D’après le site du restaurant, les plats principaux coûtent de **${price(p.mains[0])}** à **${price(p.mains[1])}**.`),
      dishTags.length > 0 && `Parmi les spécialités : ${join(dishTags, "fr")}.`,
      p.dishes && "Quelques plats de la carte :",
    ],
    p.dishes?.map((d) => `**${d.name}**${d.note?.fr ? ` : ${d.note.fr}` : ""}${d.price != null ? `, ${price(d.price)}` : ""}`),
  );
  if (!p.dishes && !p.story?.fr)
    add("mon-thuong-gap", c0 === "asian" ? "Les plats asiatiques les plus courants" : `Les classiques de la cuisine ${COUNTRIES[c0].adj.fr}`, ["Nous n’avons pas encore la carte de ce restaurant. Voici des plats que l’on trouve souvent dans ce type de cuisine :"], kitchenOf(c0, "fr", region).dishes.map(([d, text]) => `**${d}** : ${text}`));

  const l = p.lunch;
  if (l || p.allDayBuffet || p.buffet)
    add("bua-trua", hasBuffet(p) ? "Buffet et déjeuner" : "Formule du midi", [
      l && `Le restaurant propose **${l.buffet ? "un buffet le midi" : "une formule le midi"}**${l.hours ? ` (${osmHours(l.hours, "fr")})` : ""}${l.price != null ? `, à partir de ${price(l.price)}` : ""}.`,
      p.allDayBuffet && (l?.buffet ? "La formule à volonté est aussi proposée en dehors du déjeuner." : "Le restaurant propose une formule à volonté."),
      p.buffet && "D’après OpenStreetMap, le restaurant a un buffet. Demandez-lui les horaires et le prix avant de venir.",
    ]);

  const h = hoursText(p, "fr");
  const nearby = join(near.map((x) => `[${plain(x.place.name)}](${placePath(x.place)}) (${distance(x.km, "fr")})`), "fr");
  add(
    "vi-tri",
    p.branches ? "Adresse, horaires et autres restaurants" : "Adresse et horaires",
    [
      p.address ? `Adresse : **${p.address}**.` : `Ville : ${city}. La carte de cette page montre l’emplacement exact.`,
      h && `Horaires : ${h.replace(/\.$/, "")}.`,
      near.length > 0 && `À proximité : ${nearby}.`,
      p.branches && "Autres adresses citées par le site du restaurant :",
    ],
    p.branches?.map((b) => `**${b.name}**${b.address && b.address !== b.name ? ` : ${b.address}` : ""}`),
  );

  const g = p.groups;
  const suits: (string | false | undefined)[] = [
    g && `Groupes et repas de fête : le restaurant accepte les groupes${g.seats ? `, avec ${g.seats} places` : ""}${g.room ? `, et dispose d’une salle à part${typeof g.room === "number" ? ` (${g.room} places)` : ""}` : ""}.`,
    p.kids && "Familles : il y a des plats ou des tarifs pour les enfants.",
    p.tags?.includes("vegan") ? "Végétariens et végans : la carte a des plats pour vous." : p.tags?.includes("vegetarian") && "Végétariens : la carte a des plats pour vous.",
    (p.takeaway || p.delivery) && `Repas à la maison : ${join([p.takeaway && "vente à emporter", p.delivery && "livraison"].filter(Boolean) as string[], "fr")}.`,
    p.catering && "Entreprises et événements : service traiteur.",
    p.alcohol && "Longues soirées : la carte propose des boissons alcoolisées.",
    p.wheelchair && "Personnes en fauteuil roulant : lieu accessible d’après OpenStreetMap.",
    p.vietnamese && "Vietnamiens : le site du restaurant existe aussi en vietnamien.",
  ];
  add("phu-hop", "Pour qui ?", [], suits.filter((x): x is string => !!x));

  add("cong-ty", "L’équipe et l’histoire", [
    !!p.since && `L’adresse existe depuis **${p.since}**.`,
    p.owner?.fr && `Qui est derrière, d’après le site du restaurant : ${p.owner.fr}.`,
    p.branches && `Le site cite aussi ${p.branches.length === 1 ? "une autre adresse" : `${p.branches.length} autres adresses`}.`,
  ]);

  const faq: ArticleFaq[] = [];
  const src = p.hoursFrom === "osm" ? " (d’après OpenStreetMap)" : "";
  faq.push({ q: `Où se trouve ${n} ?`, a: p.address ? `Adresse : ${p.address}.` : `Ville : ${city}. L’emplacement exact est sur la carte.` });
  if (p.hours && h) {
    faq.push({ q: `Quels sont les horaires de ${n} ?`, a: `${h.replace(/\.$/, "")}${src}.` });
    faq.push({ q: `${n} est-il ouvert le dimanche ?`, a: p.hours[6] ? `Oui, le dimanche ${showHours(p.hours[6])}${src}.` : `Non, le restaurant est fermé le dimanche${src}.` });
  }
  if (l) faq.push({ q: `Y a-t-il une formule du midi chez ${n} ?`, a: `Oui${l.buffet ? ", un buffet" : ""}${l.price != null ? `, à partir de ${price(l.price)}` : ""}${l.hours ? `, ${osmHours(l.hours, "fr")}` : ""}.`.replace("..", ".") });
  if (p.mains) faq.push({ q: `Combien coûte un repas chez ${n} ?`, a: `Plats principaux : ${moneyRange(p.mains, "fr", region)} d’après le site du restaurant.` });
  if (p.tags?.includes("vegan") || p.tags?.includes("vegetarian")) faq.push({ q: `Y a-t-il des plats végétariens chez ${n} ?`, a: p.tags.includes("vegan") ? "Oui, des plats végétariens et végans." : "Oui, la carte a des plats végétariens." });
  if (p.phone) faq.push({ q: `Comment joindre ${n} ?`, a: `Téléphone : ${p.phone}${p.website ? ". Le restaurant a aussi son propre site" : ""}.` });
  return { sections, faq };
}

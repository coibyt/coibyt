// The grocery guide in Czech (strings.ts has the other languages).
import { csCount } from "@/lib/restaurants/strings";
import type { ShopStrings } from "./strings";

const shops = (n: number) => `${n} ${csCount(n, "obchod", "obchody", "obchodů")}`;
const asianShops = (n: number) => `${shops(n)} s asijskými potravinami`;

export const cs: ShopStrings = {
  home: "Domů",
  hub: "Asijské potraviny",
  title: (where) => `Asijské potraviny ${where}`,
  stores: shops,
  intro: (n, c) => `${asianShops(n)}, ${c} ${csCount(c, "město", "města", "měst")}. Najděte čerstvé bylinky, rybí omáčku, rýži a rýžové nudle a podívejte se, kdo má právě otevřeno a jak se tam dostanete.`,
  cityIntro: (n, first) => `${asianShops(n)}, například ${first}. Otevírací doba, sortiment, mapa a trasa.`,
  need: "Co potřebujete?", needNote: "Filtr ukazuje jen obchody, o jejichž sortimentu něco víme. Totéž zboží mohou mít i jiné.",
  near: "Blízko mě", openNow: "Právě otevřeno", delivers: "Rozvoz nebo e-shop", search: "Hledat obchod nebo zboží",
  country: "Zboží ze země", allCountries: "Zboží ze všech zemí", city: "Město", allCities: "Všechna města",
  map: "Zobrazit mapu", list: "Zobrazit seznam", more: "Zobrazit další", none: "Žádný obchod neodpovídá. Zkuste některý filtr zrušit.", clear: "Zrušit filtry",
  geoFailed: "Polohu se nepodařilo zjistit. Povolte této stránce polohu a zkuste to znovu.",
  details: "Zobrazit obchod", checked: "Ověřeno na webu obchodu", byCity: "Podle města",
  restaurants: (where) => `Asijské restaurace ${where}`, otherCountries: "Asijské potraviny v dalších zemích",
  markets: "Tržnice a velkoobchodní areály", inMarket: "Obchody s potravinami v areálu", marketHours: "Otevírací doba areálu",
  sundayTitle: "Mají obchody otevřeno v neděli a o svátcích?", sundayText: (where, dates) => `${where} má většina obchodů v neděli zavřeno. Nejbližší neděle s otevřenými obchody: ${dates}.`,
  sundayRow: "Neděle s otevřenými obchody", sundayNote: (day) => `Ostatní neděle zavřeno. Nejbližší neděle s otevřenými obchody: ${day}.`,
  directions: "Trasa", call: "Zavolat", website: "Web", shopOnline: "E-shop", facebook: "Facebook", instagram: "Instagram",
  hours: "Otevírací doba", hoursSite: (d) => `Z webu obchodu, ověřeno ${d}.`, hoursOsm: "Z OpenStreetMap, obchod nepotvrdil.", hoursSocial: "Ze sociálních sítí obchodu, mohla se změnit. Před návštěvou raději zavolejte.", hoursUnknown: "Otevírací dobu neznáme. Před návštěvou si ji ověřte.", special: "Výjimky", closedDay: "Zavřeno", holiday: "Svátek: na otevírací dobu se zeptejte v obchodě",
  hoursCentre: "Ze stránky obchodního centra nebo tržnice, obchod nepotvrdil.",
  bySuburb: "Podle městské části", suburb: "Městská část", allSuburbs: "Všechny městské části", otherSuburbs: "Obchody v jiných městských částech", loading: "Načítání seznamu…",
  facts: "Ve zkratce", phone: "Telefon", origin: "Zboží ze zemí", goods: "V nabídce", delivery: "Rozvoz", yes: "Ano", fresh: "Čerstvé zboží přichází", vietnamese: "Vietnamština", vietnameseYes: "Obsluha mluví vietnamsky", vietnameseSite: "Web ve vietnamštině", approx: "Poloha na mapě je přibližná. Řiďte se adresou.", since: "V provozu od roku",
  goodsTitle: "Co tu mají?", goodsNone: "O sortimentu zatím nemáme potvrzené informace. Pokud jste tu už byli, poraďte ostatním.", goodsSource: "Podle webu obchodu.", seen: "Viděli návštěvníci", seenOn: (d) => `Od návštěvníků, aktualizováno ${d}. Obchod to nepotvrdil.`, seenFresh: (d) => `Čerstvé zboží přichází: ${d}`, seenVi: "Obsluha mluví vietnamsky",
  photos: "Fotky", photoCredit: (h) => `Fotky se zobrazují přímo z ${h} a patří obchodu.`, chainPhotos: "Ukazují celou síť a mohou být z jiné pobočky.", photoAlt: (n, i) => `${n}, fotka ${i} z webu obchodu`, fbTitle: "Obchod na Facebooku",
  nearRestaurants: "Asijské restaurace v okolí", nearStores: "Asijské potraviny v okolí", otherStores: "Další asijské potraviny v okolí", away: (d) => `${d} odtud`, faq: "Časté otázky",
  checkedOn: (d) => `Ověřeno na webu obchodu ${d}.`, unchecked: (d) => `Obchod údaje nepotvrdil. Data k ${d}. Před návštěvou si je raději ověřte.`, dataOn: (d) => `Data k ${d}`, source: "Zdroj", osm: "Data © přispěvatelé OpenStreetMap, licence ODbL.",
  ownerTitle: "Je to váš obchod?", ownerText: "Pošlete nám otevírací dobu, sortiment, dny, kdy přichází čerstvé zboží, a fotky. Stránku upravíme zdarma, a když si to budete přát, údaje odstraníme.", ownerButton: "Obchod je můj",
  owner: { title: "Poslat údaje o obchodu", name: "Vaše jméno", email: "E-mail", message: "Co máme opravit nebo doplnit?", hint: "Například otevírací dobu, zboží, dny s čerstvým zbožím, rozvoz, obsluhu mluvící vietnamsky", files: "Přidat fotky nebo leták", filesHint: "Nejvýše 5 souborů JPG, PNG nebo PDF", confirm: "Obchod vlastním nebo zastupuji a smím tyto soubory použít.", send: "Odeslat", sending: "Odesílání…", close: "Zavřít", remove: "Odebrat", thanks: "Děkujeme. Údaje ověříme a odpovíme e-mailem.", failed: "Odeslání se nezdařilo. Zkontrolujte pole a zkuste to znovu.", badFile: "Tento soubor nelze použít. Vyberte obrázek nebo PDF do 4 MB." },
  tip: { button: "Tohle tu mají…", title: "Co jste tu viděli?", pick: "Vyberte, co jste viděli", fresh: "Který den přichází čerstvé zboží?", freshAny: "Nevím", vietnamese: "Obsluha mluví vietnamsky", note: "Ještě něco? (nepovinné)", noteHint: "Například vietnamský koriandr, perilla nebo rýžový papír. Jména a telefonní čísla prosím nepište.", empty: "Vyberte aspoň jednu položku nebo napište pár slov.", send: "Odeslat", sending: "Odesílání…", close: "Zavřít", thanks: "Děkujeme. Tip se zobrazí, až ho zkontrolujeme.", failed: "Odeslání se nezdařilo. Zkuste to znovu.", link: "Text nesmí obsahovat odkazy." },
  missing: { heading: "Chybí tu nějaký obchod?", text: "Napište nám jeho název a adresu. Ověříme ho a přidáme na mapu.", button: "Přidat obchod", title: "Přidat chybějící obchod", store: "Název obchodu", address: "Adresa nebo město", link: "Web nebo Facebook (nepovinné)", more: "Co prodává? (nepovinné)", email: "Váš e-mail (nepovinné)", emailHint: "Jen pro případ, že se budeme potřebovat na něco zeptat.", send: "Odeslat", sending: "Odesílání…", close: "Zavřít", thanks: "Děkujeme. Obchod ověříme.", failed: "Odeslání se nezdařilo. Zkontrolujte pole a zkuste to znovu." },
};

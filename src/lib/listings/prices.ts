// Price pages of the salon directory: /prices/<service>/<city>
// (e.g. /fi/prices/geelikynnet/helsinki). What a service costs in a city, worked
// out from the prices the salons publish themselves (src/content/listings).
// Nothing here is estimated: a city gets a page only when enough salons publish prices.
import { fullPrices, MARKETS, areasOf, countryOf, fmtMoney, kindOf, listingsFor, placeName, serviceName, type Lang, type Listing, type Market, type ServiceSlug } from "./index";
import { enIn } from "./intro";

/** A city needs this many salons with published prices to get a price page. */
export const MIN_PRICED = 5;
/** An area of the city needs this many to get its own row. */
const MIN_AREA = 3;

export interface SalonPrice {
  listing: Listing;
  lo: number;
  hi: number;
  /** What the cheapest item is called on the salon's own price list. */
  loLabel: string;
}
export interface CityPrices {
  salons: SalonPrice[];
  /** Middle of the salons' cheapest prices. */
  start: number;
  min: number;
  max: number;
  /** Middle half of every published price item. */
  q1: number;
  q3: number;
  items: number;
  checkedFrom: string;
  checkedTo: string;
  areas: { area: string; salons: number; start: number }[];
}

const middle = (sorted: number[], q = 0.5) => {
  const i = (sorted.length - 1) * q;
  const lo = Math.floor(i);
  const hi = Math.ceil(i);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (i - lo);
};
/** Whole euros, 1 000 dong: a middle value is not a price list, so no cents. */
const round = (n: number, m: Market) => {
  const step = m.currency === "VND" ? 1000 : m.currency === "CZK" || m.currency === "THB" || m.currency === "JPY" ? 10 : 1;
  return Math.round(n / step) * step;
};

/** "helsinki", but "perth-australia": Perth, Newcastle and Ipswich are British cities too. */
const citySlug = (m: Market) => (m.currency === "AUD" ? `${m.city}-australia` : m.city);
export function pricePath(m: Market, service: string) {
  return `/prices/${service}/${citySlug(m)}`;
}

const byCity = new Map<string, Market>(Object.values(MARKETS).map((m) => [citySlug(m), m]));
export function priceMarket(service: string, city: string): Market | null {
  const m = byCity.get(city);
  return m && service in m.services ? m : null;
}

const cache = new Map<string, CityPrices | null>();
export function cityPrices(m: Market, service: string): CityPrices | null {
  const key = `${m.id}|${service}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  const salons: SalonPrice[] = [];
  const all: number[] = [];
  for (const listing of listingsFor(m, service, m.city)) {
    const own = fullPrices(listing, service).filter((p) => p.amount > 0);
    if (own.length === 0) continue;
    const cheapest = own.reduce((a, b) => (b.amount < a.amount ? b : a));
    salons.push({ listing, lo: cheapest.amount, hi: Math.max(...own.map((p) => p.amount)), loLabel: cheapest.label });
    all.push(...own.map((p) => p.amount));
  }
  let out: CityPrices | null = null;
  if (salons.length >= MIN_PRICED) {
    salons.sort((a, b) => a.lo - b.lo);
    all.sort((a, b) => a - b);
    const starts = salons.map((s) => s.lo);
    const dates = salons.map((s) => s.listing.checkedAt).sort();
    out = {
      salons,
      start: round(middle(starts), m),
      min: starts[0],
      max: starts[starts.length - 1],
      q1: round(middle(all, 0.25), m),
      q3: round(middle(all, 0.75), m),
      items: all.length,
      checkedFrom: dates[0],
      checkedTo: dates[dates.length - 1],
      areas: m.areas
        .map((area) => {
          const inArea = salons.filter((s) => areasOf(m, area).includes(s.listing.area)).map((s) => s.lo);
          return { area, salons: inArea.length, start: inArea.length ? round(middle(inArea), m) : 0 };
        })
        .filter((a) => a.salons >= MIN_AREA),
    };
  }
  cache.set(key, out);
  return out;
}

/** Every price page there is, for the sitemap. */
export function pricePages(): { m: Market; service: string; prices: CityPrices }[] {
  return Object.values(MARKETS).flatMap((m) =>
    Object.keys(m.services).flatMap((service) => {
      const prices = cityPrices(m, service);
      return prices ? [{ m, service, prices }] : [];
    }),
  );
}

/** The same kind of service in the other cities of the country, most salons first. */
export function otherCityPrices(m: Market, service: string, max = 12) {
  const kind = kindOf(m, service);
  const country = countryOf(m);
  return Object.values(MARKETS)
    .filter((o) => o.id !== m.id && o.city !== m.city && countryOf(o) === country)
    .flatMap((o) => {
      const slug = service in o.services ? service : Object.keys(o.services).find((s) => o.services[s] === kind);
      const prices = slug ? cityPrices(o, slug) : null;
      return slug && prices ? [{ m: o, service: slug, prices }] : [];
    })
    .sort((a, b) => b.prices.salons.length - a.prices.salons.length)
    .slice(0, max);
}

export interface PriceWords {
  h1: string;
  title: string;
  lead: string;
  cards: { start: string; middle: string; span: string; salons: string };
  sourceTitle: string;
  source: string;
  areasTitle: string;
  citiesTitle: string;
  salonsTitle: string;
  salonsNote: string;
  cols: { area: string; city: string; salons: string; start: string; salon: string; published: string; cheapest: string };
  all: string;
  faq: [string, string][];
}

/** The wording of one price page. `shown`: how many salons the table lists. */
export function priceWords(m: Market, service: string, lang: Lang, p: CityPrices, d: { from: string; to: string }, shown: number): PriceWords {
  const S = serviceName(m, service, lang);
  const s = S.charAt(0).toLowerCase() + S.slice(1);
  const city = placeName(m, m.city, lang);
  const year = p.checkedTo.slice(0, 4);
  const n = p.salons.length;
  const money = (v: number) => fmtMoney(v, m.currency, lang);
  const start = money(p.start);
  const mid = `${money(p.q1)} – ${money(p.q3)}`;
  const span = `${money(p.min)} – ${money(p.max)}`;
  switch (lang) {
    case "fi":
      return {
        h1: `${S} ${city}: hinnat ${year}`,
        title: `${S} ${city}: hinnat ${year} – ${n} salongin hinnasto | VaraaAi`,
        lead: `Luimme ${n} salongin omilta sivuiltaan julkaisemat hinnat (${city}). Tavallinen lähtöhinta on ${start}.`,
        cards: { start: "Tavallinen lähtöhinta", middle: "Useimmat hinnat", span: "Halvin ja kallein lähtöhinta", salons: "Salonkeja, jotka julkaisevat hintansa" },
        sourceTitle: "Mistä luvut ovat peräisin?",
        source: `Jokainen hinta on kopioitu salongin omalta verkkosivulta tai viralliselta sivulta. Tarkistimme ne ${d.from}–${d.to}. Lähtöhinta on kunkin salongin halvin hinta tälle palvelulle. Hinnat ovat voineet muuttua, joten tarkista hinta salongin omasta hinnastosta ennen varausta. VaraaAi ei päätä näitä hintoja.`,
        areasTitle: "Hinnat alueittain",
        citiesTitle: "Vertailu muihin kaupunkeihin",
        salonsTitle: "Hinnat salongeittain",
        salonsNote: `Näytetään ${shown}/${n} salonkia halvimmasta alkaen.`,
        cols: { area: "Alue", city: "Kaupunki", salons: "Salonkeja", start: "Tavallinen lähtöhinta", salon: "Salonki", published: "Julkaistut hinnat", cheapest: "Halvin palvelu" },
        all: `Katso kaikki salongit: ${s}, ${city}`,
        faq: [
          [`Paljonko ${s} maksaa (${city})?`, `Hintansa julkaisseita salonkeja on ${n}. Niiden tavallinen lähtöhinta on ${start}, ja useimmat hinnat ovat välillä ${mid}.`],
          ["Kuinka paljon hinnat vaihtelevat?", `Halvin lähtöhinta on ${money(p.min)} ja kallein ${money(p.max)}. Hintaan vaikuttavat tekniikka, käsittelyn kesto ja salongin sijainti.`],
          ["Ovatko hinnat ajan tasalla?", `Hinnat on kopioitu salonkien omilta sivuilta ${d.from}–${d.to}. Ne ovat voineet muuttua, joten tarkista hinta salongilta.`],
        ],
      };
    case "en":
      return {
        h1: `${S} ${enIn(city)}: prices ${year}`,
        title: `${S} ${enIn(city)}: prices ${year} – from ${n} salons' own price lists | VaraaAi`,
        lead: `We read the prices that ${n} salons ${enIn(city)} publish on their own websites. The usual starting price is ${start}.`,
        cards: { start: "Usual starting price", middle: "Most prices", span: "Lowest and highest starting price", salons: "Salons that publish prices" },
        sourceTitle: "Where do these figures come from?",
        source: `Every price was copied from the salon's own website or official page, checked between ${d.from} and ${d.to}. The starting price is each salon's cheapest item for this service. Prices may have changed, so check the salon's own price list before you book. VaraaAi does not set these prices.`,
        areasTitle: "Prices by area",
        citiesTitle: "Compared with other cities",
        salonsTitle: "Prices salon by salon",
        salonsNote: `Showing ${shown} of ${n} salons, cheapest first.`,
        cols: { area: "Area", city: "City", salons: "Salons", start: "Usual starting price", salon: "Salon", published: "Published prices", cheapest: "Cheapest item" },
        all: `See all salons: ${s} ${enIn(city)}`,
        faq: [
          [`How much do ${s} cost ${enIn(city)}?`, `Among the ${n} salons that publish prices, the usual starting price is ${start}. Most prices are between ${mid}.`],
          ["How much do prices differ between salons?", `The lowest starting price is ${money(p.min)} and the highest is ${money(p.max)}. The price depends on the technique, how long the treatment takes and where the salon is.`],
          ["Are these prices up to date?", `They were copied from the salons' own pages between ${d.from} and ${d.to}. They may have changed, so check with the salon.`],
        ],
      };
    case "de":
      return {
        h1: `${S} ${city}: Preise ${year}`,
        title: `${S} ${city}: Preise ${year} – Preislisten von ${n} Salons | VaraaAi`,
        lead: `Wir haben die Preise gelesen, die ${n} Salons in ${city} auf ihren eigenen Websites veröffentlichen. Der übliche Einstiegspreis liegt bei ${start}.`,
        cards: { start: "Üblicher Einstiegspreis", middle: "Die meisten Preise", span: "Niedrigster und höchster Einstiegspreis", salons: "Salons mit veröffentlichten Preisen" },
        sourceTitle: "Woher stammen die Zahlen?",
        source: `Jeder Preis stammt von der eigenen Website oder offiziellen Seite des Salons, geprüft zwischen ${d.from} und ${d.to}. Der Einstiegspreis ist die günstigste Leistung jedes Salons in diesem Bereich. Preise können sich geändert haben. Bitte prüfen Sie vor der Buchung die Preisliste des Salons. VaraaAi legt diese Preise nicht fest.`,
        areasTitle: "Preise nach Stadtteil",
        citiesTitle: "Vergleich mit anderen Städten",
        salonsTitle: "Preise der einzelnen Salons",
        salonsNote: `${shown} von ${n} Salons, die günstigsten zuerst.`,
        cols: { area: "Stadtteil", city: "Stadt", salons: "Salons", start: "Üblicher Einstiegspreis", salon: "Salon", published: "Veröffentlichte Preise", cheapest: "Günstigste Leistung" },
        all: `Alle Salons ansehen: ${S} in ${city}`,
        faq: [
          [`Was kostet ${S} in ${city}?`, `Bei den ${n} Salons, die Preise veröffentlichen, liegt der übliche Einstiegspreis bei ${start}. Die meisten Preise liegen zwischen ${mid}.`],
          ["Wie stark unterscheiden sich die Preise?", `Der niedrigste Einstiegspreis beträgt ${money(p.min)}, der höchste ${money(p.max)}. Der Preis hängt von Technik, Dauer und Lage des Salons ab.`],
          ["Sind die Preise aktuell?", `Sie stammen von den Seiten der Salons, geprüft zwischen ${d.from} und ${d.to}. Sie können sich geändert haben. Bitte fragen Sie beim Salon nach.`],
        ],
      };
    case "pl":
      return {
        h1: `${S} ${city}: ceny ${year}`,
        title: `${S} ${city}: ceny ${year} – cenniki ${n} salonów | VaraaAi`,
        lead: `Przeczytaliśmy ceny, które publikuje na swoich stronach ${n} salonów (${city}). Typowa cena początkowa to ${start}.`,
        cards: { start: "Typowa cena początkowa", middle: "Większość cen", span: "Najniższa i najwyższa cena początkowa", salons: "Salony, które publikują ceny" },
        sourceTitle: "Skąd pochodzą te dane?",
        source: `Każda cena pochodzi ze strony internetowej lub oficjalnego profilu salonu. Sprawdziliśmy je między ${d.from} a ${d.to}. Cena początkowa to najtańsza pozycja danego salonu dla tej usługi. Ceny mogły się zmienić, dlatego przed rezerwacją sprawdź cennik salonu. VaraaAi nie ustala tych cen.`,
        areasTitle: "Ceny według dzielnic",
        citiesTitle: "Porównanie z innymi miastami",
        salonsTitle: "Ceny w poszczególnych salonach",
        salonsNote: `Pokazujemy ${shown} z ${n} salonów, od najtańszego.`,
        cols: { area: "Dzielnica", city: "Miasto", salons: "Salony", start: "Typowa cena początkowa", salon: "Salon", published: "Opublikowane ceny", cheapest: "Najtańsza pozycja" },
        all: `Zobacz wszystkie salony: ${s}, ${city}`,
        faq: [
          [`${S} – ile kosztuje (${city})?`, `Ceny publikuje ${n} salonów. Typowa cena początkowa to ${start}, a większość cen mieści się w przedziale ${mid}.`],
          ["Jak bardzo różnią się ceny?", `Najniższa cena początkowa to ${money(p.min)}, a najwyższa ${money(p.max)}. Cena zależy od techniki, czasu zabiegu i lokalizacji salonu.`],
          ["Czy te ceny są aktualne?", `Pochodzą ze stron salonów i zostały sprawdzone między ${d.from} a ${d.to}. Mogły się zmienić, dlatego zapytaj w salonie.`],
        ],
      };
    case "cs":
      return {
        h1: `${S} ${city}: ceny ${year}`,
        title: `${S} ${city}: ceny ${year} – ceníky ${n} salonů | VaraaAi`,
        lead: `Přečetli jsme ceny, které na svých stránkách zveřejňuje ${n} salonů (${city}). Obvyklá cena od je ${start}.`,
        cards: { start: "Obvyklá cena od", middle: "Většina cen", span: "Nejnižší a nejvyšší cena od", salons: "Salony, které zveřejňují ceny" },
        sourceTitle: "Odkud tato čísla pocházejí?",
        source: `Každá cena je převzata z vlastního webu nebo oficiální stránky salonu. Ověřili jsme je mezi ${d.from} a ${d.to}. Cena od je nejlevnější položka salonu pro tuto službu. Ceny se mohly změnit, proto si před objednáním ověřte ceník salonu. VaraaAi tyto ceny neurčuje.`,
        areasTitle: "Ceny podle částí města",
        citiesTitle: "Srovnání s jinými městy",
        salonsTitle: "Ceny jednotlivých salonů",
        salonsNote: `Zobrazujeme ${shown} z ${n} salonů, od nejlevnějšího.`,
        cols: { area: "Část města", city: "Město", salons: "Salony", start: "Obvyklá cena od", salon: "Salon", published: "Zveřejněné ceny", cheapest: "Nejlevnější položka" },
        all: `Zobrazit všechny salony: ${s}, ${city}`,
        faq: [
          [`${S} – kolik stojí (${city})?`, `Ceny zveřejňuje ${n} salonů. Obvyklá cena od je ${start} a většina cen se pohybuje mezi ${mid}.`],
          ["Jak moc se ceny liší?", `Nejnižší cena od je ${money(p.min)}, nejvyšší ${money(p.max)}. Cena závisí na technice, délce ošetření a poloze salonu.`],
          ["Jsou tyto ceny aktuální?", `Pocházejí ze stránek salonů a byly ověřeny mezi ${d.from} a ${d.to}. Mohly se změnit, proto se zeptejte v salonu.`],
        ],
      };
    case "ja":
      return {
        h1: `${city}の${s}の料金(${year}年)`,
        title: `${city}の${s}の料金(${year}年)|${n}件の公開価格 | VaraaAi`,
        lead: `${city}の${n}件のサロンが公開している料金を調べました。最も安いメニューの中央値は${start}です。`,
        cards: { start: "最安メニューの中央値", middle: "多くの料金の範囲", span: "最安メニューの最低と最高", salons: "料金を公開しているサロン" },
        sourceTitle: "データの出典",
        source: `料金はすべてサロンの公式サイトまたは公式ページに基づき、${d.from}から${d.to}の間に確認しました。料金は変更される場合がありますので、ご予約の前にサロンへご確認ください。VaraaAiが設定した料金ではありません。`,
        areasTitle: "エリア別の料金",
        citiesTitle: "ほかの都市との比較",
        salonsTitle: "サロン別の料金",
        salonsNote: `${n}件中${shown}件を、安い順に表示しています。`,
        cols: { area: "エリア", city: "都市", salons: "サロン数", start: "最安メニューの中央値", salon: "サロン", published: "公開されている料金", cheapest: "最も安いメニュー" },
        all: `${city}の${s}をすべて見る`,
        faq: [
          [`${city}の${s}の料金はどのくらいですか?`, `料金を公開している${n}件では、最も安いメニューの中央値は${start}です。多くの料金は${mid}の範囲です。`],
          ["サロンによって料金は大きく違いますか?", `最も安いメニューは${money(p.min)}から${money(p.max)}まであります。技術、施術時間、サロンの立地によって異なります。`],
          ["この料金は最新ですか?", `${d.from}から${d.to}の間に確認した料金です。変更されている場合がありますので、サロンへご確認ください。`],
        ],
      };
    case "th":
      return {
        h1: `ราคา${s} ${city} ปี ${year}`,
        title: `ราคา${s} ${city} ปี ${year} – ราคาของ ${n} ร้าน | VaraaAi`,
        lead: `เราอ่านราคาที่ร้าน ${n} แห่งใน${city}ประกาศไว้เอง ราคาเริ่มต้นที่พบบ่อยคือ ${start}`,
        cards: { start: "ราคาเริ่มต้นที่พบบ่อย", middle: "ราคาส่วนใหญ่", span: "ราคาเริ่มต้นต่ำสุดและสูงสุด", salons: "จำนวนร้านที่ประกาศราคา" },
        sourceTitle: "ตัวเลขนี้มาจากไหน",
        source: `ทุกราคามาจากเว็บไซต์หรือหน้าทางการของร้านเอง ตรวจสอบระหว่าง ${d.from} ถึง ${d.to} ราคาเริ่มต้นคือรายการที่ถูกที่สุดของแต่ละร้าน ราคาอาจเปลี่ยนแปลง กรุณาตรวจสอบกับร้านก่อนจอง VaraaAi ไม่ได้เป็นผู้กำหนดราคาเหล่านี้`,
        areasTitle: "ราคาตามพื้นที่",
        citiesTitle: "เทียบกับเมืองอื่น",
        salonsTitle: "ราคาของแต่ละร้าน",
        salonsNote: `แสดง ${shown} จาก ${n} ร้าน เรียงจากราคาถูกที่สุด`,
        cols: { area: "พื้นที่", city: "เมือง", salons: "ร้าน", start: "ราคาเริ่มต้นที่พบบ่อย", salon: "ร้าน", published: "ราคาที่ประกาศ", cheapest: "รายการที่ถูกที่สุด" },
        all: `ดูร้านทั้งหมด: ${s} ${city}`,
        faq: [
          [`${S}ใน${city} ราคาเท่าไร`, `จาก ${n} ร้านที่ประกาศราคา ราคาเริ่มต้นที่พบบ่อยคือ ${start} ราคาส่วนใหญ่อยู่ระหว่าง ${mid}`],
          ["ราคาแต่ละร้านต่างกันมากไหม", `ราคาเริ่มต้นต่ำสุดคือ ${money(p.min)} และสูงสุดคือ ${money(p.max)} ราคาขึ้นอยู่กับเทคนิค ระยะเวลา และทำเลของร้าน`],
          ["ราคาเหล่านี้เป็นปัจจุบันหรือไม่", `ราคามาจากหน้าของร้าน ตรวจสอบระหว่าง ${d.from} ถึง ${d.to} อาจเปลี่ยนแปลงได้ กรุณาสอบถามร้าน`],
        ],
      };
    default:
      return {
        h1: `Giá ${s} ở ${city} năm ${year}`,
        title: `Giá ${s} ở ${city} năm ${year} – bảng giá của ${n} tiệm | VaraaAi`,
        lead: `Chúng tôi đã đọc bảng giá mà ${n} tiệm ở ${city} tự công bố trên website của họ. Giá khởi điểm thường gặp là ${start}.`,
        cards: { start: "Giá khởi điểm thường gặp", middle: "Phần lớn các mục giá", span: "Giá khởi điểm thấp nhất và cao nhất", salons: "Số tiệm có công bố giá" },
        sourceTitle: "Số liệu này lấy từ đâu?",
        source: `Mỗi giá được chép từ website hoặc trang chính thức của chính tiệm đó, kiểm tra từ ${d.from} đến ${d.to}. Giá khởi điểm là mục rẻ nhất của mỗi tiệm cho dịch vụ này. Giá có thể đã thay đổi, nên bạn hãy xem bảng giá của tiệm trước khi đặt lịch. VaraaAi không đặt ra các giá này.`,
        areasTitle: "Giá theo khu vực",
        citiesTitle: "So với các thành phố khác",
        salonsTitle: "Giá của từng tiệm",
        salonsNote: `Đang hiện ${shown} trong ${n} tiệm, xếp từ rẻ đến đắt.`,
        cols: { area: "Khu vực", city: "Thành phố", salons: "Số tiệm", start: "Giá khởi điểm thường gặp", salon: "Tiệm", published: "Giá công bố", cheapest: "Mục rẻ nhất" },
        all: `Xem tất cả tiệm ${s} ở ${city}`,
        faq: [
          [`${S} ở ${city} giá bao nhiêu?`, `Trong ${n} tiệm có công bố giá, giá khởi điểm thường gặp là ${start}. Phần lớn các mục giá nằm trong khoảng ${mid}.`],
          ["Giá giữa các tiệm chênh nhau nhiều không?", `Giá khởi điểm thấp nhất là ${money(p.min)}, cao nhất là ${money(p.max)}. Giá khác nhau tùy kỹ thuật, thời gian làm và vị trí của tiệm.`],
          ["Các giá này có còn đúng không?", `Giá được chép từ trang của chính các tiệm, kiểm tra từ ${d.from} đến ${d.to}. Giá có thể đã thay đổi, nên bạn hãy hỏi lại tiệm.`],
        ],
      };
  }
}

/** The link from a city's salon list to its price page. */
export function priceLinkLabel(m: Market, service: string, lang: Lang) {
  const S = serviceName(m, service, lang);
  const city = placeName(m, m.city, lang);
  return lang === "fi" ? `${S} ${city}: katso hintavertailu` : lang === "en" ? `${S} ${enIn(city)}: see the price comparison` : lang === "de" ? `${S} ${city}: zum Preisvergleich` : lang === "pl" ? `${S} ${city}: zobacz porównanie cen` : lang === "cs" ? `${S} ${city}: srovnání cen` : lang === "th" ? `${S} ${city}: เปรียบเทียบราคา` : lang === "ja" ? `${city}の${S}の料金を比較する` : `Xem so sánh giá ${S.charAt(0).toLowerCase() + S.slice(1)} ở ${city}`;
}

/** Which kind of salon a Wiki article is about; null for articles about running a salon. */
export function kindOfGuide(category: string, lesson: string): ServiceSlug | null {
  if (category === "nail") return "geelikynnet";
  if (category === "lash") return "ripsienpidennykset";
  if (category === "hair") return /nam|fade|barber|rau/.test(lesson) ? "parturi" : "kampaamo";
  if (category === "spa") return /massage|goi|matxa|da-nong/.test(lesson) ? "hieronta" : /facial|da-mat|mun|peel/.test(lesson) ? "kasvohoidot" : null;
  if (category === "tips") return /mong|gel|son|nail|pedicure|got-chan|den-uv/.test(lesson) ? "geelikynnet" : /(^|-)mi(-|$)|lash/.test(lesson) ? "ripsienpidennykset" : null;
  return null;
}

const GUIDE_COUNTRY: Record<Lang, ReturnType<typeof countryOf>> = { fi: "FI", vi: "VN", de: "DE", pl: "PL", cs: "CZ", en: "GB", th: "TH", ja: "JP" };
const GUIDE_WORDS: Record<Lang, { title: (service: string) => string; from: string; note: string }> = {
  vi: { title: (s) => `${s}: giá ở các thành phố`, from: "thường từ", note: "Tính từ bảng giá các tiệm tự công bố. Bấm vào thành phố để xem giá từng tiệm." },
  en: { title: (s) => `${s}: prices by city`, from: "usually from", note: "Worked out from the prices salons publish themselves. Pick a city to see each salon's prices." },
  fi: { title: (s) => `${s}: hinnat kaupungeittain`, from: "yleensä alkaen", note: "Laskettu salonkien itse julkaisemista hinnoista. Valitse kaupunki, niin näet salonkien hinnat." },
  de: { title: (s) => `${s}: Preise nach Stadt`, from: "meist ab", note: "Berechnet aus den Preisen, die Salons selbst veröffentlichen. Wählen Sie eine Stadt, um die Preise der Salons zu sehen." },
  pl: { title: (s) => `${s}: ceny w miastach`, from: "zwykle od", note: "Obliczone na podstawie cen publikowanych przez salony. Wybierz miasto, aby zobaczyć ceny salonów." },
  cs: { title: (s) => `${s}: ceny podle měst`, from: "obvykle od", note: "Vypočteno z cen, které salony samy zveřejňují. Vyberte město a uvidíte ceny salonů." },
  th: { title: (s) => `${s}: ราคาตามเมือง`, from: "มักเริ่มต้นที่", note: "คำนวณจากราคาที่ร้านประกาศเอง เลือกเมืองเพื่อดูราคาของแต่ละร้าน" },
  ja: { title: (s) => `${s}の料金(都市別)`, from: "目安は", note: "サロンが公開している料金から計算しています。都市を選ぶと各サロンの料金が見られます。" },
};

/** Price pages to offer under a Wiki article: the reader's country, biggest cities first. */
export function guidePriceLinks(kind: ServiceSlug, lang: Lang, max = 8) {
  const found = Object.values(MARKETS)
    .filter((m) => countryOf(m) === GUIDE_COUNTRY[lang])
    .flatMap((m) => {
      const service = Object.keys(m.services).find((s) => m.services[s] === kind);
      const prices = service ? cityPrices(m, service) : null;
      return service && prices ? [{ m, service, prices }] : [];
    })
    .sort((a, b) => b.prices.salons.length - a.prices.salons.length)
    .slice(0, max);
  if (found.length === 0) return null;
  const w = GUIDE_WORDS[lang];
  return {
    title: w.title(serviceName(found[0].m, found[0].service, lang)),
    note: w.note,
    cities: found.map((f) => ({ href: pricePath(f.m, f.service), name: placeName(f.m, f.m.city, lang), price: `${w.from} ${fmtMoney(f.prices.start, f.m.currency, lang)}` })),
  };
}

/** Price lists in Japan name removal, repairs and add-ons one by one; they are no full treatment. */
export const EXTRAS_NOTE: Partial<Record<Lang, string>> = {
  vi: "Các mục lẻ như tháo gel, sửa móng, chăm sóc móng chân, phụ kiện đính thêm và các mục dưới 3.000 yên không được tính.",
  en: "Extras such as removal, repairs, foot care and add-ons, and items under 3,000 yen, are left out.",
  fi: "Lisäpalvelut, kuten poisto, korjaukset, jalkahoito ja lisäkoristeet, sekä alle 3 000 jenin palvelut on jätetty pois.",
  ja: "オフ、お直し、フットケア、追加アートなどの単品メニューと3,000円未満のメニューは含めていません。",
};

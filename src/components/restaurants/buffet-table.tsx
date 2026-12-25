// The buffet and lunch pages: what it costs and when it is served, from the restaurants' own websites.
import { Link } from "@/i18n/navigation";
import { osmHours } from "@/lib/restaurants/article";
import { cityName } from "@/lib/restaurants/names";
import type { Region } from "@/lib/restaurants/regions";
import { fmtDay, money, placePath, type FoodLang, type Place } from "@/lib/restaurants/types";

/** Vietnam: buffets run all day, and the published price is often the lowest of several. */
const VN = {
  vi: { title: "Giá buffet", price: "Giá từ", time: "Giờ buffet", allDay: "Theo giờ mở cửa của quán", about: "Đi ăn buffet cần biết gì?", text: "Phần lớn buffet ở Việt Nam là lẩu, nướng hoặc sushi, gọi món không giới hạn tại bàn. Quán thường có vài mức giá, giới hạn thời gian ăn, tính riêng đồ uống và thuế VAT, và có giá riêng cho trẻ em. Giá cuối tuần có thể cao hơn, nên bạn xem website hoặc gọi hỏi trước.", range: (n: number, a: string, b: string, m: string) => `${n} quán công bố giá buffet, từ ${a} đến ${b} một người. Mức giá ở giữa là ${m}.` },
  en: { title: "Buffet prices", price: "From", time: "Buffet times", allDay: "During opening hours", about: "Good to know", text: "Most buffets in Vietnam are hot pot, barbecue or sushi, ordered at the table as often as you like. Restaurants usually have several price levels, a time limit and a children's price, and charge for drinks and VAT on top. Weekend prices can be higher, so check the website or call first.", range: (n: number, a: string, b: string, m: string) => `${n} restaurants publish their buffet price, from ${a} to ${b} per person. The middle price is ${m}.` },
};

const S = {
  vi: {
    title: "Giá và giờ buffet trưa", place: "Quán", town: "Thành phố", price: "Giá", time: "Giờ buffet trưa", allDay: "Có cả ngoài giờ trưa", ask: "Hỏi quán",
    about: "Buffet trưa ở Phần Lan là gì?",
    text: "Buffet trưa (lounasbuffet) thường có vào ngày làm việc: bạn trả một giá rồi tự lấy món, bao nhiêu lần cũng được. Mỗi quán bày món khác nhau, nên hãy xem website của quán hoặc gọi hỏi trước khi đến, nhất là vào ngày lễ.",
    range: (n: number, a: string, b: string, m: string) => `${n} quán công bố giá buffet trưa, từ ${a} đến ${b}. Mức giá ở giữa là ${m}.`,
    note: (d: string) => `Giá và giờ lấy từ website của quán ngày ${d}, có thể đã thay đổi. Quán chưa công bố thì ghi “Hỏi quán”.`,
    neutral: { about: "Buffet trưa là gì?", text: "Bạn trả một giá rồi tự lấy món, hoặc gọi món không giới hạn tại bàn. Nhiều quán có giới hạn thời gian và tính thêm tiền khi bỏ thừa, nên hãy xem website của quán hoặc gọi hỏi trước khi đến." },
    lunch: { title: "Giá và giờ bữa trưa", time: "Giờ bữa trưa", about: "Bữa trưa ở quán châu Á", text: "Suất trưa thường có vào ngày làm việc và rẻ hơn gọi món buổi tối. Món trong suất hay đổi theo ngày hoặc theo tuần, nên hãy xem website của quán hoặc gọi hỏi trước khi đến.", range: (n: number, a: string, b: string, m: string) => `${n} quán công bố giá bữa trưa, từ ${a} đến ${b}. Mức giá ở giữa là ${m}.` },
  },
  en: {
    title: "Lunch buffet prices and times", place: "Restaurant", town: "Town", price: "Price", time: "Lunch buffet", allDay: "Also outside lunch", ask: "Ask the restaurant",
    about: "What is a lunch buffet in Finland?",
    text: "A lunch buffet (lounasbuffet) is usually served on working days: you pay one price and help yourself as many times as you like. The dishes differ from place to place, so check the restaurant's website or call before you go, especially on holidays.",
    range: (n: number, a: string, b: string, m: string) => `${n} restaurants publish their lunch buffet price, from ${a} to ${b}. The middle price is ${m}.`,
    note: (d: string) => `Prices and times are from the restaurants' websites on ${d} and may have changed. “Ask the restaurant” means it isn't published.`,
    neutral: { about: "How does it work?", text: "You pay one price and help yourself, or order as much as you like at the table. Many places set a time limit and charge for food left on the plate, so check the restaurant's website or call before you go." },
    lunch: { title: "Lunch prices and times", time: "Lunch hours", about: "Lunch at Asian restaurants", text: "Lunch sets are usually served on working days and cost less than ordering in the evening. The dishes often change by day or week, so check the restaurant's website or call before you go.", range: (n: number, a: string, b: string, m: string) => `${n} restaurants publish their lunch price, from ${a} to ${b}. The middle price is ${m}.` },
  },
  fi: {
    title: "Lounasbuffetien hinnat ja ajat", place: "Ravintola", town: "Paikkakunta", price: "Hinta", time: "Lounasbuffet", allDay: "Myös lounasajan ulkopuolella", ask: "Kysy ravintolasta",
    about: "Millainen on aasialainen lounasbuffet?",
    text: "Lounasbuffet on yleensä tarjolla arkisin: maksat yhden hinnan ja haet ruokaa niin monta kertaa kuin haluat. Valikoima vaihtelee, joten katso ravintolan verkkosivut tai soita ennen kuin lähdet, varsinkin pyhäpäivinä.",
    range: (n: number, a: string, b: string, m: string) => `${n} ravintolaa ilmoittaa lounasbuffetin hinnan: ${a}–${b}. Keskimmäinen hinta on ${m}.`,
    note: (d: string) => `Hinnat ja ajat ovat ravintoloiden verkkosivuilta ${d} ja voivat olla muuttuneet. ”Kysy ravintolasta” tarkoittaa, ettei tietoa ole julkaistu.`,
    neutral: { about: "Miten se toimii?", text: "Maksat yhden hinnan ja haet ruokaa itse tai tilaat pöytään niin paljon kuin haluat. Monessa paikassa on aikaraja, joten katso ravintolan verkkosivut tai soita ennen kuin lähdet." },
    lunch: { title: "Lounaan hinnat ja ajat", time: "Lounasaika", about: "Lounas aasialaisissa ravintoloissa", text: "Lounasta on yleensä arkisin, ja se on edullisempaa kuin illan à la carte. Ruoat vaihtuvat usein päivittäin tai viikoittain, joten katso ravintolan verkkosivut tai soita ennen kuin lähdet.", range: (n: number, a: string, b: string, m: string) => `${n} ravintolaa ilmoittaa lounaan hinnan: ${a}–${b}. Keskimmäinen hinta on ${m}.` },
  },
  pl: {
    title: "Ceny i godziny bufetów", place: "Restauracja", town: "Miasto", price: "Cena", time: "Godziny", allDay: "Także poza porą lunchu", ask: "Zapytaj restaurację",
    about: "Jak działa all you can eat?",
    text: "Płacisz jedną cenę i nakładasz sobie sam albo zamawiasz do stolika tyle, ile chcesz. Wiele restauracji ogranicza czas i dolicza opłatę za jedzenie zostawione na talerzu, dlatego przed wizytą zajrzyj na stronę lokalu lub zadzwoń.",
    range: (n: number, a: string, b: string, m: string) => `Liczba restauracji z podaną ceną bufetu: ${n}. Ceny od ${a} do ${b}, cena środkowa: ${m}.`,
    note: (d: string) => `Ceny i godziny pochodzą ze stron restauracji (${d}) i mogły się zmienić. „Zapytaj restaurację” oznacza, że lokal ich nie podaje.`,
    neutral: null,
    lunch: { title: "Ceny i godziny lunchu", time: "Godziny lunchu", about: "Lunch w restauracjach azjatyckich", text: "Zestawy lunchowe są zwykle dostępne w dni robocze i kosztują mniej niż dania wieczorem. Skład często zmienia się co dzień lub co tydzień, dlatego przed wizytą zajrzyj na stronę lokalu lub zadzwoń.", range: (n: number, a: string, b: string, m: string) => `Liczba restauracji z podaną ceną lunchu: ${n}. Ceny od ${a} do ${b}, cena środkowa: ${m}.` },
  },
  fr: {
    title: "Prix et horaires des buffets", place: "Restaurant", town: "Ville", price: "Prix", time: "Horaires du midi", allDay: "Aussi en dehors du midi", ask: "À demander au restaurant",
    about: "Comment fonctionne un restaurant à volonté ?",
    text: "Vous payez un prix fixe et vous vous servez au buffet, ou vous commandez à table autant que vous voulez. Beaucoup de restaurants limitent la durée du repas et font payer ce qui reste dans l’assiette. Le prix du midi en semaine est souvent plus bas que celui du soir et du week-end : regardez le site du restaurant ou appelez avant de venir.",
    range: (n: number, a: string, b: string, m: string) => `${n} restaurants publient leur prix, de ${a} à ${b}. Le prix médian est de ${m}.`,
    note: (d: string) => `Prix et horaires relevés sur les sites des restaurants le ${d} ; ils ont pu changer. « À demander au restaurant » : l’information n’est pas publiée.`,
    neutral: null,
    lunch: { title: "Prix et horaires du midi", time: "Horaires du midi", about: "Le midi dans les restaurants asiatiques", text: "Les formules du midi sont en général servies en semaine et coûtent moins cher que la carte du soir. Les plats changent souvent, alors regardez le site du restaurant ou appelez avant de venir.", range: (n: number, a: string, b: string, m: string) => `${n} restaurants publient le prix de leur formule du midi, de ${a} à ${b}. Le prix médian est de ${m}.` },
  },
  cs: {
    title: "Ceny a časy bufetů", place: "Restaurace", town: "Město", price: "Cena", time: "Čas", allDay: "I mimo dobu oběda", ask: "Zeptejte se v restauraci",
    about: "Jak funguje all you can eat?",
    text: "Zaplatíte jednu cenu a nabíráte si sami, nebo si k stolu objednáváte, kolik chcete. U running sushi si berete talířky z pásu. Některé restaurace omezují dobu a účtují si jídlo, které zbude na talíři, proto se před návštěvou podívejte na web podniku nebo zavolejte.",
    range: (n: number, a: string, b: string, m: string) => `Počet restaurací, které uvádějí cenu bufetu: ${n}. Ceny od ${a} do ${b}, prostřední cena je ${m}.`,
    note: (d: string) => `Ceny a časy jsou z webů restaurací (${d}) a mohly se změnit. „Zeptejte se v restauraci“ znamená, že je podnik neuvádí.`,
    neutral: null,
    lunch: { title: "Ceny a časy poledního menu", time: "Čas poledního menu", about: "Polední menu v asijských restauracích", text: "Polední menu bývá v pracovní dny a stojí méně než jídla večer. Nabídka se často mění každý den nebo týden, proto se před návštěvou podívejte na web podniku nebo zavolejte.", range: (n: number, a: string, b: string, m: string) => `Počet restaurací, které uvádějí cenu poledního menu: ${n}. Ceny od ${a} do ${b}, prostřední cena je ${m}.` },
  },
  de: {
    title: "Buffetpreise und Zeiten", place: "Restaurant", town: "Stadt", price: "Preis", time: "Buffetzeiten", allDay: "Auch außerhalb der Mittagszeit", ask: "Im Restaurant fragen",
    about: "Wie funktioniert All you can eat?",
    text: "Du zahlst einen festen Preis und nimmst dir selbst vom Buffet oder bestellst am Tisch, so viel du möchtest. Viele Restaurants setzen ein Zeitlimit und berechnen Reste auf dem Teller, also schau vorher auf die Website oder ruf kurz an.",
    range: (n: number, a: string, b: string, m: string) => `${n} Restaurants nennen ihren Buffetpreis: ${a} bis ${b}. Der mittlere Preis liegt bei ${m}.`,
    note: (d: string) => `Preise und Zeiten stammen von den Websites der Restaurants (${d}) und können sich geändert haben. „Im Restaurant fragen“ heißt, dass sie dort nicht stehen.`,
    neutral: null,
    lunch: { title: "Mittagspreise und Zeiten", time: "Mittagszeit", about: "Mittagstisch in asiatischen Restaurants", text: "Den Mittagstisch gibt es meist an Werktagen, und er kostet weniger als ein Essen am Abend. Die Gerichte wechseln oft täglich oder wöchentlich, also schau vorher auf die Website oder ruf kurz an.", range: (n: number, a: string, b: string, m: string) => `${n} Restaurants nennen ihren Mittagspreis: ${a} bis ${b}. Der mittlere Preis liegt bei ${m}.` },
  },
};

export function BuffetTable({ places, city, region, lunch = false, lang }: { places: Place[]; city?: string; region: Region; lunch?: boolean; lang: FoodLang }) {
  const texts = S[lang];
  // Finland's lunch buffets have a text of their own.
  const s = { ...texts, ...(region.id !== "FI" ? texts.neutral : {}), ...(lunch ? texts.lunch : {}), ...(region.id === "VN" ? VN[lang === "vi" ? "vi" : "en"] : {}) };
  const euro = (n: number) => money(n, lang, region);
  const shows = (p: Place) => !!p.lunch && (lunch || !!p.lunch.buffet);
  const price = (p: Place) => (shows(p) ? p.lunch!.price : lunch ? undefined : p.buffetPrice);
  // The lunch table only has the restaurants that publish a price or the hours; the rest are in the list above.
  const rows = places.filter((p) => !lunch || p.lunch?.price != null || p.lunch?.hours).sort((a, b) => (price(a) ?? 1e9) - (price(b) ?? 1e9) || a.name.localeCompare(b.name));
  const prices = rows.map(price).filter((n): n is number => n != null);
  return (
    <>
      {rows.length > 0 && <section>
        <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{s.title}</h2>
        {prices.length > 2 && <p className="mt-2 text-ink-700">{s.range(prices.length, euro(prices[0]), euro(prices.at(-1)!), euro(prices[Math.floor(prices.length / 2)]))}</p>}
        <div className="mt-4 overflow-hidden rounded-3xl border border-ink-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-mist-50 text-ink-700">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-6">{s.place}</th>
                {!city && <th scope="col" className="hidden px-4 py-3 font-semibold sm:table-cell">{s.town}</th>}
                <th scope="col" className="px-2 py-3 font-semibold sm:px-4">{s.price}</th>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-6">{s.time}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const n = price(p);
                const when = shows(p) && p.lunch!.hours;
                return (
                  <tr key={p.id} className="border-t border-ink-100 align-top">
                    <th scope="row" className="px-4 py-2 font-semibold sm:px-6">
                      <Link href={placePath(p)} prefetch={false} className="inline-block py-1 text-ink-900 underline-offset-4 hover:text-primary-700 hover:underline">{p.name}</Link>
                      {!city && <span className="block text-xs font-normal text-ink-500 sm:hidden">{cityName(p.city, region, lang)}</span>}
                    </th>
                    {!city && <td className="hidden px-4 py-3 text-ink-700 sm:table-cell">{cityName(p.city, region, lang)}</td>}
                    <td className="whitespace-nowrap px-2 py-3 font-bold text-[#8a6a2a] sm:px-4">{n != null ? euro(n) : <span className="font-normal text-ink-500">–</span>}</td>
                    <td className="px-4 py-3 text-ink-700 sm:px-6">
                      {when ? osmHours(when, lang).split("; ").map((x) => <span key={x} className="block">{x}</span>) : (lunch || !p.allDayBuffet) && <span className="text-ink-500">{s.ask}</span>}
                      {!lunch && p.allDayBuffet && <span className="block text-ink-500">{s.allDay}</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-500">{s.note(fmtDay(region.day, lang))}</p>
      </section>}
      <section className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{s.about}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-ink-700">{s.text}</p>
      </section>
    </>
  );
}

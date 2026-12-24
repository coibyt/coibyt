// The buffet pages: what a lunch buffet costs and when it is served, from the restaurants' own websites.
import { Link } from "@/i18n/navigation";
import { osmHours } from "@/lib/restaurants/article";
import { cityName } from "@/lib/restaurants/names";
import { euro, placePath, type Lang, type Place } from "@/lib/restaurants/types";

const S = {
  vi: {
    title: "Giá và giờ buffet trưa", place: "Quán", town: "Thành phố", price: "Giá", time: "Giờ buffet trưa", allDay: "Có cả ngoài giờ trưa", ask: "Hỏi quán",
    about: "Buffet trưa ở Phần Lan là gì?",
    text: "Buffet trưa (lounasbuffet) thường có vào ngày làm việc: bạn trả một giá rồi tự lấy món, bao nhiêu lần cũng được. Mỗi quán bày món khác nhau, nên hãy xem website của quán hoặc gọi hỏi trước khi đến, nhất là vào ngày lễ.",
    range: (n: number, a: string, b: string, m: string) => `${n} quán công bố giá buffet trưa, từ ${a} đến ${b}. Mức giá ở giữa là ${m}.`,
    note: "Giá và giờ lấy từ website của quán ngày 24.12.2026, có thể đã thay đổi. Quán chưa công bố thì ghi “Hỏi quán”.",
  },
  en: {
    title: "Lunch buffet prices and times", place: "Restaurant", town: "Town", price: "Price", time: "Lunch buffet", allDay: "Also outside lunch", ask: "Ask the restaurant",
    about: "What is a lunch buffet in Finland?",
    text: "A lunch buffet (lounasbuffet) is usually served on working days: you pay one price and help yourself as many times as you like. The dishes differ from place to place, so check the restaurant's website or call before you go, especially on holidays.",
    range: (n: number, a: string, b: string, m: string) => `${n} restaurants publish their lunch buffet price, from ${a} to ${b}. The middle price is ${m}.`,
    note: "Prices and times are from the restaurants' websites on 24/12/2026 and may have changed. “Ask the restaurant” means it isn't published.",
  },
  fi: {
    title: "Lounasbuffetien hinnat ja ajat", place: "Ravintola", town: "Paikkakunta", price: "Hinta", time: "Lounasbuffet", allDay: "Myös lounasajan ulkopuolella", ask: "Kysy ravintolasta",
    about: "Millainen on aasialainen lounasbuffet?",
    text: "Lounasbuffet on yleensä tarjolla arkisin: maksat yhden hinnan ja haet ruokaa niin monta kertaa kuin haluat. Valikoima vaihtelee, joten katso ravintolan verkkosivut tai soita ennen kuin lähdet, varsinkin pyhäpäivinä.",
    range: (n: number, a: string, b: string, m: string) => `${n} ravintolaa ilmoittaa lounasbuffetin hinnan: ${a}–${b}. Keskimmäinen hinta on ${m}.`,
    note: "Hinnat ja ajat ovat ravintoloiden verkkosivuilta 24.12.2026 ja voivat olla muuttuneet. ”Kysy ravintolasta” tarkoittaa, ettei tietoa ole julkaistu.",
  },
};

export function BuffetTable({ places, city, lang }: { places: Place[]; city?: string; lang: Lang }) {
  const s = S[lang];
  const price = (p: Place) => (p.lunch?.buffet ? p.lunch.price : undefined);
  const rows = [...places].sort((a, b) => (price(a) ?? 1e3) - (price(b) ?? 1e3) || a.name.localeCompare(b.name));
  const prices = rows.map(price).filter((n): n is number => n != null);
  return (
    <>
      <section>
        <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{s.title}</h2>
        {prices.length > 2 && <p className="mt-2 text-ink-700">{s.range(prices.length, euro(prices[0], lang), euro(prices.at(-1)!, lang), euro(prices[Math.floor(prices.length / 2)], lang))}</p>}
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
                const when = p.lunch?.buffet && p.lunch.hours;
                return (
                  <tr key={p.id} className="border-t border-ink-100 align-top">
                    <th scope="row" className="px-4 py-2 font-semibold sm:px-6">
                      <Link href={placePath(p)} prefetch={false} className="inline-block py-1 text-ink-900 underline-offset-4 hover:text-primary-700 hover:underline">{p.name}</Link>
                      {!city && <span className="block text-xs font-normal text-ink-500 sm:hidden">{cityName(p.city)}</span>}
                    </th>
                    {!city && <td className="hidden px-4 py-3 text-ink-700 sm:table-cell">{cityName(p.city)}</td>}
                    <td className="whitespace-nowrap px-2 py-3 font-bold text-[#8a6a2a] sm:px-4">{n != null ? euro(n, lang) : <span className="font-normal text-ink-500">–</span>}</td>
                    <td className="px-4 py-3 text-ink-700 sm:px-6">
                      {when ? osmHours(when, lang).split("; ").map((x) => <span key={x} className="block">{x}</span>) : !p.allDayBuffet && <span className="text-ink-500">{s.ask}</span>}
                      {p.allDayBuffet && <span className="block text-ink-500">{s.allDay}</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-ink-500">{s.note}</p>
      </section>
      <section className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{s.about}</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-ink-700">{s.text}</p>
      </section>
    </>
  );
}

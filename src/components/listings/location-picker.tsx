// "📍 Area: Finland › Helsinki › Kamppi ▾" on a directory page: opens a list
// of countries → cities → areas (like Timma's city chooser), each linking to
// the same kind of service there. A plain <details>, no JavaScript needed,
// and every link is crawlable.
import { Link } from "@/i18n/navigation";
import {
  MARKETS,
  ONE_PAGE_FI,
  ONE_PAGE_VN,
  kindOf,
  listingsFor,
  pagePath,
  placeName,
  varaaaiSlugsFor,
  type Lang,
  type Market,
  type OnePageFi,
  type OnePageVn,
} from "@/lib/listings";

/** The same value for every one-page Finnish city. */
function forOnePageFi<V>(v: V) {
  return Object.fromEntries(ONE_PAGE_FI.map((id) => [id, v])) as Record<OnePageFi, V>;
}

/** The same value for every one-page Vietnamese city. */
function forOnePageVn<V>(v: V) {
  return Object.fromEntries(ONE_PAGE_VN.map((id) => [id, v])) as Record<OnePageVn, V>;
}

const COUNTRY: Record<Market["id"], Record<Lang, string>> = {
  fi: { fi: "Suomi", en: "Finland", vi: "Phần Lan" },
  espoo: { fi: "Suomi", en: "Finland", vi: "Phần Lan" },
  vantaa: { fi: "Suomi", en: "Finland", vi: "Phần Lan" },
  tampere: { fi: "Suomi", en: "Finland", vi: "Phần Lan" },
  turku: { fi: "Suomi", en: "Finland", vi: "Phần Lan" },
  oulu: { fi: "Suomi", en: "Finland", vi: "Phần Lan" },
  ...forOnePageFi({ fi: "Suomi", en: "Finland", vi: "Phần Lan" }),
  vn: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
  hn: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
  dn: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
  hp: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
  ct: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
  hue: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
  vt: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
  nt: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
  bh: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
  ...forOnePageVn({ fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" }),
};

const T = {
  fi: { label: "Alue", choose: "Valitse kaupunki ja alue", all: "Kaikki alueet", otherCountries: "Muut maat" },
  en: { label: "Area", choose: "Choose a city and area", all: "All areas", otherCountries: "Other countries" },
  vi: { label: "Khu vực", choose: "Chọn thành phố và khu vực", all: "Tất cả khu vực", otherCountries: "Xem quốc gia khác" },
} as const;

/** Which country a market is in (Ho Chi Minh City and Hà Nội are both Vietnam). */
export const MARKET_COUNTRY: Record<Market["id"], string> = { fi: "FI", espoo: "FI", vantaa: "FI", tampere: "FI", turku: "FI", oulu: "FI", ...forOnePageFi("FI"), vn: "VN", hn: "VN", dn: "VN", hp: "VN", ct: "VN", hue: "VN", vt: "VN", nt: "VN", bh: "VN", ...forOnePageVn("VN") };

export function LocationPicker({ m, service, place, lang }: { m: Market; service: string; place: string; lang: Lang }) {
  const t = T[lang];
  const kind = kindOf(m, service);
  const here = [COUNTRY[m.id][lang], placeName(m, m.city, lang), ...(place !== m.city ? [placeName(m, place, lang)] : [])].join(" › ");
  // Cities of the country being viewed first; other countries stay folded
  // away so the visitor isn't shown cities they aren't looking for.
  const all = Object.values(MARKETS);
  const mine = all.filter((mk) => MARKET_COUNTRY[mk.id] === MARKET_COUNTRY[m.id]);
  const others = all.filter((mk) => MARKET_COUNTRY[mk.id] !== MARKET_COUNTRY[m.id]);

  const city = (mk: Market) => {
    // The same kind of service in that city, else its first service.
    const svc = Object.keys(mk.services).find((s) => mk.services[s] === kind) ?? Object.keys(mk.services)[0];
    const areas = mk.areas.filter((a) => listingsFor(mk, svc, a).length + varaaaiSlugsFor(mk, a).length > 0);
    const isHereCity = mk.id === m.id && place === m.city;
    return (
      <div key={mk.id} className="mt-2">
        <Link
          href={pagePath(mk, svc, mk.city)}
          className={`block rounded-xl border px-4 py-3 text-base font-bold ${
            isHereCity ? "border-primary-600 bg-primary-50 text-primary-800" : "border-ink-100 text-ink-900 hover:border-primary-200"
          }`}
        >
          {placeName(mk, mk.city, lang)}
          {areas.length > 0 && <span className="ml-2 text-xs font-medium text-ink-400">{t.all}</span>}
        </Link>
        {areas.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-2">
            {areas.map((a) => {
              const active = mk.id === m.id && a === place;
              return (
                <Link
                  key={a}
                  href={pagePath(mk, svc, a)}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold ${
                    active ? "border-primary-600 bg-primary-600 text-white" : "border-ink-100 text-ink-700 hover:border-primary-200"
                  }`}
                >
                  {placeName(mk, a, lang)}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  // One block per country, listing its cities.
  const countries = (list: Market[]) =>
    [...new Set(list.map((mk) => MARKET_COUNTRY[mk.id]))].map((c) => {
      const cities = list.filter((mk) => MARKET_COUNTRY[mk.id] === c);
      return (
        <div key={c} className="mt-4 first:mt-0">
          <p className="text-sm font-bold text-ink-500">{COUNTRY[cities[0].id][lang]}</p>
          {cities.filter((mk) => mk.areas.length > 0).map(city)}
          <div className="grid grid-cols-2 gap-x-2">{cities.filter((mk) => mk.areas.length === 0).map(city)}</div>
        </div>
      );
    });

  return (
    <details className="group mt-6 max-w-2xl rounded-2xl border border-white/25 bg-white/10 text-white open:bg-white open:text-ink-900">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
        <span aria-hidden>📍</span>
        <span className="text-white/70 group-open:text-ink-400">{t.label}:</span>
        <span className="min-w-0 flex-1 truncate">{here}</span>
        <span aria-hidden className="transition-transform group-open:rotate-180">▾</span>
      </summary>
      <div className="border-t border-ink-100 px-4 pb-4 pt-3">
        <p className="text-xs font-bold uppercase tracking-wide text-ink-400">{t.choose}</p>
        <div className="mt-3">{countries(mine)}</div>
        {others.length > 0 && (
          <details className="group/other mt-4 border-t border-ink-100 pt-3">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-primary-700 [&::-webkit-details-marker]:hidden">
              <span aria-hidden>🌍</span>
              {t.otherCountries}
              <span aria-hidden className="transition-transform group-open/other:rotate-180">▾</span>
            </summary>
            <div className="mt-3">{countries(others)}</div>
          </details>
        )}
      </div>
    </details>
  );
}

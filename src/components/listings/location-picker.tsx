// "📍 Area: Finland › Helsinki › Kamppi ▾" on a directory page: opens a list
// of countries → cities → areas (like Timma's city chooser), each linking to
// the same kind of service there. A plain <details>, no JavaScript needed,
// and every link is crawlable.
import { Link } from "@/i18n/navigation";
import {
  MARKETS,
  countryOf,
  kindOf,
  listingsFor,
  pagePath,
  placeName,
  varaaaiSlugsFor,
  type Country,
  type Lang,
  type Market,
} from "@/lib/listings";

const COUNTRY: Record<Country, Record<Lang, string>> = {
  FI: { fi: "Suomi", en: "Finland", vi: "Phần Lan", de: "Finnland" },
  VN: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam", de: "Vietnam" },
  DE: { fi: "Saksa", en: "Germany", vi: "Đức", de: "Deutschland" },
};

const T = {
  fi: { label: "Alue", choose: "Valitse kaupunki ja alue", all: "Kaikki alueet", otherCountries: "Muut maat" },
  de: { label: "Ort", choose: "Stadt und Stadtteil wählen", all: "Alle Stadtteile", otherCountries: "Andere Länder" },
  en: { label: "Area", choose: "Choose a city and area", all: "All areas", otherCountries: "Other countries" },
  vi: { label: "Khu vực", choose: "Chọn thành phố và khu vực", all: "Tất cả khu vực", otherCountries: "Xem quốc gia khác" },
} as const;

export function LocationPicker({ m, service, place, lang }: { m: Market; service: string; place: string; lang: Lang }) {
  const t = T[lang];
  const kind = kindOf(m, service);
  const here = [COUNTRY[countryOf(m)][lang], placeName(m, m.city, lang), ...(place !== m.city ? [placeName(m, place, lang)] : [])].join(" › ");
  // Cities of the country being viewed first; other countries stay folded
  // away so the visitor isn't shown cities they aren't looking for.
  const all = Object.values(MARKETS);
  const mine = all.filter((mk) => countryOf(mk) === countryOf(m));
  const others = all.filter((mk) => countryOf(mk) !== countryOf(m));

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
    [...new Set(list.map((mk) => countryOf(mk)))].map((c) => {
      const cities = list.filter((mk) => countryOf(mk) === c);
      return (
        <div key={c} className="mt-4 first:mt-0">
          <p className="text-sm font-bold text-ink-500">{COUNTRY[c][lang]}</p>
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

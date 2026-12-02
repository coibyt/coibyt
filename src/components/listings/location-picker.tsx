// "📍 Area: Finland › Helsinki › Kamppi ▾" on a directory page: opens a list
// of countries → cities → areas (like Timma's city chooser), each linking to
// the same kind of service there. A plain <details>, no JavaScript needed,
// and every link is crawlable.
import { Link } from "@/i18n/navigation";
import {
  MARKETS,
  kindOf,
  listingsFor,
  pagePath,
  placeName,
  varaaaiSlugsFor,
  type Lang,
  type Market,
} from "@/lib/listings";

const COUNTRY: Record<Market["id"], Record<Lang, string>> = {
  fi: { fi: "Suomi", en: "Finland", vi: "Phần Lan" },
  vn: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
  hn: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam" },
};

const T = {
  fi: { label: "Alue", choose: "Valitse kaupunki ja alue", all: "Kaikki alueet" },
  en: { label: "Area", choose: "Choose a city and area", all: "All areas" },
  vi: { label: "Khu vực", choose: "Chọn thành phố và khu vực", all: "Tất cả khu vực" },
} as const;

export function LocationPicker({ m, service, place, lang }: { m: Market; service: string; place: string; lang: Lang }) {
  const t = T[lang];
  const kind = kindOf(m, service);
  const here = [COUNTRY[m.id][lang], placeName(m, m.city, lang), ...(place !== m.city ? [placeName(m, place, lang)] : [])].join(" › ");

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
        <div className="mt-3 space-y-4">
          {Object.values(MARKETS).map((mk, i, all) => {
            // One country heading over its cities (Ho Chi Minh City and Hà Nội are both Vietnam).
            const newCountry = i === 0 || COUNTRY[all[i - 1].id][lang] !== COUNTRY[mk.id][lang];
            // The same kind of service in that market, else its first service.
            const svc = Object.keys(mk.services).find((s) => mk.services[s] === kind) ?? Object.keys(mk.services)[0];
            const areas = mk.areas.filter((a) => listingsFor(mk, svc, a).length + varaaaiSlugsFor(mk, a).length > 0);
            const isHereCity = mk.id === m.id && place === m.city;
            return (
              <div key={mk.id}>
                {newCountry && <p className="text-sm font-bold text-ink-500">{COUNTRY[mk.id][lang]}</p>}
                <Link
                  href={pagePath(mk, svc, mk.city)}
                  className={`mt-1.5 block rounded-xl border px-4 py-3 text-base font-bold ${
                    isHereCity ? "border-primary-600 bg-primary-50 text-primary-800" : "border-ink-100 text-ink-900 hover:border-primary-200"
                  }`}
                >
                  {placeName(mk, mk.city, lang)}
                  <span className="ml-2 text-xs font-medium text-ink-400">{t.all}</span>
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
          })}
        </div>
      </div>
    </details>
  );
}

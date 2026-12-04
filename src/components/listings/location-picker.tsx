// "📍 Area: Finland › Helsinki › Kamppi ▾" on a directory page. Opens step by
// step: country → region → city → area, each place linking to the same kind of
// service there. Plain <details>, no JavaScript needed, and every link is crawlable.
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
import { REGION_OF } from "@/lib/listings/regions";

const COUNTRY: Record<Country, Record<Lang, string>> = {
  FI: { fi: "Suomi", en: "Finland", vi: "Phần Lan", de: "Finnland" },
  VN: { fi: "Vietnam", en: "Vietnam", vi: "Việt Nam", de: "Vietnam" },
  DE: { fi: "Saksa", en: "Germany", vi: "Đức", de: "Deutschland" },
};

const T = {
  fi: { label: "Alue", choose: "Valitse alue", all: "Kaikki alueet", otherCountries: "Muut maat" },
  de: { label: "Ort", choose: "Region wählen", all: "Alle Stadtteile", otherCountries: "Andere Länder" },
  en: { label: "Area", choose: "Choose an area", all: "All areas", otherCountries: "Other countries" },
  vi: { label: "Khu vực", choose: "Chọn tỉnh, thành phố", all: "Tất cả khu vực", otherCountries: "Xem quốc gia khác" },
} as const;

const ROW = "flex min-h-[48px] items-center gap-2 rounded-xl border px-4 py-2.5 text-base font-bold";
const IDLE = "border-ink-100 text-ink-900 hover:border-primary-200";
const HERE = "border-primary-600 bg-primary-50 text-primary-800";

/** A row that opens the next step below it; opening one closes its neighbours. */
function Step({ label, note, group, open, here, children }: { label: string; note?: string; group: string; open?: boolean; here?: boolean; children: React.ReactNode }) {
  return (
    <details name={group} open={open} className="mt-2 [&[open]>summary>span:last-child]:rotate-180">
      <summary className={`cursor-pointer list-none [&::-webkit-details-marker]:hidden ${ROW} ${here ? HERE : IDLE}`}>
        <span className="min-w-0 flex-1 truncate">
          {label}
          {note && <span className="ml-2 text-xs font-medium text-ink-400">{note}</span>}
        </span>
        <span aria-hidden className="shrink-0 text-ink-400 transition-transform">▾</span>
      </summary>
      <div className="ml-3 border-l-2 border-[#e8d3a6] pb-1 pl-3">{children}</div>
    </details>
  );
}

export function LocationPicker({ m, service, place, lang }: { m: Market; service: string; place: string; lang: Lang }) {
  const t = T[lang];
  const kind = kindOf(m, service);
  const here = [COUNTRY[countryOf(m)][lang], placeName(m, m.city, lang), ...(place !== m.city ? [placeName(m, place, lang)] : [])].join(" › ");
  const all = Object.values(MARKETS);
  const regionOf = (mk: Market) => REGION_OF.get(mk.city) ?? placeName(mk, mk.city, lang);

  // The same kind of service in that city, else its first service.
  const serviceIn = (mk: Market) => Object.keys(mk.services).find((s) => mk.services[s] === kind) ?? Object.keys(mk.services)[0];
  const areasIn = (mk: Market) => mk.areas.filter((a) => listingsFor(mk, serviceIn(mk), a).length + varaaaiSlugsFor(mk, a).length > 0);

  const areaLinks = (mk: Market) => (
    <div className="mt-2 flex flex-wrap gap-2">
      {[mk.city, ...areasIn(mk)].map((a) => (
        <Link
          key={a}
          href={pagePath(mk, serviceIn(mk), a)}
          className={`inline-flex min-h-[40px] items-center rounded-full border px-3.5 text-sm font-semibold ${
            mk.id === m.id && a === place ? "border-primary-600 bg-primary-600 text-white" : "border-ink-100 text-ink-700 hover:border-primary-200"
          }`}
        >
          {a === mk.city ? t.all : placeName(mk, a, lang)}
        </Link>
      ))}
    </div>
  );

  const cityLink = (mk: Market, label: string, note?: string) => (
    <Link key={mk.id} href={pagePath(mk, serviceIn(mk), mk.city)} className={`mt-2 ${ROW} ${mk.id === m.id ? HERE : IDLE}`}>
      <span className="min-w-0 truncate">
        {label}
        {note && <span className="ml-2 text-xs font-medium text-ink-400">{note}</span>}
      </span>
    </Link>
  );

  const regions = (c: Country) => {
    const mine = all.filter((mk) => countryOf(mk) === c);
    return [...new Set(mine.map(regionOf))].map((region) => {
      const cities = mine.filter((mk) => regionOf(mk) === region);
      const isHere = cities.some((mk) => mk.id === m.id);
      // A region with one city needs no separate step for it.
      if (cities.length === 1) {
        const [mk] = cities;
        const name = placeName(mk, mk.city, lang);
        const note = name === region ? undefined : name;
        if (areasIn(mk).length === 0) return cityLink(mk, region, note);
        return (
          <Step key={region} label={region} note={note} group={`region-${c}`} open={isHere} here={isHere}>
            {areaLinks(mk)}
          </Step>
        );
      }
      return (
        <Step key={region} label={region} group={`region-${c}`} open={isHere} here={isHere}>
          {cities.map((mk) =>
            areasIn(mk).length === 0 ? (
              cityLink(mk, placeName(mk, mk.city, lang))
            ) : (
              <Step key={mk.id} label={placeName(mk, mk.city, lang)} group={`city-${region}`} open={mk.id === m.id} here={mk.id === m.id}>
                {areaLinks(mk)}
              </Step>
            ),
          )}
        </Step>
      );
    });
  };

  // Other countries stay folded away so the visitor isn't shown places they aren't looking for.
  const others = [...new Set(all.map(countryOf))].filter((c) => c !== countryOf(m));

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
        <p className="mt-3 text-sm font-bold text-ink-500">{COUNTRY[countryOf(m)][lang]}</p>
        {regions(countryOf(m))}
        {others.length > 0 && (
          <details className="group/other mt-4 border-t border-ink-100 pt-3">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-primary-700 [&::-webkit-details-marker]:hidden">
              <span aria-hidden>🌍</span>
              {t.otherCountries}
              <span aria-hidden className="transition-transform group-open/other:rotate-180">▾</span>
            </summary>
            {others.map((c) => (
              <Step key={c} label={COUNTRY[c][lang]} group="country">
                {regions(c)}
              </Step>
            ))}
          </details>
        )}
      </div>
    </details>
  );
}

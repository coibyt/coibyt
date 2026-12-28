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
import { COUNTRY_NAME, regionName } from "@/lib/listings/regions";
import { PLACE_CHIP, PLACE_CHIP_HERE, PLACE_CHIP_IDLE, PLACE_HERE, PLACE_IDLE, PLACE_ROW, PlaceStep } from "@/components/listings/place-step";

const T = {
  fi: { label: "Alue", choose: "Valitse alue", all: "Kaikki alueet", otherCountries: "Muut maat" },
  de: { label: "Ort", choose: "Region wählen", all: "Alle Stadtteile", otherCountries: "Andere Länder" },
  pl: { label: "Miejsce", choose: "Wybierz województwo lub miasto", all: "Wszystkie dzielnice", otherCountries: "Inne kraje" }, cs: { label: "Místo", choose: "Vyberte kraj nebo město", all: "Všechny čtvrti", otherCountries: "Další země" }, th: { label: "พื้นที่", choose: "เลือกจังหวัดหรือเมือง", all: "ทุกพื้นที่", otherCountries: "ประเทศอื่น" }, ja: { label: "場所", choose: "エリアまたは都市を選択", all: "すべてのエリア", otherCountries: "ほかの国" },
  en: { label: "Area", choose: "Choose an area", all: "All areas", otherCountries: "Other countries" },
  vi: { label: "Khu vực", choose: "Chọn tỉnh, thành phố", all: "Tất cả khu vực", otherCountries: "Xem quốc gia khác" },
} as const;

export function LocationPicker({ m, service, place, lang }: { m: Market; service: string; place: string; lang: Lang }) {
  const t = T[lang];
  const kind = kindOf(m, service);
  const here = [COUNTRY_NAME[countryOf(m)][lang], placeName(m, m.city, lang), ...(place !== m.city ? [placeName(m, place, lang)] : [])].join(" › ");
  const all = Object.values(MARKETS);
  const regionOf = (mk: Market) => regionName(mk) ?? placeName(mk, mk.city, lang);

  // The same kind of service in that city, else its first service.
  const serviceIn = (mk: Market) => Object.keys(mk.services).find((s) => mk.services[s] === kind) ?? Object.keys(mk.services)[0];
  const areasIn = (mk: Market) => mk.areas.filter((a) => listingsFor(mk, serviceIn(mk), a).length + varaaaiSlugsFor(mk, a).length > 0);

  const areaLinks = (mk: Market) => (
    <div className="mt-2 flex flex-wrap gap-2">
      {[mk.city, ...areasIn(mk)].map((a) => (
        <Link
          key={a}
          href={pagePath(mk, serviceIn(mk), a)}
          className={`${PLACE_CHIP} ${mk.id === m.id && a === place ? PLACE_CHIP_HERE : PLACE_CHIP_IDLE}`}
        >
          {a === mk.city ? t.all : placeName(mk, a, lang)}
        </Link>
      ))}
    </div>
  );

  const cityLink = (mk: Market, label: string, note?: string) => (
    <Link key={mk.id} href={pagePath(mk, serviceIn(mk), mk.city)} className={`mt-2 ${PLACE_ROW} ${mk.id === m.id ? PLACE_HERE : PLACE_IDLE}`}>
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
          <PlaceStep key={region} label={region} note={note} group={`region-${c}`} open={isHere} here={isHere}>
            {areaLinks(mk)}
          </PlaceStep>
        );
      }
      return (
        <PlaceStep key={region} label={region} group={`region-${c}`} open={isHere} here={isHere}>
          {cities.map((mk) =>
            areasIn(mk).length === 0 ? (
              cityLink(mk, placeName(mk, mk.city, lang))
            ) : (
              <PlaceStep key={mk.id} label={placeName(mk, mk.city, lang)} group={`city-${region}`} open={mk.id === m.id} here={mk.id === m.id}>
                {areaLinks(mk)}
              </PlaceStep>
            ),
          )}
        </PlaceStep>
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
        <p className="mt-3 text-sm font-bold text-ink-500">{COUNTRY_NAME[countryOf(m)][lang]}</p>
        {regions(countryOf(m))}
        {others.length > 0 && (
          <details className="group/other mt-4 border-t border-ink-100 pt-3">
            <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold text-primary-700 [&::-webkit-details-marker]:hidden">
              <span aria-hidden>🌍</span>
              {t.otherCountries}
              <span aria-hidden className="transition-transform group-open/other:rotate-180">▾</span>
            </summary>
            {others.map((c) => (
              <PlaceStep key={c} label={COUNTRY_NAME[c][lang]} group="country">
                {regions(c)}
              </PlaceStep>
            ))}
          </details>
        )}
      </div>
    </details>
  );
}

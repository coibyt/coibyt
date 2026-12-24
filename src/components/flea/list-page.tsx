// The second-hand guide's front page or a town: hero, kinds + filters + list + map, towns, a short
// guide for first-time buyers, "add a missing place", and links to the places of the small towns.
import { Link } from "@/i18n/navigation";
import { FleaExplorer } from "@/components/flea/explorer";
import { MissingFlea } from "@/components/flea/missing-form";
import { FLEA_MIN_CITY, loadFleas, rankedFleas, toFleaPin } from "@/lib/flea/data";
import { KINDS, cityName, inCity, join } from "@/lib/flea/names";
import { FLEA, KKV_URL } from "@/lib/flea/strings";
import { FLEA_BASE, FLEA_DAY, fleaName, fleaPath, type Flea, type Lang } from "@/lib/flea/types";
import { shopNav } from "@/lib/groceries/strings";
import { SHOP_BASE } from "@/lib/groceries/types";
import { count } from "@/lib/restaurants/data";
import { fmtDay } from "@/lib/restaurants/types";
import { faqJsonLd, jsonLd, localizedUrl } from "@/lib/seo";

export const fleaTitle = (city: string | undefined, lang: Lang) => FLEA[lang].title(city ? inCity(city, lang) : FLEA[lang].inFinland);
export function fleaLead(city: string | undefined, places: Flea[], lang: Lang) {
  const t = FLEA[lang];
  return city ? t.cityIntro(places.length, join(rankedFleas(places).slice(0, 2).map(fleaName), lang)) : t.intro(places.length, new Set(places.map((p) => p.city)).size);
}

export async function FleaListPage({ city, lang }: { city?: string; lang: Lang }) {
  const t = FLEA[lang];
  const all = await loadFleas();
  const places = rankedFleas(city ? all.filter((p) => p.city === city) : all);
  const kinds = Object.keys(KINDS)
    .map((k): [string, number] => [k, places.filter((p) => p.kind === k).length])
    .filter(([, n]) => n > 0);
  const cities = count(all.map((p) => p.city)).filter(([c]) => c !== city);
  const cityPages = cities.filter(([, n]) => n >= FLEA_MIN_CITY);
  // Towns with a page of their own list their places there.
  const small = cities.filter(([, n]) => n < FLEA_MIN_CITY).map(([c]) => c).sort((a, b) => cityName(a).localeCompare(cityName(b), "fi"));
  const title = fleaTitle(city, lang);
  const path = city ? `${FLEA_BASE}/${city}` : FLEA_BASE;
  const crumbs: [string, string][] = [[t.home, "/"], [t.hub, FLEA_BASE], ...(city ? [[cityName(city), path] as [string, string]] : [])];
  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: localizedUrl(lang, p === "/" ? "" : p) })) },
    { "@context": "https://schema.org", "@type": "CollectionPage", name: title, url: localizedUrl(lang, path), inLanguage: lang, mainEntity: { "@type": "ItemList", numberOfItems: places.length, itemListElement: places.slice(0, 50).map((p, i) => ({ "@type": "ListItem", position: i + 1, name: fleaName(p), url: localizedUrl(lang, fleaPath(p)) })) } },
    ...(city ? [] : [faqJsonLd(t.guide.map(([q, a]) => [q, a.replace(/\*/g, "")] as const))]),
  ];
  const linkRow = "inline-flex min-h-[44px] items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-2 text-sm font-semibold text-ink-900 hover:border-[#b08a3e]";

  return (
    <div className="bg-mist-50">
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />
      ))}
      <header className="relative overflow-hidden bg-primary-800 text-white">
        <span aria-hidden className="pointer-events-none absolute -right-4 top-1/2 hidden -translate-y-1/2 select-none text-[13rem] font-bold leading-none text-[#e8d3a6]/10 md:block">
          %
        </span>
        <div className="container relative py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-white/80">
            {crumbs.map(([name, p], i) => (
              <span key={p} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i === crumbs.length - 1 ? <span aria-current="page" className="py-2 text-[#e8d3a6]">{name}</span> : <Link href={p} className="py-2 hover:text-white">{name}</Link>}
              </span>
            ))}
          </nav>
          <h1 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">{title.replace("Phần Lan", "Phần\u00a0Lan")}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{fleaLead(city, places, lang)}</p>
        </div>
      </header>

      <div className="container space-y-12 py-8 sm:py-10">
        <FleaExplorer initial={places.slice(0, 24).map(toFleaPin)} total={places.length} kinds={kinds} city={city} lang={lang} />
        <section className="rounded-3xl border border-[#eadfc6] bg-[#fdfaf2] p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.guideTitle}</h2>
          <div className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {t.guide.map(([q, a]) => (
              <div key={q}>
                <h3 className="font-bold text-ink-900">{q}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-700">{a.split("*").map((x, i) => (i % 2 ? <em key={i} lang="fi">{x}</em> : x))}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-sm text-ink-600">
            <a href={KKV_URL[lang]} target="_blank" rel="noopener" className="underline underline-offset-4">{t.guideSource}</a>
          </p>
        </section>
        <MissingFlea lang={lang} />

        {cityPages.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.byCity}</h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {cityPages.map(([c, n]) => (
                <li key={c} className="grid">
                  <Link href={`${FLEA_BASE}/${c}`} className={linkRow}>
                    {cityName(c)} <span className="font-normal text-ink-500">{n}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        {!city && small.length > 0 && (
          <section>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{t.smallTowns}</h2>
            <div className="mt-4 columns-1 gap-8 rounded-3xl border border-ink-100 bg-white p-6 sm:columns-2 lg:columns-3">
              {small.map((c) => (
                <div key={c} className="mb-5 break-inside-avoid">
                  <h3 className="font-bold text-ink-900">{cityName(c)}</h3>
                  <ul className="text-sm">
                    {places.filter((p) => p.city === c).sort((a, b) => a.name.localeCompare(b.name)).map((p) => (
                      <li key={p.id}>
                        <Link href={fleaPath(p)} prefetch={false} className="inline-block py-1.5 text-ink-700 underline-offset-4 hover:text-primary-700 hover:underline">
                          {fleaName(p)}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}
        <p>
          <Link href={SHOP_BASE} className={linkRow}>
            {shopNav(lang)} <span aria-hidden className="text-[#b08a3e]">→</span>
          </Link>
        </p>
        <p className="text-sm text-ink-500">
          {t.dataOn(fmtDay(FLEA_DAY, lang))}. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" className="underline underline-offset-4">{t.osm}</a>
        </p>
      </div>
    </div>
  );
}

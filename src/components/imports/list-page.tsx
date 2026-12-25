// The imported goods guide's front page or a city: hero, kinds + filters + list + map, the chains with
// what they sell and why they are here, how to read the Vietnamese label, and how stores were chosen.
import { Link } from "@/i18n/navigation";
import { ImportExplorer } from "@/components/imports/explorer";
import { KindIcon } from "@/components/imports/kind-icon";
import { MissingImport } from "@/components/imports/missing-form";
import { loadImports, rankedImports, toImportPin } from "@/lib/imports/data";
import { CHAINS, CITIES, KINDS, areaName, importName, originsText } from "@/lib/imports/names";
import { IMPORTS, LABEL_SOURCES } from "@/lib/imports/strings";
import { IMPORT_BASE, IMPORT_DAY, importPath, type CityId, type ImportStore, type Lang } from "@/lib/imports/types";
import { count } from "@/lib/restaurants/data";
import { fmtDay } from "@/lib/restaurants/types";
import { faqJsonLd, jsonLd, localizedUrl } from "@/lib/seo";

export const importTitle = (city: CityId | undefined, lang: Lang) => (city ? IMPORTS[lang].cityTitle(CITIES[city].in[lang]) : IMPORTS[lang].title);
export function importLead(city: CityId | undefined, stores: ImportStore[], lang: Lang) {
  const chains = new Set(stores.map((p) => p.chain)).size;
  return IMPORTS[lang][city ? "cityIntro" : "intro"](stores.length, chains);
}

export async function ImportListPage({ city, lang }: { city?: CityId; lang: Lang }) {
  const t = IMPORTS[lang];
  const all = await loadImports();
  const stores = rankedImports(city ? all.filter((p) => p.city === city) : all);
  const byChain = new Map(count(stores.map((p) => p.chain)));
  const kinds = Object.keys(KINDS)
    .map((k): [string, number] => [k, stores.filter((p) => CHAINS[p.chain].kind === k).length])
    .filter(([, n]) => n > 0);
  const title = importTitle(city, lang);
  const path = city ? `${IMPORT_BASE}/${city}` : IMPORT_BASE;
  const crumbs: [string, string][] = [[t.home, "/"], [t.hub, IMPORT_BASE], ...(city ? [[CITIES[city].name[lang], path] as [string, string]] : [])];
  const ld = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: crumbs.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: localizedUrl(lang, p === "/" ? "" : p) })) },
    { "@context": "https://schema.org", "@type": "CollectionPage", name: title, url: localizedUrl(lang, path), inLanguage: lang, mainEntity: { "@type": "ItemList", numberOfItems: stores.length, itemListElement: stores.slice(0, 50).map((p, i) => ({ "@type": "ListItem", position: i + 1, name: importName(p), url: localizedUrl(lang, importPath(p)) })) } },
    ...(city ? [] : [faqJsonLd(t.guide)]),
  ];
  const linkRow = "inline-flex min-h-[44px] items-center justify-between gap-3 rounded-2xl border border-ink-100 bg-white px-4 py-2 text-sm font-semibold text-ink-900 hover:border-[#b08a3e]";
  const h2 = "text-2xl font-extrabold tracking-tight text-ink-900";
  const link = "underline underline-offset-4 hover:text-primary-700";
  const areas = (c: CityId) => count(all.filter((p) => p.city === c).map((p) => p.area)).sort((a, b) => areaName(a[0], "vi").localeCompare(areaName(b[0], "vi"), "vi", { numeric: true }));

  return (
    <div className="bg-mist-50">
      {ld.map((d, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={jsonLd(d)} />
      ))}
      <header className="bg-primary-800 text-white">
        <div className="container py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-x-2 text-sm text-white/80">
            {crumbs.map(([name, p], i) => (
              <span key={p} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden>/</span>}
                {i === crumbs.length - 1 ? <span aria-current="page" className="py-2 text-[#e8d3a6]">{name}</span> : <Link href={p} className="py-2 hover:text-white">{name}</Link>}
              </span>
            ))}
          </nav>
          <h1 className="mt-3 max-w-3xl text-balance text-3xl font-extrabold tracking-tight sm:text-5xl">{title.replace("Hà Nội", "Hà\u00a0Nội")}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{importLead(city, stores, lang)}</p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {(Object.keys(CITIES) as CityId[]).filter((c) => c !== city).map((c) => (
              <Link key={c} href={`${IMPORT_BASE}/${c}`} className="inline-flex min-h-[48px] items-center rounded-full bg-[#e8d3a6] px-5 text-sm font-bold text-primary-900 hover:bg-[#f0dfba]">
                {CITIES[c].name[lang]}
              </Link>
            ))}
            <a href="#nhan-phu" className="inline-flex min-h-[48px] items-center rounded-full border border-white/35 px-5 text-sm font-bold text-white hover:bg-white/10">{t.guideTitle}</a>
          </div>
        </div>
      </header>

      <div className="container space-y-12 py-8 sm:py-10">
        <ImportExplorer initial={stores.slice(0, 24).map(toImportPin)} total={stores.length} kinds={kinds} city={city} lang={lang} />

        {(city ? [city] : (Object.keys(CITIES) as CityId[])).map((c) => (
          <section key={c}>
            <h2 className={h2}>{t.byArea}{!city && `, ${CITIES[c].name[lang]}`}</h2>
            <p className="mt-1 text-sm text-ink-600">{t.areaNote}</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {areas(c).map(([a, n]) => (
                <li key={a} className="grid">
                  {/* A plain link: the list reads ?area= when the page opens. */}
                  <a href={`${localizedUrl(lang, `${IMPORT_BASE}/${c}`).replace(/^https?:\/\/[^/]+/, "")}?area=${a}#danh-sach`} rel="nofollow" className={linkRow}>
                    {areaName(a, lang)} <span className="font-normal text-ink-500">{n}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <section>
          <h2 className={h2}>{t.chainsTitle}</h2>
          <p className="mt-1 text-ink-700">{t.chainsText}</p>
          <ul className="mt-4 grid gap-4 md:grid-cols-2">
            {Object.entries(CHAINS).filter(([k]) => byChain.has(k)).map(([k, c]) => (
              <li key={k} className="rounded-3xl border border-ink-100 bg-white p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary-800">
                    <KindIcon kind={c.kind} className="h-5 w-5 text-[#e8d3a6]" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-bold leading-snug text-ink-900">{c.name}</h3>
                    <p className="text-sm text-[#8a6a2a]">{t.stores(byChain.get(k)!)}{c.origins.length > 0 && ` · ${originsText(c.origins.slice(0, 3), lang)}${c.origins.length > 3 ? "…" : ""}`}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-700">{c.story[lang]}</p>
                <p className="mt-2 flex flex-wrap gap-x-5 text-sm font-semibold text-ink-900">
                  <a href={`${localizedUrl(lang, path).replace(/^https?:\/\/[^/]+/, "")}?chain=${k}#danh-sach`} rel="nofollow" className={`inline-flex min-h-[44px] items-center ${link}`}>{t.showStores}</a>
                  <a href={c.proof} target="_blank" rel="noopener nofollow" className={`inline-flex min-h-[44px] items-center font-normal text-ink-600 ${link}`}>{t.proof}: {new URL(c.proof).host.replace(/^(www|shop)\./, "")}</a>
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section id="nhan-phu" className="scroll-mt-24 rounded-3xl border border-[#eadfc6] bg-[#fdfaf2] p-6 sm:p-8">
          <h2 className={h2}>{t.guideTitle}</h2>
          <div className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {t.guide.map(([q, a]) => (
              <div key={q}>
                <h3 className="font-bold text-ink-900">{q}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-700">{a}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 leading-relaxed text-ink-700">{t.guideNote}</p>
          <p className="mt-3 text-sm text-ink-600">
            {t.sources}:{" "}
            {LABEL_SOURCES.map(([name, url], i) => (
              <span key={url}>
                {i > 0 && "; "}
                <a href={url} target="_blank" rel="noopener" className={link}>{name[lang]}</a>
              </span>
            ))}
            .
          </p>
        </section>

        <section className="rounded-3xl border border-ink-100 bg-white p-6 sm:p-8">
          <h2 className={h2}>{t.ruleTitle}</h2>
          <div className="mt-4 max-w-3xl space-y-3 leading-relaxed text-ink-700">
            {t.rule.map((r) => <p key={r}>{r}</p>)}
          </div>
        </section>

        <MissingImport lang={lang} />

        <p className="text-sm leading-relaxed text-ink-500">
          {t.dataOn(fmtDay(IMPORT_DAY, lang))}. <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener" className={link}>{t.osm}</a>{" "}
          <a href="https://www.geoboundaries.org/" target="_blank" rel="noopener" className={link}>{t.borders}</a>
        </p>
      </div>
    </div>
  );
}

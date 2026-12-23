import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { NextCard, ToolkitShell, toolkitMetadata } from "@/components/toolkit/shell";
import { SERIF } from "@/components/wiki/parts";
import { TOOLKIT_COUNTRIES, isToolkitCountry, type Country } from "@/lib/toolkit/calc";
import { COST_PATH, SUPPLIERS_PATH, toolkitLang } from "@/lib/toolkit/paths";
import { toolkitStrings } from "@/lib/toolkit/strings";
import { SUPPLIERS, SUPPLIER_KINDS, type SupplierKind } from "@/lib/toolkit/suppliers";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { locale } = await params;
  const s = toolkitStrings(toolkitLang(locale)).suppliers;
  const filtered = Object.keys(await searchParams).length > 0;
  // A filtered list is part of the full page again.
  return { ...toolkitMetadata(locale, SUPPLIERS_PATH, s.metaTitle, s.meta), ...(filtered ? { robots: { index: false, follow: true } } : {}) };
}

export default async function SuppliersPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const lang = toolkitLang(locale);
  const s = toolkitStrings(lang);
  const t = s.suppliers;
  const sp = await searchParams;
  const country = isToolkitCountry(sp.country) ? sp.country : undefined;
  const kind = SUPPLIER_KINDS.find((k) => k === sp.kind);
  const href = (c?: Country, k?: SupplierKind) => {
    const q = new URLSearchParams([...(c ? [["country", c]] : []), ...(k ? [["kind", k]] : [])]);
    return q.size ? `${SUPPLIERS_PATH}?${q}` : SUPPLIERS_PATH;
  };
  const groups = (country ? [country] : TOOLKIT_COUNTRIES).map((c) => ({ c, list: SUPPLIERS[c].filter((x) => !kind || x.kinds.includes(kind)) })).filter((g) => g.list.length);
  const chip = (on: boolean) => `inline-flex min-h-11 items-center rounded-xl px-4 text-[15px] font-bold ring-1 transition ${on ? "bg-primary-500 text-white ring-primary-500" : "bg-white text-ink-700 ring-ink-100 hover:ring-primary-300"}`;

  return (
    <ToolkitShell locale={locale} path={SUPPLIERS_PATH} name={t.name} title={t.title} lead={t.lead} date>
      <nav aria-label={t.country} className="flex flex-wrap gap-2">
        {([undefined, ...TOOLKIT_COUNTRIES] as const).map((c) => (
          <Link key={c ?? "all"} href={href(c, kind)} scroll={false} aria-current={country === c ? "true" : undefined} className={chip(country === c)}>
            {c ? s.countries[c] : t.anyCountry}
          </Link>
        ))}
      </nav>
      <nav aria-label={t.kind} className="mt-4 flex flex-wrap gap-2 border-t border-ink-100 pt-4">
        {([undefined, ...SUPPLIER_KINDS] as const).map((k) => (
          <Link key={k ?? "all"} href={href(country, k)} scroll={false} aria-current={kind === k ? "true" : undefined} className={chip(kind === k)}>
            {k ? t.kinds[k] : t.anyKind}
          </Link>
        ))}
      </nav>

      {!groups.length && <p className="mt-8 rounded-3xl bg-white p-6 text-base text-ink-700 ring-1 ring-ink-100">{t.empty}</p>}
      {groups.map(({ c, list }) => (
        <section key={c} className="mt-10">
          <h2 className={`${SERIF} text-2xl font-bold text-ink-900`}>{s.countries[c]}</h2>
          <p className="mt-1 text-sm font-semibold text-ink-700">{t.count(list.length)}</p>
          <ul className="mt-3 divide-y divide-ink-100 overflow-hidden rounded-3xl bg-white ring-1 ring-ink-100">
            {list.map((x) => (
              <li key={x.url}>
                <a href={x.url} target="_blank" rel="noopener noreferrer nofollow" className="group flex items-start gap-4 p-5 transition hover:bg-primary-50/50">
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg font-extrabold leading-snug text-ink-900 group-hover:text-primary-600">{x.name}</span>
                    <span className="mt-1 block text-[15px] leading-relaxed text-ink-700">{x.kinds.map((k) => t.kinds[k]).join(" · ")}</span>
                    {(x.city || x.trade) && (
                      <span className="mt-1 flex flex-wrap gap-x-3 text-sm text-ink-700">
                        {x.city && <span>{x.city}</span>}
                        {x.trade && <span className="font-bold text-[#8a6a2a]">{t[x.trade]}</span>}
                      </span>
                    )}
                  </span>
                  <ExternalLink className="mt-1.5 h-4 w-4 shrink-0 text-ink-400" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {([[t.checkTitle, t.checks], [t.howTitle, t.how]] as const).map(([title, items]) => (
          <section key={title} className="rounded-3xl bg-white p-6 ring-1 ring-ink-100">
            <h2 className="text-lg font-extrabold text-ink-900">{title}</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-ink-700">
              {items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </section>
        ))}
      </div>
      <NextCard {...t.fix} href="/support" gold />
      <NextCard title={s.cost.name} body={s.cost.blurb} button={s.open} href={country ? `${COST_PATH}?country=${country}` : COST_PATH} />
    </ToolkitShell>
  );
}

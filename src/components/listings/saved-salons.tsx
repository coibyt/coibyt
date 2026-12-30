"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { ArrowRight, Bookmark, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { setSaved, useSavedSalons } from "@/lib/saved-salons";
import { savedLang, savedStrings } from "@/lib/saved-strings";
import type { SavedNow } from "@/app/api/saved-salons/route";
import { VISIT } from "@/lib/listings/visit-strings";

const money = (n: number, currency: string, lang: string) =>
  new Intl.NumberFormat(lang, { style: "currency", currency, maximumFractionDigits: currency === "VND" || currency === "JPY" || n % 1 === 0 ? 0 : 2 }).format(n);

/** The list at /saved. */
export function SavedSalons() {
  const locale = useLocale();
  const t = savedStrings(locale);
  const salons = useSavedSalons();
  const lang = savedLang(locale);
  const v = VISIT[lang];
  const ids = salons.map((s) => s.id).join(",");
  const [now, setNow] = useState<Record<string, SavedNow>>({});
  useEffect(() => {
    if (!ids) return;
    let gone = false;
    fetch(`/api/saved-salons?lang=${lang}&ids=${encodeURIComponent(ids)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { salons: SavedNow[] } | null) => {
        if (!gone && d) setNow(Object.fromEntries(d.salons.map((x) => [x.id, x])));
      })
      .catch(() => {});
    return () => {
      gone = true;
    };
  }, [ids, lang]);

  // Prices that moved since the visitor saved the salon.
  const changes = (s: (typeof salons)[number]) =>
    (now[s.id]?.services ?? []).flatMap((x) => {
      const was = s.prices?.[x.id];
      return was && x.from !== null && x.from !== was ? [{ ...x, was, now: x.from, currency: now[s.id].currency }] : [];
    });
  // One block per service that at least two saved salons offer, cheapest first.
  const groups = new Map<string, { name: string; currency: string; rows: { id: string; salon: string; path: string; from: number | null }[] }>();
  for (const s of salons)
    for (const x of now[s.id]?.services ?? []) {
      const key = `${x.name}|${now[s.id].currency}`;
      const g = groups.get(key) ?? { name: x.name, currency: now[s.id].currency, rows: [] };
      g.rows.push({ id: s.id, salon: s.name, path: s.path, from: x.from });
      groups.set(key, g);
    }
  const compared = [...groups.values()].filter((g) => g.rows.length > 1 && g.rows.some((r) => r.from !== null));
  if (salons.length === 0)
    return (
      <div className="mt-6 rounded-3xl border border-[#e8d3a6] bg-white p-8 text-center">
        <Bookmark className="mx-auto h-8 w-8 text-[#c9a45c]" aria-hidden />
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-ink-600">{t.empty}</p>
        <Link href="/search" className="mt-5 inline-flex rounded-full bg-[#2e1a47] px-6 py-3 text-sm font-semibold text-white hover:bg-primary-800">
          {t.find}
        </Link>
      </div>
    );
  return (
    <>
    <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {salons.map((s) => (
        <li key={s.id} className="flex items-center gap-1 rounded-2xl border border-ink-100 bg-white pr-2 shadow-sm">
          {/* Salon pages exist only in the directory's languages. */}
          <Link href={s.path} locale={savedLang(locale)} className="group flex min-w-0 flex-1 items-center gap-3 py-4 pl-5">
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold text-ink-900 group-hover:text-primary-700">{s.name}</span>
              <span className="block truncate text-xs text-ink-500">{s.address}</span>
              {changes(s).map((x) => (
                <span key={x.id} className="mt-1 block text-xs font-semibold text-[#8a6a2a]">
                  {x.name}. {(x.now > x.was ? v.up : v.down)(money(x.was, x.currency, lang), money(x.now, x.currency, lang))} ({v.sinceSaved})
                </span>
              ))}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden />
          </Link>
          <button type="button" onClick={() => setSaved(s, false)} aria-label={`${t.remove}: ${s.name}`} title={t.remove} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-400 hover:bg-mist-50 hover:text-ink-700">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </li>
      ))}
    </ul>
    {compared.length > 0 && (
      <section className="mt-10">
        <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{v.compare}</h2>
        <p className="mt-1 text-sm text-ink-500">{v.compareHint}</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {compared.map((g) => (
            <div key={g.name + g.currency} className="rounded-3xl border border-[#e8d3a6] bg-white p-5 shadow-sm">
              <h3 className="font-bold text-ink-900">{g.name}</h3>
              <ul className="mt-2 divide-y divide-ink-50 text-sm">
                {[...g.rows].sort((a, b) => (a.from ?? Infinity) - (b.from ?? Infinity)).map((r) => (
                  <li key={r.id} className="flex items-center justify-between gap-3 py-2">
                    <Link href={r.path} locale={lang} className="min-w-0 truncate text-ink-700 hover:text-primary-700">{r.salon}</Link>
                    <span className={`shrink-0 ${r.from === null ? "text-ink-400" : "font-semibold text-ink-900"}`}>{r.from === null ? v.noPrice : `${v.from} ${money(r.from, g.currency, lang)}`}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    )}
    </>
  );
}

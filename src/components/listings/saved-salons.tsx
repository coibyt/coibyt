"use client";

import { useLocale } from "next-intl";
import { ArrowRight, Bookmark, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { setSaved, useSavedSalons } from "@/lib/saved-salons";
import { savedLang, savedStrings } from "@/lib/saved-strings";

/** The list at /saved. */
export function SavedSalons() {
  const locale = useLocale();
  const t = savedStrings(locale);
  const salons = useSavedSalons();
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
    <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {salons.map((s) => (
        <li key={s.id} className="flex items-center gap-1 rounded-2xl border border-ink-100 bg-white pr-2 shadow-sm">
          {/* Salon pages exist only in the directory's languages. */}
          <Link href={s.path} locale={savedLang(locale)} className="group flex min-w-0 flex-1 items-center gap-3 py-4 pl-5">
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold text-ink-900 group-hover:text-primary-700">{s.name}</span>
              <span className="block truncate text-xs text-ink-500">{s.address}</span>
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#c9a45c]" aria-hidden />
          </Link>
          <button type="button" onClick={() => setSaved(s, false)} aria-label={`${t.remove}: ${s.name}`} title={t.remove} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-400 hover:bg-mist-50 hover:text-ink-700">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </li>
      ))}
    </ul>
  );
}

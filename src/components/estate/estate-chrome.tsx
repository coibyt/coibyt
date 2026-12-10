import Link from "next/link";
import { BookOpen, Building2 } from "lucide-react";
import { guideHref } from "@/lib/wiki/guides";
import type { EstateLocale } from "@/lib/estate/types";

/** Language links that keep the current page. */
export function LangSwitch({ locale, path, dark = false }: { locale: EstateLocale; path: string; dark?: boolean }) {
  return (
    <span className={`flex gap-1 rounded-full p-1 text-xs font-bold ${dark ? "bg-white/10" : "bg-white ring-1 ring-ink-100"}`}>
      {(["vi", "en", "fi"] as const).map((l) => (
        <a key={l} href={`${path}?locale=${l}`} className={`rounded-full px-2.5 py-1 ${l === locale ? (dark ? "bg-white text-ink-900" : "bg-ink-900 text-white") : dark ? "text-white/80" : "text-ink-600"}`}>
          {l.toUpperCase()}
        </a>
      ))}
    </span>
  );
}

export function EstateLogo({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/estate" className={`flex items-center gap-2 font-bold ${dark ? "text-white" : "text-ink-900"}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#b08a3e] to-[#e8d3a6]">
        <Building2 className="h-4 w-4 text-white" />
      </span>
      VaraaAi <span className="font-serif italic text-[#b08a3e]">Estate</span>
    </Link>
  );
}

const GUIDE = { vi: "Hướng dẫn sử dụng từng bước", en: "Step-by-step guide", fi: "Vaiheittainen opas" };

/** Link to the wiki guide for this part of Estate. */
export function EstateGuideLink({ locale, id }: { locale: EstateLocale; id: "web-du-an" | "web-du-an-quan-ly" }) {
  return (
    <a href={guideHref(id, locale)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#8a6a2a] hover:underline">
      <BookOpen className="h-4 w-4" />
      {GUIDE[locale]}
    </a>
  );
}

/** Plain page frame for the team pages (dashboard, join). */
export function EstateShell({ locale, children, path = "/estate/dashboard" }: { locale: "vi" | "en" | "fi"; children: React.ReactNode; path?: string }) {
  return (
    <main className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-4 sm:px-6">
        <EstateLogo />
        <LangSwitch locale={locale} path={path} />
      </header>
      <div className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6">
        {children}
        <div className="mt-10 flex justify-center">
          <EstateGuideLink locale={locale} id="web-du-an-quan-ly" />
        </div>
      </div>
    </main>
  );
}

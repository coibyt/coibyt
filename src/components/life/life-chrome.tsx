import { headers } from "next/headers";
import { Dumbbell, House, PawPrint, Sparkles, Trophy, UtensilsCrossed, type LucideIcon } from "lucide-react";
import { LIFE_LOCALES, lifeLocale, lifeStrings, type LifeLocale, type LifeSectorKey } from "@/lib/life/strings";
import { sitePrefix } from "@/lib/site-content";

export const LIFE_ORIGIN = "https://life.varaaai.com";

export const SECTOR_ICON: Record<LifeSectorKey, LucideIcon> = {
  dining: UtensilsCrossed,
  courts: Trophy,
  petHotel: PawPrint,
  classes: Dumbbell,
  atHome: House,
};

export const SECTOR_TINT: Record<LifeSectorKey, string> = {
  dining: "from-[#f6e3d3] to-[#fbf1e8] text-[#9a5a2a]",
  courts: "from-[#dcebdc] to-[#eef6ee] text-[#2f6b3a]",
  petHotel: "from-[#f3e0e6] to-[#faeef2] text-[#94465f]",
  classes: "from-[#e3def3] to-[#f1eef9] text-primary-600",
  atHome: "from-[#d9ecef] to-[#ecf6f7] text-teal-500",
};

/** The page locale: ?locale= first, then the browser language. */
export async function resolveLifeLocale(searchParams: Promise<{ locale?: string }>): Promise<LifeLocale> {
  const { locale } = await searchParams;
  return lifeLocale(locale, (await headers()).get("accept-language"));
}

/** A link inside Life that keeps the language. */
export function lifeHref(path: string, locale: LifeLocale): string {
  const [base, hash] = path.split("#");
  return `${base || "/"}?locale=${locale}${hash ? `#${hash}` : ""}`;
}

/** varaaai.com in the same language, for sign-in, accounts and business forms. */
export function mainSite(locale: LifeLocale): string {
  return `https://varaaai.com${sitePrefix(locale)}`;
}

/** Canonical URL and language alternates of a Life page. */
export function lifeAlternates(path: string) {
  const url = `${LIFE_ORIGIN}${path === "/" ? "" : path}`;
  return {
    canonical: url,
    languages: Object.fromEntries(LIFE_LOCALES.map((l) => [l, `${url}?locale=${l}`])),
  };
}

export function LifeHeader({ locale }: { locale: LifeLocale }) {
  const s = lifeStrings(locale);
  return (
    <header className="sticky top-0 z-40 border-b border-ink-100/70 bg-[#faf8f5]/90 backdrop-blur-xl">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href={lifeHref("/", locale)} className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-800 text-[#e8d3a6]">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="font-serif text-lg font-semibold tracking-tight">
            VaraaAi <span className="text-[#b08a3e]">Life</span>
          </span>
        </a>
        <nav className="hidden items-center gap-1 text-sm font-medium text-ink-400 md:flex">
          <a href={lifeHref("/#sectors", locale)} className="rounded-full px-4 py-2 hover:text-ink-900">{s.nav.sectors}</a>
          <a href={lifeHref("/guide", locale)} className="rounded-full px-4 py-2 hover:text-ink-900">{s.nav.guide}</a>
          <a href={lifeHref("/guide/business", locale)} className="rounded-full px-4 py-2 hover:text-ink-900">{s.nav.business}</a>
        </nav>
        <div className="flex items-center gap-2">
          <div className="flex rounded-full border border-ink-100 bg-white p-0.5 text-xs font-semibold">
            {LIFE_LOCALES.map((l) => (
              <a
                key={l}
                href={`?locale=${l}`}
                className={`rounded-full px-2.5 py-1.5 uppercase ${l === locale ? "bg-primary-800 text-white" : "text-ink-400 hover:text-ink-900"}`}
              >
                {l}
              </a>
            ))}
          </div>
          <a href={`${mainSite(locale)}/auth/sign-in`} className="hidden rounded-full px-4 py-2 text-sm font-semibold text-ink-700 hover:text-ink-900 sm:block">
            {s.nav.signIn}
          </a>
        </div>
      </div>
    </header>
  );
}

export function LifeFooter({ locale }: { locale: LifeLocale }) {
  const s = lifeStrings(locale);
  return (
    <footer className="border-t border-ink-100 py-10 text-sm text-ink-400">
      <div className="container flex flex-wrap items-center justify-between gap-4">
        <span>© {new Date().getFullYear()} VaraaAi Life · {s.footer}</span>
        <div className="flex flex-wrap gap-5">
          <a href={lifeHref("/guide", locale)} className="hover:text-ink-900">{s.nav.guide}</a>
          <a href={lifeHref("/guide/business", locale)} className="hover:text-ink-900">{s.nav.business}</a>
          <a href={mainSite(locale)} className="font-semibold text-ink-700 hover:text-ink-900">varaaai.com</a>
        </div>
      </div>
    </footer>
  );
}

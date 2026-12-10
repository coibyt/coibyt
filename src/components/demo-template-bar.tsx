import { ArrowLeft, Sparkles } from "lucide-react";

const T = {
  vi: { label: "Website mẫu", use: "Dùng mẫu này", back: "Thư viện" },
  en: { label: "Template", use: "Use this template", back: "Library" },
  fi: { label: "Malli", use: "Käytä tätä pohjaa", back: "Kirjasto" },
};

/** Top of a demo website (isDemo): it's a template, with "Use this template"
 * (opens the same dialog as in the /website library) and a way back there.
 * Salons' own websites never show it. */
export function DemoTemplateBar({ slug, locale }: { slug: string; locale: string }) {
  const lang = locale === "vi" || locale === "fi" ? locale : "en";
  const t = T[lang];
  const base = lang === "vi" ? "/website" : `/${lang}/website`;
  return (
    <div className="relative z-50 bg-gradient-to-r from-ink-900 via-primary-900 to-ink-900 px-3 py-2 text-white">
      <div className="mx-auto flex max-w-6xl items-center gap-2 sm:gap-3">
        <a href={`${base}#mau`} className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1.5 text-xs font-semibold text-white/75 hover:bg-white/10 hover:text-white">
          <ArrowLeft className="h-3.5 w-3.5" />
          {t.back}
        </a>
        <span className="hidden min-w-0 flex-1 items-center justify-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#e8d3a6] sm:flex">
          <Sparkles className="h-3.5 w-3.5" />
          {t.label}
        </span>
        <span className="min-w-0 flex-1 truncate text-center text-[11px] font-semibold uppercase tracking-[0.12em] text-[#e8d3a6] sm:hidden">{t.label}</span>
        <a
          href={`${base}?mau=${encodeURIComponent(slug)}#mau`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#e8d3a6] px-3.5 py-1.5 text-xs font-bold text-ink-900 shadow-sm transition hover:bg-[#f2e2bd] sm:px-4 sm:text-sm"
        >
          <Sparkles className="h-3.5 w-3.5" />
          {t.use}
        </a>
      </div>
    </div>
  );
}

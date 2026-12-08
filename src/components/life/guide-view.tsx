import type { Metadata } from "next";
import { CalendarCheck, Check, UserPlus } from "lucide-react";
import { lifeGuide, type GuideAudience } from "@/lib/life/guide";
import { lifeStrings, type LifeLocale } from "@/lib/life/strings";
import { LifeFooter, LifeHeader, lifeAlternates, lifeHref, mainSite } from "./life-chrome";

const PATH: Record<GuideAudience, string> = { customers: "/guide", business: "/guide/business" };

export function guideMetadata(locale: LifeLocale, audience: GuideAudience): Metadata {
  const g = lifeGuide(locale, audience);
  return {
    title: g.metaTitle,
    description: g.metaDescription,
    alternates: lifeAlternates(PATH[audience]),
    openGraph: { title: g.metaTitle, description: g.metaDescription, url: `https://life.varaaai.com${PATH[audience]}`, siteName: "VaraaAi Life" },
  };
}

export function GuideView({ locale, audience }: { locale: LifeLocale; audience: GuideAudience }) {
  const s = lifeStrings(locale);
  const g = lifeGuide(locale, audience);
  const main = mainSite(locale);
  const cta =
    audience === "business"
      ? { href: `${main}/business/apply`, label: s.businessCta, Icon: CalendarCheck }
      : { href: `${main}/auth/sign-up`, label: s.ui.signUp, Icon: UserPlus };

  return (
    <>
      <LifeHeader locale={locale} />
      <main className="container max-w-3xl py-14 md:py-20">
        <div className="inline-flex rounded-full border border-ink-100 bg-white p-1 text-sm font-semibold">
          {(["customers", "business"] as const).map((a) => (
            <a
              key={a}
              href={lifeHref(PATH[a], locale)}
              className={`rounded-full px-5 py-2 ${a === audience ? "bg-primary-800 text-white" : "text-ink-400 hover:text-ink-900"}`}
            >
              {lifeGuide(locale, a).tab}
            </a>
          ))}
        </div>
        <h1 className="mt-8 font-serif text-4xl font-semibold leading-tight sm:text-5xl">{g.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-400">{g.intro}</p>

        <ol className="mt-12 space-y-5">
          {g.sections.map((sec, i) => (
            <li key={sec.title} className="flex gap-5 rounded-3xl border border-ink-100 bg-white p-6 sm:p-7">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary-800 font-serif text-lg font-semibold text-[#e8d3a6]">
                {i + 1}
              </span>
              <div>
                <h2 className="text-lg font-semibold">{sec.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-400">{sec.text}</p>
                {sec.points && (
                  <ul className="mt-3 space-y-2">
                    {sec.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-ink-700">
                        <Check className="mt-1 h-4 w-4 shrink-0 text-[#b08a3e]" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-5 rounded-3xl bg-[#f6efe1] p-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink-700">{g.note}</p>
          <a href={cta.href} className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-primary-800 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 sm:self-auto">
            <cta.Icon className="h-4 w-4" />
            {cta.label}
          </a>
        </div>
      </main>
      <LifeFooter locale={locale} />
    </>
  );
}

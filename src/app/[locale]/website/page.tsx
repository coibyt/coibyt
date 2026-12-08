import type { Metadata } from "next";
import {
  CalendarCheck,
  Check,
  Crown,
  Gift,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { auth } from "@/auth";
import { getBusinessAccess } from "@/lib/current-business";
import { formatMoney } from "@/lib/money";
import { listLibraryWebsites } from "@/lib/website-library";
import {
  checkGiftCode,
  FOUNDING_SLOTS,
  foundingSeatsLeft,
  FREE_AI_CUSTOMERS_PER_MONTH,
  PRO_PRICES,
  TRIAL_DAYS,
} from "@/lib/website-plan";
import { fillIn, websitePlanStrings } from "@/lib/website-plan-strings";
import {
  WebsitePlanPicker,
  type PickerViewer,
} from "@/components/website-plan-picker";
import {
  ForMarket,
  MarketProvider,
  type Market,
} from "@/components/website-market";
import { visitorCountry } from "@/lib/visitor-country";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const EUROPE = new Set(
  "AD AL AT BA BE BG BY CH CY CZ DE DK EE ES FI FO FR GB GI GR HR HU IE IS IT LI LT LU LV MC MD ME MK MT NL NO PL PT RO RS SE SI SK SM UA VA XK".split(
    " ",
  ),
);

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = websitePlanStrings(locale);
  return {
    title: t.meta,
    description: t.desc,
    openGraph: { title: t.meta, description: t.desc },
  };
}

/** The self-serve website offer: every template free forever, a Pro plan by
 * the month or year, a founding price for the first salons, and a Pro trial
 * (longer with a gift code from an ad: ?ma=CODE fills it in). */
export default async function WebsitePlanPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ ma?: string; code?: string }>;
}) {
  const { locale } = await params;
  const { ma, code: codeParam } = await searchParams;
  const t = websitePlanStrings(locale);

  const rawCode = (ma ?? codeParam ?? "").slice(0, 40);
  const [templates, session, gift, country, seatsLeft] = await Promise.all([
    listLibraryWebsites(),
    auth(),
    rawCode ? checkGiftCode(rawCode) : Promise.resolve(null),
    visitorCountry(),
    foundingSeatsLeft(),
  ]);

  // The Vietnamese page (the default, no prefix) opened from Europe on a
  // phone that isn't set to Vietnamese: show it in the visitor's language.
  const acceptsVi = /^vi(-|;|,|$)/i.test(
    (await headers()).get("accept-language") ?? "",
  );
  if (
    locale === "vi" &&
    country &&
    country !== "VN" &&
    EUROPE.has(country) &&
    !acceptsVi
  ) {
    const query = new URLSearchParams(
      Object.entries({ ma, code: codeParam }).filter(
        (e): e is [string, string] => !!e[1],
      ),
    ).toString();
    redirect(
      `/${country === "FI" ? "fi" : "en"}/website${query ? `?${query}` : ""}`,
    );
  }

  // Which tab opens first: where the visitor is (VN or elsewhere, which here
  // means Europe), or the page language when the country is unknown.
  const market: Market =
    country === "VN" ? "vn" : country ? "eu" : locale === "vi" ? "vn" : "eu";

  // Prices follow the template tab: đồng on the Vietnam tab, euros on the
  // Europe one (both rendered; ForMarket shows the open tab's).
  const priced = (m: Market) => {
    const currency = m === "vn" ? "VND" : "EUR";
    const prices = PRO_PRICES[currency];
    const money = (n: number) => formatMoney(n, currency, locale);
    const savePct = Math.round((1 - prices.year / (prices.month * 12)) * 100);
    const vars = {
      month: money(prices.month),
      founding: money(prices.founding),
      days: TRIAL_DAYS,
      ai: FREE_AI_CUSTOMERS_PER_MONTH,
      slots: FOUNDING_SLOTS,
      left: seatsLeft,
    };
    return { prices, money, savePct, vars };
  };
  const MARKETS: Market[] = ["vn", "eu"];
  const perMarket = (
    render: (p: ReturnType<typeof priced>) => React.ReactNode,
  ) =>
    MARKETS.map((m) => (
      <ForMarket key={m} market={m}>
        {render(priced(m))}
      </ForMarket>
    ));
  const { vars } = priced(market);

  let viewer: PickerViewer = { kind: "guest" };
  if (session?.user) {
    const access = await getBusinessAccess();
    viewer = access?.isOwner
      ? { kind: "owner", salonName: access.business.name }
      : { kind: "customer" };
  }

  const featureIcons = [
    Sparkles,
    CalendarCheck,
    ShoppingBag,
    Gift,
    Sparkles,
    Smartphone,
    Check,
  ];

  return (
    <MarketProvider initial={market}>
      <div className="bg-[#fbf8f3]">
        {/* Hero */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary-800 via-primary-900 to-[#1f182d] text-white">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#e8d3a6]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-coral-400/20 blur-3xl" />
          <div className="container relative max-w-4xl py-16 text-center sm:py-24">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-[#e8d3a6]">
              {t.eyebrow}
            </p>
            <h1 className="mx-auto mt-4 max-w-3xl text-[2.1rem] font-extrabold leading-[1.12] tracking-tight sm:text-5xl">
              {t.title}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
              {t.sub}
            </p>
            <div className="mx-auto mt-8 inline-flex flex-col items-center gap-1 rounded-3xl border border-[#e8d3a6]/40 bg-white/10 px-6 py-4 backdrop-blur">
              <span className="flex items-center gap-2 text-lg font-extrabold text-[#f3e2b8]">
                <Gift className="h-5 w-5" />
                {t.freeBadge}
              </span>
              {perMarket((p) => (
                <span className="text-sm text-white/75">
                  {fillIn(t.thenPrice, p.vars)}
                </span>
              ))}
            </div>
            {gift?.ok && (
              <p className="mx-auto mt-4 max-w-md rounded-full bg-emerald-400/20 px-5 py-2 text-sm font-semibold text-emerald-100">
                ✓{" "}
                {fillIn(t.codeBanner, { code: gift.code, months: gift.months })}
              </p>
            )}
            <div className="mt-8">
              <a
                href="#mau"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d9b25c] via-[#c99a3f] to-[#b9852d] px-8 py-4 text-base font-bold text-white shadow-[0_14px_28px_-14px_rgba(185,133,45,0.95)]"
              >
                {t.ctaPick}
              </a>
            </div>
          </div>
        </section>

        {/* Templates */}
        <section id="mau" className="scroll-mt-20 py-14 sm:py-20">
          <div className="container max-w-6xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <h2 className="text-3xl font-extrabold tracking-tight text-ink-900 sm:text-4xl">
                {t.templates}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ink-500">
                {t.templatesSub}
              </p>
            </div>
            <WebsitePlanPicker
              templates={templates}
              locale={locale}
              viewer={viewer}
              initialMarket={market}
              initialCode={gift?.ok ? gift.code : rawCode.toUpperCase()}
            />
          </div>
        </section>

        {/* What's included */}
        <section className="bg-white py-14 sm:py-20">
          <div className="container max-w-4xl">
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-ink-900">
              {t.included}
            </h2>
            <ul className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
              {t.features.map((f, i) => {
                const Icon = featureIcons[i] ?? Check;
                return (
                  <li
                    key={f}
                    className="flex items-center gap-3 rounded-2xl border border-ink-100 bg-[#fbf8f3] px-4 py-3.5 text-sm font-semibold text-ink-900"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
                      <Icon className="h-4 w-4" />
                    </span>
                    {f}
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* Steps */}
        <section className="py-14 sm:py-20">
          <div className="container max-w-5xl">
            <h2 className="text-center text-3xl font-extrabold tracking-tight text-ink-900">
              {t.how}
            </h2>
            <ol className="mt-10 grid gap-5 sm:grid-cols-3">
              {t.steps.map(([title, text], i) => (
                <li
                  key={title}
                  className="rounded-3xl border border-ink-100 bg-white p-6 shadow-[0_20px_50px_-40px_rgba(31,24,45,0.5)]"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#d9b25c] to-[#b9852d] text-lg font-extrabold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-extrabold text-ink-900">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">
                    {fillIn(text, vars)}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Price: Free forever and Pro, plus the founding seats */}
        {perMarket((p) => (
          <section id="gia" className="scroll-mt-20 bg-white py-14 sm:py-20">
            <div className="container max-w-5xl">
              <h2 className="text-center text-3xl font-extrabold tracking-tight text-ink-900">
                {t.price}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-center text-sm text-ink-500">
                {fillIn(t.trialNote, p.vars)}
              </p>

              <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-5 md:grid-cols-2">
                {/* Free */}
                <div className="flex min-w-0 flex-col rounded-[28px] border border-ink-100 bg-[#fbf8f3] p-6 sm:p-8">
                  <p className="text-sm font-bold uppercase tracking-[0.2em] text-ink-500">
                    {t.planFree}
                  </p>
                  <p className="mt-3 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold tracking-tight text-ink-900">
                      {p.money(0)}
                    </span>
                  </p>
                  <p className="mt-1 text-sm font-semibold text-emerald-700">
                    {t.planFreeSub}
                  </p>
                  <ul className="mt-6 flex-1 space-y-3">
                    {t.planFreeFeatures.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-ink-700"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        {fillIn(f, p.vars)}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#mau"
                    className="mt-8 inline-flex items-center justify-center rounded-full border-2 border-primary-700 px-6 py-3.5 text-sm font-bold text-primary-700 transition hover:bg-primary-50"
                  >
                    {t.startFree}
                  </a>
                </div>

                {/* Pro */}
                <div className="relative flex min-w-0 flex-col overflow-hidden rounded-[28px] bg-gradient-to-br from-primary-800 via-primary-900 to-[#1f182d] p-6 text-white shadow-[0_30px_70px_-35px_rgba(31,24,45,0.9)] sm:p-8">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#e8d3a6]/20 blur-3xl" />
                  <div className="relative flex items-center justify-between gap-3">
                    <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.2em] text-[#e8d3a6]">
                      <Crown className="h-4 w-4" />
                      {t.planPro}
                    </p>
                    <span className="rounded-full bg-[#e8d3a6] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#3b2a12]">
                      {t.popular}
                    </span>
                  </div>
                  <p className="relative mt-3 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold tracking-tight">
                      {p.money(p.prices.month)}
                    </span>
                    <span className="text-sm text-white/70">{t.perMonth}</span>
                  </p>
                  <p className="relative mt-1 text-sm text-[#f3e2b8]">
                    {fillIn(t.orYear, {
                      price: p.money(p.prices.year),
                      pct: p.savePct,
                    })}
                  </p>
                  <ul className="relative mt-6 flex-1 space-y-3">
                    {t.planProFeatures.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-sm text-white/90"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e8d3a6]" />
                        {fillIn(f, p.vars)}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#mau"
                    className="relative mt-8 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#d9b25c] via-[#c99a3f] to-[#b9852d] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(185,133,45,0.95)]"
                  >
                    {fillIn(t.tryPro, p.vars)}
                  </a>
                </div>
              </div>

              {/* Founding seats */}
              <div className="mx-auto mt-6 max-w-4xl overflow-hidden rounded-[28px] border border-[#e8d3a6] bg-gradient-to-r from-[#fdf6e7] via-[#fdf9f0] to-white p-6 sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="flex items-center gap-2 text-base font-extrabold text-ink-900">
                      <Sparkles className="h-5 w-5 shrink-0 text-[#b08a3e]" />
                      {fillIn(t.foundingTitle, p.vars)}
                    </p>
                    <p className="mt-1 text-sm text-ink-600">
                      {fillIn(t.foundingText, {
                        price: p.money(p.prices.founding),
                      })}
                    </p>
                  </div>
                  <div className="shrink-0 text-left sm:text-right">
                    {seatsLeft > 0 ? (
                      <>
                        <p className="text-2xl font-extrabold text-[#8a6a2a]">
                          {fillIn(t.foundingLeft, p.vars)}
                        </p>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#efe2c4] sm:w-48">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#d9b25c] to-[#b9852d]"
                            style={{
                              width: `${Math.max(4, ((FOUNDING_SLOTS - seatsLeft) / FOUNDING_SLOTS) * 100)}%`,
                            }}
                          />
                        </div>
                      </>
                    ) : (
                      <p className="text-sm font-bold text-ink-500">
                        {t.foundingGone}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <a
                  href="#mau"
                  className="inline-flex items-center gap-2 rounded-full bg-primary-700 px-8 py-4 text-base font-bold text-white shadow-lg shadow-primary-900/20"
                >
                  {t.ctaPick}
                </a>
              </div>
            </div>
          </section>
        ))}

        {/* FAQ */}
        {perMarket((p) => (
          <section className="py-14 sm:py-20">
            <div className="container max-w-2xl">
              <h2 className="text-center text-3xl font-extrabold tracking-tight text-ink-900">
                {t.faq}
              </h2>
              <div className="mt-8 space-y-3">
                {t.faqs.map(([q, a]) => (
                  <details
                    key={q}
                    className="group rounded-2xl border border-ink-100 bg-white px-5 py-4 open:shadow-sm"
                  >
                    <summary className="cursor-pointer list-none font-bold text-ink-900 marker:hidden">
                      <span className="flex items-center justify-between gap-3">
                        {q}
                        <span className="text-xl text-ink-300 transition-transform group-open:rotate-45">
                          +
                        </span>
                      </span>
                    </summary>
                    <p className="mt-3 text-sm leading-relaxed text-ink-500">
                      {fillIn(a, p.vars)}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>
    </MarketProvider>
  );
}

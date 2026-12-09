"use client";

import { useMarket, type Market } from "@/components/website-market";
import { SECTORS, SECTOR_GROUPS, sectorOf, sectorStrings, type Sector, type SectorGroup } from "@/lib/website-sectors";
import { useEffect, useId, useRef, useState } from "react";
import { signIn } from "next-auth/react";
import { ArrowUpRight, Check, ChevronDown, ExternalLink, Eye, EyeOff, Gift, ListChecks, Loader2, Sparkles, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import NextLink from "next/link";
import { trackAdsConversion } from "@/lib/ads-conversions";
import { fillIn, websitePlanStrings } from "@/lib/website-plan-strings";
import { TRIAL_DAYS } from "@/lib/website-plan-constants";
import type { LibraryWebsite } from "@/lib/website-library";

export type { Market };

/** Vietnamese demos are priced in đồng; everything else is a European one. */
export const marketOf = (tpl: { currency: string }): Market => (tpl.currency === "VND" ? "vn" : "eu");

export type PickerViewer = { kind: "guest" } | { kind: "customer" } | { kind: "owner"; salonName: string };

type CodeState = { status: "idle" | "checking" } | { status: "ok"; months: number } | { status: "error"; error: "NOT_FOUND" | "USED_UP" | "EXPIRED" | "ALREADY_USED" };

const INPUT =
  "block w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-base text-ink-900 placeholder:text-ink-300 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100";

function track(event: string) {
  try {
    const body = JSON.stringify({ tool: "website_plan", event });
    if (typeof navigator.sendBeacon === "function") navigator.sendBeacon("/api/tools/events", new Blob([body], { type: "application/json" }));
  } catch {
    // Counting never blocks the page.
  }
}

/** The salon's country from the browser's time zone, else the page language. */
function guessCountry(locale: string) {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz === "Asia/Ho_Chi_Minh" || tz === "Asia/Saigon") return "VN";
    if (tz === "Europe/Helsinki") return "FI";
    if (tz === "Europe/Berlin") return "DE";
  } catch {}
  return locale === "vi" ? "VN" : locale === "de" ? "DE" : "FI";
}

/** The template cards of /website and the sheet that turns one into the
 * visitor's own website: sign-up (or the signed-in owner's salon), gift code,
 * then the template is copied and published. */
export function WebsitePlanPicker({
  templates,
  locale,
  viewer,
  initialCode,
  initialMarket,
}: {
  templates: LibraryWebsite[];
  locale: string;
  viewer: PickerViewer;
  initialCode: string;
  /** Picked from where the visitor is: Vietnam, or Europe. */
  initialMarket: Market;
}) {
  const t = websitePlanStrings(locale);
  const [open, setOpen] = useState<LibraryWebsite | null>(null);
  const [about, setAbout] = useState<LibraryWebsite | null>(null);
  // The page-wide market (prices follow the tab) when there is one.
  const shared = useMarket();
  const [ownMarket, setOwnMarket] = useState<Market>(initialMarket);
  const market = shared?.market ?? ownMarket;
  const setMarket = shared?.setMarket ?? setOwnMarket;
  const shown = templates.filter((tpl) => marketOf(tpl) === market);
  const st = sectorStrings(locale);
  const [sector, setSector] = useState<Sector | "all">("all");
  const [menu, setMenu] = useState<SectorGroup | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menu) return;
    const close = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenu(null);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [menu]);
  const count = (sec: Sector) => shown.filter((tpl) => sectorOf(tpl.slug) === sec).length;
  const sections =
    sector === "all"
      ? SECTORS.map((sec) => ({ sec, items: shown.filter((tpl) => sectorOf(tpl.slug) === sec) })).filter((x) => x.items.length > 0)
      : [{ sec: sector, items: shown.filter((tpl) => sectorOf(tpl.slug) === sector) }];
  const tabs: [Market, string, string][] = [
    ["vn", "🇻🇳", t.tabVn],
    ["eu", "🇪🇺", t.tabEu],
  ];

  return (
    <>
      <div className="mx-auto mb-8 flex w-fit rounded-full border border-ink-100 bg-white p-1.5 shadow-sm" role="tablist">
        {tabs.map(([key, flag, label]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={market === key}
            onClick={() => setMarket(key)}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-colors sm:px-7 ${
              market === key ? "bg-primary-700 text-white shadow" : "text-ink-500 hover:text-ink-900"
            }`}
          >
            <span aria-hidden>{flag}</span>
            {label}
            <span className={`text-xs ${market === key ? "text-white/70" : "text-ink-300"}`}>{templates.filter((tpl) => marketOf(tpl) === key).length}</span>
          </button>
        ))}
      </div>
      {/* Industries in drop-down groups; every planned one shows, those
          without a template yet say so. */}
      <div ref={menuRef} className="relative mx-auto mb-10 max-w-3xl">
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => {
              setSector("all");
              setMenu(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              sector === "all" ? "border-primary-700 bg-primary-700 text-white" : "border-ink-100 bg-white text-ink-900 hover:border-primary-300"
            }`}
          >
            {st.all}
            <span className={`text-xs ${sector === "all" ? "text-white/70" : "text-ink-300"}`}>{shown.length}</span>
          </button>
          {SECTOR_GROUPS.map((g) => {
            const inGroup = (g.sectors as readonly Sector[]).includes(sector as Sector);
            const isOpen = menu === g.key;
            return (
              <button
                key={g.key}
                type="button"
                aria-expanded={isOpen}
                onClick={() => setMenu(isOpen ? null : g.key)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  inGroup ? "border-primary-700 bg-primary-700 text-white" : isOpen ? "border-primary-300 bg-primary-50 text-primary-800" : "border-ink-100 bg-white text-ink-900 hover:border-primary-300"
                }`}
              >
                {inGroup ? `${st.names[sector as Sector][0]} ${st.names[sector as Sector][1]}` : st.groups[g.key]}
                <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
            );
          })}
        </div>
        {menu && (
          <div className="absolute inset-x-0 top-full z-30 mt-2 rounded-3xl border border-ink-100 bg-white p-3 shadow-[0_24px_60px_-20px_rgba(31,24,45,0.35)]">
            <p className="border-b border-ink-100 px-3 pb-2.5 pt-1 text-sm font-bold text-ink-900">{st.groups[menu]}</p>
            <div className="mt-2 grid gap-1 sm:grid-cols-2">
              {SECTOR_GROUPS.find((g) => g.key === menu)!.sectors.map((sec) => {
                const n = count(sec);
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => {
                      setSector(sec);
                      setMenu(null);
                    }}
                    className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm transition-colors ${sector === sec ? "bg-primary-50 text-primary-800" : "text-ink-800 hover:bg-ink-50"}`}
                  >
                    <span aria-hidden className="text-lg">
                      {st.names[sec][0]}
                    </span>
                    <span className="min-w-0 flex-1 font-semibold">{st.names[sec][1]}</span>
                    <span className={`shrink-0 text-xs ${n > 0 ? "text-ink-400" : "italic text-ink-300"}`}>{n > 0 ? n : st.soon}</span>
                  </button>
                );
              })}
              {menu === "services" && (
                <NextLink href={`/estate?locale=${locale === "vi" || locale === "fi" ? locale : "en"}`} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm text-ink-800 hover:bg-ink-50">
                  <span aria-hidden className="text-lg">
                    🏢
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{st.estate[0]}</span>
                    <span className="block text-xs text-ink-400">{st.estate[1]}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-400" />
                </NextLink>
              )}
            </div>
          </div>
        )}
      </div>
      {sections.map(({ sec, items }) => (
        <section key={sec} className="mb-14 last:mb-0">
          {sector === "all" && (
            <h3 className="mb-6 flex items-center gap-3 text-xl font-extrabold text-ink-900 sm:text-2xl">
              <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-lg">
                {st.names[sec][0]}
              </span>
              {st.names[sec][1]}
              <span className="h-px flex-1 bg-ink-100" />
            </h3>
          )}
          {items.length === 0 && (
            <p className="mx-auto max-w-xl rounded-3xl border border-dashed border-ink-200 bg-white px-6 py-10 text-center text-sm leading-relaxed text-ink-500">
              <span className="mb-3 block text-3xl" aria-hidden>
                {st.names[sec][0]}
              </span>
              {st.empty}
            </p>
          )}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((tpl) => (
          <article key={tpl.slug} className="group flex flex-col overflow-hidden rounded-[28px] border border-ink-100 bg-white shadow-[0_24px_60px_-40px_rgba(31,24,45,0.55)]">
            {/* The real home page in a browser frame; on hover it slowly scrolls down. */}
            <a href={`/site/${tpl.slug}?locale=${tpl.locale}`} target="_blank" rel="noopener" onClick={() => track(`view:${tpl.slug}`)} className="block bg-mist-100 p-3 pb-0">
              <div className="overflow-hidden rounded-t-2xl border border-b-0 border-ink-100 bg-white shadow-sm">
                <div className="flex items-center gap-1.5 border-b border-ink-100 bg-ink-50 px-3 py-2">
                  <span className="h-2 w-2 rounded-full bg-[#ff6159]" />
                  <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
                  <span className="h-2 w-2 rounded-full bg-[#28c941]" />
                  <span className="ml-2 truncate text-[10px] font-medium text-ink-400">varaaai.com/site/{tpl.slug}</span>
                </div>
                <div className="relative aspect-[4/5] overflow-hidden">
                  {(tpl.preview ?? tpl.heroImage) && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={tpl.preview ?? tpl.heroImage ?? ""}
                      alt={tpl.name}
                      loading="lazy"
                      className={`absolute inset-0 h-full w-full object-cover ${tpl.preview ? "object-top transition-[object-position] duration-[5000ms] ease-in-out group-hover:object-bottom" : ""}`}
                    />
                  )}
                </div>
              </div>
            </a>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-extrabold leading-tight text-ink-900">{tpl.name}</h3>
              {tpl.kinds.length > 0 && <p className="mt-1 text-sm font-semibold text-[#b08a3e]">{tpl.kinds.join(" · ")}</p>}
              <p className="mt-1.5 text-xs text-ink-400">
                {tpl.services} {t.services} · {tpl.products} {t.products} · {tpl.offers} {t.offers}
              </p>
              <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
                <a
                  href={`/site/${tpl.slug}?locale=${tpl.locale}`}
                  target="_blank"
                  rel="noopener"
                  onClick={() => track(`view:${tpl.slug}`)}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink-200 px-3 py-2.5 text-sm font-bold text-ink-900 hover:border-primary-300"
                >
                  <ExternalLink className="h-4 w-4" />
                  {t.view}
                </a>
                <button
                  type="button"
                  onClick={() => {
                    track(`about:${tpl.slug}`);
                    setAbout(tpl);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink-200 px-3 py-2.5 text-sm font-bold text-ink-900 hover:border-primary-300"
                >
                  <ListChecks className="h-4 w-4" />
                  {t.describe}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    track(`open:${tpl.slug}`);
                    setOpen(tpl);
                  }}
                  className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary-700 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-primary-900/20 hover:bg-primary-800"
                >
                  <Sparkles className="h-4 w-4" />
                  {t.use}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
        </section>
      ))}
      {about && (
        <AboutSheet
          template={about}
          locale={locale}
          onClose={() => setAbout(null)}
          onUse={() => {
            track(`open:${about.slug}`);
            setAbout(null);
            setOpen(about);
          }}
        />
      )}
      {open && <StartSheet template={open} locale={locale} viewer={viewer} initialCode={initialCode} onClose={() => setOpen(null)} />}
    </>
  );
}

/** Everything a VaraaAi website does, so the visitor sees what they get
 * before picking a template. */
function AboutSheet({ template, locale, onClose, onUse }: { template: LibraryWebsite; locale: string; onClose: () => void; onUse: () => void }) {
  const t = websitePlanStrings(locale);
  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink-900/50 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl animate-slide-up sm:rounded-[28px]"
      >
        <div className="flex items-start justify-between gap-3 border-b border-ink-100 px-5 pb-4 pt-5 sm:px-7">
          <div>
            <h2 className="text-xl font-extrabold leading-tight text-ink-900">{template.name}</h2>
            {template.kinds.length > 0 && <p className="mt-1 text-sm font-semibold text-[#b08a3e]">{template.kinds.join(" · ")}</p>}
          </div>
          <button type="button" onClick={onClose} aria-label={t.close} className="-mr-1 -mt-1 rounded-full p-2 text-ink-400 hover:bg-ink-50">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-5 sm:px-7">
          <h3 className="text-lg font-extrabold text-ink-900">{t.featuresTitle}</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-500">{t.featuresSub}</p>
          <p className="mt-3 inline-flex rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">
            {template.services} {t.services} · {template.products} {t.products} · {template.offers} {t.offers}
          </p>
          <div className="mt-5 space-y-5">
            {t.featureGroups.map(([title, items]) => (
              <section key={title}>
                <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#b08a3e]">{title}</h4>
                <ul className="mt-2 space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-ink-700">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 border-t border-ink-100 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 sm:px-7">
          <a
            href={`/site/${template.slug}?locale=${template.locale}`}
            target="_blank"
            rel="noopener"
            onClick={() => track(`view:${template.slug}`)}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink-200 px-3 py-3 text-sm font-bold text-ink-900"
          >
            <ExternalLink className="h-4 w-4" />
            {t.view}
          </a>
          <button type="button" onClick={onUse} className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary-700 px-3 py-3 text-sm font-bold text-white shadow-lg shadow-primary-900/20">
            <Sparkles className="h-4 w-4" />
            {t.use}
          </button>
        </div>
      </div>
    </div>
  );
}

function StartSheet({
  template,
  locale,
  viewer,
  initialCode,
  onClose,
}: {
  template: LibraryWebsite;
  locale: string;
  viewer: PickerViewer;
  initialCode: string;
  onClose: () => void;
}) {
  const t = websitePlanStrings(locale);
  const ids = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [code, setCode] = useState(initialCode);
  const [codeState, setCodeState] = useState<CodeState>({ status: "idle" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ text: string; signIn?: boolean } | null>(null);
  const [done, setDone] = useState<{ slug: string; approved: boolean; until: string } | null>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  // Check the code a moment after typing stops.
  useEffect(() => {
    const value = code.trim();
    if (!value) {
      setCodeState({ status: "idle" });
      return;
    }
    setCodeState({ status: "checking" });
    const timer = setTimeout(async () => {
      const res = await fetch(`/api/website/code?code=${encodeURIComponent(value)}`).catch(() => null);
      const data = (await res?.json().catch(() => null)) as { ok: boolean; months?: number; error?: string } | null;
      if (data?.ok && data.months) setCodeState({ status: "ok", months: data.months });
      else setCodeState({ status: "error", error: (data?.error as "NOT_FOUND") ?? "NOT_FOUND" });
    }, 450);
    return () => clearTimeout(timer);
  }, [code]);

  const codeError = (key: "NOT_FOUND" | "USED_UP" | "EXPIRED" | "ALREADY_USED") => fillIn(t.codeErr[key], { days: TRIAL_DAYS });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (codeState.status === "error" || codeState.status === "checking") return;
    setError(null);

    if (viewer.kind === "guest") {
      if (password.length < 8) {
        setError({ text: t.short });
        return;
      }
      setLoading(true);
      track("submit");
      const res = await fetch("/api/business/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quick: true, name, email, password, country: guessCountry(locale), locale: ["vi", "en", "fi", "de"].includes(locale) ? locale : "en" }),
      }).catch(() => null);
      if (!res?.ok) {
        setLoading(false);
        const data = await res?.json().catch(() => ({}));
        if (data?.error === "EMAIL_IN_USE") setError({ text: t.emailInUse, signIn: true });
        else setError({ text: res?.status === 429 ? t.tooMany : t.error });
        track("fail");
        return;
      }
      trackAdsConversion("businessSignup");
      await signIn("credentials", { email, password, redirect: false });
    } else {
      setLoading(true);
      track("submit");
    }

    const res = await fetch("/api/website/start", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ template: template.slug, code: code.trim() }),
    }).catch(() => null);
    const data = (await res?.json().catch(() => null)) as { ok?: boolean; slug?: string; approved?: boolean; until?: string; error?: string } | null;
    setLoading(false);
    if (!res?.ok || !data?.ok || !data.slug || !data.until) {
      const err = data?.error;
      if (err === "NOT_FOUND" || err === "USED_UP" || err === "EXPIRED" || err === "ALREADY_USED") setCodeState({ status: "error", error: err });
      else setError({ text: t.error });
      track("fail");
      return;
    }
    track(`success:${template.slug}`);
    // Live at once: straight to the new website (its owner bar has "Edit
    // website" and, until the email is verified, the reminder).
    if (data.approved) {
      window.location.href = `/site/${data.slug}?locale=${locale}`;
      return;
    }
    setDone({ slug: data.slug, approved: !!data.approved, until: data.until });
  }

  const until = done ? new Date(done.until).toLocaleDateString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB") : "";

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-ink-900/50 backdrop-blur-sm sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[92vh] w-full max-w-md overflow-y-auto rounded-t-[28px] bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-2xl animate-slide-up sm:rounded-[28px] sm:p-7"
      >
        <div className="mb-4 flex items-start justify-between gap-3">
          <h2 className="text-xl font-extrabold leading-tight text-ink-900">{done ? t.doneTitle : fillIn(t.sheetTitle, { name: template.name })}</h2>
          <button type="button" onClick={onClose} aria-label={t.close} className="-mr-1 -mt-1 rounded-full p-2 text-ink-400 hover:bg-ink-50">
            <X className="h-5 w-5" />
          </button>
        </div>

        {done ? (
          <div className="space-y-4">
            <p className="flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
              <Check className="h-4 w-4 shrink-0" />
              {fillIn(t.doneFree, { date: until })}
            </p>
            <p className="text-sm leading-relaxed text-ink-700">{done.approved ? t.doneLive : fillIn(t.doneVerify, { email: email || "…" })}</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              {done.approved && (
                <a href={`/site/${done.slug}?locale=${locale}`} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink-200 px-5 py-3 text-sm font-bold text-ink-900">
                  <ExternalLink className="h-4 w-4" />
                  {t.openSite}
                </a>
              )}
              <Link href={done.approved ? "/business/dashboard/website" : "/business/apply"} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary-700 px-5 py-3 text-sm font-bold text-white">
                {t.edit}
              </Link>
            </div>
          </div>
        ) : viewer.kind === "customer" ? (
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-ink-700">{t.customer}</p>
            <Link href="/business/apply" className="inline-flex w-full items-center justify-center rounded-full bg-primary-700 px-5 py-3 text-sm font-bold text-white">
              {t.customerCta}
            </Link>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-3">
            {viewer.kind === "owner" ? (
              <div className="rounded-2xl bg-mist-50 px-4 py-3 text-sm text-ink-700">
                <p className="font-semibold text-ink-900">{fillIn(t.forSalon, { name: viewer.salonName })}</p>
                <p className="mt-1 text-xs text-ink-400">{t.replaceNote}</p>
              </div>
            ) : (
              <>
                <div>
                  <label htmlFor={`${ids}-name`} className="mb-1 block text-sm font-semibold text-ink-700">{t.salon}</label>
                  <input id={`${ids}-name`} required minLength={2} maxLength={120} autoComplete="organization" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.salonPh} className={INPUT} />
                </div>
                <div>
                  <label htmlFor={`${ids}-email`} className="mb-1 block text-sm font-semibold text-ink-700">{t.email}</label>
                  <input id={`${ids}-email`} type="email" required autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.emailPh} className={INPUT} />
                </div>
                <div>
                  <label htmlFor={`${ids}-pw`} className="mb-1 block text-sm font-semibold text-ink-700">{t.password}</label>
                  <div className="relative">
                    <input id={`${ids}-pw`} type={show ? "text" : "password"} required minLength={8} maxLength={72} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder={t.passwordPh} className={`${INPUT} pr-12`} />
                    <button type="button" onClick={() => setShow((s) => !s)} aria-label="👁" className="absolute inset-y-0 right-1 my-1 rounded-lg px-3 text-ink-400 hover:bg-ink-50">
                      {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </>
            )}

            <div>
              <label htmlFor={`${ids}-code`} className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-ink-700">
                <Gift className="h-4 w-4 text-[#b08a3e]" />
                {t.code}
              </label>
              <input
                id={`${ids}-code`}
                value={code}
                onChange={(e) => setCode(e.target.value.toUpperCase())}
                placeholder={t.codePh}
                autoCapitalize="characters"
                className={`${INPUT} font-mono tracking-wider`}
              />
              <p className="mt-1.5 min-h-[1.25rem] text-xs">
                {codeState.status === "checking" && <Loader2 className="h-3.5 w-3.5 animate-spin text-ink-400" />}
                {codeState.status === "ok" && <span className="font-semibold text-emerald-700">✓ {fillIn(t.codeOk, { months: codeState.months })}</span>}
                {codeState.status === "error" && <span className="text-berry-500">{codeError(codeState.error)}</span>}
                {codeState.status === "idle" && <span className="text-ink-400">{fillIn(t.noCode, { days: TRIAL_DAYS })}</span>}
              </p>
            </div>

            {error && (
              <p className="rounded-xl bg-berry-50 px-3 py-2 text-sm text-berry-500" role="alert">
                {error.text}{" "}
                {error.signIn && (
                  <Link href={`/auth/sign-in?callbackUrl=${encodeURIComponent(`/website${code ? `?ma=${code}` : ""}`)}`} className="font-semibold underline">
                    {t.signIn}
                  </Link>
                )}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || codeState.status === "checking" || codeState.status === "error"}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d9b25c] via-[#c99a3f] to-[#b9852d] px-6 py-4 text-base font-bold text-white shadow-[0_14px_28px_-14px_rgba(185,133,45,0.95)] disabled:opacity-60"
            >
              {loading && <Loader2 className="h-5 w-5 animate-spin" />}
              {loading ? t.sending : t.submit}
            </button>
            <p className="text-center text-[11px] leading-snug text-ink-400">{t.terms}</p>
          </form>
        )}
      </div>
    </div>
  );
}

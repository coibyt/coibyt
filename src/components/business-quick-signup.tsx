"use client";

import { useEffect, useId, useRef, useState } from "react";
import { signIn } from "next-auth/react";
import { ArrowRight, Eye, EyeOff, Loader2, Lock, MessageCircle, X } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { COUNTRIES } from "@/lib/countries";
import { trackAdsConversion } from "@/lib/ads-conversions";
import { quickSignupStrings, type QuickSignupStrings } from "@/lib/business-landing/quick-signup-strings";
import { SUPPORT_WHATSAPP, SUPPORT_ZALO, whatsappHref, zaloHref } from "@/lib/support-contact";
import { OPEN_SUPPORT_EVENT } from "@/components/support-launcher";
import { visitorId } from "@/components/listings/track-link";

// The 3-field sign-up of the salon-owner page (owner, 2026-12-07): salon name,
// email and password create the account and the salon at once; the address and
// services are asked for later in the dashboard. Ad visitors used to meet a
// 10-field form on another page, and none of 209 finished it.
//
// Each step is counted (/api/tools/events, tool "business_signup"), with the
// ad's utm_content (or utm_campaign) after a colon, so the funnel can be read
// per ad: view, focus, open (the phone sheet), submit, success, fail, exists,
// and the help buttons zalo, wa, chat.

const SOURCE_KEY = "varaaai_signup_source";
const HERO_ID = "quick-signup";

function adSource() {
  try {
    const q = new URLSearchParams(window.location.search);
    const fromUrl = q.get("utm_content") || q.get("utm_campaign") || q.get("utm_source");
    if (fromUrl) {
      const clean = fromUrl.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").slice(0, 60);
      sessionStorage.setItem(SOURCE_KEY, clean);
      return clean;
    }
    return sessionStorage.getItem(SOURCE_KEY) ?? "";
  } catch {
    return "";
  }
}

function track(event: string) {
  try {
    const source = adSource();
    const body = JSON.stringify({ tool: "business_signup", event: source ? `${event}:${source}` : event, visitorId: visitorId() });
    if (typeof navigator.sendBeacon === "function") {
      navigator.sendBeacon("/api/tools/events", new Blob([body], { type: "application/json" }));
      return;
    }
    void fetch("/api/tools/events", { method: "POST", headers: { "Content-Type": "application/json" }, body, keepalive: true }).catch(() => {});
  } catch {
    // Counting must never break the sign-up.
  }
}

/** The salon's country from the browser's time zone (a Vietnamese salon in
 * Helsinki is Finnish), else from the page language. */
function guessCountry(locale: string) {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const hit = COUNTRIES.find((c) => c.timezone === tz);
    if (hit) return hit.code;
  } catch {}
  return locale === "vi" ? "VN" : locale === "de" ? "DE" : "FI";
}

const INPUT =
  "block w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-base text-ink-900 placeholder:text-ink-300 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100";

function QuickSignupForm({ locale, t, autoFocus = false }: { locale: string; t: QuickSignupStrings; autoFocus?: boolean }) {
  const router = useRouter();
  const ids = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<{ text: string; signIn?: boolean } | null>(null);
  const focused = useRef(false);

  function onFocus() {
    if (focused.current) return;
    focused.current = true;
    track("focus");
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password.length < 8) {
      setError({ text: t.short });
      return;
    }
    setLoading(true);
    setError(null);
    track("submit");
    const res = await fetch("/api/business/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quick: true, name, email, password, country: guessCountry(locale), locale: ["vi", "en", "fi", "de"].includes(locale) ? locale : "en" }),
    }).catch(() => null);
    if (!res?.ok) {
      setLoading(false);
      const data = await res?.json().catch(() => ({}));
      if (data?.error === "EMAIL_IN_USE") {
        track("exists");
        setError({ text: t.emailInUse, signIn: true });
      } else {
        track("fail");
        setError({ text: res?.status === 429 ? t.tooMany : t.error });
      }
      return;
    }
    track("success");
    trackAdsConversion("businessSignup");
    await signIn("credentials", { email, password, redirect: false });
    router.push("/business/apply");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 text-left">
      <div>
        <label htmlFor={`${ids}-name`} className="mb-1 block text-sm font-semibold text-ink-700">
          {t.salon}
        </label>
        <input id={`${ids}-name`} required minLength={2} maxLength={120} autoComplete="organization" autoFocus={autoFocus} value={name} onChange={(e) => setName(e.target.value)} onFocus={onFocus} placeholder={t.salonPh} className={INPUT} />
      </div>
      <div>
        <label htmlFor={`${ids}-email`} className="mb-1 block text-sm font-semibold text-ink-700">
          {t.email}
        </label>
        <input id={`${ids}-email`} type="email" required autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} onFocus={onFocus} placeholder={t.emailPh} className={INPUT} />
      </div>
      <div>
        <label htmlFor={`${ids}-password`} className="mb-1 block text-sm font-semibold text-ink-700">
          {t.password}
        </label>
        <div className="relative">
          <input id={`${ids}-password`} type={show ? "text" : "password"} required minLength={8} maxLength={72} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} onFocus={onFocus} placeholder={t.passwordPh} className={`${INPUT} pr-20`} />
          <button type="button" onClick={() => setShow((s) => !s)} className="absolute inset-y-0 right-1 my-1 inline-flex items-center gap-1 rounded-lg px-3 text-xs font-semibold text-ink-500 hover:bg-ink-50" aria-label={show ? t.hide : t.show}>
            {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {show ? t.hide : t.show}
          </button>
        </div>
      </div>

      {error && (
        <p className="rounded-xl bg-berry-50 px-3 py-2 text-sm text-berry-500" role="alert">
          {error.text}{" "}
          {error.signIn && (
            <Link href="/auth/sign-in?callbackUrl=/business/apply" className="font-semibold underline">
              {t.signIn}
            </Link>
          )}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-coral-400 to-coral-500 px-6 py-4 text-base font-bold text-white shadow-[0_12px_32px_-8px_rgba(236,106,71,0.8)] transition-transform hover:scale-[1.01] disabled:opacity-70"
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
        {loading ? t.sending : t.submit}
        {!loading && <ArrowRight className="h-5 w-5" />}
      </button>
      <p className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#8a6a2c]">
        <Lock className="h-3.5 w-3.5" />
        {t.free}
      </p>
      <p className="text-center text-[11px] leading-snug text-ink-400">
        <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
          {t.terms}
        </Link>
        <br />
        {t.haveAccount}{" "}
        <Link href="/auth/sign-in?callbackUrl=/business/apply" className="font-semibold text-primary-600">
          {t.signIn}
        </Link>
      </p>
    </form>
  );
}

const ZaloIcon = () => (
  <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-md bg-white text-[9px] font-black leading-none text-[#0068ff]">
    Zalo
  </span>
);

const WhatsAppIcon = () => (
  <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 fill-current">
    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.5-1.8-1.6-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.5.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm0-21.6A11.8 11.8 0 0 0 1.9 18l-1.7 6 6.2-1.6A11.8 11.8 0 1 0 12 .2z" />
  </svg>
);

/** "Not good with computers? Message us": Zalo and WhatsApp for Vietnamese
 * visitors, WhatsApp for the rest; the site's chat while no number is set. */
function HelpLine({ locale, t, dark }: { locale: string; t: QuickSignupStrings; dark: boolean }) {
  const zalo = locale === "vi" && SUPPORT_ZALO ? zaloHref(SUPPORT_ZALO) : null;
  const wa = SUPPORT_WHATSAPP ? whatsappHref(SUPPORT_WHATSAPP) : null;
  const pill = "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.03]";
  return (
    <div className={`flex flex-col items-center gap-3 rounded-2xl px-4 py-3.5 text-center sm:flex-row sm:justify-between sm:text-left ${dark ? "bg-white/[0.06] ring-1 ring-white/15" : "bg-[#faf6ee] ring-1 ring-[#e8d3a6]"}`}>
      <p className={`text-sm leading-snug ${dark ? "text-white/80" : "text-ink-700"}`}>
        <span className={`font-bold ${dark ? "text-[#e8d3a6]" : "text-ink-900"}`}>{t.helpTitle}</span> {t.helpBody}
      </p>
      <div className="flex shrink-0 gap-2">
        {zalo && (
          <a href={zalo} target="_blank" rel="noopener noreferrer" onClick={() => track("zalo")} className={`${pill} bg-[#0068ff]`}>
            <ZaloIcon />
            Zalo
          </a>
        )}
        {wa && (
          <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("wa")} className={`${pill} bg-[#25d366]`}>
            <WhatsAppIcon />
            WhatsApp
          </a>
        )}
        {!zalo && !wa && (
          <button
            type="button"
            onClick={() => {
              track("chat");
              window.dispatchEvent(new Event(OPEN_SUPPORT_EVENT));
            }}
            className={`${pill} bg-primary-600`}
          >
            <MessageCircle className="h-4 w-4" />
            {t.chat}
          </button>
        )}
      </div>
    </div>
  );
}

/** The sign-up card at the top of the page, with the help line under it. */
export function BusinessQuickSignup({ locale }: { locale: string }) {
  const t = quickSignupStrings(locale);
  useEffect(() => {
    track("view");
  }, []);
  return (
    <div id={HERO_ID} className="mx-auto w-full max-w-md scroll-mt-24 lg:mx-0">
      <div className="rounded-3xl bg-white p-5 text-ink-900 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)] ring-1 ring-[#e8d3a6]/60 sm:p-6">
        <h2 className="font-serif text-xl font-bold leading-snug sm:text-2xl">{t.title}</h2>
        <p className="mt-1 text-sm text-ink-500">{t.sub}</p>
        <div className="mt-4">
          <QuickSignupForm locale={locale} t={t} />
        </div>
      </div>
      <div className="mt-3">
        <HelpLine locale={locale} t={t} dark />
      </div>
    </div>
  );
}

/** Phones: once the top card has scrolled away, a bar at the bottom of the
 * screen opens the same form in a sheet. */
export function BusinessSignupDock({ locale }: { locale: string }) {
  const t = quickSignupStrings(locale);
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = document.getElementById(HERO_ID);
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setShown(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Lift the floating chat button above the bar while the bar is up.
  useEffect(() => {
    const root = document.documentElement;
    if (shown) root.dataset.signupDock = "1";
    else delete root.dataset.signupDock;
    return () => {
      delete root.dataset.signupDock;
    };
  }, [shown]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-[#e8d3a6]/60 bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-12px_30px_-18px_rgba(31,24,45,0.45)] backdrop-blur transition-transform duration-300 lg:hidden ${shown && !open ? "translate-y-0" : "translate-y-full"}`}
      >
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            track("open");
          }}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-coral-400 to-coral-500 px-6 py-3.5 text-base font-bold text-white shadow-[0_10px_26px_-8px_rgba(236,106,71,0.8)]"
        >
          {t.dock}
          <span className="text-sm font-semibold text-white/80">· {t.dockNote}</span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label={t.title}>
          <button type="button" aria-label={t.close} onClick={() => setOpen(false)} className="absolute inset-0 bg-[#1a1326]/60 backdrop-blur-sm" />
          <div className="absolute inset-x-0 bottom-0 max-h-[92vh] animate-slide-up overflow-y-auto rounded-t-[2rem] bg-white px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3">
            <div className="mx-auto h-1.5 w-12 rounded-full bg-ink-100" />
            <div className="mt-3 flex items-start justify-between gap-3">
              <div>
                <h2 className="font-serif text-xl font-bold leading-snug text-ink-900">{t.title}</h2>
                <p className="mt-1 text-sm text-ink-500">{t.sub}</p>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="-mr-1 rounded-full p-2 text-ink-400 hover:bg-ink-50">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4">
              <QuickSignupForm locale={locale} t={t} autoFocus />
            </div>
            <div className="mt-4">
              <HelpLine locale={locale} t={t} dark={false} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { signIn } from "next-auth/react";
import { ArrowRight, CheckCircle2, Eye, EyeOff, Loader2, Lock, MessageCircle, Sparkles, X } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { COUNTRIES } from "@/lib/countries";
import { currentZoneName } from "@/lib/same-timezone";
import { trackAdsConversion, trackSetupLead } from "@/lib/ads-conversions";
import { firstTouch } from "@/lib/owner-start/first-touch";
import { quickSignupStrings, type QuickSignupStrings } from "@/lib/business-landing/quick-signup-strings";
import { PREVIEW_KINDS, previewStrings, type PreviewKind } from "@/lib/business-landing/preview-strings";
import { BUSINESS_SIGNUP_EVENT, BUSINESS_SIGNUP_HASH } from "@/lib/business-landing/signup-link";
import { setupStrings, type SetupStrings } from "@/lib/business-landing/setup-strings";
import { whatsappText } from "@/lib/support-contact";
import { WhatsAppIcon, ZaloIcon, ownerContact } from "@/components/owner-contact";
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
//
// Since 2026-12-12 the box opens on "Set it up for me" (salon name + phone,
// /api/setup-request): setup_focus, setup_submit, setup_success, setup_fail;
// "self" is a switch to the sign-up form.
//
// Since 2026-12-13 "See your salon's page" lets the owner try first, without a
// phone number or email: demo_open, demo_page, demo_time, demo_done, demo_form.
// /business?demo=Lily%20Nails&type=nail opens it with the name filled in (for a
// message to one salon).

const SalonPreview = dynamic(() => import("@/components/salon-preview").then((m) => m.SalonPreview), { ssr: false });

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
    const tz = currentZoneName(Intl.DateTimeFormat().resolvedOptions().timeZone);
    const hit = COUNTRIES.find((c) => c.timezone === tz);
    if (hit) return hit.code;
  } catch {}
  return locale === "vi" ? "VN" : locale === "de" ? "DE" : "FI";
}

/** A salon name from a link: letters, digits and the few signs names use. */
function cleanSalonName(raw: string | null) {
  return (raw ?? "").replace(/[^\p{L}\p{M}\p{N} &'’.+-]/gu, " ").replace(/\s+/g, " ").trim().slice(0, 40);
}

const INPUT =
  "block w-full rounded-xl border border-ink-200 bg-white px-4 py-3 text-base text-ink-900 placeholder:text-ink-300 focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100";

function QuickSignupForm({ locale, t, autoFocus = false, initialName = "" }: { locale: string; t: QuickSignupStrings; autoFocus?: boolean; initialName?: string }) {
  const router = useRouter();
  const ids = useId();
  const [name, setName] = useState(initialName);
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
      body: JSON.stringify({ quick: true, name, email, password, country: guessCountry(locale), locale: ["vi", "en", "fi", "de"].includes(locale) ? locale : "en", touch: firstTouch() }),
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
    router.push("/business/start?new=1");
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

function SetupForm({ locale, s, autoFocus = false, initialName = "" }: { locale: string; s: SetupStrings; autoFocus?: boolean; initialName?: string }) {
  const ids = useId();
  const [salonName, setSalonName] = useState(initialName);
  const [phone, setPhone] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const focused = useRef(false);

  function onFocus() {
    if (focused.current) return;
    focused.current = true;
    track("setup_focus");
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (phone.replace(/\D/g, "").length < 7) {
      setError(s.errPhone);
      return;
    }
    setState("sending");
    setError("");
    track("setup_submit");
    const res = await fetch("/api/setup-request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ salonName, phone, locale, source: adSource() }),
    }).catch(() => null);
    if (!res?.ok) {
      const data = await res?.json().catch(() => null);
      track("setup_fail");
      setState("idle");
      setError(data?.error === "PHONE" ? s.errPhone : res?.status === 429 ? s.tooMany : s.error);
      return;
    }
    track("setup_success");
    trackSetupLead();
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="py-4 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-[#b08a3e]" />
        <p className="mt-3 font-serif text-xl font-bold text-ink-900">{s.doneTitle}</p>
        <p className="mt-2 text-sm leading-relaxed text-ink-700">{s.doneBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3 text-left">
      <div>
        <label htmlFor={`${ids}-salon`} className="mb-1 block text-sm font-semibold text-ink-700">
          {s.salon}
        </label>
        <input id={`${ids}-salon`} required minLength={2} maxLength={120} autoComplete="organization" autoFocus={autoFocus} value={salonName} onChange={(e) => setSalonName(e.target.value)} onFocus={onFocus} placeholder={s.salonPh} className={INPUT} />
      </div>
      <div>
        <label htmlFor={`${ids}-phone`} className="mb-1 block text-sm font-semibold text-ink-700">
          {s.phone}
        </label>
        <input id={`${ids}-phone`} type="tel" required autoComplete="tel" inputMode="tel" maxLength={30} value={phone} onChange={(e) => setPhone(e.target.value)} onFocus={onFocus} placeholder={s.phonePh} className={INPUT} />
      </div>
      {error && (
        <p className="rounded-xl bg-berry-50 px-3 py-2 text-sm text-berry-500" role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={state === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-coral-400 to-coral-500 px-6 py-4 text-base font-bold text-white shadow-[0_12px_32px_-8px_rgba(236,106,71,0.8)] transition-transform hover:scale-[1.01] disabled:opacity-70"
      >
        {state === "sending" ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
        {state === "sending" ? s.sending : s.submit}
        {state !== "sending" && <ArrowRight className="h-5 w-5" />}
      </button>
      <p className="text-center text-xs leading-snug text-ink-500">
        {s.note}{" "}
        <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
          {s.privacy}
        </Link>
      </p>
    </form>
  );
}

/** The box's two ways in: we set it up (first), or the owner signs up alone. */
function SignupBox({ locale, t, s, autoFocus, self }: { locale: string; t: QuickSignupStrings; s: SetupStrings; autoFocus?: boolean; self?: { n: number; name: string } }) {
  const [mode, setMode] = useState<"setup" | "self">("setup");
  // "Sign up" in the menu, or "I'd rather sign up myself" in the preview.
  const n = self?.n ?? 0;
  useEffect(() => {
    if (n) setMode("self");
  }, [n]);
  const tab = (m: "setup" | "self", label: string) => (
    <button
      type="button"
      aria-pressed={mode === m}
      onClick={() => {
        if (mode === m) return;
        setMode(m);
        if (m === "self") track("self");
      }}
      className={`rounded-full px-2 py-2.5 text-sm font-bold leading-tight transition-colors ${mode === m ? "bg-white text-ink-900 shadow-sm" : "text-ink-500 hover:text-ink-900"}`}
    >
      {label}
    </button>
  );
  return (
    <div>
      <div className="grid grid-cols-2 gap-1 rounded-full bg-ink-50 p-1">
        {tab("setup", s.tabSetup)}
        {tab("self", s.tabSelf)}
      </div>
      <h2 className="mt-4 font-serif text-xl font-bold leading-snug text-ink-900 sm:text-2xl">{mode === "setup" ? s.formTitle : t.title}</h2>
      <p className="mt-1 text-sm text-ink-500">{mode === "setup" ? s.formSub : t.sub}</p>
      <div className="mt-4">
        {mode === "setup" ? <SetupForm locale={locale} s={s} autoFocus={autoFocus} /> : <QuickSignupForm key={n} locale={locale} t={t} autoFocus={n > 0} initialName={self?.name} />}
      </div>
    </div>
  );
}

/** "Not good with computers? Message us": Zalo and WhatsApp for Vietnamese
 * visitors, WhatsApp for the rest, and the site's chat. */
function HelpLine({ locale, t, dark }: { locale: string; t: QuickSignupStrings; dark: boolean }) {
  const { zalo, wa } = ownerContact(locale);
  const pill = "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.03]";
  return (
    <div className={`flex flex-col items-center gap-3 rounded-2xl px-4 py-3.5 text-center sm:flex-row sm:justify-between sm:text-left ${dark ? "bg-white/[0.06] ring-1 ring-white/15" : "bg-[#faf6ee] ring-1 ring-[#e8d3a6]"}`}>
      <p className={`text-sm leading-snug ${dark ? "text-white/80" : "text-ink-700"}`}>
        <span className={`font-bold ${dark ? "text-[#e8d3a6]" : "text-ink-900"}`}>{t.helpTitle}</span> {t.helpBody}
      </p>
      <div className="flex shrink-0 flex-wrap justify-center gap-2">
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
      </div>
    </div>
  );
}

/** The sign-up card at the top of the page, with the help line under it. */
export function BusinessQuickSignup({ locale }: { locale: string }) {
  const t = quickSignupStrings(locale);
  const s = setupStrings(locale);
  const p = previewStrings(locale);
  const [preview, setPreview] = useState<{ name: string; kind: PreviewKind } | null>(null);
  const [self, setSelf] = useState({ n: 0, name: "" });

  const showSelf = useCallback((name: string) => {
    setPreview(null);
    track("self");
    setSelf((r) => ({ n: r.n + 1, name }));
    document.getElementById(HERO_ID)?.scrollIntoView({ block: "start" });
  }, []);
  const closePreview = useCallback(() => setPreview(null), []);

  useEffect(() => {
    track("view");
    if (window.location.hash === BUSINESS_SIGNUP_HASH) showSelf("");
    const q = new URLSearchParams(window.location.search);
    const name = cleanSalonName(q.get("demo"));
    if (name.length >= 2) {
      track("demo_open");
      setPreview({ name, kind: PREVIEW_KINDS.find((k) => k === q.get("type")) ?? "nail" });
    }
    const onSignup = () => showSelf("");
    window.addEventListener(BUSINESS_SIGNUP_EVENT, onSignup);
    return () => window.removeEventListener(BUSINESS_SIGNUP_EVENT, onSignup);
  }, [showSelf]);
  return (
    <div id={HERO_ID} className="mx-auto w-full max-w-md scroll-mt-24 lg:mx-0">
      <div className="rounded-3xl bg-white p-5 text-ink-900 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.7)] ring-1 ring-[#e8d3a6]/60 sm:p-6">
        <button
          type="button"
          onClick={() => {
            track("demo_open");
            setPreview({ name: "", kind: "nail" });
          }}
          className="mb-4 flex w-full items-center gap-3 rounded-2xl bg-gradient-to-r from-[#faf3e4] to-[#f3e4c4] px-4 py-3 text-left ring-1 ring-[#d9bd84] transition-transform hover:scale-[1.01]"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1a1326] text-[#e8d3a6]">
            <Sparkles className="h-5 w-5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block font-bold leading-tight text-ink-900">{p.open}</span>
            <span className="mt-0.5 block text-sm leading-tight text-[#75592a]">{p.openNote}</span>
          </span>
          <ArrowRight className="h-5 w-5 shrink-0 text-[#75592a]" />
        </button>
        <SignupBox locale={locale} t={t} s={s} self={self} />
      </div>
      <div className="mt-3">
        <HelpLine locale={locale} t={t} dark />
      </div>
      {preview &&
        createPortal(
          <SalonPreview
            locale={locale}
            dong={guessCountry(locale) === "VN"}
            initialName={preview.name}
            initialKind={preview.kind}
            onClose={closePreview}
            onStep={track}
            onSelf={showSelf}
            form={(name) => {
              const { zalo, wa } = ownerContact(locale, whatsappText(locale, name));
              const link = "flex flex-1 items-center justify-center gap-2 rounded-full border-2 px-4 py-3.5 font-bold";
              return (
                <>
                  <SetupForm locale={locale} s={s} initialName={name} />
                  <div className="mt-5 flex gap-2.5">
                    {zalo && (
                      <a href={zalo} target="_blank" rel="noopener noreferrer" onClick={() => track("zalo")} className={`${link} border-[#0068ff] text-[#0058d8] hover:bg-[#eef5ff]`}>
                        Zalo
                      </a>
                    )}
                    {wa && (
                      <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => track("wa")} className={`${link} border-[#1fa855] text-[#12703a] hover:bg-[#effaf3]`}>
                        <WhatsAppIcon />
                        {zalo ? "WhatsApp" : t.waButton}
                      </a>
                    )}
                  </div>
                </>
              );
            }}
          />,
          document.body,
        )}
    </div>
  );
}

/** Phones: once the top card has scrolled away, a bar at the bottom of the
 * screen opens the same form in a sheet. */
export function BusinessSignupDock({ locale }: { locale: string }) {
  const t = quickSignupStrings(locale);
  const s = setupStrings(locale);
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = document.getElementById(HERO_ID);
    if (!el) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(([e]) => {
      setShown(!e.isIntersecting && e.boundingClientRect.top < 0);
      // On phones the floating chat button sat on the form's own button; the
      // card has a chat button of its own.
      if (e.isIntersecting) root.dataset.signupHero = "1";
      else delete root.dataset.signupHero;
    }, { threshold: 0 });
    io.observe(el);
    return () => {
      io.disconnect();
      delete root.dataset.signupHero;
    };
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
          {s.dock}
          <span className="text-sm font-semibold text-white/80">· {s.dockNote}</span>
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden" role="dialog" aria-modal="true" aria-label={s.formTitle}>
          <button type="button" aria-label={t.close} onClick={() => setOpen(false)} className="absolute inset-0 bg-[#1a1326]/60 backdrop-blur-sm" />
          <div className="absolute inset-x-0 bottom-0 max-h-[92vh] animate-slide-up overflow-y-auto rounded-t-[2rem] bg-white px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3">
            <div className="mx-auto h-1.5 w-12 rounded-full bg-ink-100" />
            <div className="mb-1 flex justify-end">
              <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="-mr-1 rounded-full p-2 text-ink-400 hover:bg-ink-50">
                <X className="h-5 w-5" />
              </button>
            </div>
            <SignupBox locale={locale} t={t} s={s} autoFocus />
            <div className="mt-4">
              <HelpLine locale={locale} t={t} dark={false} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

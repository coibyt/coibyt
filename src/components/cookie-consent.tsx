"use client";

import { useEffect, useState } from "react";
import { Cookie } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { CONSENT_OPEN_EVENT, consentNeedsAsking, saveConsent } from "@/lib/consent";

function strings(locale: string) {
  if (locale === "vi")
    return {
      title: "Cookie và quyền riêng tư",
      body: "Chúng tôi dùng cookie cần thiết để trang hoạt động. Nếu bạn đồng ý, chúng tôi dùng thêm cookie của Google và Meta để đo lượt truy cập và hiển thị quảng cáo phù hợp.",
      accept: "Đồng ý tất cả",
      decline: "Chỉ cần thiết",
      policy: "Chính sách quyền riêng tư",
      settings: "Cài đặt cookie",
    };
  if (locale === "fi")
    return {
      title: "Evästeet ja yksityisyys",
      body: "Käytämme välttämättömiä evästeitä, jotta sivusto toimii. Luvallasi käytämme myös Googlen ja Metan evästeitä kävijämittaukseen ja kohdennettuun mainontaan.",
      accept: "Hyväksy kaikki",
      decline: "Vain välttämättömät",
      policy: "Tietosuojakäytäntö",
      settings: "Evästeasetukset",
    };
  if (locale === "de")
    return {
      title: "Cookies und Datenschutz",
      body: "Wir verwenden notwendige Cookies, damit die Website funktioniert. Mit Ihrer Einwilligung verwenden wir auch Cookies von Google und Meta, um Besuche zu messen und passende Werbung zu zeigen.",
      accept: "Alle akzeptieren",
      decline: "Nur notwendige",
      policy: "Datenschutzerklärung",
      settings: "Cookie-Einstellungen",
    };
  if (locale === "pl")
    return {
      title: "Pliki cookie i prywatność",
      body: "Używamy niezbędnych plików cookie, aby strona działała. Za Twoją zgodą używamy też plików cookie Google i Meta, aby mierzyć odwiedziny i pokazywać dopasowane reklamy.",
      accept: "Akceptuj wszystkie",
      decline: "Tylko niezbędne",
      policy: "Polityka prywatności",
      settings: "Ustawienia plików cookie",
    };
  if (locale === "cs")
    return {
      title: "Cookies a soukromí",
      body: "Používáme nezbytné cookies, aby stránky fungovaly. S vaším souhlasem používáme také cookies společností Google a Meta, abychom měřili návštěvnost a zobrazovali vhodnou reklamu.",
      accept: "Přijmout vše",
      decline: "Jen nezbytné",
      policy: "Zásady ochrany osobních údajů",
      settings: "Nastavení cookies",
    };
  if (locale === "fr")
    return {
      title: "Cookies et vie privée",
      body: "Nous utilisons les cookies nécessaires au fonctionnement du site. Avec votre accord, nous utilisons aussi des cookies de Google et de Meta pour mesurer les visites et afficher des publicités adaptées.",
      accept: "Tout accepter",
      decline: "Nécessaires seulement",
      policy: "Politique de confidentialité",
      settings: "Paramètres des cookies",
    };
  return {
    title: "Cookies & privacy",
    body: "We use necessary cookies to make the site work. With your permission we also use Google and Meta cookies to measure visits and show relevant ads.",
    accept: "Accept all",
    decline: "Necessary only",
    policy: "Privacy Policy",
    settings: "Cookie settings",
  };
}

const salonLine = (locale: string, salon: string) =>
  locale === "vi"
    ? `${salon} cũng dùng cookie của Meta và Google để hiện quảng cáo của tiệm cho bạn.`
    : locale === "fi"
      ? `Myös ${salon} käyttää Metan ja Googlen evästeitä näyttääkseen sinulle salongin mainoksia.`
      : `${salon} also uses Meta and Google cookies to show you the salon's ads.`;

/** The consent card. Shows to visitors in Europe until they choose, and again
 * whenever someone presses "Cookie settings" in the footer. */
export function CookieConsent({ locale }: { locale: string }) {
  const [open, setOpen] = useState(false);
  // A salon's page with that salon's own ad tags (src/components/salon-ads.tsx): name it too.
  const [salon, setSalon] = useState<string | null>(null);
  const s = strings(locale);

  useEffect(() => {
    const reopen = () => {
      setSalon(document.querySelector<HTMLElement>("[data-salon-ads]")?.dataset.salonAds ?? null);
      setOpen(true);
    };
    if (consentNeedsAsking()) reopen();
    window.addEventListener(CONSENT_OPEN_EVENT, reopen);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, reopen);
  }, []);

  if (!open) return null;

  function choose(choice: "all" | "necessary") {
    saveConsent(choice);
    setOpen(false);
  }

  return (
    <div
      role="dialog"
      aria-label={s.title}
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-md animate-slide-up sm:inset-x-auto sm:bottom-6 sm:left-6 sm:mx-0"
    >
      <div className="overflow-hidden rounded-3xl border border-ink-100 bg-white shadow-popover">
        <div className="h-1 bg-gradient-to-r from-[#b08a3e] via-[#e8d3a6] to-[#b08a3e]" />
        <div className="p-5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#e8d3a6]/40 text-[#b08a3e]">
              <Cookie className="h-5 w-5" />
            </span>
            <p className="text-base font-bold text-ink-900">{s.title}</p>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-ink-700">
            {s.body} {salon && `${salonLine(locale, salon)} `}
            <Link href="/privacy" className="font-semibold text-primary-700 underline underline-offset-2">
              {s.policy}
            </Link>
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button type="button" onClick={() => choose("necessary")} className="btn-outline !px-3 !py-2.5 text-sm">
              {s.decline}
            </button>
            <button type="button" onClick={() => choose("all")} className="btn-accent !px-3 !py-2.5 text-sm">
              {s.accept}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Footer link that reopens the consent card, so a choice can be changed at any time. */
export function CookieSettingsLink({ locale }: { locale: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(CONSENT_OPEN_EVENT))}
      className="underline underline-offset-2 hover:text-ink-700"
    >
      {strings(locale).settings}
    </button>
  );
}

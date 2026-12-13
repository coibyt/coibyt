"use client";

import { usePathname } from "@/i18n/navigation";
import { visitorId } from "@/components/listings/track-link";
import { SUPPORT_WHATSAPP, SUPPORT_ZALO, whatsappHref, whatsappText, zaloHref } from "@/lib/support-contact";

// VaraaAi's WhatsApp and Zalo for salon owners (owner, 2026-12-13): only on the
// pages about signing a salon up, making a website and the wiki, never where
// customers book. Zalo only for visitors reading Vietnamese.

export const ZaloIcon = () => (
  <span aria-hidden className="flex h-5 w-5 items-center justify-center rounded-md bg-white text-[9px] font-black leading-none text-[#0068ff]">
    Zalo
  </span>
);

export const WhatsAppIcon = ({ className = "h-5 w-5" }: { className?: string }) => (
  <svg aria-hidden viewBox="0 0 24 24" className={`${className} fill-current`}>
    <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.4-1.5-.9-.8-1.5-1.8-1.6-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.5.7.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm0-21.6A11.8 11.8 0 0 0 1.9 18l-1.7 6 6.2-1.6A11.8 11.8 0 1 0 12 .2z" />
  </svg>
);

/** Where each button leads; null hides it. */
export function ownerContact(locale: string, text?: string) {
  return {
    zalo: locale === "vi" && SUPPORT_ZALO ? zaloHref(SUPPORT_ZALO) : null,
    wa: SUPPORT_WHATSAPP ? whatsappHref(SUPPORT_WHATSAPP, text ?? whatsappText(locale)) : null,
  };
}

/** Counted next to the sign-up box's own clicks, with the page's name. */
function count(kind: "zalo" | "wa", page: string) {
  try {
    const body = JSON.stringify({ tool: "business_signup", event: `${kind}:page-${page}`, visitorId: visitorId() });
    navigator.sendBeacon("/api/tools/events", new Blob([body], { type: "application/json" }));
  } catch {
    // Counting must never get in the way of the message.
  }
}

// The salon-owner page (/business) has its own buttons in the sign-up box, and
// the long form (/business/apply) has OwnerContactRow, so nothing floats over it.
const PAGES = ["/website", "/website-service", "/wiki", "/ajanvarausjarjestelma-vertailu"];
const EXACT = ["/loyalty-lite", "/salon-check", "/help/getting-started"];
/** These also have the floating chat button: ours sit above it. */
const WITH_CHAT = ["/salon-check", "/help/getting-started"];

/** The same buttons in the page itself, above a form. */
export function OwnerContactRow({ locale, page, className = "" }: { locale: string; page: string; className?: string }) {
  const { zalo, wa } = ownerContact(locale);
  if (!zalo && !wa) return null;
  const pill = "inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-white";
  return (
    <div className={`flex flex-wrap items-center gap-2 rounded-2xl bg-[#faf6ee] px-4 py-3 ring-1 ring-[#e8d3a6] ${className}`}>
      <p className="w-full text-sm font-semibold text-ink-900 sm:mr-auto sm:w-auto">{locale === "vi" ? "Cần giúp? Nhắn cho chúng tôi" : locale === "fi" ? "Tarvitsetko apua? Lähetä viesti" : locale === "de" ? "Brauchen Sie Hilfe? Schreiben Sie uns" : "Need help? Message us"}</p>
      {zalo && (
        <a href={zalo} target="_blank" rel="noopener noreferrer" onClick={() => count("zalo", page)} className={`${pill} bg-[#0068ff]`}>
          <ZaloIcon />
          Zalo
        </a>
      )}
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => count("wa", page)} className={`${pill} bg-[#1fa855]`}>
          <WhatsAppIcon />
          WhatsApp
        </a>
      )}
    </div>
  );
}

/** The floating buttons, at the bottom right. */
export function OwnerContactFloat({ locale }: { locale: string }) {
  const path = usePathname();
  if (!EXACT.includes(path) && !PAGES.some((p) => path === p || path.startsWith(`${p}/`))) return null;
  const { zalo, wa } = ownerContact(locale);
  const page = path.split("/")[1];
  // A website template's page has a bar of buttons along the bottom on phones,
  // and the "install the app" bar is there on most pages until it is closed.
  const place = WITH_CHAT.includes(path) ? "bottom-20 sm:bottom-24" : path.startsWith("/website/mau/") ? "bottom-24 sm:bottom-6" : "bottom-4 sm:bottom-6";
  const button = "flex h-12 w-12 items-center justify-center gap-2 rounded-full text-sm font-bold text-white shadow-[0_10px_28px_-8px_rgba(31,24,45,0.55)] ring-2 ring-white transition-transform hover:scale-[1.04] sm:w-auto sm:pl-4 sm:pr-5";
  return (
    <div className={`fixed right-4 z-40 flex flex-col items-end gap-2.5 transition-[bottom] duration-300 print:hidden sm:right-6 ${place} [[data-install-bar]_&]:bottom-24`}>
      {zalo && (
        <a href={zalo} target="_blank" rel="noopener noreferrer" onClick={() => count("zalo", page)} aria-label="Zalo" className={`${button} bg-[#0068ff]`}>
          <span aria-hidden className="text-[15px] font-black tracking-tight">
            Zalo
          </span>
        </a>
      )}
      {wa && (
        <a href={wa} target="_blank" rel="noopener noreferrer" onClick={() => count("wa", page)} aria-label="WhatsApp" className={`${button} bg-[#1fa855]`}>
          <WhatsAppIcon className="h-6 w-6" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      )}
    </div>
  );
}

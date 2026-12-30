import { OWN_LANGUAGE, chatLink, countryOf, langOf, serviceName, type Lang, type Listing, type Market } from "./index";
import { smsNumber } from "./visit";

export interface MessageProps {
  id: string;
  salon: string;
  /** The language the salon reads: the one of its country. */
  salonLang: Lang;
  services: { id: string; label: string; local: string }[];
  whatsapp: string | null;
  zalo: string | null;
  facebook: string | null;
  sms: string | null;
}

/** null when the salon takes bookings online, or has no way to get a written message. */
export function messageProps(m: Market, l: Listing, lang: Lang): MessageProps | null {
  if (l.bookingUrl && !/^https?:\/\/([a-z-]+\.)?(zalo\.me|m\.me|facebook\.com|wa\.me)\//i.test(l.bookingUrl)) return null;
  const country = countryOf(m);
  const salonLang: Lang = country === "VN" ? "vi" : country === "FI" ? langOf("fi") : (OWN_LANGUAGE[country] ?? "en");
  const chat = chatLink(m, l);
  const sms = smsNumber(m, l, chat);
  if (!chat && !sms && !l.facebook) return null;
  return {
    id: l.id,
    salon: l.name,
    salonLang,
    services: l.services.map((s) => ({ id: s, label: serviceName(m, s, lang), local: serviceName(m, s, salonLang) })),
    whatsapp: chat?.app === "whatsapp" ? chat.href : null,
    zalo: chat?.app === "zalo" ? chat.href : null,
    facebook: l.facebook ?? null,
    sms,
  };
}

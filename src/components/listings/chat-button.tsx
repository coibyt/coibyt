import { Globe } from "lucide-react";
import { TrackLink } from "@/components/listings/track-link";

// Zalo / WhatsApp / Facebook button for a directory salon: opens the app on the
// salon's own number, or its Facebook page, so a customer can message the owner for free.
const LABEL = {
  zalo: { vi: "Nhắn Zalo", en: "Message on Zalo", fi: "Viesti Zalossa", de: "Über Zalo schreiben", pl: "Napisz na Zalo", cs: "Napsat na Zalo", th: "ส่งข้อความทาง Zalo" , ja: "Zaloでメッセージ"},
  whatsapp: { vi: "Nhắn WhatsApp", en: "WhatsApp", fi: "WhatsApp-viesti", de: "WhatsApp", pl: "WhatsApp", cs: "WhatsApp", th: "WhatsApp" , ja: "WhatsApp"},
  facebook: { vi: "Facebook của tiệm", en: "Salon's Facebook", fi: "Salongin Facebook", de: "Facebook des Salons", pl: "Facebook salonu", cs: "Facebook salonu", th: "Facebook ของร้าน" , ja: "サロンのFacebook"},
  tiktok: { vi: "TikTok của tiệm", en: "Salon's TikTok", fi: "Salongin TikTok", de: "TikTok des Salons", pl: "TikTok salonu", cs: "TikTok salonu", th: "TikTok ของร้าน" , ja: "サロンのTikTok"},
  instagram: { vi: "Instagram của tiệm", en: "Salon's Instagram", fi: "Salongin Instagram", de: "Instagram des Salons", pl: "Instagram salonu", cs: "Instagram salonu", th: "Instagram ของร้าน" , ja: "サロンのInstagram"},
} as const;
const EVENT = { zalo: "zalo", whatsapp: "wa", facebook: "fb", tiktok: "tt", instagram: "ig" } as const;
const COLOR = {
  zalo: "bg-[#0068ff] hover:bg-[#0057d6]",
  whatsapp: "bg-[#25d366] hover:bg-[#1fb857]",
  facebook: "bg-[#1877f2] hover:bg-[#0f63d1]",
  tiktok: "bg-[#111111] hover:bg-[#333333]",
  instagram: "bg-[#c13584] hover:bg-[#a52a6f]",
} as const;

const BUBBLE = "M12 2C6.5 2 2 6 2 11c0 2.6 1.2 4.9 3.2 6.6L4.5 22l4.3-2.2c1 .3 2.1.4 3.2.4 5.5 0 10-4 10-9s-4.5-9.2-10-9.2Z";
const ICON = {
  facebook: "M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12Z",
  tiktok: "M12.5 0h3.9c.1 1.5.6 3.1 1.8 4.2 1.1 1.1 2.7 1.6 4.2 1.8v4c-1.4 0-2.9-.3-4.2-.9-.6-.3-1.1-.6-1.6-1v8.8c-.1 1.4-.5 2.8-1.4 3.9-1.3 1.9-3.6 3.2-5.9 3.2-1.4.1-2.9-.3-4.1-1-2-1.2-3.4-3.4-3.6-5.7v-1.5c.2-1.9 1.1-3.7 2.6-5 1.7-1.4 4-2.1 6.1-1.7v4.5c-1-.3-2.1-.2-3 .4-.6.4-1.1 1-1.4 1.7-.2.5-.1 1.1-.1 1.6.2 1.6 1.8 3 3.5 2.9 1.1 0 2.2-.7 2.8-1.6.2-.3.4-.7.4-1.1.1-1.8.1-3.6.1-5.4V0Z",
  instagram: "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.3-3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z",
} as const;

const WEBSITE = { vi: "Website của tiệm", en: "Salon's website", fi: "Salongin verkkosivut", de: "Website des Salons", pl: "Strona salonu", cs: "Web salonu", th: "เว็บไซต์ของร้าน" , ja: "サロンの公式サイト"} as const;

/** Plain grey icon for the area pages, where only the booking button should stand out.
 * The salon's pages open in their tab on its VaraaAi page; a chat opens its app. */
export function QuietIcon({ id, app, profile, chatHref, lang }: { id: string; app: keyof typeof LABEL | "website"; profile: string; chatHref?: string; lang: "vi" | "en" | "fi" | "de" | "pl" | "cs" | "th" | "ja" }) {
  const label = app === "website" ? WEBSITE[lang] : LABEL[app][lang];
  return (
    <TrackLink
      href={chatHref ?? `${profile}#xem-${app}`}
      event={chatHref && (app === "zalo" || app === "whatsapp") ? `${EVENT[app]}:${id}` : `profile:${id}`}
      external={!!chatHref}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#8a8794] transition-colors hover:bg-mist-100 hover:text-ink-700"
    >
      <span className="sr-only">{label}</span>
      {app === "website" ? (
        <Globe aria-hidden className="h-5 w-5" />
      ) : (
        <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 fill-current">
          <path fillRule="evenodd" d={app in ICON ? ICON[app as keyof typeof ICON] : BUBBLE} />
        </svg>
      )}
    </TrackLink>
  );
}

export function ChatButton({ id, app, href, lang }: { id: string; app: keyof typeof LABEL; href: string; lang: "vi" | "en" | "fi" | "de" | "pl" | "cs" | "th" | "ja" }) {
  return (
    <TrackLink
      href={href}
      event={`${EVENT[app]}:${id}`}
      external
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-white shadow-sm ${COLOR[app]}`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path fillRule="evenodd" d={app in ICON ? ICON[app as keyof typeof ICON] : BUBBLE} />
      </svg>
      {LABEL[app][lang]}
    </TrackLink>
  );
}

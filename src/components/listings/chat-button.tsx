import { TrackLink } from "@/components/listings/track-link";

// Zalo / WhatsApp / Messenger button for a directory salon: opens the app on the
// salon's own number or Facebook page, so a customer can message the owner for free.
const LABEL = {
  zalo: { vi: "Nhắn Zalo", en: "Message on Zalo", fi: "Viesti Zalossa" },
  whatsapp: { vi: "Nhắn WhatsApp", en: "WhatsApp", fi: "WhatsApp-viesti" },
  messenger: { vi: "Nhắn Facebook", en: "Message on Facebook", fi: "Viesti Facebookissa" },
} as const;
const EVENT = { zalo: "zalo", whatsapp: "wa", messenger: "fb" } as const;
const COLOR = {
  zalo: "bg-[#0068ff] hover:bg-[#0057d6]",
  whatsapp: "bg-[#25d366] hover:bg-[#1fb857]",
  messenger: "bg-[#7a3cf0] hover:bg-[#672bd6]",
} as const;

export function ChatButton({ id, app, href, lang }: { id: string; app: keyof typeof LABEL; href: string; lang: "vi" | "en" | "fi" }) {
  return (
    <TrackLink
      href={href}
      event={`${EVENT[app]}:${id}`}
      external
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold text-white shadow-sm ${COLOR[app]}`}
    >
      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 fill-current">
        <path d="M12 2C6.5 2 2 6 2 11c0 2.6 1.2 4.9 3.2 6.6L4.5 22l4.3-2.2c1 .3 2.1.4 3.2.4 5.5 0 10-4 10-9s-4.5-9.2-10-9.2Z" />
      </svg>
      {LABEL[app][lang]}
    </TrackLink>
  );
}

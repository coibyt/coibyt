import { TrackLink } from "@/components/listings/track-link";

// Zalo / WhatsApp / Facebook button for a directory salon: opens the app on the
// salon's own number, or its Facebook page, so a customer can message the owner for free.
const LABEL = {
  zalo: { vi: "Nhắn Zalo", en: "Message on Zalo", fi: "Viesti Zalossa" },
  whatsapp: { vi: "Nhắn WhatsApp", en: "WhatsApp", fi: "WhatsApp-viesti" },
  facebook: { vi: "Facebook của tiệm", en: "Salon's Facebook", fi: "Salongin Facebook" },
} as const;
const EVENT = { zalo: "zalo", whatsapp: "wa", facebook: "fb" } as const;
const COLOR = {
  zalo: "bg-[#0068ff] hover:bg-[#0057d6]",
  whatsapp: "bg-[#25d366] hover:bg-[#1fb857]",
  facebook: "bg-[#1877f2] hover:bg-[#0f63d1]",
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
        <path d={app === "facebook" ? "M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12Z" : "M12 2C6.5 2 2 6 2 11c0 2.6 1.2 4.9 3.2 6.6L4.5 22l4.3-2.2c1 .3 2.1.4 3.2.4 5.5 0 10-4 10-9s-4.5-9.2-10-9.2Z"} />
      </svg>
      {LABEL[app][lang]}
    </TrackLink>
  );
}

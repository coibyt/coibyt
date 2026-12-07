import { Facebook, Instagram, Phone, Youtube } from "lucide-react";

type SvgProps = { className?: string };

export function WhatsAppIcon({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 7c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41" />
    </svg>
  );
}

export function TikTokIcon({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

export function whatsAppHref(number: string | null | undefined) {
  const digits = (number ?? "").replace(/[^0-9]/g, "");
  return digits ? `https://wa.me/${digits}` : null;
}

type Contact = {
  phone: string | null;
  whatsapp: string | null;
  instagramUrl: string | null;
  tiktokUrl: string | null;
  facebookUrl: string | null;
  youtubeUrl?: string | null;
};

/** Round buttons for calling, WhatsApp and the salon's social pages, as on
 * the salon's own sites. `onDark` for use over a hero photo. */
export function SiteSocialRow({ contact, onDark = false, className = "" }: { contact: Contact; onDark?: boolean; className?: string }) {
  const wa = whatsAppHref(contact.whatsapp);
  const items = [
    contact.phone && { href: `tel:${contact.phone}`, label: "Phone", Icon: Phone, primary: true },
    wa && { href: wa, label: "WhatsApp", Icon: WhatsAppIcon, primary: false },
    contact.instagramUrl && { href: contact.instagramUrl, label: "Instagram", Icon: Instagram, primary: false },
    contact.tiktokUrl && { href: contact.tiktokUrl, label: "TikTok", Icon: TikTokIcon, primary: false },
    contact.facebookUrl && { href: contact.facebookUrl, label: "Facebook", Icon: Facebook, primary: false },
    contact.youtubeUrl && { href: contact.youtubeUrl, label: "YouTube", Icon: Youtube, primary: false },
  ].filter((x): x is { href: string; label: string; Icon: typeof Phone; primary: boolean } => !!x);
  if (items.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2.5 sm:gap-3 ${className}`}>
      {items.map(({ href, label, Icon, primary }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          target={href.startsWith("tel:") ? undefined : "_blank"}
          rel={href.startsWith("tel:") ? undefined : "noopener"}
          className={`flex h-11 w-11 items-center justify-center rounded-full transition-transform sm:h-12 sm:w-12 hover:-translate-y-0.5 ${
            primary
              ? "bg-lp-accent text-lp-accent-ink shadow-lg"
              : onDark
                ? "border border-white/40 bg-white/10 text-white backdrop-blur hover:bg-white/20"
                : "border border-lp-gold/50 bg-lp-card text-lp-ink hover:border-lp-gold"
          }`}
        >
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}

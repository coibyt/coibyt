import { SITE_URL, esc, headingFont } from "@/lib/email/ui";

/** The top of the member-card page as an email panel: the salon, the card
 * holder and the ticket ring with its numbered slots. The ring is a hosted
 * picture (src/app/api/email-ring) because mail apps don't show SVG; the
 * count is in its alt text for readers who block pictures. */

/** Behind the ring, in the picture and the panel alike. */
export const RING_BG = "#fcf6fb";

/** "tickets" under the percentage. Khmer and Thai are left out: the picture's
 * font has no letters for them. */
export const RING_LABEL: Record<string, string> = { vi: "VÉ", en: "TICKETS", fi: "LIPPUA", pl: "BILETÓW", de: "TICKETS" };

const HELLO: Record<string, (name: string) => string> = {
  vi: (n) => `Xin chào, ${n}`,
  en: (n) => `Hello, ${n}`,
  fi: (n) => `Hei, ${n}`,
  pl: (n) => `Witaj, ${n}`,
  de: (n) => `Hallo, ${n}`,
  km: (n) => `សួស្តី ${n}`,
  th: (n) => `สวัสดี ${n}`,
};

const MEMBER_CARD: Record<string, string> = {
  vi: "Thẻ thành viên VIP",
  en: "VIP member card",
  fi: "VIP-jäsenkortti",
  pl: "Karta członkowska VIP",
  de: "VIP-Mitgliedskarte",
  km: "កាតសមាជិក VIP",
  th: "บัตรสมาชิก VIP",
};

export function ringPanel(p: {
  locale: string;
  salon: string;
  name: string;
  points: number;
  pointsRequired: number;
  /** The line under the ring, plain text. */
  caption: string;
  /** Opens the card when the ring is tapped. */
  href: string;
}) {
  const l = p.locale in HELLO ? p.locale : "en";
  const font = headingFont(p.locale);
  const total = Math.min(100, Math.max(1, p.pointsRequired));
  const points = Math.min(total, Math.max(0, p.points));
  const src = `${SITE_URL}/api/email-ring/${points}-${total}-${l}.png`;
  return `
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 8px;border-collapse:separate"><tr>
    <td align="center" bgcolor="${RING_BG}" style="background:${RING_BG};border:1px solid #ead9f0;border-radius:26px;padding:28px 10px 26px">
      <div style="font-family:${font};font-size:27px;line-height:1.25;font-style:italic;font-weight:600;color:#6d2a6f">${esc(p.salon)}</div>
      <div style="margin-top:6px;font-size:10.5px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#7c6a85">${esc(MEMBER_CARD[l])}</div>
      <div style="font-family:${font};font-size:19px;line-height:1.4;color:#3d2742;margin-top:18px">${esc(HELLO[l](p.name))} 🌸</div>
      <a href="${esc(p.href)}" style="display:block;text-decoration:none;margin-top:14px"><img src="${esc(src)}" width="280" height="280" alt="${points} / ${total}" style="display:block;margin:0 auto;border:0;width:280px;max-width:100%;height:auto;font-family:${font};font-size:30px;font-weight:700;color:#6d2a6f" /></a>
      <div style="font-family:${font};font-size:16.5px;line-height:1.6;font-style:italic;color:#6b5873;margin-top:14px;padding:0 10px">${esc(p.caption)}</div>
    </td></tr></table>`;
}

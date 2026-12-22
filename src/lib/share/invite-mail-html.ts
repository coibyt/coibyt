import { SITE_URL, esc } from "@/lib/email/ui";
import { JOIN_TEXT } from "@/lib/share/join-text";

export type InviteParts = {
  locale: string;
  /** Already escaped. */
  salon: string;
  friend: number;
  sharer: number;
  repeatPercent: number;
  repeatMonths: number;
  salons: number;
  href: string;
  stopHref: string;
};

const pct = (n: number, locale: string) => `${locale === "en" ? n : String(n).replace(".", ",")}${locale === "fi" ? "&nbsp;" : ""}%`;
const table = (inner: string, style = "") => `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-collapse:separate;${style}">${inner}</table>`;
const pick = (locale: string) => JOIN_TEXT[locale as keyof typeof JOIN_TEXT] ?? JOIN_TEXT.en;
const stopLine = (p: InviteParts) =>
  `<p style="margin:10px 0 0;text-align:center;font-size:12px;line-height:1.6;color:#756d84"><a href="${esc(p.stopHref)}" style="color:#756d84;text-decoration:underline">${pick(p.locale).stop}</a></p>`;

/** One quiet box at the end of the booking confirmation. */
export function smallInvite(p: InviteParts) {
  const t = pick(p.locale);
  const line = p.sharer > 0 ? t.small(pct(p.friend, p.locale), pct(p.sharer, p.locale)) : t.smallOne(pct(p.friend, p.locale));
  return (
    table(
      `<tr><td bgcolor="#fbf4e2" style="background:#fbf4e2;border:1px solid #f0dfb5;border-radius:18px;padding:18px 20px;font-size:15px;line-height:1.6;color:#3b1d2e">
        <strong>🎁 ${p.sharer > 0 ? t.title : t.titleOne}</strong><br />${line}<br />
        <a href="${esc(p.href)}" target="_blank" style="display:inline-block;margin-top:8px;font-weight:700;color:#7a3654;text-decoration:underline">${t.getLink} →</a>
      </td></tr>`,
      "margin-top:32px"
    ) + stopLine(p)
  );
}

/** The card from the booking page, for the email the day after the visit. */
export function fullInvite(p: InviteParts) {
  const t = pick(p.locale);
  const earns = p.sharer > 0;
  const more = [earns ? t.use : "", p.repeatPercent > 0 ? t.more(pct(p.repeatPercent, p.locale), p.repeatMonths) : "", p.salons > 1 ? t.places(p.salons) : ""].filter(Boolean).join(" ");
  const tile = (label: string, value: number, note: string, bg: string) =>
    `<td width="${earns ? "48%" : "100%"}" align="center" valign="top" bgcolor="${bg}" style="background:${bg};border-radius:18px;padding:16px 8px;color:#3b1d2e">
      <div style="font-size:14px;font-weight:700;line-height:1.4">${label}</div>
      <div style="font-size:40px;font-weight:800;line-height:1.25">${pct(value, p.locale)}</div>
      <div style="font-size:13px;line-height:1.45">${note}</div></td>`;
  return (
    table(
      `<tr><td style="border-radius:24px 24px 0 0;font-size:0;line-height:0"><img src="${SITE_URL}/share/invite-gift-mail.jpg" width="510" alt="" style="display:block;width:100%;height:auto;border:0;border-radius:24px 24px 0 0" /></td></tr>
      <tr><td bgcolor="#3b1d2e" style="background:#3b1d2e;border-radius:0 0 24px 24px;padding:22px 20px 24px;color:#ffffff">
        <div style="font-size:14px;font-weight:700;color:#f3d9a4">${p.salon}</div>
        <div style="margin-top:4px;font-size:24px;font-weight:800;line-height:1.25;color:#ffffff">${earns ? t.title : t.titleOne}</div>
        ${table(`<tr>${tile(t.friend, p.friend, t.friendNote, "#ffffff")}${earns ? `<td width="4%" style="font-size:0">&nbsp;</td>${tile(t.you, p.sharer, t.youNote, "#f3d9a4")}` : ""}</tr>`, "margin-top:16px")}
        ${more ? `<p style="margin:16px 0 0;font-size:15px;line-height:1.6;color:#f1e7ec">${more}</p>` : ""}
        ${table(`<tr><td align="center" bgcolor="#f3d9a4" style="background:#f3d9a4;border-radius:999px"><a href="${esc(p.href)}" target="_blank" style="display:block;padding:16px 20px;font-size:17px;font-weight:800;line-height:1.2;color:#3b1d2e;text-decoration:none;border-radius:999px">${t.cta} →</a></td></tr>`, "margin-top:20px")}
        <p style="margin:12px 0 0;text-align:center;font-size:13px;line-height:1.5;color:#e2d3da">${t.free}</p>
      </td></tr>`,
      "margin-top:36px"
    ) + stopLine(p)
  );
}

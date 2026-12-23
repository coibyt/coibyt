import { createHmac, timingSafeEqual } from "crypto";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { button, emailLayout, esc, para } from "@/lib/email/ui";
import { SITE, localizedUrl } from "@/lib/seo";
import { toolkitLang } from "@/lib/toolkit/paths";
import { KEEP_DAYS, LIVE_DAYS } from "./shared";
import { marketStrings } from "./strings";

function sign(id: string) {
  const secret = process.env.APP_SECRET;
  if (!secret) throw new Error("APP_SECRET is not set");
  return createHmac("sha256", secret).update(`market-ad:${id}`).digest("base64url").slice(0, 32);
}
/** Lets whoever holds the e-mailed link change the ad; nothing is stored.
 * No dot in it: the middleware takes an address with a dot for a file. */
export const manageToken = (id: string) => `${id}-${sign(id)}`;
export function adIdFromToken(token: string): string | null {
  const cut = token.indexOf("-");
  if (cut < 1) return null;
  const id = token.slice(0, cut), sig = token.slice(cut + 1);
  const a = Buffer.from(sig), b = Buffer.from(sign(id));
  return a.length === b.length && timingSafeEqual(a, b) ? id : null;
}

export const liveWhere = () => ({ status: "LIVE", expiresAt: { gt: new Date() } });
export const liveUntil = () => new Date(Date.now() + LIVE_DAYS * 86_400_000);

/** Deletes ads nobody can see any more. Returns how many went. */
export async function purgeOldAds(now = new Date()) {
  const before = new Date(now.getTime() - KEEP_DAYS * 86_400_000);
  const { count } = await prisma.marketAd.deleteMany({
    where: { OR: [{ expiresAt: { lt: before } }, { status: { in: ["PENDING", "REJECTED", "CLOSED"] }, updatedAt: { lt: before } }] },
  });
  return count;
}

type MailAd = { id: string; email: string; lang: string; title: string };
/** RECEIVED leaves the ad's own words out, so the form cannot be used to send text to strangers. */
export async function mailPoster(ad: MailAd, kind: "received" | "approved" | "rejected") {
  const lang = toolkitLang(ad.lang);
  const s = marketStrings(lang).mail;
  const m = s[kind];
  const manage = localizedUrl(lang, `/market/manage/${manageToken(ad.id)}`);
  const body =
    (kind === "received" ? "" : para(`<strong>${esc(ad.title)}</strong>`)) +
    para(esc(m.body)) +
    (kind === "approved" ? button(localizedUrl(lang, `/market/${ad.id}`), s.view) : "") +
    button(manage, s.manage, { variant: kind === "approved" ? "light" : "primary" }) +
    para(esc(s.keep), { muted: true, small: true, mt: 18 });
  await sendMail({ to: ad.email, subject: m.subject, html: emailLayout({ locale: lang, preheader: m.body, brand: null, hero: { title: m.subject }, body }) });
}

export async function tellAdmins(ad: { title: string; city: string; country: string }, what: string) {
  const admins = await prisma.user.findMany({ where: { role: "ADMIN" }, select: { email: true } });
  for (const a of admins) {
    await sendMail({
      to: a.email,
      subject: `Salon Market: ${what}`,
      html: `<p>${esc(what)}: <b>${esc(ad.title)}</b> (${esc(ad.city)}, ${esc(ad.country)})</p><p><a href="${SITE}/admin/market">Mở trang duyệt tin</a></p>`,
    }).catch(() => {});
  }
}

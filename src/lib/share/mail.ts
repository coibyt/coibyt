import { prisma } from "@/lib/prisma";
import { SITE_URL, button, emailLayout, esc, para } from "@/lib/email/ui";
import { salonBrand, sendMail } from "@/lib/mailer";
import { formatMoney } from "@/lib/money";
import { shareStrings } from "@/lib/share/strings";

/** The sharer's own page, in their language. */
export const sharePageUrl = (locale: string, businessId?: string) => `${SITE_URL}${locale === "vi" ? "" : `/${locale}`}/account/share${businessId ? `?b=${businessId}` : ""}`;

/** Emails to the sharer: a friend booked, or points came in. Never stops a booking. */
export async function sendShareMail(p: { kind: "booked" | "points"; shareCodeId: string; friend: string; cents?: number; trial?: boolean }) {
  try {
    const code = await prisma.shareCode.findUnique({ where: { id: p.shareCodeId } });
    if (!code?.reportEmails) return;
    const [user, business] = await Promise.all([
      prisma.user.findUnique({ where: { id: code.userId }, select: { email: true, name: true, locale: true } }),
      prisma.business.findUnique({ where: { id: code.businessId }, select: { name: true, logoUrl: true, city: true, defaultCurrency: true } }),
    ]);
    if (!user || !business) return;
    const locale = ["vi", "en", "fi"].includes(user.locale) ? user.locale : "en";
    const s = shareStrings(locale);
    const money = (c: number) => formatMoney(c, business.defaultCurrency, locale);
    const { pointsBranches, shareBalance } = await import("@/lib/share/server");
    const subject = (p.trial ? `[${s.trialTag}] ` : "") + (p.kind === "booked" ? s.mailBookedSubject(p.friend, business.name) : s.mailPointsSubject(money(p.cents ?? 0), business.name));
    const text = p.kind === "booked" ? s.mailBookedText(p.friend) : s.mailPointsText(p.friend, money(p.cents ?? 0), money(await shareBalance(code.businessId, code.userId, !!p.trial)));
    const branches = p.kind === "points" ? await pointsBranches(code.businessId) : [];
    const where = branches.length > 1 ? ` ${s.pointsAt(branches.map((b) => b.name).join(", "))}` : "";
    const stop = `${SITE_URL}/api/share/stop?k=${code.id}`;
    await sendMail({
      to: user.email,
      subject,
      fromName: business.name,
      headers: { "List-Unsubscribe": `<${stop}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      html: emailLayout({
        locale,
        preheader: text,
        brand: salonBrand(business.name, business.logoUrl, business.city),
        hero: { eyebrow: s.title, title: esc(subject), tone: "brand" },
        body: para(esc(text + where)) + button(sharePageUrl(locale, code.businessId), s.mailCta) + para(`<a href="${stop}">${esc(s.mailStop)}</a>`, { muted: true, small: true, mt: 24 }),
      }),
    });
  } catch (err) {
    console.error("[share] mail", err);
  }
}

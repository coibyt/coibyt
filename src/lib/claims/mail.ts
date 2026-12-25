import { button, emailLayout, esc, para, quote, type HeroTone } from "@/lib/email/ui";
import { sendMail } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";
import { SITE, localizedUrl } from "@/lib/seo";
import { langOf } from "@/lib/listings";
import { claimCode, statusPath } from "@/lib/claims/code";
import { CLAIM, type ClaimStrings } from "@/lib/claims/strings";

interface To {
  id: string;
  token: string;
  email: string;
  locale: string;
}
const TONE: Record<keyof ClaimStrings["mail"], HeroTone> = { confirm: "brand", asked: "gold", approved: "success", rejected: "calm", revoked: "calm", conflict: "alert" };

/** To the applicant or confirmed owner, with their own link. `message` is what the admin wrote. */
export async function mailApplicant(kind: keyof ClaimStrings["mail"], to: To, salon: string, message?: string | null) {
  const lang = langOf(to.locale);
  const t = CLAIM[lang].mail[kind];
  const url = localizedUrl(lang, statusPath(to.token));
  const fill = (s: string) => s.replace("{salon}", () => salon);
  await sendMail({
    to: to.email,
    subject: fill(t.subject),
    html: emailLayout({
      locale: lang,
      preheader: fill(t.text),
      brand: null,
      hero: { eyebrow: esc(salon), title: t.title, tone: TONE[kind] },
      body: [
        para(t.text.split("{salon}").map(esc).join(`<strong>${esc(salon)}</strong>`)),
        message ? quote(esc(message).replace(/\n/g, "<br>")) : "",
        para(`${esc(CLAIM[lang].status.code)}: <strong>${claimCode(to.id)}</strong>`, { muted: true, small: true }),
        button(url, esc(t.button)),
      ].join(""),
    }),
  });
}

/** Tells every admin (in Vietnamese); a failed email is only logged, the request is on /admin/listing-claims anyway. */
export async function mailAdmins(subject: string, text: string, message?: string | null) {
  const admins = await prisma.user.findMany({ where: { role: "ADMIN" }, select: { email: true } });
  const sent = await Promise.allSettled(
    admins.map((a) =>
      sendMail({
        to: a.email,
        subject,
        html: emailLayout({
          locale: "vi",
          preheader: text,
          brand: null,
          hero: { eyebrow: "Nhận trang tiệm", title: esc(subject), tone: "gold" },
          body: [para(esc(text)), message ? quote(esc(message).replace(/\n/g, "<br>")) : "", button(`${SITE}/admin/listing-claims`, "Mở trang duyệt")].join(""),
        }),
      }),
    ),
  );
  for (const r of sent) if (r.status === "rejected") console.error("[claims] admin email failed", r.reason);
}

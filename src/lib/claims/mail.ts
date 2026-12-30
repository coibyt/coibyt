import { C, button, emailLayout, esc, para, quote, steps, type HeroTone } from "@/lib/email/ui";
import { sendMail } from "@/lib/mailer";
import { prisma } from "@/lib/prisma";
import { SITE, localizedUrl } from "@/lib/seo";
import { langOf, profilePath } from "@/lib/listings";
import { claimCode, statusPath } from "@/lib/claims/code";
import { anyListing } from "@/lib/claims/listing";
import type { Missing } from "@/lib/claims/public";
import { CLAIM, type ClaimStrings } from "@/lib/claims/strings";
import { WELCOME } from "@/lib/claims/welcome";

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

const dash = (path = "") => `/business/dashboard${path}`;

/** After an approval: the page is theirs and their VaraaAi salon is linked to it. */
export async function mailReady(to: To, salon: string, listingUrl: string, missing: Missing[]) {
  const lang = langOf(to.locale);
  const t = WELCOME[lang].ready;
  const link = CLAIM[lang].link;
  const fill = (s: string) => s.replace("{salon}", () => salon);
  await sendMail({
    to: to.email,
    subject: fill(t.subject),
    html: emailLayout({
      locale: lang,
      preheader: fill(t.text),
      brand: null,
      hero: { eyebrow: esc(salon), title: esc(t.title), tone: "success", badge: "✓" },
      body: [
        para(t.text.split("{salon}").map(esc).join(`<strong>${esc(salon)}</strong>`)),
        missing.length ? para(`${esc(link.notReady)} <strong>${missing.map((m) => esc(link.missing[m])).join(", ")}</strong>`, { mt: 12 }) : "",
        para(`${esc(t.signIn)} <strong>${esc(to.email)}</strong>`, { mt: 12 }),
        button(localizedUrl(lang, dash()), esc(t.button)),
        para(`<a href="${esc(listingUrl)}">${esc(t.page)}</a>`, { center: true, small: true, mt: 14 }),
      ].join(""),
    }),
  });
}

/** The how-to email that goes with every approval. */
export async function mailGuide(to: To, salon: string) {
  const lang = langOf(to.locale);
  const t = WELCOME[lang].guide;
  const fill = (s: string) => s.replace("{salon}", () => salon);
  const step = ([title, body]: [string, string], path: string) => ({ title: `<a href="${esc(localizedUrl(lang, path))}" style="color:${C.primary}">${esc(title)}</a>`, body: esc(body) });
  await sendMail({
    to: to.email,
    subject: fill(t.subject),
    html: emailLayout({
      locale: lang,
      preheader: fill(t.text),
      brand: null,
      hero: { eyebrow: esc(salon), title: esc(t.title), tone: "gold", badge: "★" },
      body: [
        para(t.text.split("{salon}").map(esc).join(`<strong>${esc(salon)}</strong>`)),
        steps([
          step(t.signIn, "/auth/sign-in"),
          step(t.hours, dash("/hours")),
          step(t.services, dash("/services")),
          step(t.staff, dash("/staff")),
          step(t.bookings, dash("/bookings")),
          step(t.share, dash("/settings")),
        ]),
        button(localizedUrl(lang, "/business/start"), esc(t.videos), { variant: "gold" }),
        para(`<a href="${esc(localizedUrl(lang, dash()))}">${esc(t.dashboard)}</a>`, { center: true, small: true, mt: 14 }),
      ].join(""),
    }),
  });
}

/** Everything an approved applicant is told: ready (or how to link their salon), then the guide. False if one failed. */
export async function mailApproved(to: To, listingId: string, linked: { missing: Missing[] } | null): Promise<boolean> {
  const hit = anyListing(listingId);
  const salon = hit?.l.name ?? listingId;
  const page = localizedUrl(langOf(to.locale), hit ? profilePath(hit.m, listingId) : "/");
  let ok = true;
  for (const send of [() => (linked ? mailReady(to, salon, page, linked.missing) : mailApplicant("approved", to, salon)), () => mailGuide(to, salon)])
    await send().catch((err) => {
      console.error("[claims] approval email failed", err);
      ok = false;
    });
  return ok;
}

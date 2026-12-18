import { randomInt } from "node:crypto";
import { Prisma, type SalonGameEntry, type SalonGameReward } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { SITE_URL, button, codeTicket, emailLayout, esc, notice, para } from "@/lib/email/ui";
import { locationBlock, salonBrand, salonFooter, sendMail } from "@/lib/mailer";
import { businessWebsiteTier } from "@/lib/website-plan";
import { emailKey, randomCode } from "@/lib/wheel/server";
import { cleanGame, defaultGame, drawPrize, gameDay, gameProblem, gameRunning, prizeName, publicGame, type GamePrize, type PublicGame, type SalonGameConfig } from "@/lib/site-game/config";
import { gameLocked } from "@/lib/site-game/lock";
import { gameStrings } from "@/lib/site-game/strings";

/** The prize wheel on a salon's website, server side. Every draw happens here. */

const parse = (json: string | undefined) => {
  try {
    return json ? JSON.parse(json) : null;
  } catch {
    return null;
  }
};

export async function loadGame(businessId: string): Promise<{ on: boolean; config: SalonGameConfig }> {
  const b = await prisma.business.findUniqueOrThrow({ where: { id: businessId }, select: { defaultLocale: true, defaultCurrency: true, salonGame: true } });
  return { on: b.salonGame?.on ?? false, config: cleanGame(parse(b.salonGame?.config), defaultGame(b.defaultLocale, b.defaultCurrency)) };
}

const GAME_BUSINESS = {
  id: true,
  slug: true,
  name: true,
  status: true,
  timezone: true,
  defaultLocale: true,
  defaultCurrency: true,
  logoUrl: true,
  city: true,
  addressLine: true,
  phone: true,
  email: true,
  googleMapsUrl: true,
  landingPage: { select: { published: true } },
  salonGame: true,
} as const;
type GameBusiness = Prisma.BusinessGetPayload<{ select: typeof GAME_BUSINESS }>;

/** The salon and its settings while the game is open to visitors. `external`: on the salon's own
 * website (embedded from varaaai.com), which needs no published VaraaAi website. */
async function openGame(where: { id: string } | { slug: string }, external = false): Promise<{ business: GameBusiness; config: SalonGameConfig } | null> {
  const business = await prisma.business.findUnique({ where, select: GAME_BUSINESS });
  if (!business?.salonGame?.on || business.status !== "APPROVED" || (!external && !business.landingPage?.published)) return null;
  if (await gameLocked(business.id)) return null;
  const config = cleanGame(parse(business.salonGame.config), defaultGame(business.defaultLocale, business.defaultCurrency));
  if (gameProblem(config) || !gameRunning(config, business.timezone)) return null;
  return (await businessWebsiteTier(business.id)) === "FREE" ? null : { business, config };
}

/** For the website's pages; a problem here must never take the website down. `demo`: a template
 * demo website, which always shows the wheel as a try-out of the Pro plan. */
export async function siteGame(businessId: string, locale: string, demo = false): Promise<PublicGame | null> {
  try {
    if (demo) {
      const b = await prisma.business.findUniqueOrThrow({ where: { id: businessId }, select: { slug: true, name: true, defaultLocale: true, defaultCurrency: true } });
      const c = { ...defaultGame(locale || b.defaultLocale, b.defaultCurrency), showTimer: false, showExit: false };
      return { ...publicGame(c, b, locale), demo: true };
    }
    const open = await openGame({ id: businessId });
    return open && publicGame(open.config, open.business, locale, gameDay(open.business.timezone));
  } catch (err) {
    console.error("[site game]", err);
    return null;
  }
}

/** For the embed on the salon's own website (varaaai.com/embed/<slug>/game). */
export async function embedGame(slug: string, locale: string): Promise<PublicGame | null> {
  try {
    const open = await openGame({ slug }, true);
    if (!open) return null;
    const g = publicGame(open.config, open.business, locale, gameDay(open.business.timezone));
    // Inside the frame a path would stay on varaaai.com: the salon's own page, or the full VaraaAi address.
    return { ...g, bookHref: open.config.bookUrl || `${SITE_URL}/site/${slug}/booking?locale=${locale}` };
  } catch (err) {
    console.error("[site game] embed", err);
    return null;
  }
}

const until = (d: Date, locale: string, timezone: string) => d.toLocaleDateString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { timeZone: timezone });

/** The player's own invite link: the salon's own website when it has one, else its VaraaAi website. */
export function inviteLink(c: Pick<SalonGameConfig, "homeUrl">, slug: string, refCode: string) {
  const u = new URL(c.homeUrl || `${SITE_URL}/site/${slug}`);
  u.searchParams.set("qua", refCode);
  return u.toString();
}

async function sendCode(b: GameBusiness, to: Pick<SalonGameEntry, "email" | "locale">, c: SalonGameConfig, mail: { subject: string; eyebrow: string; title: string; body: string; code: string; invite?: string | null }) {
  const s = gameStrings(to.locale);
  const address = [b.addressLine, b.city].filter(Boolean).join(", ");
  await sendMail({
    to: to.email,
    fromName: b.name,
    replyTo: b.email,
    subject: mail.subject,
    html: emailLayout({
      locale: to.locale,
      preheader: mail.body,
      brand: salonBrand(b.name, b.logoUrl, b.city),
      hero: { eyebrow: esc(mail.eyebrow), title: esc(mail.title), tone: "gold", badge: "★" },
      body: [
        para(esc(mail.body)),
        codeTicket(esc(s.mailCode), mail.code),
        button(c.bookUrl || `${SITE_URL}/site/${b.slug}/booking?locale=${to.locale}`, esc(s.book), { variant: "gold" }),
        c.note ? notice(null, esc(c.note), "gold") : "",
        mail.invite ? notice(esc(s.inviteTitle), esc(s.inviteBody(c.inviteNeed, c.invitePercent)), "gold") + button(mail.invite, esc(s.mailInvite)) : "",
        locationBlock(to.locale, { businessName: b.name, address, phone: b.phone, mapsUrl: b.googleMapsUrl }),
        para(esc(s.mailNot), { muted: true, small: true, mt: 18 }),
      ].join(""),
      footerExtra: salonFooter(b.name, address, b.phone),
    }),
  });
}

async function sendPrize(b: GameBusiness, e: SalonGameEntry, c: SalonGameConfig) {
  const s = gameStrings(e.locale);
  await sendCode(b, e, c, {
    subject: s.mailSubject(e.prize, b.name),
    eyebrow: s.mailEyebrow,
    title: e.prize,
    body: s.mailBody(until(e.expiresAt!, e.locale, b.timezone)),
    code: e.code!,
    invite: c.invite && e.refCode ? inviteLink(c, b.slug, e.refCode) : null,
  });
}

async function sendReward(b: GameBusiness, e: SalonGameEntry, r: SalonGameReward, c: SalonGameConfig) {
  const s = gameStrings(e.locale);
  await sendCode(b, e, c, {
    subject: s.rewardSubject(r.percent, b.name),
    eyebrow: s.rewardEyebrow,
    title: s.rewardTitle(r.percent),
    body: s.rewardBody(c.inviteNeed, until(r.expiresAt, e.locale, b.timezone)),
    code: r.code,
    invite: e.refCode ? inviteLink(c, b.slug, e.refCode) : null,
  });
}

/** Run when the salon marks a code used: a friend who came through an invite link now counts for the one
 * who invited them, and every `inviteNeed` such friends bring that person a thank-you code by email. */
export async function countInvite(businessId: string, entryId: string) {
  const friend = await prisma.salonGameEntry.findFirst({ where: { id: entryId, businessId, usedAt: { not: null }, countedAt: null, referredById: { not: null } } });
  // Counted once: undoing "used" and marking it again changes nothing.
  if (!friend || !(await prisma.salonGameEntry.updateMany({ where: { id: friend.id, countedAt: null }, data: { countedAt: new Date() } })).count) return;
  const [{ config }, inviter, business] = await Promise.all([
    loadGame(businessId),
    prisma.salonGameEntry.findFirst({ where: { id: friend.referredById!, businessId } }),
    prisma.business.findUnique({ where: { id: businessId }, select: GAME_BUSINESS }),
  ]);
  if (!config.invite || !inviter || !business) return;
  const reward = await prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT id FROM SalonGameEntry WHERE id = ${inviter.id} FOR UPDATE`;
    const [came, given] = await Promise.all([tx.salonGameEntry.count({ where: { referredById: inviter.id, countedAt: { not: null } } }), tx.salonGameReward.count({ where: { entryId: inviter.id } })]);
    if (given >= config.inviteMax || Math.floor(came / config.inviteNeed) <= given) return null;
    return tx.salonGameReward.create({
      data: { businessId, entryId: inviter.id, code: `QUA-${randomCode(7)}`, percent: config.invitePercent, expiresAt: new Date(Date.now() + config.validDays * 86400_000) },
    });
  });
  if (reward) await sendReward(business, inviter, reward, config).catch((err) => console.error("[site game] reward email", err));
}

export type PlayResult = { ok: true; prizeId: string; invite: string | null } | { ok: false; error: "CLOSED" | "PLAYED" | "ERROR" };

export async function playGame(p: { slug: string; email: string; name: string; marketing: boolean; locale: string; external?: boolean; ref?: string }): Promise<PlayResult> {
  const open = await openGame({ slug: p.slug }, p.external);
  if (!open) return { ok: false, error: "CLOSED" };
  const { business, config } = open;
  const key = emailKey(p.email);
  const where = { businessId_emailKey: { businessId: business.id, emailKey: key } };

  const again = async (): Promise<PlayResult> => {
    const had = await prisma.salonGameEntry.findUnique({ where });
    if (had?.code && !had.usedAt && had.expiresAt! > new Date()) await sendPrize(business, had, config).catch((err) => console.error("[site game] resend", err));
    return { ok: false, error: "PLAYED" };
  };
  if (await prisma.salonGameEntry.findUnique({ where, select: { id: true } })) return again();
  // Came through a friend's invite link at this salon.
  const inviter = p.ref ? await prisma.salonGameEntry.findUnique({ where: { refCode: p.ref }, select: { id: true, businessId: true } }) : null;

  let entry: SalonGameEntry;
  try {
    entry = await prisma.$transaction(async (tx) => {
      // One draw at a time per salon, so a limited prize can never go out twice.
      await tx.$queryRaw`SELECT businessId FROM SalonGame WHERE businessId = ${business.id} FOR UPDATE`;
      let left = config.prizes.filter((x) => x.on && x.odds > 0);
      let prize: GamePrize | null = null;
      while (left.length && !prize) {
        const drawn = drawPrize(left, randomInt(2 ** 32) / 2 ** 32)!;
        if (drawn.stock === null || (await tx.salonGameEntry.count({ where: { businessId: business.id, prizeId: drawn.id } })) < drawn.stock) prize = drawn;
        else left = left.filter((x) => x.id !== drawn.id);
      }
      if (!prize) throw new Error("no prize left");
      const none = prize.kind === "none";
      return tx.salonGameEntry.create({
        data: {
          businessId: business.id,
          email: p.email,
          emailKey: key,
          name: p.name || null,
          locale: p.locale,
          marketingOk: p.marketing,
          prizeId: prize.id,
          prize: prizeName(prize, p.locale, business.defaultCurrency).slice(0, 190),
          code: none ? null : `QUA-${randomCode(7)}`,
          expiresAt: none ? null : new Date(Date.now() + config.validDays * 86400_000),
          refCode: randomCode(10),
          referredById: inviter?.businessId === business.id ? inviter.id : null,
        },
      });
    });
  } catch (err) {
    // Two taps at once: the other one had the turn.
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") return again();
    console.error("[site game] draw", err);
    return { ok: false, error: "ERROR" };
  }

  if (entry.code) {
    try {
      await sendPrize(business, entry, config);
    } catch (err) {
      // The code only travels by email, so without it there was no turn.
      console.error("[site game] email", err);
      await prisma.salonGameEntry.delete({ where: { id: entry.id } }).catch(() => {});
      return { ok: false, error: "ERROR" };
    }
  }
  // Those who said yes to offers join the salon's contact list; someone who unsubscribed earlier stays off it.
  if (p.marketing) {
    await prisma.marketingContact
      .upsert({ where: { businessId_email: { businessId: business.id, email: p.email } }, update: {}, create: { businessId: business.id, email: p.email, name: p.name || null } })
      .catch((err) => console.error("[site game] contact", err));
  }
  return { ok: true, prizeId: entry.prizeId, invite: config.invite && entry.refCode ? inviteLink(config, business.slug, entry.refCode) : null };
}

import { randomInt } from "node:crypto";
import { Prisma, type SalonGameEntry } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { SITE_URL, button, codeTicket, emailLayout, esc, notice, para } from "@/lib/email/ui";
import { locationBlock, salonBrand, salonFooter, sendMail } from "@/lib/mailer";
import { businessWebsiteTier } from "@/lib/website-plan";
import { emailKey, randomCode } from "@/lib/wheel/server";
import { cleanGame, defaultGame, drawPrize, gameDay, gameProblem, gameRunning, prizeName, publicGame, type GamePrize, type PublicGame, type SalonGameConfig } from "@/lib/site-game/config";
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
  const config = cleanGame(parse(business.salonGame.config), defaultGame(business.defaultLocale, business.defaultCurrency));
  if (gameProblem(config) || !gameRunning(config, business.timezone)) return null;
  return (await businessWebsiteTier(business.id)) === "FREE" ? null : { business, config };
}

/** For the website's pages; a problem here must never take the website down. */
export async function siteGame(businessId: string, locale: string): Promise<PublicGame | null> {
  try {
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

async function sendPrize(b: GameBusiness, e: SalonGameEntry, note: string, bookUrl: string) {
  const s = gameStrings(e.locale);
  const until = e.expiresAt!.toLocaleDateString(e.locale === "vi" ? "vi-VN" : e.locale === "fi" ? "fi-FI" : "en-GB", { timeZone: b.timezone });
  const address = [b.addressLine, b.city].filter(Boolean).join(", ");
  await sendMail({
    to: e.email,
    fromName: b.name,
    replyTo: b.email,
    subject: s.mailSubject(e.prize, b.name),
    html: emailLayout({
      locale: e.locale,
      preheader: s.mailBody(until),
      brand: salonBrand(b.name, b.logoUrl, b.city),
      hero: { eyebrow: esc(s.mailEyebrow), title: esc(e.prize), tone: "gold", badge: "★" },
      body: [
        para(esc(s.mailBody(until))),
        codeTicket(esc(s.mailCode), e.code!),
        button(bookUrl || `${SITE_URL}/site/${b.slug}/booking?locale=${e.locale}`, esc(s.book), { variant: "gold" }),
        note ? notice(null, esc(note), "gold") : "",
        locationBlock(e.locale, { businessName: b.name, address, phone: b.phone, mapsUrl: b.googleMapsUrl }),
        para(esc(s.mailNot), { muted: true, small: true, mt: 18 }),
      ].join(""),
      footerExtra: salonFooter(b.name, address, b.phone),
    }),
  });
}

export type PlayResult = { ok: true; prizeId: string } | { ok: false; error: "CLOSED" | "PLAYED" | "ERROR" };

export async function playGame(p: { slug: string; email: string; name: string; marketing: boolean; locale: string; external?: boolean }): Promise<PlayResult> {
  const open = await openGame({ slug: p.slug }, p.external);
  if (!open) return { ok: false, error: "CLOSED" };
  const { business, config } = open;
  const key = emailKey(p.email);
  const where = { businessId_emailKey: { businessId: business.id, emailKey: key } };

  const again = async (): Promise<PlayResult> => {
    const had = await prisma.salonGameEntry.findUnique({ where });
    if (had?.code && !had.usedAt && had.expiresAt! > new Date()) await sendPrize(business, had, config.note, config.bookUrl).catch((err) => console.error("[site game] resend", err));
    return { ok: false, error: "PLAYED" };
  };
  if (await prisma.salonGameEntry.findUnique({ where, select: { id: true } })) return again();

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
      await sendPrize(business, entry, config.note, config.bookUrl);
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
  return { ok: true, prizeId: entry.prizeId };
}

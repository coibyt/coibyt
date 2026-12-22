import { randomInt } from "node:crypto";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { businessWebsiteTier } from "@/lib/website-plan";
import { emailKey } from "@/lib/wheel/server";
import { MAX_RENAMES, OLD_CODE_DAYS, SETTLE_AFTER_HOURS, cleanShare, codeProblem, normalizeCode, phoneTail, splitFor, type ShareSettings } from "@/lib/share/config";
import { sendShareMail } from "@/lib/share/mail";
import { cleanTexts, type ShareTexts } from "@/lib/share/texts";

/** Share with friends, server side. See config.ts for the idea. Every amount is in the salon's
 * money, in cents; points never leave the salon. */

const ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const random = (n: number) => Array.from({ length: n }, () => ABC[randomInt(ABC.length)]).join("");

export async function loadShare(businessId: string): Promise<ShareSettings> {
  return cleanShare(await prisma.shareProgram.findUnique({ where: { businessId } }));
}

/** The salon's own words for what clients send to friends. Kept with the platform settings, one row per salon. */
const textsKey = (businessId: string) => `shareTexts:${businessId}`;

export async function loadShareTexts(businessId: string): Promise<ShareTexts> {
  const row = await prisma.platformSetting.findUnique({ where: { key: textsKey(businessId) } });
  try {
    return row ? cleanTexts(JSON.parse(row.value)) : {};
  } catch {
    return {};
  }
}

export async function saveShareTexts(businessId: string, raw: unknown): Promise<ShareTexts> {
  const texts = cleanTexts(raw);
  const key = textsKey(businessId);
  if (!Object.keys(texts).length) await prisma.platformSetting.deleteMany({ where: { key } });
  else await prisma.platformSetting.upsert({ where: { key }, update: { value: JSON.stringify(texts) }, create: { key, value: JSON.stringify(texts) } });
  return texts;
}

/** The settings while customers can use them: switched on, a Pro salon, not a template demo. */
export async function activeShare(businessId: string): Promise<ShareSettings | null> {
  const [s, b] = await Promise.all([loadShare(businessId), prisma.business.findUnique({ where: { id: businessId }, select: { isDemo: true, status: true, landingPage: { select: { published: true } } } })]);
  // Links lead to the salon's VaraaAi website, so it must be published.
  if (!s.on || !b || b.isDemo || b.status !== "APPROVED" || !b.landingPage?.published) return null;
  return (await businessWebsiteTier(businessId)) === "FREE" ? null : s;
}

const taken = async (code: string) =>
  !!(await prisma.shareCode.findFirst({ where: { OR: [{ code }, { oldCode: code }] }, select: { id: true } })) ||
  !!(await prisma.shareGift.findUnique({ where: { code }, select: { id: true } })) ||
  !!(await prisma.giftCardPurchase.findUnique({ where: { code }, select: { id: true } }));

/** The customer's code at this salon, made the first time: their first name and two digits (LAN27). */
export async function ensureShareCode(businessId: string, userId: string) {
  const had = await prisma.shareCode.findUnique({ where: { businessId_userId: { businessId, userId } } });
  if (had) return had;
  const user = await prisma.user.findUniqueOrThrow({ where: { id: userId }, select: { name: true, email: true } });
  const base = (normalizeCode((user.name ?? "").split(/\s+/).filter(Boolean).pop() ?? "") || normalizeCode(user.email.split("@")[0])).replace(/\d/g, "").slice(0, 8);
  const stem = base.length >= 2 && !codeProblem(`${base}10`) ? base : "BAN";
  for (let i = 0; i < 30; i++) {
    const code = i < 20 ? `${stem}${randomInt(10, 100)}` : `${stem}${random(4)}`;
    if (await taken(code)) continue;
    try {
      return await prisma.shareCode.create({ data: { businessId, userId, code, linkKey: random(10) } });
    } catch {
      // Someone took it in the same instant; try another.
    }
  }
  throw new Error("NO_CODE");
}

export type RenameError = "LENGTH" | "WORD" | "TAKEN" | "LIMIT";

/** A code the customer picks. The old one keeps working for OLD_CODE_DAYS; links never change. */
export async function renameShareCode(id: string, raw: string): Promise<{ ok: true; code: string } | { ok: false; error: RenameError }> {
  const code = normalizeCode(raw);
  const problem = codeProblem(code);
  if (problem) return { ok: false, error: problem };
  const row = await prisma.shareCode.findUniqueOrThrow({ where: { id } });
  if (row.code === code) return { ok: true, code };
  if (row.renames >= MAX_RENAMES) return { ok: false, error: "LIMIT" };
  if (row.oldCode !== code && (await taken(code))) return { ok: false, error: "TAKEN" };
  await prisma.shareCode.update({
    where: { id },
    data: { code, oldCode: row.oldCode === code ? null : row.code, oldCodeUntil: row.oldCode === code ? null : new Date(Date.now() + OLD_CODE_DAYS * 86400_000), renames: { increment: 1 } },
  });
  return { ok: true, code };
}

/** A code or link key typed or followed at this salon. */
export async function findShareCode(businessId: string, raw: string) {
  const code = normalizeCode(raw);
  if (code.length < 4) return null;
  const row = await prisma.shareCode.findFirst({ where: { businessId, OR: [{ code }, { oldCode: code }, { linkKey: raw.trim() }] } });
  if (!row) return null;
  if (row.code !== code && row.linkKey !== raw.trim() && (!row.oldCodeUntil || row.oldCodeUntil < new Date())) return null;
  return row;
}

/** Bookings that still hold the points or gift they used. */
const LIVE = { status: { notIn: ["CANCELLED" as const] } };

type Db = Prisma.TransactionClient | typeof prisma;

/** One at a time for this customer's points: the first thing in a transaction that spends them,
 * so two bookings in the same instant cannot both use the same points. */
export async function lockPoints(tx: Prisma.TransactionClient, userId: string) {
  await tx.$queryRaw`SELECT id FROM User WHERE id = ${userId} FOR UPDATE`;
}
const lockGift = (tx: Prisma.TransactionClient, giftId: string) => tx.$queryRaw`SELECT id FROM ShareGift WHERE id = ${giftId} FOR UPDATE`;

/** The point rows that count. Spent points come back when their booking is cancelled; points
 * earned from a friend's visit go away when that visit turns out cancelled or a no-show (and
 * return if the salon corrects it). */
export async function livePoints<T extends { kind: string; bookingId: string | null }>(rows: T[], db: Db = prisma): Promise<T[]> {
  const ids = [...new Set(rows.flatMap((r) => (r.bookingId ? [r.bookingId] : [])))];
  if (!ids.length) return rows;
  const status = new Map((await db.booking.findMany({ where: { id: { in: ids } }, select: { id: true, status: true } })).map((b) => [b.id, b.status]));
  return rows.filter((r) => {
    if (!r.bookingId) return true;
    const st = status.get(r.bookingId);
    if (r.kind === "SPENT") return !!st && st !== "CANCELLED";
    return st !== "CANCELLED" && st !== "NO_SHOW";
  });
}

/** The salons whose points are one purse (owner, 2026-12-22): every branch of the same owner
 * that uses the same currency, itself included. Points earned at one are spent at any. Each
 * row keeps the branch it happened at. */
export async function pointsBranches(businessId: string): Promise<{ id: string; name: string }[]> {
  const own = await prisma.business.findUnique({ where: { id: businessId }, select: { id: true, name: true, ownerId: true, defaultCurrency: true, isDemo: true } });
  if (!own) return [];
  if (own.isDemo) return [{ id: own.id, name: own.name }];
  return prisma.business.findMany({ where: { ownerId: own.ownerId, defaultCurrency: own.defaultCurrency, isDemo: false }, select: { id: true, name: true }, orderBy: { createdAt: "asc" } });
}
export const pointsBranchIds = async (businessId: string) => (await pointsBranches(businessId)).map((b) => b.id);

/** Whether points can be used here: sharing is on at this salon or at another of its branches. */
export async function pointsOpen(businessId: string): Promise<boolean> {
  if (await activeShare(businessId)) return true;
  for (const id of await pointsBranchIds(businessId)) if (id !== businessId && (await activeShare(id))) return true;
  return false;
}

export async function shareBalance(businessId: string, userId: string, db: Db = prisma): Promise<number> {
  const rows = await db.sharePoint.findMany({ where: { businessId: { in: await pointsBranchIds(businessId) }, userId }, select: { amountCents: true, kind: true, bookingId: true } });
  return (await livePoints(rows, db)).reduce((n, r) => n + r.amountCents, 0);
}

/** A gift of points that is still unused, from this salon or another of its branches. */
export async function findGift(businessId: string, raw: string) {
  const gift = await prisma.shareGift.findUnique({ where: { code: normalizeCode(raw) } });
  if (!gift || gift.cancelledAt) return null;
  if (gift.businessId !== businessId && !(await pointsBranchIds(businessId)).includes(gift.businessId)) return null;
  const used = await prisma.booking.findFirst({ where: { shareGiftId: gift.id, ...LIVE }, select: { id: true } });
  return used ? null : gift;
}

/** Points made into a gift code for someone else, taken from the balance at once. */
export async function makeGift(businessId: string, userId: string, amountCents: number, toName: string) {
  if (!Number.isInteger(amountCents) || amountCents < 1) return { ok: false as const, error: "AMOUNT" };
  for (let i = 0; i < 10; i++) {
    const code = `QUA${random(6)}`;
    if (await taken(code)) continue;
    const gift = await prisma.$transaction(async (tx) => {
      await lockPoints(tx, userId);
      if (amountCents > (await shareBalance(businessId, userId, tx))) return null;
      const g = await tx.shareGift.create({ data: { businessId, fromUserId: userId, code, amountCents, toName: toName.slice(0, 80) || null } });
      await tx.sharePoint.create({ data: { businessId, userId, amountCents: -amountCents, kind: "GIFT", giftId: g.id } });
      return g;
    });
    return gift ? { ok: true as const, gift } : { ok: false as const, error: "BALANCE" };
  }
  return { ok: false as const, error: "AMOUNT" };
}

/** An unused gift taken back: its points return to the giver. */
export async function cancelGift(giftId: string, userId: string) {
  const gift = await prisma.shareGift.findUnique({ where: { id: giftId } });
  if (!gift || gift.fromUserId !== userId) return false;
  return prisma.$transaction(async (tx) => {
    if (!(await giftUnused(tx, gift.id))) return false;
    await tx.shareGift.update({ where: { id: gift.id }, data: { cancelledAt: new Date() } });
    await tx.sharePoint.create({ data: { businessId: gift.businessId, userId, amountCents: gift.amountCents, kind: "GIFT_BACK", giftId: gift.id } });
    return true;
  });
}

/** Locks the gift and tells whether it is still there to use: for a transaction that uses it up. */
async function giftUnused(tx: Prisma.TransactionClient, giftId: string) {
  await lockGift(tx, giftId);
  const gift = await tx.shareGift.findUnique({ where: { id: giftId }, select: { cancelledAt: true } });
  return !!gift && !gift.cancelledAt && !(await tx.booking.findFirst({ where: { shareGiftId: giftId, ...LIVE }, select: { id: true } }));
}

/** First thing in the transaction that makes a booking: locks what it uses from sharing and
 * checks it is all still there. Throws SHARE_POINTS, SHARE_GIFT or SHARE_NOT_NEW. */
export async function claimShare(tx: Prisma.TransactionClient, p: { businessId: string; customerId: string; pointsCents: number; giftId: string | null; friend: boolean }) {
  if (p.pointsCents <= 0 && !p.giftId && !p.friend) return;
  await lockPoints(tx, p.customerId);
  if (p.giftId && !(await giftUnused(tx, p.giftId))) throw new Error("SHARE_GIFT");
  if (p.pointsCents > 0 && (await shareBalance(p.businessId, p.customerId, tx)) < p.pointsCents) throw new Error("SHARE_POINTS");
  if (p.friend && (await tx.booking.findFirst({ where: { businessId: { in: await pointsBranchIds(p.businessId) }, customerId: p.customerId, ...LIVE }, select: { id: true } }))) throw new Error("SHARE_NOT_NEW");
}

/** Someone who has never had a (not cancelled) booking at any of the owner's salons, by account,
 * email or phone: the salon's own bookings are often on a second account with only a phone. */
async function newCustomer(businessId: string, userId: string | null, email: string | null, phone: string | null) {
  const ids = await pointsBranchIds(businessId);
  const or = [...(userId ? [{ customerId: userId }] : []), ...(email ? [{ customer: { email: email.toLowerCase() } }] : [])];
  if (or.length && (await prisma.booking.findFirst({ where: { businessId: { in: ids }, OR: or, ...LIVE }, select: { id: true } }))) return false;
  const tail = phoneTail(phone);
  if (!tail || !ids.length) return true;
  // Phones are stored as typed, so they are compared by their last digits.
  const same = await prisma.$queryRaw<{ id: string }[]>`
    SELECT b.id FROM Booking b JOIN User u ON u.id = b.customerId
    WHERE b.businessId IN (${Prisma.join(ids)}) AND b.status <> 'CANCELLED'
      AND RIGHT(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(u.phone, ' ', ''), '-', ''), '(', ''), ')', ''), '.', ''), '/', ''), 8) = ${tail}
    LIMIT 1`;
  return !same.length;
}

export type ShareDiscount =
  | { kind: "friend"; percent: number; sharerPercent: number; code: { id: string; userId: string; code: string }; sharerName: string }
  | { kind: "gift"; amountCents: number; gift: { id: string; code: string } };
export type ShareDiscountError = "NOT_NEW" | "OWN_CODE" | "OFF";

/** What a typed code gives this customer here: a friend's percent off or a gift of points. */
export async function resolveShareDiscount(p: { businessId: string; code: string; userId: string | null; email: string | null; phone?: string | null }): Promise<ShareDiscount | { error: ShareDiscountError } | null> {
  const gift = await findGift(p.businessId, p.code);
  if (gift) return { kind: "gift", amountCents: gift.amountCents, gift: { id: gift.id, code: gift.code } };
  const row = await findShareCode(p.businessId, p.code);
  if (!row) return null;
  const s = await activeShare(p.businessId);
  if (!s) return { error: "OFF" };
  const [sharer, me] = await Promise.all([
    prisma.user.findUnique({ where: { id: row.userId }, select: { name: true, email: true, phone: true } }),
    p.userId ? prisma.user.findUnique({ where: { id: p.userId }, select: { phone: true } }) : null,
  ]);
  const phone = p.phone ?? me?.phone ?? null;
  if (phoneTail(phone) && phoneTail(phone) === phoneTail(sharer?.phone)) return { error: "OWN_CODE" };
  if (p.userId === row.userId || (p.email && sharer && emailKey(sharer.email) === emailKey(p.email))) return { error: "OWN_CODE" };
  if (!(await newCustomer(p.businessId, p.userId, p.email, phone))) return { error: "NOT_NEW" };
  const split = splitFor(s, row.sharerPercent == null ? null : s.totalPercent - row.sharerPercent);
  return { kind: "friend", percent: split.friend, sharerPercent: split.sharer, code: { id: row.id, userId: row.userId, code: row.code }, sharerName: firstName(sharer?.name) };
}

/** "Lan N." — all a sharer and a friend ever see of each other. */
export function shortName(name: string | null | undefined) {
  const parts = (name ?? "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "";
  // Vietnamese names put the given name last.
  const given = parts[parts.length - 1];
  return parts.length > 1 ? `${given} ${parts[0][0].toUpperCase()}.` : given;
}
const firstName = (name: string | null | undefined) => shortName(name).split(" ")[0] ?? "";

/** After a booking with a friend's code: remember the friend and tell the sharer. */
export async function afterShareBooking(bookingId: string) {
  try {
    const b = await prisma.booking.findUnique({ where: { id: bookingId }, select: { id: true, businessId: true, customerId: true, shareCodeId: true, customer: { select: { name: true } } } });
    if (!b?.shareCodeId) return;
    await prisma.shareFriend.upsert({
      where: { businessId_friendUserId: { businessId: b.businessId, friendUserId: b.customerId } },
      create: { businessId: b.businessId, shareCodeId: b.shareCodeId, friendUserId: b.customerId, firstBookingId: b.id },
      update: { shareCodeId: b.shareCodeId, firstBookingId: b.id },
    });
    await sendShareMail({ kind: "booked", shareCodeId: b.shareCodeId, friend: shortName(b.customer.name) });
  } catch (err) {
    console.error("[share] after booking", err);
  }
}

/** A visit that has happened: marked done, or confirmed and over a while ago without a no-show. */
const happened = (now: Date) => ({
  OR: [{ status: "COMPLETED" as const }, { status: "CONFIRMED" as const, endsAt: { lt: new Date(now.getTime() - SETTLE_AFTER_HOURS * 3600_000) } }],
});

/** Gives sharers their points for friends' visits that have happened. Safe to run often. */
export async function settleShareRewards(businessId?: string) {
  const now = new Date();
  let given = 0;
  // First visits.
  const firsts = await prisma.booking.findMany({
    where: { ...(businessId ? { businessId } : {}), shareCodeId: { not: null }, shareRewardAt: null, ...happened(now) },
    select: { id: true, businessId: true, shareCodeId: true, shareSharerPercent: true, priceCents: true, sharePointsCents: true, customer: { select: { name: true } } },
    take: 500,
  });
  for (const b of firsts) {
    const code = await prisma.shareCode.findUnique({ where: { id: b.shareCodeId! }, select: { id: true, userId: true } });
    const cents = Math.round(((b.priceCents + (b.sharePointsCents ?? 0)) * (b.shareSharerPercent ?? 0)) / 100);
    if (await reward(b.id, code?.userId, b.businessId, cents, "FIRST")) {
      given++;
      await sendShareMail({ kind: "points", shareCodeId: code!.id, friend: shortName(b.customer.name), cents });
    }
  }
  // Later visits of friends, for the salon's months.
  const friends = await prisma.shareFriend.findMany({ where: businessId ? { businessId } : {}, take: 2000 });
  const settings = new Map<string, ShareSettings | null>();
  for (const f of friends) {
    if (!settings.has(f.businessId)) settings.set(f.businessId, await activeShare(f.businessId));
    const s = settings.get(f.businessId);
    if (!s || s.repeatPercent <= 0) continue;
    const first = await prisma.booking.findUnique({ where: { id: f.firstBookingId }, select: { status: true, startsAt: true, shareRewardAt: true } });
    if (!first?.shareRewardAt || first.status === "CANCELLED" || first.status === "NO_SHOW") continue;
    const until = new Date(first.startsAt);
    until.setMonth(until.getMonth() + s.repeatMonths);
    const later = await prisma.booking.findMany({
      where: { businessId: f.businessId, customerId: f.friendUserId, id: { not: f.firstBookingId }, shareRewardAt: null, startsAt: { gt: first.startsAt, lt: until }, ...happened(now) },
      select: { id: true, priceCents: true, sharePointsCents: true, customer: { select: { name: true } } },
    });
    const code = await prisma.shareCode.findUnique({ where: { id: f.shareCodeId }, select: { id: true, userId: true } });
    for (const b of later) {
      const cents = Math.round(((b.priceCents + (b.sharePointsCents ?? 0)) * s.repeatPercent) / 100);
      if (await reward(b.id, code?.userId, f.businessId, cents, "REPEAT")) {
        given++;
        await sendShareMail({ kind: "points", shareCodeId: code!.id, friend: shortName(b.customer.name), cents });
      }
    }
  }
  return given;
}

/** Claims the booking (so it is never paid twice) and books the points. */
async function reward(bookingId: string, userId: string | undefined, businessId: string, cents: number, kind: "FIRST" | "REPEAT") {
  return prisma.$transaction(async (tx) => {
    const claimed = await tx.booking.updateMany({ where: { id: bookingId, shareRewardAt: null }, data: { shareRewardAt: new Date() } });
    if (!claimed.count || !userId || cents <= 0) return false;
    await tx.sharePoint.create({ data: { businessId, userId, amountCents: cents, kind, bookingId } });
    return true;
  });
}

/** The code a visitor brings from a sharer's link (?r=<key>) or its cookie, while sharing is on here. */
export async function codeFromLink(businessId: string, key: string | null | undefined): Promise<string | null> {
  if (!key) return null;
  const row = await prisma.shareCode.findUnique({ where: { linkKey: key.slice(0, 16) }, select: { businessId: true, code: true } });
  if (!row || row.businessId !== businessId || !(await activeShare(businessId))) return null;
  return row.code;
}

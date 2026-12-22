import { randomInt } from "node:crypto";
import { Prisma } from "@prisma/client";
import { formatInTimeZone } from "date-fns-tz";
import { otherStaffExtras } from "@/lib/income";
import { prisma } from "@/lib/prisma";
import { businessWebsiteTier } from "@/lib/website-plan";
import { emailKey } from "@/lib/wheel/server";
import { MAX_RENAMES, OLD_CODE_DAYS, SETTLE_AFTER_HOURS, cleanShare, codeProblem, normalizeCode, phoneTail, shareStage, splitFor, type ShareSettings } from "@/lib/share/config";
import { GIFT_DESIGNS, GIFT_MESSAGE_MAX, giftLocale, isGiftCode } from "@/lib/share/gift-designs";
import { sendShareMail } from "@/lib/share/mail";
import { cleanTexts, type ShareTexts } from "@/lib/share/texts";

/** Share with friends, server side. See config.ts for the idea. Every amount is in the salon's
 * money, in cents; points never leave the salon. */

const ABC = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const random = (n: number) => Array.from({ length: n }, () => ABC[randomInt(ABC.length)]).join("");

/** One programme for all of an owner's branches (owner, 2026-12-22): the settings saved last at
 * any of them count at every one. */
export async function loadShare(businessId: string): Promise<ShareSettings> {
  const row = await prisma.shareProgram.findFirst({ where: { businessId: { in: await pointsBranchIds(businessId) } }, orderBy: [{ updatedAt: "desc" }, { businessId: "asc" }] });
  return { ...cleanShare(row), byReport: row?.byReport ?? (await usesReports(businessId)) };
}

/** Saves the settings for every branch. */
export async function saveShare(businessId: string, s: ShareSettings) {
  const ids = await pointsBranchIds(businessId);
  await prisma.$transaction(ids.map((id) => prisma.shareProgram.upsert({ where: { businessId: id }, create: { businessId: id, ...s }, update: s })));
}

/** Whether the owner approves income reports here: then points follow them unless the owner says otherwise. */
async function usesReports(businessId: string) {
  return !!(await prisma.staffIncomeReport.findFirst({ where: { businessId, status: "APPROVED", approvedAt: { gt: new Date(Date.now() - 60 * 86400_000) } }, select: { id: true } }));
}

/** A setting the branches share: this salon's own row, else another branch's. Saved at all of them. */
export async function sharedSetting(key: (businessId: string) => string, businessId: string) {
  const rows = await prisma.platformSetting.findMany({ where: { key: { in: (await pointsBranchIds(businessId)).map(key) } }, orderBy: { key: "asc" } });
  return rows.find((r) => r.key === key(businessId)) ?? rows[0] ?? null;
}
export async function saveSharedSetting(key: (businessId: string) => string, businessId: string, value: object) {
  const keys = (await pointsBranchIds(businessId)).map(key);
  if (!Object.keys(value).length) await prisma.platformSetting.deleteMany({ where: { key: { in: keys } } });
  else await prisma.$transaction(keys.map((k) => prisma.platformSetting.upsert({ where: { key: k }, update: { value: JSON.stringify(value) }, create: { key: k, value: JSON.stringify(value) } })));
}

/** The salon's own words for what clients send to friends. Kept with the platform settings, one row per salon. */
const textsKey = (businessId: string) => `shareTexts:${businessId}`;

export async function loadShareTexts(businessId: string): Promise<ShareTexts> {
  const row = await sharedSetting(textsKey, businessId);
  try {
    return row ? cleanTexts(JSON.parse(row.value)) : {};
  } catch {
    return {};
  }
}

export async function saveShareTexts(businessId: string, raw: unknown): Promise<ShareTexts> {
  const texts = cleanTexts(raw);
  await saveSharedSetting(textsKey, businessId, texts);
  return texts;
}

export type ShareWho = { userId?: string | null; email?: string | null };
export type OpenShare = ShareSettings & { isTrial: boolean };

const dayIn = (at: Date, timezone: string) => formatInTimeZone(at, timezone, "yyyy-MM-dd");

/** The settings while this person can use them: open to everyone, or a trial they are part of
 * (the owner and the emails the owner listed). Without `who`, only when open to everyone. */
export async function activeShare(businessId: string, who?: ShareWho): Promise<OpenShare | null> {
  const [s, b] = await Promise.all([
    loadShare(businessId),
    prisma.business.findUnique({ where: { id: businessId }, select: { isDemo: true, status: true, timezone: true, ownerId: true, landingPage: { select: { published: true } } } }),
  ]);
  // Links lead to the salon's VaraaAi website, so it must be published.
  if (!b || b.isDemo || b.status !== "APPROVED" || !b.landingPage?.published) return null;
  const stage = shareStage(s, dayIn(new Date(), b.timezone));
  if (stage === "OFF") return null;
  if (stage !== "OPEN" && !(await isTester(s, b.ownerId, who))) return null;
  return (await businessWebsiteTier(businessId)) === "FREE" ? null : { ...s, isTrial: stage !== "OPEN" };
}

async function isTester(s: ShareSettings, ownerId: string, who?: ShareWho) {
  if (!who) return false;
  if (who.userId && who.userId === ownerId) return true;
  const email = who.email ?? (who.userId ? (await prisma.user.findUnique({ where: { id: who.userId }, select: { email: true } }))?.email : null);
  return !!email && s.testers.some((t) => emailKey(t) === emailKey(email));
}

const taken = async (code: string) =>
  !!(await prisma.shareCode.findFirst({ where: { OR: [{ code }, { oldCode: code }] }, select: { id: true } })) ||
  !!(await prisma.shareGift.findUnique({ where: { code }, select: { id: true } })) ||
  !!(await prisma.giftCardPurchase.findUnique({ where: { code }, select: { id: true } }));

/** A customer's codes at this salon and its branches, the one they use first. (Those who shared
 * before the branches had one programme have several; all of them keep working.) */
export const shareCodesOf = async (businessId: string, userId: string) =>
  prisma.shareCode.findMany({ where: { userId, businessId: { in: await pointsBranchIds(businessId) } }, orderBy: [{ clicks: "desc" }, { createdAt: "asc" }] });

/** The customer's one code for all the branches, made the first time: their first name and two digits (LAN27). */
export async function ensureShareCode(businessId: string, userId: string) {
  const had = (await shareCodesOf(businessId, userId))[0];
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

/** A code or link key typed or followed at this salon: its own, or one from another branch of the
 * same owner. The terms are always those of the salon the code is from (its home). */
export async function findShareCode(businessId: string, raw: string) {
  const code = normalizeCode(raw);
  if (code.length < 4) return null;
  const row = await prisma.shareCode.findFirst({ where: { businessId: { in: await pointsBranchIds(businessId) }, OR: [{ code }, { oldCode: code }, { linkKey: raw.trim() }] } });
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

/** The point rows that count. Points from an income report count while it is approved. Spent points come back when their booking is cancelled; points
 * earned from a friend's visit go away when that visit turns out cancelled or a no-show (and
 * return if the salon corrects it). */
export async function livePoints<T extends { kind: string; bookingId: string | null; byReport: boolean }>(rows: T[], db: Db = prisma): Promise<T[]> {
  const ids = [...new Set(rows.flatMap((r) => (r.bookingId ? [r.bookingId] : [])))];
  if (!ids.length) return rows;
  const reported = [...new Set(rows.flatMap((r) => (r.byReport && r.bookingId ? [r.bookingId] : [])))];
  const approved = new Set(reported.length ? (await db.staffIncomeReport.findMany({ where: { bookingId: { in: reported }, status: "APPROVED" }, select: { bookingId: true } })).map((x) => x.bookingId) : []);
  const status = new Map((await db.booking.findMany({ where: { id: { in: ids } }, select: { id: true, status: true } })).map((b) => [b.id, b.status]));
  return rows.filter((r) => {
    if (!r.bookingId) return true;
    const st = status.get(r.bookingId);
    if (r.kind === "SPENT") return !!st && st !== "CANCELLED";
    if (r.byReport && !approved.has(r.bookingId)) return false;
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

/** Which points this customer uses here: what this salon itself is at (TRIAL while they are testing,
 * REAL when open); if it has no sharing, what its other branches are at. The two never mix. */
export async function pointsPurse(businessId: string, userId: string): Promise<"TRIAL" | "REAL" | null> {
  const here = await activeShare(businessId, { userId });
  if (here) return here.isTrial ? "TRIAL" : "REAL";
  let trial = false;
  for (const id of await pointsBranchIds(businessId)) {
    const s = id === businessId ? null : await activeShare(id, { userId });
    if (s && !s.isTrial) return "REAL";
    trial ||= !!s;
  }
  return trial ? "TRIAL" : null;
}

export async function shareBalance(businessId: string, userId: string, trial = false, db: Db = prisma): Promise<number> {
  const rows = await db.sharePoint.findMany({ where: { businessId: { in: await pointsBranchIds(businessId) }, userId, trial }, select: { amountCents: true, kind: true, bookingId: true, byReport: true } });
  return (await livePoints(rows, db)).reduce((n, r) => n + r.amountCents, 0);
}

/** What is left of a gift: a card can pay for several visits, and gets its money back when one
 * of them is cancelled. */
export async function giftLeft(gift: { id: string; amountCents: number }, db: Db = prisma): Promise<number> {
  const used = await db.booking.findMany({ where: { shareGiftId: gift.id, ...LIVE }, select: { shareDiscountCents: true } });
  return Math.max(0, gift.amountCents - used.reduce((n, b) => n + (b.shareDiscountCents ?? 0), 0));
}

/** A gift of points with money left on it, from this salon or another of its branches. */
export async function findGift(businessId: string, raw: string) {
  const gift = await prisma.shareGift.findUnique({ where: { code: normalizeCode(raw) } });
  if (!gift || gift.cancelledAt) return null;
  if (gift.businessId !== businessId && !(await pointsBranchIds(businessId)).includes(gift.businessId)) return null;
  const left = await giftLeft(gift);
  return left > 0 ? { ...gift, left } : null;
}

const line = (s: string, max: number) => s.replace(/\s+/g, " ").trim().slice(0, max).trim() || null;

/** Points made into a gift code for someone else, taken from the balance at once. */
export async function makeGift(businessId: string, userId: string, amountCents: number, card: { toName: string; fromName: string; message: string; design: string; locale: string }, trial = false) {
  if (!Number.isInteger(amountCents) || amountCents < 1) return { ok: false as const, error: "AMOUNT" };
  for (let i = 0; i < 10; i++) {
    const code = `QUA${random(8)}`;
    if (await taken(code)) continue;
    const gift = await prisma.$transaction(async (tx) => {
      await lockPoints(tx, userId);
      if (amountCents > (await shareBalance(businessId, userId, trial, tx))) return null;
      const g = await tx.shareGift.create({ data: { businessId, fromUserId: userId, code, amountCents, trial, toName: line(card.toName, 80), fromName: line(card.fromName, 80), message: line(card.message, GIFT_MESSAGE_MAX), design: GIFT_DESIGNS.some((d) => d.id === card.design) ? card.design : null, locale: giftLocale(card.locale) } });
      await tx.sharePoint.create({ data: { businessId, userId, amountCents: -amountCents, kind: "GIFT", giftId: g.id, trial } });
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
    await tx.sharePoint.create({ data: { businessId: gift.businessId, userId, amountCents: gift.amountCents, kind: "GIFT_BACK", giftId: gift.id, trial: gift.trial } });
    return true;
  });
}

/** Locks the gift and tells what is left on it: for a transaction that spends from it. */
async function lockedGiftLeft(tx: Prisma.TransactionClient, giftId: string) {
  await lockGift(tx, giftId);
  const gift = await tx.shareGift.findUnique({ where: { id: giftId }, select: { id: true, amountCents: true, cancelledAt: true } });
  return gift && !gift.cancelledAt ? giftLeft(gift, tx) : 0;
}

/** Locks the gift and tells whether nothing of it has been used: only then can it be taken back. */
async function giftUnused(tx: Prisma.TransactionClient, giftId: string) {
  await lockGift(tx, giftId);
  const gift = await tx.shareGift.findUnique({ where: { id: giftId }, select: { cancelledAt: true } });
  return !!gift && !gift.cancelledAt && !(await tx.booking.findFirst({ where: { shareGiftId: giftId, ...LIVE }, select: { id: true } }));
}

/** First thing in the transaction that makes a booking: locks what it uses from sharing and
 * checks it is all still there. Throws SHARE_POINTS, SHARE_GIFT or SHARE_NOT_NEW. `friend`: with a
 * real (not trial) friend's code; `trial`: which points are spent. */
export async function claimShare(tx: Prisma.TransactionClient, p: { businessId: string; customerId: string; pointsCents: number; giftId: string | null; giftCents: number; friend: boolean; trial: boolean }) {
  if (p.pointsCents <= 0 && !p.giftId && !p.friend) return;
  await lockPoints(tx, p.customerId);
  if (p.giftId && (await lockedGiftLeft(tx, p.giftId)) < Math.max(1, p.giftCents)) throw new Error("SHARE_GIFT");
  if (p.pointsCents > 0 && (await shareBalance(p.businessId, p.customerId, p.trial, tx)) < p.pointsCents) throw new Error("SHARE_POINTS");
  if (p.friend && (await tx.booking.findFirst({ where: { businessId: { in: await pointsBranchIds(p.businessId) }, customerId: p.customerId, shareTrial: false, ...LIVE }, select: { id: true } }))) throw new Error("SHARE_NOT_NEW");
}

/** A phone column's last 8 digits: phones are stored as typed. */
const tailOf = (column: Prisma.Sql) => Prisma.sql`RIGHT(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(REPLACE(${column}, ' ', ''), '-', ''), '(', ''), ')', ''), '.', ''), '/', ''), 8)`;

/** Someone none of the owner's salons knows, by account, email or phone: no booking (cancelled
 * ones aside), not in the salon's own contact list, no loyalty card. The salon's own bookings
 * are often on a second account with only a phone. */
async function newCustomer(businessId: string, userId: string | null, email: string | null, phone: string | null) {
  const ids = await pointsBranchIds(businessId);
  if (!ids.length) return true;
  const at = { businessId: { in: ids } };
  const mail = email?.trim().toLowerCase() || null;
  const tail = phoneTail(phone);
  const or = [...(userId ? [{ customerId: userId }] : []), ...(mail ? [{ customer: { email: mail } }] : [])];
  if (or.length && (await prisma.booking.findFirst({ where: { ...at, OR: or, shareTrial: false, ...LIVE }, select: { id: true } }))) return false;
  if (mail && (await prisma.marketingContact.findFirst({ where: { ...at, email: mail }, select: { id: true } }))) return false;
  if (tail) {
    const same = await prisma.$queryRaw<{ id: string }[]>`
      SELECT b.id FROM Booking b JOIN User u ON u.id = b.customerId
      WHERE b.businessId IN (${Prisma.join(ids)}) AND b.status <> 'CANCELLED' AND b.shareTrial = 0 AND ${tailOf(Prisma.sql`u.phone`)} = ${tail}
      LIMIT 1`;
    if (same.length) return false;
    const listed = await prisma.$queryRaw<{ id: string }[]>`
      SELECT c.id FROM MarketingContact c WHERE c.businessId IN (${Prisma.join(ids)}) AND ${tailOf(Prisma.sql`c.phone`)} = ${tail} LIMIT 1`;
    if (listed.length) return false;
  }
  const byPhone = tail
    ? await prisma.$queryRaw<{ id: string }[]>`SELECT c.id FROM LoyaltyCard c WHERE c.businessId IN (${Prisma.join(ids)}) AND ${tailOf(Prisma.sql`c.customerPhone`)} = ${tail}`
    : [];
  const holder = [...(mail ? [{ customerEmail: mail }, { extraEmails: { some: { email: mail } } }] : []), ...(byPhone.length ? [{ id: { in: byPhone.map((c) => c.id) } }] : [])];
  const cards = holder.length ? await prisma.loyaltyCard.findMany({ where: { ...at, OR: holder }, select: { totalScans: true, createdAt: true } }) : [];
  if (!cards.length) return true;
  // A salon may give a card with every booking. One that came with a booking they then cancelled,
  // and was never used, doesn't make them a client.
  const first = or.length ? await prisma.booking.findFirst({ where: { ...at, OR: or }, orderBy: { createdAt: "asc" }, select: { createdAt: true } }) : null;
  return !!first && cards.every((c) => c.totalScans === 0 && c.createdAt >= first.createdAt);
}

export type ShareDiscount =
  | { kind: "friend"; trial: boolean; percent: number; sharerPercent: number; code: { id: string; userId: string; code: string }; sharerName: string }
  | { kind: "gift"; amountCents: number; gift: { id: string; code: string; trial: boolean } };
export type ShareDiscountError = "NOT_NEW" | "OWN_CODE" | "OFF" | "TRIAL";

/** What a typed code gives this customer here: a friend's percent off or a gift of points. */
export async function resolveShareDiscount(p: { businessId: string; code: string; userId: string | null; email: string | null; phone?: string | null }): Promise<ShareDiscount | { error: ShareDiscountError } | null> {
  const gift = await findGift(p.businessId, p.code);
  const who = { userId: p.userId, email: p.email };
  // Nobody known yet (not signed in, email not typed): shown as it would be; checked again when booking.
  const unknown = !p.userId && !p.email;
  if (gift) {
    if (gift.trial && !unknown && !(await activeShare(gift.businessId, who))?.isTrial) return { error: "TRIAL" };
    return { kind: "gift", amountCents: gift.left, gift: { id: gift.id, code: gift.code, trial: gift.trial } };
  }
  const row = await findShareCode(p.businessId, p.code);
  if (!row) return null;
  const s = await activeShare(row.businessId, unknown ? { userId: row.userId } : who);
  if (!s) return { error: (await activeShare(row.businessId, { userId: row.userId })) ? "TRIAL" : "OFF" };
  const [sharer, me] = await Promise.all([
    prisma.user.findUnique({ where: { id: row.userId }, select: { name: true, email: true, phone: true } }),
    p.userId ? prisma.user.findUnique({ where: { id: p.userId }, select: { phone: true } }) : null,
  ]);
  const phone = p.phone ?? me?.phone ?? null;
  // In a trial the owner may well test with a second account and their own phone.
  if (!s.isTrial && phoneTail(phone) && phoneTail(phone) === phoneTail(sharer?.phone)) return { error: "OWN_CODE" };
  if (p.userId === row.userId || (p.email && sharer && emailKey(sharer.email) === emailKey(p.email))) return { error: "OWN_CODE" };
  if (!s.isTrial && !(await newCustomer(p.businessId, p.userId, p.email, phone))) return { error: "NOT_NEW" };
  const split = splitFor(s, row.sharerPercent == null ? null : s.totalPercent - row.sharerPercent);
  return { kind: "friend", trial: s.isTrial, percent: split.friend, sharerPercent: split.sharer, code: { id: row.id, userId: row.userId, code: row.code }, sharerName: firstName(sharer?.name) };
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
    const b = await prisma.booking.findUnique({ where: { id: bookingId }, select: { id: true, businessId: true, customerId: true, shareCodeId: true, shareTrial: true, customer: { select: { name: true } } } });
    if (!b?.shareCodeId) return;
    // A trial friend isn't kept: they can still become a real one later.
    if (!b.shareTrial) await prisma.shareFriend.upsert({
      where: { businessId_friendUserId: { businessId: b.businessId, friendUserId: b.customerId } },
      create: { businessId: b.businessId, shareCodeId: b.shareCodeId, friendUserId: b.customerId, firstBookingId: b.id },
      update: { shareCodeId: b.shareCodeId, firstBookingId: b.id },
    });
    await sendShareMail({ kind: "booked", shareCodeId: b.shareCodeId, friend: shortName(b.customer.name), trial: b.shareTrial });
  } catch (err) {
    console.error("[share] after booking", err);
  }
}

const VISIT = {
  id: true, businessId: true, customerId: true, staffId: true, status: true, startsAt: true, endsAt: true, priceCents: true,
  sharePointsCents: true, shareCodeId: true, shareSharerPercent: true,
  customer: { select: { name: true } },
  extraServices: { select: { id: true, staffId: true, priceCents: true } },
} satisfies Prisma.BookingSelect;
type Visit = Prisma.BookingGetPayload<{ select: typeof VISIT }>;

/** Real visits that are over (or marked done) and not cancelled or missed. */
const over = (now: Date) => ({
  shareTrial: false,
  shareRewardAt: null,
  OR: [{ status: "COMPLETED" as const }, { status: "CONFIRMED" as const, endsAt: { lt: now } }],
});

/** What the owner has approved as taken for the visit, tips left out, or null while the report
 * of anyone who worked on it is still missing or waiting. */
async function reportedCents(b: Pick<Visit, "id" | "staffId" | "extraServices">): Promise<number | null> {
  const extras = otherStaffExtras(b, b.extraServices).map((x) => x.id);
  const rows = await prisma.staffIncomeReport.findMany({ where: { status: "APPROVED", OR: [{ bookingId: b.id }, { extraServiceId: { in: extras } }] }, select: { bookingId: true, extraServiceId: true, totalCents: true } });
  if (!rows.some((r) => r.bookingId === b.id) || extras.some((id) => !rows.some((r) => r.extraServiceId === id))) return null;
  return rows.reduce((n, r) => n + r.totalCents, 0);
}

type Rules = ShareSettings & { timezone: string; open: boolean };
async function rulesOf(businessId: string): Promise<Rules> {
  const [s, b, open] = await Promise.all([loadShare(businessId), prisma.business.findUnique({ where: { id: businessId }, select: { timezone: true } }), activeShare(businessId)]);
  return { ...s, timezone: b?.timezone ?? "UTC", open: !!open };
}

/** The money a visit earns points on, or null while it doesn't count (yet). */
async function countedCents(b: Visit, s: Rules, now: Date): Promise<number | null> {
  if (s.startsOn && dayIn(b.startsAt, s.timezone) < s.startsOn) return null;
  if (s.byReport) return reportedCents(b);
  if (b.status !== "COMPLETED" && b.endsAt.getTime() > now.getTime() - SETTLE_AFTER_HOURS * 3600_000) return null;
  return b.priceCents + (b.sharePointsCents ?? 0);
}

/** Friends' later visits, at any of the branches, that could earn the sharer points within the
 * months of the code's own salon. */
async function repeatVisits(f: { businessId: string; friendUserId: string; firstBookingId: string }, s: Rules, now: Date): Promise<Visit[]> {
  if (!s.open || s.repeatPercent <= 0) return [];
  const first = await prisma.booking.findUnique({ where: { id: f.firstBookingId }, select: { status: true, startsAt: true, shareRewardAt: true } });
  if (!first?.shareRewardAt || first.status === "CANCELLED" || first.status === "NO_SHOW") return [];
  const until = new Date(first.startsAt);
  until.setMonth(until.getMonth() + s.repeatMonths);
  return prisma.booking.findMany({ where: { businessId: { in: await pointsBranchIds(f.businessId) }, customerId: f.friendUserId, id: { not: f.firstBookingId }, startsAt: { gt: first.startsAt, lt: until }, ...over(now) }, select: VISIT });
}

/** The terms a friend's visit follows: those of the salon the code is from, wherever they went. */
function codeRules() {
  const cache = new Map<string, Rules>();
  const rules = async (id: string) => {
    if (!cache.has(id)) cache.set(id, await rulesOf(id));
    return cache.get(id)!;
  };
  return async (shareCodeId: string) => {
    const code = await prisma.shareCode.findUnique({ where: { id: shareCodeId }, select: { id: true, userId: true, businessId: true } });
    return code && { code, s: await rules(code.businessId) };
  };
}

/** Gives sharers their points for friends' visits that count, at this salon and its branches (or
 * everywhere). Points are booked at the code's own salon. Safe to run often. */
export async function settleShareRewards(businessId?: string) {
  const now = new Date();
  let given = 0;
  const where = businessId ? { businessId: { in: await pointsBranchIds(businessId) } } : {};
  const rulesFor = codeRules();
  type Home = NonNullable<Awaited<ReturnType<typeof rulesFor>>>;
  const give = async (b: Visit, { code, s }: Home, percent: number, kind: "FIRST" | "REPEAT") => {
    const counted = await countedCents(b, s, now);
    if (counted === null) return;
    const cents = Math.round((counted * percent) / 100);
    if (await reward(b.id, code.userId, code.businessId, cents, kind, { byReport: s.byReport })) {
      given++;
      await sendShareMail({ kind: "points", shareCodeId: code.id, friend: shortName(b.customer.name), cents });
    }
  };
  // First visits, newest first: old ones nobody ever reports must not hold up the others.
  const firsts = await prisma.booking.findMany({ where: { ...where, shareCodeId: { not: null }, ...over(now) }, select: VISIT, orderBy: { startsAt: "desc" }, take: 1000 });
  for (const b of firsts) {
    const home = await rulesFor(b.shareCodeId!);
    if (home) await give(b, home, b.shareSharerPercent ?? 0, "FIRST");
  }
  // Later visits of friends, for the salon's months.
  const friends = await prisma.shareFriend.findMany({ where, orderBy: { createdAt: "desc" }, take: 2000 });
  for (const f of friends) {
    const home = await rulesFor(f.shareCodeId);
    if (home) for (const b of await repeatVisits(f, home.s, now)) await give(b, home, home.s.repeatPercent, "REPEAT");
  }
  return given;
}

/** Friends' visits to this salon that are over but give no points yet because their income report is missing or
 * not approved: for the owner to chase. */
export async function visitsAwaitingReport(businessId: string) {
  const rulesFor = codeRules();
  const now = new Date();
  const [firsts, friends] = await Promise.all([
    prisma.booking.findMany({ where: { businessId, shareCodeId: { not: null }, ...over(now) }, select: VISIT, orderBy: { startsAt: "desc" }, take: 100 }),
    prisma.shareFriend.findMany({ where: { businessId: { in: await pointsBranchIds(businessId) } }, orderBy: { createdAt: "desc" }, take: 300 }),
  ]);
  const visits: Visit[] = [];
  const waits = (b: Visit, s: Rules) => b.businessId === businessId && s.byReport && !(s.startsOn && dayIn(b.startsAt, s.timezone) < s.startsOn);
  for (const b of firsts) {
    const home = await rulesFor(b.shareCodeId!);
    if (home && waits(b, home.s)) visits.push(b);
  }
  for (const f of friends) {
    const home = await rulesFor(f.shareCodeId);
    if (home) visits.push(...(await repeatVisits(f, home.s, now)).filter((b) => waits(b, home.s)));
  }
  const seen = new Set<string>();
  const list = visits.filter((b) => !seen.has(b.id) && seen.add(b.id));
  const ids = list.map((b) => b.id);
  const [reports, more] = await Promise.all([
    prisma.staffIncomeReport.findMany({ where: { bookingId: { in: ids } }, select: { bookingId: true, status: true } }),
    prisma.booking.findMany({ where: { id: { in: ids } }, select: { id: true, service: { select: { name: true } }, staff: { select: { name: true } } } }),
  ]);
  return list
    .sort((x, y) => y.startsAt.getTime() - x.startsAt.getTime())
    .map((b) => {
      const about = more.find((m) => m.id === b.id);
      return { id: b.id, startsAt: b.startsAt, friend: shortName(b.customer.name), service: about?.service.name ?? "", staff: about?.staff?.name ?? "", report: reports.find((r) => r.bookingId === b.id)?.status ?? null };
    });
}

/** After the owner approves, sends back or corrects an income report: the points of that visit
 * are given, or follow the corrected amount. (While it isn't approved, livePoints leaves them out.) */
export async function syncReportPoints(reportId: string) {
  try {
    const report = await prisma.staffIncomeReport.findUnique({ where: { id: reportId }, select: { businessId: true, bookingId: true, extraServiceId: true } });
    if (!report) return;
    const bookingId = report.bookingId ?? (report.extraServiceId ? (await prisma.bookingExtraService.findUnique({ where: { id: report.extraServiceId }, select: { bookingId: true } }))?.bookingId : null);
    if (!bookingId) return;
    const row = await prisma.sharePoint.findFirst({ where: { bookingId, byReport: true, trial: false, kind: { in: ["FIRST", "REPEAT"] } } });
    if (!row) {
      // Only salons where someone shares have anything to settle.
      if (await prisma.shareCode.findFirst({ where: { businessId: { in: await pointsBranchIds(report.businessId) } }, select: { id: true } })) await settleShareRewards(report.businessId);
      return;
    }
    const b = await prisma.booking.findUnique({ where: { id: bookingId }, select: VISIT });
    const counted = b && (await reportedCents(b));
    if (!b || counted === null) return;
    const percent = row.kind === "FIRST" ? (b.shareSharerPercent ?? 0) : (await loadShare(row.businessId)).repeatPercent;
    const cents = Math.round((counted * percent) / 100);
    if (cents !== row.amountCents) await prisma.sharePoint.update({ where: { id: row.id }, data: { amountCents: cents } });
  } catch (err) {
    console.error("[share] report", reportId, err);
  }
}

/** Trial: "the friend has been", pressed by the owner. No income report is needed for a test. */
export async function giveTrialPoints(businessId: string, bookingId: string): Promise<boolean> {
  const b = await prisma.booking.findFirst({ where: { id: bookingId, shareTrial: true, shareCodeId: { not: null }, status: { notIn: ["CANCELLED", "NO_SHOW"] } }, select: VISIT });
  if (!b) return false;
  const code = await prisma.shareCode.findUnique({ where: { id: b.shareCodeId! }, select: { id: true, userId: true, businessId: true } });
  // Pressed at any of the owner's branches.
  if (!code || !(await pointsBranchIds(businessId)).includes(code.businessId)) return false;
  const cents = Math.round(((b.priceCents + (b.sharePointsCents ?? 0)) * (b.shareSharerPercent ?? 0)) / 100);
  if (!(await reward(b.id, code.userId, code.businessId, cents, "FIRST", { trial: true }))) return false;
  await sendShareMail({ kind: "points", shareCodeId: code.id, friend: shortName(b.customer.name), cents, trial: true });
  return true;
}

/** Opening to everyone: the test points and gift codes go. (Real balances never counted them.) */
export async function clearTrial(businessId: string) {
  // Test points spent at a branch are filed there; a branch still in its own trial keeps its own.
  const ids: string[] = [];
  for (const id of await pointsBranchIds(businessId)) if (id === businessId || !(await loadShare(id)).trial) ids.push(id);
  const where = { businessId: { in: ids }, trial: true };
  await prisma.$transaction([prisma.sharePoint.deleteMany({ where }), prisma.shareGift.deleteMany({ where })]);
}

/** Claims the booking (so it is never paid twice) and books the points. */
async function reward(bookingId: string, userId: string | undefined, businessId: string, cents: number, kind: "FIRST" | "REPEAT", how: { byReport?: boolean; trial?: boolean }) {
  return prisma.$transaction(async (tx) => {
    const claimed = await tx.booking.updateMany({ where: { id: bookingId, shareRewardAt: null }, data: { shareRewardAt: new Date() } });
    if (!claimed.count || !userId || cents <= 0) return false;
    await tx.sharePoint.create({ data: { businessId, userId, amountCents: cents, kind, bookingId, byReport: !!how.byReport, trial: !!how.trial } });
    return true;
  });
}

/** The code a visitor brings from a sharer's link (?r=<key>) or its cookie, while sharing is on here. */
export async function codeFromLink(businessId: string, key: string | null | undefined): Promise<string | null> {
  if (!key) return null;
  // A gift card's QR code brings its own code.
  if (isGiftCode(key)) return (await findGift(businessId, key)) ? key : null;
  const row = await prisma.shareCode.findUnique({ where: { linkKey: key.slice(0, 16) }, select: { businessId: true, code: true, userId: true } });
  // In a trial the link works for whoever a tester sends it to; booking then checks who they are.
  if (!row || !(await pointsBranchIds(businessId)).includes(row.businessId) || !(await activeShare(row.businessId, { userId: row.userId }))) return null;
  return row.code;
}

import { createHash, createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { after } from "next/server";
import type { WheelPlayer, WheelSpin } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { SITE_URL } from "@/lib/email/ui";
import { sendMail } from "@/lib/mailer";
import { pick } from "@/lib/academy/types";
import { cleanWheel, helsinkiDay, pickPrize, wheelRunning, type Prize, type WheelConfig } from "@/lib/wheel/config";
import { wheelInviteEmail, wheelPrizeEmail } from "@/lib/wheel/emails";

/** The lucky wheel on the server: settings, entries, drawing a prize, counting
 * friends and the TOP list. Every draw happens here; the browser only shows
 * what was drawn. */

const KEY = "luckyWheel";
let cache: { at: number; value: WheelConfig } | null = null;

export async function getWheel(fresh = false): Promise<WheelConfig> {
  if (!fresh && cache && Date.now() - cache.at < 30_000) return cache.value;
  let value = cleanWheel(null);
  try {
    const row = await prisma.platformSetting.findUnique({ where: { key: KEY } });
    if (row) value = cleanWheel(JSON.parse(row.value));
  } catch (err) {
    // Without its settings the wheel stays off.
    console.error("[wheel] settings", err);
  }
  cache = { at: Date.now(), value };
  return value;
}

export async function saveWheel(value: WheelConfig) {
  const json = JSON.stringify(value);
  await prisma.platformSetting.upsert({ where: { key: KEY }, update: { value: json }, create: { key: KEY, value: json } });
  cache = { at: Date.now(), value };
}

/** The settings when the wheel may be used by this visitor: it is running, or an admin is trying it. */
export async function openWheel(): Promise<{ config: WheelConfig; preview: boolean } | null> {
  const config = await getWheel();
  if (wheelRunning(config)) return { config, preview: false };
  return (await requireAdmin()) ? { config, preview: true } : null;
}

const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
export const randomCode = (n: number) => Array.from({ length: n }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");

/** One mailbox, one entry: no +tag, and no dots for Gmail. */
export function emailKey(email: string) {
  const [local, domain = ""] = email.trim().toLowerCase().split("@");
  const host = domain === "googlemail.com" ? "gmail.com" : domain;
  const base = local.split("+")[0];
  return `${host === "gmail.com" ? base.replace(/\./g, "") : base}@${host}`;
}

export const ipHash = (ip: string) => createHash("sha256").update(`${process.env.APP_SECRET ?? ""}:wheel:${ip}`).digest("hex").slice(0, 40);

export const wheelLocale = (l: unknown) => (l === "vi" || l === "fi" ? l : "en");
const path = (locale: string, p: string) => `${SITE_URL}${locale === "vi" ? "" : `/${locale}`}${p}`;
/** The link a person shares. */
export const inviteUrl = (p: Pick<WheelPlayer, "refCode" | "locale">) => path(p.locale, `/qua/${p.refCode}`);
/** Only in links we email: shows that the person can read that mailbox. The browser that spun never gets it. */
const mailProof = (token: string) => createHmac("sha256", process.env.APP_SECRET || process.env.AUTH_SECRET || "").update(`wheel-mail:${token}`).digest("hex").slice(0, 24);
/** The person's own page, for emails. The key is after the #, so it never reaches logs or statistics. */
export const playerUrl = (p: Pick<WheelPlayer, "token" | "locale">) => path(p.locale, `/vong-quay#k=${p.token}&m=${mailProof(p.token)}`);

/** The person came from a link in their email: the address is theirs, and their spin now counts for the friend who invited them. */
export async function confirmByMail(token: string, proof: string) {
  const want = Buffer.from(mailProof(token));
  const got = Buffer.from(proof);
  if (want.length !== got.length || !timingSafeEqual(want, got)) return;
  const first = await prisma.wheelPlayer.updateMany({ where: { token, blocked: false, confirmedAt: null }, data: { confirmedAt: new Date() } });
  if (!first.count) return;
  const player = await prisma.wheelPlayer.findUnique({ where: { token } });
  if (player?.playedAt) await countReferral(player, await getWheel()).catch((err) => console.error("[wheel] referral", err));
}
export const unsubscribeUrl = (p: Pick<WheelPlayer, "token">) => `${SITE_URL}/api/wheel/unsubscribe?k=${p.token}`;
/** Where a prize code is used. */
export const rewardUrl = (locale: string, kind: string, code: string) => (kind === "pro" ? path(locale, "/business/dashboard/website") : path(locale, `/academy/khoa-hoc-cua-toi?ma=${encodeURIComponent(code)}`));

const day = 864e5;

/** Makes the code a prize is claimed with. */
async function rewardFor(prize: Pick<Prize, "kind" | "value">, ref: string): Promise<string | null> {
  if (prize.kind === "course" || prize.kind === "coupon") {
    const code = `QUA-${randomCode(8)}`;
    await prisma.courseCode.create({
      data: { code, courseId: "any", percentOff: prize.kind === "coupon" ? prize.value : 100, expiresAt: new Date(Date.now() + (prize.kind === "coupon" ? 30 : 90) * day), note: "Vòng quay", sourceRef: ref },
    });
    return code;
  }
  if (prize.kind === "pro") {
    const code = `PRO-${randomCode(8)}`;
    await prisma.websiteGiftCode.create({ data: { code, months: prize.value, maxUses: 1, expiresAt: new Date(Date.now() + 90 * day), note: "Vòng quay" } });
    // A year of Pro comes with all the courses: the same code opens them in the Academy.
    if (prize.value >= 12) await prisma.courseCode.create({ data: { code, courseId: "all", expiresAt: new Date(Date.now() + 90 * day), note: "Vòng quay, kèm Pro 1 năm", sourceRef: ref } });
    return code;
  }
  return null;
}

/** A study card: one course of your choice, or all of them, for a year. */
export async function studyCard(kind: "one" | "all", ref: string, note: string) {
  const had = await prisma.courseCode.findUnique({ where: { sourceRef: ref } });
  if (had) return had;
  return prisma.courseCode.create({ data: { code: `THE-${randomCode(8)}`, courseId: kind === "all" ? "all" : "any", months: 12, expiresAt: new Date(Date.now() + 180 * day), note, sourceRef: ref } });
}

export type SpinResult = { ok: true; spin: WheelSpin; again: boolean } | { ok: false; error: "NOT_FOUND" | "NO_SPINS" | "ERROR" };

/** One turn of the wheel for the person holding `token`. */
export async function spinWheel(token: string, config: WheelConfig): Promise<SpinResult> {
  const player = await prisma.wheelPlayer.findUnique({ where: { token }, include: { spins: { select: { kind: true } } } });
  if (!player || player.blocked) return { ok: false, error: "NOT_FOUND" };
  const now = new Date();
  // Taking the turn first means two taps at once can never draw twice.
  const took = await prisma.wheelPlayer.updateMany({ where: { id: player.id, blocked: false, spinsLeft: { gt: 0 } }, data: { spinsLeft: { decrement: 1 } } });
  if (!took.count) return { ok: false, error: "NO_SPINS" };

  let prize: Prize | null = null;
  try {
    // "Spin again" once at most.
    const usedAgain = player.spins.some((s) => s.kind === "again");
    let left = config.prizes.filter((p) => p.on && p.odds > 0 && !(usedAgain && p.kind === "again"));
    while (left.length) {
      const p = pickPrize(left, randomInt(2 ** 32) / 2 ** 32);
      if (!p) break;
      if (p.stock === null) {
        prize = p;
        break;
      }
      await prisma.wheelPrizeCount.createMany({ data: [{ prizeId: p.id }], skipDuplicates: true });
      const got = await prisma.wheelPrizeCount.updateMany({ where: { prizeId: p.id, won: { lt: p.stock } }, data: { won: { increment: 1 } } });
      if (got.count) {
        prize = p;
        break;
      }
      left = left.filter((x) => x.id !== p.id);
    }
    if (!prize) throw new Error("no prize left");

    const again = prize.kind === "again";
    const rewardCode = await rewardFor(prize, `spin:${player.id}:${randomCode(8)}`);
    const [spin] = await prisma.$transaction([
      prisma.wheelSpin.create({ data: { playerId: player.id, prizeId: prize.id, kind: prize.kind, name: pick(prize.name, player.locale), valueCents: prize.kind === "cash" ? prize.value * 100 : 0, rewardCode } }),
      prisma.wheelPlayer.update({ where: { id: player.id }, data: { playedAt: now, ...(again ? { spinsLeft: { increment: 1 } } : {}) } }),
    ]);
    // Without opening the email first, the spin counts for the friend once they do (confirmByMail).
    if (!player.spins.length && player.confirmedAt) await countReferral(player, config).catch((err) => console.error("[wheel] referral", err));
    if (!again && prize.kind !== "none") {
      const mail = wheelPrizeEmail({ player, spin, withCourses: prize.kind === "pro" && prize.value >= 12, url: playerUrl(player), rewardUrl: rewardCode ? rewardUrl(player.locale, prize.kind, rewardCode) : null });
      // The wheel doesn't wait for the email.
      after(() => sendMail({ to: player.email, ...mail }).catch((err) => console.error("[wheel] prize email", err)));
    }
    return { ok: true, spin, again };
  } catch (err) {
    console.error("[wheel] spin", err);
    await prisma.wheelPlayer.update({ where: { id: player.id }, data: { spinsLeft: { increment: 1 } } }).catch(() => {});
    // Nobody got it, so a limited prize goes back too.
    if (prize && prize.stock !== null) await prisma.wheelPrizeCount.updateMany({ where: { prizeId: prize.id, won: { gt: 0 } }, data: { won: { decrement: 1 } } }).catch(() => {});
    return { ok: false, error: "ERROR" };
  }
}

/** Counts a person who has confirmed their email and spun for the friend who invited them. */
async function countReferral(player: WheelPlayer, config: WheelConfig) {
  if (!player.referredById) return;
  const friend = await prisma.wheelPlayer.findUnique({ where: { id: player.referredById } });
  if (!friend) return;
  let why: string | null = friend.blocked ? "BLOCKED" : null;
  if (!why && player.deviceId) {
    // The inviter's own phone, or a phone that has been counted for them already.
    const same = player.deviceId === friend.deviceId || (await prisma.wheelPlayer.count({ where: { referredById: friend.id, countedAt: { not: null }, deviceId: player.deviceId } })) > 0;
    if (same) why = "SAME_DEVICE";
  }
  if (why) return void (await prisma.wheelPlayer.update({ where: { id: player.id }, data: { notCounted: why } }));
  await prisma.wheelPlayer.update({ where: { id: player.id }, data: { countedAt: new Date() } });
  const n = await prisma.wheelPlayer.count({ where: { referredById: friend.id, countedAt: { not: null } } });
  if (n % config.friendsPerCard === 0) await studyCard("one", `friends:${friend.id}:${n / config.friendsPerCard}`, `Giới thiệu đủ ${n} bạn`);
}

export interface BoardRow {
  id: string;
  name: string;
  count: number;
}

const shownName = (p: Pick<WheelPlayer, "displayName" | "email">) => p.displayName?.trim() || `${p.email[0].toUpperCase()}•••`;

/** Everyone who brought at least one friend, best first; equal counts: whoever got there first. */
export async function board(): Promise<BoardRow[]> {
  const groups = await prisma.wheelPlayer.groupBy({ by: ["referredById"], where: { countedAt: { not: null }, referredById: { not: null }, blocked: false }, _count: { _all: true }, _max: { countedAt: true } });
  const people = new Map((await prisma.wheelPlayer.findMany({ where: { id: { in: groups.map((g) => g.referredById!) }, blocked: false }, select: { id: true, displayName: true, email: true } })).map((p) => [p.id, p]));
  return groups
    .filter((g) => people.has(g.referredById!))
    .sort((a, b) => b._count._all - a._count._all || +a._max.countedAt! - +b._max.countedAt!)
    .map((g) => ({ id: g.referredById!, name: shownName(people.get(g.referredById!)!), count: g._count._all }));
}

export interface PlayerPrize {
  id: string;
  kind: string;
  name: string;
  rewardCode: string | null;
  rewardUrl: string | null;
  /** The same code also opens all the courses. */
  coursesUrl: string | null;
}

export interface PlayerState {
  locale: string;
  code: string;
  refCode: string;
  inviteUrl: string;
  displayName: string | null;
  spinsLeft: number;
  /** Invited by a friend, who gets the point when this person opens their email. */
  confirmForFriend: boolean;
  /** Everything they have won, newest first. */
  prizes: PlayerPrize[];
  friends: number;
  rank: number | null;
  cards: { code: string; used: boolean; all: boolean; url: string }[];
  board: { name: string; count: number; me: boolean }[];
}

/** Everything the person's own page shows. */
export async function playerState(token: string): Promise<PlayerState | null> {
  const p = await prisma.wheelPlayer.findUnique({ where: { token }, include: { spins: { where: { kind: { notIn: ["again", "none"] } }, orderBy: { createdAt: "desc" } } } });
  if (!p || p.blocked) return null;
  const [rows, cards] = await Promise.all([
    board(),
    prisma.courseCode.findMany({ where: { active: true, OR: [{ sourceRef: { startsWith: `friends:${p.id}:` } }, { sourceRef: `top:${p.id}` }] }, orderBy: { createdAt: "asc" } }),
  ]);
  const at = rows.findIndex((r) => r.id === p.id);
  const pro = p.spins.flatMap((s) => (s.kind === "pro" && s.rewardCode ? [s.rewardCode] : []));
  const withCourses = new Set(pro.length ? (await prisma.courseCode.findMany({ where: { code: { in: pro } }, select: { code: true } })).map((c) => c.code) : []);
  return {
    locale: p.locale,
    code: p.code,
    refCode: p.refCode,
    inviteUrl: inviteUrl(p),
    displayName: p.displayName,
    spinsLeft: p.spinsLeft,
    confirmForFriend: !!p.referredById && !p.confirmedAt,
    prizes: p.spins.map((s) => ({ id: s.id, kind: s.kind, name: s.name, rewardCode: s.rewardCode, rewardUrl: s.rewardCode ? rewardUrl(p.locale, s.kind, s.rewardCode) : null, coursesUrl: s.rewardCode && withCourses.has(s.rewardCode) ? rewardUrl(p.locale, "course", s.rewardCode) : null })),
    friends: at < 0 ? 0 : rows[at].count,
    rank: at < 0 ? null : at + 1,
    cards: cards.map((c) => ({ code: c.code, used: c.uses >= c.maxUses, all: c.courseId === "all", url: rewardUrl(p.locale, "course", c.code) })),
    board: rows.slice(0, 10).map((r) => ({ name: r.name, count: r.count, me: r.id === p.id })),
  };
}

/** Run by the cron: the "invite your friends" email, some minutes after the spin, only to people who chose to get offers. */
export async function sendWheelInvites(now = new Date()) {
  const config = await getWheel(true);
  if (!wheelRunning(config, helsinkiDay(now)) || !config.inviteEmail) return 0;
  const due = await prisma.wheelPlayer.findMany({
    where: { marketingOk: true, blocked: false, inviteSentAt: null, spinsLeft: 0, playedAt: { not: null, lte: new Date(now.getTime() - config.inviteMinutes * 60_000), gte: new Date(now.getTime() - 3 * day) } },
    orderBy: { playedAt: "asc" },
    take: 40,
  });
  let sent = 0;
  for (const p of due) {
    // Marked first: two cron runs at once must not send it twice.
    const mine = await prisma.wheelPlayer.updateMany({ where: { id: p.id, inviteSentAt: null }, data: { inviteSentAt: now } });
    if (!mine.count) continue;
    const unsubscribe = unsubscribeUrl(p);
    try {
      await sendMail({
        to: p.email,
        ...wheelInviteEmail({ locale: p.locale, config, url: playerUrl(p), unsubscribe }),
        headers: { "List-Unsubscribe": `<${unsubscribe}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
      });
      sent++;
    } catch (err) {
      console.error("[wheel] invite email", err);
    }
  }
  return sent;
}

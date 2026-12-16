import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { wheelCodeEmail } from "@/lib/wheel/emails";
import { isFinnishZone } from "@/lib/wheel/config";
import { emailKey, ipHash, openWheel, playerState, playerUrl, randomCode, wheelLocale } from "@/lib/wheel/server";

const EMAIL = /^[^\s@<>"']{1,64}@[a-z0-9.-]{1,120}\.[a-z]{2,24}$/i;
const HOUR = 3_600_000;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : "");

/** New entries from one address in a day that may spin at once; the rest spin from the link in their email. */
const INSTANT_PER_IP = 5;

/** Enters the wheel: saves the email and answers with the person's key, so they spin at once (owner, 2026-12-16).
 * A second email on the same device, or many from one place, must spin from the link in that mailbox instead,
 * or made-up addresses would empty the prizes. Someone who has already spun gets the link to their page by email:
 * their prize is never shown to whoever types the address. */
export async function POST(req: Request) {
  const open = await openWheel();
  if (!open) return NextResponse.json({ error: "CLOSED" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  // A field people can't see; only robots fill it in.
  if (str(body.website, 10)) return NextResponse.json({ ok: true });
  const email = str(body.email, 190).trim().toLowerCase();
  if (!EMAIL.test(email) || email.endsWith("@guest.varaaai.com")) return NextResponse.json({ error: "EMAIL" }, { status: 400 });
  if (open.config.finlandOnly && !open.preview && !isFinnishZone(str(body.tz, 60))) return NextResponse.json({ error: "REGION" }, { status: 403 });

  const key = emailKey(email);
  const ip = ipHash(await clientIp());
  if (!rateLimit(`wheel-join:${ip}`, 10, HOUR) || !rateLimit(`wheel-mail:${key}`, 3, HOUR) || !rateLimit("wheel-mail", 400, HOUR)) return NextResponse.json({ error: "LIMIT" }, { status: 429 });

  const locale = wheelLocale(body.locale);
  const marketing = body.marketing === true;
  const deviceId = str(body.deviceId, 64) || null;
  let player = await prisma.wheelPlayer.findUnique({ where: { emailKey: key } });
  if (player?.blocked) return NextResponse.json({ ok: true });
  if (!player) {
    const refCode = str(body.ref, 16).toUpperCase();
    const friend = refCode ? await prisma.wheelPlayer.findUnique({ where: { refCode }, select: { id: true } }) : null;
    try {
      player = await prisma.wheelPlayer.create({
        data: {
          email,
          emailKey: key,
          locale,
          spinsLeft: open.config.spins,
          token: randomBytes(24).toString("hex"),
          code: `VARA-${randomCode(6)}`,
          refCode: randomCode(6),
          marketingOk: marketing,
          marketingAt: marketing ? new Date() : null,
          deviceId,
          ipHash: ip,
          page: str(body.page, 190) || null,
          referredById: friend?.id ?? null,
        },
      });
    } catch {
      // Two taps at once: the other one made the entry.
      player = await prisma.wheelPlayer.findUnique({ where: { emailKey: key } });
      if (!player) return NextResponse.json({ error: "ERROR" }, { status: 500 });
    }
  } else if (marketing && !player.marketingOk) {
    player = await prisma.wheelPlayer.update({ where: { id: player.id }, data: { marketingOk: true, marketingAt: new Date() } });
  }
  if (!player.playedAt && deviceId && player.deviceId === deviceId) {
    const [sameDevice, sameIp] = await Promise.all([
      prisma.wheelPlayer.count({ where: { deviceId, id: { not: player.id } } }),
      prisma.wheelPlayer.count({ where: { ipHash: ip, id: { not: player.id }, createdAt: { gte: new Date(Date.now() - 24 * HOUR) } } }),
    ]);
    if (open.preview || (!sameDevice && sameIp < INSTANT_PER_IP)) return NextResponse.json({ ok: true, token: player.token, state: await playerState(player.token) });
  }
  try {
    await sendMail({ to: player.email, ...wheelCodeEmail({ player, url: playerUrl(player) }) });
  } catch (err) {
    console.error("[wheel] code email", err);
    return NextResponse.json({ error: "ERROR" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, played: !!player.playedAt && player.spinsLeft < 1 });
}

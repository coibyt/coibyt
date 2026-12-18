import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { playGame } from "@/lib/site-game/server";
import { emailKey, ipHash, wheelLocale } from "@/lib/wheel/server";

const EMAIL = /^[^\s@<>"']{1,64}@[a-z0-9.-]{1,120}\.[a-z]{2,24}$/i;
const HOUR = 3_600_000;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** A visitor's turn on a salon's prize wheel: { slug, email, name, marketing, locale, from }. The prize is drawn here and its code goes by email. */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  // A field people can't see; only robots fill it in.
  if (str(body.website, 10)) return NextResponse.json({ error: "ERROR" }, { status: 400 });
  const email = str(body.email, 190).toLowerCase();
  const slug = str(body.slug, 190);
  if (!slug) return NextResponse.json({ error: "CLOSED" }, { status: 403 });
  if (!EMAIL.test(email) || /@(guest|walkin)\.varaaai\.com$/.test(email)) return NextResponse.json({ error: "EMAIL" }, { status: 400 });
  const ip = ipHash(await clientIp());
  // Several clients can share the salon's own Wi-Fi.
  if (!rateLimit(`site-game:${ip}`, 25, HOUR) || !rateLimit(`site-game-mail:${emailKey(email)}`, 3, HOUR) || !rateLimit(`site-game-salon:${slug}`, 200, HOUR)) return NextResponse.json({ error: "LIMIT" }, { status: 429 });
  const r = await playGame({ slug, email, name: str(body.name, 80), marketing: body.marketing === true, locale: wheelLocale(body.locale), external: body.from === "embed", ref: str(body.ref, 16).replace(/[^A-Z0-9]/gi, "") || undefined });
  if (r.ok) return NextResponse.json({ prizeId: r.prizeId, invite: r.invite });
  return NextResponse.json({ error: r.error }, { status: r.error === "PLAYED" ? 409 : r.error === "CLOSED" ? 403 : 502 });
}

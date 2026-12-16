import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { confirmByMail, playerState } from "@/lib/wheel/server";

/** The person's own page: { token }, with { proof } when they came from a link in their email, and { token, name } saves the name shown on the leaderboard. */
export async function POST(req: Request) {
  if (!rateLimit(`wheel-me:${await clientIp()}`, 60, 60_000)) return NextResponse.json({ error: "LIMIT" }, { status: 429 });
  const { token, name, proof } = (await req.json().catch(() => ({}))) as { token?: unknown; name?: unknown; proof?: unknown };
  if (typeof token !== "string" || !token || token.length > 64) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  if (typeof proof === "string" && proof) await confirmByMail(token, proof);
  if (typeof name === "string") {
    // Letters, numbers and simple marks only: no links or addresses on a public list.
    const clean = name.replace(/[^\p{L}\p{M}\p{N} .'’-]/gu, "").replace(/\s+/g, " ").trim().slice(0, 24);
    await prisma.wheelPlayer.updateMany({ where: { token, blocked: false }, data: { displayName: clean || null } });
  }
  const state = await playerState(token);
  return state ? NextResponse.json({ state }) : NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
}

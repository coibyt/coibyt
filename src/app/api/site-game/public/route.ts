import { NextResponse } from "next/server";
import { embedGame } from "@/lib/site-game/server";
import { HOLIDAYS } from "@/lib/site-game/holidays";
import { wheelLocale } from "@/lib/wheel/server";

/** Whether a salon's own website should show the gift button today, and in which colours:
 * GET ?slug=&locale=. Read by a script on that website, so any origin may ask. Nothing private. */
export async function GET(req: Request) {
  const url = new URL(req.url);
  const slug = (url.searchParams.get("slug") ?? "").slice(0, 190);
  const g = slug ? await embedGame(slug, wheelLocale(url.searchParams.get("locale"))) : null;
  const look = g?.look ? HOLIDAYS[g.look] : null;
  const body = g
    ? { on: true, title: g.salon, showTimer: g.showTimer, seconds: g.seconds, showExit: g.showExit, look: g.look, icon: look?.deco[0] ?? null, accent: look?.accent ?? null, hub: look?.disc.hub?.fill ?? null, rim: look?.disc.rim ?? null }
    : { on: false };
  return NextResponse.json(body, { headers: { "Access-Control-Allow-Origin": "*", "Cache-Control": "public, max-age=300" } });
}

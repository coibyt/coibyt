import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { siteThemeStyle } from "@/lib/site-theme";
import { embedGame } from "@/lib/site-game/server";
import { gameStrings } from "@/lib/site-game/strings";
import { wheelLocale } from "@/lib/wheel/server";
import { GamePlay } from "@/components/site-game/site-game";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

/** A salon's prize wheel inside a frame on the salon's own website (Moja Beauty, 2026-12-18).
 * The site's own button opens the frame; see /api/site-game/public for whether to show it. */
export default async function EmbedGamePage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ locale?: string }> }) {
  const { slug } = await params;
  const locale = wheelLocale((await searchParams).locale);
  const [game, b] = await Promise.all([embedGame(slug, locale), prisma.business.findUnique({ where: { slug }, select: { landingPage: { select: { theme: true } } } })]);
  return (
    <main className="min-h-screen bg-lp-bg text-lp-ink" style={siteThemeStyle(b?.landingPage?.theme)}>
      {game ? <GamePlay game={game} locale={locale} top /> : <p className="px-6 py-16 text-center text-lp-muted">{gameStrings(locale).errClosed}</p>}
    </main>
  );
}

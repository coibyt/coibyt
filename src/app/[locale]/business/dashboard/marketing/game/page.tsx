import { redirect } from "@/i18n/navigation";
import { GamePlayers, GameSettings } from "@/components/site-game/game-manager";
import { ProLock } from "@/components/pro-lock";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { gameAdminStrings } from "@/lib/site-game/admin-strings";
import { gameRunning } from "@/lib/site-game/config";
import { loadGame } from "@/lib/site-game/server";
import { siteThemeStyle } from "@/lib/site-theme";
import { businessWebsiteTier } from "@/lib/website-plan";

const LIMIT = 200;

// The prize wheel on the salon's website (Pro): prizes, when it shows, and who has played.
export default async function SalonGamePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  if ((await businessWebsiteTier(owned.businessId)) === "FREE") return <ProLock locale={locale} feature="game" isOwner={owned.isOwner} />;
  const businessId = owned.businessId;
  const [business, game, entries, groups, played, coded, used, offers] = await Promise.all([
    prisma.business.findUniqueOrThrow({ where: { id: businessId }, select: { slug: true, name: true, defaultCurrency: true, country: true, timezone: true, landingPage: { select: { theme: true, published: true } } } }),
    loadGame(businessId),
    prisma.salonGameEntry.findMany({ where: { businessId }, orderBy: { createdAt: "desc" }, take: LIMIT }),
    prisma.salonGameEntry.groupBy({ by: ["prizeId"], where: { businessId }, _count: { _all: true } }),
    prisma.salonGameEntry.count({ where: { businessId } }),
    prisma.salonGameEntry.count({ where: { businessId, code: { not: null } } }),
    prisma.salonGameEntry.count({ where: { businessId, usedAt: { not: null } } }),
    prisma.salonGameEntry.count({ where: { businessId, marketingOk: true } }),
  ]);
  const t = gameAdminStrings(locale);

  return (
    <div className="space-y-6">
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      <div>
        <h1 className="text-2xl font-extrabold text-ink-900">{t.nav}</h1>
        <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-ink-600">{t.cardText}</p>
      </div>
      <GameSettings
        initial={game.config}
        on={game.on}
        won={Object.fromEntries(groups.map((g) => [g.prizeId, g._count._all]))}
        locale={locale}
        salon={{ slug: business.slug, name: business.name, defaultCurrency: business.defaultCurrency }}
        hint={!business.landingPage?.published ? "unpublished" : !gameRunning(game.config, business.timezone) ? "notNow" : null}
        inVietnam={business.country === "VN"}
        readOnly={!owned.isOwner}
        themeStyle={siteThemeStyle(business.landingPage?.theme)}
      />
      <GamePlayers
        rows={entries.map((e) => ({
          id: e.id,
          email: e.email,
          name: e.name,
          prize: e.prize,
          code: e.code,
          marketingOk: e.marketingOk,
          createdAt: e.createdAt.toISOString(),
          expiresAt: e.expiresAt?.toISOString() ?? null,
          usedAt: e.usedAt?.toISOString() ?? null,
        }))}
        stats={[played, coded, used, offers]}
        limit={LIMIT}
        locale={locale}
        readOnly={!owned.isOwner}
      />
    </div>
  );
}

import { redirect } from "@/i18n/navigation";
import { GamePlayers, GameSettings } from "@/components/site-game/game-manager";
import { ProLock } from "@/components/pro-lock";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { gameAdminStrings } from "@/lib/site-game/admin-strings";
import { gameRunning } from "@/lib/site-game/config";
import { gameLocked } from "@/lib/site-game/lock";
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
  // Invite friends: who brought whom, and the thank-you codes.
  const monthStart = new Date(Date.UTC(new Date().getUTCFullYear(), new Date().getUTCMonth(), 1));
  const [playedBy, cameBy, rewards, cameMonth] = await Promise.all([
    prisma.salonGameEntry.groupBy({ by: ["referredById"], where: { businessId, referredById: { not: null } }, _count: { _all: true } }),
    prisma.salonGameEntry.groupBy({ by: ["referredById"], where: { businessId, referredById: { not: null }, countedAt: { not: null } }, _count: { _all: true } }),
    prisma.salonGameReward.findMany({ where: { businessId }, orderBy: { createdAt: "asc" } }),
    prisma.salonGameEntry.groupBy({ by: ["referredById"], where: { businessId, referredById: { not: null }, countedAt: { gte: monthStart } }, _count: { _all: true } }),
  ]);
  const count = (g: { referredById: string | null; _count: { _all: number } }[]) => new Map(g.map((x) => [x.referredById!, x._count._all]));
  const playedOf = count(playedBy);
  const cameOf = count(cameBy);
  const inviterIds = [...new Set([...entries.map((e) => e.referredById), ...cameMonth.map((g) => g.referredById)].filter((x): x is string => !!x))];
  const inviters = new Map((await prisma.salonGameEntry.findMany({ where: { id: { in: inviterIds }, businessId }, select: { id: true, name: true, email: true } })).map((x) => [x.id, x.name || x.email]));
  const top = cameMonth
    .filter((g) => inviters.has(g.referredById!))
    .sort((a, b) => b._count._all - a._count._all)
    .slice(0, 5)
    .map((g) => ({ name: inviters.get(g.referredById!)!, count: g._count._all }));
  const t = gameAdminStrings(locale);

  return (
    <div className="space-y-6">
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      <div>
        <h1 className="text-2xl font-extrabold text-ink-900">{t.nav}</h1>
        <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-ink-600">{t.cardText}</p>
      </div>
      {(await gameLocked(businessId)) && (
        <p className="rounded-2xl bg-[#fbf4e2] px-5 py-4 text-[15px] font-semibold text-ink-900">
          {locale === "vi"
            ? "VaraaAi đang tạm tắt mini game của tiệm, nên khách chưa thấy vòng quay. Cài đặt của bạn vẫn được giữ. Liên hệ VaraaAi nếu cần mở lại."
            : locale === "fi"
              ? "VaraaAi on sulkenut pelin toistaiseksi, joten asiakkaat eivät näe pyörää. Asetuksesi säilyvät. Ota yhteyttä VaraaAihin, jos haluat sen takaisin."
              : "VaraaAi has paused your game for now, so clients do not see the wheel. Your settings are kept. Contact VaraaAi to have it turned back on."}
        </p>
      )}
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
          friendOf: e.referredById ? (inviters.get(e.referredById) ?? null) : null,
          played: playedOf.get(e.id) ?? 0,
          came: cameOf.get(e.id) ?? 0,
          rewards: rewards.filter((w) => w.entryId === e.id).map((w) => ({ id: w.id, code: w.code, percent: w.percent, expiresAt: w.expiresAt.toISOString(), usedAt: w.usedAt?.toISOString() ?? null })),
        }))}
        stats={[played, coded, used, offers]}
        invites={game.config.invite || rewards.length ? [[...cameOf.values()].reduce((a, b) => a + b, 0), rewards.length, rewards.filter((w) => w.usedAt).length] : null}
        top={top}
        limit={LIMIT}
        locale={locale}
        readOnly={!owned.isOwner}
      />
    </div>
  );
}

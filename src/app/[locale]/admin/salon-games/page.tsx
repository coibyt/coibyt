import { GameSwitch } from "@/components/admin/salon-games-admin";
import { adminOnly } from "@/lib/admin-only";
import { prisma } from "@/lib/prisma";
import { getGameLock } from "@/lib/site-game/lock";

/** Admin › Salon games: every salon that has set up its prize wheel, and a switch to turn them off (all, or one). */
export const dynamic = "force-dynamic";

const CARD = "rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6";

export default async function AdminSalonGamesPage({ params }: { params: Promise<{ locale: string }> }) {
  await adminOnly();
  const { locale } = await params;
  const L = (vi: string, fi: string, en: string) => (locale === "vi" ? vi : locale === "fi" ? fi : en);
  const [lock, games, played, coded, used] = await Promise.all([
    getGameLock(true),
    prisma.salonGame.findMany({ orderBy: { updatedAt: "desc" }, include: { business: { select: { id: true, name: true, slug: true, city: true } } } }),
    prisma.salonGameEntry.groupBy({ by: ["businessId"], _count: { _all: true } }),
    prisma.salonGameEntry.groupBy({ by: ["businessId"], where: { code: { not: null } }, _count: { _all: true } }),
    prisma.salonGameEntry.groupBy({ by: ["businessId"], where: { usedAt: { not: null } }, _count: { _all: true } }),
  ]);
  const count = (rows: { businessId: string; _count: { _all: number } }[], id: string) => rows.find((r) => r.businessId === id)?._count._all ?? 0;
  const on = games.filter((g) => g.on && !lock.blocked.includes(g.businessId)).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">{L("Mini game của tiệm", "Salonkien pelit", "Salon games")}</h1>
        <p className="mt-1 max-w-2xl text-[15px] text-ink-700">
          {L(
            "Vòng quay quà trên trang web của từng tiệm. Tắt ở đây thì vòng quay biến mất khỏi trang của tiệm ngay (chậm nhất 30 giây) và không ai quay được nữa. Cài đặt của tiệm vẫn giữ nguyên, bật lại là chạy như cũ.",
            "Palkintopyörä salonkien omilla sivuilla. Kun pelin sulkee täältä, se katoaa salongin sivulta heti (viimeistään 30 sekunnissa) eikä kukaan voi pyöräyttää. Salongin omat asetukset säilyvät, ja peli jatkuu ennallaan, kun sen avaa uudelleen.",
            "The prize wheel on each salon's website. Switching it off here removes it from the salon's pages at once (within 30 seconds) and nobody can spin. The salon's own settings stay as they are, and it runs as before once switched back on.",
          )}
        </p>
      </div>

      <section className={`${CARD} flex flex-wrap items-center justify-between gap-4 ${lock.allOff ? "ring-2 ring-berry-600" : ""}`}>
        <div>
          <h2 className="text-lg font-extrabold text-ink-900">{lock.allOff ? L("Tất cả mini game đang TẮT", "Kaikki pelit ovat POIS PÄÄLTÄ", "All salon games are OFF") : L("Mini game đang mở", "Pelit ovat päällä", "Salon games are on")}</h2>
          <p className="mt-1 text-[15px] text-ink-700">
            {lock.allOff
              ? L("Không tiệm nào hiện vòng quay, kể cả tiệm đã bật.", "Yksikään salonki ei näytä pyörää, vaikka se olisi päällä.", "No salon shows its wheel, even those that switched it on.")
              : L(`${on} tiệm đang bật vòng quay.`, `${on} salonkia on laittanut pyörän päälle.`, `${on} salons have their wheel on.`)}
          </p>
        </div>
        {lock.allOff ? (
          <GameSwitch body={{ all: false }} label={L("Mở lại tất cả", "Avaa kaikki", "Turn all back on")} ask={L("Mở lại mini game cho tất cả tiệm? Tiệm nào đã bật sẽ hiện vòng quay lại.", "Avataanko pelit kaikille? Päällä olevat pyörät näkyvät taas.", "Turn salon games back on? Wheels that salons switched on will show again.")} />
        ) : (
          <GameSwitch body={{ all: true }} danger label={L("Tắt tất cả", "Sulje kaikki", "Turn all off")} ask={L("Tắt mini game của TẤT CẢ tiệm? Khách sẽ không thấy và không quay được nữa. Mã quà đã gửi vẫn dùng được.", "Suljetaanko KAIKKIEN salonkien pelit? Asiakkaat eivät näe eivätkä voi pyöräyttää. Jo lähetetyt koodit toimivat yhä.", "Turn off ALL salon games? Clients will not see them or be able to spin. Codes already sent still work.")} />
        )}
      </section>

      <section className={CARD}>
        <h2 className="text-lg font-extrabold text-ink-900">{L("Từng tiệm", "Salongeittain", "By salon")}</h2>
        {games.length ? (
          <ul className="mt-3 divide-y divide-ink-100">
            {games.map((g) => {
              const blocked = lock.blocked.includes(g.businessId);
              const state = blocked
                ? L("Admin đã tắt", "Ylläpito sulki", "Switched off by admin")
                : g.on
                  ? lock.allOff
                    ? L("Tiệm bật, nhưng đang tắt tất cả", "Salonki päällä, mutta kaikki suljettu", "On, but all are off")
                    : L("Đang chạy", "Käynnissä", "Running")
                  : L("Tiệm tự tắt", "Salonki sulkenut", "Off by the salon");
              const color = blocked ? "text-berry-600" : g.on && !lock.allOff ? "text-emerald-700" : "text-ink-600";
              return (
                <li key={g.businessId} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-4 text-[15px]">
                  <div className="min-w-0">
                    <p className="font-bold text-ink-900">
                      {g.business.name}
                      {g.business.city ? <span className="font-normal text-ink-600"> · {g.business.city}</span> : null}
                    </p>
                    <p className="text-ink-700">
                      <b className={color}>{state}</b> · {L(`${count(played, g.businessId)} lượt chơi, ${count(coded, g.businessId)} mã quà, ${count(used, g.businessId)} đã dùng`, `${count(played, g.businessId)} pelaajaa, ${count(coded, g.businessId)} koodia, ${count(used, g.businessId)} käytetty`, `${count(played, g.businessId)} players, ${count(coded, g.businessId)} codes, ${count(used, g.businessId)} used`)}
                    </p>
                    <p className="break-all text-[13px] text-ink-600">/{g.business.slug}</p>
                  </div>
                  {blocked ? (
                    <GameSwitch body={{ businessId: g.businessId, off: false }} label={L("Mở lại", "Avaa", "Turn on")} ask={L(`Mở lại mini game của ${g.business.name}?`, `Avataanko salongin ${g.business.name} peli?`, `Turn ${g.business.name}'s game back on?`)} />
                  ) : (
                    <GameSwitch body={{ businessId: g.businessId, off: true }} danger label={L("Tắt", "Sulje", "Turn off")} ask={L(`Tắt mini game của ${g.business.name}? Tiệm không tự bật lại được cho tới khi admin mở.`, `Suljetaanko salongin ${g.business.name} peli? Salonki ei voi avata sitä ennen kuin ylläpito avaa.`, `Turn off ${g.business.name}'s game? The salon cannot turn it back on until an admin does.`)} />
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-2 text-[15px] text-ink-700">{L("Chưa tiệm nào cài mini game.", "Yksikään salonki ei ole vielä ottanut peliä käyttöön.", "No salon has set up a game yet.")}</p>
        )}
      </section>
    </div>
  );
}

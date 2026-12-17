import { WheelAction, WheelSettings } from "@/components/admin/lucky-wheel-admin";
import { prisma } from "@/lib/prisma";
import { board, getWheel } from "@/lib/wheel/server";
import { getPaid } from "@/lib/academy/access";
import { adminOnly } from "@/lib/admin-only";

/** Admin › Vòng quay: settings, who played, what they won, what must be paid, and the TOP 10. */
export const dynamic = "force-dynamic";

const CARD = "rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6";

export default async function AdminLuckyWheelPage({ params }: { params: Promise<{ locale: string }> }) {
  await adminOnly();
  const { locale } = await params;
  const vi = locale === "vi";
  const L = (a: string, b: string) => (vi ? a : b);
  const [config, paid, counts, joined, played, offers, cash, rows, latest, sameIp] = await Promise.all([
    getWheel(true),
    getPaid(true),
    prisma.wheelSpin.groupBy({ by: ["prizeId"], _count: { _all: true } }),
    prisma.wheelPlayer.count(),
    prisma.wheelPlayer.count({ where: { playedAt: { not: null } } }),
    prisma.wheelPlayer.count({ where: { marketingOk: true, playedAt: { not: null } } }),
    prisma.wheelSpin.findMany({ where: { kind: "cash" }, orderBy: { createdAt: "desc" }, include: { player: { select: { email: true } } } }),
    board(),
    prisma.wheelPlayer.findMany({ orderBy: { createdAt: "desc" }, take: 60, include: { spins: { orderBy: { createdAt: "asc" } } } }),
    prisma.wheelPlayer.groupBy({ by: ["referredById", "ipHash"], where: { countedAt: { not: null }, referredById: { not: null } }, _count: { _all: true } }),
  ]);
  const won = Object.fromEntries(counts.map((c) => [c.prizeId, c._count._all]));
  const top = rows.slice(0, 10);
  const people = new Map((await prisma.wheelPlayer.findMany({ where: { id: { in: top.map((t) => t.id) } }, select: { id: true, email: true } })).map((p) => [p.id, p.email]));
  const given = new Set((await prisma.courseCode.findMany({ where: { sourceRef: { in: top.map((t) => `top:${t.id}`) } }, select: { sourceRef: true } })).map((c) => c.sourceRef!.slice(4)));
  // Friends counted for one person from the same network: normal at home or in a salon, odd when there are many.
  const crowd = (id: string) => Math.max(0, ...sameIp.filter((g) => g.referredById === id).map((g) => g._count._all));
  const day = new Intl.DateTimeFormat("fi-FI", { timeZone: "Europe/Helsinki", dateStyle: "short", timeStyle: "short" });
  const cashTotal = cash.reduce((n, c) => n + c.valueCents, 0) / 100;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-ink-900 sm:text-3xl">{L("Vòng quay may mắn", "Lucky wheel")}</h1>
        <p className="mt-1 text-[15px] text-ink-700">
          {L(`${joined} người để lại email, ${played} người đã quay, ${offers} người chọn nhận ưu đãi.`, `${joined} people left an email, ${played} have spun, ${offers} chose to get offers.`)}
        </p>
      </div>
      {config.on && !paid.on && <p className="rounded-2xl bg-[#fbf4e2] px-5 py-4 text-[15px] font-semibold text-ink-900">{L("Học viện chưa khóa bài nào, nên giải “khóa học” chưa có nhiều giá trị. Bật ở trang Học viện trả phí.", "No lessons are locked yet, so course prizes are worth little. See Paid courses.")}</p>}

      <WheelSettings initial={config} vi={vi} won={won} />

      <section className={CARD}>
        <h2 className="text-lg font-extrabold text-ink-900 sm:text-xl">{L("Tiền mặt phải trả", "Cash to pay")}</h2>
        {cash.length ? (
          <>
            <ul className="mt-3 divide-y divide-ink-100">
              {cash.map((c) => (
                <li key={c.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-[15px]">
                  <span className="min-w-0 break-all">
                    <b>{c.valueCents / 100} €</b> · {c.player.email} · {day.format(c.createdAt)}
                  </span>
                  {c.paidAt ? (
                    <span className="font-bold text-emerald-700">
                      {L("Đã trả", "Paid")} {day.format(c.paidAt)}
                    </span>
                  ) : (
                    <WheelAction body={{ action: "paid", id: c.id }} label={L("Đánh dấu đã trả", "Mark as paid")} ask={L("Bạn đã chuyển tiền cho người này rồi?", "Have you paid this person?")} />
                  )}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[15px] text-ink-700">{L(`Tổng tiền mặt ${cashTotal} €. Thuế xổ số Phần Lan (30%) cho riêng phần này khoảng ${Math.round(cashTotal * 0.3)} €. Hỏi kế toán về giá trị của các giải khác.`, `Cash total ${cashTotal} €. Finnish lottery tax (30%) on this part is about ${Math.round(cashTotal * 0.3)} €. Ask your accountant about the other prizes.`)}</p>
          </>
        ) : (
          <p className="mt-2 text-[15px] text-ink-700">{L("Chưa có ai trúng tiền mặt.", "Nobody has won cash yet.")}</p>
        )}
      </section>

      <section className={CARD}>
        <h2 className="text-lg font-extrabold text-ink-900 sm:text-xl">{L("TOP 10 giới thiệu", "TOP 10 inviters")}</h2>
        <p className="mt-1 text-[15px] text-ink-700">{L("Kiểm tra trước khi trao quà, nhất là khi nhiều bạn cùng một mạng.", "Check before giving prizes, above all when many friends share one network.")}</p>
        {top.length ? (
          <ol className="mt-3 divide-y divide-ink-100">
            {top.map((t, i) => (
              <li key={t.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-[15px]">
                <span className="min-w-0">
                  <b>{i + 1}.</b> {t.name} · <span className="break-all">{people.get(t.id)}</span>
                  <span className="block text-sm text-ink-700">
                    {L(`${t.count} bạn`, `${t.count} friends`)}
                    {crowd(t.id) > 2 && <b className="text-berry-600"> · {L(`${crowd(t.id)} bạn cùng một mạng`, `${crowd(t.id)} from one network`)}</b>}
                  </span>
                </span>
                <span className="flex gap-4">
                  {given.has(t.id) ? <span className="font-bold text-emerald-700">{L("Đã trao", "Given")}</span> : <WheelAction body={{ action: "top", id: t.id }} label={L("Trao quà", "Give the prize")} ask={L(`Gửi email chúc mừng hạng ${i + 1} và tạo thẻ học cho ${people.get(t.id)}?`, `Email place ${i + 1} and make the study card for ${people.get(t.id)}?`)} />}
                  <WheelAction danger body={{ action: "block", id: t.id }} label={L("Loại", "Exclude")} ask={L("Loại người này khỏi chương trình?", "Exclude this person?")} />
                </span>
              </li>
            ))}
          </ol>
        ) : (
          <p className="mt-2 text-[15px] text-ink-700">{L("Chưa có lượt giới thiệu nào.", "No referrals yet.")}</p>
        )}
      </section>

      <section className={CARD}>
        <h2 className="text-lg font-extrabold text-ink-900 sm:text-xl">{L("Người chơi mới nhất", "Latest players")}</h2>
        {latest.length ? (
          <ul className="mt-3 divide-y divide-ink-100">
            {latest.map((p) => (
              <li key={p.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3 text-[15px]">
                <span className="min-w-0">
                  <span className="break-all font-semibold">{p.email}</span>
                  <span className="block text-sm text-ink-700">
                    {day.format(p.createdAt)} · {p.spins.length ? p.spins.map((s) => s.name).join(", ") : L("chưa quay", "hasn't spun")}
                    {p.notCounted ? ` · ${L("không tính giới thiệu", "referral not counted")}` : ""}
                    {p.blocked ? ` · ${L("đã loại", "excluded")}` : ""}
                  </span>
                </span>
                <span className="flex gap-4">
                  {p.blocked && <WheelAction body={{ action: "unblock", id: p.id }} label={L("Cho lại", "Let back in")} ask={L("Cho người này tham gia lại?", "Let this person back in?")} />}
                  <WheelAction danger body={{ action: "remove", id: p.id }} label={L("Xóa lượt thử", "Remove entry")} ask={L(`Xóa hẳn lượt chơi của ${p.email}? Mã quà của họ sẽ ngừng dùng được.`, `Remove ${p.email} for good? Their prize codes stop working.`)} />
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[15px] text-ink-700">{L("Chưa có ai.", "Nobody yet.")}</p>
        )}
      </section>
    </div>
  );
}

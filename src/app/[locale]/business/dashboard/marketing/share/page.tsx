import { formatInTimeZone } from "date-fns-tz";
import { Link, redirect } from "@/i18n/navigation";
import { ProLock } from "@/components/pro-lock";
import { ReadOnlyBanner } from "@/components/read-only-banner";
import { ShareSettingsForm } from "@/components/share/share-settings";
import { SalonAdsSettingsForm } from "@/components/share/salon-ads-settings";
import { ShareMailSwitches } from "@/components/share/share-mail-switches";
import { ShareTrial, type TrialRow } from "@/components/share/share-trial";
import { ShareTextsEditor } from "@/components/share/share-texts-editor";
import { ShareMediaEditor } from "@/components/share/share-media-editor";
import { loadShareMedia } from "@/lib/share/media-server";
import { SITE_URL } from "@/lib/email/ui";
import { shareStage } from "@/lib/share/config";
import { sharePageUrl } from "@/lib/share/mail";
import { loadInviteMail } from "@/lib/share/invite-mail";
import { loadSalonAds } from "@/lib/salon-ads";
import { shareShortLink } from "@/lib/share/short";
import { requireOwnerOrReadOnlyViewer } from "@/lib/current-business";
import { formatMoney } from "@/lib/money";
import { prisma } from "@/lib/prisma";
import { loadShare, livePoints, loadShareTexts, pointsBranches, settleShareRewards, shareBalance, shortName, visitsAwaitingReport } from "@/lib/share/server";
import { shareStrings } from "@/lib/share/strings";
import { businessWebsiteTier } from "@/lib/website-plan";

const CARD = "rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6";

/** The owner's side of share with friends (Pro): the settings and who shares how well. */
export default async function ShareFriendsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const owned = await requireOwnerOrReadOnlyViewer();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  if ((await businessWebsiteTier(owned.businessId)) === "FREE") return <ProLock locale={locale} feature="share" isOwner={owned.isOwner} />;
  const businessId = owned.businessId;
  await settleShareRewards(businessId).catch((err) => console.error("[share] settle", err));
  // One programme for all the owner's branches: everything below is theirs together.
  const branches = await pointsBranches(businessId);
  const all = { in: branches.map((x) => x.id) };
  const codeIds = (await prisma.shareCode.findMany({ where: { businessId: all }, select: { id: true } })).map((c) => c.id);
  const [settings, business, codes, friends, points, gifts, published, texts, firstService, media, waiting, tests] = await Promise.all([
    loadShare(businessId),
    prisma.business.findUniqueOrThrow({ where: { id: businessId }, select: { timezone: true, defaultCurrency: true, defaultLocale: true, slug: true, name: true, addressLine: true, city: true } }),
    prisma.shareCode.findMany({ where: { businessId: all }, orderBy: [{ clicks: "desc" }, { createdAt: "asc" }], take: 300 }),
    prisma.shareFriend.groupBy({ by: ["shareCodeId"], where: { shareCodeId: { in: codeIds } }, _count: { _all: true } }),
    prisma.sharePoint.findMany({ where: { businessId: all, trial: false }, select: { userId: true, kind: true, amountCents: true, bookingId: true, byReport: true } }).then((r) => livePoints(r)),
    prisma.shareGift.count({ where: { businessId: all, trial: false, cancelledAt: null } }),
    prisma.business.findUnique({ where: { id: businessId }, select: { landingPage: { select: { published: true } } } }),
    loadShareTexts(businessId),
    prisma.service.findFirst({ where: { businessId, active: true, bookingMode: "STAFF" }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }], select: { id: true, name: true, priceCents: true, currency: true } }),
    loadShareMedia(businessId),
    Promise.all(branches.map(async (x) => (await visitsAwaitingReport(x.id)).map((w) => ({ ...w, service: branches.length > 1 ? `${w.service} · ${x.name}` : w.service })))).then((r) => r.flat().sort((x, y) => y.startsAt.getTime() - x.startsAt.getTime())),
    prisma.booking.findMany({
      where: { shareTrial: true, OR: [{ businessId: all }, { shareCodeId: { in: codeIds } }] },
      orderBy: { createdAt: "desc" },
      take: 30,
      select: { id: true, businessId: true, startsAt: true, status: true, priceCents: true, currency: true, shareCodeId: true, shareRewardAt: true, customer: { select: { name: true } }, service: { select: { name: true } } },
    }),
  ]);
  const today = formatInTimeZone(new Date(), business.timezone, "yyyy-MM-dd");
  const stage = shareStage(settings, today);
  const [inviteMail, ads] = await Promise.all([loadInviteMail(businessId), loadSalonAds(businessId)]);
  const when = (d: Date) => new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { dateStyle: "short", timeStyle: "short", timeZone: business.timezone }).format(d);
  const trialRows: TrialRow[] = tests.map((b) => ({
    id: b.id,
    when: when(b.startsAt),
    name: shortName(b.customer.name),
    service: branches.length < 2 ? b.service.name : `${b.service.name} · ${branches.find((x) => x.id === b.businessId)?.name ?? ""}`,
    price: formatMoney(b.priceCents, b.currency, locale),
    state: b.status === "CANCELLED" || b.status === "NO_SHOW" ? "CANCELLED" : !b.shareCodeId ? "OWN" : b.shareRewardAt ? "GIVEN" : "GIVE",
  }));
  const users = new Map((await prisma.user.findMany({ where: { id: { in: codes.map((c) => c.userId) } }, select: { id: true, name: true, email: true } })).map((u) => [u.id, u]));
  const friendsOf = new Map(friends.map((f) => [f.shareCodeId, f._count._all]));
  const earned = (userId: string) => points.filter((p) => p.userId === userId && (p.kind === "FIRST" || p.kind === "REPEAT")).reduce((n, p) => n + p.amountCents, 0);
  const money = (c: number) => formatMoney(c, business.defaultCurrency, locale);
  // One line per client: someone may still have an older code from another branch.
  const clients = [...new Set(codes.map((c) => c.userId))].map((userId) => {
    const own = codes.filter((c) => c.userId === userId);
    return { id: userId, userId, code: own.map((c) => c.code).join(", "), clicks: own.reduce((n, c) => n + c.clicks, 0), friends: own.reduce((n, c) => n + (friendsOf.get(c.id) ?? 0), 0) };
  });
  const active = clients.filter((c) => c.clicks > 0 || c.friends > 0);
  const rows = await Promise.all(active.slice(0, 100).map(async (c) => ({ c, balance: await shareBalance(businessId, c.userId) })));
  const vi = locale === "vi";
  const fi = locale === "fi";
  const L = (a: string, b: string, f: string) => (vi ? a : fi ? f : b);
  const totalEarned = points.filter((p) => p.kind === "FIRST" || p.kind === "REPEAT").reduce((n, p) => n + p.amountCents, 0);
  const totalSpent = -points.filter((p) => p.kind === "SPENT").reduce((n, p) => n + p.amountCents, 0);

  return (
    <div className="space-y-6">
      {!owned.isOwner && <ReadOnlyBanner locale={locale} />}
      <div>
        <h1 className="text-2xl font-extrabold text-ink-900">{shareStrings(locale).title}</h1>
        <p className="mt-1 max-w-2xl text-[15px] leading-relaxed text-ink-600">
          {L(
            "Khách gửi link hoặc mã của họ cho bạn bè. Bạn bè được giảm ngay lần đầu; người giới thiệu nhận điểm khi bạn bè đã đến làm, và thêm điểm khi bạn bè quay lại. Điểm dùng để trả dịch vụ ở tiệm hoặc tặng người khác, không đổi ra tiền.",
            "Clients send their link or code to friends. Friends get money off their first visit; the sharer gets points once the friend has been, and a little more on later visits. Points pay for services here or are given to someone; they are never cash.",
            "Asiakkaat lähettävät linkkinsä tai koodinsa ystäville. Ystävä saa alennuksen ensikäynnistä; suosittelija saa pisteitä, kun ystävä on käynyt, ja vähän lisää myöhemmistä käynneistä. Pisteillä maksetaan palveluita tai ne annetaan lahjaksi, ei rahaksi."
          )}
        </p>
      </div>
      <Link href="/business/dashboard/marketing/share/stats" className="btn-primary inline-flex">
        {L("Xem thống kê", "See the statistics", "Katso tilastot")}
      </Link>
      {!published?.landingPage?.published && (
        <p className="rounded-2xl bg-[#fbf4e2] px-5 py-4 text-[15px] font-semibold text-ink-900">
          {L("Website của tiệm chưa đăng, nên khách chưa chia sẻ được. Đăng website ở mục Website.", "Your website isn't published yet, so clients can't share. Publish it under Website.", "Verkkosivusi ei ole vielä julkaistu, joten asiakkaat eivät voi jakaa. Julkaise se kohdasta Verkkosivu.")}
        </p>
      )}
      {branches.length > 1 && (
        <p className="rounded-2xl bg-primary-50 px-5 py-4 text-[15px] leading-relaxed text-ink-900 ring-1 ring-primary-100">
          <b>{L(`Một chương trình cho cả ${branches.length} tiệm`, `One programme for all ${branches.length} salons`, `Yksi ohjelma kaikille ${branches.length} salongille`)}: {branches.map((x) => x.name).join(", ")}.</b>{" "}
          {L("Bật, tắt, mức giảm, nội dung và ảnh bạn lưu ở đây áp dụng cho tất cả.", "Switching it on or off, the percents, the texts and the pictures you save here apply to all of them.", "Tässä tallentamasi tila, prosentit, tekstit ja kuvat koskevat kaikkia.")}
        </p>
      )}
      <ShareSettingsForm initial={settings} locale={locale} readOnly={!owned.isOwner} today={today} />
      <ShareMailSwitches initial={inviteMail} locale={locale} readOnly={!owned.isOwner} />
      <SalonAdsSettingsForm initial={ads} locale={locale} readOnly={!owned.isOwner} />
      {(stage === "TRIAL" || stage === "SCHEDULED") && <ShareTrial locale={locale} pageUrl={sharePageUrl(locale, businessId)} rows={trialRows} readOnly={!owned.isOwner} />}
      {waiting.length > 0 && (
        <section className={CARD}>
          <h2 className="text-lg font-extrabold text-ink-900">{L("Điểm đang chờ báo cáo", "Points waiting for a report", "Pisteet odottavat raporttia")} ({waiting.length})</h2>
          <p className="mt-1 text-sm text-ink-600">
            {L("Bạn bè đã đến làm, nhưng người giới thiệu chưa có điểm vì báo cáo thu nhập chưa được duyệt. Khách không đến thì đánh dấu trong lịch hẹn.", "These friends' visits are over, but the sharer gets no points until the income report is approved. Mark no-shows in the calendar.", "Ystävien käynnit ovat ohi, mutta suosittelija saa pisteet vasta, kun tuloraportti on hyväksytty. Merkitse saapumatta jääneet kalenteriin.")}
          </p>
          <ul className="mt-3 divide-y divide-ink-100 text-sm">
            {waiting.slice(0, 50).map((w) => (
              <li key={w.id} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2.5">
                <span>
                  <b>{w.friend || "—"}</b> · {w.service}
                  {w.staff && ` · ${w.staff}`}
                  <span className="block text-xs text-ink-500">{when(w.startsAt)}</span>
                </span>
                <span className="font-semibold text-ink-700">
                  {!w.report
                    ? L("Chưa báo cáo", "No report yet", "Raportti puuttuu")
                    : w.report === "PENDING"
                      ? L("Chờ bạn duyệt", "Waiting for your approval", "Odottaa hyväksyntääsi")
                      : w.report === "REJECTED"
                        ? L("Đã trả lại nhân viên", "Sent back to staff", "Palautettu työntekijälle")
                        : L("Chờ báo cáo của nhân viên khác", "Waiting for another staff member's report", "Odottaa toisen työntekijän raporttia")}
                </span>
              </li>
            ))}
          </ul>
          <Link href="/business/dashboard/income" className="btn-primary mt-3 inline-flex">
            {L("Mở Doanh thu", "Open Income", "Avaa Tulot")}
          </Link>
        </section>
      )}
      <ShareTextsEditor
        initial={texts}
        locale={locale}
        startLang={business.defaultLocale}
        readOnly={!owned.isOwner}
        example={{
          salon: business.name,
          address: [business.addressLine, business.city].filter(Boolean).join(", "),
          percent: settings.friendDefault,
          code: "ANNA27",
          linkAll: shareShortLink(SITE_URL, "X7K2M9PQ"),
          service: firstService ? { name: firstService.name, price: firstService.priceCents > 0 ? formatMoney(firstService.priceCents, firstService.currency, locale) : "", link: shareShortLink(SITE_URL, "X7K2M9PQ", firstService.id) } : null,
        }}
      />
      <ShareMediaEditor initial={media} locale={locale} readOnly={!owned.isOwner} />
      <section className={CARD}>
        <h2 className="text-lg font-extrabold text-ink-900">{L("Người giới thiệu", "Sharers", "Suosittelijat")}</h2>
        <p className="mt-1 text-sm text-ink-600">
          {L(`Điểm đã cộng: ${money(totalEarned)} · Điểm khách đã dùng: ${money(totalSpent)} · Mã quà chưa hủy: ${gifts}`, `Points given: ${money(totalEarned)} · Points spent: ${money(totalSpent)} · Gift codes: ${gifts}`, `Pisteitä annettu: ${money(totalEarned)} · Käytetty: ${money(totalSpent)} · Lahjakoodeja: ${gifts}`)}
        </p>
        {branches.length > 1 && (
          <p className="mt-1 text-sm text-ink-600">
            {L("Khách dùng chung điểm ở: ", "Clients' points work at: ", "Asiakkaiden pisteet käyvät näissä: ")}
            {branches.map((x) => x.name).join(", ")}.
          </p>
        )}
        {rows.length ? (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="text-ink-500">
                <tr>
                  <th className="py-2 pr-3">{L("Khách", "Client", "Asiakas")}</th>
                  <th className="py-2 pr-3">{L("Mã", "Code", "Koodi")}</th>
                  <th className="py-2 pr-3">{L("Mở link", "Opened", "Avattu")}</th>
                  <th className="py-2 pr-3">{L("Bạn bè", "Friends", "Ystävät")}</th>
                  <th className="py-2 pr-3">{L("Điểm đã nhận", "Earned", "Ansaittu")}</th>
                  <th className="py-2">{L("Điểm còn", "Balance", "Saldo")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink-100">
                {rows.map(({ c, balance }) => {
                  const u = users.get(c.userId);
                  return (
                    <tr key={c.id}>
                      <td className="py-2.5 pr-3">
                        <b>{shortName(u?.name) || "—"}</b>
                        <span className="block text-xs text-ink-500">{u?.email}</span>
                      </td>
                      <td className="py-2.5 pr-3 font-mono font-bold">{c.code}</td>
                      <td className="py-2.5 pr-3">{c.clicks}</td>
                      <td className="py-2.5 pr-3">{c.friends}</td>
                      <td className="py-2.5 pr-3">{money(earned(c.userId))}</td>
                      <td className="py-2.5 font-bold">{money(balance)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mt-3 text-sm text-ink-500">{L("Chưa có ai chia sẻ.", "Nobody has shared yet.", "Kukaan ei ole vielä jakanut.")}</p>
        )}
      </section>
    </div>
  );
}

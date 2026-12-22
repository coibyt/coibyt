import { auth } from "@/auth";
import { redirect } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/email/ui";
import { shareShortLink } from "@/lib/share/short";
import { formatMoney } from "@/lib/money";
import { brandOf, friendChoices, splitFor, MAX_RENAMES } from "@/lib/share/config";
import { activeShare, ensureShareCode, giftLeft, livePoints, loadShareTexts, pointsBranches, shareBalance, shareCodesOf, shortName } from "@/lib/share/server";
import { textsFor } from "@/lib/share/texts";
import { shareStrings } from "@/lib/share/strings";
import { ShareKit, type ShareKitData } from "@/components/share/share-kit";

/** "Share with friends": the customer's code and link at each salon that has it, ready posts,
 * their points, their friends and gifts. Signed-in customers only, and only their own data. */
export default async function MySharePage({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ b?: string }> }) {
  const { locale } = await params;
  const { b: wanted } = await searchParams;
  const session = await auth();
  if (!session?.user) {
    redirect({ href: `/auth/sign-in?callbackUrl=${encodeURIComponent(`/account/share${wanted ? `?b=${wanted}` : ""}`)}`, locale });
    return null;
  }
  const userId = session.user.id;
  const s = shareStrings(locale);

  // Salons they have booked at or already share, that have sharing on.
  const [booked, coded] = await Promise.all([
    prisma.booking.findMany({ where: { customerId: userId, status: { not: "CANCELLED" } }, select: { businessId: true }, distinct: ["businessId"], take: 50 }),
    prisma.shareCode.findMany({ where: { userId }, select: { businessId: true } }),
  ]);
  const ids = [...new Set([...(wanted ? [wanted] : []), ...booked.map((x) => x.businessId), ...coded.map((x) => x.businessId)])];
  const open = (await Promise.all(ids.map(async (id) => ((await activeShare(id, { userId })) ? id : null)))).filter((x): x is string => !!x);
  // An owner's branches are one programme: one entry for all of them.
  const salons: { ids: string[]; id: string; name: string }[] = [];
  for (const id of open) {
    if (salons.some((x) => x.ids.includes(id))) continue;
    const all = await pointsBranches(id);
    salons.push({ ids: all.map((x) => x.id), id, name: (all.length > 1 && brandOf(all.map((x) => x.name)).brand) || (all.find((x) => x.id === id)?.name ?? "") });
  }
  const chosen = open.includes(wanted ?? "") ? wanted! : open[0];

  if (!chosen) {
    return (
      <div className="container max-w-2xl py-10">
        <h1 className="text-2xl font-extrabold text-ink-900">{s.title}</h1>
        <p className="mt-3 text-[15px] text-ink-600">{wanted ? s.off : s.noSalons}</p>
      </div>
    );
  }

  // The one code they use; services and pictures are those of the branch it was made at.
  const code = await ensureShareCode(chosen, userId);
  const current = code.businessId;
  const settings = (await activeShare(current, { userId })) ?? (await activeShare(chosen, { userId }))!;
  const trial = settings.isTrial;
  const codes = await shareCodesOf(current, userId);
  const codeIds = { in: codes.map((x) => x.id) };
  // Points and gifts are one purse for all branches of the owner.
  const branches = await pointsBranches(current);
  const purse = { in: branches.map((x) => x.id) };
  const [business, services, balance, friends, history, gifts, me] = await Promise.all([
    prisma.business.findUniqueOrThrow({ where: { id: current }, select: { id: true, slug: true, name: true, addressLine: true, city: true, defaultCurrency: true, defaultLocale: true } }),
    prisma.service.findMany({ where: { businessId: current, active: true, bookingMode: "STAFF" }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }], select: { id: true, name: true, priceCents: true, currency: true, videoUrl: true }, take: 80 }),
    shareBalance(current, userId, trial),
    // In a trial the friends are the test bookings themselves.
    trial
      ? prisma.booking
          .findMany({ where: { shareCodeId: codeIds, shareTrial: true }, orderBy: { createdAt: "desc" }, take: 100, select: { id: true, customerId: true } })
          .then((r) => r.map((x) => ({ friendUserId: x.customerId, firstBookingId: x.id })))
      : prisma.shareFriend.findMany({ where: { shareCodeId: codeIds }, orderBy: { createdAt: "desc" }, take: 100, select: { friendUserId: true, firstBookingId: true } }),
    prisma.sharePoint.findMany({ where: { businessId: purse, userId, trial }, orderBy: { createdAt: "desc" }, take: 50 }).then((r) => livePoints(r)),
    prisma.shareGift.findMany({ where: { businessId: purse, fromUserId: userId, trial }, orderBy: { createdAt: "desc" }, take: 30 }),
    prisma.user.findUnique({ where: { id: userId }, select: { name: true } }),
  ]);
  const [friendUsers, firstBookings] = await Promise.all([
    prisma.user.findMany({ where: { id: { in: friends.map((f) => f.friendUserId) } }, select: { id: true, name: true } }),
    prisma.booking.findMany({ where: { id: { in: friends.map((f) => f.firstBookingId) } }, select: { id: true, status: true, shareRewardAt: true, startsAt: true } }),
  ]);
  const nameOf = new Map(friendUsers.map((u) => [u.id, shortName(u.name)]));
  const bookingOf = new Map(firstBookings.map((x) => [x.id, x]));
  const money = (c: number) => formatMoney(c, business.defaultCurrency, locale);
  const day = new Intl.DateTimeFormat(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { dateStyle: "short" });
  const split = splitFor(settings, code.sharerPercent == null ? null : settings.totalPercent - code.sharerPercent);
  const leftOf = new Map(await Promise.all(gifts.map(async (g) => [g.id, g.cancelledAt ? 0 : await giftLeft(g)] as const)));
  const lang = locale === business.defaultLocale ? "" : `&locale=${locale}`;

  const friendRows = friends.map((f) => {
    const fb = bookingOf.get(f.firstBookingId);
    return { name: nameOf.get(f.friendUserId) || "—", date: fb ? day.format(fb.startsAt) : "", status: !fb || fb.status === "CANCELLED" || fb.status === "NO_SHOW" ? "CANCELLED" : fb.shareRewardAt ? "DONE" : "BOOKED" };
  });
  const { brand, places } = brandOf(branches.map((x) => x.name));
  const many = branches.length > 1;
  const data: ShareKitData = {
    locale,
    businessId: business.id,
    salon: (many && brand) || business.name,
    address: many ? places.join(", ") : [business.addressLine, business.city].filter(Boolean).join(", "),
    code: code.code,
    linkKey: code.linkKey,
    renamesLeft: Math.max(0, MAX_RENAMES - code.renames),
    reportEmails: code.reportEmails,
    me: shortName(me?.name).split(" ")[0] ?? "",
    total: settings.totalPercent,
    friend: split.friend,
    choices: settings.allowSplit ? friendChoices(settings) : [],
    repeatPercent: settings.repeatPercent,
    bookingLink: shareShortLink(SITE_URL, code.linkKey, null, lang.slice(8)),
    services: services.map((x) => ({ id: x.id, name: x.name, price: x.priceCents > 0 ? formatMoney(x.priceCents, x.currency, locale) : "", video: x.videoUrl, link: shareShortLink(SITE_URL, code.linkKey, x.id, lang.slice(8)) })),
    imageBase: `${SITE_URL}/api/share/image?k=${code.linkKey}&l=${locale}`,
    balance: money(Math.max(0, balance)),
    pointsAt: many ? places : [],
    currency: business.defaultCurrency,
    stats: { clicks: codes.reduce((n, x) => n + x.clicks, 0), booked: friendRows.filter((r) => r.status !== "CANCELLED").length, came: friendRows.filter((r) => r.status === "DONE").length },
    friends: friendRows,
    history: history.map((h) => ({ id: h.id, kind: h.kind, amount: (h.amountCents > 0 ? "+" : "−") + money(Math.abs(h.amountCents)), date: day.format(h.createdAt) })),
    gifts: gifts.map((g) => ({ id: g.id, code: g.code, amount: money(g.amountCents), toName: g.toName ?? "", sentTo: g.sentTo ?? "", left: money(leftOf.get(g.id) ?? 0), state: g.cancelledAt ? "BACK" : leftOf.get(g.id) === g.amountCents ? "OPEN" : leftOf.get(g.id) ? "PART" : "USED" })),
    salons: salons.length > 1 ? salons.map((x) => ({ id: x.ids.includes(current) ? current : x.id, name: x.name })) : [],
    texts: textsFor(await loadShareTexts(current), locale),
  };
  if (!trial) return <ShareKit data={data} />;
  return (
    <>
      <div className="container max-w-2xl pt-6">
        <p className="rounded-2xl bg-primary-50 px-5 py-4 text-[15px] font-semibold text-ink-900 ring-1 ring-primary-100">{s.trialBanner}</p>
      </div>
      <ShareKit data={data} />
    </>
  );
}

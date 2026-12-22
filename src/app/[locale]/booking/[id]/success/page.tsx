import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/money";
import { Link } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { CancellationPolicyLink } from "@/components/cancellation-policy-link";
import { FollowButton } from "@/components/follow-button";
import { BusinessChatButton } from "@/components/business-chat-button";
import { auth } from "@/auth";
import { bookingProtectStrings } from "@/lib/booking-protect-strings";
import { activeShare, giftLeft, pointsBranches } from "@/lib/share/server";
import { splitFor } from "@/lib/share/config";
import { shareStrings } from "@/lib/share/strings";
import { ShareJoinCard } from "@/components/share/share-join-card";

export default async function BookingSuccessPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ provider?: string; pending?: string }>;
}) {
  const { locale, id } = await params;
  const { provider, pending } = await searchParams;
  const t = await getTranslations("payment");

  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { business: true, service: true, addOns: true, extraServices: true, payment: { select: { provider: true } } },
  });
  if (!booking) notFound();
  // "Payment successful" only for a booking that went through an online checkout. The address
  // alone can't say: its ?provider= is lost when the page is opened again or in another language.
  const isBankTransfer = booking.payment?.provider === "BANK_TRANSFER" || (!booking.payment && provider === "bank_transfer");
  const isOnline = !!booking.payment && !isBankTransfer;
  // Neither: paid at the salon, unless it also takes transfers and the address doesn't say which.
  const isCash = !isOnline && !isBankTransfer && (provider === "cash" || !booking.business.bankAccountNumber);
  const isPending = !!pending || booking.status === "PENDING_APPROVAL";

  const session = await auth();
  const [followerCount, isFollowing] = await Promise.all([
    prisma.businessFollow.count({ where: { businessId: booking.businessId } }),
    session?.user
      ? prisma.businessFollow
          .findUnique({
            where: {
              businessId_customerId: { businessId: booking.businessId, customerId: session.user.id },
            },
          })
          .then((f) => !!f)
      : false,
  ]);

  // Share with friends: invite the customer to share, when the salon has it on.
  const share = await activeShare(booking.businessId, { userId: session?.user?.id }).catch(() => null);
  const S = shareStrings(locale);
  const [salons, ownCode] = share
    ? await Promise.all([
        pointsBranches(booking.businessId),
        session?.user ? prisma.shareCode.findUnique({ where: { businessId_userId: { businessId: booking.businessId, userId: session.user.id } }, select: { sharerPercent: true } }) : null,
      ])
    : [[], null];
  // Someone who already shares sees the split they chose.
  const split = share && splitFor(share, ownCode?.sharerPercent == null ? null : share.totalPercent - ownCode.sharerPercent);
  // Paid with a points gift card: what is left on it.
  const gift = booking.shareGiftId && session?.user?.id === booking.customerId ? await prisma.shareGift.findUnique({ where: { id: booking.shareGiftId } }) : null;
  const giftRest = gift ? await giftLeft(gift) : 0;

  return (
    <div className="container flex max-w-lg flex-col items-center gap-4 py-20 text-center">
      <CheckCircle2 className="h-14 w-14 text-sage-500" />
      <h1 className="text-2xl font-bold text-ink-900">
        {isPending
          ? bookingProtectStrings(locale).pendingTitle
          : !isOnline
            ? locale === "vi"
              ? "Đặt lịch thành công!"
              : locale === "fi" ? "Varaus vahvistettu!" : "Booking confirmed!"
            : t("success")}
      </h1>
      {isPending && (
        <p className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {bookingProtectStrings(locale).pendingNote}
        </p>
      )}
      <div className="card w-full space-y-2 p-5 text-left">
        <p className="font-semibold text-ink-900">{booking.service.name}</p>
        <p className="text-sm text-ink-400">{booking.business.name}</p>
        <p className="text-sm text-ink-700">
          {booking.startsAt.toLocaleString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US", {
            dateStyle: "full",
            timeStyle: "short",
            timeZone: booking.business.timezone,
          })}
        </p>
        {booking.extraServices.map((s) => (
          <p key={s.id} className="text-sm text-ink-700">
            + {s.name} ({formatMoney(s.priceCents, booking.currency, locale)})
          </p>
        ))}
        {booking.addOns.map((a) => (
          <p key={a.id} className="text-sm text-ink-700">
            + {a.name} ({formatMoney(a.priceCents, booking.currency, locale)})
          </p>
        ))}
        {!!booking.campaignDiscountCents && (
          <p className="text-sm font-medium text-teal-600">
            {locale === "vi" ? "Đã giảm theo ưu đãi" : locale === "fi" ? "Etu vähennetty" : "Offer taken off"}: −
            {formatMoney(booking.campaignDiscountCents, booking.currency, locale)}
          </p>
        )}
        <div className="flex items-center justify-between border-t border-ink-100 pt-2">
          <span className="text-sm text-ink-400">{isCash ? t("cash") : undefined}</span>
          <span className="font-bold text-ink-900">
            {formatMoney(booking.priceCents, booking.currency, locale)}
          </span>
        </div>
      </div>
      {isCash && <p className="text-sm text-ink-400">{t("cashNotice")}</p>}
      {isBankTransfer && (
        <div className="w-full space-y-2 text-left">
          <p className="text-sm text-ink-400">{t("bankTransferNotice")}</p>
          {(booking.business.bankName || booking.business.bankAccountNumber) && (
            <div className="space-y-1 rounded-xl border border-primary-100 bg-primary-50 p-3 text-xs text-ink-900">
              {booking.business.bankName && (
                <p>
                  <span className="text-ink-400">{locale === "vi" ? "Ngân hàng: " : locale === "fi" ? "Pankki: " : "Bank: "}</span>
                  {booking.business.bankName}
                </p>
              )}
              {booking.business.bankAccountNumber && (
                <p>
                  <span className="text-ink-400">
                    {locale === "vi" ? "Số tài khoản: " : locale === "fi" ? "Tilinumero: " : "Account number: "}
                  </span>
                  {booking.business.bankAccountNumber}
                </p>
              )}
              {booking.business.bankAccountName && (
                <p>
                  <span className="text-ink-400">
                    {locale === "vi" ? "Chủ tài khoản: " : locale === "fi" ? "Tilinomistaja: " : "Account holder: "}
                  </span>
                  {booking.business.bankAccountName}
                </p>
              )}
              {booking.business.bankBic && (
                <p>
                  <span className="text-ink-400">BIC/SWIFT: </span>
                  {booking.business.bankBic}
                </p>
              )}
            </div>
          )}
        </div>
      )}
      {gift && giftRest > 0 && (
        <div className="w-full rounded-3xl bg-primary-50 p-5 text-left ring-1 ring-primary-100">
          <p className="text-[15px] font-semibold text-ink-900">{S.giftLeftAfter(formatMoney(giftRest, booking.currency, locale))}</p>
          <a href={`/g/${gift.code}?locale=${locale}`} className="mt-2 inline-flex min-h-[44px] items-center font-bold text-primary-700 underline">
            {S.giftSee}
          </a>
        </div>
      )}
      {share && split && (
        <ShareJoinCard
          locale={locale}
          salon={booking.business.name}
          friend={split.friend}
          sharer={split.sharer}
          repeatPercent={share.repeatPercent}
          repeatMonths={share.repeatMonths}
          salons={salons.length}
          href={`/account/share?b=${booking.businessId}`}
        />
      )}
      <Link href="/account/bookings" className={share ? "btn-outline" : "btn-primary"}>
        {locale === "vi" ? "Xem lịch hẹn của tôi" : locale === "fi" ? "Näytä varaukseni" : "View my bookings"}
      </Link>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <FollowButton
          businessSlug={booking.business.slug}
          initialFollowing={isFollowing}
          initialFollowerCount={followerCount}
          locale={locale}
        />
        <BusinessChatButton
          businessSlug={booking.business.slug}
          businessName={booking.business.name}
          locale={locale}
        />
      </div>
      {booking.business.cancellationPolicy && (
        <CancellationPolicyLink policy={booking.business.cancellationPolicy} locale={locale} />
      )}
    </div>
  );
}

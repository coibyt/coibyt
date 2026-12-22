import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { findUsableVoucher, voucherCookie } from "@/lib/loyalty-voucher";
import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import { ChevronLeft, Clock } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { formatMoney } from "@/lib/money";
import { BookingWidget } from "@/components/booking-widget";
import { ServiceGallery } from "@/components/service-gallery";
import { AffiliateCookieSetter } from "@/components/affiliate-cookie-setter";
import { SalonAds } from "@/components/salon-ads";
import { salonAdsFor } from "@/lib/salon-ads";
import { ClassBooking } from "@/components/life/class-booking";
import { PartyBooking } from "@/components/life/party-booking";
import { ResourceBooking } from "@/components/life/resource-booking";
import { StayBooking } from "@/components/life/stay-booking";
import { AtHomeBooking } from "@/components/life/at-home-booking";
import { auth } from "@/auth";
import { sitePrefix } from "@/lib/site-content";

async function usableVoucherCode(businessId: string) {
  const code = (await cookies()).get(voucherCookie(businessId))?.value;
  return code && (await findUsableVoucher(businessId, code)) ? code : undefined;
}

export default async function BookServicePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug: string; serviceId: string }>;
  searchParams: Promise<{ extra?: string; date?: string; time?: string; staff?: string }>;
}) {
  const { locale, slug, serviceId } = await params;
  const { extra, date, time, staff } = await searchParams;
  const extraServiceIds = extra?.split(",").filter(Boolean) ?? [];

  const business = await prisma.business.findUnique({
    where: { slug },
    select: {
      id: true,
      slug: true,
      name: true,
      status: true,
      logoUrl: true,
      timezone: true,
      bankName: true,
      bankAccountNumber: true,
      bankAccountName: true,
      bankBic: true,
      cancellationPolicy: true,
      cancellationWindowHours: true,
    },
  });
  if (!business || business.status !== "APPROVED") notFound();

  const service = await prisma.service.findFirst({
    where: { id: serviceId, businessId: business.id, active: true },
    include: {
      staff: {
        include: { staff: { include: { avatar: { select: { id: true, updatedAt: true } } } } },
      },
      addOns: {
        where: { addOn: { active: true } },
        include: { addOn: true },
      },
      images: { select: { id: true }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }] },
    },
  });
  if (!service) notFound();

  const extraServices = extraServiceIds.length
    ? await prisma.service.findMany({
        where: { id: { in: extraServiceIds }, businessId: business.id, active: true },
        select: { id: true, name: true, priceCents: true, durationMin: true },
      })
    : [];

  const staffOptions = service.staff.filter((s) => s.staff.active);
  const addOnOptions = service.addOns.map((link) => ({
    id: link.addOn.id,
    name: link.addOn.name,
    priceCents: link.addOn.priceCents,
    durationMin: link.addOn.durationMin,
  }));

  const ads = await salonAdsFor(business.id);

  return (
    <div className="min-h-screen bg-mist-50">
      {ads && <SalonAds {...ads} from="booking" locale={locale} withBanner />}
      <div className="container max-w-3xl pb-10 pt-6 sm:pt-10">
      <Suspense fallback={null}>
        <AffiliateCookieSetter businessId={business.id} />
      </Suspense>
      <Link
        href={`/b/${business.slug}`}
        className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-ink-700 hover:text-primary-600"
      >
        <ChevronLeft className="h-4 w-4" />
        {business.name}
      </Link>
      <ServiceGallery imageIds={service.images.map((i) => i.id)} name={service.name} rounded="rounded-[28px]" />
      <div className="relative mb-5 overflow-hidden rounded-[28px] bg-gradient-to-br from-primary-700 via-primary-800 to-primary-900 p-5 text-white shadow-xl shadow-primary-900/10 sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-coral-400/25 blur-3xl" />
        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white text-xl font-extrabold text-primary-600">
            {business.logoUrl ? (
              <Image src={business.logoUrl} alt="" width={56} height={56} className="h-full w-full object-contain" />
            ) : (
              business.name.charAt(0)
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm text-primary-100">{business.name}</p>
            <h1 className="text-xl font-extrabold leading-tight tracking-tight sm:text-2xl">{service.name}</h1>
            <p className="mt-1 inline-flex items-center gap-1 text-sm text-primary-100">
              <Clock className="h-3.5 w-3.5" />
              {service.bookingMode === "STAY" ? (locale === "vi" ? "/ bé / đêm" : locale === "fi" ? "/ lemmikki / yö" : "/ pet / night") : `${service.durationMin} min`}
            </p>
          </div>
          <span className="shrink-0 text-xl font-extrabold text-peach-200 sm:text-2xl">
            {service.priceCents > 0 || service.bookingMode !== "PARTY" ? formatMoney(service.priceCents, service.currency, locale) : null}
          </span>
        </div>
      </div>

      {service.bookingMode === "STAY" ? (
        // VaraaAi Life pet hotel stay: its own booking path (src/lib/life/stays.ts).
        <StayBooking
          serviceId={service.id}
          priceCents={service.priceCents}
          currency={service.currency}
          locale={locale}
          signedIn={!!(await auth())?.user}
          signInHref={`${sitePrefix(locale)}/auth/sign-in?callbackUrl=${encodeURIComponent(`/b/${business.slug}/book/${service.id}`)}`}
        />
      ) : service.bookingMode === "RESOURCE" ? (
        // VaraaAi Life court or room: its own booking path (src/lib/life/resources.ts).
        <ResourceBooking
          serviceId={service.id}
          priceCents={service.priceCents}
          currency={service.currency}
          unitMin={service.durationMin}
          locale={locale}
          timezone={business.timezone}
          signedIn={!!(await auth())?.user}
          signInHref={`${sitePrefix(locale)}/auth/sign-in?callbackUrl=${encodeURIComponent(`/b/${business.slug}/book/${service.id}`)}`}
        />
      ) : service.bookingMode === "PARTY" ? (
        // VaraaAi Life restaurant table: its own booking path (src/lib/life/party.ts).
        <PartyBooking
          serviceId={service.id}
          priceCents={service.priceCents}
          currency={service.currency}
          maxParty={service.maxPartySize ?? service.capacity ?? 8}
          locale={locale}
          timezone={business.timezone}
          signedIn={!!(await auth())?.user}
          signInHref={`${sitePrefix(locale)}/auth/sign-in?callbackUrl=${encodeURIComponent(`/b/${business.slug}/book/${service.id}`)}`}
        />
      ) : service.bookingMode === "CLASS" ? (
        // VaraaAi Life group class: its own booking path (src/lib/life/classes.ts).
        <ClassBooking
          serviceId={service.id}
          priceCents={service.priceCents}
          currency={service.currency}
          locale={locale}
          timezone={business.timezone}
          signedIn={!!(await auth())?.user}
          signInHref={`${sitePrefix(locale)}/auth/sign-in?callbackUrl=${encodeURIComponent(`/b/${business.slug}/book/${service.id}`)}`}
        />
      ) : service.atCustomerAddress ? (
        // VaraaAi Life at-home service: the customer's address, then the usual times (src/app/api/life/athome).
        <AtHomeBooking
          businessSlug={business.slug}
          serviceId={service.id}
          priceCents={service.priceCents}
          currency={service.currency}
          locale={locale}
          timezone={business.timezone}
          signedIn={!!(await auth())?.user}
          signInHref={`${sitePrefix(locale)}/auth/sign-in?callbackUrl=${encodeURIComponent(`/b/${business.slug}/book/${service.id}`)}`}
        />
      ) : (
      <BookingWidget
        // A loyalty reward code from its "book with this code" link (src/app/api/loyalty/use).
        // Only while it can still be used, so an old cookie never shows an error.
        initialDiscountCode={await usableVoucherCode(business.id)}
        businessSlug={business.slug}
        service={{
          id: service.id,
          name: service.name,
          priceCents: service.priceCents,
          depositCents: service.depositCents,
          currency: service.currency,
          durationMin: service.durationMin,
        }}
        staffOptions={staffOptions.map((link) => ({
          id: link.staff.id,
          name: link.staff.name,
          avatarUrl: link.staff.avatar
            ? `/api/staff-avatar/${link.staff.id}?v=${link.staff.avatar.updatedAt.getTime()}`
            : null,
          priceCentsOverride: link.priceCentsOverride,
          durationMinOverride: link.durationMinOverride,
          staffMessage: link.staff.staffMessage,
          videoUrls: Array.isArray(link.staff.videoUrls) ? (link.staff.videoUrls as string[]) : [],
        }))}
        addOnOptions={addOnOptions}
        extraServices={extraServices}
        bankInfo={{
          bankName: business.bankName,
          bankAccountNumber: business.bankAccountNumber,
          bankAccountName: business.bankAccountName,
          bankBic: business.bankBic,
        }}
        cancellationPolicy={business.cancellationPolicy}
        cancellationWindowHours={business.cancellationWindowHours}
        locale={locale}
        businessTimezone={business.timezone}
        initialDate={date}
        initialTime={time}
        initialStaffId={staff}
      />
      )}
      </div>
    </div>
  );
}

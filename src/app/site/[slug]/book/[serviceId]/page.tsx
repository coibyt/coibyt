import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ChevronLeft, Clock } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatMoney, formatServicePrice } from "@/lib/money";
import { getSiteBranches } from "@/lib/site-branches";
import { resolveSiteLocale, siteAccess, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { SiteShell } from "@/components/site-shell";
import { EmbedProviders } from "@/app/embed/providers";
import { BookingWidget } from "@/components/booking-widget";
import { ClassBooking } from "@/components/life/class-booking";
import { PartyBooking } from "@/components/life/party-booking";
import { ResourceBooking } from "@/components/life/resource-booking";
import { StayBooking } from "@/components/life/stay-booking";
import { AtHomeBooking } from "@/components/life/at-home-booking";
import { sitePrefix } from "@/lib/site-content";
import { ServiceGallery } from "@/components/service-gallery";
import { AffiliateCookieSetter } from "@/components/affiliate-cookie-setter";
import { cookies } from "next/headers";
import { ShareLinkCatcher } from "@/components/share/share-link-catcher";
import { codeFromLink, pointsBranchIds } from "@/lib/share/server";
import { SITE_URL } from "@/lib/email/ui";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; serviceId: string }>;
  searchParams: Promise<{ r?: string; locale?: string }>;
}): Promise<Metadata> {
  const { slug, serviceId } = await params;
  const { r, locale } = await searchParams;
  const service = await prisma.service.findFirst({
    where: { id: serviceId, business: { slug }, active: true },
    select: { name: true, business: { select: { name: true } } },
  });
  if (!service) return {};
  const title = `${service.name} | ${service.business.name}`;
  // A sharer's link shows the picture with the friend's discount and code.
  const image = r && /^[A-Za-z0-9]{4,16}$/.test(r) ? `${SITE_URL}/api/share/image?k=${r}&s=${serviceId}${locale ? `&l=${encodeURIComponent(locale)}` : ""}` : null;
  return { title, robots: { index: false }, ...(image ? { openGraph: { title, siteName: service.business.name, images: [{ url: image, width: 1200, height: 630 }] }, twitter: { card: "summary_large_image", images: [image] } } : {}) };
}

/** Booking inside the salon's own website: the same booking flow as the
 * VaraaAi page, but the salon's header, menu, colours and footer stay. */
export default async function SiteBookServicePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; serviceId: string }>;
  searchParams: Promise<{ locale?: string; extra?: string; date?: string; time?: string; staff?: string; r?: string }>;
}) {
  const { slug, serviceId } = await params;
  const { locale: rawLocale, extra, date, time, staff, r } = await searchParams;
  const extraServiceIds = extra?.split(",").filter(Boolean) ?? [];

  const business = await prisma.business.findUnique({ where: { slug }, select: SITE_BUSINESS_SELECT });
  const { preview } = await siteAccess(business);
  const b = business!;
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);

  const [branches, booking, service, extraServices] = await Promise.all([
    getSiteBranches(b.ownerId),
    prisma.business.findUnique({
      where: { id: b.id },
      select: {
        timezone: true,
        bankName: true,
        bankAccountNumber: true,
        bankAccountName: true,
        bankBic: true,
        cancellationPolicy: true,
        cancellationWindowHours: true,
      },
    }),
    prisma.service.findFirst({
      where: { id: serviceId, businessId: b.id, active: true },
      include: {
        staff: {
          include: { staff: { include: { avatar: { select: { id: true, updatedAt: true } } } } },
        },
        addOns: { where: { addOn: { active: true } }, include: { addOn: true } },
        images: { select: { id: true }, orderBy: [{ sortOrder: "asc" }, { id: "asc" }] },
      },
    }),
    extraServiceIds.length
      ? prisma.service.findMany({
          where: { id: { in: extraServiceIds }, businessId: b.id, active: true },
          select: { id: true, name: true, priceCents: true, durationMin: true },
        })
      : Promise.resolve([]),
  ]);
  if (!service || !booking) notFound();
  // A friend's share link (or its cookie from an earlier page): the code is filled in.
  const jar = await cookies();
  const shareCode = r
    ? await codeFromLink(b.id, r)
    : ((await codeFromLink(b.id, jar.get(`varaaai_share_${b.id}`)?.value)) ?? (await codeFromLink(b.id, jar.get(`varaaai_gift_${b.id}`)?.value)));

  const staffOptions = service.staff.filter((s) => s.staff.active);
  const back = locale === "vi" ? "Tất cả dịch vụ" : locale === "fi" ? "Kaikki palvelut" : "All services";

  return (
    <SiteShell locale={locale} business={b} branches={branches} active="booking" preview={preview} hideMobileBar>
      <EmbedProviders requestedLocale={locale}>
        <div className="bg-lp-bg">
          <div className="container max-w-3xl pb-16 pt-8 sm:pt-12">
            <Suspense fallback={null}>
              <AffiliateCookieSetter businessId={b.id} />
            </Suspense>
            {r && shareCode && <ShareLinkCatcher businessIds={await pointsBranchIds(b.id)} linkKey={r} />}
            <a
              href={`/site/${slug}/booking?locale=${locale}`}
              className="mb-5 inline-flex items-center gap-1 text-sm font-medium text-lp-muted hover:text-lp-accent"
            >
              <ChevronLeft className="h-4 w-4" />
              {back}
            </a>
            <ServiceGallery imageIds={service.images.map((i) => i.id)} name={service.name} />
            <div className="relative mb-6 overflow-hidden rounded-[2rem] bg-lp-deep p-6 text-lp-deep-ink shadow-xl sm:p-8">
              <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-lp-accent/30 blur-3xl" />
              <div className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-lp-gold/25" />
              <div className="relative flex items-center gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-lp-gold">{b.name}</p>
                  <h1 className="mt-2 font-serif text-2xl font-medium leading-tight sm:text-3xl">{service.name}</h1>
                  <p className="mt-2 inline-flex items-center gap-1 text-sm opacity-80">
                    <Clock className="h-3.5 w-3.5" />
                    {service.bookingMode === "STAY" ? (locale === "vi" ? "/ bé / đêm" : locale === "fi" ? "/ lemmikki / yö" : "/ pet / night") : `${service.durationMin} min`}
                  </p>
                </div>
                <span className="shrink-0 font-serif text-2xl text-lp-gold sm:text-3xl">
                  {service.priceCents > 0 || service.bookingMode !== "PARTY" ? formatServicePrice(service.priceCents, service.currency, locale) : null}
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
                signedIn={false}
                signInHref={`https://varaaai.com${sitePrefix(locale)}/auth/sign-in?callbackUrl=${encodeURIComponent(`/b/${b.slug}/book/${service.id}`)}`}
              />
            ) : service.bookingMode === "RESOURCE" ? (
              // VaraaAi Life court or room: its own booking path (src/lib/life/resources.ts).
              <ResourceBooking
                serviceId={service.id}
                priceCents={service.priceCents}
                currency={service.currency}
                unitMin={service.durationMin}
                locale={locale}
                timezone={booking.timezone}
                signedIn={false}
                signInHref={`https://varaaai.com${sitePrefix(locale)}/auth/sign-in?callbackUrl=${encodeURIComponent(`/b/${b.slug}/book/${service.id}`)}`}
              />
            ) : service.bookingMode === "PARTY" ? (
              // VaraaAi Life restaurant table: its own booking path (src/lib/life/party.ts).
              <PartyBooking
                serviceId={service.id}
                priceCents={service.priceCents}
                currency={service.currency}
                maxParty={service.maxPartySize ?? service.capacity ?? 8}
                locale={locale}
                timezone={booking.timezone}
                signedIn={false}
                signInHref={`https://varaaai.com${sitePrefix(locale)}/auth/sign-in?callbackUrl=${encodeURIComponent(`/b/${b.slug}/book/${service.id}`)}`}
              />
            ) : service.bookingMode === "CLASS" ? (
              // VaraaAi Life group class: its own booking path (src/lib/life/classes.ts).
              <ClassBooking
                serviceId={service.id}
                priceCents={service.priceCents}
                currency={service.currency}
                locale={locale}
                timezone={booking.timezone}
                signedIn={false}
                signInHref={`https://varaaai.com${sitePrefix(locale)}/auth/sign-in?callbackUrl=${encodeURIComponent(`/b/${b.slug}/book/${service.id}`)}`}
              />
            ) : service.atCustomerAddress ? (
              // VaraaAi Life at-home service: the customer's address, then the usual times (src/app/api/life/athome).
              <AtHomeBooking
                businessSlug={slug}
                serviceId={service.id}
                priceCents={service.priceCents}
                currency={service.currency}
                locale={locale}
                timezone={booking.timezone}
                signedIn={false}
                signInHref={`https://varaaai.com${sitePrefix(locale)}/auth/sign-in?callbackUrl=${encodeURIComponent(`/b/${b.slug}/book/${service.id}`)}`}
              />
            ) : (
            <BookingWidget
              businessSlug={slug}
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
              addOnOptions={service.addOns.map((link) => ({
                id: link.addOn.id,
                name: link.addOn.name,
                priceCents: link.addOn.priceCents,
                durationMin: link.addOn.durationMin,
              }))}
              extraServices={extraServices}
              bankInfo={{
                bankName: booking.bankName,
                bankAccountNumber: booking.bankAccountNumber,
                bankAccountName: booking.bankAccountName,
                bankBic: booking.bankBic,
              }}
              cancellationPolicy={booking.cancellationPolicy}
              cancellationWindowHours={booking.cancellationWindowHours}
              locale={locale}
              businessTimezone={booking.timezone}
              initialDate={date}
              initialTime={time}
              initialStaffId={staff}
              initialDiscountCode={shareCode ?? undefined}
            />
            )}
          </div>
        </div>
      </EmbedProviders>
    </SiteShell>
  );
}

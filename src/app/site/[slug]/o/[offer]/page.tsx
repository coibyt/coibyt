import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CalendarCheck, Check, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/money";
import { isValidLocale } from "@/i18n/is-valid-locale";
import { siteThemeStyle } from "@/lib/site-theme";
import { directionsUrl, resolveSiteLocale, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { getSiteBranches } from "@/lib/site-branches";
import { SiteShell } from "@/components/site-shell";
import { SITE } from "@/lib/seo";
import { EmbedProviders } from "@/app/embed/providers";
import { BookingWidget } from "@/components/booking-widget";
import { Stars } from "@/components/site-shell";
import { SiteSocialRow } from "@/components/site-social";
import { OfferCountdown } from "@/components/offers/offer-countdown";
import { OfferTracker } from "@/components/offers/offer-tracker";
import { contentFor, offerRunning, readContent, OFFER_LOCALE_NAMES } from "@/lib/offers/types";
import { offerPageStrings } from "@/lib/offers/strings";
import { offerImageUrl } from "@/lib/offers";

// Always fresh: the countdown end, the discount and published state must
// never be served stale from a cache.
export const dynamic = "force-dynamic";

async function load(slug: string, offerSlug: string) {
  const business = await prisma.business.findUnique({
    where: { slug },
    select: {
      ...SITE_BUSINESS_SELECT,
      bankName: true,
      bankAccountNumber: true,
      bankAccountName: true,
      bankBic: true,
      cancellationPolicy: true,
      cancellationWindowHours: true,
      reviews: {
        where: { status: "APPROVED" },
        select: { rating: true, comment: true, createdAt: true, customer: { select: { name: true } } },
        orderBy: { createdAt: "desc" },
        take: 200,
      },
    },
  });
  if (!business || business.status !== "APPROVED") return null;
  const offer = await prisma.offerPage.findUnique({
    where: { businessId_slug: { businessId: business.id, slug: offerSlug } },
    include: { image: { select: { updatedAt: true } } },
  });
  if (!offer) return null;
  return { business, offer };
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; offer: string }>;
  searchParams: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const [{ slug, offer: offerSlug }, { locale: raw }] = await Promise.all([params, searchParams]);
  const data = await load(slug, offerSlug);
  if (!data) return {};
  const { business, offer } = data;
  const locale = raw && isValidLocale(raw) ? raw : offer.defaultLocale;
  const c = contentFor(readContent(offer.content), locale, offer.defaultLocale);
  const img = offerImageUrl(offer);
  const title = c ? `${c.title} · ${business.name}` : business.name;
  return {
    title,
    description: c?.subtitle,
    robots: offer.published ? undefined : { index: false, follow: false },
    openGraph: { title, description: c?.subtitle, images: img ? [{ url: img.startsWith("http") ? img : `${SITE}${img}` }] : undefined },
  };
}

export default async function OfferPublicPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; offer: string }>;
  searchParams: Promise<{ locale?: string }>;
}) {
  const [{ slug, offer: offerSlug }, { locale: raw }] = await Promise.all([params, searchParams]);
  const data = await load(slug, offerSlug);
  if (!data) notFound();
  const { business, offer } = data;

  let preview = false;
  if (!offer.published) {
    const session = await auth();
    if (session?.user?.id !== business.ownerId && session?.user?.role !== "ADMIN") notFound();
    preview = true;
  }

  const contents = readContent(offer.content);
  const locale = raw && isValidLocale(raw) ? raw : isValidLocale(offer.defaultLocale) ? offer.defaultLocale : "en";
  const c = contentFor(contents, locale, offer.defaultLocale);
  if (!c) notFound();
  const s = offerPageStrings(locale);
  const languages = Object.keys(contents).filter((l) => contents[l]?.title);

  const service = offer.serviceId
    ? await prisma.service.findFirst({
        where: { id: offer.serviceId, businessId: business.id, active: true },
        include: {
          staff: { include: { staff: { include: { avatar: { select: { id: true, updatedAt: true } } } } } },
          addOns: { where: { addOn: { active: true } }, include: { addOn: true } },
        },
      })
    : null;

  const running = preview ? !offer.endsAt || offer.endsAt > new Date() : offerRunning(offer);
  const pct = Math.min(90, Math.max(0, offer.discountPercent));
  const priceCents = service?.priceCents ?? 0;
  const offerCents = Math.round(priceCents * (1 - pct / 100));
  const currency = service?.currency ?? "EUR";
  const image = offerImageUrl(offer);
  const rating = business.reviews.length
    ? business.reviews.reduce((sum, r) => sum + r.rating, 0) / business.reviews.length
    : null;
  const quotes = business.reviews.filter((r) => r.comment && r.comment.length > 20 && r.rating >= 4).slice(0, 3);
  const address = [business.addressLine, business.city].filter(Boolean).join(", ");
  const salonHref = business.landingPage?.published
    ? `/site/${business.slug}?locale=${locale}`
    : `${locale === "vi" ? "" : `/${locale}`}/b/${business.slug}`;
  const bookingHref = business.landingPage?.published
    ? `/site/${business.slug}/booking?locale=${locale}`
    : `${locale === "vi" ? "" : `/${locale}`}/b/${business.slug}`;
  const money = (cents: number) => formatMoney(cents, currency, locale);

  const previewBanner = preview && (
    <div className="bg-amber-400 px-4 py-2 text-center text-xs font-semibold text-amber-950">{s.preview}</div>
  );
  const body = (
    <>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-lp-accent/10 blur-3xl" />
          <div className="container relative grid max-w-6xl items-center gap-8 py-8 sm:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
            <div className="relative order-1 lg:order-2">
              {image && (
                <div className="relative overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-45px_rgba(0,0,0,0.55)] ring-1 ring-lp-line">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image} alt="" className="aspect-[4/3] w-full object-cover sm:aspect-[3/2] lg:aspect-[4/5]" />
                </div>
              )}
              {pct > 0 && (
                <div className="absolute -left-3 -top-3 flex h-24 w-24 rotate-[-8deg] flex-col items-center justify-center rounded-full bg-lp-accent text-lp-accent-ink shadow-xl ring-4 ring-lp-bg sm:-left-5 sm:-top-5 sm:h-28 sm:w-28">
                  <span className="font-serif text-3xl font-bold leading-none sm:text-4xl">-{pct}%</span>
                  <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] opacity-90">{s.offerLabel}</span>
                </div>
              )}
            </div>

            <div className="order-2 lg:order-1">
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-lp-gold">
                <Sparkles className="h-3.5 w-3.5" />
                {[s.offerLabel, business.city].filter(Boolean).join(" · ")}
              </p>
              <h1 className="mt-3 font-serif text-[2.1rem] font-semibold leading-[1.1] sm:text-5xl">{c.title}</h1>
              {c.subtitle && <p className="mt-4 max-w-xl text-base leading-relaxed text-lp-muted sm:text-lg">{c.subtitle}</p>}

              {service && (
                <div className="mt-6 flex flex-wrap items-end gap-x-5 gap-y-2">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-lp-muted">{s.now}</p>
                    <p className="font-serif text-4xl font-bold text-lp-accent sm:text-5xl">{money(pct > 0 && running ? offerCents : priceCents)}</p>
                  </div>
                  {pct > 0 && running && (
                    <div className="pb-1.5">
                      <p className="text-sm text-lp-muted line-through">
                        {s.was} {money(priceCents)}
                      </p>
                      <p className="mt-1 inline-block rounded-full bg-lp-gold/15 px-2.5 py-0.5 text-xs font-semibold text-lp-ink">
                        {s.save} {money(priceCents - offerCents)}
                      </p>
                    </div>
                  )}
                  <p className="flex w-full items-center gap-1.5 text-sm text-lp-muted">
                    <Clock className="h-4 w-4" /> {service.name} · {service.durationMin} {s.min}
                  </p>
                </div>
              )}

              {running && offer.endsAt && (
                <div className="mt-6">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-lp-muted">{s.endsIn}</p>
                  <OfferCountdown endsAt={offer.endsAt.toISOString()} labels={s} />
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={running && service ? "#book" : bookingHref}
                  className="inline-flex items-center gap-2 rounded-full bg-lp-accent px-7 py-4 text-base font-semibold text-lp-accent-ink shadow-[0_18px_40px_-15px_rgb(var(--lp-accent)/0.9)] transition-transform hover:-translate-y-0.5"
                >
                  <CalendarCheck className="h-5 w-5" />
                  {running ? c.cta || s.chooseTime : s.seeServices}
                </a>
                {rating !== null && (
                  <span className="flex items-center gap-2 text-sm text-lp-muted">
                    <Stars rating={rating} />
                    <span className="font-semibold text-lp-ink">{rating.toFixed(1)}</span>· {business.reviews.length} {s.reviews}
                  </span>
                )}
              </div>

              <SiteSocialRow contact={business} className="mt-6" />

              {c.bullets.length > 0 && (
                <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  {c.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[15px]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lp-accent/15 text-lp-accent">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              )}
              {c.terms && <p className="mt-5 text-xs text-lp-muted">{c.terms}</p>}
            </div>
          </div>
        </section>

        {/* Booking */}
        <section id="book" className="scroll-mt-24 bg-lp-surface py-12 sm:py-16">
          <div className="container max-w-3xl">
            {running && service ? (
              <>
                <div className="mb-6 text-center">
                  <h2 className="font-serif text-3xl font-semibold">{s.chooseTime}</h2>
                  <p className="mt-2 text-sm text-lp-muted">{s.chooseTimeSub}</p>
                </div>
                <div className="rounded-[2rem] border border-lp-line bg-white p-4 text-ink-900 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] sm:p-8">
                  <EmbedProviders requestedLocale={locale}>
                    <BookingWidget
                      businessSlug={business.slug}
                      service={{
                        id: service.id,
                        name: service.name,
                        priceCents: service.priceCents,
                        depositCents: service.depositCents,
                        currency: service.currency,
                        durationMin: service.durationMin,
                      }}
                      staffOptions={service.staff
                        .filter((l) => l.staff.active)
                        .map((link) => ({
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
                      addOnOptions={service.addOns.map((l) => ({
                        id: l.addOn.id,
                        name: l.addOn.name,
                        priceCents: l.addOn.priceCents,
                        durationMin: l.addOn.durationMin,
                      }))}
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
                      offer={{ id: offer.id, discountPercent: pct, label: `${s.offerLabel} -${pct}%` }}
                    />
                  </EmbedProviders>
                </div>
              </>
            ) : (
              <div className="rounded-[2rem] border border-lp-line bg-lp-card p-8 text-center">
                <h2 className="font-serif text-2xl font-semibold">{running ? c.title : s.ended}</h2>
                <p className="mt-2 text-lp-muted">{s.endedText}</p>
                <a href={bookingHref} className="mt-5 inline-flex rounded-full bg-lp-accent px-6 py-3 font-semibold text-lp-accent-ink">
                  {s.seeServices}
                </a>
              </div>
            )}
          </div>
        </section>

        {/* Reviews */}
        {quotes.length > 0 && (
          <section className="py-12 sm:py-16">
            <div className="container grid max-w-6xl gap-4 md:grid-cols-3">
              {quotes.map((q, i) => (
                <figure key={i} className="rounded-3xl border border-lp-line bg-lp-card p-6">
                  <Stars rating={q.rating} />
                  <blockquote className="mt-3 line-clamp-5 text-[15px] leading-relaxed">“{q.comment}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-lp-muted">{q.customer.name?.split(" ")[0] ?? ""}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

    </>
  );
  const tracker = (
        <OfferTracker
          offerId={offer.id}
          preview={preview}
          metaPixelId={offer.metaPixelId}
          tiktokPixelId={offer.tiktokPixelId}
          googleAdsId={offer.googleAdsId}
          googleAdsLabel={offer.googleAdsLabel}
          contentName={service?.name ?? c.title}
          valueCents={pct > 0 ? offerCents : priceCents}
          currency={currency}
          labels={{ text: s.cookieText, accept: s.cookieAccept, decline: s.cookieDecline }}
        />
  );

  // With a published website the offer is one of its pages: same menu,
  // footer and phone bar. Without one it stands alone.
  if (business.landingPage?.published) {
    const branches = await getSiteBranches(business.ownerId);
    return (
      <SiteShell
        locale={resolveSiteLocale(locale, business.defaultLocale)}
        business={business}
        branches={branches}
        active="offers"
        preview={false}
        ownPixels={!!(offer.metaPixelId || offer.tiktokPixelId || offer.googleAdsId)}
        bookHref={running && service ? "#book" : undefined}
        bookLabel={running && service ? c.cta || s.chooseTime : undefined}
      >
        {previewBanner}
        {body}
        {tracker}
      </SiteShell>
    );
  }

  return (
    <div style={siteThemeStyle(offer.theme)} className="min-h-screen bg-lp-bg pb-28 text-lp-ink antialiased sm:pb-0">
      {previewBanner}
      <header className="border-b border-lp-line/70 bg-lp-bg/90 backdrop-blur">
        <div className="container flex max-w-6xl items-center justify-between gap-3 py-3">
          <a href={salonHref} className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-lp-surface font-serif text-lg text-lp-accent ring-1 ring-lp-line">
              {business.logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={business.logoUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                business.name.charAt(0)
              )}
            </span>
            <span className="truncate font-serif text-lg font-semibold">{business.name}</span>
          </a>
          {languages.length > 1 && (
            <nav className="flex shrink-0 gap-1">
              {languages.map((l) => (
                <a
                  key={l}
                  href={`?locale=${l}`}
                  title={OFFER_LOCALE_NAMES[l] ?? l}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold uppercase ${
                    l === locale ? "bg-lp-accent text-lp-accent-ink" : "text-lp-muted hover:bg-lp-surface"
                  }`}
                >
                  {l}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      {body}

      {/* Where */}
      <footer className="bg-lp-deep py-10 text-lp-deep-ink">
        <div className="container flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-xl font-semibold">{business.name}</p>
            {address && (
              <a href={directionsUrl(business)} target="_blank" rel="noopener" className="mt-2 flex items-center gap-2 text-sm opacity-80 hover:opacity-100">
                <MapPin className="h-4 w-4" /> {address} · {s.directions}
              </a>
            )}
            {business.phone && (
              <a href={`tel:${business.phone}`} className="mt-1 flex items-center gap-2 text-sm opacity-80 hover:opacity-100">
                <Phone className="h-4 w-4" /> {business.phone}
              </a>
            )}
          </div>
          <a href="https://varaaai.com" className="text-xs opacity-60 hover:opacity-100">
            {s.poweredBy} VaraaAi
          </a>
        </div>
      </footer>

      {/* Phone: price, time left and the button always in reach. */}
      {running && service && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-lp-line bg-lp-bg/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl sm:hidden">
          <div className="flex items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-serif text-xl font-bold leading-tight text-lp-accent">{money(pct > 0 ? offerCents : priceCents)}</p>
              {offer.endsAt ? (
                <p className="text-lp-muted">
                  <OfferCountdown endsAt={offer.endsAt.toISOString()} labels={s} size="sm" />
                </p>
              ) : (
                pct > 0 && <p className="text-xs text-lp-muted line-through">{money(priceCents)}</p>
              )}
            </div>
            <a href="#book" className="flex flex-[1.4] items-center justify-center gap-2 rounded-full bg-lp-accent py-3.5 text-sm font-semibold text-lp-accent-ink">
              <CalendarCheck className="h-4 w-4" />
              {c.cta || s.chooseTime}
            </a>
          </div>
        </div>
      )}

      {tracker}
    </div>
  );
}

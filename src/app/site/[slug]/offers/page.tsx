import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSiteBranches } from "@/lib/site-branches";
import { resolveSiteLocale, siteAccess, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { siteMetadata } from "@/lib/site-seo";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { PageHero, SiteCta, SiteShell } from "@/components/site-shell";
import { SiteOfferCards, getRunningOffers } from "@/components/offers/site-offer-cards";

// Offers start and end by the minute: never serve a stale list.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const [{ slug }, { locale }] = await Promise.all([params, searchParams]);
  return siteMetadata(slug, locale, "offers");
}

export default async function SiteOffersPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ locale?: string }>;
}) {
  const { slug } = await params;
  const { locale: rawLocale } = await searchParams;

  const business = await prisma.business.findUnique({ where: { slug }, select: SITE_BUSINESS_SELECT });
  const { preview } = await siteAccess(business);
  const b = business!;
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const x = siteExtraStrings(locale);
  const [branches, offers] = await Promise.all([getSiteBranches(b.ownerId), getRunningOffers(b.id, locale)]);

  return (
    <SiteShell locale={locale} business={b} branches={branches} active="offers" preview={preview}>
      <PageHero eyebrow={x.offersEyebrow} title={x.offersTitle} subtitle={x.offersText} />
      <section className="bg-lp-bg py-16 sm:py-24">
        <div className="container">
          {offers.length > 0 ? (
            <SiteOfferCards offers={offers} slug={slug} locale={locale} />
          ) : (
            <div className="mx-auto max-w-lg rounded-[2rem] border border-lp-line bg-lp-card p-10 text-center">
              <p className="text-lg text-lp-muted">{x.noOffers}</p>
              <a
                href={`/site/${slug}/services?locale=${locale}`}
                className="mt-6 inline-flex rounded-full bg-lp-accent px-7 py-3.5 text-sm font-semibold text-lp-accent-ink"
              >
                {x.noOffersCta}
              </a>
            </div>
          )}
        </div>
      </section>
      <SiteCta locale={locale} slug={slug} phone={b.phone} />
    </SiteShell>
  );
}

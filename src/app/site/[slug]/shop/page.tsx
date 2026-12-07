import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSiteBranches } from "@/lib/site-branches";
import { resolveSiteLocale, siteAccess, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { siteMetadata } from "@/lib/site-seo";
import { siteExtraStrings } from "@/lib/site-extra-strings";
import { getShopProducts } from "@/lib/shop-data";
import { PageHero, SiteShell } from "@/components/site-shell";
import { EmbedProviders } from "@/app/embed/providers";
import { ProductShop } from "@/components/product-shop";
import { ProductCartWidget } from "@/components/product-cart-widget";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const [{ slug }, { locale }] = await Promise.all([params, searchParams]);
  return siteMetadata(slug, locale, "shop");
}

/** The salon's shop inside its own website: same menu, colours and footer.
 * Product pages open inside the site too; checkout uses the shop cart. */
export default async function SiteShopPage({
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
  if (b._count.products === 0) notFound();
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const x = siteExtraStrings(locale);

  const [branches, products, groups] = await Promise.all([
    getSiteBranches(b.ownerId),
    getShopProducts(b.id),
    prisma.productGroup.findMany({
      where: { businessId: b.id },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      select: { id: true, name: true },
    }),
  ]);

  return (
    <SiteShell locale={locale} business={b} branches={branches} active="shop" preview={preview}>
      <PageHero eyebrow={x.shopEyebrow} title={x.shopTitle} subtitle={x.shopText} />
      <EmbedProviders requestedLocale={locale}>
        <ProductShop products={products} groups={groups} slug={slug} locale={locale} siteLinks />
        <ProductCartWidget businessId={b.id} businessSlug={slug} businessName={b.name} locale={locale} />
      </EmbedProviders>
    </SiteShell>
  );
}

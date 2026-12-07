import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSiteBranches } from "@/lib/site-branches";
import { resolveSiteLocale, siteAccess, SITE_BUSINESS_SELECT } from "@/lib/site-page";
import { absoluteUrl, metaDescription } from "@/lib/seo";
import { loadProductDetail } from "@/lib/product-detail";
import { SiteShell } from "@/components/site-shell";
import { EmbedProviders } from "@/app/embed/providers";
import { ProductDetailView } from "@/components/product-detail-view";
import { ProductCartWidget } from "@/components/product-cart-widget";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; productId: string }>;
  searchParams: Promise<{ locale?: string }>;
}): Promise<Metadata> {
  const [{ slug, productId }, { locale }] = await Promise.all([params, searchParams]);
  const product = await prisma.product.findFirst({
    where: { id: productId, business: { slug }, active: true, hidden: false },
    select: { name: true, description: true, business: { select: { name: true } }, images: { select: { id: true }, orderBy: { sortOrder: "asc" }, take: 1 } },
  });
  if (!product) return {};
  const title = `${product.name} | ${product.business.name}`;
  const description = product.description ? metaDescription(product.description) : undefined;
  const image = product.images[0] ? absoluteUrl(`/api/product-image/${product.images[0].id}`) : undefined;
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(`/site/${slug}/shop/${productId}${locale ? `?locale=${locale}` : ""}`) },
    openGraph: { title, description, images: image ? [image] : undefined },
  };
}

/** A product page inside the salon's own website: the salon's header, menu,
 * colours and footer stay, so customers never leave its site. */
export default async function SiteProductPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string; productId: string }>;
  searchParams: Promise<{ locale?: string }>;
}) {
  const { slug, productId } = await params;
  const { locale: rawLocale } = await searchParams;

  const business = await prisma.business.findUnique({ where: { slug }, select: SITE_BUSINESS_SELECT });
  const { preview } = await siteAccess(business);
  const b = business!;
  const locale = resolveSiteLocale(rawLocale, b.defaultLocale);
  const [branches, detail] = await Promise.all([getSiteBranches(b.ownerId), loadProductDetail(b.id, productId)]);
  if (!detail) notFound();

  return (
    <SiteShell locale={locale} business={b} branches={branches} active="shop" preview={preview}>
      <EmbedProviders requestedLocale={locale}>
        <ProductDetailView site slug={slug} locale={locale} business={b} {...detail} />
        <ProductCartWidget businessId={b.id} businessSlug={slug} businessName={b.name} locale={locale} raised />
      </EmbedProviders>
    </SiteShell>
  );
}

import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { formatMoney } from "@/lib/money";
import { getShopBusiness } from "@/lib/shop-data";
import { loadProductDetail } from "@/lib/product-detail";
import { ProductDetailView } from "@/components/product-detail-view";
import { absoluteUrl, alternatesFor, localizedUrl, metaDescription } from "@/lib/seo";
import { ogImage } from "@/lib/og-image";

const META_WORDS: Record<string, (product: string, salon: string, price: string) => string> = {
  vi: (product, salon, price) => `Mua ${product} tại ${salon} — ${price}. Sản phẩm chính hãng do salon tuyển chọn, đặt online và nhận tại salon.`,
  en: (product, salon, price) => `Buy ${product} from ${salon} — ${price}. Genuine products hand-picked by the salon; order online, collect at the salon.`,
  fi: (product, salon, price) => `Osta ${product} salongista ${salon} — ${price}. Aidot, salongin valitsemat tuotteet; tilaa verkosta, nouda salongilta.`,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string; productId: string }> }): Promise<Metadata> {
  const { locale, slug, productId } = await params;
  const business = await getShopBusiness(slug);
  if (!business) return {};
  const product = await prisma.product.findFirst({
    where: { id: productId, businessId: business.id, active: true, hidden: false },
    select: { name: true, brand: true, description: true, priceCents: true, currency: true, images: { select: { id: true }, orderBy: { sortOrder: "asc" }, take: 4 } },
  });
  if (!product) return {};
  const path = `/b/${slug}/products/${productId}`;
  const title = `${product.brand ? `${product.brand} ` : ""}${product.name} | ${business.name}`;
  const fallback = (META_WORDS[locale] ?? META_WORDS.en)(product.name, business.name, formatMoney(product.priceCents, product.currency, locale));
  const description = metaDescription(product.description || fallback);
  const images = product.images.map((i) => absoluteUrl(`/api/product-image/${i.id}`)!);
  return {
    title,
    description,
    alternates: alternatesFor(path, locale),
    openGraph: { type: "website", title, description, url: localizedUrl(locale, path), siteName: "VaraaAi", images: images.length ? images : [ogImage(locale)] },
    twitter: { card: "summary_large_image", title, description, images: images.length ? images : [ogImage(locale).url] },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string; productId: string }>;
}) {
  const { locale, slug, productId } = await params;
  const business = await getShopBusiness(slug);
  if (!business) notFound();
  const detail = await loadProductDetail(business.id, productId);
  if (!detail) notFound();
  return <ProductDetailView site={false} slug={slug} locale={locale} business={business} {...detail} />;
}

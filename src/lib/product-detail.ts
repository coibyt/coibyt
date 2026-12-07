import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { getShopProducts } from "@/lib/shop-data";

/** Everything a product page shows: the product with its photos and
 * reviews, up to four related products, and whether the signed-in customer
 * already reviewed it. Counts the view. Null when the product is not for
 * sale. */
export async function loadProductDetail(businessId: string, productId: string) {
  const [product, session] = await Promise.all([
    prisma.product.findFirst({
      where: { id: productId, businessId, active: true, hidden: false },
      include: {
        group: { select: { name: true } },
        images: { select: { id: true }, orderBy: { sortOrder: "asc" } },
        reviews: {
          include: {
            customer: { select: { name: true, image: true } },
            images: { select: { id: true } },
          },
          orderBy: { createdAt: "desc" },
        },
      },
    }),
    auth(),
  ]);
  if (!product) return null;

  const [, sameGroup] = await Promise.all([
    prisma.product.update({ where: { id: product.id }, data: { viewCount: { increment: 1 } } }),
    getShopProducts(businessId, { groupId: product.groupId, excludeId: product.id, take: 4 }),
  ]);
  // Fill up "You may also like" from the rest of the shop when the product's
  // own group is small.
  const related =
    sameGroup.length >= 4
      ? sameGroup
      : [
          ...sameGroup,
          ...(await getShopProducts(businessId, { excludeId: product.id, take: 8 })).filter((p) => !sameGroup.some((s) => s.id === p.id)),
        ].slice(0, 4);

  const alreadyReviewed = session?.user ? product.reviews.some((r) => r.customerId === session.user!.id) : false;
  return { product, related, alreadyReviewed };
}

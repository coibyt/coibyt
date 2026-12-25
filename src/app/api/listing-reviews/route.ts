import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { LISTING_IDS } from "@/lib/listings";
import { isFoodId } from "@/lib/restaurants/data";
import { isFleaId } from "@/lib/flea/data";
import { isImportId } from "@/lib/imports/data";
import { isShopId } from "@/lib/groceries/data";
import { listLibraryWebsites } from "@/lib/website-library";
import { MAX_REVIEW_PHOTOS, REVIEW_STICKERS } from "@/lib/listings/review-stickers";
import { MAX_PHOTO, uploadedJpeg } from "@/lib/listings/uploaded-jpeg";

const LINK = /https?:|www\.|\w\.(com|net|org|info|xyz|top|shop|vn|fi|ru|io)\b/i;

/** A directory salon, a restaurant ("food:<id>", /asian-restaurants), a grocery
 * store ("shop:<id>", /asian-groceries), a second-hand place ("flea:<id>", /second-hand), or a website template
 * ("tpl:<slug>", its page under /website/mau). */
async function reviewable(id: string) {
  if (LISTING_IDS.has(id)) return true;
  if (id.startsWith("food:")) return isFoodId(id);
  if (id.startsWith("shop:")) return isShopId(id);
  if (id.startsWith("flea:")) return isFleaId(id);
  // A store with imported goods in Vietnam (/imported-goods/vietnam)
  if (id.startsWith("import:")) return isImportId(id);
  if (!id.startsWith("tpl:")) return false;
  const slug = id.slice(4);
  return (await listLibraryWebsites().catch(() => [])).some((t) => t.slug === slug);
}

const schema = z.object({
  id: z.string().max(100),
  parentId: z.string().max(40).optional(),
  nickname: z.string().trim().min(2).max(60),
  email: z.string().trim().toLowerCase().email().max(191),
  emailPublic: z.enum(["0", "1"]),
  rating: z.coerce.number().int().min(1).max(5).optional(),
  comment: z.string().trim().max(2000),
  sticker: z
    .string()
    .refine((v) => Object.hasOwn(REVIEW_STICKERS, v))
    .optional(),
  videoId: z.string().max(40).optional(),
});

/** Public — a directory salon's reviews and the comments under them, oldest
 * first, as one flat list (parentId). Emails only when their writer chose so. */
export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!(await reviewable(id))) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const rows = await prisma.listingReview.findMany({
    where: { listingId: id, status: "VISIBLE" },
    select: {
      id: true,
      parentId: true,
      nickname: true,
      email: true,
      emailPublic: true,
      rating: true,
      comment: true,
      sticker: true,
      createdAt: true,
      photos: { select: { id: true } },
      video: { select: { id: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 1000,
  });
  return NextResponse.json({ posts: rows.reverse().map(({ emailPublic, email, ...r }) => ({ ...r, email: emailPublic ? email : null })) });
}

/** Public — a review or, with parentId, a comment. Shown at once. */
export async function POST(req: Request) {
  if (!rateLimit(`listing-review:${await clientIp()}`, 20, 60 * 60_000)) return NextResponse.json({ error: "LATER" }, { status: 429 });
  if (Number(req.headers.get("content-length") ?? 0) > MAX_REVIEW_PHOTOS * MAX_PHOTO + 20_000) return NextResponse.json({ error: "PHOTO" }, { status: 413 });
  const form = await req.formData().catch(() => null);
  if (!form) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const parsed = schema.safeParse(Object.fromEntries([...form].filter(([, v]) => typeof v === "string")));
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const { id: listingId, parentId, nickname, email, emailPublic, rating, comment, sticker, videoId } = parsed.data;
  if (!(await reviewable(listingId))) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  if (LINK.test(nickname) || LINK.test(comment)) return NextResponse.json({ error: "LINK" }, { status: 400 });

  const files = form.getAll("photo").filter((f): f is File => f instanceof Blob);
  if (files.length > MAX_REVIEW_PHOTOS) return NextResponse.json({ error: "PHOTO" }, { status: 400 });
  const photos = [];
  for (const f of files) {
    const data = await uploadedJpeg(f);
    if (!data) return NextResponse.json({ error: "PHOTO" }, { status: 400 });
    photos.push({ data });
  }

  if (parentId) {
    if (!comment && !sticker && !photos.length) return NextResponse.json({ error: "EMPTY" }, { status: 400 });
    const parent = await prisma.listingReview.findFirst({ where: { id: parentId, listingId, status: "VISIBLE" }, select: { id: true } });
    if (!parent) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  } else if (!rating) return NextResponse.json({ error: "RATING" }, { status: 400 });

  if (videoId) {
    const v = await prisma.listingReviewVideo.findUnique({ where: { id: videoId }, select: { reviewId: true, size: true, chunkSize: true, _count: { select: { chunks: true } } } });
    if (parentId || !v || v.reviewId || v._count.chunks !== Math.ceil(v.size / v.chunkSize)) return NextResponse.json({ error: "VIDEO" }, { status: 400 });
  }

  try {
    await prisma.listingReview.create({
      data: {
        listingId,
        parentId,
        nickname,
        email,
        emailPublic: emailPublic === "1",
        comment: comment || null,
        sticker,
        rating: parentId ? null : rating,
        month: parentId ? null : new Date().toISOString().slice(0, 7),
        photos: { create: photos },
        video: videoId ? { connect: { id: videoId } } : undefined,
      },
    });
  } catch (e) {
    if (e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2002") return NextResponse.json({ error: "MONTH" }, { status: 409 });
    throw e;
  }
  return NextResponse.json({ ok: true });
}

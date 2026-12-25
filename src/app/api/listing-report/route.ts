import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { LISTING_IDS } from "@/lib/listings";
import { isFoodId } from "@/lib/restaurants/data";
import { isFleaId } from "@/lib/flea/data";
import { isImportId } from "@/lib/imports/data";
import { isShopId } from "@/lib/groceries/data";
import { MAX_PHOTO, uploadedJpeg } from "@/lib/listings/uploaded-jpeg";

/** Public — "this place has closed" from a salon's directory page or a restaurant's ("food:<id>") or grocery store's ("shop:<id>") or second-hand place's ("flea:<id>") page, with an optional JPEG. */
export async function POST(req: Request) {
  if (!rateLimit(`listing-report:${await clientIp()}`, 10, 60 * 60_000)) return NextResponse.json({ ok: false }, { status: 429 });
  if (Number(req.headers.get("content-length") ?? 0) > MAX_PHOTO + 10_000) return NextResponse.json({ ok: false }, { status: 413 });
  const form = await req.formData().catch(() => null);
  const listingId = form?.get("id");
  if (typeof listingId !== "string" || !(LISTING_IDS.has(listingId) || (await isFoodId(listingId)) || (await isShopId(listingId)) || (await isFleaId(listingId)) || (await isImportId(listingId)))) return NextResponse.json({ ok: false }, { status: 400 });
  const file = form?.get("photo");
  const photo = file instanceof Blob ? await uploadedJpeg(file) : null;
  if (file instanceof Blob && !photo) return NextResponse.json({ ok: false }, { status: 400 });
  await prisma.listingReport.create({ data: { listingId, photo } });
  return NextResponse.json({ ok: true });
}

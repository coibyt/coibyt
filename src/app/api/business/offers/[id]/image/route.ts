import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";

const MAX_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

/** Uploads the salon's own photo for an offer (the editor shrinks it in the browser first). */
export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const { id } = await params;
  const offer = await prisma.offerPage.findFirst({ where: { id, businessId: owned.businessId }, select: { id: true } });
  if (!offer) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });

  const form = await req.formData();
  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "NO_FILE" }, { status: 400 });
  if (file.size > MAX_SIZE_BYTES) return NextResponse.json({ error: "FILE_TOO_LARGE" }, { status: 400 });
  if (!ALLOWED_TYPES.has(file.type)) return NextResponse.json({ error: "UNSUPPORTED_TYPE" }, { status: 400 });

  const data = Buffer.from(await file.arrayBuffer());
  const img = await prisma.offerImage.upsert({
    where: { offerPageId: id },
    update: { data, mimeType: file.type },
    create: { offerPageId: id, data, mimeType: file.type },
  });
  return NextResponse.json({ url: `/api/offer-image/${id}?v=${img.updatedAt.getTime()}` });
}

/** Drops the uploaded photo, so the template photo shows again. */
export async function DELETE(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const { id } = await params;
  const offer = await prisma.offerPage.findFirst({ where: { id, businessId: owned.businessId }, select: { id: true } });
  if (!offer) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  await prisma.offerImage.deleteMany({ where: { offerPageId: id } });
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { requireApprovedOwnedBusinessId } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { ALLOWED_SERVICE_IMAGE_TYPES, MAX_SERVICE_IMAGE_BYTES, MAX_SERVICE_IMAGES } from "@/lib/service-images";

type Ctx = { params: Promise<{ id: string }> };

/** The owner's service, or an error response. */
async function ownedService(ctx: Ctx) {
  const { id } = await ctx.params;
  const result = await requireApprovedOwnedBusinessId();
  if ("error" in result) {
    return { error: NextResponse.json({ error: result.error }, { status: result.error === "FORBIDDEN" ? 403 : 409 }) };
  }
  const service = await prisma.service.findFirst({ where: { id, businessId: result.businessId }, select: { id: true } });
  if (!service) return { error: NextResponse.json({ error: "NOT_FOUND" }, { status: 404 }) };
  return { serviceId: service.id };
}

async function imageIds(serviceId: string) {
  const rows = await prisma.serviceImage.findMany({
    where: { serviceId },
    select: { id: true },
    orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
  });
  return rows.map((r) => r.id);
}

/** Add photos (multipart field "images"). */
export async function POST(req: Request, ctx: Ctx) {
  const owned = await ownedService(ctx);
  if ("error" in owned) return owned.error;
  const { serviceId } = owned;

  const form = await req.formData();
  const files = form.getAll("images").filter((f): f is File => f instanceof File && f.size > 0);
  if (files.length === 0) return NextResponse.json({ error: "NO_IMAGES" }, { status: 400 });
  for (const f of files) {
    if (!ALLOWED_SERVICE_IMAGE_TYPES.has(f.type)) return NextResponse.json({ error: "INVALID_TYPE" }, { status: 400 });
    if (f.size > MAX_SERVICE_IMAGE_BYTES) return NextResponse.json({ error: "TOO_LARGE" }, { status: 400 });
  }
  const existing = await prisma.serviceImage.aggregate({ where: { serviceId }, _count: true, _max: { sortOrder: true } });
  if (existing._count + files.length > MAX_SERVICE_IMAGES) {
    return NextResponse.json({ error: "TOO_MANY", max: MAX_SERVICE_IMAGES }, { status: 400 });
  }
  const start = (existing._max.sortOrder ?? -1) + 1;
  for (const [i, f] of files.entries()) {
    await prisma.serviceImage.create({
      data: { serviceId, imageData: Buffer.from(await f.arrayBuffer()), imageMimeType: f.type, sortOrder: start + i },
    });
  }
  return NextResponse.json({ imageIds: await imageIds(serviceId) });
}

/** Save a new order: { order: [imageId, …] }. */
export async function PUT(req: Request, ctx: Ctx) {
  const owned = await ownedService(ctx);
  if ("error" in owned) return owned.error;
  const { serviceId } = owned;
  const body = (await req.json().catch(() => null)) as { order?: unknown } | null;
  const order = Array.isArray(body?.order) ? body.order.filter((v): v is string => typeof v === "string") : [];
  await prisma.$transaction(
    order.map((id, i) => prisma.serviceImage.updateMany({ where: { id, serviceId }, data: { sortOrder: i } }))
  );
  return NextResponse.json({ imageIds: await imageIds(serviceId) });
}

/** Remove one photo: ?imageId=… */
export async function DELETE(req: Request, ctx: Ctx) {
  const owned = await ownedService(ctx);
  if ("error" in owned) return owned.error;
  const { serviceId } = owned;
  const imageId = new URL(req.url).searchParams.get("imageId");
  if (imageId) await prisma.serviceImage.deleteMany({ where: { id: imageId, serviceId } });
  return NextResponse.json({ imageIds: await imageIds(serviceId) });
}

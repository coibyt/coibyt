import { NextResponse } from "next/server";
import { z } from "zod";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  serviceId: z.string().cuid(),
  isResource: z.boolean(),
  resourceIds: z.array(z.string().cuid()).max(100),
});

// Court/room booking of one service (VaraaAi Life): mode on/off and which
// courts or rooms it can be booked on (replaced as a whole).
export async function PUT(req: Request) {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.services) || access.viewOnlyEverywhere) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const { serviceId, isResource, resourceIds } = parsed.data;
  const businessId = access.business.id;
  const service = await prisma.service.findFirst({ where: { id: serviceId, businessId }, select: { bookingMode: true } });
  if (!service) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const ids = [...new Set(resourceIds)];
  if (ids.length && (await prisma.resource.count({ where: { id: { in: ids }, businessId } })) !== ids.length) {
    return NextResponse.json({ error: "BAD_RESOURCE" }, { status: 400 });
  }
  if (isResource && ids.length === 0) return NextResponse.json({ error: "NO_RESOURCES" }, { status: 400 });
  const bookingMode = isResource ? "RESOURCE" : service.bookingMode === "RESOURCE" ? "STAFF" : service.bookingMode;
  await prisma.$transaction([
    prisma.service.update({ where: { id: serviceId }, data: { bookingMode } }),
    prisma.resourceService.deleteMany({ where: { serviceId } }),
    prisma.resourceService.createMany({ data: ids.map((resourceId) => ({ resourceId, serviceId })) }),
  ]);
  return NextResponse.json({ ok: true });
}

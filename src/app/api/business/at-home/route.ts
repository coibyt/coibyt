import { NextResponse } from "next/server";
import { z } from "zod";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";

const schema = z.object({ serviceId: z.string().cuid(), atHome: z.boolean() });

// At-home on/off for one normal (staff-booked) service (VaraaAi Life).
export async function PUT(req: Request) {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.services) || access.viewOnlyEverywhere) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const r = await prisma.service.updateMany({
    where: { id: parsed.data.serviceId, businessId: access.business.id, bookingMode: "STAFF" },
    data: { atCustomerAddress: parsed.data.atHome },
  });
  if (r.count === 0) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

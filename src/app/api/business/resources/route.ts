import { NextResponse } from "next/server";
import { z } from "zod";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { RESOURCE_KINDS } from "@/lib/life/resources";

async function editor() {
  const access = await getBusinessAccess();
  if (!access || (!access.isOwner && !access.permissions.services) || access.viewOnlyEverywhere) return null;
  return access;
}

const createSchema = z.object({ name: z.string().trim().min(1).max(120), kind: z.enum(RESOURCE_KINDS) });
const updateSchema = z.object({
  id: z.string().cuid(),
  name: z.string().trim().min(1).max(120).optional(),
  kind: z.enum(RESOURCE_KINDS).optional(),
  active: z.boolean().optional(),
});

// Courts and rooms of a business (VaraaAi Life): add one.
export async function POST(req: Request) {
  const access = await editor();
  if (!access) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = createSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const count = await prisma.resource.count({ where: { businessId: access.business.id } });
  if (count >= 100) return NextResponse.json({ error: "TOO_MANY" }, { status: 400 });
  const r = await prisma.resource.create({
    data: { businessId: access.business.id, name: parsed.data.name, kind: parsed.data.kind, sortOrder: count },
  });
  return NextResponse.json({ id: r.id });
}

// Rename, change kind, or hide/show one (hidden ones take no new bookings).
export async function PATCH(req: Request) {
  const access = await editor();
  if (!access) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const parsed = updateSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const { id, ...data } = parsed.data;
  const r = await prisma.resource.updateMany({ where: { id, businessId: access.business.id }, data });
  if (r.count === 0) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return NextResponse.json({ ok: true });
}

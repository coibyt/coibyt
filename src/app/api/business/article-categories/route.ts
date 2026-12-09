import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireOwnerOnly } from "@/lib/current-business";
import { uniqueCategorySlug } from "@/lib/articles";

/** Adds a News category; with parentId it is a sub-category of a main one. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { name?: string; parentId?: string | null; description?: string };
  const name = String(body.name ?? "").replace(/\s+/g, " ").trim().slice(0, 80);
  if (!name) return NextResponse.json({ error: "NAME" }, { status: 400 });
  // Two levels only: a sub-category's parent must be a main category.
  const parent = body.parentId
    ? await prisma.articleCategory.findFirst({ where: { id: body.parentId, businessId: owned.businessId, parentId: null }, select: { id: true } })
    : null;
  const count = await prisma.articleCategory.count({ where: { businessId: owned.businessId } });
  if (count >= 100) return NextResponse.json({ error: "LIMIT" }, { status: 400 });
  const category = await prisma.articleCategory.create({
    data: {
      businessId: owned.businessId,
      name,
      slug: await uniqueCategorySlug(owned.businessId, name),
      parentId: parent?.id ?? null,
      description: String(body.description ?? "").trim().slice(0, 300) || null,
      sort: count,
    },
    select: { id: true, name: true, slug: true, parentId: true, description: true },
  });
  return NextResponse.json(category);
}

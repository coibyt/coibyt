import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireOwnerOnly } from "@/lib/current-business";
import { uniqueCategorySlug } from "@/lib/articles";

type Ctx = { params: Promise<{ id: string }> };

async function own(ctx: Ctx) {
  const owned = await requireOwnerOnly();
  if (!owned) return null;
  const { id } = await ctx.params;
  const cat = await prisma.articleCategory.findFirst({ where: { id, businessId: owned.businessId }, select: { id: true, _count: { select: { children: true } } } });
  return cat ? { businessId: owned.businessId, ...cat } : null;
}

/** Renames a category, changes its description or moves it under another main category. */
export async function PATCH(req: Request, ctx: Ctx) {
  const found = await own(ctx);
  if (!found) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const body = (await req.json().catch(() => ({}))) as { name?: string; parentId?: string | null; description?: string };
  const data: { name?: string; slug?: string; parentId?: string | null; description?: string | null } = {};
  if (body.name !== undefined) {
    const name = String(body.name).replace(/\s+/g, " ").trim().slice(0, 80);
    if (!name) return NextResponse.json({ error: "NAME" }, { status: 400 });
    data.name = name;
    data.slug = await uniqueCategorySlug(found.businessId, name, found.id);
  }
  if (body.description !== undefined) data.description = String(body.description).trim().slice(0, 300) || null;
  if (body.parentId !== undefined) {
    if (!body.parentId) data.parentId = null;
    else {
      // Only under a main category, never under itself, and a main category
      // that has sub-categories stays a main category.
      const parent = await prisma.articleCategory.findFirst({ where: { id: body.parentId, businessId: found.businessId, parentId: null }, select: { id: true } });
      if (!parent || parent.id === found.id || found._count.children > 0) return NextResponse.json({ error: "PARENT" }, { status: 400 });
      data.parentId = parent.id;
    }
  }
  const category = await prisma.articleCategory.update({ where: { id: found.id }, data, select: { id: true, name: true, slug: true, parentId: true, description: true } });
  return NextResponse.json(category);
}

/** Deletes a category. Its articles stay (without a category); its
 * sub-categories become main categories. */
export async function DELETE(_req: Request, ctx: Ctx) {
  const found = await own(ctx);
  if (!found) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  await prisma.articleCategory.delete({ where: { id: found.id } });
  return NextResponse.json({ ok: true });
}

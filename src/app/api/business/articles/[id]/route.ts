import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireOwnerOnly } from "@/lib/current-business";
import { ARTICLE_ERRORS, articleData, type ArticleBody } from "@/lib/article-input";

type Ctx = { params: Promise<{ id: string }> };

async function own(ctx: Ctx) {
  const owned = await requireOwnerOnly();
  if (!owned) return null;
  const { id } = await ctx.params;
  const article = await prisma.article.findFirst({ where: { id, businessId: owned.businessId }, select: { id: true } });
  return article ? { businessId: owned.businessId, id } : null;
}

/** Saves a News article (all fields, as the editor sends them). */
export async function PATCH(req: Request, ctx: Ctx) {
  const found = await own(ctx);
  if (!found) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const body = (await req.json().catch(() => ({}))) as ArticleBody;
  const res = await articleData(found.businessId, body, found.id);
  if ("error" in res) return NextResponse.json({ error: res.error }, { status: ARTICLE_ERRORS[res.error!] });
  const article = await prisma.$transaction(async (tx) => {
    await tx.articleTagLink.deleteMany({ where: { articleId: found.id } });
    return tx.article.update({
      where: { id: found.id },
      data: { ...res.data, tags: { create: res.tagIds.map((tagId) => ({ tagId })) } },
      select: { id: true, slug: true, status: true, publishAt: true },
    });
  });
  return NextResponse.json(article);
}

export async function DELETE(_req: Request, ctx: Ctx) {
  const found = await own(ctx);
  if (!found) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  await prisma.article.delete({ where: { id: found.id } });
  return NextResponse.json({ ok: true });
}

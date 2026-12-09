import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireOwnerOnly } from "@/lib/current-business";
import { ARTICLE_ERRORS, articleData, type ArticleBody } from "@/lib/article-input";

/** Creates a News article for the salon website. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as ArticleBody;
  const res = await articleData(owned.businessId, body);
  if ("error" in res) return NextResponse.json({ error: res.error }, { status: ARTICLE_ERRORS[res.error!] });
  const article = await prisma.article.create({
    data: { ...res.data, businessId: owned.businessId, tags: { create: res.tagIds.map((tagId) => ({ tagId })) } },
    select: { id: true, slug: true, status: true, publishAt: true },
  });
  return NextResponse.json(article);
}

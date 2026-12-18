import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { activeShare, shareBalance } from "@/lib/share/server";

/** The signed-in customer's share-with-friends points at a salon (for "use points" when booking). */
export async function GET(req: Request) {
  const session = await auth();
  const slug = new URL(req.url).searchParams.get("slug") ?? "";
  if (!session?.user || !slug) return NextResponse.json({ cents: 0 });
  const b = await prisma.business.findUnique({ where: { slug }, select: { id: true } });
  if (!b || !(await activeShare(b.id))) return NextResponse.json({ cents: 0 });
  return NextResponse.json({ cents: Math.max(0, await shareBalance(b.id, session.user.id)) });
}

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

/** Whether the visitor of a salon website is its owner (to show "Edit website"
 * and, while the email is unverified, the verify reminder). Loaded by the
 * browser so the website pages themselves stay the same for everyone. */
export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug");
  const session = await auth();
  if (!slug || !session?.user) return NextResponse.json({ owner: false });
  const business = await prisma.business.findUnique({ where: { slug }, select: { ownerId: true } });
  if (!business || business.ownerId !== session.user.id) return NextResponse.json({ owner: false });
  const user = await prisma.user.findUnique({ where: { id: session.user.id }, select: { email: true, emailVerified: true } });
  return NextResponse.json({ owner: true, verified: !!user?.emailVerified, email: user?.email ?? "" }, { headers: { "Cache-Control": "private, no-store" } });
}

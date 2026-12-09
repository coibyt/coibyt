import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { sendVerificationEmail } from "@/lib/email-verification";

const schema = z.object({ email: z.string().trim().toLowerCase().email().max(190).optional() });

/** For a signed-in account whose email is not verified yet: send the
 * verification email again, or fix a mistyped address first (no password
 * needed, the old address was never confirmed) and send it there. */
export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });
  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "INVALID_EMAIL" }, { status: 400 });

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true, name: true, email: true, locale: true, emailVerified: true },
  });
  if (!user) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  if (user.emailVerified) return NextResponse.json({ error: "ALREADY_VERIFIED" }, { status: 409 });

  let email = user.email;
  const next = parsed.data.email;
  if (next && next !== user.email.toLowerCase()) {
    if (await prisma.user.findUnique({ where: { email: next } })) return NextResponse.json({ error: "EMAIL_IN_USE" }, { status: 409 });
    await prisma.$transaction([
      prisma.user.update({ where: { id: user.id }, data: { email: next } }),
      // The salon's contact email followed the mistyped address too.
      prisma.business.updateMany({ where: { ownerId: user.id, email: user.email }, data: { email: next } }),
      prisma.verificationToken.deleteMany({ where: { identifier: user.email } }),
    ]);
    email = next;
  }
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  await sendVerificationEmail({ email, name: user.name, locale: user.locale, siteUrl });
  return NextResponse.json({ ok: true, email });
}

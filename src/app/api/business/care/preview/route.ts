import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { isCareKind, readCareSettings } from "@/lib/care/kinds";
import { sampleCareMail } from "@/lib/care/mail";

/** The care emails as a customer would get them: GET shows one in the
 * browser, POST sends it to the signed-in owner's own address. */
async function build(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return null;
  const q = new URL(req.url).searchParams;
  const kind = q.get("kind");
  if (!isCareKind(kind)) return null;
  const { careSettings, ...salon } = await prisma.business.findUniqueOrThrow({
    where: { id: owned.businessId },
    select: { name: true, slug: true, logoUrl: true, addressLine: true, city: true, phone: true, careSettings: true },
  });
  return sampleCareMail({ rebook: q.get("mail") === "rebook", kind, locale: q.get("lang"), salon, settings: readCareSettings(careSettings) });
}

export async function GET(req: Request) {
  const m = await build(req);
  if (!m) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  return new NextResponse(m.html, { headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex" } });
}

export async function POST(req: Request) {
  const session = await auth();
  const m = await build(req);
  if (!m || !session?.user?.email) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  try {
    await sendMail({ to: session.user.email, subject: m.subject, html: m.html });
  } catch (err) {
    console.error("[care] test mail", err);
    return NextResponse.json({ error: "MAIL" }, { status: 502 });
  }
  return NextResponse.json({ ok: true, to: session.user.email });
}

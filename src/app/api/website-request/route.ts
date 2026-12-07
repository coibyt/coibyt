import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { esc } from "@/lib/email/ui";
import { WEBSITE_PACKAGES, type WebsitePackage } from "@/lib/website-service";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** A salon (signed in or not) asks VaraaAi to build its website. */
export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const pkg = WEBSITE_PACKAGES.includes(b.package as WebsitePackage) ? (b.package as WebsitePackage) : "PRO";
  const name = str(b.name, 120);
  const email = str(b.email, 191).toLowerCase();
  const salonName = str(b.salonName, 160);
  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || salonName.length < 2) {
    return NextResponse.json({ error: "INVALID" }, { status: 400 });
  }
  const since = new Date(Date.now() - 24 * 3600 * 1000);
  if ((await prisma.websiteRequest.count({ where: { email, createdAt: { gte: since } } })) >= 3) {
    return NextResponse.json({ error: "TOO_MANY" }, { status: 429 });
  }

  const session = await auth();
  const owned = session?.user?.id
    ? await prisma.business.findFirst({ where: { ownerId: session.user.id }, orderBy: { createdAt: "asc" }, select: { id: true } })
    : null;

  const request = await prisma.websiteRequest.create({
    data: {
      businessId: owned?.id ?? null,
      package: pkg,
      name,
      email,
      phone: str(b.phone, 40) || null,
      salonName,
      city: str(b.city, 120) || null,
      locale: str(b.locale, 8) || "vi",
      message: str(b.message, 2000) || null,
    },
  });

  const admins = await prisma.user.findMany({ where: { role: "ADMIN" }, select: { email: true } });
  for (const a of admins) {
    await sendMail({
      to: a.email,
      replyTo: email,
      subject: `Yêu cầu làm website (${pkg}): ${salonName}`,
      html: `<p><b>${esc(salonName)}</b>${request.city ? `, ${esc(request.city)}` : ""} muốn gói <b>${pkg}</b>.</p><p>${esc(name)} · ${esc(email)}${request.phone ? ` · ${esc(request.phone)}` : ""}</p>${request.message ? `<p>${esc(request.message)}</p>` : ""}<p>Xem ở Admin → Website hộ.</p>`,
    }).catch(() => {});
  }
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { esc } from "@/lib/email/ui";
import { clientIp, rateLimit } from "@/lib/rate-limit";

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** "Set it up for me" on the salon-owner page (/business): salon name and
 * phone only. Kept with the website requests (package "SETUP", no email) so
 * it shows under Admin → Website & mã quà tặng, and emailed to the admins. */
export async function POST(req: Request) {
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const salonName = str(b.salonName, 160);
  const phone = str(b.phone, 40);
  const digits = phone.replace(/\D/g, "");
  if (salonName.length < 2) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  if (digits.length < 7 || digits.length > 15 || !/^[+\d\s()./-]+$/.test(phone)) {
    return NextResponse.json({ error: "PHONE" }, { status: 400 });
  }
  if (!rateLimit(`setup-request:${await clientIp()}`, 5, 60 * 60_000)) {
    return NextResponse.json({ error: "TOO_MANY" }, { status: 429 });
  }
  const since = new Date(Date.now() - 24 * 3600 * 1000);
  if (await prisma.websiteRequest.findFirst({ where: { package: "SETUP", phone, createdAt: { gte: since } }, select: { id: true } })) {
    return NextResponse.json({ error: "TOO_MANY" }, { status: 429 });
  }
  const source = str(b.source, 60).replace(/[^a-z0-9_-]/gi, "");
  const locale = str(b.locale, 8) || "vi";

  await prisma.websiteRequest.create({
    data: {
      package: "SETUP",
      name: salonName.slice(0, 120),
      email: "",
      phone,
      salonName,
      locale,
      message: source ? `Từ quảng cáo: ${source}` : null,
    },
  });

  const admins = await prisma.user.findMany({ where: { role: "ADMIN" }, select: { email: true } });
  for (const a of admins) {
    await sendMail({
      to: a.email,
      subject: `Chủ tiệm nhờ cài VaraaAi: ${salonName}, ${phone}`,
      html: `<p><b>${esc(salonName)}</b> nhờ cài giúp VaraaAi.</p><p>Gọi lại: <a href="tel:${esc(phone.replace(/[^\d+]/g, ""))}"><b>${esc(phone)}</b></a> (trang tiếng ${esc(locale.toUpperCase())})</p><p>Trang đã hứa: gọi lại, và tiệm nhận lịch trong 48 giờ kể từ khi có đủ thông tin.</p><p>Xem ở Admin → Website & mã quà tặng.</p>`,
    }).catch(() => {});
  }
  return NextResponse.json({ ok: true });
}

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { sendMail } from "@/lib/mailer";
import { esc } from "@/lib/email/ui";
import { formatMoney } from "@/lib/money";
import { foundingSeatsLeft, PRO_PRICES } from "@/lib/website-plan";

const PERIODS = { month: "PLAN_MONTH", year: "PLAN_YEAR", founding: "PLAN_FOUNDING" } as const;

/** An owner asks to move the salon's website to PRO. Until online payment is
 * wired up, this records a request for the admin (Admin → Website hộ) and
 * emails them; the admin takes the payment and sends the salon a gift code. */
export async function POST(req: Request) {
  const access = await getBusinessAccess();
  if (!access?.isOwner) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { period?: unknown; phone?: unknown; locale?: unknown };
  const period = typeof body.period === "string" && body.period in PERIODS ? (body.period as keyof typeof PERIODS) : null;
  if (!period) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  if (period === "founding" && (await foundingSeatsLeft()) === 0) return NextResponse.json({ error: "SOLD_OUT" }, { status: 409 });

  const business = access.business;
  const since = new Date(Date.now() - 24 * 3600 * 1000);
  if ((await prisma.websiteRequest.count({ where: { businessId: business.id, package: { startsWith: "PLAN_" }, createdAt: { gte: since } } })) >= 3) {
    return NextResponse.json({ error: "TOO_MANY" }, { status: 429 });
  }

  const session = await auth();
  const email = session?.user?.email ?? business.email ?? "";
  const currency = business.defaultCurrency === "VND" ? "VND" : "EUR";
  const amount = PRO_PRICES[currency][period];
  const price = `${formatMoney(amount, currency, "vi")}${period === "month" ? "/tháng" : "/năm"}`;
  const phone = typeof body.phone === "string" ? body.phone.trim().slice(0, 40) : "";
  const locale = typeof body.locale === "string" ? body.locale.slice(0, 8) : business.defaultLocale;

  await prisma.websiteRequest.create({
    data: {
      businessId: business.id,
      package: PERIODS[period],
      name: (session?.user?.name ?? business.name).slice(0, 120),
      email,
      phone: phone || business.phone || null,
      salonName: business.name.slice(0, 160),
      city: business.city,
      locale,
      message: `Nâng cấp website Pro: ${price}`,
    },
  });

  const admins = await prisma.user.findMany({ where: { role: "ADMIN" }, select: { email: true } });
  for (const a of admins) {
    await sendMail({
      to: a.email,
      replyTo: email || undefined,
      subject: `Nâng cấp website Pro (${price}): ${business.name}`,
      html: `<p><b>${esc(business.name)}</b>${business.city ? `, ${esc(business.city)}` : ""} muốn nâng cấp website lên <b>Pro</b>: ${esc(price)}${period === "founding" ? " (giá sáng lập)" : ""}.</p><p>${esc(email)}${phone ? ` · ${esc(phone)}` : ""}</p><p>Thu tiền xong, tạo mã quà tặng ở Admin → Website hộ và gửi cho tiệm${period === "founding" ? " (mã bắt đầu bằng FOUNDER để tính suất sáng lập)" : ""}.</p>`,
    }).catch(() => {});
  }
  return NextResponse.json({ ok: true });
}

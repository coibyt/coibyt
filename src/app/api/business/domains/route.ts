import { NextResponse } from "next/server";
import { requireOwnerOnly } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { normalizeHostname } from "@/lib/site-domains";
import { sendMail } from "@/lib/mailer";
import { esc } from "@/lib/email/ui";

export async function GET() {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const domains = await prisma.siteDomain.findMany({ where: { businessId: owned.businessId }, orderBy: { createdAt: "asc" } });
  return NextResponse.json({ domains });
}

/** Adds a domain (PENDING until the check finds it served by us). One per salon. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { hostname?: string };
  const hostname = normalizeHostname(body.hostname ?? "");
  if (!hostname) return NextResponse.json({ error: "INVALID_DOMAIN" }, { status: 400 });
  const count = await prisma.siteDomain.count({ where: { businessId: owned.businessId } });
  if (count >= 2) return NextResponse.json({ error: "LIMIT" }, { status: 400 });
  const taken = await prisma.siteDomain.findUnique({ where: { hostname } });
  if (taken) return NextResponse.json({ error: "TAKEN" }, { status: 409 });
  const domain = await prisma.siteDomain.create({ data: { businessId: owned.businessId, hostname } });

  // The domain also has to be added on the hosting by a VaraaAi admin.
  const [business, admins] = await Promise.all([
    prisma.business.findUnique({ where: { id: owned.businessId }, select: { name: true } }),
    prisma.user.findMany({ where: { role: "ADMIN" }, select: { email: true } }),
  ]);
  for (const a of admins) {
    await sendMail({
      to: a.email,
      subject: `Tên miền mới cần thêm vào Hostinger: ${hostname}`,
      html: `<p>${esc(business?.name ?? "Một tiệm")} vừa thêm tên miền <b>${hostname}</b> (và www.${hostname}).</p><p>Vào hPanel → Websites → varaaai.com → Domains → thêm làm tên miền phụ (parked/alias), rồi bấm "Kiểm tra" ở trang Admin → Website hộ.</p>`,
    }).catch(() => {});
  }
  return NextResponse.json({ domain });
}

export async function DELETE(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const id = new URL(req.url).searchParams.get("id") ?? "";
  await prisma.siteDomain.deleteMany({ where: { id, businessId: owned.businessId } });
  return NextResponse.json({ ok: true });
}

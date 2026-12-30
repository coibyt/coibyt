import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { claimCode } from "@/lib/claims/code";
import { anyListing, sameDomain } from "@/lib/claims/listing";
import { mailAdmins, mailApplicant } from "@/lib/claims/mail";
import { refreshListing } from "@/lib/claims/server";
import { linkApproved, needsPassword, openAccount } from "@/lib/claims/salon";
import { ensureClaims } from "@/lib/claims/setup";

const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("confirm"), password: z.string().min(8).max(72).optional() }),
  z.object({ action: z.literal("answer"), text: z.string().trim().min(1).max(2000) }),
  z.object({ action: z.literal("link"), businessId: z.string().max(100) }),
  z.object({ action: z.literal("unlink") }),
]);
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

/** The applicant's own request, opened with the secret link from their email. Linking a VaraaAi
 * salon also needs its owner to be signed in: having the link isn't proof of owning that salon. */
export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  if (!rateLimit(`claim-action:${await clientIp()}`, 60, 60 * 60_000)) return fail("TOO_MANY", 429);
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("INVALID", 400);
  if (!(await ensureClaims())) return fail("FAILED", 503);
  const claim = await prisma.listingClaim.findUnique({ where: { token: (await params).token }, select: { id: true, status: true, listingId: true, name: true, email: true, phone: true, note: true, locale: true } });
  if (!claim) return fail("NOT_FOUND", 404);
  const hit = anyListing(claim.listingId);
  const salon = hit?.l.name ?? claim.listingId;
  const body = parsed.data;

  if (body.action === "confirm") {
    // The account comes first: the admin only gets requests that have one to give the page to.
    if ((claim.status === "NEW" || claim.status === "APPROVED") && (await needsPassword(claim.email))) {
      if (!body.password) return fail("PASSWORD", 400);
      await openAccount(claim, body.password);
      // Approved before accounts came with the request.
      if (claim.status === "APPROVED") await linkApproved(claim.id).catch((err) => console.error("[claims] opening the salon failed", err));
    }
    const { count } = await prisma.listingClaim.updateMany({ where: { id: claim.id, status: "NEW" }, data: { status: "PENDING", confirmedAt: new Date() } });
    if (count) {
      await mailAdmins(
        `Có người xin nhận trang ${salon}`,
        `${claim.name} (${claim.email}, ${claim.phone}), mã đơn ${claimCode(claim.id)}. ${hit && sameDomain(claim.email, hit.l) ? "Email trùng tên miền website của tiệm." : "Email không cùng tên miền với website của tiệm, cần kiểm tra thêm."}`,
        claim.note,
      ).catch((err) => console.error("[claims] admin email failed", err));
      const owner = await prisma.listingClaim.findUnique({ where: { approvedFor: claim.listingId }, select: { id: true, token: true, email: true, locale: true } });
      if (owner) await mailApplicant("conflict", owner, salon).catch((err) => console.error("[claims] owner email failed", err));
    }
    return NextResponse.json({ ok: true });
  }

  if (body.action === "answer") {
    const { count } = await prisma.listingClaim.updateMany({ where: { id: claim.id, status: "ASKED" }, data: { status: "PENDING", answer: body.text } });
    if (!count) return fail("STATUS", 409);
    await mailAdmins(`${salon}: đã trả lời`, `${claim.name}, mã đơn ${claimCode(claim.id)}, vừa trả lời câu hỏi của bạn.`, body.text).catch((err) => console.error("[claims] admin email failed", err));
    return NextResponse.json({ ok: true });
  }

  if (claim.status !== "APPROVED") return fail("STATUS", 409);
  const userId = (await auth())?.user?.id;
  if (!userId) return fail("SIGN_IN", 401);

  if (body.action === "unlink") {
    const { count } = await prisma.listingClaim.updateMany({ where: { id: claim.id, business: { ownerId: userId } }, data: { businessId: null, linkedAt: null } });
    if (!count) return fail("FORBIDDEN", 403);
    refreshListing(claim.listingId);
    return NextResponse.json({ ok: true });
  }

  const business = await prisma.business.findFirst({ where: { id: body.businessId, ownerId: userId, status: "APPROVED", isDemo: false }, select: { id: true, name: true, slug: true } });
  if (!business) return fail("FORBIDDEN", 403);
  try {
    const { count } = await prisma.listingClaim.updateMany({ where: { id: claim.id, status: "APPROVED", businessId: null }, data: { businessId: business.id, linkedAt: new Date() } });
    if (!count) return fail("STATUS", 409);
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") return fail("TAKEN", 409);
    throw err;
  }
  refreshListing(claim.listingId);
  await mailAdmins(`${salon}: đã gắn gian hàng`, `${claim.name} đã gắn gian hàng ${business.name} (/b/${business.slug}) vào trang ${salon}. Nếu không đúng, bạn bỏ gắn hoặc gỡ quyền ở trang duyệt.`).catch((err) => console.error("[claims] admin email failed", err));
  return NextResponse.json({ ok: true });
}

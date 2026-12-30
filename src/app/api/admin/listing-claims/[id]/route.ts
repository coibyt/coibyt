import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { anyListing } from "@/lib/claims/listing";
import { mailApplicant, mailApproved } from "@/lib/claims/mail";
import { linkApproved } from "@/lib/claims/salon";
import { refreshListing } from "@/lib/claims/server";

const schema = z.discriminatedUnion("action", [
  z.object({ action: z.literal("approve"), method: z.enum(["EMAIL", "PHONE", "PAPER"]) }),
  z.object({ action: z.literal("reject"), message: z.string().trim().max(2000) }),
  z.object({ action: z.literal("ask"), message: z.string().trim().min(3).max(2000) }),
  z.object({ action: z.literal("revoke"), message: z.string().trim().max(2000) }),
  z.object({ action: z.literal("unlink") }),
]);
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
const DONE = { proof: null, proofType: null };

/** Admin: the business paper sent with a request, until it is decided. */
export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return new NextResponse(null, { status: 403 });
  const c = await prisma.listingClaim.findUnique({ where: { id: (await params).id }, select: { proof: true, proofType: true } });
  if (!c?.proof || !c.proofType) return new NextResponse(null, { status: 404 });
  return new NextResponse(new Uint8Array(c.proof), { headers: { "Content-Type": c.proofType, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" } });
}

/** Admin: decides a request, asks the applicant something, or takes the page back. */
export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await requireAdmin())) return fail("FORBIDDEN", 403);
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("INVALID", 400);
  const claim = await prisma.listingClaim.findUnique({ where: { id: (await params).id }, select: { id: true, token: true, email: true, locale: true, listingId: true } });
  if (!claim) return fail("NOT_FOUND", 404);
  const body = parsed.data;
  const open = { id: claim.id, status: { in: ["PENDING", "ASKED"] } };
  const now = new Date();

  let count = 0;
  try {
    if (body.action === "approve") ({ count } = await prisma.listingClaim.updateMany({ where: open, data: { ...DONE, status: "APPROVED", approvedFor: claim.listingId, method: body.method, decidedAt: now } }));
    if (body.action === "reject") ({ count } = await prisma.listingClaim.updateMany({ where: open, data: { ...DONE, status: "REJECTED", reason: body.message || null, decidedAt: now } }));
    if (body.action === "ask") ({ count } = await prisma.listingClaim.updateMany({ where: open, data: { status: "ASKED", question: body.message, answer: null } }));
    if (body.action === "revoke")
      ({ count } = await prisma.listingClaim.updateMany({
        where: { id: claim.id, status: "APPROVED" },
        data: { status: "REVOKED", approvedFor: null, businessId: null, linkedAt: null, reason: body.message || null, decidedAt: now },
      }));
    if (body.action === "unlink") ({ count } = await prisma.listingClaim.updateMany({ where: { id: claim.id, status: "APPROVED" }, data: { businessId: null, linkedAt: null } }));
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") return fail("TAKEN", 409);
    throw err;
  }
  if (!count) return fail("STATUS", 409);
  if (body.action !== "ask" && body.action !== "reject") refreshListing(claim.listingId);

  if (body.action === "approve") {
    // The page is theirs even if opening the salon fails: they can still link one from their own link.
    const linked = await linkApproved(claim.id).catch((err) => {
      console.error("[claims] opening the salon failed", err);
      return null;
    });
    return NextResponse.json({ ok: true, mailed: await mailApproved(claim, claim.listingId, linked), linked: !!linked });
  }

  const kind = ({ reject: "rejected", ask: "asked", revoke: "revoked", unlink: null } as const)[body.action];
  let mailed = true;
  if (kind)
    await mailApplicant(kind, claim, anyListing(claim.listingId)?.l.name ?? claim.listingId, "message" in body ? body.message : null).catch((err) => {
      console.error("[claims] email failed", err);
      mailed = false;
    });
  return NextResponse.json({ ok: true, mailed });
}

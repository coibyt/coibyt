import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { isDirectoryLocale } from "@/lib/listings";
import { anyListing } from "@/lib/claims/listing";
import { mailApplicant } from "@/lib/claims/mail";
import { tidyClaims } from "@/lib/claims/server";
import { ensureClaims } from "@/lib/claims/setup";

const MAX_FILE = 4 * 1024 * 1024;
const schema = z.object({
  listingId: z.string().max(100),
  name: z.string().trim().min(2).max(80),
  role: z.enum(["OWNER", "MANAGER", "AGENT"]),
  email: z.string().trim().toLowerCase().email().max(180),
  phone: z.string().trim().min(6).max(40),
  note: z.string().trim().max(2000),
  locale: z.string().refine(isDirectoryLocale),
});
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

/** Public: someone asks for a directory salon's page. Nothing reaches the admin until they
 * confirm from the email, and the answer never says whether the address has a request already. */
export async function POST(req: Request) {
  if (!rateLimit(`listing-claim:${await clientIp()}`, 5, 60 * 60_000)) return fail("TOO_MANY", 429);
  if (Number(req.headers.get("content-length") ?? 0) > MAX_FILE + 20_000) return fail("FILE", 413);
  const form = await req.formData().catch(() => null);
  const parsed = schema.safeParse(form && Object.fromEntries([...form].filter(([, v]) => typeof v === "string")));
  const hit = parsed.success ? anyListing(parsed.data.listingId) : null;
  if (!form || !parsed.success || !hit) return fail("INVALID", 400);
  const { note, ...data } = parsed.data;

  let proof: Buffer<ArrayBuffer> | null = null;
  let proofType: string | null = null;
  const file = form.get("proof");
  if (file instanceof Blob && file.size > 0) {
    if (file.size > MAX_FILE) return fail("FILE", 400);
    proof = Buffer.from(await file.arrayBuffer());
    proofType = proof.subarray(0, 3).toString("hex") === "ffd8ff" ? "image/jpeg" : proof.subarray(0, 5).toString("latin1") === "%PDF-" ? "application/pdf" : null;
    if (!proofType) return fail("FILE", 400);
  }
  if (!rateLimit(`listing-claim-mail:${data.email}`, 4, 24 * 60 * 60_000)) return fail("TOO_MANY", 429);
  if (!(await ensureClaims())) return fail("FAILED", 503);
  await tidyClaims().catch((err) => console.error("[claims] tidying failed", err));

  // Asking again: the same request's link is sent once more (also how an owner who lost the email gets back in).
  const open = await prisma.listingClaim.findFirst({
    where: { listingId: data.listingId, email: data.email, status: { in: ["PENDING", "ASKED", "APPROVED"] } },
    select: { id: true, token: true, email: true, locale: true, status: true, question: true },
  });
  try {
    if (open) {
      await mailApplicant(open.status === "APPROVED" ? "approved" : open.status === "ASKED" ? "asked" : "confirm", open, hit.l.name, open.status === "ASKED" ? open.question : null);
      return NextResponse.json({ ok: true });
    }
    await prisma.listingClaim.deleteMany({ where: { listingId: data.listingId, email: data.email, status: "NEW" } });
    const claim = await prisma.listingClaim.create({
      data: { ...data, note: note || null, proof, proofType, token: randomBytes(32).toString("hex") },
      select: { id: true, token: true, email: true, locale: true },
    });
    await mailApplicant("confirm", claim, hit.l.name);
  } catch (err) {
    console.error("[claims] sending the request failed", err);
    return fail("FAILED", 502);
  }
  return NextResponse.json({ ok: true });
}

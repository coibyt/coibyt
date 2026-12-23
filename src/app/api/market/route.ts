import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { uploadedJpeg } from "@/lib/listings/uploaded-jpeg";
import { MAX_PHOTOS, readAd } from "@/lib/market/shared";
import { mailPoster, tellAdmins } from "@/lib/market/server";

const MAX_BODY = 9 * 1024 * 1024;
const fail = (error: string, status = 400) => NextResponse.json({ error }, { status });

/** Public: a new ad, with up to four JPEGs. Waits for an admin before it shows. */
export async function POST(req: Request) {
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return fail("photo", 413);
  if (!rateLimit(`market-new:${await clientIp()}`, 8, 60 * 60_000)) return fail("many", 429);
  const form = await req.formData().catch(() => null);
  if (!form) return fail("fail");
  // A field people cannot see; only a robot fills it in.
  if (form.get("website")) return NextResponse.json({ ok: true });
  const read = readAd((k) => form.get(k));
  if ("error" in read) return fail(read.error);
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (email.length > 191 || !/^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/.test(email)) return fail("email");
  if (form.get("agree") !== "1") return fail("agree");
  const files = form.getAll("photo");
  if (files.length > MAX_PHOTOS) return fail("photo");
  const photos: Buffer<ArrayBuffer>[] = [];
  for (const f of files) {
    const jpeg = f instanceof Blob ? await uploadedJpeg(f) : null;
    if (!jpeg) return fail("photo");
    photos.push(jpeg);
  }
  const since = new Date(Date.now() - 86_400_000);
  if ((await prisma.marketAd.count({ where: { email, createdAt: { gte: since } } })) >= 5) return fail("many", 429);
  const lang = String(form.get("lang") ?? "en").replace(/[^a-zA-Z-]/g, "").slice(0, 8) || "en";
  const ad = await prisma.marketAd.create({
    data: { ...read.ad, email, lang, photos: { create: photos.map((data, sort) => ({ data, sort })) } },
    select: { id: true, email: true, lang: true, title: true, city: true, country: true },
  });
  await mailPoster(ad, "received").catch((e) => console.error("[market] mail", e));
  await tellAdmins(ad, "Tin mới chờ duyệt").catch((e) => console.error("[market] admin mail", e));
  return NextResponse.json({ ok: true });
}

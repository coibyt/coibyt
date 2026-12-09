import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireOwnerOnly } from "@/lib/current-business";
import { articleImageUrl } from "@/lib/articles";

const TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const MAX = 6 * 1024 * 1024;

/** Uploads one picture for a News article (cover or inside the text). The
 * dashboard shrinks photos before sending them. */
export async function POST(req: Request) {
  const owned = await requireOwnerOnly();
  if (!owned) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "NO_FILE" }, { status: 400 });
  if (!TYPES.includes(file.type)) return NextResponse.json({ error: "BAD_TYPE" }, { status: 400 });
  if (file.size > MAX) return NextResponse.json({ error: "TOO_BIG" }, { status: 413 });
  const image = await prisma.articleImage.create({
    data: { businessId: owned.businessId, imageData: Buffer.from(await file.arrayBuffer()), imageMimeType: file.type },
    select: { id: true },
  });
  return NextResponse.json({ id: image.id, url: articleImageUrl(image.id) });
}

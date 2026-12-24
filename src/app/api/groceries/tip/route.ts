import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { findStore } from "@/lib/groceries/data";
import { tipSchema } from "@/lib/groceries/tips";
import { shopTipId } from "@/lib/groceries/types";

const LINK = /https?:|www\.|\w\.(com|net|org|info|xyz|top|shop|vn|fi|pl|ru|io)\b/i;
const schema = tipSchema.extend({ id: z.string().max(90) });

/** Public: "I saw them selling …" about an Asian grocery store. Waits for an admin (/admin/grocery-tips). */
export async function POST(req: Request) {
  if (!rateLimit(`grocery-tip:${await clientIp()}`, 20, 60 * 60_000)) return NextResponse.json({ ok: false }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !(await findStore(parsed.data.id))) return NextResponse.json({ ok: false }, { status: 400 });
  const { id, ...tip } = parsed.data;
  if (!tip.goods.length && tip.fresh == null && !tip.vietnamese && !tip.note) return NextResponse.json({ ok: false }, { status: 400 });
  if (tip.note && LINK.test(tip.note)) return NextResponse.json({ ok: false }, { status: 400 });
  // Email is required by the table; tips are anonymous. month stays null, so the unique key never applies.
  await prisma.listingReview.create({ data: { listingId: shopTipId(id), nickname: "Khách", email: "", comment: JSON.stringify(tip), status: "PENDING" } });
  return NextResponse.json({ ok: true });
}

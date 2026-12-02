import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { LISTING_IDS, VARAAAI_SALONS } from "@/lib/listings";

// Only these (tool, event) pairs are counted — anything else is ignored.
const ALLOWED: Record<string, string[]> = {
  price_list: ["open", "download_pdf", "download_png", "cta_click", "translate", "import"],
  qr_poster: ["open", "download_pdf", "download_png", "cta_click"],
  // /loyalty-lite: a page view, and closing the welcome sign-up card.
  loyalty_lite: ["open", "popup_close"],
  // /salon-quiz: page view, first question, start of part 2, the plan shown,
  // the sign-up button, and the spoken intro played.
  salon_quiz: ["open", "start", "halfway", "finish", "cta_click", "audio"],
};

/** Salon directory (/salongit/…): "out:<listing id>", "claim:<listing id>",
 * "book:<VaraaAi salon slug>" — only ids that exist are counted. */
function listingEventOk(event: string) {
  const m = /^(out|claim|book):([a-z0-9-]{2,80})$/.exec(event);
  if (!m) return false;
  return m[1] === "book" ? Object.values(VARAAAI_SALONS).flat().includes(m[2]) : LISTING_IDS.has(m[2]);
}

/** Public — anonymous usage counters for the free marketing tools. */
export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const tool = typeof body?.tool === "string" ? body.tool : "";
  const event = typeof body?.event === "string" ? body.event : "";
  const ok = tool === "listing" ? listingEventOk(event) : !!ALLOWED[tool]?.includes(event);
  if (!ok) return NextResponse.json({ ok: false }, { status: 400 });
  if (!rateLimit(`tool-ev:${await clientIp()}`, 120, 60 * 60_000)) return NextResponse.json({ ok: false }, { status: 429 });
  const visitorId = typeof body?.visitorId === "string" && /^[\w-]{8,64}$/.test(body.visitorId) ? body.visitorId : null;
  await prisma.toolEvent.create({ data: { tool, event, visitorId } });
  return NextResponse.json({ ok: true });
}

import { clientIp, rateLimit } from "@/lib/rate-limit";
import { giftCardPdf, giftCardPng, loadGiftCard } from "@/lib/share/gift-card";

export const runtime = "nodejs";

const cache = new Map<string, Buffer>();

/** A points gift card as <code>.png or <code>.pdf. Whoever has the code has the card. */
export async function GET(req: Request, { params }: { params: Promise<{ file: string }> }) {
  const m = /^([A-Z0-9]{4,16})\.(png|pdf)$/i.exec((await params).file);
  if (!m || !rateLimit(`share-gift:${await clientIp()}`, 120, 3_600_000)) return new Response("Not found", { status: 404 });
  const q = new URL(req.url).searchParams;
  const card = await loadGiftCard(m[1], q.get("l"));
  if (!card || card.gift.cancelledAt) return new Response("Not found", { status: 404 });
  const type = m[2].toLowerCase() as "png" | "pdf";
  // The balance is part of the key, so a used card is drawn again.
  const key = `${card.gift.code}:${type}:${card.locale}:${card.left}`;
  let body = cache.get(key);
  if (!body) {
    body = type === "png" ? await giftCardPng(card) : await giftCardPdf(card);
    if (cache.size >= 60) cache.delete(cache.keys().next().value!);
    cache.set(key, body);
  }
  return new Response(new Uint8Array(body), {
    headers: {
      "Content-Type": type === "png" ? "image/png" : "application/pdf",
      "Content-Disposition": `${q.get("d") === "1" ? "attachment" : "inline"}; filename="${card.gift.code}.${type}"`,
      "Cache-Control": "private, max-age=60",
      "X-Robots-Tag": "noindex",
    },
  });
}

import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { newGuestToken } from "@/lib/support";

const schema = z.object({
  store: z.string().trim().min(2).max(120),
  address: z.string().trim().min(2).max(200),
  link: z.string().trim().max(300).optional(),
  more: z.string().trim().max(1000).optional(),
  email: z.union([z.literal(""), z.string().trim().toLowerCase().email().max(180)]).optional(),
  locale: z.enum(["vi", "en", "fi", "pl", "de", "cs"]),
  guide: z.enum(["flea", "import"]).optional(),
  /** The country of the guide, when it isn't Finland. */
  country: z.string().regex(/^[A-Z]{2}$/).optional(),
});

/** Public: a visitor names an Asian grocery store, or a second-hand place (`guide: "flea"`) or a store with imported goods in Vietnam (`guide: "import"`), that isn't in the guide. Goes to the support inbox (/admin/support). */
export async function POST(req: Request) {
  if (!rateLimit(`grocery-missing:${await clientIp()}`, 5, 60 * 60_000)) return NextResponse.json({ ok: false }, { status: 429 });
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 400 });
  const { store, address, link, more, email, locale, guide, country } = parsed.data;
  const content = [`[${guide === "flea" ? "Chợ đồ cũ" : guide ? "Siêu thị hàng nhập khẩu" : "Siêu thị châu Á"}${country ? ` ${country}` : ""} còn thiếu] ${store}`, `Địa chỉ: ${address}`, link && `Link: ${link}`, more && `Có bán: ${more}`].filter(Boolean).join("\n");
  await prisma.supportThread.create({
    data: { guestToken: newGuestToken(), guestName: "Khách góp cửa hàng", guestEmail: email || null, locale, aiPaused: true, messages: { create: { fromAdmin: false, content } } },
  });
  return NextResponse.json({ ok: true });
}

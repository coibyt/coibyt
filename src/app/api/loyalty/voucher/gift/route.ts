import { NextResponse } from "next/server";
import { z } from "zod";
import { giftVoucher } from "@/lib/loyalty-voucher";

const schema = z.object({
  token: z.string().trim().min(4).max(40),
  code: z.string().trim().min(4).max(16),
  email: z.string().trim().email().max(191),
  name: z.string().trim().max(80).optional().default(""),
  message: z.string().trim().max(300).optional().default(""),
});

/** The card holder gives their reward code to someone by email (from the card page). */
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const r = await giftVoucher(parsed.data);
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.error === "NOT_FOUND" ? 404 : r.error === "SEND_FAILED" ? 502 : 409 });
  return NextResponse.json({ ok: true });
}

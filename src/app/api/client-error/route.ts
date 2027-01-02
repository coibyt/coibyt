import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().max(80),
  message: z.string().max(300),
  stack: z.string().max(1200),
  digest: z.string().max(40).optional(),
  path: z.string().max(200),
  translated: z.boolean(),
  reloading: z.boolean(),
});

const PER_HOUR = 100;
let hour = 0;
let written = 0;

/** Long path parts are ids or secret tokens, and a message may quote an email address. */
const mask = (s: string) => s.replace(/[^\s/@]+@[^\s/@]+\.[a-z]{2,}/gi, "<email>").replace(/(?<=\/)[A-Za-z0-9_-]{20,}(?=\/|$)/g, ":id");

/** A page crashed in someone's browser (src/components/crash-screen.tsx).
 * Written to the server's console.log only, as one "[client-error]" line. */
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: true });

  const now = Math.floor(Date.now() / 3_600_000);
  if (now !== hour) {
    hour = now;
    written = 0;
  }
  if (written++ >= PER_HOUR) return NextResponse.json({ ok: true });

  const e = parsed.data;
  console.error(
    "[client-error]",
    JSON.stringify({ ...e, path: mask(e.path), message: mask(e.message), ua: (req.headers.get("user-agent") ?? "").slice(0, 200) }),
  );
  return NextResponse.json({ ok: true });
}

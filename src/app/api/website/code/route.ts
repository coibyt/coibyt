import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { checkGiftCode } from "@/lib/website-plan";

/** Checks a gift code on the /website page before sign-up: ?code=… */
export async function GET(req: Request) {
  if (!rateLimit(`website-code:${await clientIp()}`, 30, 10 * 60_000)) {
    return NextResponse.json({ error: "RATE_LIMIT" }, { status: 429 });
  }
  const code = new URL(req.url).searchParams.get("code") ?? "";
  const check = await checkGiftCode(code);
  return NextResponse.json(check.ok ? { ok: true, months: check.months, code: check.code } : { ok: false, error: check.error });
}

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { findCourseCode, redeemCode } from "@/lib/academy/access";
import { rateLimit } from "@/lib/rate-limit";

/** A gift code or study card: { code } says what it gives; { code, courseId, redeem: true } opens the course. */
export async function POST(req: Request) {
  const userId = (await auth())?.user?.id;
  if (!userId) return NextResponse.json({ error: "SIGN_IN" }, { status: 401 });
  if (!rateLimit(`course-code:${userId}`, 20, 10 * 60_000)) return NextResponse.json({ error: "LIMIT" }, { status: 429 });
  const body = (await req.json().catch(() => ({}))) as { code?: unknown; courseId?: unknown; redeem?: unknown };
  if (body.redeem === true) {
    const r = await redeemCode(userId, body.code, body.courseId);
    return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: r.error }, { status: 409 });
  }
  const r = await findCourseCode(body.code);
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: 404 });
  return NextResponse.json({ code: r.code.code, courseId: r.code.courseId, percentOff: r.code.percentOff });
}

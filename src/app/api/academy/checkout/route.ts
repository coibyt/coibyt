import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { createCourseCheckout } from "@/lib/academy/access";
import { rateLimit } from "@/lib/rate-limit";

/** Pay for a course (or "all") by card: answers with a Stripe Checkout address. */
export async function POST(req: Request) {
  const user = (await auth())?.user;
  if (!user?.id || !user.email) return NextResponse.json({ error: "SIGN_IN" }, { status: 401 });
  if (!rateLimit(`course-buy:${user.id}`, 10, 10 * 60_000)) return NextResponse.json({ error: "LIMIT" }, { status: 429 });
  const body = (await req.json().catch(() => ({}))) as { courseId?: unknown; code?: unknown; waiver?: unknown; locale?: unknown };
  // Finnish consumer law: the buyer agrees to start at once and gives up the 14-day right to cancel.
  if (body.waiver !== true) return NextResponse.json({ error: "WAIVER" }, { status: 400 });
  const locale = body.locale === "vi" || body.locale === "fi" ? body.locale : "en";
  try {
    const r = await createCourseCheckout({ userId: user.id, email: user.email, courseId: String(body.courseId ?? ""), code: body.code, locale });
    return r.ok ? NextResponse.json({ url: r.url }) : NextResponse.json({ error: r.error }, { status: 409 });
  } catch (err) {
    console.error("[POST /api/academy/checkout]", err);
    return NextResponse.json({ error: "ERROR" }, { status: 502 });
  }
}

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { getBusinessAccess } from "@/lib/current-business";
import { createPlanCheckout, stripeReady, type PlanPeriod } from "@/lib/website-plan-checkout";

const PERIODS = ["founding", "year", "month"] as const;

/** Pay for the website plan by card: returns a Stripe Checkout URL. */
export async function POST(req: Request) {
  const access = await getBusinessAccess();
  if (!access?.isOwner) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  if (!stripeReady()) return NextResponse.json({ error: "NO_STRIPE" }, { status: 503 });
  const body = (await req.json().catch(() => ({}))) as { period?: unknown; locale?: unknown };
  const period = PERIODS.find((p) => p === body.period) as PlanPeriod | undefined;
  if (!period) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  const locale = typeof body.locale === "string" && ["vi", "en", "fi"].includes(body.locale) ? body.locale : "fi";
  const session = await auth();
  const origin = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
  try {
    const url = await createPlanCheckout({
      businessId: access.business.id,
      businessName: access.business.name,
      currency: access.business.defaultCurrency === "VND" ? "VND" : "EUR",
      period,
      email: session?.user?.email ?? access.business.email ?? null,
      origin,
      locale,
    });
    if (!url) return NextResponse.json({ error: "NO_URL" }, { status: 502 });
    return NextResponse.json({ url });
  } catch (err) {
    if (err instanceof Error && err.message === "SOLD_OUT") return NextResponse.json({ error: "SOLD_OUT" }, { status: 409 });
    console.error("[POST /api/website/checkout]", err);
    return NextResponse.json({ error: "STRIPE_ERROR" }, { status: 502 });
  }
}

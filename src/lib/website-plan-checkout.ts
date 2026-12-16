import { createHash } from "node:crypto";
import { grantPlanCourses } from "@/lib/academy/access";
import { prisma } from "@/lib/prisma";
import { getStripe } from "@/lib/payments/stripe";
import { FOUNDING_CODE_PREFIX, PRO_PRICES, foundingSeatsLeft, startWebsitePlan, type PlanCurrency } from "@/lib/website-plan";

/**
 * Paying for the website plan online with Stripe Checkout (one payment, no
 * subscription): founding or yearly = 12 months of Pro, monthly = 1 month.
 *
 * A paid session becomes a one-use gift code (FOUNDER-PAY-… for the founding
 * price, so it counts as a founding seat; PAY-… otherwise) redeemed on the
 * salon through startWebsitePlan. The code is derived from the session id,
 * so the webhook and the return page can both run it: only the first adds
 * the months.
 */
export type PlanPeriod = "founding" | "year" | "month";
const MONTHS: Record<PlanPeriod, number> = { founding: 12, year: 12, month: 1 };

export function stripeReady() {
  return !!process.env.STRIPE_SECRET_KEY;
}

export async function createPlanCheckout(params: {
  businessId: string;
  businessName: string;
  currency: PlanCurrency;
  period: PlanPeriod;
  email: string | null;
  origin: string;
  locale: string;
}) {
  if (params.period === "founding" && (await foundingSeatsLeft()) === 0) throw new Error("SOLD_OUT");
  const amount = PRO_PRICES[params.currency][params.period];
  const label = { founding: "Founding price, 12 months", year: "12 months", month: "1 month" }[params.period];
  const back = `${params.origin}/${params.locale}/business/dashboard/website`;
  const session = await getStripe().checkout.sessions.create({
    mode: "payment",
    customer_email: params.email ?? undefined,
    line_items: [
      {
        quantity: 1,
        // PRO_PRICES: whole đồng for VND (zero-decimal in Stripe too), cents for EUR.
        price_data: { currency: params.currency.toLowerCase(), unit_amount: amount, product_data: { name: `VaraaAi website Pro · ${label} · ${params.businessName}`.slice(0, 250) } },
      },
    ],
    metadata: { kind: "website_plan", businessId: params.businessId, period: params.period },
    success_url: `${back}?paid={CHECKOUT_SESSION_ID}`,
    cancel_url: back,
  });
  return session.url;
}

function codeFor(sessionId: string, period: PlanPeriod) {
  const hash = createHash("sha256").update(sessionId).digest("hex").slice(0, 20).toUpperCase();
  return `${period === "founding" ? `${FOUNDING_CODE_PREFIX}-` : ""}PAY-${hash}`;
}

/** Adds the paid months once. `expectBusinessId` (the return page) guards against someone else's session id. */
export async function activatePaidPlan(sessionId: string, expectBusinessId?: string): Promise<"ACTIVATED" | "ALREADY" | "NOT_PAID" | "IGNORED"> {
  const session = await getStripe().checkout.sessions.retrieve(sessionId);
  const meta = session.metadata ?? {};
  if (meta.kind !== "website_plan" || !meta.businessId) return "IGNORED";
  if (expectBusinessId && meta.businessId !== expectBusinessId) return "IGNORED";
  if (session.payment_status !== "paid") return "NOT_PAID";
  const period = (meta.period in MONTHS ? meta.period : "month") as PlanPeriod;
  const code = codeFor(session.id, period);
  try {
    await prisma.websiteGiftCode.create({
      data: { code, months: MONTHS[period], maxUses: 1, note: `Stripe ${session.id} · ${session.amount_total} ${session.currency}` },
    });
  } catch {
    return "ALREADY"; // the code exists: this payment was already added
  }
  const result = await startWebsitePlan(meta.businessId, code);
  // A year of Pro comes with all the Academy courses for that year, once they are paid ones.
  if (result.ok && MONTHS[period] === 12) await grantPlanCourses(meta.businessId, session.id).catch((err) => console.error("[website plan] courses", err));
  return result.ok ? "ACTIVATED" : "ALREADY";
}

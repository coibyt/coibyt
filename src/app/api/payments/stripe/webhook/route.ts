import { NextResponse } from "next/server";
import { verifyStripeWebhook } from "@/lib/payments/stripe";
import { markBookingPaid, sendBookingConfirmationEmail } from "@/lib/booking-service";
import { activatePaidPlan } from "@/lib/website-plan-checkout";
import { activatePaidCourse } from "@/lib/academy/access";
import type Stripe from "stripe";

export async function POST(req: Request) {
  const signature = req.headers.get("stripe-signature");
  const rawBody = await req.text();

  if (!signature) {
    return NextResponse.json({ error: "MISSING_SIGNATURE" }, { status: 400 });
  }

  let event: Stripe.Event;
  try {
    event = verifyStripeWebhook(rawBody, signature);
  } catch (err) {
    console.error("[stripe webhook] signature verification failed", err);
    return NextResponse.json({ error: "INVALID_SIGNATURE" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const bookingId = session.metadata?.bookingId;
    if (bookingId) {
      await confirmAndNotify(bookingId, session);
    }
    // Website plan paid by card (src/lib/website-plan-checkout.ts).
    if (session.metadata?.kind === "website_plan") {
      await activatePaidPlan(session.id).catch((err) => console.error("[stripe webhook] website plan", err));
    }
    // An Academy course paid by card (src/lib/academy/access.ts).
    if (session.metadata?.kind === "academy_course") {
      await activatePaidCourse(session.id).catch((err) => console.error("[stripe webhook] academy course", err));
    }
  }

  return NextResponse.json({ received: true });
}

async function confirmAndNotify(bookingId: string, rawResponse: unknown) {
  const booking = await markBookingPaid(bookingId, "STRIPE", rawResponse);
  if (!booking) return;
  await sendBookingConfirmationEmail(bookingId);
}

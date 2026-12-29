import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { getBusinessAccess } from "@/lib/current-business";
import { loyaltyGlances } from "@/lib/loyalty-glance";

const schema = z.object({ customerIds: z.array(z.string().min(1).max(40)).min(1).max(500) });

/** Loyalty cards of the customers on the bookings calendar. Only for the
 * salon's owner: no staff login gets this, whatever its permissions ("view all
 * pages" included), nor an admin working on the salon's website. Kept apart
 * from the calendar's own data so that staff never receive it, and so that the
 * calendar neither waits for it nor fails with it. */
export async function POST(req: Request) {
  const [session, access] = await Promise.all([auth(), getBusinessAccess()]);
  if (!access?.isOwner || session?.user?.id !== access.business.ownerId) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "INVALID" }, { status: 400 });
  return NextResponse.json({ customers: await loyaltyGlances(access.business.id, parsed.data.customerIds) });
}

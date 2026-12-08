import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { MAX_PLACES_PER_BOOKING } from "@/lib/life/classes";
import { joinClassWaitlist } from "@/lib/life/class-waitlist";

const schema = z.object({
  serviceId: z.string().cuid(),
  startsAt: z.string().datetime(),
  places: z.number().int().min(1).max(MAX_PLACES_PER_BOOKING),
  locale: z.string().max(5),
  name: z.string().min(2).max(120).optional(),
  email: z.string().email().max(191).optional(),
  phone: z.string().min(6).max(30).optional(),
});

// Join the waitlist of a full group-class session (VaraaAi Life).
export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  const d = parsed.data;
  const session = await auth();
  const user = session?.user
    ? await prisma.user.findUnique({ where: { id: session.user.id }, select: { id: true, name: true, email: true, phone: true } })
    : null;
  const name = user?.name ?? d.name;
  const email = user?.email ?? d.email;
  if (!name || !email) return NextResponse.json({ error: "CONTACT_REQUIRED" }, { status: 400 });

  try {
    await joinClassWaitlist({
      serviceId: d.serviceId,
      startsAt: new Date(d.startsAt),
      places: d.places,
      userId: user?.id ?? null,
      name,
      email,
      phone: user?.phone ?? d.phone ?? null,
      locale: d.locale,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    const code = err instanceof Error ? err.message : "";
    if (code === "HAS_ROOM") return NextResponse.json({ error: code }, { status: 409 });
    if (code === "SESSION_NOT_FOUND") return NextResponse.json({ error: code }, { status: 404 });
    if (code === "DEMO_SALON") return NextResponse.json({ error: code }, { status: 403 });
    console.error("[POST /api/life/classes/waitlist]", err);
    return NextResponse.json({ error: "INTERNAL_ERROR" }, { status: 500 });
  }
}

import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { slugify } from "@/lib/slugify";
import { normalizePhone } from "@/lib/agency/server";
import { DEFAULT_SETTINGS, type FirmSettings } from "@/lib/agency/types";
import { TRIAL_DAYS } from "@/lib/website-plan-constants";
import { DEMO_SLUG } from "@/lib/agency/demo";

/** "Use this template" on /website: the signed-in user gets their own
 * brokerage, as its director, on the same free trial as the other templates. */
export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return NextResponse.json({ error: "AUTH" }, { status: 401 });
  if (!rateLimit(`agency-start:${await clientIp()}`, 5, 3600_000)) return NextResponse.json({ error: "TOO_MANY" }, { status: 429 });
  const body = ((await req.json().catch(() => ({}))) ?? {}) as Record<string, unknown>;
  const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
  if (name.length < 2) return NextResponse.json({ error: "BAD_INPUT" }, { status: 400 });

  // One brokerage per person: a second press opens the first.
  const existing = await prisma.brokerMember.findFirst({ where: { userId, role: "DIRECTOR", firm: { isDemo: false } }, select: { firm: { select: { slug: true } } } });
  if (existing) return NextResponse.json({ ok: true, slug: existing.firm.slug });

  const hotline = typeof body.hotline === "string" ? body.hotline.trim().slice(0, 20) : "";
  const city = typeof body.city === "string" ? body.city.trim().slice(0, 80) : "";
  const settings: FirmSettings = {
    ...DEFAULT_SETTINGS,
    hotline,
    zalo: hotline,
    city,
    trialUntil: new Date(Date.now() + TRIAL_DAYS * 86400_000).toISOString(),
  };
  const root = slugify(name).slice(0, 60) || "moi-gioi";
  for (let i = 0; i < 20; i++) {
    const slug = i ? `${root}-${i + 1}` : root;
    if (slug === DEMO_SLUG) continue;
    if (await prisma.brokerFirm.findUnique({ where: { slug }, select: { id: true } })) continue;
    try {
      await prisma.brokerFirm.create({
        data: {
          slug,
          name,
          settings: JSON.stringify(settings),
          members: { create: { userId, name: (session.user?.name || name).slice(0, 80), phone: normalizePhone(hotline), role: "DIRECTOR" } },
        },
      });
      return NextResponse.json({ ok: true, slug });
    } catch {
      // Taken a moment ago: try the next name.
    }
  }
  return NextResponse.json({ error: "BAD_INPUT" }, { status: 400 });
}

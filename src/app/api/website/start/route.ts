import { NextResponse } from "next/server";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { applyLibraryWebsite } from "@/lib/website-library";
import { checkGiftCode, startWebsitePlan } from "@/lib/website-plan";

/** The /website page's "Use this template": copies the whole demo website into
 * the signed-in owner's salon, publishes it and starts the plan (a gift code's
 * free months, or the trial). */
export async function POST(req: Request) {
  const access = await getBusinessAccess();
  if (!access?.isOwner) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const body = (await req.json().catch(() => ({}))) as { template?: unknown; code?: unknown };
  const template = typeof body.template === "string" ? body.template : "";
  const code = typeof body.code === "string" ? body.code : "";
  if (!template) return NextResponse.json({ error: "INVALID" }, { status: 400 });

  // A wrong code stops here, before anything is copied.
  if (code.trim()) {
    const check = await checkGiftCode(code);
    if (!check.ok) return NextResponse.json({ error: check.error }, { status: 400 });
  }

  const businessId = access.business.id;
  try {
    await applyLibraryWebsite(businessId, template, {
      design: true,
      texts: true,
      photos: true,
      replacePhotos: false,
      services: true,
      products: true,
      offers: true,
    });
  } catch (e) {
    if (e instanceof Error && e.message === "NOT_FOUND") return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
    throw e;
  }
  await prisma.landingPage.update({ where: { businessId }, data: { published: true } });
  // The website's chat answers with the AI assistant from day one.
  await prisma.business.update({ where: { id: businessId }, data: { aiChatEnabled: true } });
  const plan = await startWebsitePlan(businessId, code);
  if (!plan.ok) return NextResponse.json({ error: plan.error }, { status: 400 });

  return NextResponse.json({
    ok: true,
    slug: access.business.slug,
    approved: access.business.status === "APPROVED",
    until: plan.until.toISOString(),
    months: plan.months,
  });
}

import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { ACTIVE_BUSINESS_COOKIE } from "@/lib/current-business";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { businessApplicationSchema, businessApplicationWithAccountSchema, businessQuickApplySchema } from "@/lib/validations";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { currencyForCountry, timezoneForSalon } from "@/lib/countries";
import { slugify } from "@/lib/slugify";
import { sendVerificationEmail } from "@/lib/email-verification";
import { canAddBranch } from "@/lib/website-plan";
import { approveBusiness } from "@/lib/approve-business";
import { awardSignupBonusIfFirstBusiness, checkAndAwardReferralBonus } from "@/lib/vara-points";
import { recordOwnerStart } from "@/lib/owner-start/record";
import type { z } from "zod";

export async function POST(req: Request) {
  const session = await auth();
  const body = await req.json();

  let ownerId: string;
  let ownerName: string;
  let ownerEmail: string;
  let ownerLocale: string;
  let ownerEmailVerified: Date | null;
  let businessInput: z.infer<typeof businessApplicationSchema>;
  // The owner's first salon (not another branch).
  let first = true;

  if (session?.user) {
    // An owner whose salon is already live may add further branches; one
    // whose salon was rejected or suspended can't apply again.
    const existing = await prisma.business.findMany({
      where: { ownerId: session.user.id },
      select: { status: true },
    });
    first = existing.length === 0;
    if (existing.some((b) => b.status !== "APPROVED")) {
      return NextResponse.json({ error: "ALREADY_APPLIED" }, { status: 409 });
    }
    if (!(await canAddBranch(session.user.id))) return NextResponse.json({ error: "PRO_REQUIRED" }, { status: 403 });

    const parsed = businessApplicationSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    businessInput = parsed.data;

    const user = await prisma.user.findUniqueOrThrow({ where: { id: session.user.id } });
    ownerId = user.id;
    ownerName = user.name;
    ownerEmail = user.email;
    ownerLocale = user.locale;
    ownerEmailVerified = user.emailVerified;
  } else if (body?.quick === true) {
    // The 3-field sign-up of the salon-owner page: salon name, email and
    // password. The owner's name starts as the salon's, the category as nails
    // and the address empty; the dashboard asks for the rest.
    if (!rateLimit(`quick-apply:${await clientIp()}`, 10, 60 * 60_000)) {
      return NextResponse.json({ error: "RATE_LIMIT" }, { status: 429 });
    }
    const parsed = businessQuickApplySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const { name, email, password, country, locale } = parsed.data;
    if (await prisma.user.findUnique({ where: { email } })) {
      return NextResponse.json({ error: "EMAIL_IN_USE" }, { status: 409 });
    }
    const category =
      (await prisma.category.findUnique({ where: { slug: "nails" }, select: { id: true } })) ??
      (await prisma.category.findFirstOrThrow({ select: { id: true } }));
    businessInput = { name, country, categoryId: category.id } as z.infer<typeof businessApplicationSchema>;

    const newUser = await prisma.user.create({
      data: { name, email, password: await bcrypt.hash(password, 12), ...(locale ? { locale } : {}) },
    });
    ownerId = newUser.id;
    ownerName = newUser.name;
    ownerEmail = newUser.email;
    ownerLocale = newUser.locale;
    ownerEmailVerified = newUser.emailVerified;
  } else {
    // A visitor with no account yet can apply directly — the extra
    // name/email/password fields create their user row in this same
    // request, so the business application also doubles as sign-up. That
    // account becomes both the business owner and (once email-verified) an
    // ordinary customer account.
    if (!rateLimit(`quick-apply:${await clientIp()}`, 10, 60 * 60_000)) {
      return NextResponse.json({ error: "RATE_LIMIT" }, { status: 429 });
    }
    const parsed = businessApplicationWithAccountSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
    }
    const { ownerName: newOwnerName, email, password, emailMarketingOptIn, smsMarketingOptIn, locale, ...rest } =
      parsed.data;
    businessInput = rest;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "EMAIL_IN_USE" }, { status: 409 });
    }

    const hashed = await bcrypt.hash(password, 12);
    const newUser = await prisma.user.create({
      data: {
        name: newOwnerName,
        email,
        phone: rest.phone,
        password: hashed,
        marketingOptOut: emailMarketingOptIn === false,
        smsMarketingOptOut: smsMarketingOptIn === false,
        ...(locale ? { locale } : {}),
      },
    });
    ownerId = newUser.id;
    ownerName = newUser.name;
    ownerEmail = newUser.email;
    ownerLocale = newUser.locale;
    ownerEmailVerified = newUser.emailVerified;
  }

  const baseSlug = slugify(businessInput.name) || "business";
  let slug = baseSlug;
  let n = 1;
  while (await prisma.business.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${++n}`;
  }

  // The same `?aff=` cookie feeds two separate referral programs sharing one
  // code space: the admin-run PlatformAffiliate commission program, and an
  // owner's own vara-points link (see PlatformAffiliateCookieSetter and
  // src/lib/vara-points.ts). A code only ever matches one or the other.
  const platformAffCode = (await cookies()).get("varaaai_platform_aff")?.value;
  const [platformAffiliate, referringOwner] = platformAffCode
    ? await Promise.all([
        prisma.platformAffiliate.findFirst({ where: { code: platformAffCode, active: true } }),
        prisma.user.findUnique({ where: { referralCode: platformAffCode } }),
      ])
    : [null, null];
  // An owner can't earn their own referral bonus by applying for a second
  // branch through their own link.
  const referredByOwnerId = referringOwner && referringOwner.id !== ownerId ? referringOwner.id : undefined;

  const business = await prisma.business.create({
    data: {
      ownerId,
      slug,
      // The AI assistant answers chats from the start (owner, 2026-12-08);
      // the owner can turn it off under Messages.
      aiChatEnabled: true,
      name: businessInput.name,
      description: businessInput.description,
      addressLine: businessInput.addressLine,
      city: businessInput.city,
      phone: businessInput.phone,
      lat: businessInput.lat,
      lng: businessInput.lng,
      country: businessInput.country,
      referredByAffiliateId: platformAffiliate?.id,
      referredByOwnerId,
      timezone: timezoneForSalon(businessInput.country, businessInput.city) ?? "Asia/Ho_Chi_Minh",
      defaultCurrency: currencyForCountry(businessInput.country),
      status: "PENDING",
      categories: { create: [{ categoryId: businessInput.categoryId }] },
    },
  });

  // Someone who joined with Google has the default language; their emails from now on follow the page they registered on.
  const pageLocale = first && session?.user && ["vi", "en", "fi", "de"].includes(body?.locale) ? (body.locale as string) : null;
  await prisma.user.update({ where: { id: ownerId }, data: { role: "BUSINESS_OWNER", ...(pageLocale ? { locale: pageLocale } : {}) } });
  await awardSignupBonusIfFirstBusiness(ownerId);
  if (first) await recordOwnerStart(ownerId, session?.user ? "signed_in" : body?.quick === true ? "quick" : "form", body?.touch);
  await checkAndAwardReferralBonus(business.id);

  // Every salon opens at once, with no review and before the email is
  // verified (owner's decision, 2027-01-02). Until it is, the dashboard shows
  // a red reminder where a mistyped address can be corrected.
  await approveBusiness(business.id);
  if (!ownerEmailVerified) {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? new URL(req.url).origin;
    await sendVerificationEmail({
      email: ownerEmail,
      name: ownerName,
      locale: ownerLocale,
      siteUrl,
    }).catch((err) => console.error("[apply] verification email failed", err));
  }

  // Land the owner on the branch they just created.
  (await cookies()).set(ACTIVE_BUSINESS_COOKIE, business.id, {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 365,
  });

  return NextResponse.json({ business, first }, { status: 201 });
}

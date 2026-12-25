import type { Metadata } from "next";
import { Suspense } from "react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "@/i18n/navigation";
import { getTranslations } from "next-intl/server";
import { BusinessApplyForm } from "@/components/business-apply-form";
import { OwnerContactRow } from "@/components/owner-contact";
import { PendingBanner } from "@/components/pending-banner";
import { PlatformAffiliateCookieSetter } from "@/components/platform-affiliate-cookie-setter";
import { ProLock } from "@/components/pro-lock";
import { SignedUpVideos } from "@/components/owner-start/signed-up-panel";
import { getsDailyVideos } from "@/lib/owner-start/setup";
import { startStrings } from "@/lib/owner-start/strings";
import { canAddBranch } from "@/lib/website-plan";
import { businessMetadata } from "@/lib/business-og";
import { categoryName } from "@/lib/category-names";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return businessMetadata(locale);
}

export default async function BusinessApplyPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ branch?: string; name?: string; email?: string }>;
}) {
  const { locale } = await params;
  const { branch, name, email } = await searchParams;
  const session = await auth();
  const t = await getTranslations("business");

  if (session?.user) {
    const [ownedBusinesses, user] = await Promise.all([
      prisma.business.findMany({ where: { ownerId: session.user.id }, orderBy: { createdAt: "asc" } }),
      prisma.user.findUnique({ where: { id: session.user.id }, select: { emailVerified: true } }),
    ]);
    const unapproved = ownedBusinesses.find((b) => b.status !== "APPROVED");
    if (unapproved) {
      return (
        <div className="container max-w-lg py-16">
          {unapproved.status === "PENDING" && <h1 className="mb-5 text-center text-2xl font-bold text-ink-900">{startStrings(locale).done}</h1>}
          <PendingBanner status={unapproved.status} emailVerified={!!user?.emailVerified} />
          {unapproved.status === "PENDING" && <SignedUpVideos locale={locale} daily={await getsDailyVideos(session.user.id)} />}
        </div>
      );
    }
    // Owners with a live salon only see this form when adding another branch.
    if (ownedBusinesses.length > 0 && branch !== "1") {
      redirect({ href: "/business/dashboard", locale });
    }
    if (ownedBusinesses.length > 0 && !(await canAddBranch(session.user.id))) {
      return (
        <div className="container max-w-lg py-16">
          <ProLock locale={locale} feature="branch" isOwner />
        </div>
      );
    }
  }

  const categories = await prisma.category.findMany();

  return (
    <div className="container max-w-lg py-16">
      <Suspense fallback={null}>
        <PlatformAffiliateCookieSetter />
      </Suspense>
      <h1 className="mb-1 text-2xl font-bold text-ink-900">{t("applyTitle")}</h1>
      <p className="mb-6 text-sm text-ink-400">{t("applySubtitle")}</p>
      <OwnerContactRow locale={locale} page="apply" className="mb-6" />
      <BusinessApplyForm
        categories={categories.map((c) => ({
          id: c.id,
          name: categoryName(locale, c),
        }))}
        isAuthenticated={!!session?.user}
        initialName={name?.slice(0, 120)}
        initialEmail={email?.slice(0, 191)}
      />
    </div>
  );
}

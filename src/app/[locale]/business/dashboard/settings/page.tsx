import { auth } from "@/auth";
import { requireOwnerOnly, listOwnedBusinesses } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { redirect } from "@/i18n/navigation";
import { MapPin } from "lucide-react";
import { AddBranchButton } from "@/components/branch-switcher";
import { BusinessImagesManager } from "@/components/business-images-manager";
import { BookingEmbedCard } from "@/components/booking-embed-card";
import { BankInfoCard } from "@/components/bank-info-card";
import { InvoiceInfoCard } from "@/components/invoice-info-card";
import { ContactLinksCard } from "@/components/contact-links-card";
import { PreferencesCard } from "@/components/preferences-card";
import { BookingProtectionCard } from "@/components/booking-protection-card";
import { BusinessProfileCard } from "@/components/business-profile-card";
import { AccountSettingsCard } from "@/components/account-settings-card";
import { AppearanceCard } from "@/components/appearance-card";
import { BranchColorsCard } from "@/components/branch-colors-card";
import { LifeFeaturesCard } from "@/components/life/life-features-card";
import { LIFE_FEATURES, parseLifeFeatures, sectorFeature, visibleLifeFeatures } from "@/lib/life/features";
import { CareEmailsCard } from "@/components/care-emails-card";
import { readCareSettings, rebookAutoEnabled } from "@/lib/care/kinds";
import { StaffNotificationsCard } from "@/components/staff-notifications-card";
import { SettingsHero, SettingsNav, SettingsSection } from "@/components/settings-shell";
import { siteSerif } from "@/lib/site-fonts";
import { settingsStrings, type SettingsSectionId } from "@/lib/settings-strings";
import { PROFILE_UNLOCK_PCT, profileChecklist } from "@/lib/profile-completeness";

export default async function BusinessSettingsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const owned = await requireOwnerOnly();
  if (!owned) {
    redirect({ href: "/business/dashboard", locale });
    return null;
  }
  const S = settingsStrings(locale);
  const business = await prisma.business.findUniqueOrThrow({ where: { id: owned.businessId } });
  const lifeChosen = parseLifeFeatures(business.lifeFeatures);
  const lifeSector = sectorFeature(business.vertical);
  // In use = shown for a reason other than the owner's own choice.
  const lifeInUse = [...(await visibleLifeFeatures(business.id))].filter((f) => f !== lifeSector && !lifeChosen.includes(f));

  const session = await auth();
  const allBranches = session?.user ? await listOwnedBusinesses(session.user.id) : [];
  // The shared "all branches" booking page only exists for owners with 2+ branches.
  const ownedBranches = allBranches.filter((b) => b.status === "APPROVED");
  const [allCategories, ownCategoryLinks, currentUser, profile, careServices] = await Promise.all([
    prisma.category.findMany({ select: { id: true, nameVi: true, nameEn: true } }),
    prisma.businessCategory.findMany({
      where: { businessId: business.id },
      select: { categoryId: true },
    }),
    session?.user
      ? prisma.user.findUnique({
          where: { id: session.user.id },
          select: { email: true, pendingEmail: true, password: true },
        })
      : null,
    profileChecklist(business.id),
    prisma.service.findMany({
      where: { businessId: business.id, active: true, bookingMode: "STAFF" },
      select: { id: true, name: true, careKind: true, category: { select: { slug: true } } },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    }),
  ]);

  const sections: SettingsSectionId[] = ["profile", "contact", "booking", "payments", "notifications", "appearance", "website", "branches", ...(currentUser ? (["account"] as const) : [])];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://varaaai.com";

  return (
    <div className={`${siteSerif.variable} space-y-6`}>
      <SettingsHero
        locale={locale}
        salon={{ name: business.name, city: business.city, logoUrl: business.logoUrl, coverUrl: business.coverUrl, status: business.status }}
        publicUrl={`${siteUrl}/b/${business.slug}`}
        checklist={profile.checklist}
        unlockPct={PROFILE_UNLOCK_PCT}
      />

      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_220px]">
        <div className="min-w-0 space-y-10 xl:order-1">
          <SettingsNav locale={locale} sections={sections} variant="bar" />

          <SettingsSection id="profile" locale={locale}>
            <BusinessProfileCard
              name={business.name}
              description={business.description}
              addressLine={business.addressLine}
              city={business.city}
              lat={business.lat}
              lng={business.lng}
              country={business.country}
              categories={allCategories}
              selectedCategoryIds={ownCategoryLinks.map((l) => l.categoryId)}
            />
            <BusinessImagesManager logoUrl={business.logoUrl} coverUrl={business.coverUrl} businessName={business.name} />
          </SettingsSection>

          <SettingsSection id="contact" locale={locale}>
            <ContactLinksCard
              contact={{
                phone: business.phone,
                email: business.email,
                website: business.website,
                facebookUrl: business.facebookUrl,
                instagramUrl: business.instagramUrl,
                tiktokUrl: business.tiktokUrl,
                youtubeUrl: business.youtubeUrl,
                introVideoUrl: business.introVideoUrl,
                googleMapsUrl: business.googleMapsUrl,
                googlePlaceId: business.googlePlaceId,
                whatsapp: business.whatsapp,
              }}
            />
          </SettingsSection>

          <SettingsSection id="booking" locale={locale}>
            <PreferencesCard
              preferences={{
                defaultLocale: business.defaultLocale,
                defaultCurrency: business.defaultCurrency,
                cancellationWindowHours: business.cancellationWindowHours,
                cancellationPolicy: business.cancellationPolicy ?? "",
              }}
            />
            <BookingProtectionCard
              locale={locale}
              initial={{
                noShowApprovalOn: business.noShowApprovalOn,
                noShowApprovalCount: business.noShowApprovalCount,
                autoCancelUnconfirmedHours: business.autoCancelUnconfirmedHours,
                onTimePoints: business.onTimePoints,
              }}
            />
            <LifeFeaturesCard locale={locale} all={LIFE_FEATURES} chosen={lifeChosen} sector={lifeSector} inUse={lifeInUse} />
          </SettingsSection>

          <SettingsSection id="payments" locale={locale}>
            <BankInfoCard
              bankInfo={{
                bankName: business.bankName,
                bankAccountNumber: business.bankAccountNumber,
                bankAccountName: business.bankAccountName,
                bankBic: business.bankBic,
              }}
            />
            <InvoiceInfoCard
              invoiceInfo={{
                invoiceCompanyName: business.invoiceCompanyName,
                invoiceCompanyAddress: business.invoiceCompanyAddress,
                invoiceTaxId: business.invoiceTaxId,
                invoiceVatPercent: business.invoiceVatPercent,
              }}
            />
          </SettingsSection>

          <SettingsSection id="notifications" locale={locale}>
            {business.vertical === "BEAUTY" ? (
              <CareEmailsCard
                locale={locale}
                initial={{
                  aftercareOn: business.aftercareOn,
                  rebookOn: rebookAutoEnabled(business),
                  askFirst: !rebookAutoEnabled({ rebookAutoOn: null, country: business.country }),
                  settings: readCareSettings(business.careSettings),
                  services: careServices,
                }}
              />
            ) : null}
            <StaffNotificationsCard
              locale={locale}
              initial={{ staffBookingEmails: business.staffBookingEmails, staffAlarmOn: business.staffAlarmOn }}
            />
          </SettingsSection>

          <SettingsSection id="appearance" locale={locale}>
            <AppearanceCard
              locale={locale}
              timeZone={business.timezone}
              initial={{
                calendarBookingBg: business.calendarBookingBg,
                calendarBookingText: business.calendarBookingText,
                calendarOnlineBg: business.calendarOnlineBg,
                calendarOnlineText: business.calendarOnlineText,
                seasonalTheme: business.seasonalTheme,
                themeOnBookingPage: business.themeOnBookingPage,
                themeOnCalendar: business.themeOnCalendar,
              }}
            />
          </SettingsSection>

          <SettingsSection id="website" locale={locale}>
            <BookingEmbedCard slug={business.slug} defaultLocale={business.defaultLocale} />
            {ownedBranches.length >= 2 && (
              <BookingEmbedCard variant="chain" slug={ownedBranches[0].slug} defaultLocale={business.defaultLocale} />
            )}
          </SettingsSection>

          <SettingsSection id="branches" locale={locale}>
            <div className="card">
              <p className="text-sm text-ink-400">{S.branchesHint}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {allBranches.map((b) => (
                  <li
                    key={b.id}
                    className={`flex items-center gap-3 rounded-2xl p-3 ring-1 ${b.id === business.id ? "bg-primary-100/40 ring-primary-200" : "bg-mist-50/50 ring-ink-100"}`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white font-bold text-primary-600 shadow-sm">
                      {b.name.trim()[0]?.toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-ink-900">{b.name}</span>
                      <span className="flex items-center gap-1 truncate text-xs text-ink-400">
                        {b.city && <MapPin className="h-3 w-3" />}
                        {[b.city, S.status[b.status] ?? b.status].filter(Boolean).join(" · ")}
                      </span>
                    </span>
                    {b.id === business.id && (
                      <span className="shrink-0 rounded-full bg-[#1f182d] px-2.5 py-0.5 text-[10px] font-bold text-white">{S.thisBranch}</span>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <AddBranchButton locale={locale} />
              </div>
            </div>
            {allBranches.length >= 2 && (
              <div className="mt-4">
                <BranchColorsCard
                  branches={allBranches.map((b) => ({ id: b.id, name: b.name, stored: b.branchColor }))}
                  activeId={business.id}
                  locale={locale}
                />
              </div>
            )}
          </SettingsSection>

          {currentUser && (
            <SettingsSection id="account" locale={locale}>
              <AccountSettingsCard currentEmail={currentUser.email} pendingEmail={currentUser.pendingEmail} hasPassword={!!currentUser.password} />
            </SettingsSection>
          )}
        </div>

        <div className="hidden xl:order-2 xl:block">
          <SettingsNav locale={locale} sections={sections} variant="side" />
        </div>
      </div>
    </div>
  );
}

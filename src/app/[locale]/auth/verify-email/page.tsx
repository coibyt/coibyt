import { CheckCircle2, XCircle } from "lucide-react";
import { AuthCard } from "@/components/auth-card";
import { Link } from "@/i18n/navigation";
import { getBusinessAccess } from "@/lib/current-business";
import { prisma } from "@/lib/prisma";
import { START_DAYS } from "@/lib/owner-start/lessons";
import { startStrings } from "@/lib/owner-start/strings";

export default async function VerifyEmailPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ status?: string; reason?: string }>;
}) {
  const { locale } = await params;
  const { status, reason } = await searchParams;
  const isVi = locale === "vi";
  const isFi = locale === "fi";
  const success = status === "success";
  const isEmailChange = reason === "email_change";
  // A salon that signed up by picking a website template (/website: its
  // website plan has started) goes on to that website, to design or see it.
  // A normal business signup keeps the dashboard button.
  const access = success && !isEmailChange ? await getBusinessAccess().catch(() => null) : null;
  const fromTemplate = access?.isOwner
    ? !!(await prisma.landingPage.findUnique({ where: { businessId: access.business.id }, select: { planUntil: true } }))?.planUntil
    : false;
  const siteSlug = fromTemplate ? access!.business.slug : null;

  return (
    <AuthCard
      title={
        success
          ? isVi
            ? "Email đã được xác minh!"
            : isFi ? "Sähköposti vahvistettu!" : "Email verified!"
          : isVi
            ? "Liên kết không hợp lệ"
            : isFi ? "Virheellinen linkki" : "Invalid link"
      }
    >
      <div className="flex flex-col items-center gap-4 text-center">
        {success ? (
          <CheckCircle2 className="h-12 w-12 text-sage-500" />
        ) : (
          <XCircle className="h-12 w-12 text-berry-500" />
        )}
        <p className="text-sm text-ink-700">
          {success
            ? isEmailChange
              ? isVi
                ? "Email đăng nhập của bạn đã được cập nhật."
                : isFi ? "Kirjautumissähköpostisi on päivitetty." : "Your login email has been updated."
              : isVi
                ? siteSlug ? "Salon của bạn đã được kích hoạt. Website của bạn đã sẵn sàng để thiết kế." : "Salon của bạn đã được kích hoạt. Bạn có thể bắt đầu đăng dịch vụ ngay bây giờ."
                : isFi ? siteSlug ? "Salonkisi on nyt aktivoitu. Verkkosivusi on valmis muokattavaksi." : "Salonkisi on nyt aktivoitu. Voit aloittaa palveluiden lisäämisen heti." : siteSlug ? "Your salon is now activated. Your website is ready to design." : "Your salon is now activated. You can start adding services right away."
            : isVi
              ? "Liên kết xác minh này đã hết hạn hoặc không còn hợp lệ. Vui lòng yêu cầu gửi lại email xác minh từ trang quản trị."
              : isFi ? "Tämä vahvistuslinkki on vanhentunut tai ei ole enää voimassa. Pyydä uusi linkki hallintapaneelista." : "This verification link has expired or is no longer valid. Please request a new one from your dashboard."}
        </p>
        {siteSlug ? (
          <div className="flex w-full flex-col items-center gap-3">
            <Link href="/business/dashboard/website" className="btn-primary">
              {isVi ? "Thiết kế website" : isFi ? "Suunnittele verkkosivu" : "Design your website"}
            </Link>
            <a href={`/site/${siteSlug}`} target="_blank" rel="noopener" className="text-sm font-semibold text-primary-700 hover:underline">
              {isVi ? "Xem website của bạn" : isFi ? "Katso verkkosivusi" : "View your website"}
            </a>
            <Link href="/business/dashboard" className="text-xs text-ink-400 hover:underline">
              {isVi ? "Vào trang quản trị" : isFi ? "Siirry hallintapaneeliin" : "Go to dashboard"}
            </Link>
          </div>
        ) : (
        <Link href="/business/dashboard" className="btn-primary">
            {isVi ? "Vào trang quản trị" : isFi ? "Siirry hallintapaneeliin" : "Go to dashboard"}
          </Link>
        )}
        {success && !isEmailChange && (
          <div className="mt-2 w-full rounded-2xl border border-[#e8d3a6] bg-[#fdfaf3] p-4 text-sm leading-relaxed text-ink-700">
            <Link href="/business/start" className="font-bold text-primary-700 underline-offset-2 hover:underline">
              {startStrings(locale).all(START_DAYS)}
            </Link>
          </div>
        )}
      </div>
    </AuthCard>
  );
}

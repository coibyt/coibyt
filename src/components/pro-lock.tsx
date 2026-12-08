import { Crown, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";

type Feature = "email" | "affiliate";

const T = {
  vi: {
    badge: "Gói Pro",
    email: "Email marketing là chức năng của gói Pro",
    affiliate: "Tiếp thị liên kết là chức năng của gói Pro",
    sub: "Website của tiệm đang ở gói Miễn phí. Nâng cấp Pro để mở lại ngay, mọi dữ liệu cũ vẫn còn nguyên.",
    perks: ["Email marketing gửi theo nhóm khách", "Tiếp thị liên kết, tính hoa hồng", "Chat AI trả lời không giới hạn khách", "Tên miền riêng, bỏ dòng VaraaAi"],
    cta: "Xem gói Pro",
    staff: "Chủ tiệm có thể nâng cấp trong trang Sửa website.",
  },
  en: {
    badge: "Pro plan",
    email: "Email marketing is part of the Pro plan",
    affiliate: "Affiliate marketing is part of the Pro plan",
    sub: "Your salon's website is on the Free plan. Upgrade to Pro to switch it back on; all your data is still here.",
    perks: ["Email campaigns to client groups", "Affiliate links with commission", "AI chat for unlimited clients", "Your own domain, no VaraaAi badge"],
    cta: "See the Pro plan",
    staff: "The owner can upgrade from the website editor.",
  },
  fi: {
    badge: "Pro-paketti",
    email: "Sähköpostimarkkinointi kuuluu Pro-pakettiin",
    affiliate: "Kumppanimarkkinointi kuuluu Pro-pakettiin",
    sub: "Salongin sivut ovat ilmaisella paketilla. Päivitä Pro-pakettiin, niin ominaisuus aukeaa heti; kaikki tietosi ovat tallessa.",
    perks: ["Sähköpostikampanjat asiakasryhmille", "Kumppanilinkit ja palkkiot", "AI-chat rajattomalle määrälle asiakkaita", "Oma verkkotunnus, ei VaraaAi-merkkiä"],
    cta: "Katso Pro-paketti",
    staff: "Omistaja voi päivittää sivueditorissa.",
  },
};

/** Stands in for a Pro feature's dashboard page while the salon's website is
 * on the Free plan, pointing the owner to the upgrade in the website editor. */
export function ProLock({ locale, feature, isOwner }: { locale: string; feature: Feature; isOwner: boolean }) {
  const t = T[locale as keyof typeof T] ?? T.en;
  return (
    <section className="mx-auto max-w-xl overflow-hidden rounded-[28px] bg-gradient-to-br from-primary-800 via-primary-900 to-[#1f182d] p-6 text-white shadow-[0_30px_70px_-35px_rgba(31,24,45,0.9)] sm:p-8">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e8d3a6] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#3b2a12]">
        <Crown className="h-3.5 w-3.5" />
        {t.badge}
      </span>
      <h1 className="mt-4 text-2xl font-extrabold leading-tight tracking-tight">{t[feature]}</h1>
      <p className="mt-2 text-sm leading-relaxed text-white/75">{t.sub}</p>
      <ul className="mt-5 space-y-2.5">
        {t.perks.map((p) => (
          <li key={p} className="flex items-start gap-2.5 text-sm text-white/90">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e8d3a6]" />
            {p}
          </li>
        ))}
      </ul>
      {isOwner ? (
        <Link
          href="/business/dashboard/landing"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d9b25c] via-[#c99a3f] to-[#b9852d] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(185,133,45,0.95)]"
        >
          <Crown className="h-4 w-4" />
          {t.cta}
        </Link>
      ) : (
        <p className="mt-6 text-sm text-white/70">{t.staff}</p>
      )}
    </section>
  );
}

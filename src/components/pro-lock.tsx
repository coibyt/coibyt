import { Crown, Check } from "lucide-react";
import { Link } from "@/i18n/navigation";

type Feature = "email" | "affiliate" | "game" | "branch" | "share";

const T = {
  vi: {
    badge: "Gói Pro",
    email: "Email marketing là chức năng của gói Pro",
    affiliate: "Tiếp thị liên kết là chức năng của gói Pro",
    game: "Mini game quay thưởng là chức năng của gói Pro",
    branch: "Thêm chi nhánh là chức năng của gói Pro",
    share: "Giới thiệu bạn bè, tích điểm là chức năng của gói Pro",
    sub: "Tiệm đang ở gói Cơ bản. Nâng cấp Pro để mở ngay, mọi dữ liệu cũ vẫn còn nguyên.",
    perks: ["Không giới hạn chi nhánh, một gói dùng cho tất cả", "Chat AI trả lời khách 24/7", "Mini game quay thưởng trên website", "Email marketing và tiếp thị liên kết", "Tên miền riêng, bỏ dòng VaraaAi"],
    cta: "Xem gói Pro",
    staff: "Chủ tiệm có thể nâng cấp trong trang Website.",
  },
  en: {
    badge: "Pro plan",
    email: "Email marketing is part of the Pro plan",
    affiliate: "Affiliate marketing is part of the Pro plan",
    game: "The prize wheel is part of the Pro plan",
    branch: "Adding branches is part of the Pro plan",
    share: "Share with friends and points are part of the Pro plan",
    sub: "Your salon is on the Basic plan. Upgrade to Pro to open this right away; all your data is still here.",
    perks: ["Unlimited branches, one plan covers them all", "AI chat answering clients 24/7", "A prize wheel on your website", "Email marketing and affiliate links", "Your own domain, no VaraaAi badge"],
    cta: "See the Pro plan",
    staff: "The owner can upgrade from the website editor.",
  },
  fi: {
    badge: "Pro-paketti",
    email: "Sähköpostimarkkinointi kuuluu Pro-pakettiin",
    affiliate: "Kumppanimarkkinointi kuuluu Pro-pakettiin",
    game: "Onnenpyörä kuuluu Pro-pakettiin",
    branch: "Toimipisteiden lisääminen kuuluu Pro-pakettiin",
    share: "Suosittelu ja pisteet kuuluvat Pro-pakettiin",
    sub: "Salonkisi käyttää Perus-pakettia. Päivitä Pro-pakettiin, niin ominaisuus aukeaa heti; kaikki tietosi ovat tallessa.",
    perks: ["Rajattomasti toimipisteitä yhdellä paketilla", "AI-chat vastaa asiakkaille ympäri vuorokauden", "Onnenpyörä verkkosivuillasi", "Sähköpostimarkkinointi ja kumppanilinkit", "Oma verkkotunnus, ei VaraaAi-merkkiä"],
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

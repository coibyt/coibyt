import { ArrowRight, Gift, Sparkles } from "lucide-react";
import { Link } from "@/i18n/navigation";

const T = {
  vi: {
    tag: "Dành cho bạn", title: "Mời bạn bè, cả hai cùng có quà", titleOne: "Tặng bạn bè một ưu đãi", friend: "Bạn bè được giảm", friendNote: "cho lần đầu đến tiệm", you: "Bạn được nhận", youNote: "số tiền họ trả, thành điểm",
    use: "Điểm trừ thẳng vào giá lần sau.", more: (p: string, m: number) => `Thêm ${p} mỗi lần bạn bè quay lại trong ${m} tháng.`, places: (n: number) => `Dùng được ở cả ${n} tiệm.`, cta: "Tham gia ngay", free: "Miễn phí. Có sẵn link và bài viết để gửi.",
  },
  en: {
    tag: "For you", title: "Invite friends, you both get a treat", titleOne: "Give your friends a treat", friend: "Your friend gets", friendNote: "off their first visit", you: "You get", youNote: "of what they pay, in points",
    use: "Points come straight off your next visit.", more: (p: string, m: number) => `Plus ${p} each time they come back within ${m} months.`, places: (n: number) => `Good at all ${n} salons.`, cta: "Join now", free: "Free. Your link and ready-made posts are waiting.",
  },
  fi: {
    tag: "Sinulle", title: "Kutsu ystävä, niin hyödytte molemmat", titleOne: "Anna ystävällesi etu", friend: "Ystäväsi saa", friendNote: "alennusta ensikäynnistä", you: "Sinä saat", youNote: "hänen maksustaan pisteinä",
    use: "Pisteet vähennetään suoraan seuraavasta käynnistäsi.", more: (p: string, m: number) => `Lisäksi ${p} aina, kun ystäväsi palaa ${m} kuukauden aikana.`, places: (n: number) => `Käy kaikissa ${n} salongissa.`, cta: "Liity mukaan", free: "Maksuton. Linkki ja valmiit viestit odottavat.",
  },
};

/** After a booking: what the customer and their friend each get, and one button to join
 * "Share with friends". The picture is a drawn-up scene (two friends, a gift), not a photo of the salon or its clients. */
export function ShareJoinCard(p: { locale: string; salon: string; friend: number; sharer: number; repeatPercent: number; repeatMonths: number; salons: number; href: string }) {
  const t = T[p.locale as keyof typeof T] ?? T.en;
  const pct = (n: number) => `${p.locale === "en" ? n : String(n).replace(".", ",")}${p.locale === "fi" ? " " : ""}%`;
  const tile = (label: string, value: number, note: string, gold: boolean) => (
    <div className={`flex-1 rounded-2xl px-3 py-4 text-center ${gold ? "bg-[#f3d9a4] text-[#3b1d2e]" : "bg-white text-[#3b1d2e]"}`}>
      <p className="text-sm font-semibold">{label}</p>
      <p className="mt-1 text-5xl font-extrabold leading-none tracking-tight">{pct(value)}</p>
      <p className="mt-2 text-[13px] font-medium leading-snug">{note}</p>
    </div>
  );
  const earns = p.sharer > 0;
  const more = [earns ? t.use : "", p.repeatPercent > 0 ? t.more(pct(p.repeatPercent), p.repeatMonths) : "", p.salons > 1 ? t.places(p.salons) : ""].filter(Boolean).join(" ");
  return (
    <section aria-labelledby="share-join" className="w-full overflow-hidden rounded-[2rem] bg-[#3b1d2e] text-left text-white shadow-[0_24px_60px_-24px_rgba(59,29,46,0.7)]">
      <div className="relative aspect-[16/9] bg-gradient-to-br from-[#7a3654] to-[#c0877a]">
        {/* eslint-disable-next-line @next/next/no-img-element -- already small and in the right size */}
        <img src="/share/invite-gift.webp" alt="" width={1080} height={720} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#3b1d2e] via-[#3b1d2e]/10 to-transparent" />
        <p className="absolute left-4 top-4 flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-[#7a3654]">
          <Sparkles className="h-3.5 w-3.5" aria-hidden /> {t.tag}
        </p>
      </div>
      <div className="relative -mt-8 px-5 pb-6">
        <p className="text-sm font-semibold text-[#f3d9a4]">{p.salon}</p>
        <h2 id="share-join" className="mt-1 text-[26px] font-extrabold leading-tight">
          {earns ? t.title : t.titleOne}
        </h2>
        <div className="mt-4 flex gap-3">
          {tile(t.friend, p.friend, t.friendNote, false)}
          {earns && tile(t.you, p.sharer, t.youNote, true)}
        </div>
        {more && (
          <p className="mt-4 flex gap-2.5 text-[15px] leading-relaxed text-white/90">
            <Gift className="mt-1 h-4 w-4 shrink-0 text-[#f3d9a4]" aria-hidden />
            <span>{more}</span>
          </p>
        )}
        <Link href={p.href} className="mt-5 flex min-h-[56px] items-center justify-center gap-2 rounded-full bg-[#f3d9a4] px-6 text-lg font-extrabold text-[#3b1d2e] transition hover:bg-[#f9e6bf]">
          {t.cta} <ArrowRight className="h-5 w-5" aria-hidden />
        </Link>
        <p className="mt-3 text-center text-[13px] text-white/80">{t.free}</p>
      </div>
    </section>
  );
}

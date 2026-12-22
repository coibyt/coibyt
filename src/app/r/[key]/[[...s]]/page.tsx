import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ChevronRight, Clock, Gift, MapPin, Play } from "lucide-react";
import { formatMoney } from "@/lib/money";
import { resolveSiteLocale } from "@/lib/site-page";
import { youTubeId } from "@/lib/share/media";
import { SITE_URL } from "@/lib/email/ui";
import { loadInvite } from "@/lib/share/invite";
import { ShareLinkCatcher } from "@/components/share/share-link-catcher";
import { SalonAds } from "@/components/salon-ads";
import { salonAdsFor } from "@/lib/salon-ads";
import { isMojaTheme } from "@/lib/moja-brand";
import { MojaInvite } from "@/components/moja/moja-invite";

/** The page a client's short link opens (varaaai.com/r/<key>[/<service>]): a friend's invite
 * with the salon's photo, the discount and one button on to booking. Its preview card (title,
 * picture) is what chat apps show under the message. */

type Props = { params: Promise<{ key: string; s?: string[] }>; searchParams: Promise<{ locale?: string }> };

const WORDS = {
  fi: {
    invite: "Ystäväsi kutsu",
    off: (p: number) => `-${p} %`,
    offLine: "ensikäynnistäsi",
    lead: (p: number, salon: string) => `Ystäväsi suosittelee salonkia ${salon}. Varaa ensikäyntisi tämän kutsun kautta, niin saat ${p} % alennuksen.`,
    leadNoOffer: (salon: string) => `Ystäväsi suosittelee salonkia ${salon}.`,
    code: "Koodisi",
    codeNote: "Koodi on jo mukana, kun varaat tästä.",
    book: "Varaa aika",
    all: "Katso kaikki palvelut",
    min: "min",
    film: "Katso video",
    title: (p: number, salon: string) => `${salon}: -${p} % ensikäynnistä`,
    desc: (code: string) => `Ystäväsi kutsu. Varaa ensikäynti linkin kautta, koodi ${code}.`,
    newOnly: "Etu koskee uusia asiakkaita.",
    pick: (n: number) => `Etu käy kaikissa ${n} salongissa. Mihin varaat ajan?`,
  },
  en: {
    invite: "A friend's invite",
    off: (p: number) => `${p}% off`,
    offLine: "your first visit",
    lead: (p: number, salon: string) => `Your friend recommends ${salon}. Book your first visit through this invite and get ${p}% off.`,
    leadNoOffer: (salon: string) => `Your friend recommends ${salon}.`,
    code: "Your code",
    codeNote: "The code is already in when you book from here.",
    book: "Book now",
    all: "See all services",
    min: "min",
    film: "Watch the video",
    title: (p: number, salon: string) => `${salon}: ${p}% off your first visit`,
    desc: (code: string) => `A friend's invite. Book your first visit through the link, code ${code}.`,
    newOnly: "For first-time clients.",
    pick: (n: number) => `The offer works at all ${n} salons. Where would you like to book?`,
  },
  vi: {
    invite: "Lời mời từ bạn bè",
    off: (p: number) => `Giảm ${p}%`,
    offLine: "cho lần đầu đến tiệm",
    lead: (p: number, salon: string) => `Bạn của bạn giới thiệu ${salon}. Đặt lịch lần đầu qua lời mời này để được giảm ${p}%.`,
    leadNoOffer: (salon: string) => `Bạn của bạn giới thiệu ${salon}.`,
    code: "Mã của bạn",
    codeNote: "Mã đã được điền sẵn khi bạn đặt lịch từ đây.",
    book: "Đặt lịch",
    all: "Xem tất cả dịch vụ",
    min: "phút",
    film: "Xem video",
    title: (p: number, salon: string) => `${salon}: giảm ${p}% lần đầu`,
    desc: (code: string) => `Lời mời từ bạn bè. Đặt lịch lần đầu qua link, mã ${code}.`,
    newOnly: "Ưu đãi cho khách lần đầu.",
    pick: (n: number) => `Ưu đãi dùng được ở cả ${n} tiệm. Bạn muốn đặt ở đâu?`,
  },
};
const wordsFor = (locale: string) => WORDS[locale as keyof typeof WORDS] ?? WORDS.en;

async function load(props: Props) {
  const [{ key, s }, { locale: rawLocale }] = await Promise.all([props.params, props.searchParams]);
  const invite = await loadInvite(key, s?.[0]);
  if (!invite) return null;
  const locale = resolveSiteLocale(rawLocale, invite.business.defaultLocale);
  return { ...invite, locale, rawLocale: rawLocale && rawLocale !== invite.business.defaultLocale ? locale : "" };
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const v = await load(props);
  if (!v) return { robots: { index: false } };
  const w = wordsFor(v.locale);
  const title = v.friend > 0 ? w.title(v.friend, v.business.name) : v.service ? `${v.service.name} | ${v.business.name}` : v.business.name;
  const where = [v.service?.name, v.business.city].filter(Boolean).join(" · ");
  const description = [v.code ? w.desc(v.code) : "", where].filter(Boolean).join(" ");
  const image = `${SITE_URL}/api/share/image?k=${v.key}${v.service ? `&s=${v.service.id}` : ""}&l=${v.locale}`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { type: "website", title, description, siteName: v.business.name, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(v.business.logoUrl ? { icons: { icon: v.business.logoUrl } } : {}),
  };
}

export default async function InvitePage(props: Props) {
  const v = await load(props);
  if (!v) notFound();
  const w = wordsFor(v.locale);
  const { business, service } = v;
  const ads = await salonAdsFor(business.id);
  const lang = v.rawLocale ? `&locale=${v.rawLocale}` : "";
  const bookAt = (slug: string, serviceId?: string) => (serviceId ? `/site/${slug}/book/${serviceId}?r=${v.key}${lang}` : `/site/${slug}/booking?r=${v.key}${lang}`);
  const several = v.branches.length > 1;
  const photo = v.image ?? business.coverUrl;
  // A short clip plays silently in the picture; a YouTube film gets its own button.
  const clip = v.video && !youTubeId(v.video) ? v.video : null;
  const film = v.video && youTubeId(v.video) ? `https://www.youtube.com/watch?v=${youTubeId(v.video)}` : null;
  const address = [business.addressLine, business.city].filter(Boolean).join(", ");

  if (isMojaTheme(business.landingPage?.theme)) {
    const own = v.branches.length > 0 ? v.branches : [{ ...business, service }];
    return (
      <>
        {v.code ? <ShareLinkCatcher businessIds={[...new Set([business.id, ...v.branches.map((b) => b.id)])]} linkKey={v.key} /> : null}
        <MojaInvite
          w={w}
          locale={v.locale}
          lead={v.friend > 0 ? w.lead(v.friend, business.name) : w.leadNoOffer(business.name)}
          friend={v.friend}
          code={v.code}
          service={service && { ...service, photo: service.images[0] ? `/api/service-image/${service.images[0].id}` : null }}
          clip={clip && !clip.includes("mojabeauty.fi/") ? clip : null}
          film={film}
          branches={own.map((b) => ({ id: b.id, name: b.name, address: [b.addressLine, b.city].filter(Boolean).join(", "), href: bookAt(b.slug, b.service?.id), price: b.service }))}
          allHref={bookAt(business.slug)}
        />
        {ads && <SalonAds {...ads} from="friend-invite" locale={v.locale} withBanner={false} />}
      </>
    );
  }

  return (
    <main className="min-h-screen bg-[#f7f1ee] px-4 py-6 sm:py-12">
      {v.code ? <ShareLinkCatcher businessIds={[...new Set([business.id, ...v.branches.map((b) => b.id)])]} linkKey={v.key} /> : null}
      <div className="mx-auto max-w-md overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_60px_-20px_rgba(59,29,46,0.35)]">
        <div className={`relative ${clip ? "aspect-[4/5]" : "aspect-[4/3]"} bg-gradient-to-br from-[#3b1d2e] via-[#7a3654] to-[#c0877a]`}>
          {photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- the salon's own upload, served by our API
            <img src={photo} alt={service?.name ?? business.name} className="absolute inset-0 h-full w-full object-cover" />
          ) : null}
          {clip ? <video src={clip} poster={photo ?? undefined} autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" aria-hidden /> : null}
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/10" />
          <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#7a3654] backdrop-blur">
            <Gift className="h-3.5 w-3.5" aria-hidden /> {w.invite}
          </div>
          {v.friend > 0 ? (
            <div className="absolute bottom-0 right-4 translate-y-1/2 rounded-full bg-[#f3d9a4] px-5 py-3 text-center text-[#3b1d2e] shadow-lg">
              <div className="text-2xl font-bold leading-none">{w.off(v.friend)}</div>
              <div className="mt-1 text-[11px] font-medium">{w.offLine}</div>
            </div>
          ) : null}
          <div className="absolute bottom-4 left-4 right-36 flex items-center gap-3 text-white">
            {business.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element -- the salon's own logo
              <img src={business.logoUrl} alt="" className="h-11 w-11 shrink-0 rounded-full border-2 border-white/80 bg-white object-contain" />
            ) : null}
            <div className="min-w-0">
              <div className="line-clamp-2 font-serif text-xl font-semibold leading-tight">{business.name}</div>
              {business.city ? <div className="truncate text-sm text-white/85">{business.city}</div> : null}
            </div>
          </div>
        </div>

        <div className="space-y-5 px-6 pb-7 pt-9">
          <p className="text-[15px] leading-relaxed text-ink-700">{v.friend > 0 ? w.lead(v.friend, business.name) : w.leadNoOffer(business.name)}</p>

          {service ? (
            <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#faf6f3] px-4 py-3">
              <div className="min-w-0">
                <div className="truncate font-semibold text-ink-900">{service.name}</div>
                {service.durationMin > 0 ? (
                  <div className="mt-0.5 flex items-center gap-1 text-sm text-ink-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden /> {service.durationMin} {w.min}
                  </div>
                ) : null}
              </div>
              {service.priceCents > 0 && !several ? <div className="shrink-0 font-semibold text-ink-900">{formatMoney(service.priceCents, service.currency, v.locale)}</div> : null}
            </div>
          ) : null}

          {film ? (
            <a href={film} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-full border border-[#c0877a] py-3 text-sm font-semibold text-[#7a3654]">
              <Play className="h-4 w-4" aria-hidden /> {w.film}
            </a>
          ) : null}

          {v.code ? (
            <div className="rounded-2xl border-2 border-dashed border-[#c0877a] px-4 py-3 text-center">
              <div className="text-xs font-medium uppercase tracking-wider text-ink-500">{w.code}</div>
              <div className="mt-1 text-2xl font-bold tracking-[0.2em] text-[#7a3654]">{v.code}</div>
              <div className="mt-1 text-xs text-ink-500">{w.codeNote}</div>
            </div>
          ) : null}

          {several ? (
            <div>
              <p className="font-semibold text-ink-900">{w.pick(v.branches.length)}</p>
              <div className="mt-3 space-y-2.5">
                {v.branches.map((b) => (
                  <a key={b.id} href={bookAt(b.slug, b.service?.id)} className="flex items-center gap-3 rounded-2xl bg-[#3b1d2e] px-5 py-3.5 text-white shadow-lg transition hover:bg-[#542a42]">
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-semibold leading-snug">{b.name}</span>
                      {b.addressLine || b.city ? <span className="mt-0.5 block text-sm text-white/80">{[b.addressLine, b.city].filter(Boolean).join(", ")}</span> : null}
                    </span>
                    {b.service && b.service.priceCents > 0 ? <span className="shrink-0 font-semibold">{formatMoney(b.service.priceCents, b.service.currency, v.locale)}</span> : null}
                    <ChevronRight className="h-5 w-5 shrink-0 text-white/70" aria-hidden />
                  </a>
                ))}
              </div>
            </div>
          ) : (
            <a href={bookAt(business.slug, service?.id)} className="block rounded-full bg-[#3b1d2e] py-4 text-center text-lg font-semibold text-white shadow-lg transition hover:bg-[#542a42]">
              {w.book}
            </a>
          )}
          {service ? (
            <a href={bookAt(business.slug)} className="block text-center text-sm font-medium text-[#7a3654] underline-offset-4 hover:underline">
              {w.all}
            </a>
          ) : null}

          {address && !several ? (
            <div className="flex items-start gap-2 border-t border-ink-100 pt-4 text-sm text-ink-600">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {address}
            </div>
          ) : null}
          {v.friend > 0 ? <p className="text-center text-xs text-ink-400">{w.newOnly}</p> : null}
        </div>
      </div>
      <p className="mt-5 text-center text-xs text-ink-400">VaraaAi</p>
      {ads && <SalonAds {...ads} from="friend-invite" locale={v.locale} withBanner={false} />}
    </main>
  );
}

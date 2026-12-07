import type { Metadata } from "next";
import { CalendarCheck, Check, Globe, Languages, LineChart, Megaphone, Timer } from "lucide-react";
import { formatMoney } from "@/lib/money";
import { TEMPLATES, TEMPLATE_KEYS } from "@/lib/offers/templates";
import { PACKAGE_PRICES, WEBSITE_PACKAGES, packageCurrency, packageText, type WebsitePackage } from "@/lib/website-service";
import { WebsiteRequestForm } from "@/components/offers/website-request-form";

const T = {
  vi: {
    meta: "Làm website cho tiệm làm đẹp có đặt lịch online | VaraaAi",
    desc: "VaraaAi làm website cho tiệm nail, tóc, mi, spa, massage: đặt lịch online có sẵn, trang ưu đãi chạy quảng cáo, tên miền riêng, nhiều thứ tiếng.",
    eyebrow: "Website cho tiệm làm đẹp",
    title: "Website đẹp, khách vào là đặt lịch được ngay",
    sub: "Chúng tôi làm website cho tiệm của bạn với lịch hẹn VaraaAi nằm sẵn bên trong, trang ưu đãi để chạy quảng cáo và tên miền riêng. Dùng được cho khách Việt và khách châu Âu, bằng nhiều thứ tiếng.",
    ctaPackages: "Xem bảng giá",
    ctaRequest: "Nhờ làm hộ",
    showcase: "Mẫu theo ngành",
    showcaseSub: "Mỗi ngành một mẫu riêng: màu, chữ và ảnh hợp với tiệm.",
    features: [
      ["Đặt lịch ngay trên trang", "Khách chọn dịch vụ, thợ và giờ trống, không phải gọi hay nhắn tin chờ trả lời."],
      ["Trang ưu đãi chạy quảng cáo", "Một ưu đãi, đồng hồ đếm ngược, giá giảm được áp dụng tự động khi khách đặt."],
      ["Đo hiệu quả quảng cáo", "Gắn Facebook Pixel, TikTok, Google Ads. Xem bao nhiêu người xem, bao nhiêu người đặt, tốn bao nhiêu cho mỗi khách."],
      ["Tên miền riêng", "Website chạy trên tên miền của tiệm, có https."],
      ["Nhiều thứ tiếng", "Tiếng Việt, Anh, Phần Lan, Đức, Thụy Điển… AI dịch, bạn duyệt lại."],
    ],
    packages: "Bảng giá",
    oneTime: "làm một lần",
    monthly: "/ tháng",
    choose: "Chọn gói này",
    how: "Cách làm",
    steps: [
      ["Gửi yêu cầu", "Điền mẫu bên dưới. Chúng tôi gọi lại trong 1 ngày làm việc."],
      ["Chúng tôi dựng trang", "Chọn mẫu, viết nội dung, chọn ảnh, gắn lịch hẹn và tên miền. Khoảng 3–5 ngày."],
      ["Bạn duyệt và chạy", "Bạn xem, góp ý, rồi xuất bản. Link trang ưu đãi dùng ngay cho quảng cáo."],
    ],
    request: "Nhờ VaraaAi làm website",
    requestSub: "Không cần biết kỹ thuật. Gửi thông tin, chúng tôi lo phần còn lại.",
    note: "Giá chưa gồm tiền quảng cáo trả cho Facebook/TikTok/Google và phí tên miền (nếu chưa có).",
  },
  en: {
    meta: "Websites for beauty salons with online booking | VaraaAi",
    desc: "VaraaAi builds websites for nail, hair, lash, spa and massage salons: online booking built in, ad landing pages, your own domain, many languages.",
    eyebrow: "Websites for beauty salons",
    title: "A beautiful website where clients book right away",
    sub: "We build your salon's website with VaraaAi booking built in, offer pages for your ads and your own domain. Works for clients in Europe and Asia, in many languages.",
    ctaPackages: "See prices",
    ctaRequest: "Have it built",
    showcase: "Industry templates",
    showcaseSub: "One template per industry: colours, text and photos that fit your salon.",
    features: [
      ["Booking right on the page", "Clients pick a service, stylist and free time, no calls or waiting for a reply."],
      ["Ad landing pages", "One offer, a countdown, and the discount applied automatically when they book."],
      ["Measure your ads", "Facebook Pixel, TikTok and Google Ads connected. See views, bookings and cost per client."],
      ["Your own domain", "The website runs on your salon's domain, with https."],
      ["Many languages", "English, Finnish, German, Swedish, Vietnamese… AI translates, you check."],
    ],
    packages: "Prices",
    oneTime: "one-time",
    monthly: "/ month",
    choose: "Choose this",
    how: "How it works",
    steps: [
      ["Send a request", "Fill in the form below. We call you back within one working day."],
      ["We build it", "Template, text, photos, booking and domain. About 3–5 days."],
      ["You approve and go", "You check it, ask for changes, then publish. Use the offer link in your ads right away."],
    ],
    request: "Let VaraaAi build your website",
    requestSub: "No technical skills needed. Send your details and we take care of the rest.",
    note: "Prices exclude ad budget paid to Facebook/TikTok/Google and the domain fee (if you don't have one yet). VAT added where it applies.",
  },
  fi: {
    meta: "Verkkosivut kauneusalan yrityksille ajanvarauksella | VaraaAi",
    desc: "VaraaAi tekee verkkosivut kynsi-, hius-, ripsi-, spa- ja hierontayrityksille: ajanvaraus valmiina, mainosten tarjoussivut, oma verkkotunnus, useita kieliä.",
    eyebrow: "Verkkosivut kauneusalalle",
    title: "Kaunis verkkosivu, jolta asiakas varaa heti",
    sub: "Teemme liikkeellesi verkkosivut, joissa VaraaAi-ajanvaraus on valmiina, tarjoussivut mainoksille ja oma verkkotunnus. Toimii usealla kielellä.",
    ctaPackages: "Katso hinnat",
    ctaRequest: "Tilaa valmiina",
    showcase: "Alan pohjat",
    showcaseSub: "Jokaiselle alalle oma pohja: värit, tekstit ja kuvat liikkeeseesi sopiviksi.",
    features: [
      ["Ajanvaraus suoraan sivulla", "Asiakas valitsee palvelun, tekijän ja vapaan ajan ilman soittoa."],
      ["Tarjoussivut mainoksille", "Yksi tarjous, laskuri, ja alennus tulee automaattisesti varatessa."],
      ["Mittaa mainoksesi", "Facebook Pixel, TikTok ja Google Ads. Näet katselut, varaukset ja hinnan per asiakas."],
      ["Oma verkkotunnus", "Sivusto toimii liikkeesi omalla verkkotunnuksella, https mukana."],
      ["Useita kieliä", "Suomi, englanti, ruotsi, saksa, vietnam… tekoäly kääntää, sinä tarkistat."],
    ],
    packages: "Hinnat",
    oneTime: "kertamaksu",
    monthly: "/ kk",
    choose: "Valitse",
    how: "Näin se toimii",
    steps: [
      ["Lähetä pyyntö", "Täytä lomake alla. Soitamme yhden arkipäivän sisällä."],
      ["Me rakennamme", "Pohja, tekstit, kuvat, ajanvaraus ja verkkotunnus. Noin 3–5 päivää."],
      ["Hyväksyt ja julkaiset", "Tarkistat, pyydät muutokset ja julkaiset. Tarjouslinkki käyttöön mainoksissa heti."],
    ],
    request: "Anna VaraaAi:n tehdä sivustosi",
    requestSub: "Teknistä osaamista ei tarvita. Lähetä tiedot, me hoidamme loput.",
    note: "Hinnat eivät sisällä mainosbudjettia (Facebook/TikTok/Google) eikä verkkotunnuksen hintaa. Hintoihin lisätään ALV.",
  },
};

function strings(locale: string) {
  return T[locale as keyof typeof T] ?? T.en;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = strings(locale);
  return { title: t.meta, description: t.desc };
}

const ICONS = [CalendarCheck, Timer, LineChart, Globe, Languages];

export default async function WebsiteServicePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ package?: string }>;
}) {
  const [{ locale }, { package: pkgParam }] = await Promise.all([params, searchParams]);
  const t = strings(locale);
  const pt = packageText(locale);
  const currency = packageCurrency(locale);
  const money = (v: number) => formatMoney(v * 100, currency, locale);
  const initialPackage: WebsitePackage = WEBSITE_PACKAGES.includes(pkgParam as WebsitePackage) ? (pkgParam as WebsitePackage) : "PRO";

  return (
    <div className="bg-[#fbf9f7]">
      {/* Hero */}
      <section className="relative overflow-hidden bg-ink-900 text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/templates/nail/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/75 to-ink-900/30 sm:bg-gradient-to-r sm:from-ink-900/95 sm:via-ink-900/70 sm:to-transparent" />
        <div className="container relative max-w-6xl py-20 sm:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#e8d3a6]">{t.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-[1.1] sm:text-6xl">{t.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{t.sub}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#request" className="rounded-full bg-[#e8d3a6] px-7 py-3.5 font-semibold text-ink-900 hover:bg-white">
              {t.ctaRequest}
            </a>
            <a href="#packages" className="rounded-full border border-white/30 px-7 py-3.5 font-semibold text-white hover:bg-white/10">
              {t.ctaPackages}
            </a>
          </div>
        </div>
      </section>

      {/* Templates */}
      <section className="container max-w-6xl py-16 sm:py-20">
        <h2 className="font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">{t.showcase}</h2>
        <p className="mt-2 text-ink-500">{t.showcaseSub}</p>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {TEMPLATE_KEYS.map((k) => (
            <figure key={k} className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-ink-100">
              <div className="flex gap-1.5 border-b border-ink-100 px-4 py-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#f2b8b5]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#f3d99b]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#b9dfc1]" />
              </div>
              <div className="overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={TEMPLATES[k].hero} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <figcaption className="px-4 py-3 font-semibold text-ink-900">{TEMPLATES[k].name[locale] ?? TEMPLATES[k].name.en}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {t.features.map(([title, text], i) => {
            const Icon = ICONS[i] ?? Megaphone;
            return (
              <div key={title} className="rounded-3xl border border-ink-100 p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-700">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-bold text-ink-900">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="container max-w-6xl scroll-mt-20 py-16 sm:py-20">
        <h2 className="text-center font-serif text-3xl font-semibold text-ink-900 sm:text-4xl">{t.packages}</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {WEBSITE_PACKAGES.map((k) => {
            const [once, month] = PACKAGE_PRICES[k][currency];
            const featured = k === "PRO";
            return (
              <div
                key={k}
                className={`flex flex-col rounded-[2rem] p-7 ${featured ? "bg-gradient-to-br from-ink-900 via-primary-900 to-primary-700 text-white shadow-2xl lg:-translate-y-3" : "bg-white text-ink-900 ring-1 ring-ink-100"}`}
              >
                <h3 className="font-serif text-2xl font-semibold">{pt[k].name}</h3>
                <p className={`mt-1 text-sm ${featured ? "text-primary-100" : "text-ink-500"}`}>{pt[k].tagline}</p>
                <p className="mt-6 font-serif text-4xl font-bold">{money(once)}</p>
                <p className={`text-sm ${featured ? "text-primary-100" : "text-ink-500"}`}>{t.oneTime}</p>
                <p className="mt-2 text-lg font-semibold">
                  + {money(month)} <span className={`text-sm font-normal ${featured ? "text-primary-100" : "text-ink-500"}`}>{t.monthly}</span>
                </p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {pt[k].features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${featured ? "text-[#e8d3a6]" : "text-primary-600"}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={`?package=${k}#request`}
                  className={`mt-7 rounded-full py-3 text-center font-semibold ${featured ? "bg-[#e8d3a6] text-ink-900 hover:bg-white" : "bg-ink-900 text-white hover:bg-ink-700"}`}
                >
                  {t.choose}
                </a>
              </div>
            );
          })}
        </div>
        <p className="mt-6 text-center text-xs text-ink-400">{t.note}</p>
      </section>

      {/* How */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container max-w-5xl">
          <h2 className="text-center font-serif text-3xl font-semibold text-ink-900">{t.how}</h2>
          <ol className="mt-10 grid gap-6 sm:grid-cols-3">
            {t.steps.map(([title, text], i) => (
              <li key={title} className="text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#e8d3a6] font-serif text-xl font-bold text-ink-900">{i + 1}</span>
                <h3 className="mt-4 font-bold text-ink-900">{title}</h3>
                <p className="mt-1.5 text-sm text-ink-500">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Request */}
      <section id="request" className="container max-w-3xl scroll-mt-20 py-16 sm:py-20">
        <div className="rounded-[2rem] bg-white p-6 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] ring-1 ring-ink-100 sm:p-10">
          <h2 className="font-serif text-3xl font-semibold text-ink-900">{t.request}</h2>
          <p className="mt-2 mb-6 text-ink-500">{t.requestSub}</p>
          <WebsiteRequestForm key={initialPackage} locale={locale} initialPackage={initialPackage} packages={WEBSITE_PACKAGES.map((k) => ({ key: k, name: pt[k].name }))} />
        </div>
      </section>
    </div>
  );
}

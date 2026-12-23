import { cache } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronLeft, MapPin } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { ogImage } from "@/lib/og-image";
import { SITE, alternatesFor, jsonLd, localizedUrl, metaDescription } from "@/lib/seo";
import { ReportAd, ShowContact } from "@/components/market/ad-actions";
import { SERIF } from "@/components/wiki/parts";
import { toolkitLang } from "@/lib/toolkit/paths";
import { countryName, isKind, isTrade } from "@/lib/market/shared";
import { liveWhere } from "@/lib/market/server";
import { marketStrings } from "@/lib/market/strings";

type Props = { params: Promise<{ locale: string; id: string }> };

export const dynamic = "force-dynamic";

const getAd = cache((id: string) =>
  prisma.marketAd.findFirst({
    where: { id, ...liveWhere() },
    select: { id: true, kind: true, intent: true, trade: true, country: true, city: true, title: true, body: true, price: true, salonName: true, lang: true, publishedAt: true, expiresAt: true, photos: { select: { id: true }, orderBy: { sort: "asc" } } },
  })
);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const ad = await getAd(id);
  if (!ad) return { robots: { index: false } };
  const lang = toolkitLang(locale);
  const title = `${ad.title}, ${ad.city} | Salon Market`;
  const description = metaDescription(ad.body);
  // The ad exists in one language only, so every version points at that one.
  const own = toolkitLang(ad.lang);
  return {
    title,
    description,
    alternates: { canonical: alternatesFor(`/market/${ad.id}`, own)?.canonical },
    openGraph: { title, description, url: localizedUrl(lang, `/market/${ad.id}`), siteName: "VaraaAi", images: ad.photos[0] ? [`${SITE}/api/market/photo/${ad.photos[0].id}`] : [ogImage(locale)] },
  };
}

export default async function AdPage({ params }: Props) {
  const { locale, id } = await params;
  const ad = await getAd(id);
  if (!ad || !isKind(ad.kind)) notFound();
  const lang = toolkitLang(locale);
  const s = marketStrings(lang);
  const date = new Intl.DateTimeFormat(lang === "vi" ? "vi-VN" : lang === "fi" ? "fi-FI" : "en-GB", { day: "numeric", month: "numeric", year: "numeric", timeZone: "Europe/Helsinki" });
  // Google wants a real employer, so only hiring ads that name the salon are marked up.
  const job = ad.kind === "JOB" && ad.intent === "HIRING" && ad.salonName && {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: ad.title,
    description: ad.body.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>"),
    datePosted: ad.publishedAt?.toISOString(),
    validThrough: ad.expiresAt?.toISOString(),
    hiringOrganization: { "@type": "Organization", name: ad.salonName },
    jobLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: ad.city, addressCountry: ad.country } },
    directApply: false,
  };
  return (
    <div lang={lang} className="bg-mist-50 pb-20">
      {job && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(job) }} />}
      <div className="container max-w-5xl pt-6 sm:pt-10">
        <Link href={`/market?kind=${ad.kind}`} className="inline-flex min-h-11 items-center gap-1 text-[15px] font-bold text-primary-600"><ChevronLeft className="h-4 w-4" aria-hidden /> {s.kinds[ad.kind]}</Link>
        <div className="mt-3 grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <article className="rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-8">
            <p className="font-bold text-[#8a6a2a]">{s.intents[`${ad.kind}.${ad.intent}`]} · {isTrade(ad.trade) ? s.trades[ad.trade] : ad.trade}</p>
            <h1 lang={ad.lang} className={`${SERIF} mt-2 break-words text-3xl font-bold leading-tight text-ink-900 sm:text-4xl`}>{ad.title}</h1>
            {ad.price && <p lang={ad.lang} className="mt-3 break-words text-xl font-extrabold text-ink-900">{ad.price}</p>}
            <p className="mt-3 flex items-center gap-1.5 text-base text-ink-700"><MapPin className="h-4 w-4 shrink-0" aria-hidden /> {ad.city}, {countryName(ad.country, lang)}</p>
            {ad.salonName && <p className="mt-1 text-base text-ink-700">{s.salon}: <strong className="text-ink-900">{ad.salonName}</strong></p>}
            {ad.photos.length > 0 && (
              <ul className={`mt-6 grid gap-2 ${ad.photos.length > 1 ? "grid-cols-2" : ""}`}>
                {ad.photos.map((p, i) => (
                  <li key={p.id} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-primary-50">
                    <a href={`/api/market/photo/${p.id}`} target="_blank" rel="noopener">
                      <Image src={`/api/market/photo/${p.id}`} alt={`${ad.title} (${i + 1})`} fill unoptimized priority={i === 0} className="object-cover" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <p lang={ad.lang} className="mt-6 whitespace-pre-line break-words text-base leading-relaxed text-ink-900 sm:text-[17px]">{ad.body}</p>
            <p className="mt-8 border-t border-ink-100 pt-4 text-sm text-ink-700">
              {ad.publishedAt && `${s.posted} ${date.format(ad.publishedAt)}. `}
              {ad.expiresAt && `${s.until} ${date.format(ad.expiresAt)}.`}
            </p>
            <ReportAd id={ad.id} lang={lang} />
          </article>
          <aside className="space-y-4 lg:sticky lg:top-24">
            <section className="rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-6">
              <h2 className="mb-3 text-lg font-extrabold text-ink-900">{s.contact}</h2>
              <ShowContact id={ad.id} lang={lang} />
            </section>
            <section className="rounded-3xl bg-[#fdf6e6] p-5 sm:p-6">
              <h2 className="font-extrabold text-ink-900">{s.safeTitle}</h2>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-ink-900">
                {s.safe.map((x) => <li key={x}>{x}</li>)}
              </ul>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}

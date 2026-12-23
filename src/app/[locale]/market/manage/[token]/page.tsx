import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { ManageAd } from "@/components/market/ad-actions";
import { SERIF } from "@/components/wiki/parts";
import { toolkitLang } from "@/lib/toolkit/paths";
import { countryOptions, isKind, isTrade } from "@/lib/market/shared";
import { adIdFromToken } from "@/lib/market/server";
import { marketStrings } from "@/lib/market/strings";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Salon Market", robots: { index: false, follow: false }, referrer: "no-referrer" };

/** The poster's page for their own ad, opened from the e-mailed link. */
export default async function ManageAdPage({ params }: { params: Promise<{ locale: string; token: string }> }) {
  const { locale, token } = await params;
  const id = adIdFromToken(token);
  const ad = id ? await prisma.marketAd.findUnique({ where: { id } }) : null;
  if (!ad || !isKind(ad.kind) || !isTrade(ad.trade)) notFound();
  const lang = toolkitLang(locale);
  const m = marketStrings(lang).manage;
  const status = ad.status === "LIVE" && ad.expiresAt && ad.expiresAt < new Date() ? "EXPIRED" : ad.status;
  return (
    <div lang={lang} className="bg-mist-50 pb-20">
      <div className="container max-w-3xl pt-8 sm:pt-12">
        <p className="font-bold text-[#8a6a2a]">{m.title}: {m.status[status]}</p>
        <h1 lang={ad.lang} className={`${SERIF} mb-5 mt-2 break-words text-3xl font-bold leading-tight text-ink-900`}>{ad.title}</h1>
        {status === "LIVE" && <Link href={`/market/${ad.id}`} className="mb-5 inline-flex min-h-11 items-center font-bold text-primary-600 underline underline-offset-4">{m.view}</Link>}
        <ManageAd
          token={token}
          lang={lang}
          locale={locale}
          status={status}
          countries={countryOptions(lang)}
          ad={{ kind: ad.kind, intent: ad.intent, trade: ad.trade, country: ad.country, city: ad.city, title: ad.title, body: ad.body, price: ad.price, salonName: ad.salonName, contactName: ad.contactName, phone: ad.phone, showEmail: ad.showEmail }}
        />
      </div>
    </div>
  );
}

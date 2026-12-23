import type { Metadata } from "next";
import { ChevronLeft } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AdForm } from "@/components/market/ad-form";
import { SERIF } from "@/components/wiki/parts";
import { ogImage } from "@/lib/og-image";
import { alternatesFor, metaDescription } from "@/lib/seo";
import { toolkitLang } from "@/lib/toolkit/paths";
import { countryOptions, isKind } from "@/lib/market/shared";
import { marketStrings } from "@/lib/market/strings";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ kind?: string | string[] }> };
const HOME: Record<string, string> = { vi: "VN", fi: "FI", de: "DE", pl: "PL", cs: "CZ", sv: "SE", et: "EE", da: "DK" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const lang = toolkitLang(locale);
  const s = marketStrings(lang).form;
  return { title: s.metaTitle, description: metaDescription(s.lead), alternates: alternatesFor("/market/new", lang), openGraph: { title: s.metaTitle, images: [ogImage(locale)] } };
}

export default async function NewAdPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { kind } = await searchParams;
  const lang = toolkitLang(locale);
  const s = marketStrings(lang);
  return (
    <div lang={lang} className="bg-mist-50 pb-20">
      <div className="container max-w-3xl pt-6 sm:pt-10">
        <Link href="/market" className="inline-flex min-h-11 items-center gap-1 text-[15px] font-bold text-primary-600"><ChevronLeft className="h-4 w-4" aria-hidden /> {s.back}</Link>
        <h1 className={`${SERIF} mt-2 text-3xl font-bold leading-tight text-ink-900 sm:text-4xl`}>{s.form.title}</h1>
        <p className="mb-6 mt-3 text-base leading-relaxed text-ink-700">{s.form.lead}</p>
        <AdForm lang={lang} locale={locale} countries={countryOptions(lang)} country={HOME[locale] ?? "FI"} kind={isKind(kind) ? kind : "JOB"} />
      </div>
    </div>
  );
}

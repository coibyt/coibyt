import { BookOpen, ExternalLink, Users } from "lucide-react";
import { guideHref } from "@/lib/wiki/guides";
import { agencyLocale, agencyStrings } from "@/lib/agency/strings";
import { DEMO_NAME, DEMO_SLUG } from "@/lib/agency/demo";
import { StartAgency } from "./client";

/** The brokerage sample on the /website template library, shaped like the
 * other template cards. */
export function AgencyTemplateCard({ locale: raw, signedIn }: { locale: string; signedIn: boolean }) {
  const locale = agencyLocale(raw);
  const s = agencyStrings(locale);
  const q = locale === "vi" ? "" : `?locale=${locale}`;
  const site = `/estate/agency/${DEMO_SLUG}${q}`;
  const prefix = raw === "vi" ? "" : `/${raw}`;
  const signInHref = `${prefix}/auth/sign-in?callbackUrl=${encodeURIComponent(`${prefix}/website`)}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-[28px] border border-ink-100 bg-white shadow-[0_24px_60px_-40px_rgba(31,24,45,0.55)]">
      <a href={site} target="_blank" rel="noopener" className="block bg-mist-100 p-3 pb-0">
        <div className="overflow-hidden rounded-t-2xl border border-b-0 border-ink-100 bg-white shadow-sm">
          <div className="flex items-center gap-1.5 border-b border-ink-100 bg-ink-50 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-[#ff6159]" />
            <span className="h-2 w-2 rounded-full bg-[#ffbd2e]" />
            <span className="h-2 w-2 rounded-full bg-[#28c941]" />
            <span className="ml-2 truncate text-[10px] font-medium text-ink-400">varaaai.com/estate/agency/{DEMO_SLUG}</span>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`/website-previews/${DEMO_SLUG}.jpg`} alt={DEMO_NAME} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-[object-position] duration-[5000ms] ease-in-out group-hover:object-bottom" />
          </div>
        </div>
      </a>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-extrabold leading-tight text-ink-900">{DEMO_NAME}</h3>
        <p className="mt-1 text-sm font-semibold text-[#b08a3e]">{s.cardKinds}</p>
        <p className="mt-1.5 text-xs text-ink-400">{s.cardStats}</p>
        <div className="mt-auto grid grid-cols-2 gap-2 pt-4">
          <a href={site} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink-200 px-3 py-2.5 text-sm font-bold text-ink-900 hover:border-primary-300">
            <ExternalLink className="h-4 w-4" />
            {s.viewSite}
          </a>
          <a href={`/estate/agency/${DEMO_SLUG}/team${q}`} target="_blank" rel="noopener" className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink-200 px-3 py-2.5 text-sm font-bold text-ink-900 hover:border-primary-300">
            <Users className="h-4 w-4" />
            {s.tryTeam}
          </a>
          <StartAgency locale={locale} signedIn={signedIn} signInHref={signInHref} />
        </div>
        <a href={guideHref("web-moi-gioi", raw)} className="mt-3 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-[#8a6a2a] hover:underline">
          <BookOpen className="h-4 w-4" />
          {s.guide}
        </a>
      </div>
    </article>
  );
}

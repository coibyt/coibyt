import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import { Link } from "@/i18n/navigation";
import { ClaimForm } from "@/components/claims/claim-form";
import { anyListing, siteDomain } from "@/lib/claims/listing";
import { claimOf } from "@/lib/claims/public";
import { CLAIM } from "@/lib/claims/strings";
import { isDirectoryLocale, langOf, profilePath } from "@/lib/listings";

type Params = Promise<{ locale: string; id: string }>;
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  return { title: CLAIM[langOf(locale)].form.title, robots: { index: false, follow: false } };
}

/** "Nhận trang này": the owner of a directory salon asks for its page. */
export default async function ClaimPage({ params }: { params: Params }) {
  const { locale, id } = await params;
  const hit = isDirectoryLocale(locale) ? anyListing(id) : null;
  if (!hit) notFound();
  const { emailHint, sentText, ...t } = CLAIM[langOf(locale)].form;
  const domain = siteDomain(hit.l);
  const [{ claimed }, session] = await Promise.all([claimOf(id), auth()]);
  return (
    <div className="bg-mist-50">
      <div className="container max-w-xl py-10 sm:py-14">
        <Link href={profilePath(hit.m, id)} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-primary-700 hover:underline">
          ← {t.back}
        </Link>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-ink-900">{t.title}</h1>
        <p className="mt-2 text-ink-600">{t.intro}</p>
        <div className="mt-5 rounded-3xl bg-primary-800 p-5 text-white sm:p-6">
          <p className="break-words text-lg font-extrabold">{hit.l.name}</p>
          <p className="mt-0.5 break-words text-sm text-primary-100">{hit.l.address}</p>
          <ol className="mt-4 space-y-2.5 border-t border-white/15 pt-4 text-sm">
            {t.steps.map((s, i) => (
              <li key={s} className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e8d3a6] text-sm font-bold text-primary-900" aria-hidden>
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
        </div>
        {claimed && <p className="mt-5 rounded-2xl border border-[#e8d3a6] bg-[#fdfaf2] p-4 text-sm leading-relaxed text-ink-700">{t.taken}</p>}
        <div className="mt-5">
          <ClaimForm listingId={id} locale={locale} t={t} emailHint={domain ? emailHint(domain) : t.emailHintAny} sentText={sentText("{email}")} email={session?.user?.email ?? ""} />
        </div>
      </div>
    </div>
  );
}

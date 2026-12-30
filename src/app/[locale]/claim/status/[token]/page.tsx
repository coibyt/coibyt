import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { auth } from "@/auth";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { AnswerClaim, ConfirmClaim, CreateAccount, LinkSalon, UnlinkSalon } from "@/components/claims/claim-actions";
import { claimCode, claimPath, statusPath } from "@/lib/claims/code";
import { anyListing } from "@/lib/claims/listing";
import { missingFor, salonForClaim } from "@/lib/claims/public";
import { needsPassword } from "@/lib/claims/salon";
import { ensureClaims } from "@/lib/claims/setup";
import { CLAIM } from "@/lib/claims/strings";
import { WELCOME } from "@/lib/claims/welcome";
import { langOf, profilePath } from "@/lib/listings";

type Params = Promise<{ locale: string; token: string }>;
export const dynamic = "force-dynamic";
const MAIN = "inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary-600 px-6 font-bold text-white hover:bg-primary-700";
const SECOND = "inline-flex min-h-[48px] items-center justify-center rounded-full border border-primary-200 bg-white px-6 font-bold text-primary-700 hover:bg-primary-50";

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  // The address is a secret, so it isn't passed on to the sites this page links to.
  return { title: CLAIM[langOf(locale)].status.title, robots: { index: false, follow: false }, referrer: "no-referrer" };
}

/** An applicant's request, and once approved, where they link their VaraaAi salon. */
export default async function ClaimStatusPage({ params }: { params: Params }) {
  const { locale, token } = await params;
  if (!(await ensureClaims())) throw new Error("The claims table can't be read");
  const claim = await prisma.listingClaim.findUnique({
    where: { token },
    select: { id: true, status: true, listingId: true, question: true, reason: true, businessId: true, email: true },
  });
  const hit = claim && anyListing(claim.listingId);
  if (!claim || !hit) notFound();
  const lang = langOf(locale);
  const t = CLAIM[lang].status;
  const a = WELCOME[lang].account;
  const newAccount = (claim.status === "NEW" || (claim.status === "APPROVED" && !claim.businessId)) && (await needsPassword(claim.email));
  const head = {
    NEW: newAccount ? [a.title, a.text] : [t.confirmTitle, a.have],
    PENDING: [t.pendingTitle, t.pendingText],
    ASKED: [t.askedTitle, null],
    APPROVED: [t.approvedTitle, t.approvedText],
    REJECTED: [t.rejectedTitle, t.rejectedText],
    REVOKED: [t.revokedTitle, t.revokedText],
  }[claim.status] ?? [t.pendingTitle, t.pendingText];
  const quoted = claim.status === "ASKED" ? claim.question : claim.status === "REJECTED" || claim.status === "REVOKED" ? claim.reason : null;

  return (
    <div className="bg-mist-50">
      <div className="container max-w-xl space-y-5 py-10 sm:py-14">
        <div className="rounded-3xl bg-primary-800 p-5 text-white sm:p-6">
          <p className="text-sm text-primary-100">{t.title}</p>
          <p className="mt-1 break-words text-xl font-extrabold">{hit.l.name}</p>
          <p className="mt-0.5 break-words text-sm text-primary-100">{hit.l.address}</p>
          <p className="mt-3 text-sm">
            {t.code}: <strong className="tracking-wider text-[#e8d3a6]">{claimCode(claim.id)}</strong>
          </p>
        </div>
        <section className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm sm:p-8">
          <h1 className="flex items-start gap-2 text-2xl font-extrabold tracking-tight text-ink-900">
            {claim.status === "APPROVED" && <CheckCircle2 className="mt-1 h-6 w-6 shrink-0 text-teal-600" aria-hidden />}
            {head[0]}
          </h1>
          {quoted && <p className="mt-3 whitespace-pre-line break-words rounded-2xl border border-[#e8d3a6] bg-[#fdfaf2] p-4 text-ink-800">{quoted}</p>}
          {head[1] && <p className="mt-2 leading-relaxed text-ink-600">{head[1]}</p>}
          {claim.status === "NEW" && newAccount && <CreateAccount token={token} email={claim.email} t={a} failed={t.failed} />}
          {claim.status === "NEW" && !newAccount && <ConfirmClaim token={token} label={t.confirm} failed={t.failed} />}
          {claim.status === "ASKED" && <AnswerClaim token={token} label={t.reply} button={t.sendReply} failed={t.failed} />}
          {claim.status === "REJECTED" && (
            <Link href={claimPath(claim.listingId)} className={`${SECOND} mt-5`}>
              {CLAIM[lang].form.send}
            </Link>
          )}
          {claim.status === "REVOKED" && (
            <Link href="/support" className={`${SECOND} mt-5`}>
              VaraaAi Support
            </Link>
          )}
        </section>
        {claim.status === "APPROVED" && newAccount && (
          <section className="rounded-3xl border border-[#e8d3a6] bg-white p-5 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-ink-900">{a.missing}</h2>
            <CreateAccount token={token} email={claim.email} t={{ ...a, create: CLAIM[lang].link.open }} failed={t.failed} />
          </section>
        )}
        {claim.status === "APPROVED" && !newAccount && <Linking token={token} businessId={claim.businessId} locale={locale} />}
        <Link href={profilePath(hit.m, claim.listingId)} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-primary-700 hover:underline">
          {t.view} →
        </Link>
      </div>
    </div>
  );
}

async function Linking({ token, businessId, locale }: { token: string; businessId: string | null; locale: string }) {
  const lang = langOf(locale);
  const t = CLAIM[lang].link;
  const failed = CLAIM[lang].status.failed;
  const [session, linked] = await Promise.all([auth(), businessId ? salonForClaim(businessId) : null]);
  const userId = session?.user?.id;
  const own = userId ? await prisma.business.findMany({ where: { ownerId: userId, isDemo: false }, select: { id: true, name: true, city: true, status: true }, orderBy: { createdAt: "asc" } }) : [];
  const salons = own.filter((b) => b.status === "APPROVED").map(({ id, name, city }) => ({ id, name, city }));
  const missing = linked ? missingFor(linked) : [];

  return (
    <section className="rounded-3xl border border-[#e8d3a6] bg-white p-5 shadow-sm sm:p-8">
      <h2 className="text-xl font-extrabold text-ink-900">{t.title}</h2>
      <p className="mt-2 leading-relaxed text-ink-600">{t.text}</p>
      {linked ? (
        <>
          <p className="mt-4 break-words font-bold text-ink-900">
            {t.linkedTo(linked.name)}
          </p>
          <p className="mt-1 text-ink-700">{missing.length ? t.notReady : t.ready}</p>
          {missing.length > 0 && (
            <ul className="mt-2 list-disc pl-5 text-ink-700">
              {missing.map((x) => (
                <li key={x}>{t.missing[x]}</li>
              ))}
            </ul>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link href="/business/dashboard" className={MAIN}>
              {t.dashboard}
            </Link>
            {own.some((b) => b.id === linked.id) && <UnlinkSalon token={token} label={t.unlink} failed={failed} />}
          </div>
        </>
      ) : !userId ? (
        <>
          <Link href={`/auth/sign-in?callbackUrl=${encodeURIComponent(statusPath(token))}`} className={`${MAIN} mt-5 w-full sm:w-auto`}>
            {t.signIn}
          </Link>
          <p className="mt-6 border-t border-ink-100 pt-5 leading-relaxed text-ink-600">{t.openText}</p>
          <Link href="/business/apply" className={`${SECOND} mt-3 w-full sm:w-auto`}>
            {t.open}
          </Link>
        </>
      ) : (
        <>
          <p className="mt-4 break-words text-sm text-ink-500">{t.signedInAs(session.user.email ?? "")}</p>
          {salons.length > 0 ? (
            <LinkSalon token={token} salons={salons} t={{ choose: t.choose, link: t.link, taken: t.taken }} failed={failed} />
          ) : own.length > 0 ? (
            <p className="mt-3 leading-relaxed text-ink-700">{t.waiting}</p>
          ) : (
            <>
              <p className="mt-3 leading-relaxed text-ink-600">{t.openText}</p>
              <Link href="/business/apply" className={`${MAIN} mt-3 w-full sm:w-auto`}>
                {t.open}
              </Link>
            </>
          )}
        </>
      )}
    </section>
  );
}

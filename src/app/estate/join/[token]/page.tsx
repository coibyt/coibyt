import type { Metadata } from "next";
import { LogIn, UserPlus } from "lucide-react";
import { auth } from "@/auth";
import { estateLocale } from "@/lib/estate/strings";
import { manageStrings } from "@/lib/estate/manage-strings";
import { findInvite } from "@/lib/estate/invite";
import { staffUrl } from "@/lib/estate/plan";
import { EstateShell } from "@/components/estate/estate-chrome";
import { JoinButton } from "@/components/estate/join-button";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "VaraaAi Estate", robots: { index: false, follow: false } };

/** Where an invite link lands: sign in, then join with the link's role. */
export default async function JoinProject({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ locale?: string }> }) {
  const { token } = await params;
  const locale = estateLocale((await searchParams).locale);
  const m = manageStrings(locale);
  const found = await findInvite(token);
  const session = await auth();
  const back = encodeURIComponent(`/estate/join/${token}?locale=${locale}`);

  return (
    <EstateShell locale={locale} path={`/estate/join/${token}`}>
      <div className="mx-auto max-w-md rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-ink-100">
        <UserPlus className="mx-auto h-10 w-10 text-[#b08a3e]" />
        <h1 className="mt-3 font-serif text-3xl font-bold">{m.joinTitle}</h1>
        {!found ? (
          <p className="mt-3 text-ink-600">{m.badLink}</p>
        ) : (
          <>
            <p className="mt-3 text-2xl font-bold text-ink-900">{found.project.name}</p>
            <p className="mt-1 text-ink-600">
              {m.joinAs} <b className="text-ink-900">{m.role[found.role]}</b>
            </p>
            {session?.user?.id ? (
              <JoinButton token={token} locale={locale} label={m.join} errors={{ FREE_LIMIT: m.salesLimit(3), BAD_LINK: m.badLink, other: m.error }} />
            ) : (
              <div className="mt-6 grid gap-2">
                <a href={staffUrl(`/auth/sign-in?callbackUrl=${back}`)} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-900 px-6 py-3 font-bold text-white">
                  <LogIn className="h-4 w-4" /> {m.signIn}
                </a>
                <a href={staffUrl(`/auth/sign-up?callbackUrl=${back}`)} className="rounded-full border border-ink-200 px-6 py-3 font-bold text-ink-800">
                  {m.signUp}
                </a>
              </div>
            )}
          </>
        )}
      </div>
    </EstateShell>
  );
}

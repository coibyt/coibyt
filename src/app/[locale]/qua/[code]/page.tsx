import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TopTable } from "@/components/wheel/wheel-invite";
import { WheelPlay } from "@/components/wheel/wheel-play";
import { prisma } from "@/lib/prisma";
import { publicWheel, wheelRunning } from "@/lib/wheel/config";
import { getWheel } from "@/lib/wheel/server";
import { wheelStrings, wheelTexts } from "@/lib/wheel/strings";
import { requireAdmin } from "@/lib/require-admin";
import { localizedUrl } from "@/lib/seo";

type Params = Promise<{ locale: string; code: string }>;

const inviter = async (code: string) => {
  const refCode = code.toUpperCase();
  return /^[A-Z0-9]{4,16}$/.test(refCode) ? prisma.wheelPlayer.findFirst({ where: { refCode, blocked: false }, select: { refCode: true, displayName: true } }) : null;
};

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, code } = await params;
  const config = await getWheel();
  const s = wheelTexts(locale, config.texts);
  const name = config.on ? (await inviter(code))?.displayName : null;
  const title = name ? s.friendTitle(name) : s.title;
  return { title: `${title} | VaraaAi`, description: s.intro, robots: { index: false }, openGraph: { title, description: s.intro, url: localizedUrl(locale, `/qua/${code}`), siteName: "VaraaAi" } };
}

/** The link a player shares: a friend leaves their email here and the spin counts for the player. */
export default async function InvitePage({ params }: { params: Params }) {
  const { locale, code } = await params;
  const config = await getWheel();
  const preview = !wheelRunning(config) && !!(await requireAdmin());
  if (!config.on && !preview) notFound();
  const friend = await inviter(code);
  const wheel = publicWheel(config, preview);
  const s = wheelStrings(locale);
  return (
    <div className="bg-mist-50/60">
      <div className="container py-8 sm:py-12">
        <WheelPlay wheel={wheel} locale={locale} refCode={friend?.refCode ?? null} friendName={friend?.displayName ?? null} />
        <section className="mx-auto mt-10 max-w-lg">
          <h2 className="text-xl font-extrabold text-ink-900">{s.topTitle}</h2>
          <TopTable wheel={wheel} locale={locale} />
        </section>
      </div>
    </div>
  );
}

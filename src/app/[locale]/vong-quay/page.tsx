import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WheelPlay } from "@/components/wheel/wheel-play";
import { WheelTrial } from "@/components/wheel/wheel-trial";
import { publicWheel, wheelRunning } from "@/lib/wheel/config";
import { getWheel } from "@/lib/wheel/server";
import { wheelTexts } from "@/lib/wheel/strings";
import { requireAdmin } from "@/lib/require-admin";
import { localizedUrl } from "@/lib/seo";

type Params = Promise<{ locale: string }>;
type Search = Promise<{ thu?: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const s = wheelTexts(locale, await getWheel());
  const title = `${s.wheelLabel} | VaraaAi`;
  return { title, description: s.intro, alternates: { canonical: localizedUrl(locale, "/vong-quay") }, robots: { index: false }, openGraph: { title, description: s.intro, siteName: "VaraaAi" } };
}

/** The lucky wheel, and a player's own page: prize, invite link, study cards and TOP 10. While it is off only admins get in; ?thu lets them try it, and the other looks, at any time. */
export default async function WheelPage({ params, searchParams }: { params: Params; searchParams: Search }) {
  const { locale } = await params;
  const config = await getWheel();
  const preview = (!wheelRunning(config) || (await searchParams).thu !== undefined) && !!(await requireAdmin());
  if (!config.on && !preview) notFound();
  const wheel = publicWheel(config, preview);
  return (
    <div className="bg-mist-50/60">
      <div className="container py-8 sm:py-12">
        {preview ? <WheelTrial wheel={wheel} locale={locale} /> : <WheelPlay wheel={wheel} locale={locale} />}
      </div>
    </div>
  );
}

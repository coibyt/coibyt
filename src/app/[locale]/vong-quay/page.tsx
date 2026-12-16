import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WheelPlay } from "@/components/wheel/wheel-play";
import { WheelPopupPreview } from "@/components/wheel/wheel-float";
import { publicWheel, wheelRunning } from "@/lib/wheel/config";
import { getWheel } from "@/lib/wheel/server";
import { wheelTexts } from "@/lib/wheel/strings";
import { requireAdmin } from "@/lib/require-admin";
import { localizedUrl } from "@/lib/seo";

type Params = Promise<{ locale: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const s = wheelTexts(locale, (await getWheel()).texts);
  const title = `${s.wheelLabel} | VaraaAi`;
  return { title, description: s.intro, alternates: { canonical: localizedUrl(locale, "/vong-quay") }, robots: { index: false }, openGraph: { title, description: s.intro, siteName: "VaraaAi" } };
}

/** The lucky wheel, and a player's own page: prize, invite link, study cards and TOP 10. While it is off only admins get in. */
export default async function WheelPage({ params }: { params: Params }) {
  const { locale } = await params;
  const config = await getWheel();
  const preview = !wheelRunning(config) && !!(await requireAdmin());
  if (!config.on && !preview) notFound();
  const wheel = publicWheel(config, preview);
  return (
    <div className="bg-mist-50/60">
      <div className="container py-8 sm:py-12">
        {preview && <WheelPopupPreview wheel={wheel} locale={locale} label={locale === "vi" ? "Xem ô tự hiện trên trang" : "See the pop-up"} />}
        <WheelPlay wheel={wheel} locale={locale} />
      </div>
    </div>
  );
}

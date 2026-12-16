import { Crown, Gift } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { prisma } from "@/lib/prisma";
import { gameAdminStrings } from "@/lib/site-game/admin-strings";

/** The way to the prize wheel from the website's page in the dashboard. */
export async function SalonGameCard({ businessId, locale }: { businessId: string; locale: string }) {
  const t = gameAdminStrings(locale);
  const game = await prisma.salonGame.findUnique({ where: { businessId }, select: { on: true } });
  return (
    <section className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#e8d3a6] bg-gradient-to-br from-[#fbf6ea] to-white p-5 sm:p-6">
      <div className="max-w-xl">
        <h2 className="flex flex-wrap items-center gap-2 text-lg font-bold text-ink-900">
          <Gift className="h-5 w-5 text-[#b08a3e]" />
          {t.nav}
          <span className="inline-flex items-center gap-1 rounded-full bg-[#e8d3a6] px-2.5 py-0.5 text-xs font-bold text-[#3b2a12]">
            <Crown className="h-3 w-3" /> Pro
          </span>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${game?.on ? "bg-emerald-100 text-emerald-800" : "bg-ink-100 text-ink-600"}`}>{game?.on ? t.cardOn : t.cardOff}</span>
        </h2>
        <p className="mt-1 text-sm text-ink-700">{t.cardText}</p>
      </div>
      <Link href="/business/dashboard/marketing/game" className="rounded-full bg-primary-700 px-5 py-3 text-sm font-semibold text-white hover:bg-primary-800">
        {t.cardCta}
      </Link>
    </section>
  );
}

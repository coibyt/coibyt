"use client";

import { useState } from "react";
import { CalendarCheck2, CalendarClock, ChevronRight, Clock3, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { fill } from "@/lib/shop-strings";
import { weekLabel } from "@/lib/week-schedule-shared";
import { weekScheduleStrings } from "@/lib/week-schedule-strings";
import type { WeekBanner as Banner } from "@/lib/week-schedule";

const HREF = "/business/dashboard/schedule";

/** The weekly schedule notice at the top of the dashboard: red while a staff
 * member owes next week's hours or the owner has weeks to approve; amber while
 * waiting; the owner's answer until the staff member closes it. */
export function WeekBanner({ banner, locale }: { banner: Banner; locale: string }) {
  const S = weekScheduleStrings(locale);
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;

  if (banner.kind === "ask" || banner.kind === "owner") {
    const title =
      banner.kind === "ask" ? fill(S.bannerAsk, { week: weekLabel(banner.week) }) : banner.n === 1 ? S.bannerOwnerOne : fill(S.bannerOwner, { n: banner.n });
    return (
      <Link
        href={HREF}
        className="mb-4 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-rose-600 to-[#b3204f] px-4 py-3 text-white shadow-[0_14px_30px_-18px_rgba(190,18,60,0.9)] transition hover:brightness-110"
      >
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15">
          <CalendarClock className="h-5 w-5" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 animate-ping rounded-full bg-amber-300" />
          <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-amber-300" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm font-bold">{title}</span>
          {banner.kind === "ask" && <span className="block text-xs text-white/85">{S.bannerAskSub}</span>}
        </span>
        <span className="hidden shrink-0 items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-rose-700 sm:inline-flex">
          {banner.kind === "ask" ? S.bannerAskCta : S.bannerOwnerCta}
        </span>
        <ChevronRight className="h-5 w-5 shrink-0 sm:hidden" />
      </Link>
    );
  }

  if (banner.kind === "pending") {
    return (
      <Link href={HREF} className="mb-4 flex items-center gap-3 rounded-2xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 ring-1 ring-amber-200 hover:bg-amber-100/70">
        <Clock3 className="h-5 w-5 shrink-0" />
        <span className="min-w-0 flex-1">{fill(S.bannerPending, { week: weekLabel(banner.week) })}</span>
        <ChevronRight className="h-4 w-4 shrink-0" />
      </Link>
    );
  }

  const ok = banner.kind !== "rejected";
  function close() {
    setHidden(true);
    if (banner.kind === "approved" || banner.kind === "rejected" || banner.kind === "changed") {
      fetch("/api/business/week-schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "seen", id: banner.id }),
      }).catch(() => {});
    }
  }
  return (
    <div className={`mb-4 flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold ring-1 ${ok ? "bg-emerald-50 text-emerald-900 ring-emerald-200" : "bg-rose-50 text-rose-800 ring-rose-200"}`}>
      {ok ? <CalendarCheck2 className="h-5 w-5 shrink-0" /> : <CalendarClock className="h-5 w-5 shrink-0" />}
      <Link href={HREF} onClick={close} className="min-w-0 flex-1 hover:underline">
        {banner.kind === "changed" ? S.bannerChanged : fill(ok ? S.bannerApproved : S.bannerRejected, { week: weekLabel(banner.week) })}
      </Link>
      <button type="button" aria-label={S.close} title={S.close} onClick={close} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full hover:bg-black/5">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

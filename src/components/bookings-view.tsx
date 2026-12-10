"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { BellRing, CalendarDays, List } from "lucide-react";
import { WaitlistPanel } from "@/components/waitlist-panel";
import { waitlistStrings } from "@/lib/waitlist-strings";
import { BookingCalendar } from "@/components/booking-calendar";
import { BookingsManager } from "@/components/bookings-manager";
import { useSwitcherSlot } from "@/components/dashboard-body";
import { PendingCustomerReviews } from "@/components/pending-customer-reviews";
import { SeasonalBanner } from "@/components/seasonal-banner";
import type { SeasonalTheme } from "@/lib/seasonal-themes";

interface BookingRow {
  id: string;
  startsAt: string;
  status: string;
  priceCents: number;
  currency: string;
  serviceName: string;
  staffId: string | null;
  staffName: string | null;
  customerName: string;
  customerPhone: string | null;
}

export function BookingsView({
  title,
  initialBookings,
  locale,
  businessTimezone,
  staff,
  services,
  addOns,
  isOwner,
  viewerStaffId,
  canViewCustomerDetails = true,
  businessId,
  look,
  waitlistNew = 0,
  branchName = null,
}: {
  title: string;
  initialBookings: BookingRow[];
  locale: string;
  businessTimezone: string;
  staff: { id: string; name: string; avatarUrl: string | null }[];
  services: {
    id: string;
    name: string;
    durationMin: number;
    priceCents: number;
    currency: string;
    staffIds: string[];
    staffPrices?: Record<string, number>;
  }[];
  addOns: {
    id: string;
    name: string;
    priceCents: number;
    durationMin: number;
    serviceIds: string[];
  }[];
  isOwner: boolean;
  viewerStaffId: string | null;
  canViewCustomerDetails?: boolean;
  businessId: string;
  /** Settings › Look: a holiday banner and the booking colours. */
  look?: { theme: SeasonalTheme | null; colors: { bg: string; text: string } | null; onlineColors?: { bg: string; text: string } | null };
  /** Wait-list entries since the owner last opened that tab (the red dot). */
  waitlistNew?: number;
  /** For owners with several branches: the open branch's name. */
  branchName?: string | null;
}) {
  const t = useTranslations("business");
  const W = waitlistStrings(locale);
  const [view, setView] = useState<"calendar" | "list" | "waitlist">("calendar");
  const [unseenWaitlist, setUnseenWaitlist] = useState(waitlistNew);
  // The calendar's own timezone note + date/range label are portaled in here
  // (see BookingCalendar's `headerSlot` prop) so they sit on the same row as
  // the title and the Calendar/List toggle on desktop, instead of stacking
  // into several separate rows above the actual calendar.
  const [headerSlot, setHeaderSlot] = useState<HTMLDivElement | null>(null);
  // The branch switcher normally renders as its own standalone row above the
  // page (see DashboardBody) — claiming this slot instead folds it into the
  // same compact row as the title and view toggle, which matters most on
  // mobile where every row of vertical space pushes the calendar down.
  const { setSlot: setSwitcherSlot } = useSwitcherSlot();

  return (
    <div className="space-y-2 md:space-y-4">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:gap-3">
        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:gap-3">
          <div ref={setSwitcherSlot} className="shrink-0 empty:hidden" />
          {/* The nav already says where we are: the title is for screen readers. */}
          <h1 className="sr-only">{title}</h1>
          <div className="inline-flex rounded-full border border-ink-100 p-1">
            <button
              onClick={() => setView("calendar")}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                view === "calendar" ? "bg-ink-900 text-white" : "text-ink-700"
              }`}
            >
              <CalendarDays className="h-3.5 w-3.5" />{" "}
              <span className="hidden sm:inline">{t("calendarView")}</span>
            </button>
            <button
              onClick={() => setView("list")}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                view === "list" ? "bg-ink-900 text-white" : "text-ink-700"
              }`}
            >
              <List className="h-3.5 w-3.5" />{" "}
              <span className="hidden sm:inline">{t("listView")}</span>
            </button>
            <button
              onClick={() => setView("waitlist")}
              className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                view === "waitlist" ? "bg-ink-900 text-white" : "text-ink-700"
              }`}
              title={W.tab}
            >
              <BellRing className="h-3.5 w-3.5" />{" "}
              <span className="hidden sm:inline">{W.tab}</span>
              {unseenWaitlist > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-berry-500 px-1 text-[9px] font-bold text-white ring-2 ring-white">
                  {unseenWaitlist}
                </span>
              )}
            </button>
          </div>
        </div>
        {view === "calendar" && (
          <div
            ref={setHeaderSlot}
            className="flex flex-col gap-1 empty:hidden md:min-w-0 md:flex-1 md:flex-row md:items-center md:justify-end md:gap-x-3"
          />
        )}
      </div>

      {look?.theme && <SeasonalBanner theme={look.theme} locale={locale} />}

      {isOwner && <PendingCustomerReviews locale={locale} timezone={businessTimezone} />}

      {view === "calendar" ? (
        <BookingCalendar
          staff={staff}
          services={services}
          addOns={addOns}
          businessTimezone={businessTimezone}
          locale={locale}
          isOwner={isOwner}
          viewerStaffId={viewerStaffId}
          canViewCustomerDetails={canViewCustomerDetails}
          headerSlot={headerSlot}
          businessId={businessId}
          bookingColors={look?.colors ?? null}
          onlineColors={look?.onlineColors ?? null}
          branchName={branchName}
        />
      ) : view === "waitlist" ? (
        <WaitlistPanel locale={locale} onSeen={() => setUnseenWaitlist(0)} />
      ) : (
        <BookingsManager
          initialBookings={initialBookings}
          locale={locale}
          businessTimezone={businessTimezone}
          isOwner={isOwner}
          viewerStaffId={viewerStaffId}
        />
      )}
    </div>
  );
}

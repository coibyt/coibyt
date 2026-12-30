"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { getPathname, useRouter } from "@/i18n/navigation";
import {
  addDays,
  addMinutes,
  addMonths,
  addWeeks,
  eachDayOfInterval,
  endOfMonth,
  endOfDay,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  isWithinInterval,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { formatInTimeZone, fromZonedTime, toZonedTime } from "date-fns-tz";
import { fi, vi } from "date-fns/locale";
import { AlertTriangle, CalendarDays, Check, ChevronLeft, ChevronRight, Clock, Globe, Link2, Loader2, Lock, Mail, MapPin, Pencil, Repeat, ShieldCheck, Star, Trash2, UserPen, X } from "lucide-react";
import { bookingProtectStrings } from "@/lib/booking-protect-strings";
import { waitlistStrings } from "@/lib/waitlist-strings";
import { formatMoney, toSmallestUnit, fromSmallestUnit } from "@/lib/money";
import { BookingStatusBadge } from "@/components/booking-status-badge";
import { CUSTOMER_REVIEW_EVENT, type CustomerReviewEventDetail } from "@/components/pending-customer-reviews";
import { useViewerTimezone } from "@/hooks/use-viewer-timezone";
import { sameClock } from "@/lib/same-timezone";
import { activeStaffPeriod, groupStaffHours, type StaffHourRow } from "@/lib/staff-hours";
import { IncomeReportButton } from "@/components/income-report";
import { leftToCollect, OutsideCardWarning, priceBefore, PriceLines, PricePreview } from "@/components/booking-price-lines";
import type { PriceBreakdown } from "@/lib/booking-discounts";
import { minutesLabel } from "@/lib/hours-format";
import { CalendarDatePicker } from "@/components/calendar-date-picker";
import {
  PERSONAL_OPTION_PREFIX,
  PERSONAL_TIME_KINDS,
  PERSONAL_TIME_MINUTES,
  isPersonalTimeKind,
  personalKindFromOption,
  personalTimeLabel,
  personalTimeLabels,
  personalTimeColor,
  INCOME_KINDS,
  type PersonalTimeKind,
} from "@/lib/personal-time";
import { MoveBranchButton } from "@/components/move-branch-button";
import { IncomeOverdueBanner } from "@/components/income-overdue-banner";
import { ExternalBusyEditor, type ExternalBusyBlock } from "@/components/external-busy-editor";
import { BookingRepeatControls } from "@/components/booking-repeat";
import { BookingLoyaltyCard } from "@/components/booking-loyalty";
import { useBookingLoyalty } from "@/hooks/use-booking-loyalty";
import { bookingLoyaltyStrings } from "@/lib/booking-loyalty-strings";
import { WarrantyCustomerFields, type WarrantyCustomer } from "@/components/warranty-customer-fields";

interface StaffOption {
  id: string;
  name: string;
  avatarUrl: string | null;
}

interface ServiceSlotView {
  key: string;
  kind: "primary" | "extra";
  name: string;
  priceCents: number;
  startsAt: string;
  endsAt: string;
  staffId: string | null;
  staffName: string | null;
  serviceId: string | null;
  note: string | null;
}

interface CalendarBooking {
  id: string;
  source: "WEBSITE" | "MANUAL";
  /** When the booking was made: by the customer online, or added by the salon. */
  createdAt?: string | null;
  slots: ServiceSlotView[];
  startsAt: string;
  endsAt: string;
  status: string;
  priceCents: number;
  /** What was taken off the price and why (already out of priceCents). */
  price?: PriceBreakdown | null;
  currency: string;
  staffId: string | null;
  serviceId: string;
  staffName: string | null;
  customerId: string;
  customerNote: string | null;
  serviceName: string;
  customerName: string;
  customerPhone: string | null;
  customerEmail: string | null;
  /** A real inbox to tell about a new time (not a walk-in's stand-in). */
  customerHasEmail: boolean;
  customerReviewRating: number | null;
  customerReviewNote: string | null;
  customerReviewId: string | null;
  /** PENDING while a staff member's rating waits for the owner. */
  customerReviewStatus: string | null;
  addOnNames: string[];
  addOns: { name: string; priceCents: number }[];
  addOnIds: string[];
  /** No-show protection (src/lib/booking-protect.ts): when the customer
   * confirmed, when they were asked to, and how reliable they have been here. */
  confirmedAt?: string | null;
  confirmRequestedAt?: string | null;
  noShows?: number;
  lateCancels?: number;
  /** Repeat bookings and the "book again" reminder (src/lib/recurring.ts). */
  recurringEveryWeeks?: number | null;
  rebookReminderAt?: string | null;
  rebookReminderSentAt?: string | null;
}

/** Asked to confirm after the 24h reminder and silent since — worth a call. */
const isUnconfirmed = (b: { status: string; confirmedAt?: string | null; confirmRequestedAt?: string | null }) =>
  b.status === "CONFIRMED" && !!b.confirmRequestedAt && !b.confirmedAt;

/** A customer email that reaches someone — not a walk-in's stand-in. */
const isRealEmail = (email: string | null | undefined) => !!email && !email.endsWith("@walkin.varaaai.com");

/** One service of a booking as its own calendar block — the booking's own
 * fields plus that service's time, staff, name and price. */
type CalendarBlock = CalendarBooking & {
  slotKey: string;
  priceCents: number;
};

/** One appointment in the edit form. A customer's visit can have several, each in its own tab. */
interface EditBookingDraft {
  bookingId: string;
  /** Set when the booking holds several services: the one this tab edits. */
  slotKey?: string;
  serviceName: string;
  customerHasEmail: boolean;
  startsAt: Date;
  endsAt: Date;
  staffId: string;
  serviceId: string;
  addOnIds: string[];
  priceAmount: string; // whole-currency-unit string, e.g. "180" for 180 EUR
  /** The booking has a discount: priceAmount is then the price before it. */
  discount?: PriceBreakdown["edit"];
  currency: string;
  customerNote: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
}

/** What the edit form sends for one appointment. */
const editPayload = (d: EditBookingDraft) =>
  JSON.stringify({
    slotKey: d.slotKey,
    serviceId: d.serviceId || undefined,
    staffId: d.staffId || undefined,
    startsAt: d.startsAt.toISOString(),
    endsAt: d.endsAt.toISOString(),
    addOnIds: d.slotKey && d.slotKey !== "primary" ? undefined : d.addOnIds,
    [d.discount ? "listPriceCents" : "priceCents"]: toSmallestUnit(Number(d.priceAmount) || 0, d.currency),
    customerNote: d.customerNote,
    customerName: d.customerName,
    customerPhone: d.customerPhone.trim() || undefined,
    customerEmail: d.customerEmail || undefined,
    notify: false,
  });

// "Đến quầy thanh toán" — the dashboard's pay-at-the-counter checkout. Line
// prices start from the booking's own service/add-on prices but the salon
// can adjust each before confirming, same as Timma's "Hinta/kpl" field.
interface CheckoutLineDraft {
  name: string;
  qty: number;
  unitPriceAmount: string; // whole-currency-unit string, same convention as EditBookingDraft.priceAmount
}

interface CheckoutDraft {
  bookingId: string;
  currency: string;
  lines: CheckoutLineDraft[];
  paymentMethod: "CASH" | "BANK_TRANSFER" | "GIFT_CARD";
  giftCardCode: string;
  note: string;
}

interface CheckoutResult {
  id: string;
  number: string;
  totalCents: number;
  currency: string;
  publicUrl: string;
  qrDataUri: string;
}

interface CustomerMatch {
  id: string;
  name: string;
  phone: string | null;
  email: string;
  /** The phone number is close to the typed one, not the same. */
  similar?: boolean;
}

interface CustomerDetail {
  customer: { name: string; phone: string | null; email: string };
  visitCount: number;
  /** Warranty fixes done for this customer (personal time, kind WARRANTY). */
  warrantyCount?: number;
  warranties?: { id: string; startsAt: string; staffName: string; branchName: string; note: string | null }[];
  totalSpentCents: number;
  currency: string;
  bookings: {
    id: string;
    businessId: string;
    branchName: string;
    startsAt: string;
    endsAt: string;
    /** The branch's own time zone. */
    timezone: string;
    status: string;
    staffName: string | null;
    cancelReason: string | null;
    serviceName: string;
    priceCents: number;
    currency: string;
    customerNote: string | null;
    loyaltyScans: string[];
    rewardApplied: boolean;
    invoiceId: string | null;
    invoiceUrl: string | null;
  }[];
  loyalty: { pointsRequired: number; discountPercent: number } | null;
}

// How tall the day/week grid may get: the screen minus the site's top bar, the
// grid's own header row and the date bar at the bottom, so once the page is
// scrolled to the calendar, the grid fills the screen.
const GRID_MAX_H =
  "max-h-[max(50vh,calc(100dvh-11.5rem))] sm:max-h-[max(60vh,calc(100dvh-13rem))] md:max-h-[max(60vh,calc(100dvh-15rem))]";

const HOUR_HEIGHT = 48; // px per hour in the day/week grid — short enough to need little scrolling
// How long a finger must rest on empty grid space to open the new-booking
// modal on a touchscreen. Keep in sync with the press-fill animation length
// in tailwind.config.ts.
const LONG_PRESS_MS = 900;
const DEFAULT_START_HOUR = 7;
const DEFAULT_END_HOUR = 23;
const DRAG_SNAP_MIN = 15;

/** The time on a staff working-hours handle: small on the bar normally, a
 * big dark badge beside it while it's being dragged (above the bar for the
 * start, below for the end, so the finger doesn't cover it). */
function HandleTime({ minute, dragging, edge }: { minute: number; dragging: boolean; edge: "open" | "close" }) {
  const label = minutesLabel(minute);
  if (dragging) {
    return (
      <span
        className={`pointer-events-none absolute left-1/2 z-30 -translate-x-1/2 rounded-xl bg-[#1f182d] px-3 py-1.5 text-base font-extrabold tabular-nums text-white shadow-xl ring-2 ring-white ${
          edge === "open" ? "bottom-full mb-1" : "top-full mt-1"
        }`}
      >
        {label}
      </span>
    );
  }
  return (
    <span className="pointer-events-none absolute left-2 top-1/2 z-30 -translate-y-1/2 rounded-full bg-primary-500 px-1.5 py-px text-[10px] font-bold tabular-nums leading-tight text-white shadow-sm">
      {label}
    </span>
  );
}
const STAFF_DOT_COLORS = [
  "bg-primary-500",
  "bg-teal-500",
  "bg-coral-500",
  "bg-berry-500",
  "bg-sage-500",
];

// Literal class names (Tailwind only generates classes it can see verbatim).
const STAFF_RING: Record<string, string> = {
  "bg-primary-500": "ring-primary-500",
  "bg-teal-500": "ring-teal-500",
  "bg-coral-500": "ring-coral-500",
  "bg-berry-500": "ring-berry-500",
  "bg-sage-500": "ring-sage-500",
};

// Live bookings a customer made on the booking page: always emerald, so the
// owner tells them apart from the ones the salon added itself at a glance.
const ONLINE_BG = "bg-emerald-50 border-emerald-500 text-emerald-900 ring-emerald-200/70";

const STATUS_BG: Record<string, string> = {
  PENDING_PAYMENT: "bg-coral-50 border-coral-400 text-coral-600",
  CONFIRMED: "bg-primary-50 border-primary-500 text-primary-800",
  COMPLETED: "bg-teal-50 border-teal-400 text-teal-700",
  NO_SHOW: "bg-berry-50 border-berry-400 text-berry-600",
  PENDING_APPROVAL: "bg-amber-50 border-amber-500 text-amber-800",
};

// Shaded, hatched "outside working hours" area of a staff column.
const OFF_HOURS_BG =
  "bg-mist-50 bg-[repeating-linear-gradient(135deg,rgba(13,23,24,0.045)_0px,rgba(13,23,24,0.045)_5px,transparent_5px,transparent_11px)]";

type ViewMode = "day" | "week" | "month";

const HOURS_DIALOG: Record<
  string,
  {
    dragStart: string;
    dragEnd: string;
    confirmStart: string;
    confirmEnd: string;
    newTimeIs: string;
    confirm: string;
    cancel: string;
    otherBranches: string;
    onlyThisBranch: string;
  }
> = {
  vi: {
    dragStart: "Kéo để đổi giờ bắt đầu",
    dragEnd: "Kéo để đổi giờ kết thúc",
    confirmStart: "Đổi giờ bắt đầu làm việc?",
    confirmEnd: "Đổi giờ kết thúc làm việc?",
    newTimeIs: "Giờ mới là",
    confirm: "Được rồi",
    cancel: "Huỷ bỏ",
    otherBranches: "Nhân viên này còn làm ở các chi nhánh khác. Đổi giờ ngày này ở:",
    onlyThisBranch: "Chỉ chi nhánh này (không đổi chi nhánh khác)",
  },
  en: {
    dragStart: "Drag to change start time",
    dragEnd: "Drag to change end time",
    confirmStart: "Change the start time?",
    confirmEnd: "Change the end time?",
    newTimeIs: "The new time is",
    confirm: "Confirm",
    cancel: "Cancel",
    otherBranches: "This person also works at other branches. Change this day at:",
    onlyThisBranch: "Only this branch (leave the others)",
  },
  fi: {
    dragStart: "Vedä muuttaaksesi alkamisaikaa",
    dragEnd: "Vedä muuttaaksesi päättymisaikaa",
    confirmStart: "Haluatko varmasti siirtää työvuoron alkamisaikaa?",
    confirmEnd: "Haluatko varmasti siirtää työvuoron päättymisaikaa?",
    newTimeIs: "Uusi aika on",
    confirm: "OK",
    cancel: "Peruuta",
    otherBranches: "Työntekijä työskentelee myös muissa toimipisteissä. Muuta tämä päivä myös:",
    onlyThisBranch: "Vain tämä toimipiste (muut ennallaan)",
  },
  pl: {
    dragStart: "Przeciągnij, aby zmienić godzinę rozpoczęcia",
    dragEnd: "Przeciągnij, aby zmienić godzinę zakończenia",
    confirmStart: "Zmienić godzinę rozpoczęcia pracy?",
    confirmEnd: "Zmienić godzinę zakończenia pracy?",
    newTimeIs: "Nowa godzina to",
    confirm: "OK",
    cancel: "Anuluj",
    otherBranches: "Ta osoba pracuje też w innych oddziałach. Zmień ten dzień również w:",
    onlyThisBranch: "Tylko ten oddział (bez zmian w innych)",
  },
  de: {
    dragStart: "Ziehen, um die Startzeit zu ändern",
    dragEnd: "Ziehen, um die Endzeit zu ändern",
    confirmStart: "Startzeit der Arbeit ändern?",
    confirmEnd: "Endzeit der Arbeit ändern?",
    newTimeIs: "Die neue Zeit ist",
    confirm: "OK",
    cancel: "Abbrechen",
    otherBranches: "Diese Person arbeitet auch in anderen Filialen. Diesen Tag auch ändern in:",
    onlyThisBranch: "Nur diese Filiale (die anderen bleiben)",
  },
  km: {
    dragStart: "អូសដើម្បីប្តូរម៉ោងចាប់ផ្តើម",
    dragEnd: "អូសដើម្បីប្តូរម៉ោងបញ្ចប់",
    confirmStart: "ប្តូរម៉ោងចាប់ផ្តើមធ្វើការមែនទេ?",
    confirmEnd: "ប្តូរម៉ោងបញ្ចប់ការងារមែនទេ?",
    newTimeIs: "ម៉ោងថ្មីគឺ",
    confirm: "យល់ព្រម",
    cancel: "បោះបង់",
    otherBranches: "បុគ្គលិកនេះធ្វើការនៅសាខាផ្សេងទៀតដែរ។ ប្តូរថ្ងៃនេះនៅ៖",
    onlyThisBranch: "តែសាខានេះប៉ុណ្ណោះ",
  },
  th: {
    dragStart: "ลากเพื่อเปลี่ยนเวลาเริ่มงาน",
    dragEnd: "ลากเพื่อเปลี่ยนเวลาเลิกงาน",
    confirmStart: "ต้องการเปลี่ยนเวลาเริ่มงานหรือไม่?",
    confirmEnd: "ต้องการเปลี่ยนเวลาเลิกงานหรือไม่?",
    newTimeIs: "เวลาใหม่คือ",
    confirm: "ตกลง",
    cancel: "ยกเลิก",
    otherBranches: "พนักงานคนนี้ทำงานที่สาขาอื่นด้วย เปลี่ยนวันนี้ที่:",
    onlyThisBranch: "เฉพาะสาขานี้ (สาขาอื่นไม่เปลี่ยน)",
  },
};

interface ServiceOption {
  id: string;
  name: string;
  durationMin: number;
  priceCents: number;
  currency: string;
  // Staff members this service is assigned to (see the Services page's
  // per-service "add-ons"/staff picker) — used to only show a staff member
  // the services they're actually set up to perform, instead of every
  // service the salon offers.
  staffIds: string[];
  /** Staff members' own prices for it (StaffService.priceCentsOverride). */
  staffPrices?: Record<string, number>;
}

function servicesForStaff(services: ServiceOption[], staffId: string): ServiceOption[] {
  if (!staffId) return services;
  return services.filter((s) => s.staffIds.includes(staffId));
}

/** The staff member's services, plus the booked one even when they aren't set up for it. */
function editServiceOptions(services: ServiceOption[], d: EditBookingDraft) {
  const own = servicesForStaff(services, d.staffId);
  const options = own.map((s) => ({ id: s.id, name: s.name, priceCents: (s.staffPrices?.[d.staffId] ?? s.priceCents) as number | null, currency: s.currency }));
  if (own.some((s) => s.id === d.serviceId)) return options;
  return [{ id: d.serviceId, name: services.find((s) => s.id === d.serviceId)?.name ?? d.serviceName, priceCents: null, currency: d.currency }, ...options];
}

/** Staff who do the service, plus the one who has the appointment now. Everyone when the
 * service is no longer on the list or nobody is set up for it. */
function staffForService<S extends { id: string }>(staff: S[], services: ServiceOption[], serviceId: string, currentStaffId: string): S[] {
  const ids = services.find((s) => s.id === serviceId)?.staffIds ?? [];
  if (!staff.some((s) => ids.includes(s.id))) return staff;
  return staff.filter((s) => ids.includes(s.id) || s.id === currentStaffId);
}

interface AddOnOption {
  id: string;
  name: string;
  priceCents: number;
  durationMin: number;
  // Main services this add-on can be tacked onto (see the Services page's
  // "Dịch vụ phụ" picker) — used to only show add-ons that actually apply to
  // whichever main service is currently selected.
  serviceIds: string[];
}

function addOnsForService(addOns: AddOnOption[], serviceId: string): AddOnOption[] {
  return addOns.filter((a) => a.serviceIds.includes(serviceId));
}

interface NewBookingDraft {
  startsAt: Date;
  endsAt: Date;
  staffId: string;
  serviceId: string;
  addOnIds: string[];
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  /** A customer picked from the search whose phone is hidden from this
   * person: the booking goes to them by id. Cleared when the name changes. */
  customerId?: string | null;
  customerNote: string;
  sendNotificationEmails: boolean;
  /** The owner's price for this booking (as typed); null = the usual price. */
  priceAmount?: string | null;
  /** Keep that price for this staff member and service from now on, at every branch. */
  applyPriceForward?: boolean;
}

/** A staff member's blocked personal time (lunch, leave…), from
 * /api/business/time-off. */
interface TimeOffBlock {
  id: string;
  staffId: string;
  staffName: string;
  kind: string | null;
  note: string | null;
  startsAt: string;
  endsAt: string;
  /** Warranty fixes: the customer (contact details null when hidden). */
  customerId?: string | null;
  customerName?: string | null;
  customerPhone?: string | null;
  customerEmail?: string | null;
  /** Time at another branch: the travel either side, already in the times. */
  travelMinutes?: number;
  /** Time at another branch: what it is there, its own times, and whether
   * the owner set this block's length here (ExternalBusyEditor). */
  sourceKey?: string;
  coreStartsAt?: string;
  coreEndsAt?: string;
  adjusted?: boolean;
}

interface TimeOffDraft {
  id: string;
  staffId: string;
  kind: PersonalTimeKind;
  startsAt: Date;
  endsAt: Date;
  note: string;
  /** Who a warranty fix is for. */
  customer: WarrantyCustomer;
}

/** A customer's bookings and warranty fixes in one list, newest first. */
function historyItems(d: CustomerDetail) {
  type Item =
    | { kind: "booking"; at: number; b: CustomerDetail["bookings"][number] }
    | { kind: "warranty"; at: number; w: NonNullable<CustomerDetail["warranties"]>[number] };
  const items: Item[] = [
    ...d.bookings.map((b) => ({ kind: "booking" as const, at: new Date(b.startsAt).getTime(), b })),
    ...(d.warranties ?? []).map((w) => ({ kind: "warranty" as const, at: new Date(w.startsAt).getTime(), w })),
  ];
  return items.sort((a, b) => b.at - a.at);
}

/** A warranty fix's customer, as the time-off API takes it. */
function warrantyBody(c: WarrantyCustomer) {
  return {
    customerId: c.customerId || undefined,
    customerName: c.name.trim() || undefined,
    customerPhone: c.phone.trim() || undefined,
    customerEmail: c.email.trim() || undefined,
  };
}

interface PendingReschedule {
  booking: CalendarBlock;
  newStartsAt: Date;
  newStaffId: string;
}

/** Multi-service visits (several blocks of one booking) — vi / en / fi. */
const GROUP_TEXT: Record<string, { of: (i: number, n: number) => string; title: string; one: string; all: (n: number) => string; hint: (n: number) => string; visit: (n: number) => string; tabs: string }> = {
  vi: {
    of: (i, n) => `${i}/${n}`,
    title: "Lịch này gồm nhiều dịch vụ",
    one: "Chỉ dời dịch vụ này",
    all: (n) => `Dời cả ${n} dịch vụ`,
    hint: (n) => `Một lần đặt gồm ${n} dịch vụ nối tiếp nhau — hủy là hủy cả nhóm.`,
    visit: (n) => `Khách này có ${n} lịch hẹn trong ngày — bấm bút chì để sửa từng lịch.`,
    tabs: "Các lịch hẹn của khách",
  },
  en: {
    of: (i, n) => `${i}/${n}`,
    title: "This booking has several services",
    one: "Move only this service",
    all: (n) => `Move all ${n} services`,
    hint: (n) => `One visit with ${n} services back-to-back — cancelling cancels them all.`,
    visit: (n) => `This customer has ${n} appointments that day — tap the pencil to edit each one.`,
    tabs: "The customer's appointments",
  },
  fi: {
    of: (i, n) => `${i}/${n}`,
    title: "Tässä varauksessa on useita palveluja",
    one: "Siirrä vain tämä palvelu",
    all: (n) => `Siirrä kaikki ${n} palvelua`,
    hint: (n) => `Yksi käynti, ${n} palvelua peräkkäin — peruminen peruu kaikki.`,
    visit: (n) => `Asiakkaalla on ${n} varausta samana päivänä — muokkaa niitä kynästä.`,
    tabs: "Asiakkaan varaukset",
  },
};

interface DayWindow {
  weekday: number;
  openMinute: number;
  closeMinute: number;
}

function blockKey(b: CalendarBlock) {
  return `${b.id}|${b.slotKey}`;
}

/** Splits blocks that overlap in time into side-by-side lanes, so two bookings
 * on the same chair both stay visible instead of covering each other. */
function laneLayout(blocks: CalendarBlock[]) {
  const ms = (iso: string) => new Date(iso).getTime();
  const sorted = [...blocks].sort(
    (a, b) => ms(a.startsAt) - ms(b.startsAt) || ms(b.endsAt) - ms(a.endsAt)
  );
  const result = new Map<string, { lane: number; lanes: number }>();
  let group: CalendarBlock[] = [];
  let groupEnd = -Infinity;

  const flush = () => {
    const laneEnds: number[] = [];
    const placed: [CalendarBlock, number][] = [];
    for (const b of group) {
      let lane = laneEnds.findIndex((end) => end <= ms(b.startsAt));
      if (lane === -1) {
        lane = laneEnds.length;
        laneEnds.push(ms(b.endsAt));
      } else {
        laneEnds[lane] = ms(b.endsAt);
      }
      placed.push([b, lane]);
    }
    for (const [b, lane] of placed) {
      result.set(blockKey(b), { lane, lanes: laneEnds.length });
    }
    group = [];
  };

  for (const b of sorted) {
    if (group.length > 0 && ms(b.startsAt) >= groupEnd) flush();
    group.push(b);
    groupEnd = Math.max(groupEnd, ms(b.endsAt));
  }
  flush();
  return result;
}

function formatMinuteOfDay(minute: number) {
  return `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`;
}

function OwnShiftBanner({ window, locale }: { window: DayWindow | null; locale: string }) {
  const vi = locale === "vi";
  const fi = locale === "fi";
  return (
    <div className="rounded-xl border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm font-medium text-teal-700">
      {window
        ? `${vi ? "Giờ làm việc của bạn hôm nay" : fi ? "Työaikasi tänään" : "Your working hours today"}: ${formatMinuteOfDay(window.openMinute)} – ${formatMinuteOfDay(window.closeMinute)}`
        : vi
          ? "Hôm nay bạn không có lịch làm việc."
          : fi ? "Sinulla ei ole työvuoroa tänään." : "You're not scheduled to work today."}
    </div>
  );
}

/** One person's own hours; tried twice. Null when they can't be read — never
 * an empty list, which would show them as working all the salon's hours. */
async function fetchStaffHours(staffId: string): Promise<StaffHourRow[] | null> {
  for (let i = 0; i < 2; i++) {
    if (i > 0) await new Promise((r) => setTimeout(r, 1500));
    const d = await fetch(`/api/business/staff/${staffId}/hours`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
    if (d) return d.hours ?? [];
  }
  return null;
}

export function BookingCalendar({
  staff,
  services,
  addOns,
  businessTimezone,
  locale,
  isOwner,
  viewerStaffId,
  canViewCustomerDetails = true,
  headerSlot,
  businessId,
  bookingColors = null,
  onlineColors = null,
  branchName = null,
}: {
  staff: StaffOption[];
  services: ServiceOption[];
  addOns: AddOnOption[];
  businessTimezone: string;
  locale: string;
  isOwner: boolean;
  viewerStaffId: string | null;
  /** False hides "Chi tiết khách hàng" (the owner turned it off for this staff member). */
  canViewCustomerDetails?: boolean;
  // When given, the timezone note + current date/range label are portaled
  // into this element instead of rendered inline — lets the parent put them
  // in the same row as the page title and the Calendar/List toggle, which
  // live outside this component, without lifting `view`/`anchorDate` state
  // up (both are used pervasively throughout this file).
  headerSlot?: HTMLElement | null;
  // The branch currently loaded into this page — used to tell whether a
  // customer-history visit belongs here (open its edit form in place) or at
  // another of the owner's branches (switch branches, then land back here).
  businessId: string;
  /** For owners with several branches: shown under the staff name when the
   * day view shows a single staff member, so the branch is easy to tell. */
  branchName?: string | null;
  /** Settings › Look: colours for live (confirmed / awaiting payment) bookings. */
  bookingColors?: { bg: string; text: string } | null;
  // The owner's colours for bookings customers made online (null = emerald).
  onlineColors?: { bg: string; text: string } | null;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations("business");
  const tDash = useTranslations("dashboard");
  const hd = HOURS_DIALOG[locale] ?? HOURS_DIALOG.en;
  const tStatus = useTranslations("booking.status");
  const tCancelReason = useTranslations("booking.cancelReason");
  const P = bookingProtectStrings(locale);
  const W = waitlistStrings(locale);
  const G = GROUP_TEXT[locale] ?? GROUP_TEXT.en;
  // After the salon cancels: "N on the wait list would want that time" (src/lib/waitlist.ts).
  const [waitlistPrompt, setWaitlistPrompt] = useState<{ bookingId: string; count: number; sent?: number; failed?: boolean } | null>(null);
  const [notifyingWaitlist, setNotifyingWaitlist] = useState(false);

  async function notifyWaitlist() {
    if (!waitlistPrompt) return;
    setNotifyingWaitlist(true);
    const res = await fetch("/api/business/waitlist/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ bookingId: waitlistPrompt.bookingId }),
    }).catch(() => null);
    setNotifyingWaitlist(false);
    if (res?.ok) {
      const { sent } = (await res.json()) as { sent: number };
      setWaitlistPrompt((p) => (p ? { ...p, sent } : p));
      setTimeout(() => setWaitlistPrompt(null), 4000);
    } else {
      setWaitlistPrompt((p) => (p ? { ...p, failed: true } : p));
    }
  }
  const dfLocale = locale === "vi" ? vi : locale === "fi" ? fi : undefined;
  const viewerTimezone = useViewerTimezone();
  const [view, setView] = useState<ViewMode>("day");
  const [anchorDate, setAnchorDate] = useState(() => {
    // ?day=2026-12-29: a link to one visit starts on that visit's day.
    const [, y, m, d] = /^(\d{4})-(\d{2})-(\d{2})$/.exec(searchParams.get("day") ?? "") ?? [];
    return y ? new Date(Number(y), Number(m) - 1, Number(d), 12) : toZonedTime(new Date(), businessTimezone);
  });
  // The booking a link pointed at: scrolled to and ringed once its day is on screen.
  const [focusBookingId, setFocusBookingId] = useState<string | null>(() => searchParams.get("open"));
  const [bookings, setBookings] = useState<CalendarBooking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeBooking, setActiveBooking] = useState<CalendarBooking | null>(null);
  const [showCancelPicker, setShowCancelPicker] = useState(false);
  // Why the open booking couldn't be cancelled; gone when another one opens.
  const [cancelError, setCancelError] = useState<string | null>(null);
  const activeBookingId = activeBooking?.id;
  useEffect(() => setCancelError(null), [activeBookingId]);
  // The edit form: one tab per appointment of the customer's visit.
  // `saved` is what each tab would have sent before any change.
  const [editTabs, setEditTabs] = useState<{ draft: EditBookingDraft; saved: string }[]>([]);
  const [editTab, setEditTab] = useState(0);
  const editBooking = editTabs[editTab]?.draft ?? null;
  /** Updates the open tab (the customer's details are the same in all of them); null closes the form. */
  function setEditBooking(next: EditBookingDraft | null) {
    if (!next) return setEditTabs([]);
    const { customerName, customerPhone, customerEmail } = next;
    setEditTabs((tabs) => tabs.map((t, i) => ({ ...t, draft: i === editTab ? next : { ...t.draft, customerName, customerPhone, customerEmail } })));
  }
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);
  const [ratingCustomer, setRatingCustomer] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [jumpingToBookingId, setJumpingToBookingId] = useState<string | null>(null);
  const [checkout, setCheckout] = useState<CheckoutDraft | null>(null);
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [checkoutDone, setCheckoutDone] = useState<CheckoutResult | null>(null);
  const [invoiceEmailInput, setInvoiceEmailInput] = useState("");
  const [sendingInvoiceEmail, setSendingInvoiceEmail] = useState(false);
  const [invoiceEmailSent, setInvoiceEmailSent] = useState(false);
  const [invoiceEmailPdfAttached, setInvoiceEmailPdfAttached] = useState(true);
  const [invoiceEmailError, setInvoiceEmailError] = useState<string | null>(null);
  const [showInvoiceQr, setShowInvoiceQr] = useState(false);
  const [resendingInvoiceId, setResendingInvoiceId] = useState<string | null>(null);
  const [resendInvoiceResult, setResendInvoiceResult] = useState<{ id: string; ok: boolean } | null>(null);
  const draggingId = useRef<string | null>(null);
  const [now, setNow] = useState(() => toZonedTime(new Date(), businessTimezone));
  const [newBooking, setNewBooking] = useState<NewBookingDraft | null>(null);
  const [creatingBooking, setCreatingBooking] = useState(false);
  const [newBookingError, setNewBookingError] = useState<string | null>(null);
  const [customerMatches, setCustomerMatches] = useState<CustomerMatch[]>([]);
  // The field being typed in: its text is searched and the list opens under it.
  const [matchField, setMatchField] = useState<"name" | "phone" | null>(null);
  const [timeOff, setTimeOff] = useState<TimeOffBlock[]>([]);
  // The owner changing how long a locked "at another branch" block lasts here.
  const [editExternal, setEditExternal] = useState<ExternalBusyBlock | null>(null);
  const [editTimeOff, setEditTimeOff] = useState<TimeOffDraft | null>(null);
  const [savingTimeOff, setSavingTimeOff] = useState(false);
  const [timeOffError, setTimeOffError] = useState<string | null>(null);
  const PT = personalTimeLabels(locale);
  const [pendingReschedule, setPendingReschedule] = useState<PendingReschedule | null>(null);
  // After a move: ask whether to email the customer their new time.
  const [notifyPrompt, setNotifyPrompt] = useState<{ bookingIds: string[]; customerName: string; startsAt: Date } | null>(null);
  const [notifyBusy, setNotifyBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  useEffect(() => {
    if (!notice) return;
    const id = setTimeout(() => setNotice(null), 3500);
    return () => clearTimeout(id);
  }, [notice]);

  async function sendRescheduleEmail() {
    if (!notifyPrompt) return;
    setNotifyBusy(true);
    let res: Response | null = null;
    for (const id of notifyPrompt.bookingIds) {
      res = await fetch(`/api/business/bookings/${id}/notify-reschedule`, { method: "POST" }).catch(() => null);
      if (!res?.ok) break;
    }
    setNotifyBusy(false);
    setNotifyPrompt(null);
    setNotice(
      res?.ok
        ? locale === "vi"
          ? "Đã gửi email báo giờ mới cho khách"
          : locale === "fi" ? "Asiakkaalle on lähetetty sähköpostilla uusi aika" : "The customer has been emailed the new time"
        : locale === "vi"
          ? "Không gửi được email, thử lại sau"
          : locale === "fi" ? "Sähköpostin lähetys epäonnistui, yritä myöhemmin uudelleen" : "Couldn't send the email, please try again"
    );
  }
  const [reschedulingBusy, setReschedulingBusy] = useState(false);
  const [customerDetail, setCustomerDetail] = useState<CustomerDetail | null>(null);
  const [loadingCustomerDetail, setLoadingCustomerDetail] = useState(false);
  const [businessHours, setBusinessHours] = useState<DayWindow[]>([]);
  // Hours may have been changed in another tab: read them again when the
  // owner comes back to this one.
  const [hoursRefresh, setHoursRefresh] = useState(0);
  useEffect(() => {
    const onShow = () => document.visibilityState === "visible" && setHoursRefresh((n) => n + 1);
    document.addEventListener("visibilitychange", onShow);
    return () => document.removeEventListener("visibilitychange", onShow);
  }, []);
  const [staffHoursMap, setStaffHoursMap] = useState<Map<string, StaffHourRow[]>>(new Map());
  const [resizing, setResizing] = useState<{ staffId: string; edge: "open" | "close" } | null>(null);
  const [pendingHoursChange, setPendingHoursChange] = useState<{
    staffId: string;
    edge: "open" | "close";
    newMinute: number;
  } | null>(null);
  const [resizePreview, setResizePreview] = useState<number | null>(null);
  const longPress = useRef<{ timer: ReturnType<typeof setTimeout>; x: number; y: number } | null>(null);
  const lastPointerWasTouch = useRef(false);
  const [pressMarker, setPressMarker] = useState<{ key: string; top: number } | null>(null);
  useEffect(() => () => {
    if (longPress.current) clearTimeout(longPress.current.timer);
  }, []);
  const resizePreviewRef = useRef<number | null>(null);
  const dayColumnRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  // Header and body each have their own horizontal scroller (see the comment
  // above the day/week grid markup for why they're split apart); this keeps
  // the header's columns aligned with the body's as the owner scrolls sideways.
  const headerScrollRef = useRef<HTMLDivElement | null>(null);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  const syncHeaderScroll = () => {
    if (headerScrollRef.current && bodyScrollRef.current) {
      headerScrollRef.current.scrollLeft = bodyScrollRef.current.scrollLeft;
    }
  };
  const [hiddenStaffIds, setHiddenStaffIds] = useState<Set<string>>(new Set());
  const [pickingDate, setPickingDate] = useState(false);

  function toggleStaffVisible(staffId: string) {
    setHiddenStaffIds((prev) => {
      const next = new Set(prev);
      if (next.has(staffId)) next.delete(staffId);
      else next.add(staffId);
      return next;
    });
  }

  function toggleAllStaffVisible() {
    setHiddenStaffIds((prev) => (prev.size > 0 ? new Set() : new Set(staff.map((s) => s.id))));
  }

  const visibleStaff = useMemo(
    () => staff.filter((s) => !hiddenStaffIds.has(s.id)),
    [staff, hiddenStaffIds]
  );

  // Staff may see colleagues' bookings, but only act on — and add to — their
  // own column. The server enforces the same (bookingActionScope).
  const canActOn = (staffId: string | null | undefined) => isOwner || (!!viewerStaffId && staffId === viewerStaffId);
  const pickableStaff = isOwner ? staff : staff.filter((s) => s.id === viewerStaffId);

  // The staff picker applies to every view: with some staff hidden, the week
  // and month show only the chosen people's bookings and blocked time
  // (unassigned bookings too are left out then).
  const staffFiltered = staff.length > 1 && hiddenStaffIds.size > 0;
  const shownStaff = (staffId: string | null | undefined) => !staffFiltered || (!!staffId && !hiddenStaffIds.has(staffId));

  // A staff member who may see the whole calendar still opens it on their own
  // column only; "Show all" brings the others in for this visit.
  const ownColumnFirst = !isOwner && !!viewerStaffId && staff.length > 1 && staff.some((s) => s.id === viewerStaffId);

  // Remembered per branch on this device, so the same people show next time.
  const hiddenKey = `varaaai_calendar_hidden_${businessId}`;
  const hiddenLoaded = useRef(false);
  useEffect(() => {
    if (ownColumnFirst) {
      setHiddenStaffIds(new Set(staff.filter((s) => s.id !== viewerStaffId).map((s) => s.id)));
      return;
    }
    try {
      const saved: string[] = JSON.parse(localStorage.getItem(hiddenKey) ?? "[]");
      const known = new Set(staff.map((s) => s.id));
      const keep = saved.filter((id) => known.has(id));
      // Never restore a state that hides everyone.
      if (keep.length > 0 && keep.length < staff.length) setHiddenStaffIds(new Set(keep));
    } catch {}
    hiddenLoaded.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hiddenKey, ownColumnFirst]);
  useEffect(() => {
    if (!hiddenLoaded.current) return;
    try {
      localStorage.setItem(hiddenKey, JSON.stringify([...hiddenStaffIds]));
    } catch {}
  }, [hiddenKey, hiddenStaffIds]);

  useEffect(() => {
    const interval = setInterval(() => setNow(toZonedTime(new Date(), businessTimezone)), 60_000);
    return () => clearInterval(interval);
  }, [businessTimezone]);

  // Working-hours drag-to-resize (see the resize handles in the day view
  // below) is an owner-only affordance — staff aren't allowed to edit each
  // other's schedules from the calendar.
  useEffect(() => {
    if (!isOwner) return;
    fetch("/api/business/hours")
      .then((r) => (r.ok ? r.json() : { hours: [] }))
      .then((d) => setBusinessHours(d.hours ?? []))
      .catch(() => setBusinessHours([]));
  }, [isOwner]);

  // A staff member sees working hours on the columns they can view (their own,
  // or everyone's when they may see the whole calendar), read-only.
  const [ownHoursLoaded, setOwnHoursLoaded] = useState(false);
  useEffect(() => {
    if (isOwner || !viewerStaffId) return;
    Promise.all([
      fetch("/api/business/hours")
        .then((r) => (r.ok ? r.json() : { hours: [] }))
        .then((d) => setBusinessHours(d.hours ?? []))
        .catch(() => setBusinessHours([])),
      ...staff.map((s) => fetchStaffHours(s.id).then((h) => [s.id, h] as const)),
    ]).then((results) => {
      const entries = results.slice(1) as (readonly [string, StaffHourRow[] | null])[];
      setStaffHoursMap(new Map(entries.filter((e): e is [string, StaffHourRow[]] => e[1] !== null)));
      setOwnHoursLoaded(true);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOwner, viewerStaffId, staff.map((s) => s.id).join(",")]);

  useEffect(() => {
    if (!isOwner || staff.length === 0) return;
    // Each column gets its hours as soon as they arrive; one that can't be
    // read keeps what it showed before.
    let alive = true;
    for (const s of staff) {
      fetchStaffHours(s.id).then((h) => {
        if (alive && h) setStaffHoursMap((prev) => new Map(prev).set(s.id, h));
      });
    }
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOwner, staff.map((s) => s.id).join(","), hoursRefresh]);

  const staffColor = useMemo(() => {
    const map = new Map<string, string>();
    staff.forEach((s, i) => map.set(s.id, STAFF_DOT_COLORS[i % STAFF_DOT_COLORS.length]));
    return map;
  }, [staff]);

  const { rangeStart, rangeEnd, gridStart, gridEnd } = useMemo(() => {
    if (view === "day") {
      return { rangeStart: anchorDate, rangeEnd: anchorDate, gridStart: anchorDate, gridEnd: anchorDate };
    }
    if (view === "week") {
      const s = startOfWeek(anchorDate, { weekStartsOn: 1 });
      const e = endOfWeek(anchorDate, { weekStartsOn: 1 });
      return { rangeStart: s, rangeEnd: e, gridStart: s, gridEnd: e };
    }
    const monthStart = startOfMonth(anchorDate);
    const monthEnd = endOfMonth(anchorDate);
    const gs = startOfWeek(monthStart, { weekStartsOn: 1 });
    const ge = endOfWeek(monthEnd, { weekStartsOn: 1 });
    return { rangeStart: gs, rangeEnd: ge, gridStart: gs, gridEnd: ge };
  }, [anchorDate, view]);

  const fromStr = format(rangeStart, "yyyy-MM-dd");
  const toStr = format(rangeEnd, "yyyy-MM-dd");

  function reloadBookings() {
    setLoading(true);
    fetch(`/api/business/time-off?from=${fromStr}&to=${toStr}`)
      .then((r) => (r.ok ? r.json() : { timeOff: [] }))
      .then((data) => setTimeOff(data.timeOff ?? []))
      .catch(() => setTimeOff([]));
    return fetch(`/api/business/bookings/calendar?from=${fromStr}&to=${toStr}`)
      .then((r) => r.json())
      .then((data) => setBookings(data.bookings ?? []))
      .catch(() => setBookings([]))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    reloadBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fromStr, toStr]);

  // Loyalty cards of the customers on screen — the owner's eyes only: staff
  // never ask, and the API refuses them. The month view shows no single booking.
  const L = bookingLoyaltyStrings(locale);
  const loyalty = useBookingLoyalty(
    isOwner,
    [...(view === "month" ? [] : bookings.map((b) => b.customerId)), ...(activeBooking ? [activeBooking.customerId] : [])],
    bookings
  );

  function minutesFromMidnight(iso: string) {
    const d = toZonedTime(new Date(iso), businessTimezone);
    return d.getHours() * 60 + d.getMinutes();
  }

  // Every service of every booking becomes its own block, placed by its own
  // time and staff — so a multi-service booking can show its services in
  // different columns and be moved one at a time.
  const calendarBlocks = useMemo<CalendarBlock[]>(
    () =>
      bookings.flatMap((b) =>
        (b.slots ?? []).map((sl) => ({
          ...b,
          slotKey: sl.key,
          serviceName: sl.name,
          startsAt: sl.startsAt,
          endsAt: sl.endsAt,
          staffId: sl.staffId,
          staffName: sl.staffName,
        }))
      ),
    [bookings]
  );

  // Which appointments belong to one customer's visit: several services in one
  // booking, or several bookings the same day. Only visits with two or more.
  const visitOf = useMemo(() => {
    const visits = new Map<string, CalendarBlock[]>();
    for (const b of calendarBlocks) {
      const id = `${b.customerId}|${formatInTimeZone(b.startsAt, businessTimezone, "yyyy-MM-dd")}`;
      visits.set(id, [...(visits.get(id) ?? []), b]);
    }
    const of = new Map<string, { id: string; i: number; n: number }>();
    for (const [id, blocks] of visits) {
      if (blocks.length < 2) continue;
      blocks.sort((x, y) => x.startsAt.localeCompare(y.startsAt));
      blocks.forEach((b, i) => of.set(blockKey(b), { id, i: i + 1, n: blocks.length }));
    }
    return of;
  }, [calendarBlocks, businessTimezone]);

  function bookingsOnDay(day: Date) {
    return calendarBlocks.filter((b) => shownStaff(b.staffId) && isSameDay(toZonedTime(new Date(b.startsAt), businessTimezone), day));
  }

  // Personal time touching this day, clipped to it — a sick leave can run
  // over several days.
  function timeOffOnDay(day: Date) {
    const start = fromZonedTime(format(day, "yyyy-MM-dd"), businessTimezone).getTime();
    const end = start + 86_400_000;
    return timeOff
      .filter((t) => shownStaff(t.staffId) && new Date(t.startsAt).getTime() < end && new Date(t.endsAt).getTime() > start)
      .map((t) => ({ ...t, from: Math.max(new Date(t.startsAt).getTime(), start), to: Math.min(new Date(t.endsAt).getTime(), end) }));
  }

  // The staff member's shifts for the given day, earliest first — from their
  // own schedule if they have one, else the business's own hours. An empty
  // window at midnight is how a fully closed week is stored: no shift.
  function getStaffWindows(staffId: string, date: Date): DayWindow[] {
    const period = activeStaffPeriod(
      groupStaffHours(staffHoursMap.get(staffId) ?? []),
      format(date, "yyyy-MM-dd")
    );
    const weekday = date.getDay();
    return (period ? period.windows : businessHours)
      .filter((r) => r.weekday === weekday && r.closeMinute > 0)
      .sort((a, b) => a.openMinute - b.openMinute);
  }

  // The first shift, which is what the two drag handles change.
  function getStaffWindow(staffId: string, date: Date): DayWindow | null {
    return getStaffWindows(staffId, date)[0] ?? null;
  }

  // The parts of a day (in px on the grid) when none of these people work.
  function offHours(staffIds: string[], date: Date, edited?: DayWindow): { top: number; height: number }[] {
    const windows = staffIds
      .flatMap((id) => (edited ? [edited, ...getStaffWindows(id, date).slice(1)] : getStaffWindows(id, date)))
      .filter((w) => w.closeMinute > w.openMinute)
      .sort((a, b) => a.openMinute - b.openMinute);
    const gaps: { top: number; height: number }[] = [];
    const end = endHour * 60;
    let at = startHour * 60;
    const add = (a: number, b: number) => {
      if (b > a) gaps.push({ top: ((a - startHour * 60) / 60) * HOUR_HEIGHT, height: ((b - a) / 60) * HOUR_HEIGHT });
    };
    for (const w of windows) {
      add(at, Math.min(w.openMinute, end));
      at = Math.max(at, w.closeMinute);
    }
    add(at, end);
    return gaps;
  }

  async function reloadStaffHours(staffId: string) {
    const r = await fetch(`/api/business/staff/${staffId}/hours`);
    if (!r.ok) return;
    const d = await r.json();
    setStaffHoursMap((prev) => new Map(prev).set(staffId, d.hours ?? []));
  }

  async function commitStaffHoursResize(staffId: string, edge: "open" | "close", newMinute: number, branches: string[] = []) {
    const todayWeekday = anchorDate.getDay();
    const current = getStaffWindow(staffId, anchorDate) ?? {
      weekday: todayWeekday,
      openMinute: DEFAULT_START_HOUR * 60,
      closeMinute: DEFAULT_END_HOUR * 60,
    };
    const updated: DayWindow = {
      weekday: todayWeekday,
      openMinute: edge === "open" ? newMinute : current.openMinute,
      closeMinute: edge === "close" ? newMinute : current.closeMinute,
    };
    // Equal edges are allowed: an empty window, so nobody can book that day.
    if (updated.openMinute > updated.closeMinute) return;

    // Dragging changes this date only: a one-day schedule (validFrom =
    // validUntil = this day) that wins over the weekly one for that date
    // (activeStaffPeriod), so next week's same weekday keeps its hours.
    // Dragging again on a day that already has one edits it in place.
    const day = format(anchorDate, "yyyy-MM-dd");
    const period = activeStaffPeriod(groupStaffHours(staffHoursMap.get(staffId) ?? []), day);
    const baseWindows = (period ? period.windows : businessHours).filter((r) => r.weekday === todayWeekday);
    // Only the dragged window changes; a second shift that day is kept.
    const newWindows = [
      ...baseWindows.filter((r) => !(r.openMinute === current.openMinute && r.closeMinute === current.closeMinute)),
      updated,
    ];
    const from = day;
    const until = day;

    await fetch(`/api/business/staff/${staffId}/hours`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        until,
        oldFrom: from,
        oldUntil: until,
        hours: newWindows.map(({ weekday, openMinute, closeMinute }) => ({ weekday, openMinute, closeMinute })),
        // The other branches the owner ticked in the dialog (none by default).
        branches,
      }),
    });
    await reloadStaffHours(staffId);
  }

  async function confirmPendingHoursChange() {
    if (!pendingHoursChange) return;
    await commitStaffHoursResize(
      pendingHoursChange.staffId,
      pendingHoursChange.edge,
      pendingHoursChange.newMinute,
      hoursBranchPick
    );
    setPendingHoursChange(null);
    setResizePreview(null);
  }

  // The dialog's list: the person's other branches, none ticked by default.
  const [hoursBranches, setHoursBranches] = useState<{ id: string; name: string }[]>([]);
  const [hoursBranchPick, setHoursBranchPick] = useState<string[]>([]);
  const pendingStaffId = pendingHoursChange?.staffId;
  useEffect(() => {
    setHoursBranches([]);
    setHoursBranchPick([]);
    if (!pendingStaffId || !isOwner) return;
    let alive = true;
    fetch(`/api/business/staff/${pendingStaffId}/branches`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { branches?: { id: string; name: string; on: boolean }[] } | null) => {
        if (alive && d?.branches) setHoursBranches(d.branches.filter((b) => b.on).map((b) => ({ id: b.id, name: b.name })));
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [pendingStaffId, isOwner]);

  function cancelPendingHoursChange() {
    setPendingHoursChange(null);
    setResizePreview(null);
  }

  // Pointer events (not mouse events) so the same drag works with a finger on
  // a phone or tablet as well as with a mouse.
  function startResize(staffId: string, edge: "open" | "close", e: React.PointerEvent) {
    e.preventDefault();
    e.stopPropagation();
    setResizing({ staffId, edge });
  }

  useEffect(() => {
    if (!resizing) return;
    function onMove(e: PointerEvent) {
      const col = dayColumnRefs.current.get(resizing!.staffId);
      if (!col) return;
      const rect = col.getBoundingClientRect();
      const offsetY = e.clientY - rect.top;
      let minute = startHour * 60 + (offsetY / HOUR_HEIGHT) * 60;
      minute = Math.max(
        startHour * 60,
        Math.min(endHour * 60, Math.round(minute / DRAG_SNAP_MIN) * DRAG_SNAP_MIN)
      );
      // Each edge stops at the other one — they can meet, never cross.
      const win = getStaffWindow(resizing!.staffId, anchorDate);
      if (win) {
        minute = resizing!.edge === "open" ? Math.min(minute, win.closeMinute) : Math.max(minute, win.openMinute);
      }
      resizePreviewRef.current = minute;
      setResizePreview(minute);
    }
    function onUp() {
      const { staffId, edge } = resizing!;
      const minute = resizePreviewRef.current;
      resizePreviewRef.current = null;

      // Don't commit yet — show the same "are you sure" confirmation Timma
      // shows before actually moving a shift boundary. `resizePreview` is
      // deliberately left set (not cleared here) so the bar stays drawn at
      // the dropped position while the dialog is open; it's the rendering
      // below that decides whether to trust it, based on pendingHoursChange.
      if (minute !== null) {
        const todayWeekday = anchorDate.getDay();
        const current = getStaffWindow(staffId, anchorDate) ?? {
          weekday: todayWeekday,
          openMinute: DEFAULT_START_HOUR * 60,
          closeMinute: DEFAULT_END_HOUR * 60,
        };
        const openMinute = edge === "open" ? minute : current.openMinute;
        const closeMinute = edge === "close" ? minute : current.closeMinute;
        if (openMinute <= closeMinute) {
          setPendingHoursChange({ staffId, edge, newMinute: minute });
          setResizing(null);
          return;
        }
      }
      setResizePreview(null);
      setResizing(null);
    }
    function onCancel() {
      resizePreviewRef.current = null;
      setResizePreview(null);
      setResizing(null);
    }
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resizing]);

  function navigate(dir: -1 | 1) {
    setAnchorDate((d) =>
      view === "day" ? addDays(d, dir) : view === "week" ? addWeeks(d, dir) : addMonths(d, dir)
    );
  }

  async function updateStatus(id: string, status: string, cancelReason?: string) {
    setUpdating(true);
    setCancelError(null);
    const res = await fetch(`/api/business/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, cancelReason }),
    });
    if (!res.ok) {
      const { error } = (await res.json().catch(() => ({}))) as { error?: unknown };
      setUpdating(false);
      setShowCancelPicker(false);
      setCancelError(
        error === "INCOME_APPROVED"
          ? locale === "vi" ? "Chưa xoá được: báo cáo thu nhập của lịch này đã được duyệt. Hãy bỏ duyệt báo cáo trước." : locale === "fi" ? "Varausta ei voi poistaa: sen tuloraportti on hyväksytty. Peru hyväksyntä ensin." : "Can't remove it: this booking's income report is approved. Take the approval back first."
          : error === "INVOICED"
            ? locale === "vi" ? "Không xoá được: lịch này đã thanh toán và có hoá đơn." : locale === "fi" ? "Varausta ei voi poistaa: se on maksettu ja siitä on lasku." : "Can't remove it: this booking has been paid and has an invoice."
            : locale === "vi" ? "Chưa lưu được, vui lòng thử lại." : locale === "fi" ? "Tallennus epäonnistui, yritä uudelleen." : "Couldn't save, please try again."
      );
      return;
    }
    if (status === "CANCELLED") {
      const { waitlistMatches } = (await res.json().catch(() => ({}))) as { waitlistMatches?: number };
      if (waitlistMatches) setWaitlistPrompt({ bookingId: id, count: waitlistMatches });
    }
    // A cancelled or no-show booking should disappear immediately — the
    // calendar API excludes both, so drop it from local state the same way
    // rather than leaving a stale block on the grid.
    setBookings((prev) =>
      status === "CANCELLED" || status === "NO_SHOW"
        ? prev.filter((b) => b.id !== id)
        : prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
    setUpdating(false);
    setActiveBooking(null);
    setShowCancelPicker(false);
  }

  // No-show protection: the salon's decision on a booking awaiting approval,
  // or noting that the customer confirmed by phone.
  async function decideApproval(id: string, approval: "approve" | "decline") {
    setUpdating(true);
    await fetch(`/api/business/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approval }),
    });
    setUpdating(false);
    setActiveBooking(null);
    await reloadBookings();
  }
  async function markCustomerConfirmed(id: string) {
    setUpdating(true);
    await fetch(`/api/business/bookings/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ customerConfirmed: true }),
    });
    setUpdating(false);
    const at = new Date().toISOString();
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, confirmedAt: at } : b)));
    setActiveBooking((prev) => (prev && prev.id === id ? { ...prev, confirmedAt: at } : prev));
  }

  // Rating a customer never depends on the booking's status — only on its
  // appointment time having actually passed (see gating in the panel below)
  // — so this never touches `status`, unlike updateStatus above.
  async function rateCustomer(id: string, rating: number) {
    setRatingCustomer(true);
    const res = await fetch(`/api/business/bookings/${id}/customer-review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ rating }),
    });
    setRatingCustomer(false);
    if (!res.ok) return;
    const { review } = (await res.json()) as { review: { id: string; status: string } };
    const patch = { customerReviewRating: rating, customerReviewId: review.id, customerReviewStatus: review.status };
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, ...patch } : b)));
    setActiveBooking((prev) => (prev && prev.id === id ? { ...prev, ...patch } : prev));
  }

  // The owner approves a staff member's rating (the customer is emailed
  // then) or turns it down (it's dropped and the booking can be rated again).
  async function decideCustomerReview(bookingId: string, reviewId: string, approve: boolean) {
    setRatingCustomer(true);
    const res = await fetch(`/api/business/customer-reviews/${reviewId}`, { method: approve ? "PATCH" : "DELETE" });
    setRatingCustomer(false);
    if (!res.ok) return;
    applyReviewDecision(bookingId, approve);
    window.dispatchEvent(
      new CustomEvent<CustomerReviewEventDetail>(CUSTOMER_REVIEW_EVENT, { detail: { bookingId, approved: approve } })
    );
  }

  function applyReviewDecision(bookingId: string, approve: boolean) {
    const patch = approve
      ? { customerReviewStatus: "APPROVED" }
      : { customerReviewRating: null, customerReviewNote: null, customerReviewId: null, customerReviewStatus: null };
    setBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, ...patch } : b)));
    setActiveBooking((prev) => (prev && prev.id === bookingId ? { ...prev, ...patch } : prev));
  }

  // Decisions made in the owner's pending-ratings list above the calendar.
  useEffect(() => {
    const onDecision = (e: Event) => {
      const d = (e as CustomEvent<CustomerReviewEventDetail>).detail;
      if (d) applyReviewDecision(d.bookingId, d.approved);
    };
    window.addEventListener(CUSTOMER_REVIEW_EVENT, onDecision);
    return () => window.removeEventListener(CUSTOMER_REVIEW_EVENT, onDecision);
  }, []);

  function startEditBooking(booking: CalendarBooking & { slotKey?: string }) {
    setEditError(null);
    const day = (iso: string) => formatInTimeZone(iso, businessTimezone, "yyyy-MM-dd");
    // The booking itself plus the customer's other bookings that day.
    const visit = [
      booking,
      ...bookings.filter((b) => b.id !== booking.id && b.customerId === booking.customerId && day(b.startsAt) === day(booking.startsAt)),
    ];
    const drafts = visit
      .flatMap((b) =>
        b.slots.map((sl): EditBookingDraft => {
          const single = b.slots.length === 1;
          const discount = b.price?.edit;
          const withAddOns = sl.kind === "primary" ? b.addOns.reduce((sum, x) => sum + x.priceCents, 0) : 0;
          return {
            bookingId: b.id,
            slotKey: single ? undefined : sl.key,
            serviceName: sl.name,
            customerHasEmail: b.customerHasEmail,
            startsAt: new Date(sl.startsAt),
            endsAt: new Date(sl.endsAt),
            staffId: sl.staffId ?? (single ? (staff[0]?.id ?? "") : ""),
            serviceId: sl.serviceId ?? "",
            addOnIds: sl.kind === "primary" ? b.addOnIds : [],
            priceAmount: String(fromSmallestUnit(discount?.slots[sl.key]?.list ?? (single ? b.priceCents : sl.priceCents + withAddOns), b.currency)),
            discount: discount?.slots[sl.key] ? discount : null,
            currency: b.currency,
            customerNote: sl.note ?? "",
            customerName: booking.customerName,
            customerPhone: booking.customerPhone ?? "",
            customerEmail: booking.customerEmail ?? "",
          };
        })
      )
      .filter((d) => canActOn(d.staffId))
      .sort((x, y) => x.startsAt.getTime() - y.startsAt.getTime());
    const open = drafts.findIndex((d) => d.bookingId === booking.id && (!booking.slotKey || !d.slotKey || d.slotKey === booking.slotKey));
    setEditTabs(drafts.map((draft) => ({ draft, saved: editPayload(draft) })));
    setEditTab(Math.max(0, open));
  }

  // Opens a booking straight into its own edit form from a customer's visit
  // history — same branch jumps there in place; a visit at another of the
  // owner's branches switches the active branch first, then lands back on
  // this page with `?edit=` so the effect below picks it back up.
  // `how` "open" shows the visit in the calendar on its own day instead.
  async function openBookingFromHistory(visit: CustomerDetail["bookings"][number], how: "open" | "edit") {
    const { id: bookingId, businessId: bookingBusinessId } = visit;
    setJumpingToBookingId(bookingId);
    try {
      if (bookingBusinessId !== businessId) {
        await fetch("/api/business/switch", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ businessId: bookingBusinessId }),
        });
        window.location.href = `${getPathname({ href: "/business/dashboard/bookings", locale })}?${how}=${bookingId}&day=${formatInTimeZone(visit.startsAt, visit.timezone, "yyyy-MM-dd")}`;
        return;
      }
      const res = await fetch(`/api/business/bookings/${bookingId}`);
      if (!res.ok) return;
      const data: CalendarBooking = await res.json();
      setActiveBooking(null);
      setEditTimeOff(null);
      setCustomerDetail(null);
      if (how === "open") showOnItsDay(data);
      else if (data.status === "CANCELLED") setActiveBooking(data);
      else startEditBooking(data);
    } finally {
      setJumpingToBookingId(null);
    }
  }

  /** The day view on this booking's day, with the booking ringed. Cancelled and
   * no-show ones aren't drawn on the grid, so their details open instead. */
  function showOnItsDay(b: CalendarBooking) {
    setView("day");
    setAnchorDate(toZonedTime(new Date(b.startsAt), businessTimezone));
    if (b.status === "CANCELLED" || b.status === "NO_SHOW") setActiveBooking(b);
    else setFocusBookingId(b.id);
  }

  // Once the linked booking is on the grid: bring it into view, and let the ring fade out after a while.
  useEffect(() => {
    if (!focusBookingId || !bookings.some((b) => b.id === focusBookingId)) return;
    const raf = requestAnimationFrame(() =>
      document.querySelector(`[data-booking="${CSS.escape(focusBookingId)}"]`)?.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" })
    );
    const timer = setTimeout(() => setFocusBookingId(null), 9000);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [focusBookingId, bookings]);

  // Lands here after `openBookingFromHistory` switched branches — picks the
  // booking back up on this (now active) branch and opens it the same way,
  // then drops the query param so a refresh doesn't reopen it.
  useEffect(() => {
    const openId = searchParams.get("open");
    const editId = searchParams.get("edit") ?? openId;
    if (!editId) return;
    (async () => {
      const res = await fetch(`/api/business/bookings/${editId}`);
      if (res.ok) {
        const data: CalendarBooking = await res.json();
        if (openId) {
          showOnItsDay(data);
        } else if (data.status === "CANCELLED") {
          setActiveBooking(data);
        } else {
          startEditBooking(data);
        }
      }
      router.replace("/business/dashboard/bookings");
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function openCheckout(booking: CalendarBooking) {
    setCheckoutError(null);
    setCheckoutDone(null);
    setCheckout({
      bookingId: booking.id,
      currency: booking.currency,
      lines: [
        ...booking.slots.map((sl) => ({
          name: sl.name,
          qty: 1,
          unitPriceAmount: String(fromSmallestUnit(sl.priceCents, booking.currency)),
        })),
        ...booking.addOns.map((a) => ({
          name: a.name,
          qty: 1,
          unitPriceAmount: String(fromSmallestUnit(a.priceCents, booking.currency)),
        })),
      ],
      paymentMethod: "CASH",
      giftCardCode: "",
      note: "",
    });
  }

  async function submitCheckout() {
    if (!checkout) return;
    setCheckingOut(true);
    setCheckoutError(null);
    const res = await fetch("/api/business/invoices", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        bookingId: checkout.bookingId,
        lines: checkout.lines.map((l) => ({
          name: l.name,
          qty: l.qty,
          unitPriceCents: toSmallestUnit(Number(l.unitPriceAmount) || 0, checkout.currency),
        })),
        paymentMethod: checkout.paymentMethod,
        giftCardCode: checkout.paymentMethod === "GIFT_CARD" ? checkout.giftCardCode.trim() : undefined,
        note: checkout.note.trim() || undefined,
      }),
    });
    const data = await res.json();
    setCheckingOut(false);
    if (!res.ok) {
      setCheckoutError(
        data.error === "NEEDS_INVOICE_SETTINGS"
          ? locale === "vi"
            ? "Cần điền thông tin xuất hóa đơn ở trang Cài đặt trước."
            : locale === "fi" ? "Täytä ensin laskutustiedot Asetukset-sivulla." : "Fill in the invoice details on the Settings page first."
          : data.error === "GIFT_CARD_CODE_REQUIRED"
            ? locale === "vi"
              ? "Nhập mã thẻ quà tặng."
              : locale === "fi" ? "Syötä lahjakortin koodi." : "Enter the gift card code."
            : typeof data.error === "string" && data.error.startsWith("GIFT_CARD_")
              ? locale === "vi"
                ? "Thẻ quà tặng không hợp lệ hoặc đã dùng hết."
                : locale === "fi" ? "Lahjakortti ei kelpaa tai sen käyttökerrat ovat loppuneet." : "That gift card isn't valid or has no uses left."
              : locale === "vi"
                ? "Có lỗi xảy ra, vui lòng thử lại."
                : locale === "fi" ? "Jokin meni pieleen – yritä uudelleen." : "Something went wrong — please try again."
      );
      return;
    }
    setBookings((prev) => prev.map((b) => (b.id === checkout.bookingId ? { ...b, status: "COMPLETED" } : b)));
    // A walk-in placeholder address (see booking-service.ts) isn't a real
    // inbox — leave the field blank rather than prefill something that'll
    // just bounce.
    const customerEmail = activeBooking?.customerEmail ?? "";
    setInvoiceEmailInput(customerEmail.includes("@walkin.") ? "" : customerEmail);
    setSendingInvoiceEmail(false);
    setInvoiceEmailSent(false);
    setInvoiceEmailError(null);
    setShowInvoiceQr(false);
    setActiveBooking(null);
    setCheckoutDone(data);
  }

  async function sendInvoiceEmail() {
    if (!checkoutDone || !invoiceEmailInput.trim()) return;
    setSendingInvoiceEmail(true);
    setInvoiceEmailError(null);
    setInvoiceEmailSent(false);
    const res = await fetch(`/api/business/invoices/${checkoutDone.id}/email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: invoiceEmailInput.trim() }),
    });
    setSendingInvoiceEmail(false);
    if (res.ok) {
      const data = await res.json().catch(() => null);
      setInvoiceEmailPdfAttached(data?.pdfAttached !== false);
      setInvoiceEmailSent(true);
      return;
    }
    const data = await res.json().catch(() => null);
    setInvoiceEmailError(
      data?.error === "SEND_FAILED"
        ? locale === "vi"
          ? "Máy chủ gửi email đang gặp sự cố, vui lòng thử lại sau."
          : locale === "fi" ? "Sähköpostipalvelimessa oli ongelma – yritä hetken kuluttua uudelleen." : "The mail server had a problem — please try again shortly."
        : locale === "vi"
          ? "Không gửi được email, vui lòng thử lại."
          : locale === "fi" ? "Sähköpostin lähetys epäonnistui – yritä uudelleen." : "Couldn't send the email — please try again."
    );
  }

  // Resends a past visit's already-issued invoice from the "Chi tiết khách
  // hàng" history — one click, to the customer's own email already on file
  // (not asked again), same /email endpoint the checkout panel uses.
  async function resendInvoice(invoiceId: string, email: string) {
    setResendingInvoiceId(invoiceId);
    setResendInvoiceResult(null);
    const res = await fetch(`/api/business/invoices/${invoiceId}/email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    setResendingInvoiceId(null);
    setResendInvoiceResult({ id: invoiceId, ok: res.ok });
  }

  // Ticking/unticking an add-on nudges both the price and end time by
  // exactly that add-on's own amount — a delta on top of whatever's already
  // there, rather than recomputing from scratch, so it doesn't clobber a
  // price the salon already hand-adjusted for some other reason.
  function toggleEditBookingAddOn(addOn: AddOnOption) {
    if (!editBooking) return;
    const adding = !editBooking.addOnIds.includes(addOn.id);
    const nextIds = adding
      ? [...editBooking.addOnIds, addOn.id]
      : editBooking.addOnIds.filter((id) => id !== addOn.id);
    const deltaMin = adding ? addOn.durationMin : -addOn.durationMin;
    const deltaAmount = fromSmallestUnit(adding ? addOn.priceCents : -addOn.priceCents, editBooking.currency);
    setEditBooking({
      ...editBooking,
      addOnIds: nextIds,
      endsAt: addMinutes(editBooking.endsAt, deltaMin),
      priceAmount: String((Number(editBooking.priceAmount) || 0) + deltaAmount),
    });
  }

  function toggleNewBookingAddOn(addOn: AddOnOption) {
    if (!newBooking) return;
    const adding = !newBooking.addOnIds.includes(addOn.id);
    const nextIds = adding
      ? [...newBooking.addOnIds, addOn.id]
      : newBooking.addOnIds.filter((id) => id !== addOn.id);
    const deltaMin = adding ? addOn.durationMin : -addOn.durationMin;
    setNewBooking({
      ...newBooking,
      addOnIds: nextIds,
      endsAt: addMinutes(newBooking.endsAt, deltaMin),
    });
  }

  async function submitEditBooking() {
    setSavingEdit(true);
    setEditError(null);
    const tabs = [...editTabs];
    const moved: EditBookingDraft[] = [];
    const askToNotify = () =>
      moved.length > 0 && setNotifyPrompt({ bookingIds: moved.map((d) => d.bookingId), customerName: moved[0].customerName, startsAt: moved[0].startsAt });
    for (let i = 0; i < tabs.length; i++) {
      const { draft, saved } = tabs[i];
      const body = editPayload(draft);
      if (body === saved) continue;
      const res = await fetch(`/api/business/bookings/${draft.bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body,
      }).catch(() => null);
      if (!res?.ok) {
        const data = (await res?.json().catch(() => null)) ?? {};
        // Stay on the one that failed; those already saved aren't sent again.
        setEditTabs(tabs);
        setEditTab(i);
        setSavingEdit(false);
        askToNotify();
        reloadBookings();
        setEditError(
          data.error === "SLOT_UNAVAILABLE"
            ? locale === "vi"
              ? "Khung giờ này đã có lịch hẹn khác."
              : locale === "fi" ? "Tämä aika on jo varattu." : "That time is already booked."
            : data.error === "EMAIL_IN_USE"
              ? locale === "vi"
                ? "Email này đã được dùng cho một tài khoản khác."
                : locale === "fi" ? "Tämä sähköposti on jo toisen tilin käytössä." : "That email is already used by another account."
              : locale === "vi"
                ? "Có lỗi xảy ra, vui lòng thử lại."
                : locale === "fi" ? "Jokin meni pieleen, yritä uudelleen." : "Something went wrong, please try again."
        );
        return;
      }
      tabs[i] = { draft, saved: body };
      const { scheduleChanged } = await res.json().catch(() => ({ scheduleChanged: false }));
      if (scheduleChanged && (draft.customerHasEmail || isRealEmail(draft.customerEmail))) {
        moved.push(draft);
      }
    }
    setSavingEdit(false);
    setEditBooking(null);
    setActiveBooking(null);
    askToNotify();
    reloadBookings();
  }

  async function rescheduleBooking(block: CalendarBlock, newStartsAt: Date, newStaffId: string, moveGroup = false) {
    setReschedulingBusy(true);
    const res = await fetch(`/api/business/bookings/${block.id}/services/${block.slotKey}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      // The owner is asked first whether to email the customer.
      body: JSON.stringify({ startsAt: newStartsAt.toISOString(), staffId: newStaffId, notify: false, moveGroup }),
    });
    setReschedulingBusy(false);
    if (!res.ok) {
      setError(
        locale === "vi"
          ? "Không thể chuyển lịch — trùng giờ với lịch hẹn khác."
          : locale === "fi" ? "Siirto epäonnistui – aika menee päällekkäin toisen varauksen kanssa." : "Couldn't move it — that time overlaps another booking."
      );
      setTimeout(() => setError(null), 4000);
      return;
    }
    const { timeChanged } = await res.json().catch(() => ({ timeChanged: false }));
    if (timeChanged && block.customerHasEmail) {
      setNotifyPrompt({ bookingIds: [block.id], customerName: block.customerName, startsAt: newStartsAt });
    }
    await reloadBookings();
  }

  function handleDrop(
    e: React.DragEvent<HTMLDivElement>,
    day: Date,
    columnStaffId: string | undefined,
    gridTopHour: number
  ) {
    e.preventDefault();
    const dragKey = draggingId.current;
    draggingId.current = null;
    const booking = calendarBlocks.find((b) => `${b.id}|${b.slotKey}` === dragKey);
    if (!booking) return;
    if (!canActOn(booking.staffId) || (columnStaffId && !canActOn(columnStaffId))) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const offsetY = e.clientY - rect.top;
    let minutes = gridTopHour * 60 + (offsetY / HOUR_HEIGHT) * 60;
    minutes = Math.max(0, Math.round(minutes / DRAG_SNAP_MIN) * DRAG_SNAP_MIN);

    // `day` is already a "fake local" Date (derived via toZonedTime earlier),
    // so its own y/m/d getters read as the business's own calendar date.
    // Combine that date with the dropped minute-of-day as a naive wall-clock
    // string and let fromZonedTime resolve the real UTC instant — the same
    // pattern the availability engine uses, so it can't drift out of sync.
    const dateStr = format(day, "yyyy-MM-dd");
    const hh = String(Math.floor(minutes / 60)).padStart(2, "0");
    const mm = String(minutes % 60).padStart(2, "0");
    const newStartsAt = fromZonedTime(`${dateStr}T${hh}:${mm}:00`, businessTimezone);

    const staffId = columnStaffId ?? booking.staffId ?? staff[0]?.id;
    if (!staffId) return;
    if (newStartsAt.getTime() === new Date(booking.startsAt).getTime() && staffId === booking.staffId) {
      return; // dropped back where it started — nothing to confirm
    }
    setPendingReschedule({ booking, newStartsAt, newStaffId: staffId });
  }

  async function confirmPendingReschedule(moveGroup = false) {
    if (!pendingReschedule) return;
    await rescheduleBooking(
      pendingReschedule.booking,
      pendingReschedule.newStartsAt,
      pendingReschedule.newStaffId,
      moveGroup
    );
    setPendingReschedule(null);
  }

  // Clicking empty grid space (not an existing booking — see the
  // stopPropagation in renderBookingBlock) opens the "book for a customer"
  // modal pre-filled at that time/staff column, mirroring handleDrop's math.
  // Mouse only: on a touchscreen a tap on the grid is far more often the
  // start of a scroll, so touch has to long-press instead (gridPressHandlers).
  function handleGridClick(
    e: React.MouseEvent<HTMLDivElement>,
    day: Date,
    columnStaffId: string | undefined,
    gridTopHour: number
  ) {
    if (lastPointerWasTouch.current) return;
    openNewBookingAt(e.clientY, e.currentTarget.getBoundingClientRect(), day, columnStaffId, gridTopHour);
  }

  function cancelLongPress() {
    if (longPress.current) clearTimeout(longPress.current.timer);
    longPress.current = null;
    setPressMarker(null);
  }

  // Touch/pen: hold still on empty grid space for LONG_PRESS_MS to open the
  // new-booking modal; moving more than a few px (i.e. scrolling) or lifting
  // early cancels. A filling bar under the finger shows the hold in progress.
  function gridPressHandlers(
    columnKey: string,
    day: Date,
    columnStaffId: string | undefined,
    gridTopHour: number
  ) {
    return {
      onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
        lastPointerWasTouch.current = e.pointerType !== "mouse";
        if (e.pointerType === "mouse") return;
        if ((e.target as HTMLElement).closest("button, [data-resize-handle]")) return;
        cancelLongPress();
        const rect = e.currentTarget.getBoundingClientRect();
        const { clientX, clientY } = e;
        const timer = setTimeout(() => {
          longPress.current = null;
          setPressMarker(null);
          navigator.vibrate?.(15);
          // The finger lifting after this would land a click on whatever the
          // modal just put under it (e.g. its backdrop) — swallow that one.
          const swallow = (ev: Event) => {
            ev.stopPropagation();
            ev.preventDefault();
          };
          window.addEventListener("click", swallow, { capture: true });
          const release = () => setTimeout(() => window.removeEventListener("click", swallow, { capture: true }), 50);
          window.addEventListener("pointerup", release, { once: true });
          window.addEventListener("pointercancel", release, { once: true });
          openNewBookingAt(clientY, rect, day, columnStaffId, gridTopHour);
        }, LONG_PRESS_MS);
        longPress.current = { timer, x: clientX, y: clientY };
        setPressMarker({ key: columnKey, top: clientY - rect.top });
      },
      onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
        const lp = longPress.current;
        if (lp && Math.hypot(e.clientX - lp.x, e.clientY - lp.y) > 10) cancelLongPress();
      },
      onPointerUp: cancelLongPress,
      onPointerCancel: cancelLongPress,
      onPointerLeave: cancelLongPress,
      onContextMenu: (e: React.MouseEvent) => {
        if (lastPointerWasTouch.current) e.preventDefault();
      },
    };
  }

  function renderPressMarker(columnKey: string) {
    if (pressMarker?.key !== columnKey) return null;
    return (
      <div
        className="pointer-events-none absolute left-1 right-1 z-30 flex h-9 items-center overflow-hidden rounded-xl bg-primary-500/15 ring-2 ring-primary-400"
        style={{ top: pressMarker.top - 18 }}
      >
        <div className="h-full w-full origin-left animate-press-fill bg-primary-500/30" />
      </div>
    );
  }

  function openNewBookingAt(
    clientY: number,
    rect: DOMRect,
    day: Date,
    columnStaffId: string | undefined,
    gridTopHour: number
  ) {
    const resolvedStaffId = columnStaffId ?? (isOwner ? staff[0]?.id : viewerStaffId ?? undefined);
    if (!resolvedStaffId || !canActOn(resolvedStaffId)) return;

    const offsetY = clientY - rect.top;
    let minutes = gridTopHour * 60 + (offsetY / HOUR_HEIGHT) * 60;
    minutes = Math.max(0, Math.round(minutes / DRAG_SNAP_MIN) * DRAG_SNAP_MIN);

    const dateStr = format(day, "yyyy-MM-dd");
    const hh = String(Math.floor(minutes / 60)).padStart(2, "0");
    const mm = String(minutes % 60).padStart(2, "0");
    const startsAt = fromZonedTime(`${dateStr}T${hh}:${mm}:00`, businessTimezone);

    const eligibleServices = servicesForStaff(services, resolvedStaffId);
    // With no services set up yet, the picker still offers personal time.
    const defaultService = eligibleServices[0] ?? services[0];

    setNewBookingError(null);
    setCustomerMatches([]);
    setNewBooking({
      startsAt,
      endsAt: addMinutes(startsAt, defaultService ? defaultService.durationMin : PERSONAL_TIME_MINUTES.LUNCH),
      staffId: resolvedStaffId,
      serviceId: defaultService ? defaultService.id : `${PERSONAL_OPTION_PREFIX}LUNCH`,
      addOnIds: [],
      customerName: "",
      customerPhone: "",
      customerEmail: "",
      customerNote: "",
      sendNotificationEmails: false,
    });
  }

  const matchQuery = ((matchField === "phone" ? newBooking?.customerPhone : matchField === "name" ? newBooking?.customerName : "") ?? "").trim();
  useEffect(() => {
    if (matchQuery.length < (matchField === "phone" ? 3 : 2)) return setCustomerMatches([]);
    let gone = false;
    const handle = setTimeout(() => {
      fetch(`/api/business/customers/search?q=${encodeURIComponent(matchQuery)}`)
        .then((r) => r.json())
        .then((data) => !gone && setCustomerMatches(data.customers ?? []))
        .catch(() => {});
    }, 250);
    return () => {
      gone = true;
      clearTimeout(handle);
    };
  }, [matchQuery, matchField]);

  /** Earlier customers who fit what is being typed, under that field. */
  function renderCustomerMatches() {
    if (customerMatches.length === 0) return null;
    return (
      <ul className="absolute z-10 mt-1 max-h-64 w-full overflow-auto rounded-xl border border-ink-100 bg-white shadow-popover">
        {customerMatches.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              // Keeps the field focused, so the list is still there for the click.
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pickCustomerMatch(c)}
              className="flex min-h-[44px] w-full flex-col justify-center px-3 py-2 text-left text-sm hover:bg-mist-50"
            >
              <span className="font-medium text-ink-900">{c.name}</span>
              {c.phone && (
                <span className="text-xs text-ink-500">
                  {c.phone}
                  {c.similar && (
                    <span className="ml-2 font-semibold text-[#8a6a2a]">{locale === "vi" ? "Số gần giống" : locale === "fi" ? "Lähes sama numero" : "Similar number"}</span>
                  )}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>
    );
  }

  function pickCustomerMatch(c: CustomerMatch) {
    setNewBooking((prev) =>
      prev
        ? { ...prev, customerName: c.name, customerPhone: c.phone ?? "", customerEmail: c.email, customerId: c.phone ? null : c.id }
        : prev
    );
    setMatchField(null);
  }

  async function submitNewBooking() {
    if (!newBooking) return;
    setCreatingBooking(true);
    setNewBookingError(null);
    const personalKind = personalKindFromOption(newBooking.serviceId);
    if (personalKind) {
      const res = await fetch("/api/business/time-off", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          staffId: newBooking.staffId,
          kind: personalKind,
          startsAt: newBooking.startsAt.toISOString(),
          endsAt: newBooking.endsAt.toISOString(),
          note: newBooking.customerNote || undefined,
          ...(personalKind === "WARRANTY"
            ? warrantyBody({
                customerId: newBooking.customerId ?? null,
                name: newBooking.customerName,
                phone: newBooking.customerPhone,
                email: newBooking.customerEmail,
              })
            : {}),
        }),
      }).catch(() => null);
      setCreatingBooking(false);
      if (!res?.ok) {
        setNewBookingError(locale === "vi" ? "Có lỗi xảy ra, vui lòng thử lại." : locale === "fi" ? "Jokin meni pieleen, yritä uudelleen." : "Something went wrong, please try again.");
        return;
      }
      setNewBooking(null);
      reloadBookings();
      return;
    }
    const res = await fetch("/api/business/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        serviceId: newBooking.serviceId,
        staffId: newBooking.staffId,
        startsAt: newBooking.startsAt.toISOString(),
        endsAt: newBooking.endsAt.toISOString(),
        addOnIds: newBooking.addOnIds,
        customerName: newBooking.customerName,
        customerId: newBooking.customerId || undefined,
        customerPhone: newBooking.customerPhone.trim() || undefined,
        customerEmail: newBooking.customerEmail || undefined,
        customerNote: newBooking.customerNote || undefined,
        sendNotificationEmails: newBooking.sendNotificationEmails,
        ...(isOwner && newBooking.priceAmount != null && newBooking.priceAmount !== ""
          ? {
              servicePriceCents: toSmallestUnit(Number(newBooking.priceAmount) || 0, services.find((x) => x.id === newBooking.serviceId)?.currency ?? "EUR"),
              applyPriceForward: !!newBooking.applyPriceForward,
            }
          : {}),
      }),
    });
    setCreatingBooking(false);
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setNewBookingError(
        data.error === "SLOT_UNAVAILABLE"
          ? locale === "vi"
            ? "Khung giờ này đã có lịch hẹn khác."
            : locale === "fi" ? "Tämä aika on jo varattu." : "That time is already booked."
          : locale === "vi"
            ? "Có lỗi xảy ra, vui lòng thử lại."
            : locale === "fi" ? "Jokin meni pieleen, yritä uudelleen." : "Something went wrong, please try again."
      );
      return;
    }
    setNewBooking(null);
    reloadBookings();
  }

  // The grid's vertical range follows the salon's own opening hours for
  // whatever day(s) are on screen (day view: that one day; week view: the
  // union across the visible week) instead of a fixed 7–23 span — a salon
  // that closes at 20:00 doesn't need three empty hours below its last
  // booking. Falls back to the old default on a day with no hours set, and
  // always widens to include any booking that happens to fall outside
  // business hours (a manual early/late booking must never be clipped off
  // the grid).
  const visibleDays = view === "week" ? eachDayOfInterval({ start: gridStart, end: gridEnd }) : [anchorDate];
  const { startHour, endHour } = useMemo(() => {
    const weekdays = new Set(visibleDays.map((d) => d.getDay()));
    const windows = businessHours.filter((h) => weekdays.has(h.weekday));
    let openMin = windows.length > 0 ? Math.min(...windows.map((w) => w.openMinute)) : DEFAULT_START_HOUR * 60;
    let closeMin = windows.length > 0 ? Math.max(...windows.map((w) => w.closeMinute)) : DEFAULT_END_HOUR * 60;

    for (const block of calendarBlocks) {
      const day = toZonedTime(new Date(block.startsAt), businessTimezone);
      if (!visibleDays.some((d) => isSameDay(d, day))) continue;
      openMin = Math.min(openMin, minutesFromMidnight(block.startsAt));
      closeMin = Math.max(closeMin, minutesFromMidnight(block.endsAt));
    }

    return {
      startHour: Math.max(0, Math.floor(openMin / 60)),
      endHour: Math.min(24, Math.ceil(closeMin / 60)),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [businessHours, calendarBlocks, visibleDays.map((d) => format(d, "yyyy-MM-dd")).join(","), businessTimezone]);
  const totalHours = endHour - startHour;
  const hourMarks = Array.from({ length: totalHours + 1 }, (_, i) => startHour + i);

  const dayBlocks = bookingsOnDay(anchorDate);
  // Day summary: one entry per booking (not per service block), cancelled
  // ones left out, revenue in the salon's main currency.
  const dayBookings = bookings.filter(
    (b) => b.status !== "CANCELLED" && shownStaff(b.staffId) && isSameDay(toZonedTime(new Date(b.startsAt), businessTimezone), anchorDate)
  );
  const dayRevenueCurrency = dayBookings[0]?.currency;
  const dayRevenueCents = dayBookings
    .filter((b) => b.currency === dayRevenueCurrency)
    .reduce((sum, b) => sum + b.priceCents, 0);

  // The label in the bottom bar: the day, week or month on screen.
  const shortDate = new Intl.DateTimeFormat(locale, { day: "numeric", month: "numeric" });
  const periodLabel =
    view === "day"
      ? new Intl.DateTimeFormat(locale, { weekday: locale === "vi" ? "narrow" : "short", day: "numeric", month: "numeric" }).format(anchorDate)
      : view === "week"
        ? `${shortDate.format(rangeStart)} – ${shortDate.format(rangeEnd)}`
        : (() => {
            const m = new Intl.DateTimeFormat(locale, { month: "long" }).format(anchorDate);
            return m.charAt(0).toUpperCase() + m.slice(1);
          })();
  const periodIsNow =
    view === "day"
      ? isSameDay(anchorDate, now)
      : view === "week"
        ? now >= rangeStart && now <= endOfDay(rangeEnd)
        : anchorDate.getMonth() === now.getMonth() && anchorDate.getFullYear() === now.getFullYear();
  const periodNowLabel =
    view === "day"
      ? t("today")
      : view === "week"
        ? locale === "vi" ? "Tuần này" : locale === "fi" ? "Tämä viikko" : "This week"
        : locale === "vi" ? "Tháng này" : locale === "fi" ? "Tämä kuukausi" : "This month";

  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  const nowTop = ((nowMinutes - startHour * 60) / 60) * HOUR_HEIGHT;
  const nowInRange = nowMinutes >= startHour * 60 && nowMinutes <= endHour * 60;

  function NowLine({ label = false }: { label?: boolean }) {
    return (
      <div
        className="pointer-events-none absolute left-0 right-0 z-30 border-t-2 border-coral-500"
        style={{ top: nowTop }}
      >
        {label ? (
          <span className="absolute -top-2.5 right-0.5 rounded-full bg-coral-500 px-1 py-px text-[9px] font-bold leading-none text-white shadow">
            {format(now, "HH:mm")}
          </span>
        ) : (
          <span className="absolute -left-1 -top-[5px] h-2 w-2 rounded-full bg-coral-500 ring-2 ring-white" />
        )}
      </div>
    );
  }

  function renderTimeOffBlock(t: TimeOffBlock & { from: number; to: number }, compact = false) {
    const startMin = minutesFromMidnight(new Date(t.from).toISOString());
    const endRaw = minutesFromMidnight(new Date(t.to).toISOString());
    const endMin = endRaw <= startMin ? 24 * 60 : endRaw;
    const gridPx = totalHours * HOUR_HEIGHT;
    const top = Math.max(0, ((startMin - startHour * 60) / 60) * HOUR_HEIGHT);
    const bottom = Math.min(gridPx, ((endMin - startHour * 60) / 60) * HOUR_HEIGHT);
    if (bottom <= 0 || top >= gridPx) return null;
    const timeLabel = `${format(toZonedTime(new Date(t.startsAt), businessTimezone), "HH:mm")}–${format(
      toZonedTime(new Date(t.endsAt), businessTimezone),
      "HH:mm"
    )}`;
    // The same staff member is taken at another of the owner's branches —
    // locked here, read-only, with that branch's name.
    if (t.kind === "OTHER_BRANCH_BOOKING" || t.kind === "OTHER_BRANCH_BUSY") {
      const label =
        t.kind === "OTHER_BRANCH_BOOKING"
          ? locale === "vi"
            ? `Có khách ở ${t.note}`
            : locale === "fi"
              ? `Asiakas toimipisteessä ${t.note}`
              : `Customer at ${t.note}`
          : locale === "vi"
            ? `Bận ở ${t.note}`
            : locale === "fi"
              ? `Varattu: ${t.note}`
              : `Busy at ${t.note}`;
      // The owner can change how long it blocks this branch's calendar.
      const editable = isOwner && !!t.sourceKey && !!t.coreStartsAt && !!t.coreEndsAt;
      return (
        <div
          key={`off-${t.id}`}
          role={editable ? "button" : undefined}
          onClick={(e) => {
            e.stopPropagation();
            if (editable) {
              setEditExternal({
                staffId: t.staffId,
                staffName: t.staffName,
                note: t.note,
                kind: t.kind,
                sourceKey: t.sourceKey!,
                startsAt: t.startsAt,
                endsAt: t.endsAt,
                coreStartsAt: t.coreStartsAt!,
                coreEndsAt: t.coreEndsAt!,
                travelMinutes: t.travelMinutes,
                adjusted: t.adjusted,
              });
            }
          }}
          title={`${label} · ${t.staffName} · ${timeLabel}`}
          className={`absolute left-1 right-1 z-10 overflow-hidden rounded-xl border-l-[3px] border-[#624f89] bg-[#f1ecf8] px-2 py-0.5 text-left text-[11px] text-[#40325c] ring-1 ring-[#cdbfe0] ${
            editable ? "cursor-pointer transition hover:z-30 hover:shadow-md" : "cursor-not-allowed"
          }`}
          style={{
            top,
            height: Math.max(bottom - top, 20),
            backgroundImage: "repeating-linear-gradient(135deg, rgba(98,79,137,0.14) 0 6px, transparent 6px 12px)",
          }}
        >
          {bottom - top < 40 ? (
            <p className="flex items-center gap-1 truncate leading-tight">
              <Lock className="h-3 w-3 shrink-0" />
              <span className="truncate text-xs font-bold">{label}</span>
              <span className="truncate opacity-70">{timeLabel}</span>
            </p>
          ) : (
            <>
              <p className="truncate font-medium leading-tight opacity-70">{timeLabel}</p>
              <p className="flex items-center gap-1 truncate text-xs font-bold leading-tight">
                <Lock className="h-3 w-3 shrink-0" />
                <span className="truncate">{label}</span>
              </p>
              {t.adjusted ? (
                <p className="truncate leading-tight opacity-75">
                  {locale === "vi" ? "giờ khoá đã chỉnh cho chi nhánh này" : locale === "fi" ? "aika muokattu tälle toimipisteelle" : "time set for this branch"}
                </p>
              ) : !!t.travelMinutes && (
                <p className="truncate leading-tight opacity-75">
                  {locale === "vi"
                    ? `gồm ${t.travelMinutes} phút di chuyển trước/sau`
                    : locale === "fi"
                      ? `sis. ${t.travelMinutes} min matka-aikaa`
                      : `incl. ${t.travelMinutes} min travel each way`}
                </p>
              )}
              {compact && <p className="truncate leading-tight opacity-80">{t.staffName}</p>}
            </>
          )}
        </div>
      );
    }
    return (
      <button
        key={`off-${t.id}`}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          if (!canActOn(t.staffId)) return;
          setTimeOffError(null);
          setCustomerDetail(null);
          setEditTimeOff({
            id: t.id,
            staffId: t.staffId,
            kind: isPersonalTimeKind(t.kind) ? t.kind : "PERSONAL",
            startsAt: new Date(t.startsAt),
            endsAt: new Date(t.endsAt),
            note: t.note ?? "",
            customer: {
              customerId: t.customerId ?? null,
              name: t.customerName ?? "",
              phone: t.customerPhone ?? "",
              email: t.customerEmail ?? "",
            },
          });
        }}
        title={`${personalTimeLabel(t.kind, locale)} · ${t.staffName}`}
        className={`absolute left-1 right-1 z-10 overflow-hidden rounded-xl border-l-[3px] px-2 py-0.5 text-left text-[11px] ring-1 transition hover:z-30 hover:shadow-md ${personalTimeColor(t.kind).cls}`}
        style={{
          top,
          height: Math.max(bottom - top, 20),
          backgroundImage: `repeating-linear-gradient(135deg, ${personalTimeColor(t.kind).hatch} 0 6px, transparent 6px 12px)`,
        }}
      >
        {bottom - top < 40 ? (
          // Too short for two lines (a 30-minute lunch): name first, then time.
          <p className="flex items-center gap-1 truncate leading-tight">
            <Lock className="h-3 w-3 shrink-0" />
            <span className="truncate text-xs font-bold">{personalTimeLabel(t.kind, locale)}</span>
            <span className="truncate opacity-70">{timeLabel}</span>
          </p>
        ) : (
          <>
            <p className="truncate font-medium leading-tight opacity-70">{timeLabel}</p>
            <p className="flex items-center gap-1 truncate text-xs font-bold leading-tight">
              <Lock className="h-3 w-3 shrink-0" />
              {personalTimeLabel(t.kind, locale)}
            </p>
            {compact && <p className="truncate leading-tight opacity-80">{t.staffName}</p>}
            {t.customerName && <p className="truncate font-semibold leading-tight">{t.customerName}</p>}
            {!compact && t.note && <p className="truncate leading-tight opacity-80">{t.note}</p>}
          </>
        )}
      </button>
    );
  }

  async function saveTimeOff() {
    if (!editTimeOff) return;
    setSavingTimeOff(true);
    setTimeOffError(null);
    const res = await fetch(`/api/business/time-off/${editTimeOff.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        staffId: editTimeOff.staffId,
        kind: editTimeOff.kind,
        startsAt: editTimeOff.startsAt.toISOString(),
        endsAt: editTimeOff.endsAt.toISOString(),
        note: editTimeOff.note || undefined,
        ...(editTimeOff.kind === "WARRANTY" ? warrantyBody(editTimeOff.customer) : {}),
      }),
    }).catch(() => null);
    setSavingTimeOff(false);
    if (!res?.ok) {
      setTimeOffError(locale === "vi" ? "Không lưu được, vui lòng thử lại." : locale === "fi" ? "Tallennus epäonnistui, yritä uudelleen." : "Couldn't save, please try again.");
      return;
    }
    setEditTimeOff(null);
    reloadBookings();
  }

  /** "Chi tiết khách hàng": the customer's visits and warranty fixes, newest
   * first — under a booking and under a warranty fix alike. */
  function renderCustomerDetail() {
    return (
      <>
              {loadingCustomerDetail && (
                <p className="flex items-center gap-2 text-ink-400">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> ...
                </p>
              )}
              {customerDetail && (
                <div className="space-y-2 rounded-lg bg-mist-50 p-3">
                  {customerDetail.customer.phone && (
                    <p className="text-ink-700">{customerDetail.customer.phone}</p>
                  )}
                  <p className="text-ink-700">
                    {locale === "vi"
                      ? `Đã hoàn thành ${customerDetail.visitCount} lượt tại salon này`
                      : locale === "fi" ? `${customerDetail.visitCount} ${customerDetail.visitCount === 1 ? "valmis käynti" : "valmista käyntiä"} tässä salongissa` : `${customerDetail.visitCount} completed visit${customerDetail.visitCount === 1 ? "" : "s"} at this salon`}
                    {customerDetail.visitCount > 0 &&
                      ` · ${formatMoney(customerDetail.totalSpentCents, customerDetail.currency, locale)}`}
                  </p>
                  {!!customerDetail.warrantyCount && (
                    <p className="flex items-center gap-1.5 font-semibold text-teal-700">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {locale === "vi"
                        ? `Đã bảo hành ${customerDetail.warrantyCount} lần`
                        : locale === "fi" ? `Takuukorjauksia ${customerDetail.warrantyCount}` : `${customerDetail.warrantyCount} warranty fix${customerDetail.warrantyCount === 1 ? "" : "es"}`}
                    </p>
                  )}
                  <ul className="max-h-60 space-y-1.5 overflow-y-auto text-xs text-ink-400">
                    {historyItems(customerDetail).map((item) =>
                      item.kind === "warranty" ? (
                      <li key={`w-${item.w.id}`} className="rounded-md bg-teal-50 px-2 py-1 text-teal-800 ring-1 ring-teal-200">
                        <div className="flex justify-between gap-2">
                          <span className="truncate">
                            {new Date(item.w.startsAt).toLocaleDateString(
                              locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US",
                              { dateStyle: "medium" }
                            )}{" "}
                            — <span className="font-semibold">{personalTimeLabel("WARRANTY", locale)}</span>
                          </span>
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2 opacity-80">
                          <span className="font-medium">{item.w.branchName}</span>
                          <span>{item.w.staffName}</span>
                        </div>
                        {item.w.note && <p className="mt-0.5 whitespace-pre-line text-ink-700">{item.w.note}</p>}
                      </li>
                      ) : (() => { const b = item.b; return (
                      <li key={b.id}>
                        <div className="flex justify-between gap-2">
                          <button
                            type="button"
                            disabled={jumpingToBookingId !== null}
                            onClick={() => openBookingFromHistory(b, "open")}
                            className="min-w-0 text-left hover:underline disabled:opacity-50"
                          >
                            <span className="font-semibold tabular-nums text-ink-700">
                              {`${formatInTimeZone(b.startsAt, b.timezone, "HH:mm")}–${formatInTimeZone(b.endsAt, b.timezone, "HH:mm")}, `}
                              {new Date(b.startsAt).toLocaleDateString(
                                locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US",
                                { dateStyle: "medium", timeZone: b.timezone }
                              )}
                            </span>{" "}
                            — {b.serviceName}
                          </button>
                          <span className="shrink-0">{formatMoney(b.priceCents, b.currency, locale)}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2">
                          <span className="font-medium text-ink-700">{b.branchName}</span>
                          {b.staffName && <span>{b.staffName}</span>}
                          <span>{tStatus(b.status as never)}</span>
                          {b.cancelReason && (
                            <span>{tCancelReason(b.cancelReason as never)}</span>
                          )}
                          <button
                            type="button"
                            disabled={jumpingToBookingId === b.id}
                            onClick={() => openBookingFromHistory(b, "edit")}
                            className="font-medium text-primary-600 hover:underline disabled:opacity-50"
                          >
                            {jumpingToBookingId === b.id
                              ? "..."
                              : locale === "vi"
                                ? "Sửa cuộc hẹn này"
                                : locale === "fi" ? "Muokkaa tätä varausta" : "Edit this booking"}
                          </button>
                        </div>
                        {b.loyaltyScans.length > 0 && (
                          <div className="mt-1 flex flex-wrap gap-1">
                            {b.loyaltyScans.map((time, i) => (
                              <span key={i} className="rounded-md bg-sage-50 px-1.5 py-0.5 text-xs font-medium text-sage-700">
                                {locale === "vi" ? `+1 điểm · ${time}` : locale === "fi" ? `+1 piste · ${time}` : `+1 point · ${time}`}
                              </span>
                            ))}
                          </div>
                        )}
                        {b.rewardApplied && (
                          <p className="mt-1 rounded-md bg-berry-50 px-2 py-1 text-xs font-semibold text-berry-500">
                            {locale === "vi"
                              ? `Đã giảm ${customerDetail.loyalty?.discountPercent ?? 0}% do tích đủ ${customerDetail.loyalty?.pointsRequired ?? 0} điểm`
                              : locale === "fi" ? `${customerDetail.loyalty?.discountPercent ?? 0} % alennus myönnetty ${customerDetail.loyalty?.pointsRequired ?? 0} pisteen jälkeen` : `${customerDetail.loyalty?.discountPercent ?? 0}% off applied after ${customerDetail.loyalty?.pointsRequired ?? 0} points`}
                          </p>
                        )}
                        {b.customerNote && (
                          <p className="mt-1 whitespace-pre-line rounded-md bg-mist-50 px-2 py-1 text-xs text-ink-700">
                            {b.customerNote}
                          </p>
                        )}
                        {b.invoiceId && b.invoiceUrl && (
                          <div className="mt-1 flex flex-wrap items-center gap-2 rounded-md bg-sage-50 px-2 py-1 text-sage-700">
                            <span className="font-medium">
                              {locale === "vi" ? "Đã xuất hóa đơn" : locale === "fi" ? "Lasku laadittu" : "Invoice issued"}
                            </span>
                            <a href={b.invoiceUrl} target="_blank" rel="noreferrer" className="underline">
                              {locale === "vi" ? "Xem hóa đơn" : locale === "fi" ? "Näytä lasku" : "View invoice"}
                            </a>
                            {!customerDetail.customer.email.includes("@walkin.") && (
                              <button
                                type="button"
                                disabled={resendingInvoiceId === b.invoiceId}
                                onClick={() => resendInvoice(b.invoiceId!, customerDetail.customer.email)}
                                className="underline disabled:opacity-50"
                              >
                                {resendingInvoiceId === b.invoiceId
                                  ? "..."
                                  : locale === "vi"
                                    ? "Gửi lại cho khách"
                                    : locale === "fi" ? "Lähetä asiakkaalle uudelleen" : "Resend to customer"}
                              </button>
                            )}
                            {resendInvoiceResult?.id === b.invoiceId && (
                              <span className={resendInvoiceResult.ok ? "text-sage-700" : "text-berry-500"}>
                                {resendInvoiceResult.ok
                                  ? locale === "vi"
                                    ? "Đã gửi"
                                    : locale === "fi" ? "Lähetetty" : "Sent"
                                  : locale === "vi"
                                    ? "Gửi lỗi"
                                    : locale === "fi" ? "Epäonnistui" : "Failed"}
                              </span>
                            )}
                          </div>
                        )}
                      </li>
                      ); })()
                    )}
                  </ul>
                </div>
              )}
      </>
    );
  }

  async function deleteTimeOff() {
    if (!editTimeOff) return;
    if (!window.confirm(locale === "vi" ? "Xoá khoảng thời gian cá nhân này? Khách sẽ đặt lịch được vào giờ này." : locale === "fi" ? "Poistetaanko tämä henkilökohtainen aika? Asiakkaat voivat taas varata sen." : "Remove this personal time? Customers will be able to book it again.")) return;
    setSavingTimeOff(true);
    await fetch(`/api/business/time-off/${editTimeOff.id}`, { method: "DELETE" }).catch(() => null);
    setSavingTimeOff(false);
    setEditTimeOff(null);
    reloadBookings();
  }

  function renderBookingBlock(b: CalendarBlock, compact = false, lane?: { lane: number; lanes: number }) {
    const top = ((minutesFromMidnight(b.startsAt) - startHour * 60) / 60) * HOUR_HEIGHT;
    const height = Math.max(
      ((minutesFromMidnight(b.endsAt) - minutesFromMidnight(b.startsAt)) / 60) * HOUR_HEIGHT,
      20
    );
    const timeLabel = `${format(toZonedTime(new Date(b.startsAt), businessTimezone), "HH:mm")}–${format(
      toZonedTime(new Date(b.endsAt), businessTimezone),
      "HH:mm"
    )}`;
    // Live bookings: a customer's online booking is emerald; ones the salon
    // added use the owner's colours (or the holiday theme's), else violet.
    // Finished and no-show ones keep their status colours.
    const live = ["PENDING_PAYMENT", "CONFIRMED"].includes(b.status);
    const online = b.source === "WEBSITE";
    const own = live ? (online ? onlineColors : bookingColors) : null;
    const visit = visitOf.get(blockKey(b));
    const rewardReady = !!loyalty[b.customerId]?.ready;
    const ownStyle = own ? { backgroundColor: own.bg, color: own.text, borderColor: own.text } : {};
    return (
      <button
        key={b.id}
        data-booking={b.id}
        draggable={["PENDING_PAYMENT", "CONFIRMED", "PENDING_APPROVAL"].includes(b.status) && canActOn(b.staffId)}
        onDragStart={() => (draggingId.current = `${b.id}|${b.slotKey}`)}
        onClick={(e) => {
          e.stopPropagation();
          setActiveBooking(b);
          setCustomerDetail(null);
          setShowCancelPicker(false);
        }}
        className={`absolute z-20 overflow-hidden rounded-xl border-l-[3px] py-1 pl-2 text-left text-[11px] shadow-sm ring-1 ring-black/5 transition hover:z-30 hover:-translate-y-px hover:shadow-md ${
          rewardReady ? "pr-3.5" : "pr-2"
        } ${
          lane ? "" : "left-1 right-1"
        } ${
          own
            ? ""
            : live && online
              ? ONLINE_BG
              : b.source === "MANUAL"
                ? "bg-violet-50 border-violet-500 text-violet-800"
                : STATUS_BG[b.status] ?? "bg-mist-100 border-ink-400 text-ink-700"
        } ${isUnconfirmed(b) ? "!border-dashed !border-amber-500 !ring-amber-300" : ""} ${
          visit && activeVisit?.id === visit.id ? "!ring-2 !ring-primary-400" : ""
        } ${focusBookingId === b.id ? "!z-30 !ring-4 !ring-[#d9b25c]" : ""}`}
        title={isUnconfirmed(b) ? P.unconfirmedHint : b.status === "PENDING_APPROVAL" ? P.pendingApproval : online ? sourceLabels.online : sourceLabels.manual}
        style={
          lane
            ? {
                ...ownStyle,
                top,
                height,
                left: `calc(${(lane.lane / lane.lanes) * 100}% + 2px)`,
                width: `calc(${100 / lane.lanes}% - 4px)`,
              }
            : { ...ownStyle, top, height }
        }
      >
        {/* Reward waiting: sits in the block's own right margin, clear of the time and the name. */}
        {rewardReady && (
          <span
            role="img"
            aria-label={L.readyShort}
            title={L.readyShort}
            className="absolute right-0.5 top-1 h-2.5 w-2.5 rounded-full bg-red-600 ring-1 ring-white"
          />
        )}
        <p className="flex items-center gap-1 truncate font-medium leading-tight">
          <span className="truncate opacity-70">{timeLabel}</span>
          {b.recurringEveryWeeks ? <Repeat className="ml-auto h-2.5 w-2.5 shrink-0 opacity-70" aria-label="↻" /> : null}
          {visit && (
            <span className="ml-auto inline-flex shrink-0 items-center gap-0.5 rounded-full bg-[#2e1a47] px-1.5 py-0.5 text-[10px] font-bold leading-none text-[#e8d3a6]" title={G.visit(visit.n)}>
              <Link2 className="h-3 w-3" aria-hidden />
              {G.of(visit.i, visit.n)}
            </span>
          )}
        </p>
        <p className="flex items-center gap-1 truncate text-xs font-bold leading-tight">
          {(isUnconfirmed(b) || b.status === "PENDING_APPROVAL") && (
            <AlertTriangle aria-label={isUnconfirmed(b) ? P.unconfirmed : P.pendingApproval} className="h-3 w-3 shrink-0 text-amber-600" />
          )}
          {online && !isUnconfirmed(b) && b.status !== "PENDING_APPROVAL" && (
            <Globe aria-label={sourceLabels.online} className={`h-3 w-3 shrink-0 ${own ? "" : "text-emerald-600"}`} />
          )}
          <span className="truncate">{b.customerName}</span>
        </p>
        {!compact && (
          <p className="truncate leading-tight opacity-80">
            {b.slotKey !== "primary" ? "+ " : ""}
            {b.serviceName}
          </p>
        )}
        {compact && b.staffName && (
          <span
            className={`mr-1 inline-block h-1.5 w-1.5 rounded-full ${
              staffColor.get(b.staffId ?? "") ?? "bg-ink-400"
            }`}
          />
        )}
      </button>
    );
  }

  const activeVisit = activeBooking ? visitOf.get(`${activeBooking.id}|${(activeBooking as Partial<CalendarBlock>).slotKey ?? "primary"}`) : undefined;
  const showLocalTime = !!viewerTimezone && !sameClock(viewerTimezone, businessTimezone, [new Date(), rangeStart, rangeEnd]);

  // Colour key: who made the booking.
  const sourceLabels =
    locale === "vi"
      ? { online: "Khách tự đặt online", manual: "Salon tự thêm", onlineShort: "Online", manualShort: "Salon" }
      : locale === "fi"
        ? { online: "Asiakas varasi verkossa", manual: "Salonki lisäsi", onlineShort: "Verkko", manualShort: "Salonki" }
        : { online: "Booked online by the customer", manual: "Added by the salon", onlineShort: "Online", manualShort: "Salon" };

  const headerContent = (
    <>
      {showLocalTime && (
        <span
          className="text-xs text-ink-400 md:min-w-0 md:truncate"
          title={
            locale === "vi"
              ? `Lịch hiển thị theo giờ salon (${businessTimezone})`
              : locale === "fi" ? `Kalenteri näytetään salongin ajassa (${businessTimezone})` : `Calendar shown in the salon's time (${businessTimezone})`
          }
        >
          {locale === "vi"
            ? `Lịch hiển thị theo giờ salon (${businessTimezone}) · giờ của bạn hiện tại: `
            : locale === "fi" ? `Kalenteri näytetään salongin ajassa (${businessTimezone}) · oma aikasi nyt: ` : `Calendar shown in the salon's time (${businessTimezone}) · your local time now: `}
          {new Date().toLocaleTimeString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: viewerTimezone ?? undefined,
          })}
        </span>
      )}
      {/* The day/week/month on screen is in the bottom bar (periodLabel). */}
      {loading && <Loader2 className="h-4 w-4 animate-spin text-ink-400 md:shrink-0" />}
    </>
  );

  // The day's numbers; `short` is the label next to the number on a phone.
  const dayStats = [
    {
      label: locale === "vi" ? "Lịch hẹn" : locale === "fi" ? "Varaukset" : "Bookings",
      short: locale === "vi" ? "hẹn" : locale === "fi" ? "var." : "appts",
      value: String(dayBookings.length),
      cls: "from-primary-500 to-primary-700",
    },
    {
      label: locale === "vi" ? "Đã xong" : locale === "fi" ? "Valmiit" : "Done",
      short: locale === "vi" ? "xong" : locale === "fi" ? "valmis" : "done",
      value: String(dayBookings.filter((b) => b.status === "COMPLETED").length),
      cls: "from-teal-400 to-teal-600",
    },
    {
      label: locale === "vi" ? "Doanh thu dự kiến" : locale === "fi" ? "Arvioitu myynti" : "Expected revenue",
      short: "",
      value: dayRevenueCurrency ? formatMoney(dayRevenueCents, dayRevenueCurrency, locale) : "—",
      cls: "from-coral-400 to-berry-500",
    },
  ];

  return (
    <div className="space-y-2 md:space-y-4">
      {headerSlot ? (
        createPortal(headerContent, headerSlot)
      ) : (
        <div className="flex flex-col gap-2">{headerContent}</div>
      )}

      {error && (
        <p className="rounded-lg bg-berry-50 px-3 py-2 text-sm text-berry-500">{error}</p>
      )}

      {waitlistPrompt && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#e8d3a6] bg-[#fbf6ec] px-4 py-3 text-sm text-ink-900">
          <span className="flex-1">
            {waitlistPrompt.sent !== undefined ? W.notifiedAll(waitlistPrompt.sent) : waitlistPrompt.failed ? W.notifyFailed : W.suggest(waitlistPrompt.count)}
          </span>
          {waitlistPrompt.sent === undefined && (
            <button type="button" disabled={notifyingWaitlist} onClick={notifyWaitlist} className="btn-primary !px-3 !py-1.5 text-xs">
              {notifyingWaitlist ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : null} {W.notifyAll(waitlistPrompt.count)}
            </button>
          )}
          <button type="button" onClick={() => setWaitlistPrompt(null)} className="text-ink-400" aria-label="×">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Staff: bookings over 24 hours old still waiting for an income report. */}
      {!isOwner && viewerStaffId && (
        <IncomeOverdueBanner
          locale={locale}
          timeZone={businessTimezone}
          refreshKey={bookings}
          onOpenDay={(startsAt) => {
            setView("day");
            setAnchorDate(toZonedTime(new Date(startsAt), businessTimezone));
          }}
        />
      )}

      {view === "day" && !isOwner && viewerStaffId && ownHoursLoaded && (
        <OwnShiftBanner
          window={getStaffWindow(viewerStaffId, anchorDate)}
          locale={locale}
        />
      )}

      {/* The day's numbers: full tiles on wider screens; on a phone they are
          three short chips in the legend row below, so the grid gets the height. */}
      {view === "day" && (
        <div className="hidden grid-cols-3 gap-2 sm:grid">
          {dayStats.map((tile) => (
            <div key={tile.label} className={`rounded-2xl bg-gradient-to-br ${tile.cls} px-3 py-2.5 text-white shadow-sm`}>
              <p className="truncate text-lg font-bold leading-tight">{tile.value}</p>
              <p className="truncate text-[11px] font-medium text-white/85">{tile.label}</p>
            </div>
          ))}
        </div>
      )}

      {staff.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto max-sm:[scrollbar-width:none] sm:gap-2 sm:pb-1 max-sm:[&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={toggleAllStaffVisible}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-ink-100 bg-white px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:py-1.5 sm:text-xs text-ink-700 shadow-sm transition-colors hover:bg-mist-50"
          >
            {hiddenStaffIds.size > 0 ? t("showAllStaff") : t("hideAllStaff")}
          </button>
          {staff.map((s) => {
            const checked = !hiddenStaffIds.has(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => toggleStaffVisible(s.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold sm:px-3 sm:py-1.5 sm:text-xs shadow-sm transition-colors ${
                  checked
                    ? "border-primary-200 bg-primary-50 text-primary-800"
                    : "border-ink-100 bg-white text-ink-400"
                }`}
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full ${checked ? staffColor.get(s.id) ?? "bg-ink-400" : "bg-ink-100"}`}
                />
                {s.name}
              </button>
            );
          })}
        </div>
      )}

      {(view === "day" || view === "week") && (
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[11px] font-semibold text-ink-700 sm:gap-x-4">
          {view === "day" && (
            <span className="mr-auto flex items-center gap-1 sm:hidden">
              {dayStats.map((tile) => (
                <span
                  key={tile.label}
                  title={tile.label}
                  className={`whitespace-nowrap rounded-full bg-gradient-to-br ${tile.cls} px-2 py-0.5 font-bold tabular-nums text-white shadow-sm`}
                >
                  {tile.value}
                  {tile.short && <span className="ml-1 font-medium text-white/85">{tile.short}</span>}
                </span>
              ))}
            </span>
          )}
          <span className="flex items-center gap-1.5" title={sourceLabels.online}>
            <span
              className={`flex h-4 w-6 items-center justify-center rounded-md border-l-[3px] ring-1 ${
                onlineColors ? "ring-black/5" : "border-emerald-500 bg-emerald-50 text-emerald-600 ring-emerald-200/70"
              }`}
              style={onlineColors ? { backgroundColor: onlineColors.bg, borderColor: onlineColors.text, color: onlineColors.text } : undefined}
            >
              <Globe className="h-2.5 w-2.5" />
            </span>
            <span className="sm:hidden">{sourceLabels.onlineShort}</span>
            <span className="hidden sm:inline">{sourceLabels.online}</span>
          </span>
          <span className="flex items-center gap-1.5" title={sourceLabels.manual}>
            <span
              className={`flex h-4 w-6 items-center justify-center rounded-md border-l-[3px] ring-1 ring-black/5 ${
                bookingColors ? "" : "border-violet-500 bg-violet-50 text-violet-700"
              }`}
              style={bookingColors ? { backgroundColor: bookingColors.bg, borderColor: bookingColors.text, color: bookingColors.text } : undefined}
            >
              <UserPen className="h-2.5 w-2.5" />
            </span>
            <span className="sm:hidden">{sourceLabels.manualShort}</span>
            <span className="hidden sm:inline">{sourceLabels.manual}</span>
          </span>
          <span className="flex items-center gap-1.5" title={P.unconfirmedHint}>
            <span className="flex h-4 w-6 items-center justify-center rounded-md border-l-[3px] border-dashed border-amber-500 bg-amber-50 text-amber-600 ring-1 ring-amber-300">
              <AlertTriangle className="h-2.5 w-2.5" />
            </span>
            {P.legendUnconfirmed}
          </span>
          {bookings.some((b) => loyalty[b.customerId]?.ready) && (
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-600" />
              {L.readyShort}
            </span>
          )}
          {bookings.some((b) => b.status === "PENDING_APPROVAL") && (
            <span className="flex items-center gap-1.5" title={P.pendingApproval}>
              <span className="flex h-4 w-6 items-center justify-center rounded-md border-l-[3px] border-amber-500 bg-amber-50 text-amber-800 ring-1 ring-black/5">
                <ShieldCheck className="h-2.5 w-2.5" />
              </span>
              {P.legendPending}
            </span>
          )}
        </div>
      )}

      {view === "day" && staff.length > 0 && visibleStaff.length === 0 && (
        <div className="rounded-2xl border border-dashed border-ink-200 bg-mist-50 px-4 py-10 text-center text-sm text-ink-400">
          {t("selectStaffToView")}
        </div>
      )}

      {view === "day" && (staff.length === 0 || visibleStaff.length > 0) && (
        <div className="flex flex-col overflow-hidden rounded-3xl branch-card bg-white shadow-sm">
          {/* Header row and body row each have their own [frozen cell, scrolling
              content] pair instead of relying on position:sticky. Sticky broke
              two different ways here: (1) sticky-left on a grid item's inline
              axis silently stops tracking scroll past ~300px in some browsers,
              and (2) once the hour column was pulled out into its own
              horizontally-non-scrolling flex sibling, any position:sticky
              nested inside the horizontally-scrolling div started resolving
              its containing block against THAT div (because overflow-x:auto
              alone makes an element "a scroll container" for sticky purposes,
              for both axes) instead of the real vertical scroller, breaking
              vertical stickiness too. Splitting header and body into separate
              rows — the header simply isn't part of any vertically-scrolling
              region, so it never needs to stick — sidesteps both bugs. The
              two rows' horizontal scroll positions are kept in sync manually. */}
          <div className="flex">
            <div className="h-14 w-10 shrink-0 border-b border-r border-ink-100 branch-head md:h-24" />
            <div ref={headerScrollRef} className="min-w-0 flex-1 overflow-hidden">
              <div
                className="grid"
                style={{
                  gridTemplateColumns: `repeat(${Math.max(visibleStaff.length, 1)}, minmax(88px, 1fr))`,
                }}
              >
                {staff.length === 0 ? (
                  <div className="flex h-14 items-center border-b border-ink-100 md:h-24 branch-head px-3 text-xs font-semibold text-ink-700">
                    {t("unassigned")}
                  </div>
                ) : (
                  visibleStaff.map((s) => {
                    const count = dayBlocks.filter((b) => b.staffId === s.id).length;
                    const ring = STAFF_RING[staffColor.get(s.id) ?? ""] ?? "ring-ink-400";
                    return (
                      <div
                        key={s.id}
                        title={s.name}
                        className="flex h-14 min-w-0 flex-col items-center justify-center gap-0.5 overflow-hidden border-b border-l border-ink-100 branch-head px-1 py-1 md:h-24 md:gap-1 md:py-2"
                      >
                        <div className="relative">
                          {s.avatarUrl ? (
                            <div className={`relative h-7 w-7 shrink-0 overflow-hidden rounded-full ring-2 ring-offset-1 ring-offset-primary-50 md:h-11 md:w-11 md:ring-offset-2 ${ring}`}>
                              <Image src={s.avatarUrl} alt="" fill className="object-cover" />
                            </div>
                          ) : (
                            <span
                              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ring-2 ring-white md:h-11 md:w-11 md:text-sm ${
                                staffColor.get(s.id) ?? "bg-ink-400"
                              }`}
                            >
                              {s.name.trim().charAt(0).toUpperCase() || "?"}
                            </span>
                          )}
                          {count > 0 && (
                            <span className="absolute -right-2 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-600 px-1 text-[9px] font-bold text-white ring-2 ring-white md:-right-1.5 md:h-[18px] md:min-w-[18px] md:text-[10px]">
                              {count}
                            </span>
                          )}
                        </div>
                        <span className="w-full truncate text-center text-[11px] font-semibold leading-tight text-ink-900 md:text-xs">{s.name}</span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          {branchName && visibleStaff.length === 1 && (
            // One staff member on screen: which branch this is, in its colour.
            <div
              className="flex items-center justify-center gap-2 px-3 py-1.5 text-xs font-bold text-white md:text-sm"
              style={{ backgroundImage: "linear-gradient(120deg, var(--branch, #5b3d8f), var(--branch-deep, #35215a))" }}
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" />
              <span className="truncate">
                {locale === "vi" ? "Đang ở chi nhánh" : locale === "fi" ? "Toimipiste" : "Branch"}: {branchName}
              </span>
            </div>
          )}
          <div className={`flex items-start overflow-y-auto ${GRID_MAX_H}`}>
            {/* items-start (instead of the flex row's default align-items:
                stretch) keeps both children at their true content height.
                Under stretch, the flex line's cross-size gets clamped to the
                container's own max-h-[70vh], and BOTH the frozen hour column
                and the scrollable body get squashed down to that clamped
                height — silently clipping away everything below it (visible
                as a blank white area past a certain scroll depth, worse the
                later a staff member's working hours end and the more
                non-working-hours overlay there is below the visible fold). */}
            <div className="flex shrink-0 flex-col bg-white" style={{ width: 40 }}>
              <div className="relative border-r border-ink-100" style={{ height: totalHours * HOUR_HEIGHT }}>
                {hourMarks.map((h) => (
                  <div
                    key={h}
                    className="absolute -translate-y-1/2 pr-1 text-right text-[10px] font-medium tabular-nums text-ink-400"
                    style={{ top: (h - startHour) * HOUR_HEIGHT, right: 0 }}
                  >
                    {String(h).padStart(2, "0")}:00
                  </div>
                ))}
                {nowInRange && isSameDay(anchorDate, now) && <NowLine label />}
              </div>
            </div>

            {/* Sideways only: overflow-x:auto alone would let this also scroll a few
                pixels vertically on its own (absolutely placed labels poking out
                below), sliding the grid away from the frozen hour column. */}
            <div ref={bodyScrollRef} onScroll={syncHeaderScroll} className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden">
          <div
            className="grid"
            style={{
              gridTemplateColumns: `repeat(${Math.max(visibleStaff.length, 1)}, minmax(88px, 1fr))`,
            }}
          >
            {(staff.length === 0 ? [{ id: "", name: "" }] : visibleStaff).map((s) => {
              const staffWindow = s.id ? getStaffWindow(s.id, anchorDate) : null;
              // While a drag is in flight OR its confirmation dialog is still
              // open, trust resizePreview over the saved window so the bar
              // stays drawn wherever it was dropped until the owner decides.
              const activeEdit =
                resizing?.staffId === s.id
                  ? resizing
                  : pendingHoursChange?.staffId === s.id
                    ? pendingHoursChange
                    : null;
              const openMinute =
                activeEdit?.edge === "open" && resizePreview !== null
                  ? resizePreview
                  : staffWindow?.openMinute;
              const closeMinute =
                activeEdit?.edge === "close" && resizePreview !== null
                  ? resizePreview
                  : staffWindow?.closeMinute;
              const openPx =
                openMinute !== undefined ? ((openMinute - startHour * 60) / 60) * HOUR_HEIGHT : null;
              const closePx =
                closeMinute !== undefined ? ((closeMinute - startHour * 60) / 60) * HOUR_HEIGHT : null;

              return (
                <div
                  key={s.id || "unassigned"}
                  ref={(el) => {
                    if (s.id) {
                      if (el) dayColumnRefs.current.set(s.id, el);
                      else dayColumnRefs.current.delete(s.id);
                    }
                  }}
                  className="relative cursor-pointer select-none border-l border-ink-100 bg-white [-webkit-touch-callout:none]"
                  style={{ height: totalHours * HOUR_HEIGHT }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => handleDrop(e, anchorDate, s.id || undefined, startHour)}
                  onClick={(e) => handleGridClick(e, anchorDate, s.id || undefined, startHour)}
                  {...gridPressHandlers(`day-${s.id || "unassigned"}`, anchorDate, s.id || undefined, startHour)}
                >
                  {renderPressMarker(`day-${s.id || "unassigned"}`)}
                  {hourMarks.map((h) => (
                    <div
                      key={h}
                      className="absolute w-full border-t border-ink-100"
                      style={{ top: (h - startHour) * HOUR_HEIGHT }}
                    />
                  ))}
                  {hourMarks.map((h) => (
                    <div
                      key={`${h}-half`}
                      className="absolute w-full border-t border-dashed border-ink-100/70"
                      style={{ top: (h - startHour + 0.5) * HOUR_HEIGHT }}
                    />
                  ))}
                  {!isOwner && viewerStaffId && s.id && ownHoursLoaded && staffHoursMap.has(s.id) && (
                    <>
                      {offHours([s.id], anchorDate).map((g) => (
                        <div key={g.top} className={`pointer-events-none absolute left-0 right-0 z-10 ${OFF_HOURS_BG}`} style={g} />
                      ))}
                      {openPx !== null && closePx !== null && (
                        <>
                          <div
                            className="pointer-events-none absolute left-0 right-0 z-20 border-t-2 border-primary-400"
                            style={{ top: Math.max(0, openPx) }}
                          />
                          <div
                            className="pointer-events-none absolute left-0 right-0 z-20 border-t-2 border-primary-400"
                            style={{ top: Math.max(0, closePx) }}
                          />
                        </>
                      )}
                    </>
                  )}
                  {isOwner && s.id && staffHoursMap.has(s.id) && (
                    <>
                      {offHours(
                        [s.id],
                        anchorDate,
                        staffWindow && openMinute !== undefined && closeMinute !== undefined ? { ...staffWindow, openMinute, closeMinute } : undefined
                      ).map((g) => (
                        <div key={g.top} className={`pointer-events-none absolute left-0 right-0 z-10 ${OFF_HOURS_BG}`} style={g} />
                      ))}
                      {/* Each handle is a tall, invisible touch target around a thin
                          visible bar — a 6px line is far too small to grab with a
                          finger. touch-none stops the page scrolling mid-drag. */}
                      {openPx !== null && (
                        <div
                          data-resize-handle
                          onPointerDown={(e) => startResize(s.id, "open", e)}
                          onClick={(e) => e.stopPropagation()}
                          className="absolute left-0 right-0 z-20 flex h-8 cursor-row-resize touch-none items-center"
                          style={{ top: openPx - 16 - (closePx !== null && closePx - openPx < 18 ? 10 : 0) }}
                          title={hd.dragStart}
                        >
                          <span
                            className={`pointer-events-none mx-1 block h-1.5 w-full rounded-full bg-primary-500 shadow ${
                              activeEdit?.edge === "open" ? "opacity-100" : "opacity-70"
                            }`}
                          />
                          {openMinute !== undefined && <HandleTime minute={openMinute} edge="open" dragging={resizing?.staffId === s.id && resizing.edge === "open"} />}
                        </div>
                      )}
                      {closePx !== null && (
                        <div
                          data-resize-handle
                          onPointerDown={(e) => startResize(s.id, "close", e)}
                          onClick={(e) => e.stopPropagation()}
                          className="absolute left-0 right-0 z-20 flex h-8 cursor-row-resize touch-none items-center"
                          style={{ top: closePx - 16 + (openPx !== null && closePx - openPx < 18 ? 10 : 0) }}
                          title={hd.dragEnd}
                        >
                          <span
                            className={`pointer-events-none mx-1 block h-1.5 w-full rounded-full bg-primary-500 shadow ${
                              activeEdit?.edge === "close" ? "opacity-100" : "opacity-70"
                            }`}
                          />
                          {closeMinute !== undefined && <HandleTime minute={closeMinute} edge="close" dragging={resizing?.staffId === s.id && resizing.edge === "close"} />}
                        </div>
                      )}
                    </>
                  )}
                  {(() => {
                    const columnBlocks = bookingsOnDay(anchorDate).filter(
                      (b) => (staff.length === 0 ? true : b.staffId === s.id)
                    );
                    const lanes = laneLayout(columnBlocks);
                    return columnBlocks.map((b) => renderBookingBlock(b, false, lanes.get(blockKey(b))));
                  })()}
                  {timeOffOnDay(anchorDate)
                    .filter((t) => staff.length === 0 || t.staffId === s.id)
                    .map((t) => renderTimeOffBlock(t))}
                  {nowInRange && isSameDay(anchorDate, now) && <NowLine />}
                </div>
              );
            })}
          </div>
            </div>
          </div>
        </div>
      )}

      {view === "week" && (
        <div className="flex flex-col overflow-hidden rounded-3xl branch-card bg-white shadow-sm">
          {/* See the matching comment in the day view for why header/body are
              split into separate rows instead of using position:sticky. */}
          <div className="flex">
            <div className="h-14 w-10 shrink-0 border-b border-r border-ink-100 branch-head" />
            <div ref={headerScrollRef} className="min-w-0 flex-1 overflow-hidden">
              <div className="grid" style={{ gridTemplateColumns: `repeat(7, minmax(120px, 1fr))` }}>
                {Array.from({ length: 7 }, (_, i) => addDays(rangeStart, i)).map((day) => {
                  const isToday = isSameDay(day, toZonedTime(new Date(), businessTimezone));
                  const count = bookingsOnDay(day).length;
                  return (
                    <div
                      key={day.toISOString()}
                      className="flex h-14 flex-col items-center justify-center gap-0.5 border-b border-l border-ink-100 branch-head px-2 text-center"
                    >
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                        {format(day, locale === "fi" ? "cccccc" : "EEE", { locale: dfLocale })}
                      </span>
                      <span
                        className={`flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-sm font-bold ${
                          isToday ? "bg-primary-600 text-white shadow" : "text-ink-900"
                        }`}
                      >
                        {format(day, "d")}
                        {count > 0 && !isToday && <span className="ml-1 h-1.5 w-1.5 rounded-full bg-primary-400" />}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className={`flex items-start overflow-y-auto ${GRID_MAX_H}`}>
            {/* See the matching comment in the day view for why items-start
                is required here (without it, content below a certain scroll
                depth silently disappears). */}
            <div className="flex shrink-0 flex-col bg-white" style={{ width: 40 }}>
              <div className="relative border-r border-ink-100" style={{ height: totalHours * HOUR_HEIGHT }}>
                {hourMarks.map((h) => (
                  <div
                    key={h}
                    className="absolute -translate-y-1/2 pr-1 text-right text-[10px] font-medium tabular-nums text-ink-400"
                    style={{ top: (h - startHour) * HOUR_HEIGHT, right: 0 }}
                  >
                    {String(h).padStart(2, "0")}:00
                  </div>
                ))}
                {nowInRange && isWithinInterval(now, { start: rangeStart, end: rangeEnd }) && (
                  <NowLine label />
                )}
              </div>
            </div>

            {/* Sideways only: overflow-x:auto alone would let this also scroll a few
                pixels vertically on its own (absolutely placed labels poking out
                below), sliding the grid away from the frozen hour column. */}
            <div ref={bodyScrollRef} onScroll={syncHeaderScroll} className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden">
          <div className="grid" style={{ gridTemplateColumns: `repeat(7, minmax(120px, 1fr))` }}>
            {Array.from({ length: 7 }, (_, i) => addDays(rangeStart, i)).map((day) => (
              <div
                key={day.toISOString()}
                className={`relative cursor-pointer select-none border-l border-ink-100 [-webkit-touch-callout:none] ${
                  isSameDay(day, now) ? "bg-peach-50/60" : "bg-white"
                }`}
                style={{ height: totalHours * HOUR_HEIGHT }}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, day, undefined, startHour)}
                onClick={(e) => handleGridClick(e, day, undefined, startHour)}
                {...gridPressHandlers(`week-${format(day, "yyyy-MM-dd")}`, day, undefined, startHour)}
              >
                {renderPressMarker(`week-${format(day, "yyyy-MM-dd")}`)}
                {/* Hours when none of the people shown work. */}
                {visibleStaff.length > 0 && businessHours.length > 0 && visibleStaff.every((s) => staffHoursMap.has(s.id)) &&
                  offHours(visibleStaff.map((s) => s.id), day).map((g) => (
                    <div key={g.top} className={`pointer-events-none absolute left-0 right-0 ${OFF_HOURS_BG}`} style={g} />
                  ))}
                {hourMarks.map((h) => (
                  <div
                    key={h}
                    className="absolute w-full border-t border-ink-100"
                    style={{ top: (h - startHour) * HOUR_HEIGHT }}
                  />
                ))}
                {hourMarks.map((h) => (
                  <div
                    key={`${h}-half`}
                    className="absolute w-full border-t border-dashed border-ink-100/70"
                    style={{ top: (h - startHour + 0.5) * HOUR_HEIGHT }}
                  />
                ))}
                {(() => {
                  // Same side-by-side lanes as the day view, so bookings by
                  // different staff at the same time don't stack on top of
                  // each other.
                  const dayBlocksForColumn = bookingsOnDay(day);
                  const lanes = laneLayout(dayBlocksForColumn);
                  return dayBlocksForColumn.map((b) => renderBookingBlock(b, true, lanes.get(blockKey(b))));
                })()}
                {timeOffOnDay(day).map((t) => renderTimeOffBlock(t, true))}
                {nowInRange && isSameDay(day, now) && <NowLine />}
              </div>
            ))}
          </div>
            </div>
          </div>
        </div>
      )}

      {view === "month" && (
        <div className="overflow-hidden rounded-3xl branch-card bg-white shadow-sm">
          <div className="grid grid-cols-7 branch-head text-center text-[10px] font-semibold uppercase tracking-wider text-ink-400">
            {Array.from({ length: 7 }, (_, i) => addDays(gridStart, i)).map((d) => (
              <div key={d.toISOString()} className="border-b border-ink-100 py-2.5">
                {format(d, locale === "fi" ? "cccccc" : "EEE", { locale: dfLocale })}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {Array.from(
              { length: Math.round((gridEnd.getTime() - gridStart.getTime()) / 86_400_000) + 1 },
              (_, i) => addDays(gridStart, i)
            ).map((day) => {
              const dayBookings = bookingsOnDay(day);
              const inMonth = isSameMonth(day, anchorDate);
              return (
                <button
                  key={day.toISOString()}
                  onClick={() => {
                    setAnchorDate(day);
                    setView("day");
                  }}
                  className={`group flex min-h-[84px] flex-col items-start justify-start border-b border-r border-ink-100 p-1.5 text-left transition-colors last:border-r-0 sm:min-h-[100px] sm:p-2 ${
                    inMonth ? "bg-white" : "bg-mist-50/70 text-ink-400"
                  } hover:bg-primary-50/60`}
                >
                  <span
                    className={`inline-flex h-6 min-w-6 items-center justify-center rounded-full px-1 text-xs font-bold ${
                      isSameDay(day, toZonedTime(new Date(), businessTimezone))
                        ? "bg-primary-600 text-white shadow"
                        : inMonth
                          ? "text-ink-900"
                          : "text-ink-400"
                    }`}
                  >
                    {format(day, "d")}
                  </span>
                  {dayBookings.length > 0 && (
                    <>
                      <p className="mt-1.5 inline-flex max-w-full items-center rounded-full bg-primary-50 px-1.5 py-0.5 text-[10px] font-semibold text-primary-700 group-hover:bg-white">
                        <span className="truncate">
                          {dayBookings.length}{" "}
                          {locale === "vi" ? "lịch" : locale === "fi" ? dayBookings.length === 1 ? "varaus" : "varausta" : dayBookings.length === 1 ? "booking" : "bookings"}
                        </span>
                      </p>
                      <div className="mt-1 flex flex-wrap gap-0.5">
                        {dayBookings.slice(0, 6).map((b) => (
                          <span
                            key={`${b.id}-${b.slotKey}`}
                            className={`h-1.5 w-1.5 rounded-full ${staffColor.get(b.staffId ?? "") ?? "bg-ink-400"}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Below the grid, not above it: every row above pushes the calendar down. */}
      {(view === "day" || view === "week") && services.length > 0 && (
        <p className="hidden text-[11px] text-ink-400 [@media(pointer:coarse)]:block">
          {locale === "vi"
            ? "Nhấn giữ khoảng 1 giây vào ô trống để tạo lịch hẹn mới."
            : locale === "fi"
              ? "Luo uusi varaus painamalla tyhjää kohtaa noin sekunnin ajan."
              : "Press and hold an empty slot for about a second to create a booking."}
        </p>
      )}

      {/* On phones the bar is docked to the bottom edge of the screen (like a
          native calendar), so it never covers the middle of the grid; on wider
          screens it floats at the bottom of the calendar. The spacer keeps the
          last hours scrollable above it. */}
      <div className="h-16 sm:hidden" aria-hidden />
      <div className="fixed inset-x-0 bottom-0 z-40 flex justify-center border-t border-ink-100 bg-white/95 px-1 pb-[max(0.375rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-md sm:sticky sm:inset-x-auto sm:bottom-4 sm:z-30 sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <div className="flex max-w-full items-center gap-0.5 rounded-full bg-white/90 p-1 ring-1 ring-black/5 sm:gap-1 sm:p-1.5 sm:shadow-xl sm:shadow-primary-900/10 sm:backdrop-blur-md">
          <button
            onClick={() => navigate(-1)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-primary-50 sm:h-9 sm:w-9"
            aria-label="Previous"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {/* The day / week / month being looked at; tapping it opens the date picker. */}
          <button
            onClick={() => setPickingDate(true)}
            title={locale === "vi" ? "Chọn ngày" : locale === "fi" ? "Valitse päivämäärä" : "Pick a date"}
            className={`flex items-center gap-1 rounded-full px-1.5 py-1 leading-tight transition-colors hover:bg-primary-50 sm:gap-1.5 sm:px-2 ${
              periodIsNow ? "text-primary-700" : "text-ink-900"
            }`}
          >
            <CalendarDays className="h-4 w-4 shrink-0 text-primary-500" />
            <span className="flex flex-col items-start">
              <span className="whitespace-nowrap text-xs font-bold tabular-nums" suppressHydrationWarning>
                {periodLabel}
              </span>
              {periodIsNow && <span className="text-[10px] font-semibold text-primary-500">{periodNowLabel}</span>}
            </span>
          </button>
          <button
            onClick={() => navigate(1)}
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-primary-50 sm:h-9 sm:w-9"
            aria-label="Next"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          {/* Back to today — lit up while looking at another day. */}
          <button
            onClick={() => setAnchorDate(toZonedTime(new Date(), businessTimezone))}
            title={t("today")}
            aria-label={t("today")}
            className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors sm:h-9 sm:w-9 ${
              periodIsNow ? "text-ink-300 hover:bg-primary-50" : "bg-[#f4ec7a] text-ink-900 shadow-sm hover:brightness-95"
            }`}
          >
            <span className="flex h-4 w-4 items-center justify-center rounded-full ring-2 ring-current">
              <span className="h-1.5 w-1.5 rounded-full bg-current" />
            </span>
          </button>
          <span className="mx-0.5 h-6 w-px bg-ink-100" />
          {(["day", "week", "month"] as ViewMode[]).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`rounded-full px-2 py-2 text-xs font-semibold transition-all sm:px-3.5 ${
                view === v
                  ? "bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-md"
                  : "text-ink-700 hover:bg-primary-50"
              }`}
            >
              {tDash("viewModes." + v)}
            </button>
          ))}
        </div>
      </div>

      {pickingDate && (
        <CalendarDatePicker
          locale={locale}
          selected={anchorDate}
          today={now}
          onPickDay={(d) => {
            setAnchorDate(d);
            setPickingDate(false);
          }}
          onPickWeek={(monday) => {
            setAnchorDate(monday);
            setView("week");
            setPickingDate(false);
          }}
          onClose={() => setPickingDate(false)}
        />
      )}

      {activeBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4">
          <div className="card max-h-[calc(100dvh-2rem)] w-full max-w-sm animate-slide-up overflow-y-auto overscroll-contain p-6">
            <div className="mb-4 flex items-start justify-between">
              <div>
                <p className="font-bold text-ink-900">{activeBooking.customerName}</p>
                {activeBooking.customerPhone && (
                  <p className="text-sm text-ink-400">{activeBooking.customerPhone}</p>
                )}
                {activeBooking.customerEmail && (
                  <p className="text-sm text-ink-400">{activeBooking.customerEmail}</p>
                )}
              </div>
              <div className="flex items-center gap-3">
                {activeBooking.status !== "CANCELLED" && canActOn(activeBooking.staffId) && (
                  <button
                    onClick={() => startEditBooking(activeBooking)}
                    className="text-ink-400 hover:text-primary-600"
                    aria-label={locale === "vi" ? "Sửa cuộc hẹn" : locale === "fi" ? "Muokkaa varausta" : "Edit booking"}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                )}
                <button
                  onClick={() => {
                    setActiveBooking(null);
                    setCustomerDetail(null);
                    setShowCancelPicker(false);
                    setCancelError(null);
                  }}
                  className="text-ink-400"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            {isOwner && <BookingLoyaltyCard glance={loyalty[activeBooking.customerId]} locale={locale} />}
            <div className="space-y-1.5 text-sm">
              {activeBooking.slots.length > 1 && (
                <p className="flex items-center gap-1.5 rounded-lg bg-primary-50 px-2.5 py-1.5 text-xs font-semibold text-primary-800">
                  <Link2 className="h-3.5 w-3.5 shrink-0" />
                  {G.hint(activeBooking.slots.length)}
                </p>
              )}
              {activeVisit && activeVisit.n > activeBooking.slots.length && (
                <p className="flex items-center gap-1.5 rounded-lg bg-primary-50 px-2.5 py-1.5 text-xs font-semibold text-primary-800">
                  <Link2 className="h-3.5 w-3.5 shrink-0" />
                  {G.visit(activeVisit.n)}
                </p>
              )}
              <ul className="space-y-2">
                {activeBooking.slots.map((sl) => (
                  <li key={sl.key} className="rounded-lg border border-ink-100 p-2">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-medium text-ink-900">
                        {sl.kind === "extra" ? "+ " : ""}
                        {sl.name}
                      </p>
                      <p className="shrink-0 text-sm font-semibold text-ink-900">
                        {formatMoney((sl.kind === "primary" ? activeBooking.price?.primaryGrossCents : null) ?? sl.priceCents, activeBooking.currency, locale)}
                      </p>
                    </div>
                    <p className="text-xs text-ink-400">
                      {formatInTimeZone(sl.startsAt, businessTimezone, "HH:mm")}–
                      {formatInTimeZone(sl.endsAt, businessTimezone, "HH:mm")}
                      {sl.staffName ? ` · ${sl.staffName}` : ""}
                    </p>
                    {sl.kind === "extra" && sl.note && <p className="mt-1 whitespace-pre-line text-xs text-ink-700">{sl.note}</p>}
                  </li>
                ))}
                {activeBooking.addOns.map((a) => (
                  <li key={`addon-${a.name}`} className="flex items-start justify-between gap-3 rounded-lg border border-ink-100 p-2">
                    <p className="font-medium text-ink-700">+ {a.name}</p>
                    <p className="shrink-0 text-sm font-semibold text-ink-900">
                      {formatMoney(a.priceCents, activeBooking.currency, locale)}
                    </p>
                  </li>
                ))}
              </ul>
              <p className="text-ink-700">
                {new Date(activeBooking.startsAt).toLocaleString(
                  locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US",
                  { dateStyle: "medium", timeStyle: "short", timeZone: businessTimezone }
                )}
              </p>
              {activeBooking.createdAt && (
                <p className="flex items-center gap-1.5 text-xs text-ink-400">
                  {activeBooking.source === "WEBSITE" ? (
                    <Globe className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  ) : (
                    <UserPen className="h-3.5 w-3.5 shrink-0 text-primary-500" />
                  )}
                  <span>
                    {locale === "vi"
                      ? activeBooking.source === "WEBSITE"
                        ? "Khách đặt online lúc "
                        : "Salon thêm lúc "
                      : locale === "fi"
                        ? activeBooking.source === "WEBSITE"
                          ? "Asiakas varasi verkossa "
                          : "Salonki lisäsi "
                        : activeBooking.source === "WEBSITE"
                          ? "Booked online at "
                          : "Added by the salon at "}
                    <span className="font-semibold text-ink-700">
                      {formatInTimeZone(activeBooking.createdAt, businessTimezone, locale === "fi" ? "d.M.yyyy 'klo' HH.mm" : "HH:mm, dd/MM/yyyy")}
                    </span>
                  </span>
                </p>
              )}
              {activeBooking.price && (
                <div className="border-t border-ink-100 pt-2">
                  <PriceLines price={activeBooking.price} currency={activeBooking.currency} locale={locale} />
                </div>
              )}
              <div className="flex items-center justify-between border-t border-ink-100 pt-2">
                <span className="text-sm font-medium text-ink-700">
                  {activeBooking.price ? leftToCollect(locale) : locale === "vi" ? "Tổng cộng (cần thu)" : locale === "fi" ? "Yhteensä (perittävä)" : "Total to collect"}
                </span>
                <span className="text-lg font-bold text-ink-900">
                  {formatMoney(activeBooking.priceCents, activeBooking.currency, locale)}
                </span>
              </div>
              {!activeBooking.price?.lines.some((l) => l.kind === "salonCard" || l.kind === "pointsCard") && <OutsideCardWarning note={activeBooking.customerNote} locale={locale} />}
              {activeBooking.customerNote && (
                <p className="rounded-lg bg-mist-50 p-2 text-ink-700">
                  {activeBooking.customerNote}
                </p>
              )}
              <BookingStatusBadge status={activeBooking.status} />
              {/* No-show protection: the confirm request's answer, and the customer's record here. */}
              {activeBooking.status === "PENDING_APPROVAL" && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2.5 text-xs text-amber-900">
                  <p className="flex items-start gap-1.5 font-semibold">
                    <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    {P.pendingApprovalHint((activeBooking.noShows ?? 0) + (activeBooking.lateCancels ?? 0))}
                  </p>
                  {canActOn(activeBooking.staffId) && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button disabled={updating} onClick={() => decideApproval(activeBooking.id, "approve")} className="btn-primary !px-3 !py-1.5 text-xs">
                        {P.approve}
                      </button>
                      <button disabled={updating} onClick={() => decideApproval(activeBooking.id, "decline")} className="btn-outline !border-berry-400 !px-3 !py-1.5 text-xs !text-berry-500">
                        {P.decline}
                      </button>
                    </div>
                  )}
                </div>
              )}
              {isUnconfirmed(activeBooking) && (
                <div className="rounded-xl border border-dashed border-amber-400 bg-amber-50 px-3 py-2.5 text-xs text-amber-900">
                  <p className="flex items-start gap-1.5">
                    <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span><span className="font-semibold">{P.unconfirmed}.</span> {P.unconfirmedHint}</span>
                  </p>
                  {canActOn(activeBooking.staffId) && (
                    <button disabled={updating} onClick={() => markCustomerConfirmed(activeBooking.id)} className="btn-outline mt-2 !border-amber-500 !px-3 !py-1.5 text-xs !text-amber-800">
                      <Check className="h-3.5 w-3.5" /> {P.markConfirmed}
                    </button>
                  )}
                </div>
              )}
              {activeBooking.status === "CONFIRMED" && activeBooking.confirmedAt && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                  <Check className="h-3.5 w-3.5" />
                  {activeBooking.confirmRequestedAt && activeBooking.confirmedAt >= activeBooking.confirmRequestedAt ? P.confirmedByCustomer : P.confirmedBySalon}
                </p>
              )}
              {((activeBooking.noShows ?? 0) > 0 || (activeBooking.lateCancels ?? 0) > 0) && (
                <p className="text-xs font-semibold text-berry-500">{P.reliability(activeBooking.noShows ?? 0, activeBooking.lateCancels ?? 0)}</p>
              )}
              {!canActOn(activeBooking.staffId) && (
                <p className="flex items-start gap-1.5 rounded-lg bg-mist-50 px-3 py-2 text-xs text-ink-700">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-400" />
                  {locale === "vi"
                    ? `Lịch hẹn của ${activeBooking.staffName ?? "nhân viên khác"} — bạn chỉ xem được, không thao tác được.`
                    : locale === "fi"
                      ? `Varaus kuuluu henkilölle ${activeBooking.staffName ?? "toinen työntekijä"} — voit vain katsoa sitä.`
                      : `${activeBooking.staffName ?? "Another staff member"}'s booking — you can only view it.`}
                </p>
              )}
              {canActOn(activeBooking.staffId) && canViewCustomerDetails && <button
                type="button"
                onClick={() => {
                  setLoadingCustomerDetail(true);
                  setCustomerDetail(null);
                  fetch(`/api/business/customers/${activeBooking.customerId}`)
                    .then((r) => (r.ok ? r.json() : null))
                    .then((data) => setCustomerDetail(data))
                    .finally(() => setLoadingCustomerDetail(false));
                }}
                className="font-medium text-primary-600 hover:underline"
              >
                {locale === "vi" ? "Chi tiết khách hàng" : locale === "fi" ? "Asiakkaan tiedot" : "Customer details"}
              </button>}
              {renderCustomerDetail()}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {activeBooking.status === "CONFIRMED" && canActOn(activeBooking.staffId) && (
                <>
                  <button
                    disabled={updating}
                    onClick={() => openCheckout(activeBooking)}
                    className="btn-primary !bg-primary-500 !px-3 !py-1.5 text-xs hover:!bg-primary-600"
                  >
                    {locale === "vi" ? "Đến quầy thanh toán" : locale === "fi" ? "Maksu kassalla" : "Pay at the counter"}
                  </button>
                  <button
                    disabled={updating}
                    onClick={() => updateStatus(activeBooking.id, "COMPLETED")}
                    className="btn-primary !bg-sage-500 !px-3 !py-1.5 text-xs hover:!bg-sage-600"
                  >
                    {locale === "vi" ? "Hoàn thành" : locale === "fi" ? "Valmis" : "Complete"}
                  </button>
                  <button
                    disabled={updating}
                    onClick={() => updateStatus(activeBooking.id, "NO_SHOW")}
                    className="btn-outline !px-3 !py-1.5 text-xs"
                  >
                    {locale === "vi" ? "Không đến" : locale === "fi" ? "Ei saapunut" : "No-show"}
                  </button>
                  <button
                    disabled={updating}
                    onClick={() => setShowCancelPicker(true)}
                    className="btn-outline !border-berry-400 !px-3 !py-1.5 text-xs !text-berry-500"
                  >
                    {locale === "vi" ? "Huỷ" : locale === "fi" ? "Peruuta" : "Cancel"}
                  </button>
                </>
              )}
              {/* Marked completed by mistake, or the customer never came. */}
              {activeBooking.status === "COMPLETED" && isOwner && (
                <button
                  disabled={updating}
                  onClick={() => {
                    setCancelError(null);
                    setShowCancelPicker(true);
                  }}
                  className="btn-outline !border-berry-400 !px-3 !py-1.5 text-xs !text-berry-500"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {locale === "vi" ? "Xoá khỏi lịch" : locale === "fi" ? "Poista kalenterista" : "Remove from calendar"}
                </button>
              )}
              {/* The owner can send it to another branch where the same person works. */}
              {isOwner && ["CONFIRMED", "PENDING_PAYMENT"].includes(activeBooking.status) && (
                <MoveBranchButton
                  key={activeBooking.id}
                  bookingId={activeBooking.id}
                  locale={locale}
                  customerHasEmail={activeBooking.customerHasEmail}
                  onMoved={(name, emailed) => {
                    setActiveBooking(null);
                    reloadBookings();
                    setNotice(
                      locale === "vi"
                        ? `Đã chuyển lịch hẹn sang ${name}${emailed ? " và gửi email cho khách" : ""}`
                        : locale === "fi" ? `Siirretty toimipisteeseen ${name}${emailed ? " ja asiakkaalle lähetettiin sähköposti" : ""}` : `Moved to ${name}${emailed ? " and emailed the customer" : ""}`
                    );
                  }}
                />
              )}
            </div>

            {cancelError && <p className="mt-3 rounded-xl bg-berry-50 px-3 py-2 text-xs font-medium text-berry-600">{cancelError}</p>}
            {showCancelPicker && (
              <div className="mt-4 space-y-2 rounded-xl border border-ink-100 p-3">
                <p className="text-sm font-medium text-ink-900">
                  {locale === "vi" ? "Lý do hủy?" : locale === "fi" ? "Peruutuksen syy?" : "Reason for cancelling?"}
                </p>
                {activeBooking.status === "COMPLETED" && (
                  <p className="text-xs text-ink-500">
                    {locale === "vi" ? "Lịch hẹn sẽ biến mất khỏi lịch. Hồ sơ khách vẫn được giữ." : locale === "fi" ? "Varaus poistuu kalenterista. Asiakkaan tiedot säilyvät." : "The booking leaves the calendar. The customer's profile is kept."}
                  </p>
                )}
                <div className="flex flex-col gap-2">
                  <button
                    disabled={updating}
                    onClick={() => updateStatus(activeBooking.id, "NO_SHOW")}
                    className="btn-outline !justify-start !px-3 !py-2 text-xs"
                  >
                    {locale === "vi" ? "Khách hàng không đến" : locale === "fi" ? "Asiakas ei saapunut" : "Customer didn't show up"}
                  </button>
                  <button
                    disabled={updating}
                    onClick={() => updateStatus(activeBooking.id, "CANCELLED", "CANCELLED_BY_CUSTOMER")}
                    className="btn-outline !justify-start !px-3 !py-2 text-xs"
                  >
                    {locale === "vi" ? "Hủy từ phía khách hàng" : locale === "fi" ? "Asiakas perui" : "Cancelled by the customer"}
                  </button>
                  <button
                    disabled={updating}
                    onClick={() => updateStatus(activeBooking.id, "CANCELLED", "CANCELLED_BY_SALON")}
                    className="btn-outline !justify-start !px-3 !py-2 text-xs"
                  >
                    {locale === "vi" ? "Hủy từ phía salon" : locale === "fi" ? "Salonki perui" : "Cancelled by the salon"}
                  </button>
                  <button
                    disabled={updating}
                    onClick={() => setShowCancelPicker(false)}
                    className="btn-ghost !px-3 !py-2 text-xs"
                  >
                    {locale === "vi" ? "Đóng" : locale === "fi" ? "Sulje" : "Close"}
                  </button>
                </div>
              </div>
            )}

            {/* Repeat every N weeks, and "remind the customer to book again". */}
            {canActOn(activeBooking.staffId) && activeBooking.status !== "PENDING_APPROVAL" && (
              <BookingRepeatControls
                key={`${activeBooking.id}-${activeBooking.recurringEveryWeeks ?? 0}-${activeBooking.rebookReminderAt ?? ""}`}
                bookingId={activeBooking.id}
                locale={locale}
                timezone={businessTimezone}
                recurringEveryWeeks={activeBooking.recurringEveryWeeks ?? null}
                rebookReminderAt={activeBooking.rebookReminderAt ?? null}
                rebookReminderSentAt={activeBooking.rebookReminderSentAt ?? null}
                customerHasEmail={activeBooking.customerHasEmail}
                canRepeat={activeBooking.status === "CONFIRMED" || activeBooking.status === "COMPLETED"}
                onChanged={async () => {
                  await reloadBookings();
                  // The open panel shows the series / reminder it just got.
                  const fresh = await fetch(`/api/business/bookings/${activeBooking.id}`).then((r) => (r.ok ? r.json() : null)).catch(() => null);
                  if (fresh) setActiveBooking((prev) => (prev && prev.id === fresh.id ? { ...prev, ...fresh } : prev));
                }}
              />
            )}

            {/* What was collected for this booking — the owner, or the staff
                member who did it, reports it for the owner to approve. */}
            {(activeBooking.status === "CONFIRMED" || activeBooking.status === "COMPLETED") &&
              (isOwner || (!!viewerStaffId && activeBooking.staffId === viewerStaffId)) &&
              (() => {
                // A service another staff member did in this visit is their own report.
                const ownStaff = bookings.find((x) => x.id === activeBooking.id)?.staffId ?? activeBooking.staffId;
                const extraId =
                  (activeBooking as Partial<CalendarBlock>).slotKey && (activeBooking as Partial<CalendarBlock>).slotKey !== "primary" && activeBooking.staffId && activeBooking.staffId !== ownStaff
                    ? (activeBooking as Partial<CalendarBlock>).slotKey
                    : undefined;
                return extraId ? (
                  <IncomeReportButton key={extraId} extraServiceId={extraId} locale={locale} />
                ) : (
                  <IncomeReportButton key={activeBooking.id} bookingId={activeBooking.id} locale={locale} />
                );
              })()}

            {activeBooking.status !== "CANCELLED" && canActOn(activeBooking.staffId) && new Date(activeBooking.endsAt) <= new Date() && (
              <div className="mt-4 border-t border-ink-100 pt-4">
                <p className="mb-1.5 text-xs font-semibold text-ink-900">
                  {locale === "vi" ? "Đánh giá khách hàng này" : locale === "fi" ? "Arvioi tämä asiakas" : "Rate this customer"}
                </p>
                {activeBooking.customerReviewRating ? (
                  <>
                    <div className="flex flex-wrap items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < activeBooking.customerReviewRating! ? "fill-coral-500 text-coral-500" : "text-ink-100"
                          }`}
                        />
                      ))}
                      {activeBooking.customerReviewStatus === "PENDING" && (
                        <span className="ml-1.5 inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700">
                          <Clock className="h-3 w-3" />
                          {locale === "vi" ? "Chờ chủ salon duyệt" : locale === "fi" ? "Odottaa omistajan hyväksyntää" : "Waiting for the owner's approval"}
                        </span>
                      )}
                    </div>
                    {activeBooking.customerReviewStatus === "PENDING" &&
                      (isOwner && activeBooking.customerReviewId ? (
                        <div className="mt-2 flex gap-2">
                          <button
                            type="button"
                            disabled={ratingCustomer}
                            onClick={() => decideCustomerReview(activeBooking.id, activeBooking.customerReviewId!, true)}
                            className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                          >
                            <Check className="h-3.5 w-3.5" />
                            {locale === "vi" ? "Duyệt" : locale === "fi" ? "Hyväksy" : "Approve"}
                          </button>
                          <button
                            type="button"
                            disabled={ratingCustomer}
                            onClick={() => decideCustomerReview(activeBooking.id, activeBooking.customerReviewId!, false)}
                            className="inline-flex items-center gap-1 rounded-full border border-ink-100 px-3.5 py-1.5 text-xs font-semibold text-ink-700 hover:bg-ink-50 disabled:opacity-50"
                          >
                            <X className="h-3.5 w-3.5" />
                            {locale === "vi" ? "Không duyệt" : locale === "fi" ? "Hylkää" : "Decline"}
                          </button>
                        </div>
                      ) : (
                        <p className="mt-1 text-[11px] text-ink-400">
                          {locale === "vi"
                            ? "Khách chỉ nhận được email báo số sao sau khi chủ salon duyệt."
                            : locale === "fi" ? "Asiakas saa sähköpostin tähtimäärästä, kun omistaja hyväksyy sen." : "The customer is emailed the star count once the owner approves it."}
                        </p>
                      ))}
                  </>
                ) : (
                  <>
                    <div className="flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          disabled={ratingCustomer}
                          onClick={() => rateCustomer(activeBooking.id, i + 1)}
                        >
                          <Star className="h-5 w-5 text-ink-100 hover:fill-coral-400 hover:text-coral-400" />
                        </button>
                      ))}
                    </div>
                    <p className="mt-1 text-[11px] text-ink-400">
                      {isOwner
                        ? locale === "vi"
                          ? "Chỉ dùng nội bộ — khách chỉ nhận được email báo số sao, không thấy ghi chú của bạn."
                          : locale === "fi" ? "Vain sisäiseen käyttöön – asiakas saa sähköpostilla tähtimäärän, ei koskaan lisäämääsi muistiinpanoa." : "Internal only — the customer is emailed the star count, never any note you add."
                        : locale === "vi"
                          ? "Chỉ dùng nội bộ — chủ salon duyệt xong, khách mới nhận được email báo số sao."
                          : locale === "fi" ? "Vain sisäiseen käyttöön – kun omistaja hyväksyy, asiakas saa sähköpostilla tähtimäärän." : "Internal only — once the owner approves, the customer is emailed the star count."}
                    </p>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {editBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4">
          <div className="card flex w-full max-w-sm animate-slide-up flex-col p-6" style={{ maxHeight: "90vh" }}>
            <div className="mb-4 flex items-start justify-between">
              <p className="font-bold text-ink-900">
                {locale === "vi" ? "Sửa cuộc hẹn" : locale === "fi" ? "Muokkaa varausta" : "Edit booking"}
              </p>
              <button onClick={() => setEditBooking(null)} className="text-ink-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            {editTabs.length > 1 && (
              <div role="tablist" aria-label={G.tabs} className="-mx-1 mb-4 flex shrink-0 gap-2 overflow-x-auto px-1 pb-1">
                {editTabs.map(({ draft }, i) => {
                  const on = i === editTab;
                  return (
                    <button
                      key={`${draft.bookingId}|${draft.slotKey ?? ""}`}
                      type="button"
                      role="tab"
                      aria-selected={on}
                      onClick={() => setEditTab(i)}
                      className={`min-w-[8.5rem] max-w-[11rem] flex-1 rounded-xl border px-3 py-2 text-left transition ${
                        on ? "border-[#2e1a47] bg-[#2e1a47] text-white" : "border-ink-100 bg-white text-ink-700 hover:bg-mist-50"
                      }`}
                    >
                      <span className={`flex items-center gap-1 text-xs font-semibold ${on ? "text-[#e8d3a6]" : "text-ink-500"}`}>
                        <Link2 className="h-3 w-3 shrink-0" aria-hidden />
                        {formatInTimeZone(draft.startsAt, businessTimezone, "HH:mm")}
                        <span className="truncate">{staff.find((x) => x.id === draft.staffId)?.name ?? ""}</span>
                      </span>
                      <span className="block truncate text-sm font-semibold">{draft.serviceName}</span>
                    </button>
                  );
                })}
              </div>
            )}
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
              <div>
                <label className="label">{locale === "vi" ? "Ngày & giờ" : locale === "fi" ? "Päivä ja aika" : "Date & time"}</label>
                <QuarterHourField
                  value={format(toZonedTime(editBooking.startsAt, businessTimezone), "yyyy-MM-dd'T'HH:mm")}
                  onChange={(v) => {
                    if (!v) return;
                    const newStartsAt = fromZonedTime(v, businessTimezone);
                    // Keep the duration the salon already set for this booking
                    // (default or manually adjusted) — moving the start time
                    // shouldn't silently shrink or stretch it.
                    const durationMs = editBooking.endsAt.getTime() - editBooking.startsAt.getTime();
                    setEditBooking({
                      ...editBooking,
                      startsAt: newStartsAt,
                      endsAt: new Date(newStartsAt.getTime() + durationMs),
                    });
                  }}
                />
              </div>
              <div>
                <label className="label">{locale === "vi" ? "Giờ kết thúc" : locale === "fi" ? "Päättymisaika" : "End time"}</label>
                <input
                  type="time"
                  className="input"
                  value={format(toZonedTime(editBooking.endsAt, businessTimezone), "HH:mm")}
                  onChange={(e) => {
                    if (!e.target.value) return;
                    const dateStr = format(toZonedTime(editBooking.startsAt, businessTimezone), "yyyy-MM-dd");
                    setEditBooking({
                      ...editBooking,
                      endsAt: fromZonedTime(`${dateStr}T${e.target.value}:00`, businessTimezone),
                    });
                  }}
                />
                <p className="mt-1 text-xs text-ink-400">
                  {locale === "vi"
                    ? "Có thể rút ngắn hoặc kéo dài thời lượng cuộc hẹn này."
                    : locale === "fi" ? "Lyhennä tai pidennä tämän yhden varauksen kestoa." : "Shorten or extend this one appointment's duration."}
                </p>
              </div>
              {staff.length > 0 && (
                <div>
                  <label className="label">{locale === "vi" ? "Nhân viên" : locale === "fi" ? "Työntekijä" : "Staff"}</label>
                  <select
                    className="input"
                    value={editBooking.staffId}
                    // Another staff member, same service at the same price.
                    onChange={(e) => setEditBooking({ ...editBooking, staffId: e.target.value })}
                  >
                    {staffForService(staff, services, editBooking.serviceId, editBooking.staffId).map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label className="label">{locale === "vi" ? "Dịch vụ" : locale === "fi" ? "Palvelu" : "Service"}</label>
                <select
                  className="input"
                  value={editBooking.serviceId}
                  onChange={(e) => {
                    const sv = services.find((s) => s.id === e.target.value);
                    if (!sv) return;
                    setEditBooking({
                      ...editBooking,
                      serviceId: sv.id,
                      serviceName: sv.name,
                      addOnIds: [],
                      priceAmount: String(fromSmallestUnit(sv.staffPrices?.[editBooking.staffId] ?? sv.priceCents, sv.currency)),
                      currency: sv.currency,
                      endsAt: addMinutes(editBooking.startsAt, sv.durationMin),
                    });
                  }}
                >
                  {editServiceOptions(services, editBooking).map((sv) => (
                    <option key={sv.id} value={sv.id}>
                      {sv.name}
                      {sv.priceCents === null ? "" : ` — ${formatMoney(sv.priceCents, sv.currency, locale)}`}
                    </option>
                  ))}
                </select>
              </div>
              {(!editBooking.slotKey || editBooking.slotKey === "primary") && addOnsForService(addOns, editBooking.serviceId).length > 0 && (
                <div>
                  <label className="label">{locale === "vi" ? "Dịch vụ phụ" : locale === "fi" ? "Lisäpalvelut" : "Add-ons"}</label>
                  <div className="space-y-1.5">
                    {addOnsForService(addOns, editBooking.serviceId).map((a) => (
                      <label
                        key={a.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-ink-100 px-3 py-2 text-sm"
                      >
                        <span className="flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={editBooking.addOnIds.includes(a.id)}
                            onChange={() => toggleEditBookingAddOn(a)}
                          />
                          {a.name}
                        </span>
                        <span className="text-ink-700">{formatMoney(a.priceCents, editBooking.currency, locale)}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <label className="label">
                  {editBooking.discount ? priceBefore(locale) : locale === "vi" ? "Giá" : locale === "fi" ? "Hinta" : "Price"} ({editBooking.currency})
                </label>
                <input
                  type="number"
                  min="0"
                  className="input"
                  value={editBooking.priceAmount}
                  onChange={(e) => setEditBooking({ ...editBooking, priceAmount: e.target.value })}
                />
                {editBooking.discount && (
                  <PricePreview
                    edit={editBooking.discount}
                    slotKey={editBooking.slotKey ?? "primary"}
                    listCents={toSmallestUnit(Number(editBooking.priceAmount) || 0, editBooking.currency)}
                    addOnSum={addOns.filter((a) => editBooking.addOnIds.includes(a.id)).reduce((sum, a) => sum + a.priceCents, 0)}
                    currency={editBooking.currency}
                    locale={locale}
                  />
                )}
              </div>
              <div>
                <label className="label">{locale === "vi" ? "Tên khách hàng" : locale === "fi" ? "Asiakkaan nimi" : "Customer name"}</label>
                <input
                  required
                  className="input"
                  value={editBooking.customerName}
                  onChange={(e) => setEditBooking({ ...editBooking, customerName: e.target.value })}
                  autoComplete="off"
                />
              </div>
              <div>
                <label className="label">{locale === "vi" ? "Số điện thoại" : locale === "fi" ? "Puhelinnumero" : "Phone number"}</label>
                <input
                  className="input"
                  value={editBooking.customerPhone}
                  onChange={(e) => setEditBooking({ ...editBooking, customerPhone: e.target.value })}
                  autoComplete="off"
                />
              </div>
              <div>
                <label className="label">
                  Email ({locale === "vi" ? "không bắt buộc" : locale === "fi" ? "valinnainen" : "optional"})
                </label>
                <input
                  type="email"
                  className="input"
                  value={editBooking.customerEmail}
                  onChange={(e) => setEditBooking({ ...editBooking, customerEmail: e.target.value })}
                />
              </div>
              <div>
                <label className="label">
                  {locale === "vi" ? "Ghi chú" : locale === "fi" ? "Muistiinpano" : "Note"} ({locale === "vi" ? "không bắt buộc" : locale === "fi" ? "valinnainen" : "optional"})
                </label>
                <textarea
                  rows={2}
                  className="input"
                  value={editBooking.customerNote}
                  onChange={(e) => setEditBooking({ ...editBooking, customerNote: e.target.value })}
                />
              </div>
            </div>
            {editBooking.endsAt <= editBooking.startsAt && (
              <p className="mt-2 text-sm text-berry-500">
                {locale === "vi"
                  ? "Giờ kết thúc phải sau giờ bắt đầu."
                  : locale === "fi" ? "Päättymisajan on oltava alkamisajan jälkeen." : "End time must be after the start time."}
              </p>
            )}
            {editError && <p className="mt-2 text-sm text-berry-500">{editError}</p>}
            <div className="mt-4 flex shrink-0 gap-2">
              <button
                disabled={
                  savingEdit ||
                  !editBooking.customerName.trim() ||
                  editTabs.some((t) => t.draft.endsAt <= t.draft.startsAt)
                }
                onClick={submitEditBooking}
                className="btn-primary"
              >
                {savingEdit && <Loader2 className="h-4 w-4 animate-spin" />}
                {locale === "vi" ? "Lưu" : locale === "fi" ? "Tallenna" : "Save"}
              </button>
              <button onClick={() => setEditBooking(null)} className="btn-ghost">
                {locale === "vi" ? "Huỷ" : locale === "fi" ? "Peruuta" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}

      {checkout && !checkoutDone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4">
          <div className="card flex w-full max-w-sm animate-slide-up flex-col p-6" style={{ maxHeight: "90vh" }}>
            <div className="mb-4 flex items-start justify-between">
              <p className="font-bold text-ink-900">
                {locale === "vi" ? "Đến quầy thanh toán" : locale === "fi" ? "Maksu kassalla" : "Pay at the counter"}
              </p>
              <button onClick={() => setCheckout(null)} className="text-ink-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
              <div className="space-y-2">
                {checkout.lines.map((line, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="flex-1 truncate text-sm text-ink-700">{line.name}</span>
                    <input
                      type="number"
                      min={0}
                      step="0.01"
                      className="input !w-24 text-right"
                      value={line.unitPriceAmount}
                      onChange={(e) => {
                        const lines = [...checkout.lines];
                        lines[i] = { ...lines[i], unitPriceAmount: e.target.value };
                        setCheckout({ ...checkout, lines });
                      }}
                    />
                    <span className="text-xs text-ink-400">{checkout.currency}</span>
                  </div>
                ))}
              </div>
              <p className="flex justify-between border-t border-ink-100 pt-2 text-sm font-semibold text-ink-900">
                <span>{locale === "vi" ? "Tổng cộng" : locale === "fi" ? "Yhteensä" : "Total"}</span>
                <span>
                  {formatMoney(
                    checkout.lines.reduce(
                      (sum, l) => sum + toSmallestUnit(Number(l.unitPriceAmount) || 0, checkout.currency) * l.qty,
                      0
                    ),
                    checkout.currency,
                    locale
                  )}
                </span>
              </p>
              <div>
                <label className="label">
                  {locale === "vi" ? "Hình thức thanh toán" : locale === "fi" ? "Maksutapa" : "Payment method"}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(["CASH", "BANK_TRANSFER", "GIFT_CARD"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setCheckout({ ...checkout, paymentMethod: m })}
                      className={`rounded-lg border px-2 py-2 text-xs font-medium ${
                        checkout.paymentMethod === m
                          ? "border-primary-500 bg-primary-50 text-primary-600"
                          : "border-ink-100 text-ink-700"
                      }`}
                    >
                      {m === "CASH"
                        ? locale === "vi"
                          ? "Tiền mặt"
                          : locale === "fi" ? "Käteinen" : "Cash"
                        : m === "BANK_TRANSFER"
                          ? locale === "vi"
                            ? "Qua ngân hàng"
                            : locale === "fi" ? "Tilisiirto" : "Bank transfer"
                          : locale === "vi"
                            ? "Thẻ quà tặng"
                            : locale === "fi" ? "Lahjakortti" : "Gift card"}
                    </button>
                  ))}
                </div>
              </div>
              {checkout.paymentMethod === "GIFT_CARD" && (
                <div>
                  <label className="label">{locale === "vi" ? "Mã thẻ quà tặng" : locale === "fi" ? "Lahjakortin koodi" : "Gift card code"}</label>
                  <input
                    className="input"
                    value={checkout.giftCardCode}
                    onChange={(e) => setCheckout({ ...checkout, giftCardCode: e.target.value })}
                  />
                </div>
              )}
              <div>
                <label className="label">
                  {locale === "vi" ? "Thêm thông tin vào biên lai" : locale === "fi" ? "Lisää tietoja kuittiin" : "Add info to the receipt"}
                </label>
                <textarea
                  className="input"
                  rows={2}
                  value={checkout.note}
                  onChange={(e) => setCheckout({ ...checkout, note: e.target.value })}
                />
              </div>
            </div>
            {checkoutError && <p className="mt-2 text-sm text-berry-500">{checkoutError}</p>}
            <div className="mt-4 flex shrink-0 gap-2">
              <button
                disabled={checkingOut || (checkout.paymentMethod === "GIFT_CARD" && !checkout.giftCardCode.trim())}
                onClick={submitCheckout}
                className="btn-primary"
              >
                {checkingOut && <Loader2 className="h-4 w-4 animate-spin" />}
                {locale === "vi" ? "Xác nhận thanh toán" : locale === "fi" ? "Vahvista maksu" : "Confirm payment"}
              </button>
              <button onClick={() => setCheckout(null)} className="btn-ghost">
                {locale === "vi" ? "Huỷ" : locale === "fi" ? "Peruuta" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}

      {checkoutDone && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4">
          <div className="card max-h-[calc(100dvh-2rem)] w-full max-w-sm animate-slide-up overflow-y-auto overscroll-contain p-6 text-center">
            <p className="mb-1 font-bold text-ink-900">
              {locale === "vi" ? "Đã xác nhận thanh toán" : locale === "fi" ? "Maksu vahvistettu" : "Payment confirmed"}
            </p>
            <p className="mb-4 text-sm text-ink-400">{checkoutDone.number}</p>
            <p className="mb-4 text-2xl font-bold text-ink-900">
              {formatMoney(checkoutDone.totalCents, checkoutDone.currency, locale)}
            </p>
            <a
              href={checkoutDone.publicUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-outline mb-4 inline-flex w-full justify-center !py-2 text-sm"
            >
              {locale === "vi" ? "Xem / tải hóa đơn" : locale === "fi" ? "Näytä / lataa lasku" : "View / download invoice"}
            </a>

            <div className="mb-3 space-y-2 text-left">
              <label className="label">
                {locale === "vi" ? "Gửi hóa đơn qua email" : locale === "fi" ? "Lähetä lasku sähköpostilla" : "Email the invoice"}
              </label>
              <div className="flex gap-2">
                <input
                  type="email"
                  className="input"
                  placeholder={locale === "vi" ? "email@khachhang.com" : locale === "fi" ? "asiakas@sahkoposti.fi" : "customer@email.com"}
                  value={invoiceEmailInput}
                  onChange={(e) => {
                    setInvoiceEmailInput(e.target.value);
                    setInvoiceEmailSent(false);
                  }}
                />
                <button
                  disabled={sendingInvoiceEmail || !invoiceEmailInput.trim()}
                  onClick={sendInvoiceEmail}
                  className="btn-primary shrink-0 !px-3 !py-2 text-sm"
                >
                  {sendingInvoiceEmail ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : locale === "vi" ? (
                    "Gửi"
                  ) : locale === "fi" ? "Lähetä" : (
                    "Send"
                  )}
                </button>
              </div>
              {invoiceEmailSent && (
                <p className="text-xs font-medium text-sage-600">
                  {invoiceEmailPdfAttached
                    ? locale === "vi"
                      ? "Đã gửi email cho khách."
                      : locale === "fi" ? "Sähköposti lähetetty asiakkaalle." : "Email sent to the customer."
                    : locale === "vi"
                      ? "Đã gửi email kèm liên kết hóa đơn (không đính kèm được file PDF lần này)."
                      : locale === "fi" ? "Sähköposti lähetettiin linkillä laskuun (PDF-tiedostoa ei voitu liittää tällä kertaa)." : "Email sent with a link to the invoice (couldn't attach the PDF this time)."}
                </p>
              )}
              {invoiceEmailError && <p className="text-xs text-berry-500">{invoiceEmailError}</p>}
            </div>

            <button
              type="button"
              onClick={() => setShowInvoiceQr((v) => !v)}
              className="btn-outline mb-3 inline-flex w-full justify-center !py-2 text-sm"
            >
              {showInvoiceQr
                ? locale === "vi"
                  ? "Ẩn mã QR"
                  : locale === "fi" ? "Piilota QR-koodi" : "Hide QR code"
                : locale === "vi"
                  ? "Hiện mã QR"
                  : locale === "fi" ? "Näytä QR-koodi" : "Show QR code"}
            </button>
            {showInvoiceQr && (
              <div className="mb-3 flex flex-col items-center gap-1">
                {/* eslint-disable-next-line @next/next/no-img-element -- a base64 data URI, not a remote image next/image can optimize */}
                <img src={checkoutDone.qrDataUri} alt="QR" width={160} height={160} className="rounded-lg border border-ink-100" />
                <p className="text-xs text-ink-400">
                  {locale === "vi" ? "Khách quét mã để tải hóa đơn" : locale === "fi" ? "Asiakas skannaa koodin ja lataa laskun" : "Customer scans to download the invoice"}
                </p>
              </div>
            )}

            <button
              onClick={() => {
                setCheckout(null);
                setCheckoutDone(null);
              }}
              className="btn-ghost w-full"
            >
              {locale === "vi" ? "Đóng" : locale === "fi" ? "Sulje" : "Close"}
            </button>
          </div>
        </div>
      )}

      {editExternal && (
        <ExternalBusyEditor
          block={editExternal}
          locale={locale}
          timeZone={businessTimezone}
          onClose={() => setEditExternal(null)}
          onSaved={() => {
            setEditExternal(null);
            reloadBookings();
          }}
        />
      )}

      {editTimeOff && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4" onClick={() => setEditTimeOff(null)}>
          <div className="card max-h-[calc(100dvh-2rem)] w-full max-w-sm animate-slide-up overflow-y-auto overscroll-contain p-6" onClick={(e) => e.stopPropagation()}>
            <div className="mb-4 flex items-start justify-between">
              <p className="flex items-center gap-2 font-bold text-ink-900">
                <Lock className="h-4 w-4 text-slate-500" />
                {PT.group}
              </p>
              <button onClick={() => setEditTimeOff(null)} className="text-ink-400" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              <div>
                <label className="label">{locale === "vi" ? "Loại" : locale === "fi" ? "Tyyppi" : "Type"}</label>
                <select
                  className="input"
                  value={editTimeOff.kind}
                  onChange={(e) => setEditTimeOff({ ...editTimeOff, kind: e.target.value as PersonalTimeKind })}
                >
                  {PERSONAL_TIME_KINDS.map((k) => (
                    <option key={k} value={k}>
                      {PT.kinds[k]}
                    </option>
                  ))}
                </select>
              </div>
              {editTimeOff.kind === "WARRANTY" && (
                <WarrantyCustomerFields
                  value={editTimeOff.customer}
                  onChange={(customer) => {
                    setEditTimeOff({ ...editTimeOff, customer });
                    setCustomerDetail(null);
                  }}
                  locale={locale}
                />
              )}
              {editTimeOff.kind === "WARRANTY" && editTimeOff.customer.customerId && canViewCustomerDetails && (
                <div className="space-y-2 text-sm">
                  <button
                    type="button"
                    onClick={() => {
                      setLoadingCustomerDetail(true);
                      setCustomerDetail(null);
                      fetch(`/api/business/customers/${editTimeOff.customer.customerId}`)
                        .then((r) => (r.ok ? r.json() : null))
                        .then((data) => setCustomerDetail(data))
                        .finally(() => setLoadingCustomerDetail(false));
                    }}
                    className="font-medium text-primary-600 hover:underline"
                  >
                    {locale === "vi" ? "Chi tiết khách hàng" : locale === "fi" ? "Asiakkaan tiedot" : "Customer details"}
                  </button>
                  {renderCustomerDetail()}
                </div>
              )}
              {staff.length > 1 && (
                <div>
                  <label className="label">{locale === "vi" ? "Nhân viên" : locale === "fi" ? "Työntekijä" : "Staff"}</label>
                  <select
                    className="input"
                    value={editTimeOff.staffId}
                    onChange={(e) => setEditTimeOff({ ...editTimeOff, staffId: e.target.value })}
                  >
                    {pickableStaff.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label className="label">{locale === "vi" ? "Bắt đầu" : locale === "fi" ? "Alkaa" : "Starts"}</label>
                <input
                  type="datetime-local"
                  step={900}
                  className="input"
                  value={format(toZonedTime(editTimeOff.startsAt, businessTimezone), "yyyy-MM-dd'T'HH:mm")}
                  onChange={(e) => {
                    if (!e.target.value) return;
                    const startsAt = fromZonedTime(e.target.value, businessTimezone);
                    const length = editTimeOff.endsAt.getTime() - editTimeOff.startsAt.getTime();
                    setEditTimeOff({ ...editTimeOff, startsAt, endsAt: new Date(startsAt.getTime() + length) });
                  }}
                />
              </div>
              <div>
                <label className="label">{locale === "vi" ? "Kết thúc" : locale === "fi" ? "Päättyy" : "Ends"}</label>
                <input
                  type="datetime-local"
                  step={900}
                  className="input"
                  value={format(toZonedTime(editTimeOff.endsAt, businessTimezone), "yyyy-MM-dd'T'HH:mm")}
                  onChange={(e) => {
                    if (!e.target.value) return;
                    setEditTimeOff({ ...editTimeOff, endsAt: fromZonedTime(e.target.value, businessTimezone) });
                  }}
                />
              </div>
              <div>
                <label className="label">
                  {locale === "vi" ? "Ghi chú" : locale === "fi" ? "Muistiinpano" : "Note"} ({locale === "vi" ? "không bắt buộc" : locale === "fi" ? "valinnainen" : "optional"})
                </label>
                <textarea
                  rows={2}
                  maxLength={500}
                  className="input"
                  value={editTimeOff.note}
                  onChange={(e) => setEditTimeOff({ ...editTimeOff, note: e.target.value })}
                />
              </div>
            </div>
            {editTimeOff.endsAt <= editTimeOff.startsAt && (
              <p className="mt-2 text-sm text-berry-500">
                {locale === "vi" ? "Giờ kết thúc phải sau giờ bắt đầu." : locale === "fi" ? "Päättymisajan on oltava alkamisajan jälkeen." : "End time must be after the start time."}
              </p>
            )}
            {timeOffError && <p className="mt-2 text-sm text-berry-500">{timeOffError}</p>}
            {/* Time that can earn money (Tuyển người mẫu) gets its own income
                report, once saved as that kind — for the owner or that person. */}
            {(() => {
              const saved = timeOff.find((x) => x.id === editTimeOff.id);
              return saved && isPersonalTimeKind(saved.kind) && INCOME_KINDS.includes(saved.kind) && (isOwner || viewerStaffId === saved.staffId) ? (
                <IncomeReportButton key={saved.id} timeOffId={saved.id} locale={locale} />
              ) : null;
            })()}
            <div className="mt-5 flex items-center gap-2">
              <button
                onClick={saveTimeOff}
                disabled={savingTimeOff || editTimeOff.endsAt <= editTimeOff.startsAt}
                className="btn-primary"
              >
                {savingTimeOff && <Loader2 className="h-4 w-4 animate-spin" />}
                {locale === "vi" ? "Lưu" : locale === "fi" ? "Tallenna" : "Save"}
              </button>
              <button onClick={() => setEditTimeOff(null)} className="btn-ghost">
                {locale === "vi" ? "Huỷ" : locale === "fi" ? "Peruuta" : "Cancel"}
              </button>
              <button
                onClick={deleteTimeOff}
                disabled={savingTimeOff}
                className="ml-auto flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-berry-500 hover:bg-berry-50"
              >
                <Trash2 className="h-4 w-4" />
                {locale === "vi" ? "Xoá" : locale === "fi" ? "Poista" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {newBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4">
          <div className="card flex w-full max-w-sm animate-slide-up flex-col p-6" style={{ maxHeight: "90vh" }}>
            <div className="mb-4 flex items-start justify-between">
              <p className="font-bold text-ink-900">
                {personalKindFromOption(newBooking.serviceId)
                  ? PT.group
                  : locale === "vi"
                    ? "Đặt lịch cho khách"
                    : locale === "fi" ? "Varaa asiakkaalle" : "Book for a customer"}
              </p>
              <button
                onClick={() => {
                  setNewBooking(null);
                  setCustomerMatches([]);
                }}
                className="text-ink-400"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
              <div>
                <label className="label">{locale === "vi" ? "Ngày & giờ" : locale === "fi" ? "Päivä ja aika" : "Date & time"}</label>
                <QuarterHourField
                  value={format(toZonedTime(newBooking.startsAt, businessTimezone), "yyyy-MM-dd'T'HH:mm")}
                  onChange={(v) => {
                    if (!v) return;
                    const newStartsAt = fromZonedTime(v, businessTimezone);
                    const durationMs = newBooking.endsAt.getTime() - newBooking.startsAt.getTime();
                    setNewBooking({
                      ...newBooking,
                      startsAt: newStartsAt,
                      endsAt: new Date(newStartsAt.getTime() + durationMs),
                    });
                  }}
                />
              </div>
              <div>
                <label className="label">{locale === "vi" ? "Giờ kết thúc" : locale === "fi" ? "Päättymisaika" : "End time"}</label>
                <input
                  type="time"
                  className="input"
                  value={format(toZonedTime(newBooking.endsAt, businessTimezone), "HH:mm")}
                  onChange={(e) => {
                    if (!e.target.value) return;
                    const dateStr = format(toZonedTime(newBooking.startsAt, businessTimezone), "yyyy-MM-dd");
                    setNewBooking({
                      ...newBooking,
                      endsAt: fromZonedTime(`${dateStr}T${e.target.value}:00`, businessTimezone),
                    });
                  }}
                />
                <p className="mt-1 text-xs text-ink-400">
                  {locale === "vi"
                    ? "Có thể rút ngắn hoặc kéo dài thời lượng cuộc hẹn này."
                    : locale === "fi" ? "Lyhennä tai pidennä tämän yhden varauksen kestoa." : "Shorten or extend this one appointment's duration."}
                </p>
              </div>
              {staff.length > 0 && (
                <div>
                  <label className="label">{locale === "vi" ? "Nhân viên" : locale === "fi" ? "Työntekijä" : "Staff"}</label>
                  <select
                    className="input"
                    value={newBooking.staffId}
                    onChange={(e) => {
                      const newStaffId = e.target.value;
                      const eligible = servicesForStaff(services, newStaffId);
                      const stillValid =
                        personalKindFromOption(newBooking.serviceId) !== null ||
                        eligible.some((s) => s.id === newBooking.serviceId);
                      const fallback = !stillValid ? eligible[0] : undefined;
                      setNewBooking({
                        ...newBooking,
                        staffId: newStaffId,
                        priceAmount: null,
                        applyPriceForward: false,
                        ...(fallback
                          ? {
                              serviceId: fallback.id,
                              addOnIds: [],
                              endsAt: addMinutes(newBooking.startsAt, fallback.durationMin),
                            }
                          : {}),
                      });
                    }}
                  >
                    {pickableStaff.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label className="label">{locale === "vi" ? "Dịch vụ" : locale === "fi" ? "Palvelu" : "Service"}</label>
                <select
                  className="input"
                  value={newBooking.serviceId}
                  onChange={(e) => {
                    const value = e.target.value;
                    const kind = personalKindFromOption(value);
                    const sv = services.find((s) => s.id === value);
                    setNewBooking({
                      ...newBooking,
                      serviceId: value,
                      addOnIds: [],
                      priceAmount: null,
                      applyPriceForward: false,
                      ...(kind
                        ? { endsAt: addMinutes(newBooking.startsAt, PERSONAL_TIME_MINUTES[kind]) }
                        : sv
                          ? { endsAt: addMinutes(newBooking.startsAt, sv.durationMin) }
                          : {}),
                    });
                  }}
                >
                  {servicesForStaff(services, newBooking.staffId).length > 0 && (
                    <optgroup label={locale === "vi" ? "Dịch vụ" : locale === "fi" ? "Palvelut" : "Services"}>
                      {servicesForStaff(services, newBooking.staffId).map((sv) => (
                        <option key={sv.id} value={sv.id}>
                          {sv.name} — {formatMoney(sv.staffPrices?.[newBooking.staffId] ?? sv.priceCents, sv.currency, locale)}
                        </option>
                      ))}
                    </optgroup>
                  )}
                  {/* Blocks the time so customers can't book it — never
                      shown on the public booking pages. */}
                  <optgroup label={PT.group}>
                    {PERSONAL_TIME_KINDS.map((k) => (
                      <option key={k} value={`${PERSONAL_OPTION_PREFIX}${k}`}>
                        {PT.kinds[k]}
                      </option>
                    ))}
                  </optgroup>
                </select>
                {personalKindFromOption(newBooking.serviceId) ? (
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-400">
                    <Lock className="h-3.5 w-3.5 shrink-0" />
                    {locale === "vi"
                      ? "Khoá khoảng giờ này của nhân viên — khách không đặt lịch được, và khách không nhìn thấy mục này."
                      : locale === "fi" ? "Lukitsee tämän ajan työntekijän kalenterista – asiakkaat eivät voi varata sitä eivätkä näe sitä." : "Blocks this stretch of the staff member's time — customers can't book it and never see it."}
                  </p>
                ) : servicesForStaff(services, newBooking.staffId).length === 0 ? (
                  <p className="mt-1 text-sm text-berry-500">
                    {locale === "vi"
                      ? "Nhân viên này chưa được gán dịch vụ nào. Vào mục Nhân viên để thêm."
                      : locale === "fi" ? "Tälle työntekijälle ei ole vielä lisätty palveluita – lisää niitä Henkilökunta-sivulla." : "This staff member has no services assigned yet — add some from the Staff page."}
                  </p>
                ) : null}
              </div>
              {isOwner && !personalKindFromOption(newBooking.serviceId) && (() => {
                const sv = services.find((x) => x.id === newBooking.serviceId);
                if (!sv) return null;
                const usual = sv.staffPrices?.[newBooking.staffId] ?? sv.priceCents;
                const typed = newBooking.priceAmount;
                const changed = typed != null && typed !== "" && toSmallestUnit(Number(typed) || 0, sv.currency) !== usual;
                const staffName = staff.find((x) => x.id === newBooking.staffId)?.name ?? "";
                return (
                  <div>
                    <label className="label">{locale === "vi" ? `Giá dịch vụ (${sv.currency})` : locale === "fi" ? `Palvelun hinta (${sv.currency})` : `Service price (${sv.currency})`}</label>
                    <input
                      type="number"
                      inputMode="decimal"
                      min={0}
                      step="0.01"
                      className="input"
                      value={typed ?? String(fromSmallestUnit(usual, sv.currency))}
                      onChange={(e) => setNewBooking({ ...newBooking, priceAmount: e.target.value })}
                    />
                    {changed && (
                      <>
                        <p className="mt-1 text-xs text-ink-400">
                          {locale === "vi" ? `Giá thường: ${formatMoney(usual, sv.currency, locale)} — lịch hẹn này dùng giá mới.` : locale === "fi" ? `Tavallinen hinta: ${formatMoney(usual, sv.currency, locale)} – tässä varauksessa käytetään uutta hintaa.` : `Usual price: ${formatMoney(usual, sv.currency, locale)} — this booking uses the new one.`}
                        </p>
                        <label className="mt-2 flex cursor-pointer items-start gap-2 rounded-xl bg-[#fffaf0] p-2.5 text-sm text-[#6b5221] ring-1 ring-[#ecd9ad]">
                          <input
                            type="checkbox"
                            checked={!!newBooking.applyPriceForward}
                            onChange={(e) => setNewBooking({ ...newBooking, applyPriceForward: e.target.checked })}
                            className="mt-0.5 h-4 w-4 accent-[#c99a3f]"
                          />
                          <span>
                            {locale === "vi"
                              ? `Áp dụng giá này cho “${sv.name}” của ${staffName} từ nay về sau, ở tất cả chi nhánh`
                              : locale === "fi" ? `Käytä tätä hintaa palvelulle “${sv.name}” (${staffName}) tästä eteenpäin kaikissa toimipisteissä` : `Use this price for “${sv.name}” by ${staffName} from now on, at every branch`}
                          </span>
                        </label>
                      </>
                    )}
                  </div>
                );
              })()}
              {addOnsForService(addOns, newBooking.serviceId).length > 0 && (
                <div>
                  <label className="label">{locale === "vi" ? "Dịch vụ phụ" : locale === "fi" ? "Lisäpalvelut" : "Add-ons"}</label>
                  <div className="space-y-1.5">
                    {addOnsForService(addOns, newBooking.serviceId).map((a) => {
                      const sv = services.find((s) => s.id === newBooking.serviceId);
                      const currency = sv?.currency ?? "VND";
                      return (
                        <label
                          key={a.id}
                          className="flex items-center justify-between gap-2 rounded-xl border border-ink-100 px-3 py-2 text-sm"
                        >
                          <span className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={newBooking.addOnIds.includes(a.id)}
                              onChange={() => toggleNewBookingAddOn(a)}
                            />
                            {a.name}
                          </span>
                          <span className="text-ink-700">{formatMoney(a.priceCents, currency, locale)}</span>
                        </label>
                      );
                    })}
                  </div>
                  {(() => {
                    const sv = services.find((s) => s.id === newBooking.serviceId);
                    if (!sv) return null;
                    const addOnTotal = addOnsForService(addOns, newBooking.serviceId)
                      .filter((a) => newBooking.addOnIds.includes(a.id))
                      .reduce((sum, a) => sum + a.priceCents, 0);
                    const base =
                      newBooking.priceAmount != null && newBooking.priceAmount !== ""
                        ? toSmallestUnit(Number(newBooking.priceAmount) || 0, sv.currency)
                        : (sv.staffPrices?.[newBooking.staffId] ?? sv.priceCents);
                    return (
                      <p className="mt-1.5 text-xs text-ink-400">
                        {locale === "vi" ? "Tổng cộng" : locale === "fi" ? "Yhteensä" : "Total"}:{" "}
                        <span className="font-medium text-ink-900">
                          {formatMoney(base + addOnTotal, sv.currency, locale)}
                        </span>
                      </p>
                    );
                  })()}
                </div>
              )}
              {personalKindFromOption(newBooking.serviceId) === "WARRANTY" && (
                <WarrantyCustomerFields
                  value={{
                    customerId: newBooking.customerId ?? null,
                    name: newBooking.customerName,
                    phone: newBooking.customerPhone,
                    email: newBooking.customerEmail,
                  }}
                  onChange={(c) =>
                    setNewBooking({ ...newBooking, customerId: c.customerId, customerName: c.name, customerPhone: c.phone, customerEmail: c.email })
                  }
                  locale={locale}
                />
              )}
              {!personalKindFromOption(newBooking.serviceId) && (
              <>
              <div className="relative">
                <label className="label">{locale === "vi" ? "Tên khách hàng" : locale === "fi" ? "Asiakkaan nimi" : "Customer name"}</label>
                <input
                  required
                  className="input"
                  value={newBooking.customerName}
                  onFocus={() => setMatchField("name")}
                  onBlur={() => setMatchField(null)}
                  onChange={(e) => setNewBooking({ ...newBooking, customerName: e.target.value, customerId: null })}
                  autoComplete="off"
                />
                {matchField === "name" && renderCustomerMatches()}
              </div>
              <div className="relative">
                <label className="label">{locale === "vi" ? "Số điện thoại" : locale === "fi" ? "Puhelinnumero" : "Phone number"}</label>
                {newBooking.customerId ? (
                  <p className="input flex items-center text-ink-400">
                    {locale === "vi" ? "Khách cũ · số điện thoại được ẩn" : locale === "fi" ? "Vanha asiakas · puhelinnumero piilotettu" : "Existing customer · phone hidden"}
                  </p>
                ) : (
                  <input
                    required
                    className="input"
                    inputMode="tel"
                    value={newBooking.customerPhone}
                    onFocus={() => setMatchField("phone")}
                    onBlur={() => setMatchField(null)}
                    onChange={(e) => setNewBooking({ ...newBooking, customerPhone: e.target.value })}
                    autoComplete="off"
                  />
                )}
                {matchField === "phone" && renderCustomerMatches()}
              </div>
              <div>
                <label className="label">
                  Email ({locale === "vi" ? "không bắt buộc" : locale === "fi" ? "valinnainen" : "optional"})
                </label>
                <input
                  type="email"
                  className="input"
                  value={newBooking.customerEmail}
                  onChange={(e) => setNewBooking({ ...newBooking, customerEmail: e.target.value })}
                />
              </div>
              </>
              )}
              <div>
                <label className="label">
                  {locale === "vi" ? "Ghi chú" : locale === "fi" ? "Muistiinpano" : "Note"} ({locale === "vi" ? "không bắt buộc" : locale === "fi" ? "valinnainen" : "optional"})
                </label>
                <textarea
                  rows={2}
                  className="input"
                  value={newBooking.customerNote}
                  onChange={(e) => setNewBooking({ ...newBooking, customerNote: e.target.value })}
                />
              </div>
              {!personalKindFromOption(newBooking.serviceId) && (
              <label className="flex items-start gap-2 text-sm text-ink-700">
                <input
                  type="checkbox"
                  className="mt-0.5"
                  checked={newBooking.sendNotificationEmails}
                  onChange={(e) =>
                    setNewBooking({ ...newBooking, sendNotificationEmails: e.target.checked })
                  }
                />
                <span>
                  {locale === "vi"
                    ? "Gửi email xác nhận và nhắc lịch cho khách hàng"
                    : locale === "fi" ? "Lähetä asiakkaalle vahvistus- ja muistutussähköpostit" : "Send the customer a confirmation and reminder emails"}
                  <span className="block text-xs text-ink-400">
                    {locale === "vi"
                      ? "Bạn cũng sẽ nhận được email thông báo về lịch hẹn này."
                      : locale === "fi" ? "Saat myös itse sähköposti-ilmoituksen tästä varauksesta." : "You'll also get an email notifying you about this booking."}
                  </span>
                </span>
              </label>
              )}
            </div>
            {newBooking.endsAt <= newBooking.startsAt && (
              <p className="mt-2 text-sm text-berry-500">
                {locale === "vi"
                  ? "Giờ kết thúc phải sau giờ bắt đầu."
                  : locale === "fi" ? "Päättymisajan on oltava alkamisajan jälkeen." : "End time must be after the start time."}
              </p>
            )}
            {newBookingError && <p className="mt-2 text-sm text-berry-500">{newBookingError}</p>}
            <div className="mt-4 flex shrink-0 gap-2">
              <button
                disabled={
                  creatingBooking ||
                  newBooking.endsAt <= newBooking.startsAt ||
                  (!personalKindFromOption(newBooking.serviceId) &&
                    (!newBooking.customerName.trim() ||
                      (!newBooking.customerPhone.trim() && !newBooking.customerId) ||
                      servicesForStaff(services, newBooking.staffId).length === 0))
                }
                onClick={submitNewBooking}
                className="btn-primary"
              >
                {creatingBooking ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : personalKindFromOption(newBooking.serviceId) ? (
                  <Lock className="h-4 w-4" />
                ) : null}
                {personalKindFromOption(newBooking.serviceId)
                  ? locale === "vi"
                    ? "Khoá giờ"
                    : locale === "fi" ? "Lukitse aika" : "Block time"
                  : locale === "vi"
                    ? "Đặt lịch"
                    : locale === "fi" ? "Varaa" : "Book"}
              </button>
              <button
                onClick={() => {
                  setNewBooking(null);
                  setCustomerMatches([]);
                }}
                className="btn-ghost"
              >
                {locale === "vi" ? "Huỷ" : locale === "fi" ? "Peruuta" : "Cancel"}
              </button>
            </div>
          </div>
        </div>
      )}

      {pendingReschedule && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4">
          <div className="card max-h-[calc(100dvh-2rem)] w-full max-w-sm animate-slide-up overflow-y-auto overscroll-contain p-6">
            <p className="mb-3 text-lg font-bold text-ink-900">
              {locale === "vi" ? "Chuyển lịch hẹn?" : locale === "fi" ? "Siirretäänkö varaus?" : "Move this booking?"}
            </p>
            <p className="mb-3 text-sm text-ink-700">
              {pendingReschedule.booking.customerName}, {pendingReschedule.booking.serviceName}
            </p>
            <p className="mb-4 text-sm text-ink-700">
              {locale === "vi" ? "Thời gian mới là " : locale === "fi" ? "Uusi aika on " : "The new time is "}
              <span className="font-semibold text-ink-900">
                {pendingReschedule.newStartsAt.toLocaleString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US", {
                  dateStyle: "full",
                  timeStyle: "short",
                  timeZone: businessTimezone,
                })}
              </span>
            </p>
            {pendingReschedule.booking.slots.length > 1 ? (
              <div className="flex flex-col gap-2">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-primary-800">
                  <Link2 className="h-3.5 w-3.5" /> {G.title}
                </p>
                <button disabled={reschedulingBusy} onClick={() => confirmPendingReschedule(true)} className="btn-primary">
                  {reschedulingBusy && <Loader2 className="h-4 w-4 animate-spin" />}
                  {G.all(pendingReschedule.booking.slots.length)}
                </button>
                <button disabled={reschedulingBusy} onClick={() => confirmPendingReschedule(false)} className="btn-outline">
                  {G.one}
                </button>
                <button disabled={reschedulingBusy} onClick={() => setPendingReschedule(null)} className="btn-ghost">
                  {locale === "vi" ? "Huỷ bỏ" : locale === "fi" ? "Peruuta" : "Cancel"}
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <button
                  disabled={reschedulingBusy}
                  onClick={() => confirmPendingReschedule(false)}
                  className="btn-primary"
                >
                  {reschedulingBusy && <Loader2 className="h-4 w-4 animate-spin" />}
                  {locale === "vi" ? "Có, chuyển" : locale === "fi" ? "Kyllä, siirrä" : "Yes, move it"}
                </button>
                <button
                  disabled={reschedulingBusy}
                  onClick={() => setPendingReschedule(null)}
                  className="btn-ghost"
                >
                  {locale === "vi" ? "Huỷ bỏ" : locale === "fi" ? "Peruuta" : "Cancel"}
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {notifyPrompt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4">
          <div className="card max-h-[calc(100dvh-2rem)] w-full max-w-sm animate-slide-up overflow-y-auto overscroll-contain p-6">
            <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-primary-50 text-primary-700">
              <Mail className="h-5 w-5" />
            </span>
            <p className="mb-2 text-lg font-bold text-ink-900">
              {locale === "vi" ? "Gửi email báo khách?" : locale === "fi" ? "Lähetetäänkö asiakkaalle sähköposti?" : "Email the customer?"}
            </p>
            <p className="mb-5 text-sm text-ink-700">
              {locale === "vi" ? `Báo cho ${notifyPrompt.customerName} biết thời gian mới: ` : locale === "fi" ? `Kerro asiakkaalle ${notifyPrompt.customerName} uusi aika: ` : `Let ${notifyPrompt.customerName} know the new time: `}
              <span className="font-semibold text-ink-900">
                {notifyPrompt.startsAt.toLocaleString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US", {
                  dateStyle: "full",
                  timeStyle: "short",
                  timeZone: businessTimezone,
                })}
              </span>
            </p>
            <div className="flex gap-2">
              <button disabled={notifyBusy} onClick={sendRescheduleEmail} className="btn-primary">
                {notifyBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Mail className="h-4 w-4" />}
                {locale === "vi" ? "Gửi email" : locale === "fi" ? "Lähetä sähköposti" : "Send email"}
              </button>
              <button disabled={notifyBusy} onClick={() => setNotifyPrompt(null)} className="btn-ghost">
                {locale === "vi" ? "Không gửi" : locale === "fi" ? "Älä lähetä" : "Don't send"}
              </button>
            </div>
          </div>
        </div>
      )}

      {notice && (
        <div className="fixed inset-x-4 bottom-6 z-[60] mx-auto flex max-w-sm items-center justify-center gap-2 rounded-full bg-ink-900 px-5 py-3.5 text-sm font-semibold text-white shadow-2xl animate-slide-up">
          <Mail className="h-4 w-4 shrink-0" />
          {notice}
        </div>
      )}

      {pendingHoursChange && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/40 p-4">
          <div className="card max-h-[calc(100dvh-2rem)] w-full max-w-sm animate-slide-up overflow-y-auto overscroll-contain p-6">
            <p className="mb-3 text-lg font-bold text-ink-900">
              {pendingHoursChange.edge === "open" ? hd.confirmStart : hd.confirmEnd}
            </p>
            <p className="mb-4 text-sm text-ink-700">
              {hd.newTimeIs}{" "}
              <span className="font-semibold text-ink-900">
                {String(Math.floor(pendingHoursChange.newMinute / 60)).padStart(2, "0")}:
                {String(pendingHoursChange.newMinute % 60).padStart(2, "0")}
              </span>
            </p>
            {hoursBranches.length > 0 && (
              <div className="mb-4 rounded-2xl bg-mist-50 p-3 ring-1 ring-ink-100">
                <p className="text-xs font-bold text-ink-900">{hd.otherBranches}</p>
                <label className="mt-2 flex cursor-pointer items-center gap-2 text-sm text-ink-700">
                  <input type="checkbox" checked={hoursBranchPick.length === 0} onChange={() => setHoursBranchPick([])} className="h-4 w-4 accent-primary-600" />
                  {hd.onlyThisBranch}
                </label>
                {hoursBranches.map((b) => (
                  <label key={b.id} className="mt-1.5 flex cursor-pointer items-center gap-2 text-sm text-ink-700">
                    <input
                      type="checkbox"
                      checked={hoursBranchPick.includes(b.id)}
                      onChange={(e) => setHoursBranchPick((p) => (e.target.checked ? [...p, b.id] : p.filter((x) => x !== b.id)))}
                      className="h-4 w-4 accent-primary-600"
                    />
                    {b.name}
                  </label>
                ))}
              </div>
            )}
            <div className="flex gap-2">
              <button onClick={confirmPendingHoursChange} className="btn-primary">
                {hd.confirm}
              </button>
              <button onClick={cancelPendingHoursChange} className="btn-ghost">
                {hd.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/** Date, hour, and a minute picker in 15-minute steps. Keeps an off-grid minute
 * (an older booking at 17:20) selectable so opening the form never changes it. */
function QuarterHourField({ value, onChange }: { value: string; onChange: (next: string) => void }) {
  const [date, time] = value.split("T");
  const [hh, mm] = (time ?? "00:00").split(":");
  const minute = Number(mm);
  const minuteOptions = [0, 15, 30, 45].includes(minute)
    ? [0, 15, 30, 45]
    : [0, 15, 30, 45, minute].sort((a, b) => a - b);
  const pad = (n: number) => String(n).padStart(2, "0");
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-[minmax(0,1fr)_5rem_5rem]">
      <input
        type="date"
        className="input col-span-2 min-w-0 sm:col-span-1"
        value={date}
        onChange={(e) => e.target.value && onChange(`${e.target.value}T${hh}:${mm}`)}
      />
      <select
        className="input"
        value={hh}
        onChange={(e) => onChange(`${date}T${e.target.value}:${mm}`)}
      >
        {Array.from({ length: 24 }, (_, h) => (
          <option key={h} value={pad(h)}>
            {pad(h)}
          </option>
        ))}
      </select>
      <select
        className="input"
        value={mm}
        onChange={(e) => onChange(`${date}T${hh}:${e.target.value}`)}
      >
        {minuteOptions.map((m) => (
          <option key={m} value={pad(m)}>
            {pad(m)}
          </option>
        ))}
      </select>
    </div>
  );
}

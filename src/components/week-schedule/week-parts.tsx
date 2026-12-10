"use client";

import { Building2, Plus, X } from "lucide-react";
import { changedDays, hhmm, MAX_SHIFTS_PER_DAY, WEEK_ORDER, type Shift, type Week, type WeekBooking } from "@/lib/week-schedule-shared";
import { weekScheduleStrings, type WeekScheduleStrings } from "@/lib/week-schedule-strings";

export type BranchOption = { id: string; name: string };

/** What's wrong with each day, by weekday: shifts overlapping or ending
 * before they start. */
export function weekProblems(week: Week, S: WeekScheduleStrings) {
  const out = new Map<number, string>();
  for (const d of week) {
    const list = [...d.shifts].sort((a, b) => a.open - b.open);
    if (list.some((s) => s.close <= s.open)) out.set(d.weekday, S.badTime);
    else if (list.some((s, i) => i > 0 && s.open < list[i - 1].close)) out.set(d.weekday, S.overlap);
  }
  return out;
}

function branchName(branches: BranchOption[], id: string) {
  return branches.length > 1 ? branches.find((b) => b.id === id)?.name ?? "" : "";
}

/** One day's shifts as text: "09:00–17:00 · Kamppi". */
function DayShifts({ week, weekday, branches, off }: { week: Week | null; weekday: number; branches: BranchOption[]; off: string }) {
  const d = week?.find((x) => x.weekday === weekday);
  if (!d || d.shifts.length === 0) return <span className="text-ink-400">{off}</span>;
  return (
    <span className="flex min-w-0 flex-col gap-1">
      {d.shifts.map((s, i) => (
        <span key={i} className="leading-tight">
          <span className="tabular-nums">
            {hhmm(s.open)}–{hhmm(s.close)}
          </span>
          {branchName(branches, s.businessId) && <span className="block truncate text-xs font-normal text-ink-500">{branchName(branches, s.businessId)}</span>}
        </span>
      ))}
    </span>
  );
}

/** A week to read: one column, or the old and new side by side with the
 * changed days marked in gold. */
export function WeekTable({
  week,
  previous,
  branches,
  locale,
}: {
  week: Week | null;
  previous?: Week | null;
  branches: BranchOption[];
  locale: string;
}) {
  const S = weekScheduleStrings(locale);
  const compare = previous !== undefined;
  const changed = compare ? changedDays(previous, week) : new Set<number>();
  return (
    <div className="overflow-hidden rounded-2xl ring-1 ring-ink-100">
      {compare && (
        <div className="grid grid-cols-[2.75rem_1fr_1fr] gap-2 bg-ink-50/70 px-3 py-2 sm:grid-cols-[4.5rem_1fr_1fr] sm:gap-3 sm:px-4 text-[11px] font-bold uppercase tracking-wider text-ink-500">
          <span />
          <span>{S.oldCol}</span>
          <span className="text-primary-700">{S.newCol}</span>
        </div>
      )}
      {WEEK_ORDER.map((wd) => {
        const hot = changed.has(wd);
        return (
          <div
            key={wd}
            className={`grid gap-2 border-t border-ink-100 px-3 py-2.5 text-sm first:border-t-0 sm:gap-3 sm:px-4 ${compare ? "grid-cols-[2.75rem_1fr_1fr] sm:grid-cols-[4.5rem_1fr_1fr]" : "grid-cols-[2.75rem_1fr] sm:grid-cols-[4.5rem_1fr]"} ${hot ? "bg-[#fbf6ec]" : "bg-white"}`}
          >
            <span className={`font-semibold ${hot ? "text-[#8a6a2f]" : "text-ink-700"}`}>{S.daysShort[wd]}</span>
            {compare && (
              <span className="text-ink-500">
                <DayShifts week={previous ?? null} weekday={wd} branches={branches} off={S.off} />
              </span>
            )}
            <span className={hot ? "font-semibold text-ink-900" : "text-ink-800"}>
              <DayShifts week={week} weekday={wd} branches={branches} off={S.off} />
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Every quarter hour of the day, 00:00 to 24:00. */
const QUARTERS = Array.from({ length: 97 }, (_, i) => i * 15);

/** A 24-hour time picker in quarter hours (the phone's own time field shows
 * AM/PM in some languages and gets cut off). */
function TimeInput({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) {
  const options = QUARTERS.includes(value) ? QUARTERS : [...QUARTERS, value].sort((a, b) => a - b);
  return (
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="h-10 w-[5.6rem] rounded-xl border border-ink-200 bg-white px-2 text-center text-sm font-semibold tabular-nums text-ink-900 focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
    >
      {options.map((m) => (
        <option key={m} value={m}>
          {hhmm(m)}
        </option>
      ))}
    </select>
  );
}

/** The seven days to edit: each day off or one or more shifts, with the
 * branch when the person works at several. */
export function WeekEditor({
  value,
  onChange,
  branches,
  locale,
  allBranchesLabel,
}: {
  value: Week;
  onChange: (w: Week) => void;
  branches: BranchOption[];
  locale: string;
  /** Shown instead of a branch picker when hours are the same everywhere. */
  allBranchesLabel?: string;
}) {
  const S = weekScheduleStrings(locale);
  const problems = weekProblems(value, S);

  function setDay(weekday: number, shifts: Shift[]) {
    onChange(value.map((d) => (d.weekday === weekday ? { ...d, shifts } : d)));
  }

  /** A day switched on starts like the nearest working day before it. */
  function defaultShift(weekday: number): Shift {
    const idx = WEEK_ORDER.indexOf(weekday);
    for (let i = 1; i < 7; i++) {
      const d = value.find((x) => x.weekday === WEEK_ORDER[(idx - i + 7) % 7]);
      if (d?.shifts.length) return { ...d.shifts[0] };
    }
    return { businessId: branches[0]?.id ?? "", open: 9 * 60, close: 17 * 60 };
  }

  return (
    <div className="space-y-2.5">
      {allBranchesLabel && (
        <p className="flex items-center gap-1.5 text-xs font-semibold text-ink-500">
          <Building2 className="h-3.5 w-3.5" />
          {allBranchesLabel}
        </p>
      )}
      {value.map((d) => {
        const working = d.shifts.length > 0;
        const problem = problems.get(d.weekday);
        return (
          <div
            key={d.weekday}
            className={`rounded-2xl p-3 ring-1 transition ${problem ? "bg-rose-50/60 ring-rose-200" : working ? "bg-white ring-ink-100" : "bg-ink-50/60 ring-ink-100"}`}
          >
            <div className="flex items-center justify-between gap-3">
              <span className={`text-sm font-bold ${working ? "text-ink-900" : "text-ink-400"}`}>{S.days[d.weekday]}</span>
              <div className="flex rounded-full bg-ink-100/70 p-0.5 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => working && setDay(d.weekday, [])}
                  className={`rounded-full px-3 py-1.5 transition ${!working ? "bg-white text-ink-800 shadow-sm" : "text-ink-500"}`}
                >
                  {S.off}
                </button>
                <button
                  type="button"
                  onClick={() => !working && setDay(d.weekday, [defaultShift(d.weekday)])}
                  className={`rounded-full px-3 py-1.5 transition ${working ? "bg-primary-600 text-white shadow-sm" : "text-ink-500"}`}
                >
                  {S.work}
                </button>
              </div>
            </div>
            {working && (
              <div className="mt-2.5 space-y-2">
                {d.shifts.map((s, i) => (
                  <div key={i} className="flex flex-wrap items-center gap-2">
                    <TimeInput value={s.open} label={`${S.days[d.weekday]} ${i + 1}`} onChange={(v) => setDay(d.weekday, d.shifts.map((x, j) => (j === i ? { ...x, open: v } : x)))} />
                    <span className="text-ink-400">–</span>
                    <TimeInput
                      value={s.close}
                      label={`${S.days[d.weekday]} ${i + 1}`}
                      onChange={(v) => setDay(d.weekday, d.shifts.map((x, j) => (j === i ? { ...x, close: v } : x)))}
                    />
                    {branches.length > 1 && (
                      <select
                        value={s.businessId}
                        onChange={(e) => setDay(d.weekday, d.shifts.map((x, j) => (j === i ? { ...x, businessId: e.target.value } : x)))}
                        className="h-10 min-w-[7.5rem] flex-1 rounded-xl border border-ink-200 bg-white px-2 text-sm font-semibold text-ink-800 focus:border-primary-400 focus:outline-none"
                      >
                        {branches.map((b) => (
                          <option key={b.id} value={b.id}>
                            {b.name}
                          </option>
                        ))}
                      </select>
                    )}
                    {d.shifts.length > 1 && (
                      <button
                        type="button"
                        aria-label={S.removeShift}
                        title={S.removeShift}
                        onClick={() => setDay(d.weekday, d.shifts.filter((_, j) => j !== i))}
                        className="flex h-9 w-9 items-center justify-center rounded-full text-ink-400 hover:bg-ink-100 hover:text-ink-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
                {d.shifts.length < MAX_SHIFTS_PER_DAY && (
                  <button
                    type="button"
                    onClick={() => {
                      const last = d.shifts[d.shifts.length - 1];
                      const open = Math.min(last.close + 60, 22 * 60);
                      setDay(d.weekday, [...d.shifts, { businessId: last.businessId, open, close: Math.min(open + 4 * 60, 1440) }]);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-bold text-primary-700 hover:underline"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    {S.addShift}
                  </button>
                )}
                {problem && <p className="text-xs font-semibold text-rose-700">{problem}</p>}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/** Bookings outside the new hours, listed with day and time. */
export function BookingList({ list, branches, locale }: { list: WeekBooking[]; branches: BranchOption[]; locale: string }) {
  const S = weekScheduleStrings(locale);
  return (
    <ul className="mt-2 space-y-1.5">
      {list.slice(0, 12).map((b) => (
        <li key={b.id} className="flex flex-wrap items-baseline gap-x-2 text-sm">
          <span className="font-semibold tabular-nums text-ink-900">
            {S.daysShort[b.weekday]} {b.date.slice(8, 10)}.{Number(b.date.slice(5, 7))} · {hhmm(b.start)}–{hhmm(b.end)}
          </span>
          <span className="text-ink-700">
            {b.customerName || "—"}
            {b.serviceName && <span className="text-ink-500"> · {b.serviceName}</span>}
            {branchName(branches, b.businessId) && <span className="text-ink-500"> · {branchName(branches, b.businessId)}</span>}
          </span>
        </li>
      ))}
      {list.length > 12 && <li className="text-xs text-ink-500">+ {list.length - 12}…</li>}
    </ul>
  );
}

export const STATUS_STYLE: Record<string, string> = {
  ASKED: "bg-rose-50 text-rose-700 ring-rose-200",
  AUTO: "bg-ink-50 text-ink-600 ring-ink-200",
  KEPT: "bg-ink-50 text-ink-700 ring-ink-200",
  PENDING: "bg-amber-50 text-amber-800 ring-amber-200",
  APPROVED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  REJECTED: "bg-rose-50 text-rose-700 ring-rose-200",
};

export function StatusChip({ status, locale }: { status: string; locale: string }) {
  const S = weekScheduleStrings(locale);
  return (
    <span className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${STATUS_STYLE[status] ?? STATUS_STYLE.KEPT}`}>
      {S.status[status] ?? status}
    </span>
  );
}

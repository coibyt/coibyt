"use client";

import { useState } from "react";
import { AlertTriangle, CalendarCheck2, CalendarClock, Check, Clock3, Loader2, PencilLine, RefreshCw, Send, X } from "lucide-react";
import { useRouter } from "@/i18n/navigation";
import { fill } from "@/lib/shop-strings";
import { dayLabel, sameWeek, uncoveredBookings, weekLabel, weekMinutes, type Week, type WeekBooking } from "@/lib/week-schedule-shared";
import { weekScheduleStrings } from "@/lib/week-schedule-strings";
import type { WeekRequestView } from "@/lib/week-schedule";
import { BookingList, StatusChip, WeekEditor, WeekTable, weekProblems, type BranchOption } from "@/components/week-schedule/week-parts";

export interface StaffWeekData {
  /** The hours in force today, and the request to change them, if any. */
  now: { week: Week; laterFrom: string | null; request: WeekRequestView | null; bookings: WeekBooking[] };
  weekStart: string;
  current: Week;
  request: WeekRequestView | null;
  bookings: WeekBooking[];
  history: WeekRequestView[];
  branches: BranchOption[];
  sync: boolean;
}

/** A staff member's weekly schedule page: keep next week's hours or send new
 * ones for the owner to approve, see the answer, and earlier weeks. */
export function StaffWeek({ data, locale }: { data: StaffWeekData; locale: string }) {
  const S = weekScheduleStrings(locale);
  const router = useRouter();
  const week = weekLabel(data.weekStart);
  const r = data.request;
  const answered = !!r && r.status !== "ASKED";
  const [mode, setMode] = useState<"choose" | "edit" | null>(answered ? null : "choose");
  const [draft, setDraft] = useState<Week>(() => (r?.days && (r.status === "PENDING" || r.status === "REJECTED") ? r.days : data.current));
  const [note, setNote] = useState(r?.status === "PENDING" ? (r.note ?? "") : "");
  const [busy, setBusy] = useState<"keep" | "send" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const problems = weekProblems(draft, S);
  const same = sameWeek(draft, data.current);
  const lost = uncoveredBookings(draft, data.bookings);
  const branches = data.sync ? data.branches.map((b) => ({ ...b, name: S.allBranches })) : data.branches;

  async function post(body: object, kind: "keep" | "send") {
    setBusy(kind);
    setError(null);
    const res = await fetch("/api/business/week-schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).catch(() => null);
    setBusy(null);
    if (!res?.ok) {
      const d = await res?.json().catch(() => ({}));
      setError(d?.error === "SAME" ? S.sameAsOld : S.errGeneric);
      return;
    }
    setMode(null);
    router.refresh();
  }

  const statusLine =
    r?.status === "KEPT"
      ? { icon: <Check className="h-5 w-5" />, tone: "bg-ink-50 text-ink-800 ring-ink-200", text: fill(S.keptDone, { week }) }
      : r?.status === "PENDING"
        ? { icon: <Clock3 className="h-5 w-5" />, tone: "bg-amber-50 text-amber-900 ring-amber-200", text: fill(S.pendingDone, { week }) }
        : r?.status === "APPROVED"
          ? { icon: <CalendarCheck2 className="h-5 w-5" />, tone: "bg-emerald-50 text-emerald-800 ring-emerald-200", text: fill(S.approvedDone, { week }) }
          : r?.status === "REJECTED"
            ? { icon: <X className="h-5 w-5" />, tone: "bg-rose-50 text-rose-800 ring-rose-200", text: fill(S.rejectedDone, { week }) }
            : null;

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      <header className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#2a1d45] via-[#3b2a63] to-[#5b3d8f] p-6 text-white shadow-[0_24px_50px_-30px_rgba(59,42,99,0.9)]">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#e8d3a6]">
          <CalendarClock className="h-4 w-4" />
          {S.nav}
        </p>
        <h1 className="mt-2 text-2xl font-bold">{S.staffTitle}</h1>
        <p className="mt-1 text-lg font-semibold text-[#e8d3a6]">{fill(S.weekOf, { week })}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/80">{S.staffLead}</p>
      </header>

      {statusLine && mode === null && (
        <section className={`rounded-3xl p-5 ring-1 ${statusLine.tone}`}>
          <div className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0">{statusLine.icon}</span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold leading-relaxed">{statusLine.text}</p>
              {r?.ownerNote && (
                <p className="mt-2 rounded-2xl bg-white/70 px-4 py-3 text-sm text-ink-800">
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-ink-500">{S.ownerSaid}</span>
                  {r.ownerNote}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMode("choose")}
            className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-bold text-ink-800 shadow-sm ring-1 ring-ink-100 hover:ring-primary-300"
          >
            <RefreshCw className="h-4 w-4" />
            {S.change}
          </button>
        </section>
      )}

      {mode === "choose" && (
        <section className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            disabled={!!busy}
            onClick={() => post({ action: "keep" }, "keep")}
            className="group rounded-3xl bg-white p-5 text-left ring-1 ring-ink-100 transition hover:-translate-y-0.5 hover:shadow-lg hover:ring-primary-200 disabled:opacity-60"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-ink-50 text-ink-700 group-hover:bg-primary-50 group-hover:text-primary-700">
              {busy === "keep" ? <Loader2 className="h-5 w-5 animate-spin" /> : <Check className="h-5 w-5" />}
            </span>
            <span className="mt-3 block text-base font-bold text-ink-900">{S.keepTitle}</span>
            <span className="mt-1 block text-sm text-ink-600">{S.keepSub}</span>
          </button>
          <button
            type="button"
            disabled={!!busy}
            onClick={() => setMode("edit")}
            className="group rounded-3xl bg-gradient-to-br from-[#fbf6ec] to-white p-5 text-left ring-1 ring-[#e8d3a6] transition hover:-translate-y-0.5 hover:shadow-lg disabled:opacity-60"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#b08a3e] text-white">
              <PencilLine className="h-5 w-5" />
            </span>
            <span className="mt-3 block text-base font-bold text-ink-900">{S.newTitle}</span>
            <span className="mt-1 block text-sm text-ink-600">{fill(S.newSub, { branch: data.branches.length > 1 && !data.sync ? S.newSubBranch : "" })}</span>
          </button>
          {answered && (
            <button type="button" onClick={() => setMode(null)} className="text-sm font-semibold text-ink-500 hover:underline sm:col-span-2">
              {S.cancel}
            </button>
          )}
        </section>
      )}

      {mode === "edit" && (
        <section className="space-y-4 rounded-3xl bg-white p-5 ring-1 ring-ink-100 sm:p-6">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-bold text-ink-900">{S.newWeekTitle}</h2>
            <span className="text-xs font-semibold text-ink-500">{fill(S.hoursTotal, { h: Math.round((weekMinutes(draft) / 60) * 10) / 10 })}</span>
          </div>
          <WeekEditor value={draft} onChange={setDraft} branches={data.branches} locale={locale} allBranchesLabel={data.sync ? S.allBranches : undefined} />

          {lost.length > 0 && (
            <div className="rounded-2xl bg-rose-50 p-4 ring-1 ring-rose-200">
              <p className="flex items-center gap-2 text-sm font-bold text-rose-800">
                <AlertTriangle className="h-4 w-4" />
                {lost.length === 1 ? S.bookedWarnOne : fill(S.bookedWarn, { n: lost.length })}
              </p>
              <BookingList list={lost} branches={branches} locale={locale} />
              <p className="mt-2 text-xs text-rose-700">{S.bookedHint}</p>
            </div>
          )}

          <label className="block">
            <span className="text-sm font-semibold text-ink-700">{S.note}</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={500}
              rows={2}
              placeholder={S.notePh}
              className="mt-1.5 w-full rounded-2xl border border-ink-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
          </label>

          {same && <p className="rounded-2xl bg-ink-50 px-4 py-3 text-sm text-ink-700">{S.sameAsOld}</p>}
          {error && <p className="text-sm font-semibold text-rose-700">{error}</p>}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!!busy || same || problems.size > 0}
              onClick={() => post({ action: "send", days: draft, note }, "send")}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5b3d8f] to-[#3b2a63] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(59,42,99,0.9)] transition hover:brightness-110 disabled:opacity-50"
            >
              {busy === "send" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {busy === "send" ? S.sending : S.send}
            </button>
            <button
              type="button"
              onClick={() => setMode(answered ? null : "choose")}
              className="rounded-full px-5 py-3.5 text-sm font-semibold text-ink-600 ring-1 ring-ink-200 hover:bg-ink-50"
            >
              {S.cancel}
            </button>
          </div>
        </section>
      )}

      {mode !== "edit" && r?.status === "PENDING" && r.days && (
        <section className="space-y-3 rounded-3xl bg-white p-5 ring-1 ring-ink-100">
          <h2 className="font-bold text-ink-900">{S.newWeekTitle}</h2>
          <WeekTable week={r.days} previous={r.previous} branches={branches} locale={locale} />
        </section>
      )}

      <CurrentHours key={data.now.request?.sentAt ?? "none"} data={data} locale={locale} />

      {data.history.length > 0 && (
        <section className="rounded-3xl bg-white p-5 ring-1 ring-ink-100">
          <h2 className="font-bold text-ink-900">{S.history}</h2>
          <ul className="mt-2 divide-y divide-ink-100">
            {data.history.map((h) => (
              <li key={h.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span className="font-semibold tabular-nums text-ink-800">{fill(S.weekOf, { week: weekLabel(h.weekStart) })}</span>
                <StatusChip status={h.status} locale={locale} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

/** The hours in force, which the staff member can edit and send to the owner;
 * once approved they apply from that day. */
function CurrentHours({ data, locale }: { data: StaffWeekData; locale: string }) {
  const S = weekScheduleStrings(locale);
  const router = useRouter();
  const { week, laterFrom, request: r, bookings } = data.now;
  const pending = r?.status === "PENDING";
  const start = (pending || r?.status === "REJECTED") && r?.days ? r.days : week;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Week>(start);
  const [note, setNote] = useState(pending ? (r?.note ?? "") : "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const branches = data.sync ? data.branches.map((b) => ({ ...b, name: S.allBranches })) : data.branches;
  const problems = weekProblems(draft, S);
  const same = sameWeek(draft, week);
  const already = new Set(uncoveredBookings(week, bookings).map((b) => b.id));
  const lost = uncoveredBookings(draft, bookings).filter((b) => !already.has(b.id));

  async function send() {
    setBusy(true);
    setError(null);
    const res = await fetch("/api/business/week-schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "send", when: "now", days: draft, note }),
    }).catch(() => null);
    setBusy(false);
    if (!res?.ok) {
      const d = await res?.json().catch(() => ({}));
      setError(d?.error === "SAME" ? S.nowSame : S.errGeneric);
      return;
    }
    setEditing(false);
    router.refresh();
  }

  const status = pending
    ? { tone: "bg-amber-50 text-amber-900 ring-amber-200", icon: <Clock3 className="h-5 w-5" />, text: S.nowPending }
    : r?.status === "APPROVED"
      ? { tone: "bg-emerald-50 text-emerald-800 ring-emerald-200", icon: <CalendarCheck2 className="h-5 w-5" />, text: r.byOwner ? S.nowChanged : S.nowApproved }
      : r?.status === "REJECTED"
        ? { tone: "bg-rose-50 text-rose-800 ring-rose-200", icon: <X className="h-5 w-5" />, text: S.nowRejected }
        : null;

  return (
    <section className="space-y-4 rounded-3xl bg-white p-5 ring-1 ring-ink-100">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="font-bold text-ink-900">{editing ? S.nowEditTitle : S.currentTitle}</h2>
        <span className="shrink-0 text-xs font-semibold text-ink-500">
          {fill(S.hoursTotal, { h: Math.round((weekMinutes(editing ? draft : week) / 60) * 10) / 10 })}
        </span>
      </div>

      {status && !editing && (
        <div className={`flex items-start gap-3 rounded-2xl p-4 text-sm font-semibold leading-relaxed ring-1 ${status.tone}`}>
          <span className="shrink-0">{status.icon}</span>
          <div className="min-w-0 flex-1">
            <p>{status.text}</p>
            {r?.ownerNote && (
              <p className="mt-2 rounded-2xl bg-white/70 px-4 py-3 font-normal text-ink-800">
                <span className="block text-[11px] font-bold uppercase tracking-wider text-ink-500">{S.ownerSaid}</span>
                {r.ownerNote}
              </p>
            )}
          </div>
        </div>
      )}

      {editing ? (
        <>
          <p className="text-sm leading-relaxed text-ink-600">{S.nowEditLead}</p>
          <WeekEditor value={draft} onChange={setDraft} branches={data.branches} locale={locale} allBranchesLabel={data.sync ? S.allBranches : undefined} />
        </>
      ) : pending && r?.days ? (
        <WeekTable week={r.days} previous={week} branches={branches} locale={locale} />
      ) : (
        <WeekTable week={week} branches={branches} locale={locale} />
      )}

      {laterFrom && <p className="text-xs leading-relaxed text-ink-500">{fill(S.nowLater, { date: dayLabel(laterFrom) })}</p>}

      {editing ? (
        <>
          {lost.length > 0 && (
            <div className="rounded-2xl bg-rose-50 p-4 ring-1 ring-rose-200">
              <p className="flex items-center gap-2 text-sm font-bold text-rose-800">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                {lost.length === 1 ? S.bookedWarnOne : fill(S.bookedWarn, { n: lost.length })}
              </p>
              <BookingList list={lost} branches={branches} locale={locale} />
              <p className="mt-2 text-xs text-rose-700">{S.bookedHint}</p>
            </div>
          )}
          <label className="block">
            <span className="text-sm font-semibold text-ink-700">{S.note}</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={500}
              rows={2}
              placeholder={S.notePh}
              className="mt-1.5 w-full rounded-2xl border border-ink-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
          </label>
          {same && <p className="rounded-2xl bg-ink-50 px-4 py-3 text-sm text-ink-700">{S.nowSame}</p>}
          {error && <p className="text-sm font-semibold text-rose-700">{error}</p>}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={busy || same || problems.size > 0}
              onClick={send}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5b3d8f] to-[#3b2a63] px-6 py-3.5 text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(59,42,99,0.9)] transition hover:brightness-110 disabled:opacity-50"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {busy ? S.sending : S.send}
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(start);
                setError(null);
                setEditing(false);
              }}
              className="rounded-full px-5 py-3.5 text-sm font-semibold text-ink-600 ring-1 ring-ink-200 hover:bg-ink-50"
            >
              {S.cancel}
            </button>
          </div>
        </>
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#fbf6ec] to-white px-5 py-3 text-sm font-bold text-[#8a6a2f] ring-1 ring-[#e8d3a6] transition hover:bg-[#fbf6ec] hover:ring-[#b08a3e]"
        >
          <PencilLine className="h-4 w-4" />
          {pending || r?.status === "REJECTED" ? S.nowResend : S.nowEdit}
        </button>
      )}
    </section>
  );
}

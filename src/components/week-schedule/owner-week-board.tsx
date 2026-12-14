"use client";

import { useState } from "react";
import { AlertTriangle, CalendarClock, Check, ChevronDown, Loader2, PencilLine, Send, Users, X } from "lucide-react";
import { Link, useRouter } from "@/i18n/navigation";
import { fill } from "@/lib/shop-strings";
import { dayLabel, sameWeek, uncoveredBookings, weekLabel, weekMinutes, type Week, type WeekBooking } from "@/lib/week-schedule-shared";
import { weekScheduleStrings } from "@/lib/week-schedule-strings";
import type { WeekRequestView } from "@/lib/week-schedule";
import { BookingList, StatusChip, WeekEditor, WeekTable, weekProblems, type BranchOption } from "@/components/week-schedule/week-parts";

export interface OwnerWeekData {
  on: boolean;
  pending: (WeekRequestView & { staffId: string; name: string; branches: BranchOption[]; sync: boolean; bookings: WeekBooking[]; now: boolean; laterFrom: string | null })[];
  thisWeek: {
    staffId: string;
    name: string;
    branchNames: string[];
    weekStart: string;
    week: Week;
    laterFrom: string | null;
    pendingId: string | null;
    sent: Week | null;
    branches: BranchOption[];
    sync: boolean;
    bookings: WeekBooking[];
  }[];
  team: {
    staffId: string;
    name: string;
    branchNames: string[];
    weekStart: string;
    status: WeekRequestView["status"];
    requestId: string | null;
    week: Week;
    sent: Week | null;
    branches: BranchOption[];
  }[];
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0]?.toUpperCase())
    .join("");
}

/** One staff member's new week waiting for the owner. */
function PendingCard({ item, locale }: { item: OwnerWeekData["pending"][number]; locale: string }) {
  const S = weekScheduleStrings(locale);
  const router = useRouter();
  const [mode, setMode] = useState<"view" | "edit" | "reject">("view");
  const [draft, setDraft] = useState<Week>(item.days ?? []);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const branches = item.sync ? item.branches.map((b) => ({ ...b, name: S.allBranches })) : item.branches;
  const shown = mode === "edit" ? draft : (item.days ?? []);
  // For a change of the current hours, only bookings this change takes out.
  const already = new Set(item.now ? uncoveredBookings(item.previous ?? [], item.bookings).map((b) => b.id) : []);
  const lost = uncoveredBookings(shown, item.bookings).filter((b) => !already.has(b.id));
  const problems = weekProblems(draft, S);
  const sentAt = item.sentAt
    ? new Intl.DateTimeFormat(locale, { weekday: "short", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(item.sentAt))
    : null;

  async function decide(action: "approve" | "reject") {
    setBusy(true);
    setMsg(null);
    const body = action === "reject" ? { action, ownerNote: note } : { action, ...(mode === "edit" ? { days: draft } : {}), ownerNote: note || undefined };
    const res = await fetch(`/api/business/week-schedule/${item.id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }).catch(() => null);
    setBusy(false);
    if (!res?.ok) {
      const d = await res?.json().catch(() => ({}));
      setMsg({ ok: false, text: d?.error === "WEEK_PAST" ? S.weekPast : S.errGeneric });
      return;
    }
    setMsg({ ok: true, text: action === "approve" ? S.approved : S.rejected });
    setTimeout(() => router.refresh(), 1200);
  }

  return (
    <article id={`week-${item.id}`} className="scroll-mt-28 overflow-hidden rounded-3xl bg-white shadow-[0_20px_44px_-34px_rgba(59,42,99,0.7)] ring-1 ring-[#e8d3a6]">
      <div className="flex items-center gap-3 bg-gradient-to-r from-[#fbf6ec] to-white px-5 py-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#5b3d8f] to-[#3b2a63] text-sm font-bold text-white">
          {initials(item.name)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate font-bold text-ink-900">{item.name}</p>
          <p className="text-xs font-semibold text-[#8a6a2f]">
            {item.now ? S.nowOwner : fill(S.weekOf, { week: weekLabel(item.weekStart) })}
            {sentAt && <span className="font-normal text-ink-500"> · {fill(S.sentAt, { at: sentAt })}</span>}
          </p>
        </div>
        <StatusChip status="PENDING" locale={locale} />
      </div>

      <div className="space-y-4 p-5">
        {item.note && (
          <p className="rounded-2xl bg-[#fbf6ec] px-4 py-3 text-sm italic leading-relaxed text-ink-800 ring-1 ring-[#efe0bf]">“{item.note}”</p>
        )}

        {mode === "edit" ? (
          <WeekEditor value={draft} onChange={setDraft} branches={item.branches} locale={locale} allBranchesLabel={item.sync ? S.allBranches : undefined} />
        ) : (
          <WeekTable week={item.days} previous={item.previous} branches={branches} locale={locale} />
        )}

        {item.laterFrom && <p className="text-xs text-ink-500">{fill(S.nowLater, { date: dayLabel(item.laterFrom) })}</p>}

        {lost.length > 0 && (
          <div className="rounded-2xl bg-rose-50 p-4 ring-1 ring-rose-200">
            <p className="flex items-center gap-2 text-sm font-bold text-rose-800">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              {lost.length === 1 ? S.conflictTitleOne : fill(S.conflictTitle, { n: lost.length })}
            </p>
            <BookingList list={lost} branches={branches} locale={locale} />
            <p className="mt-2 text-xs text-rose-700">{S.conflictHint}</p>
            <Link href="/business/dashboard/bookings" className="mt-2 inline-block text-xs font-bold text-rose-800 underline-offset-4 hover:underline">
              {S.openBookings} →
            </Link>
          </div>
        )}

        {(mode === "reject" || mode === "edit") && (
          <label className="block">
            <span className="text-sm font-semibold text-ink-700">{mode === "reject" ? S.rejectNote : S.ownerNoteOpt}</span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              maxLength={500}
              rows={2}
              placeholder={mode === "reject" ? S.rejectNotePh : ""}
              className="mt-1.5 w-full rounded-2xl border border-ink-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
          </label>
        )}

        {msg && (
          <p className={`flex items-start gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-700"}`}>
            {msg.ok && <Check className="mt-0.5 h-4 w-4 shrink-0" />}
            {msg.text}
          </p>
        )}

        {!msg?.ok && (
          <div className="flex flex-wrap gap-2">
            {mode === "reject" ? (
              <>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => decide("reject")}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-rose-600 px-5 py-3 text-sm font-bold text-white hover:bg-rose-700 disabled:opacity-60"
                >
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <X className="h-4 w-4" />}
                  {S.sendReject}
                </button>
                <button type="button" onClick={() => setMode("view")} className="rounded-full px-5 py-3 text-sm font-semibold text-ink-600 ring-1 ring-ink-200 hover:bg-ink-50">
                  {S.cancel}
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  disabled={busy || (mode === "edit" && problems.size > 0)}
                  onClick={() => decide("approve")}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5b3d8f] to-[#3b2a63] px-5 py-3 text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(59,42,99,0.9)] hover:brightness-110 disabled:opacity-50"
                >
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                  {S.approve}
                </button>
                {mode === "view" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => setMode("edit")}
                      className="inline-flex items-center gap-1.5 rounded-full px-4 py-3 text-sm font-bold text-[#8a6a2f] ring-1 ring-[#e8d3a6] hover:bg-[#fbf6ec]"
                    >
                      <PencilLine className="h-4 w-4" />
                      {S.editApprove}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("reject")}
                      className="rounded-full px-4 py-3 text-sm font-bold text-rose-700 ring-1 ring-rose-200 hover:bg-rose-50"
                    >
                      {S.reject}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(item.days ?? []);
                      setMode("view");
                    }}
                    className="rounded-full px-5 py-3 text-sm font-semibold text-ink-600 ring-1 ring-ink-200 hover:bg-ink-50"
                  >
                    {S.cancel}
                  </button>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

/** One person's hours in force: read them, or change them on the spot. */
function ThisWeekRow({ item, locale }: { item: OwnerWeekData["thisWeek"][number]; locale: string }) {
  const S = weekScheduleStrings(locale);
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<Week>(item.week);
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const branches = item.sync ? item.branches.map((b) => ({ ...b, name: S.allBranches })) : item.branches;
  const same = sameWeek(draft, item.week);
  const problems = weekProblems(draft, S);
  const already = new Set(uncoveredBookings(item.week, item.bookings).map((b) => b.id));
  const lost = editing ? uncoveredBookings(draft, item.bookings).filter((b) => !already.has(b.id)) : [];
  const hours = weekMinutes(editing ? draft : item.week);

  async function save() {
    setBusy(true);
    setMsg(null);
    const res = await fetch("/api/business/week-schedule/now", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ staffId: item.staffId, days: draft, ownerNote: note || undefined }),
    }).catch(() => null);
    setBusy(false);
    if (!res?.ok) {
      const d = await res?.json().catch(() => ({}));
      setMsg({ ok: false, text: d?.error === "PENDING" ? S.thisPending : S.errGeneric });
      if (d?.error === "PENDING") router.refresh();
      return;
    }
    setMsg({ ok: true, text: S.thisSaved });
    setEditing(false);
    setNote("");
    router.refresh();
  }

  return (
    <li className="py-1">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="flex w-full items-center gap-3 rounded-2xl px-1 py-2 text-left transition hover:bg-mist-50"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-bold text-primary-700">{initials(item.name)}</span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-ink-900">{item.name}</p>
          {item.branchNames.length > 1 && <p className="truncate text-xs text-ink-500">{item.branchNames.join(" · ")}</p>}
        </div>
        {item.pendingId ? (
          <StatusChip status="PENDING" locale={locale} />
        ) : (
          <span className="shrink-0 text-xs font-semibold tabular-nums text-ink-600">{fill(S.hoursTotal, { h: Math.round((hours / 60) * 10) / 10 })}</span>
        )}
        <ChevronDown className={`h-4 w-4 shrink-0 text-ink-400 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div className="mb-3 mt-1 space-y-3">
          {msg && (
            <p className={`flex items-start gap-2 rounded-2xl px-4 py-3 text-sm font-semibold ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-rose-50 text-rose-700"}`}>
              {msg.ok && <Check className="mt-0.5 h-4 w-4 shrink-0" />}
              {msg.text}
            </p>
          )}

          {item.pendingId && item.sent ? (
            <>
              <p className="rounded-2xl bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900 ring-1 ring-amber-200">{S.thisPending}</p>
              <WeekTable week={item.sent} previous={item.week} branches={branches} locale={locale} />
              <a
                href={`#week-${item.pendingId}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5b3d8f] to-[#3b2a63] px-5 py-3 text-sm font-bold text-white hover:brightness-110"
              >
                <Check className="h-4 w-4" />
                {S.bannerOwnerCta}
              </a>
            </>
          ) : editing ? (
            <>
              <p className="px-1 text-sm leading-relaxed text-ink-600">{S.thisEditLead}</p>
              <WeekEditor value={draft} onChange={setDraft} branches={item.branches} locale={locale} allBranchesLabel={item.sync ? S.allBranches : undefined} />
              {lost.length > 0 && (
                <div className="rounded-2xl bg-rose-50 p-4 ring-1 ring-rose-200">
                  <p className="flex items-center gap-2 text-sm font-bold text-rose-800">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    {lost.length === 1 ? S.conflictTitleOne : fill(S.conflictTitle, { n: lost.length })}
                  </p>
                  <BookingList list={lost} branches={branches} locale={locale} />
                  <Link href="/business/dashboard/bookings" className="mt-2 inline-block text-xs font-bold text-rose-800 underline-offset-4 hover:underline">
                    {S.openBookings} →
                  </Link>
                </div>
              )}
              <label className="block">
                <span className="text-sm font-semibold text-ink-700">{S.ownerNoteOpt}</span>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={500}
                  rows={2}
                  className="mt-1.5 w-full rounded-2xl border border-ink-200 px-4 py-3 text-sm focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100"
                />
              </label>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={busy || same || problems.size > 0}
                  onClick={save}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5b3d8f] to-[#3b2a63] px-5 py-3 text-sm font-bold text-white shadow-[0_14px_28px_-14px_rgba(59,42,99,0.9)] hover:brightness-110 disabled:opacity-50"
                >
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                  {S.thisSave}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMsg(null);
                    setEditing(false);
                  }}
                  className="rounded-full px-5 py-3 text-sm font-semibold text-ink-600 ring-1 ring-ink-200 hover:bg-ink-50"
                >
                  {S.cancel}
                </button>
              </div>
            </>
          ) : (
            <>
              <WeekTable week={item.week} branches={branches} locale={locale} />
              <button
                type="button"
                onClick={() => {
                  setDraft(item.week);
                  setMsg(null);
                  setEditing(true);
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-br from-[#fbf6ec] to-white px-5 py-3 text-sm font-bold text-[#8a6a2f] ring-1 ring-[#e8d3a6] transition hover:ring-[#b08a3e]"
              >
                <PencilLine className="h-4 w-4" />
                {S.thisEdit}
              </button>
            </>
          )}
          {item.laterFrom && <p className="px-1 text-xs leading-relaxed text-ink-500">{fill(S.nowLater, { date: dayLabel(item.laterFrom) })}</p>}
        </div>
      )}
    </li>
  );
}

/** The owner's weekly schedule page: the switch, the weeks waiting for
 * approval, everyone's hours now, and their answer for next week. */
export function OwnerWeekBoard({ data, locale }: { data: OwnerWeekData; locale: string }) {
  const S = weekScheduleStrings(locale);
  const router = useRouter();
  const [on, setOn] = useState(data.on);
  const [saving, setSaving] = useState(false);

  async function toggle() {
    setSaving(true);
    const next = !on;
    const res = await fetch("/api/business/week-schedule/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ on: next }),
    }).catch(() => null);
    setSaving(false);
    if (res?.ok) {
      setOn(next);
      router.refresh();
    }
  }

  const nextWeek = data.team[0]?.weekStart;
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#2a1d45] via-[#3b2a63] to-[#5b3d8f] p-6 text-white shadow-[0_24px_50px_-30px_rgba(59,42,99,0.9)]">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.24em] text-[#e8d3a6]">
          <CalendarClock className="h-4 w-4" />
          {S.nav}
        </p>
        <h1 className="mt-2 text-2xl font-bold">{S.ownerTitle}</h1>
        <p className="mt-2 text-sm leading-relaxed text-white/80">{S.ownerLead}</p>

        <div className="mt-5 flex items-start gap-4 rounded-2xl bg-white/10 p-4 ring-1 ring-white/15">
          <div className="min-w-0 flex-1">
            <p className="font-bold">{S.switchTitle}</p>
            <p className={`mt-0.5 text-xs font-bold uppercase tracking-wider ${on ? "text-emerald-300" : "text-white/50"}`}>{on ? S.switchOn : S.switchOff}</p>
            <p className="mt-2 text-xs leading-relaxed text-white/70">{S.switchHint}</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label={S.switchTitle}
            onClick={toggle}
            disabled={saving}
            className={`relative mt-1 h-7 w-12 shrink-0 rounded-full transition-colors disabled:opacity-60 ${on ? "bg-[#b08a3e]" : "bg-white/25"}`}
          >
            <span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${on ? "left-6" : "left-1"}`} />
          </button>
        </div>
      </header>

      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-lg font-bold text-ink-900">
          {S.pendingTitle}
          {data.pending.length > 0 && <span className="rounded-full bg-rose-600 px-2 py-0.5 text-xs font-bold text-white">{data.pending.length}</span>}
        </h2>
        {data.pending.length === 0 ? (
          <p className="rounded-3xl bg-white px-5 py-6 text-center text-sm text-ink-500 ring-1 ring-ink-100">{S.noPending}</p>
        ) : (
          data.pending.map((p) => <PendingCard key={p.id} item={p} locale={locale} />)
        )}
      </section>

      {data.thisWeek.length > 0 && (
        <section className="rounded-3xl bg-white p-5 ring-1 ring-ink-100">
          <h2 className="flex items-center gap-2 font-bold text-ink-900">
            <CalendarClock className="h-4 w-4 text-[#b08a3e]" />
            {fill(S.thisWeekTitle, { week: weekLabel(data.thisWeek[0].weekStart) })}
          </h2>
          <p className="mt-1 text-xs text-ink-500">{S.thisTap}</p>
          <ul className="mt-2 divide-y divide-ink-100">
            {data.thisWeek.map((t) => (
              <ThisWeekRow key={t.staffId} item={t} locale={locale} />
            ))}
          </ul>
        </section>
      )}

      <section className="rounded-3xl bg-white p-5 ring-1 ring-ink-100">
        <h2 className="flex items-center gap-2 font-bold text-ink-900">
          <Users className="h-4 w-4 text-primary-600" />
          {fill(S.teamTitle, { week: nextWeek ? weekLabel(nextWeek) : "" })}
        </h2>
        {data.team.length > 0 && <p className="mt-1 text-xs text-ink-500">{S.teamTap}</p>}
        {data.team.length === 0 ? (
          <p className="mt-3 text-sm text-ink-500">{S.teamEmpty}</p>
        ) : (
          <ul className="mt-2 divide-y divide-ink-100">
            {data.team.map((t) => {
              const open = openId === t.staffId;
              const shown = t.sent ?? t.week;
              return (
                <li key={t.staffId} className="py-1">
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : t.staffId)}
                    aria-expanded={open}
                    className="flex w-full items-center gap-3 rounded-2xl px-1 py-2 text-left transition hover:bg-mist-50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-50 text-xs font-bold text-primary-700">{initials(t.name)}</span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-ink-900">{t.name}</p>
                      {t.branchNames.length > 1 && <p className="truncate text-xs text-ink-500">{t.branchNames.join(" · ")}</p>}
                    </div>
                    <StatusChip status={t.status} locale={locale} />
                    <ChevronDown className={`h-4 w-4 shrink-0 text-ink-400 transition-transform ${open ? "rotate-180" : ""}`} />
                  </button>
                  {open && (
                    <div className="mb-3 mt-1 space-y-2">
                      <p className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-ink-500">
                        <span>{t.sent ? S.teamPendingNote : S.teamWeekNote}</span>
                        <span className="font-semibold text-ink-700">{fill(S.hoursTotal, { h: Math.round((weekMinutes(shown) / 60) * 10) / 10 })}</span>
                      </p>
                      {t.sent ? (
                        <WeekTable week={t.sent} previous={t.week} branches={t.branches} locale={locale} />
                      ) : (
                        <WeekTable week={t.week} branches={t.branches} locale={locale} />
                      )}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <Link
        href="/business/dashboard/income"
        className="flex items-start gap-3 rounded-3xl bg-gradient-to-br from-[#fffaf0] to-[#f8eedb] p-4 text-sm ring-1 ring-[#e8d3a6] transition hover:ring-[#b08a3e]"
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#229ED9] text-white">
          <Send className="h-4 w-4" />
        </span>
        <span>
          <span className="block font-bold text-ink-900">{S.tgTitle}</span>
          <span className="mt-0.5 block text-xs leading-relaxed text-ink-600">{S.tgHint}</span>
        </span>
      </Link>
    </div>
  );
}

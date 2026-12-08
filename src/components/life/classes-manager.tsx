"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarClock, Check, Plus, Trash2, Users } from "lucide-react";

type Schedule = { weekday: number; startMinute: number; staffId: string | null };
type ServiceRow = { id: string; name: string; durationMin: number; isClass: boolean; capacity: number | null; schedules: Schedule[] };
type Upcoming = {
  serviceId: string;
  name: string;
  sessions: {
    startsAt: string;
    staffName: string | null;
    capacity: number;
    taken: number;
    people: { name: string; phone: string | null; places: number }[];
    waiting: { name: string; places: number }[];
  }[];
};

const S = {
  vi: {
    title: "Lớp nhóm",
    intro:
      "Bật \"Lớp nhóm\" cho dịch vụ dạy theo lớp (yoga, zumba, workshop…). Khách sẽ chọn buổi học trong lịch tuần và thấy còn bao nhiêu chỗ. Các dịch vụ khác vẫn đặt lịch như bình thường.",
    isClass: "Lớp nhóm",
    capacity: "Số chỗ mỗi buổi",
    times: "Lịch hằng tuần",
    addTime: "Thêm giờ học",
    anyTeacher: "Chưa chọn người dạy",
    save: "Lưu",
    saving: "Đang lưu…",
    saved: "Đã lưu",
    needTime: "Thêm ít nhất một giờ học.",
    error: "Không lưu được. Vui lòng thử lại.",
    min: "phút",
    upcoming: "7 ngày tới",
    noUpcoming: "Chưa có buổi học nào trong 7 ngày tới.",
    noPeople: "Chưa có ai đặt.",
    places: "chỗ",
    waiting: "Danh sách chờ",
    days: ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"],
  },
  en: {
    title: "Group classes",
    intro:
      "Turn on \"Group class\" for services taught as a class (yoga, zumba, workshops…). Customers pick a session from the weekly schedule and see how many places are left. Other services keep booking as before.",
    isClass: "Group class",
    capacity: "Places per session",
    times: "Weekly schedule",
    addTime: "Add a class time",
    anyTeacher: "No instructor chosen",
    save: "Save",
    saving: "Saving…",
    saved: "Saved",
    needTime: "Add at least one class time.",
    error: "Could not save. Please try again.",
    min: "min",
    upcoming: "Next 7 days",
    noUpcoming: "No sessions in the next 7 days.",
    noPeople: "No bookings yet.",
    places: "places",
    waiting: "Waitlist",
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  },
  fi: {
    title: "Ryhmätunnit",
    intro:
      "Ota \"Ryhmätunti\" käyttöön palveluille, jotka opetetaan ryhmässä (jooga, zumba, työpajat…). Asiakas valitsee tunnin viikkoaikataulusta ja näkee vapaat paikat. Muut palvelut varataan kuten ennenkin.",
    isClass: "Ryhmätunti",
    capacity: "Paikkoja per tunti",
    times: "Viikkoaikataulu",
    addTime: "Lisää tuntiaika",
    anyTeacher: "Ohjaajaa ei valittu",
    save: "Tallenna",
    saving: "Tallennetaan…",
    saved: "Tallennettu",
    needTime: "Lisää vähintään yksi tuntiaika.",
    error: "Tallennus ei onnistunut. Yritä uudelleen.",
    min: "min",
    upcoming: "Seuraavat 7 päivää",
    noUpcoming: "Ei tunteja seuraavan 7 päivän aikana.",
    noPeople: "Ei vielä varauksia.",
    places: "paikkaa",
    waiting: "Jonossa",
    days: ["Sunnuntai", "Maanantai", "Tiistai", "Keskiviikko", "Torstai", "Perjantai", "Lauantai"],
  },
};

const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0];
const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const fromTime = (v: string) => {
  const [h, m] = v.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};

function ServiceCard({
  service,
  staff,
  t,
  canEdit,
}: {
  service: ServiceRow;
  staff: { id: string; name: string }[];
  t: (typeof S)["vi"];
  canEdit: boolean;
}) {
  const router = useRouter();
  const [isClass, setIsClass] = useState(service.isClass);
  const [capacity, setCapacity] = useState(service.capacity ?? 10);
  const [rows, setRows] = useState<Schedule[]>(service.schedules);
  const [state, setState] = useState<"idle" | "saving" | "saved" | string>("idle");

  async function save() {
    if (isClass && rows.length === 0) return setState(t.needTime);
    setState("saving");
    const res = await fetch("/api/business/classes", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ serviceId: service.id, isClass, capacity, schedules: rows }),
    });
    setState(res.ok ? "saved" : t.error);
    if (res.ok) router.refresh();
  }

  const field = "rounded-xl border border-ink-100 bg-white px-3 py-2 text-sm outline-none focus:border-primary-400";

  return (
    <div className={`rounded-3xl border bg-white p-5 shadow-sm ${isClass ? "border-primary-200" : "border-ink-100"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-bold">{service.name}</p>
          <p className="text-xs text-ink-400">
            {service.durationMin} {t.min}
          </p>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            className="h-5 w-5 accent-primary-700"
            checked={isClass}
            disabled={!canEdit}
            onChange={(e) => {
              setIsClass(e.target.checked);
              setState("idle");
            }}
          />
          {t.isClass}
        </label>
      </div>

      {isClass && (
        <div className="mt-5 space-y-4 border-t border-ink-100 pt-4">
          <label className="flex items-center justify-between gap-3 text-sm font-semibold">
            {t.capacity}
            <input
              type="number"
              min={1}
              max={500}
              value={capacity}
              disabled={!canEdit}
              onChange={(e) => setCapacity(Math.max(1, Math.min(500, Number(e.target.value) || 1)))}
              className={`${field} w-24 text-right`}
            />
          </label>
          <div>
            <p className="text-sm font-semibold">{t.times}</p>
            <div className="mt-2 space-y-2">
              {rows.map((r, i) => (
                <div key={i} className="flex flex-wrap items-center gap-2">
                  <select
                    value={r.weekday}
                    disabled={!canEdit}
                    onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, weekday: Number(e.target.value) } : x)))}
                    className={field}
                  >
                    {WEEK_ORDER.map((d) => (
                      <option key={d} value={d}>
                        {t.days[d]}
                      </option>
                    ))}
                  </select>
                  <input
                    type="time"
                    value={toTime(r.startMinute)}
                    disabled={!canEdit}
                    onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, startMinute: fromTime(e.target.value) } : x)))}
                    className={field}
                  />
                  <select
                    value={r.staffId ?? ""}
                    disabled={!canEdit}
                    onChange={(e) => setRows(rows.map((x, j) => (j === i ? { ...x, staffId: e.target.value || null } : x)))}
                    className={`${field} min-w-0 flex-1`}
                  >
                    <option value="">{t.anyTeacher}</option>
                    {staff.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                  {canEdit && (
                    <button type="button" aria-label="×" onClick={() => setRows(rows.filter((_, j) => j !== i))} className="rounded-xl p-2 text-ink-400 hover:bg-mist-50 hover:text-coral-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {canEdit && (
              <button
                type="button"
                onClick={() => setRows([...rows, rows.length ? { ...rows[rows.length - 1] } : { weekday: 1, startMinute: 18 * 60, staffId: null }])}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary-700 hover:underline"
              >
                <Plus className="h-4 w-4" />
                {t.addTime}
              </button>
            )}
          </div>
        </div>
      )}

      {canEdit && (isClass !== service.isClass || isClass) && (
        <div className="mt-4 flex items-center justify-end gap-3">
          {state !== "idle" && state !== "saving" && (
            <span className={`text-sm ${state === "saved" ? "text-emerald-600" : "text-coral-600"}`}>
              {state === "saved" ? (
                <span className="inline-flex items-center gap-1">
                  <Check className="h-4 w-4" />
                  {t.saved}
                </span>
              ) : (
                state
              )}
            </span>
          )}
          <button type="button" onClick={save} disabled={state === "saving"} className="rounded-full bg-primary-700 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">
            {state === "saving" ? t.saving : t.save}
          </button>
        </div>
      )}
    </div>
  );
}

export function ClassesManager({
  locale,
  timezone,
  canEdit,
  services,
  staff,
  upcoming,
}: {
  locale: string;
  timezone: string;
  canEdit: boolean;
  services: ServiceRow[];
  staff: { id: string; name: string }[];
  upcoming: Upcoming[];
}) {
  const t = locale === "vi" ? S.vi : locale === "fi" ? S.fi : S.en;
  const intl = locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB";
  const when = (iso: string) =>
    new Intl.DateTimeFormat(intl, { timeZone: timezone, weekday: "short", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold">
          <Users className="h-6 w-6 text-primary-600" />
          {t.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-400">{t.intro}</p>
      </div>

      {upcoming.length > 0 && (
        <section className="space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <CalendarClock className="h-5 w-5 text-[#b08a3e]" />
            {t.upcoming}
          </h2>
          {upcoming.map((u) => (
            <div key={u.serviceId} className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm">
              <p className="font-bold">{u.name}</p>
              {u.sessions.length === 0 ? (
                <p className="mt-2 text-sm text-ink-400">{t.noUpcoming}</p>
              ) : (
                <ul className="mt-3 divide-y divide-ink-100">
                  {u.sessions.map((s) => (
                    <li key={s.startsAt} className="py-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold capitalize">
                          {when(s.startsAt)}
                          {s.staffName && <span className="font-normal text-ink-400"> · {s.staffName}</span>}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                            s.taken >= s.capacity ? "bg-coral-50 text-coral-600" : "bg-primary-50 text-primary-700"
                          }`}
                        >
                          {s.taken}/{s.capacity} {t.places}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-ink-400">
                        {s.people.length === 0
                          ? t.noPeople
                          : s.people.map((p) => `${p.name}${p.places > 1 ? ` ×${p.places}` : ""}${p.phone ? ` (${p.phone})` : ""}`).join(", ")}
                      </p>
                      {s.waiting.length > 0 && (
                        <p className="mt-1 text-sm text-[#8a6a2c]">
                          {t.waiting} ({s.waiting.length}): {s.waiting.map((w) => `${w.name}${w.places > 1 ? ` ×${w.places}` : ""}`).join(", ")}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>
      )}

      <section className="space-y-4">
        {services.map((s) => (
          <ServiceCard key={s.id} service={s} staff={staff} t={t} canEdit={canEdit} />
        ))}
      </section>
    </div>
  );
}

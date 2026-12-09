"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, LayoutGrid, Plus } from "lucide-react";

type Resource = { id: string; name: string; kind: string; active: boolean };
type ServiceRow = { id: string; name: string; durationMin: number; isResource: boolean; resourceIds: string[] };
type Booking = { id: string; resourceId: string; startsAt: string; endsAt: string; note: string | null; serviceName: string; name: string; phone: string | null };

const KINDS = ["COURT", "ROOM", "OTHER"] as const;

const S = {
  vi: {
    title: "Sân & phòng",
    intro:
      "Thêm sân hoặc phòng của bạn, rồi bật \"Đặt theo sân/phòng\" cho dịch vụ. Thời lượng của dịch vụ là một lượt (ví dụ 60 phút); khách đặt 1 đến 4 lượt liền nhau và chọn đúng sân. Mỗi sân chỉ nhận một lượt đặt cùng lúc.",
    places: "Sân / phòng của bạn",
    newName: "Tên, ví dụ \"Sân 1\"",
    add: "Thêm",
    kinds: { COURT: "Sân", ROOM: "Phòng", OTHER: "Khác" } as Record<string, string>,
    hidden: "Đang ẩn",
    hide: "Ẩn",
    show: "Hiện",
    services: "Dịch vụ",
    isResource: "Đặt theo sân/phòng",
    unit: "Một lượt",
    min: "phút",
    pick: "Đặt được trên:",
    needPlace: "Chọn ít nhất một sân/phòng.",
    save: "Lưu",
    saving: "Đang lưu…",
    saved: "Đã lưu",
    error: "Không lưu được. Vui lòng thử lại.",
    day: "Lịch theo sân",
    free: "Trống cả ngày",
    today: "Hôm nay",
  },
  en: {
    title: "Courts & rooms",
    intro:
      "Add your courts or rooms, then turn on \"Book by court/room\" for a service. The service's duration is one slot (60 minutes, say); customers book 1 to 4 slots in a row and pick the exact court. Each court takes one booking at a time.",
    places: "Your courts / rooms",
    newName: "Name, e.g. \"Court 1\"",
    add: "Add",
    kinds: { COURT: "Court", ROOM: "Room", OTHER: "Other" } as Record<string, string>,
    hidden: "Hidden",
    hide: "Hide",
    show: "Show",
    services: "Services",
    isResource: "Book by court/room",
    unit: "One slot",
    min: "min",
    pick: "Bookable on:",
    needPlace: "Choose at least one court/room.",
    save: "Save",
    saving: "Saving…",
    saved: "Saved",
    error: "Could not save. Please try again.",
    day: "Schedule by court",
    free: "Free all day",
    today: "Today",
  },
  fi: {
    title: "Kentät & tilat",
    intro:
      "Lisää kenttäsi tai tilasi ja ota palvelussa käyttöön \"Varaus kentän/tilan mukaan\". Palvelun kesto on yksi jakso (esim. 60 min); asiakas varaa 1–4 jaksoa peräkkäin ja valitsee kentän. Kentällä voi olla vain yksi varaus kerrallaan.",
    places: "Kenttäsi / tilasi",
    newName: "Nimi, esim. \"Kenttä 1\"",
    add: "Lisää",
    kinds: { COURT: "Kenttä", ROOM: "Tila", OTHER: "Muu" } as Record<string, string>,
    hidden: "Piilotettu",
    hide: "Piilota",
    show: "Näytä",
    services: "Palvelut",
    isResource: "Varaus kentän/tilan mukaan",
    unit: "Yksi jakso",
    min: "min",
    pick: "Varattavissa:",
    needPlace: "Valitse vähintään yksi kenttä/tila.",
    save: "Tallenna",
    saving: "Tallennetaan…",
    saved: "Tallennettu",
    error: "Tallennus ei onnistunut. Yritä uudelleen.",
    day: "Aikataulu kentittäin",
    free: "Vapaana koko päivän",
    today: "Tänään",
  },
};

type T = (typeof S)["vi"];

function ServiceCard({ service, resources, t, canEdit }: { service: ServiceRow; resources: Resource[]; t: T; canEdit: boolean }) {
  const router = useRouter();
  const [on, setOn] = useState(service.isResource);
  const [ids, setIds] = useState<string[]>(service.resourceIds);
  const [state, setState] = useState("idle");

  async function save() {
    if (on && ids.length === 0) return setState(t.needPlace);
    setState("saving");
    const res = await fetch("/api/business/resources/service", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ serviceId: service.id, isResource: on, resourceIds: on ? ids : [] }),
    });
    setState(res.ok ? "saved" : t.error);
    if (res.ok) router.refresh();
  }

  return (
    <div className={`rounded-3xl border bg-white p-5 shadow-sm ${on ? "border-primary-200" : "border-ink-100"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-bold">{service.name}</p>
          <p className="text-xs text-ink-400">
            {t.unit}: {service.durationMin} {t.min}
          </p>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
          <input type="checkbox" className="h-5 w-5 accent-primary-700" checked={on} disabled={!canEdit} onChange={(e) => (setOn(e.target.checked), setState("idle"))} />
          {t.isResource}
        </label>
      </div>
      {on && (
        <div className="mt-4 border-t border-ink-100 pt-4">
          <p className="text-sm font-semibold">{t.pick}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {resources
              .filter((r) => r.active)
              .map((r) => {
                const sel = ids.includes(r.id);
                return (
                  <button
                    key={r.id}
                    type="button"
                    disabled={!canEdit}
                    onClick={() => setIds(sel ? ids.filter((x) => x !== r.id) : [...ids, r.id])}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold ${sel ? "border-primary-600 bg-primary-700 text-white" : "border-ink-100 hover:border-primary-300"}`}
                  >
                    {r.name}
                  </button>
                );
              })}
          </div>
        </div>
      )}
      {canEdit && (on || service.isResource) && (
        <div className="mt-4 flex items-center justify-end gap-3">
          {state !== "idle" && state !== "saving" && <span className={`text-sm ${state === "saved" ? "text-emerald-600" : "text-coral-600"}`}>{state === "saved" ? t.saved : state}</span>}
          <button type="button" onClick={save} disabled={state === "saving"} className="rounded-full bg-primary-700 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">
            {state === "saving" ? t.saving : t.save}
          </button>
        </div>
      )}
    </div>
  );
}

export function CourtsManager({
  locale,
  timezone,
  date,
  canEdit,
  resources,
  services,
  bookings,
}: {
  locale: string;
  timezone: string;
  date: string;
  canEdit: boolean;
  resources: Resource[];
  services: ServiceRow[];
  bookings: Booking[];
}) {
  const t = locale === "vi" ? S.vi : locale === "fi" ? S.fi : S.en;
  const intl = locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB";
  const router = useRouter();
  const [name, setName] = useState("");
  const [kind, setKind] = useState<(typeof KINDS)[number]>("COURT");
  const [busy, setBusy] = useState(false);

  async function add() {
    if (!name.trim()) return;
    setBusy(true);
    await fetch("/api/business/resources", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: name.trim(), kind }) });
    setBusy(false);
    setName("");
    router.refresh();
  }
  async function patch(id: string, data: Partial<Resource>) {
    await fetch("/api/business/resources", { method: "PATCH", headers: { "content-type": "application/json" }, body: JSON.stringify({ id, ...data }) });
    router.refresh();
  }

  const shift = (days: number) => {
    const d = new Date(`${date}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
  };
  const time = (iso: string) => new Intl.DateTimeFormat(intl, { timeZone: timezone, hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const dayLabel = new Intl.DateTimeFormat(intl, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(`${date}T12:00:00Z`));
  const field = "rounded-xl border border-ink-100 bg-white px-3 py-2 text-sm outline-none focus:border-primary-400";
  const used = resources.filter((r) => r.active && services.some((s) => s.isResource && s.resourceIds.includes(r.id)));

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold">
          <LayoutGrid className="h-6 w-6 text-primary-600" />
          {t.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-400">{t.intro}</p>
      </div>

      {used.length > 0 && (
        <section className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">{t.day}</h2>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="<" onClick={() => router.push(`?date=${shift(-1)}`)} className="rounded-full border border-ink-100 p-2 hover:bg-mist-50">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-40 text-center text-sm font-semibold capitalize">{dayLabel}</span>
              <button type="button" aria-label=">" onClick={() => router.push(`?date=${shift(1)}`)} className="rounded-full border border-ink-100 p-2 hover:bg-mist-50">
                <ChevronRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => router.push("?")} className="rounded-full border border-ink-100 px-3 py-1.5 text-xs font-semibold hover:bg-mist-50">
                {t.today}
              </button>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {used.map((r) => {
              const list = bookings.filter((b) => b.resourceId === r.id);
              return (
                <div key={r.id} className="rounded-2xl bg-mist-50 p-4">
                  <p className="font-bold">{r.name}</p>
                  {list.length === 0 ? (
                    <p className="mt-1 text-sm text-ink-400">{t.free}</p>
                  ) : (
                    <ul className="mt-2 space-y-1.5">
                      {list.map((b) => (
                        <li key={b.id} className="text-sm">
                          <span className="font-semibold">
                            {time(b.startsAt)}–{time(b.endsAt)}
                          </span>{" "}
                          {b.name}
                          {b.phone && <span className="text-ink-400"> · {b.phone}</span>}
                          {b.note && <span className="block text-xs text-ink-400">{b.note}</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm">
        <h2 className="text-lg font-bold">{t.places}</h2>
        <ul className="mt-3 divide-y divide-ink-100">
          {resources.map((r) => (
            <li key={r.id} className={`flex flex-wrap items-center gap-2 py-2.5 ${r.active ? "" : "opacity-60"}`}>
              <input
                defaultValue={r.name}
                disabled={!canEdit}
                onBlur={(e) => e.target.value.trim() && e.target.value.trim() !== r.name && patch(r.id, { name: e.target.value.trim() })}
                className={`${field} min-w-0 flex-1`}
              />
              <select value={KINDS.includes(r.kind as (typeof KINDS)[number]) ? r.kind : "OTHER"} disabled={!canEdit} onChange={(e) => patch(r.id, { kind: e.target.value })} className={field}>
                {KINDS.map((k) => (
                  <option key={k} value={k}>
                    {t.kinds[k]}
                  </option>
                ))}
              </select>
              {!r.active && <span className="text-xs font-semibold text-ink-400">{t.hidden}</span>}
              {canEdit && (
                <button type="button" onClick={() => patch(r.id, { active: !r.active })} className="rounded-full border border-ink-100 px-3 py-1.5 text-xs font-semibold hover:bg-mist-50">
                  {r.active ? t.hide : t.show}
                </button>
              )}
            </li>
          ))}
        </ul>
        {canEdit && (
          <div className="mt-3 flex flex-wrap gap-2">
            <input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} placeholder={t.newName} maxLength={120} className={`${field} min-w-0 flex-1`} />
            <select value={kind} onChange={(e) => setKind(e.target.value as (typeof KINDS)[number])} className={field}>
              {KINDS.map((k) => (
                <option key={k} value={k}>
                  {t.kinds[k]}
                </option>
              ))}
            </select>
            <button type="button" onClick={add} disabled={busy || !name.trim()} className="inline-flex items-center gap-1.5 rounded-full bg-primary-700 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">
              <Plus className="h-4 w-4" />
              {t.add}
            </button>
          </div>
        )}
      </section>

      {resources.some((r) => r.active) && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold">{t.services}</h2>
          {services.map((s) => (
            <ServiceCard key={s.id} service={s} resources={resources} t={t} canEdit={canEdit} />
          ))}
        </section>
      )}
    </div>
  );
}

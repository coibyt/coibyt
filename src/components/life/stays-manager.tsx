"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, LogIn, LogOut, PawPrint } from "lucide-react";
import { formatMoney } from "@/lib/money";

type ServiceRow = { id: string; name: string; isStay: boolean; capacity: number | null; priceCents: number; currency: string };
type Guest = { id: string; kind: "in" | "out" | "stay"; checkIn: string; checkOut: string; pets: number; note: string | null; serviceName: string; name: string; phone: string | null };

const S = {
  vi: {
    title: "Khách sạn thú cưng",
    intro: "Bật \"Lưu trú\" cho dịch vụ gửi thú cưng qua đêm. Khách chọn số bé, ngày gửi và ngày đón; giá của dịch vụ là giá một bé một đêm. Không nhận quá số chỗ mỗi đêm.",
    isStay: "Lưu trú",
    capacity: "Số bé nhận mỗi đêm",
    perNight: "/ bé / đêm",
    save: "Lưu",
    saving: "Đang lưu…",
    saved: "Đã lưu",
    error: "Không lưu được. Vui lòng thử lại.",
    day: "Trong ngày",
    arrive: "Đến gửi",
    leave: "Về nhà",
    stay: "Đang ở",
    none: "Không có bé nào ngày này.",
    pets: (n: number) => `${n} bé`,
    today: "Hôm nay",
  },
  en: {
    title: "Pet hotel",
    intro: "Turn on \"Stay\" for an overnight pet service. Clients pick the number of pets, drop-off and pick-up days; the service price is per pet per night. Never more pets than your places per night.",
    isStay: "Stay",
    capacity: "Pets per night",
    perNight: "/ pet / night",
    save: "Save",
    saving: "Saving…",
    saved: "Saved",
    error: "Could not save. Please try again.",
    day: "On this day",
    arrive: "Arriving",
    leave: "Going home",
    stay: "Staying",
    none: "No pets on this day.",
    pets: (n: number) => `${n} ${n === 1 ? "pet" : "pets"}`,
    today: "Today",
  },
  fi: {
    title: "Lemmikkihoitola",
    intro: "Ota \"Yöpyminen\" käyttöön lemmikin yöhoidon palvelulle. Asiakas valitsee lemmikkien määrän, tuonti- ja hakupäivän; palvelun hinta on lemmikiltä per yö. Paikkoja ei ylitetä.",
    isStay: "Yöpyminen",
    capacity: "Lemmikkejä per yö",
    perNight: "/ lemmikki / yö",
    save: "Tallenna",
    saving: "Tallennetaan…",
    saved: "Tallennettu",
    error: "Tallennus ei onnistunut. Yritä uudelleen.",
    day: "Tänä päivänä",
    arrive: "Saapuu",
    leave: "Lähtee kotiin",
    stay: "Hoidossa",
    none: "Ei lemmikkejä tänä päivänä.",
    pets: (n: number) => `${n} lemmikki${n === 1 ? "" : "ä"}`,
    today: "Tänään",
  },
};

type T = (typeof S)["vi"];

function ServiceCard({ service, t, canEdit, locale }: { service: ServiceRow; t: T; canEdit: boolean; locale: string }) {
  const router = useRouter();
  const [on, setOn] = useState(service.isStay);
  const [capacity, setCapacity] = useState(service.capacity ?? 10);
  const [state, setState] = useState("idle");
  async function save() {
    setState("saving");
    const res = await fetch("/api/business/stays", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ serviceId: service.id, isStay: on, capacity }) });
    setState(res.ok ? "saved" : t.error);
    if (res.ok) router.refresh();
  }
  return (
    <div className={`rounded-3xl border bg-white p-5 shadow-sm ${on ? "border-primary-200" : "border-ink-100"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-bold">{service.name}</p>
          <p className="text-xs text-ink-400">
            {formatMoney(service.priceCents, service.currency, locale)} {on ? t.perNight : ""}
          </p>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
          <input type="checkbox" className="h-5 w-5 accent-primary-700" checked={on} disabled={!canEdit} onChange={(e) => (setOn(e.target.checked), setState("idle"))} />
          {t.isStay}
        </label>
      </div>
      {on && (
        <label className="mt-4 flex items-center justify-between gap-3 border-t border-ink-100 pt-4 text-sm font-semibold">
          {t.capacity}
          <input
            type="number"
            min={1}
            max={500}
            value={capacity}
            disabled={!canEdit}
            onChange={(e) => setCapacity(Math.max(1, Math.min(500, Number(e.target.value) || 1)))}
            className="w-24 rounded-xl border border-ink-100 px-3 py-2 text-right text-sm outline-none focus:border-primary-400"
          />
        </label>
      )}
      {canEdit && (on || service.isStay) && (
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

export function StaysManager({ locale, date, canEdit, services, guests, timezone }: { locale: string; date: string; canEdit: boolean; services: ServiceRow[]; guests: Guest[]; timezone: string }) {
  const t = locale === "vi" ? S.vi : locale === "fi" ? S.fi : S.en;
  const intl = locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB";
  const router = useRouter();
  const shift = (days: number) => {
    const d = new Date(`${date}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
  };
  const dayLabel = new Intl.DateTimeFormat(intl, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(`${date}T12:00:00Z`));
  const short = (iso: string) => new Intl.DateTimeFormat(intl, { timeZone: timezone, day: "numeric", month: "numeric" }).format(new Date(iso));
  const groups: { kind: Guest["kind"]; label: string; icon: typeof LogIn }[] = [
    { kind: "in", label: t.arrive, icon: LogIn },
    { kind: "stay", label: t.stay, icon: PawPrint },
    { kind: "out", label: t.leave, icon: LogOut },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold">
          <PawPrint className="h-6 w-6 text-primary-600" />
          {t.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-400">{t.intro}</p>
      </div>

      {services.some((s) => s.isStay) && (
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
          {guests.length === 0 ? (
            <p className="mt-4 text-sm text-ink-400">{t.none}</p>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {groups.map((g) => {
                const list = guests.filter((x) => x.kind === g.kind);
                return (
                  <div key={g.kind} className="rounded-2xl bg-mist-50 p-4">
                    <p className="flex items-center gap-2 font-bold">
                      <g.icon className="h-4 w-4 text-primary-600" />
                      {g.label} · {t.pets(list.reduce((n, x) => n + x.pets, 0))}
                    </p>
                    <ul className="mt-2 space-y-2">
                      {list.map((x) => (
                        <li key={x.id} className="text-sm">
                          <span className="font-semibold">{x.name}</span> · {t.pets(x.pets)}
                          {x.phone && <span className="text-ink-400"> · {x.phone}</span>}
                          <span className="block text-xs text-ink-400">
                            {short(x.checkIn)} → {short(x.checkOut)}
                          </span>
                          {x.note && <span className="block text-xs text-ink-500">{x.note}</span>}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      <section className="space-y-4">
        {services.map((s) => (
          <ServiceCard key={s.id} service={s} t={t} canEdit={canEdit} locale={locale} />
        ))}
      </section>
    </div>
  );
}

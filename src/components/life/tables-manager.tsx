"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ChevronLeft, ChevronRight, UtensilsCrossed, X } from "lucide-react";

type ServiceRow = { id: string; name: string; durationMin: number; isTable: boolean; capacity: number | null; maxPartySize: number | null };
type Reservation = {
  id: string;
  startsAt: string;
  partySize: number;
  status: string;
  note: string | null;
  serviceName: string;
  name: string;
  phone: string | null;
};

const S = {
  vi: {
    title: "Đặt bàn",
    intro:
      "Bật \"Đặt bàn\" cho dịch vụ dùng để giữ bàn (ví dụ \"Bàn ăn tối\"). Khách chọn số người, ngày và giờ, mỗi 30 phút trong giờ mở cửa. Thời gian giữ bàn là thời lượng của dịch vụ. Nên đặt giá 0 nếu không thu tiền trước.",
    isTable: "Đặt bàn",
    capacity: "Số khách tối đa cùng lúc",
    maxParty: "Nhóm lớn nhất đặt thẳng online",
    maxPartyHint: "Nhóm đông hơn là yêu cầu, bạn xác nhận ở đây.",
    tableTime: "Giữ bàn",
    min: "phút",
    save: "Lưu",
    saving: "Đang lưu…",
    saved: "Đã lưu",
    error: "Không lưu được. Vui lòng thử lại.",
    day: "Khách đặt bàn",
    none: "Chưa có khách đặt bàn ngày này.",
    guests: (n: number) => `${n} người`,
    total: (n: number) => `Tổng ${n} khách`,
    request: "Chờ xác nhận",
    approve: "Xác nhận",
    decline: "Từ chối",
    cancelled: "Đã hủy",
    noShow: "Không đến",
    done: "Đã đến",
    today: "Hôm nay",
  },
  en: {
    title: "Table bookings",
    intro:
      "Turn on \"Table booking\" for the service used to hold tables (for example \"Dinner table\"). Guests pick the party size, date and time, every 30 minutes within your opening hours. The table is held for the service's duration. Set the price to 0 if you take no payment up front.",
    isTable: "Table booking",
    capacity: "Most guests seated at once",
    maxParty: "Largest party booked online directly",
    maxPartyHint: "Bigger groups are requests you confirm here.",
    tableTime: "Table held",
    min: "min",
    save: "Save",
    saving: "Saving…",
    saved: "Saved",
    error: "Could not save. Please try again.",
    day: "Reservations",
    none: "No reservations on this day.",
    guests: (n: number) => `${n} ${n === 1 ? "guest" : "guests"}`,
    total: (n: number) => `${n} guests in total`,
    request: "Awaiting confirmation",
    approve: "Confirm",
    decline: "Decline",
    cancelled: "Cancelled",
    noShow: "No-show",
    done: "Arrived",
    today: "Today",
  },
  fi: {
    title: "Pöytävaraukset",
    intro:
      "Ota \"Pöytävaraus\" käyttöön palvelulle, jolla pöytiä varataan (esim. \"Illallispöytä\"). Asiakas valitsee henkilömäärän, päivän ja ajan 30 minuutin välein aukioloaikojen sisällä. Pöytä on varattu palvelun keston ajan. Aseta hinnaksi 0, jos et peri maksua etukäteen.",
    isTable: "Pöytävaraus",
    capacity: "Asiakkaita enintään samaan aikaan",
    maxParty: "Suurin suoraan netissä varattava seurue",
    maxPartyHint: "Isommat seurueet ovat pyyntöjä, jotka vahvistat täällä.",
    tableTime: "Pöytä varattuna",
    min: "min",
    save: "Tallenna",
    saving: "Tallennetaan…",
    saved: "Tallennettu",
    error: "Tallennus ei onnistunut. Yritä uudelleen.",
    day: "Varaukset",
    none: "Ei varauksia tälle päivälle.",
    guests: (n: number) => `${n} hlö`,
    total: (n: number) => `Yhteensä ${n} asiakasta`,
    request: "Odottaa vahvistusta",
    approve: "Vahvista",
    decline: "Hylkää",
    cancelled: "Peruttu",
    noShow: "Ei saapunut",
    done: "Saapui",
    today: "Tänään",
  },
};

function ServiceCard({ service, t, canEdit }: { service: ServiceRow; t: (typeof S)["vi"]; canEdit: boolean }) {
  const router = useRouter();
  const [isTable, setIsTable] = useState(service.isTable);
  const [capacity, setCapacity] = useState(service.capacity ?? 40);
  const [maxParty, setMaxParty] = useState(service.maxPartySize ?? 8);
  const [state, setState] = useState<string>("idle");

  async function save() {
    setState("saving");
    const res = await fetch("/api/business/tables", {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ serviceId: service.id, isTable, capacity, maxPartySize: Math.min(maxParty, capacity, 30) }),
    });
    setState(res.ok ? "saved" : t.error);
    if (res.ok) router.refresh();
  }

  const field = "w-24 rounded-xl border border-ink-100 bg-white px-3 py-2 text-right text-sm outline-none focus:border-primary-400";
  return (
    <div className={`rounded-3xl border bg-white p-5 shadow-sm ${isTable ? "border-primary-200" : "border-ink-100"}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-bold">{service.name}</p>
          <p className="text-xs text-ink-400">
            {t.tableTime} {service.durationMin} {t.min}
          </p>
        </div>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            className="h-5 w-5 accent-primary-700"
            checked={isTable}
            disabled={!canEdit}
            onChange={(e) => {
              setIsTable(e.target.checked);
              setState("idle");
            }}
          />
          {t.isTable}
        </label>
      </div>
      {isTable && (
        <div className="mt-5 space-y-3 border-t border-ink-100 pt-4">
          <label className="flex items-center justify-between gap-3 text-sm font-semibold">
            {t.capacity}
            <input type="number" min={1} max={2000} value={capacity} disabled={!canEdit} onChange={(e) => setCapacity(Math.max(1, Math.min(2000, Number(e.target.value) || 1)))} className={field} />
          </label>
          <label className="flex items-center justify-between gap-3 text-sm font-semibold">
            <span>
              {t.maxParty}
              <span className="block text-xs font-normal text-ink-400">{t.maxPartyHint}</span>
            </span>
            <input type="number" min={1} max={30} value={maxParty} disabled={!canEdit} onChange={(e) => setMaxParty(Math.max(1, Math.min(30, Number(e.target.value) || 1)))} className={field} />
          </label>
        </div>
      )}
      {canEdit && (isTable || service.isTable) && (
        <div className="mt-4 flex items-center justify-end gap-3">
          {state !== "idle" && state !== "saving" && (
            <span className={`text-sm ${state === "saved" ? "text-emerald-600" : "text-coral-600"}`}>{state === "saved" ? t.saved : state}</span>
          )}
          <button type="button" onClick={save} disabled={state === "saving"} className="rounded-full bg-primary-700 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">
            {state === "saving" ? t.saving : t.save}
          </button>
        </div>
      )}
    </div>
  );
}

export function TablesManager({
  locale,
  timezone,
  date,
  canEdit,
  services,
  reservations,
}: {
  locale: string;
  timezone: string;
  date: string;
  canEdit: boolean;
  services: ServiceRow[];
  reservations: Reservation[];
}) {
  const t = locale === "vi" ? S.vi : locale === "fi" ? S.fi : S.en;
  const intl = locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB";
  const router = useRouter();
  const [busyId, setBusyId] = useState<string | null>(null);
  const shift = (days: number) => {
    const d = new Date(`${date}T12:00:00Z`);
    d.setUTCDate(d.getUTCDate() + days);
    return d.toISOString().slice(0, 10);
  };
  const go = (d: string) => router.push(`?date=${d}`);
  const time = (iso: string) => new Intl.DateTimeFormat(intl, { timeZone: timezone, hour: "2-digit", minute: "2-digit" }).format(new Date(iso));
  const dayLabel = new Intl.DateTimeFormat(intl, { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(`${date}T12:00:00Z`));
  const active = reservations.filter((r) => r.status !== "NO_SHOW");
  const guests = active.reduce((sum, r) => sum + r.partySize, 0);

  async function decide(id: string, approval: "approve" | "decline") {
    setBusyId(id);
    await fetch(`/api/business/bookings/${id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ approval }),
    });
    setBusyId(null);
    router.refresh();
  }

  const statusLabel = (s: string) =>
    s === "PENDING_APPROVAL" ? t.request : s === "CANCELLED" ? t.cancelled : s === "NO_SHOW" ? t.noShow : s === "COMPLETED" ? t.done : null;

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold">
          <UtensilsCrossed className="h-6 w-6 text-primary-600" />
          {t.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-400">{t.intro}</p>
      </div>

      {services.some((s) => s.isTable) && (
        <section className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">{t.day}</h2>
            <div className="flex items-center gap-2">
              <button type="button" aria-label="<" onClick={() => go(shift(-1))} className="rounded-full border border-ink-100 p-2 hover:bg-mist-50">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-40 text-center text-sm font-semibold capitalize">{dayLabel}</span>
              <button type="button" aria-label=">" onClick={() => go(shift(1))} className="rounded-full border border-ink-100 p-2 hover:bg-mist-50">
                <ChevronRight className="h-4 w-4" />
              </button>
              <button type="button" onClick={() => router.push("?")} className="rounded-full border border-ink-100 px-3 py-1.5 text-xs font-semibold hover:bg-mist-50">
                {t.today}
              </button>
            </div>
          </div>
          {reservations.length === 0 ? (
            <p className="mt-4 text-sm text-ink-400">{t.none}</p>
          ) : (
            <>
              <p className="mt-2 text-sm text-ink-400">{t.total(guests)}</p>
              <ul className="mt-3 divide-y divide-ink-100">
                {reservations.map((r) => {
                  const label = statusLabel(r.status);
                  return (
                    <li key={r.id} className={`flex flex-wrap items-center gap-x-4 gap-y-2 py-3 ${r.status === "NO_SHOW" ? "opacity-50" : ""}`}>
                      <span className="w-14 font-bold">{time(r.startsAt)}</span>
                      <span className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-bold text-primary-700">{t.guests(r.partySize)}</span>
                      <span className="min-w-0 flex-1">
                        <span className="font-semibold">{r.name}</span>
                        {r.phone && <span className="text-ink-400"> · {r.phone}</span>}
                        {r.note && <span className="block text-sm text-ink-400">{r.note}</span>}
                      </span>
                      {label && <span className="rounded-full bg-[#f6efe1] px-2.5 py-1 text-xs font-semibold text-[#8a6a2c]">{label}</span>}
                      {r.status === "PENDING_APPROVAL" && canEdit && (
                        <span className="flex gap-2">
                          <button type="button" disabled={busyId === r.id} onClick={() => decide(r.id, "approve")} className="inline-flex items-center gap-1 rounded-full bg-primary-700 px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50">
                            <Check className="h-3.5 w-3.5" />
                            {t.approve}
                          </button>
                          <button type="button" disabled={busyId === r.id} onClick={() => decide(r.id, "decline")} className="inline-flex items-center gap-1 rounded-full border border-ink-100 px-3 py-1.5 text-xs font-semibold disabled:opacity-50">
                            <X className="h-3.5 w-3.5" />
                            {t.decline}
                          </button>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </section>
      )}

      <section className="space-y-4">
        {services.map((s) => (
          <ServiceCard key={s.id} service={s} t={t} canEdit={canEdit} />
        ))}
      </section>
    </div>
  );
}

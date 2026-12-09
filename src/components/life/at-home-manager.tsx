"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Home, MapPin } from "lucide-react";

type ServiceRow = { id: string; name: string; durationMin: number; atHome: boolean };
type Visit = { id: string; startsAt: string; address: string; serviceName: string; staffName: string | null; name: string; phone: string | null };

const S = {
  vi: {
    title: "Dịch vụ tại nhà",
    intro: "Bật \"Tại nhà\" cho dịch vụ mà nhân viên đến tận nhà khách (dọn nhà, làm đẹp tại nhà, sửa chữa…). Khách nhập địa chỉ khi đặt; giờ trống vẫn theo lịch của nhân viên như bình thường.",
    atHome: "Tại nhà",
    min: "phút",
    next: "Lịch đến nhà khách (14 ngày tới)",
    none: "Chưa có lịch đến nhà khách.",
    map: "Chỉ đường",
    error: "Không lưu được. Vui lòng thử lại.",
  },
  en: {
    title: "At-home services",
    intro: "Turn on \"At home\" for services your team does at the client's place (cleaning, beauty at home, repairs…). Clients enter their address when booking; free times follow your team's schedule as usual.",
    atHome: "At home",
    min: "min",
    next: "Home visits (next 14 days)",
    none: "No home visits yet.",
    map: "Directions",
    error: "Could not save. Please try again.",
  },
  fi: {
    title: "Kotikäynnit",
    intro: "Ota \"Kotona\" käyttöön palveluille, jotka tehdään asiakkaan luona (siivous, kauneus kotona, korjaukset…). Asiakas antaa osoitteensa varatessaan; vapaat ajat tulevat tiimin aikataulusta kuten ennenkin.",
    atHome: "Kotona",
    min: "min",
    next: "Kotikäynnit (seuraavat 14 päivää)",
    none: "Ei vielä kotikäyntejä.",
    map: "Reittiohjeet",
    error: "Tallennus ei onnistunut. Yritä uudelleen.",
  },
};

export function AtHomeManager({ locale, timezone, canEdit, services, visits }: { locale: string; timezone: string; canEdit: boolean; services: ServiceRow[]; visits: Visit[] }) {
  const t = locale === "vi" ? S.vi : locale === "fi" ? S.fi : S.en;
  const intl = locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB";
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState(false);
  const when = (iso: string) => new Intl.DateTimeFormat(intl, { timeZone: timezone, weekday: "short", day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date(iso));

  async function toggle(s: ServiceRow) {
    setBusy(s.id);
    setErr(false);
    const res = await fetch("/api/business/at-home", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ serviceId: s.id, atHome: !s.atHome }) });
    setBusy(null);
    if (res.ok) router.refresh();
    else setErr(true);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-extrabold">
          <Home className="h-6 w-6 text-primary-600" />
          {t.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-400">{t.intro}</p>
      </div>

      {services.some((s) => s.atHome) && (
        <section className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold">{t.next}</h2>
          {visits.length === 0 ? (
            <p className="mt-3 text-sm text-ink-400">{t.none}</p>
          ) : (
            <ul className="mt-3 divide-y divide-ink-100">
              {visits.map((v) => (
                <li key={v.id} className="flex flex-wrap items-start gap-x-4 gap-y-1 py-3">
                  <span className="w-36 shrink-0 text-sm font-bold capitalize">{when(v.startsAt)}</span>
                  <span className="min-w-0 flex-1 text-sm">
                    <span className="font-semibold">{v.name}</span>
                    {v.phone && <span className="text-ink-400"> · {v.phone}</span>}
                    <span className="block text-ink-500">
                      {v.serviceName}
                      {v.staffName && ` · ${v.staffName}`}
                    </span>
                    <span className="mt-0.5 flex items-start gap-1 text-ink-700">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-600" />
                      {v.address}
                    </span>
                  </span>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.address)}`}
                    target="_blank"
                    rel="noopener"
                    className="rounded-full border border-ink-100 px-3 py-1.5 text-xs font-semibold hover:bg-mist-50"
                  >
                    {t.map}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="space-y-3">
        {err && <p className="text-sm text-coral-600">{t.error}</p>}
        {services.map((s) => (
          <div key={s.id} className={`flex flex-wrap items-center justify-between gap-3 rounded-3xl border bg-white p-5 shadow-sm ${s.atHome ? "border-primary-200" : "border-ink-100"}`}>
            <div>
              <p className="font-bold">{s.name}</p>
              <p className="text-xs text-ink-400">
                {s.durationMin} {t.min}
              </p>
            </div>
            <label className="flex cursor-pointer items-center gap-2 text-sm font-semibold">
              <input type="checkbox" className="h-5 w-5 accent-primary-700" checked={s.atHome} disabled={!canEdit || busy === s.id} onChange={() => toggle(s)} />
              {t.atHome}
            </label>
          </div>
        ))}
      </section>
    </div>
  );
}

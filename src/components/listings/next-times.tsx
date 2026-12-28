"use client";

// The salon's next free times on the directory pages; a tap opens the booking
// page with the service, day and time already chosen. Loaded in the browser
// because the page itself is cached and its times would be old.
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/listings";
import { TrackLink } from "./track-link";

const T = {
  fi: { today: "Vapaat ajat tänään", tomorrow: "Vapaat ajat huomenna", on: (d: string) => `Seuraavat vapaat ajat: ${d}`, loading: "Haetaan vapaita aikoja…" },
  en: { today: "Free times today", tomorrow: "Free times tomorrow", on: (d: string) => `Next free times: ${d}`, loading: "Finding free times…" },
  vi: { today: "Giờ trống hôm nay", tomorrow: "Giờ trống ngày mai", on: (d: string) => `Giờ trống gần nhất: ${d}`, loading: "Đang tìm giờ trống…" },
  de: { today: "Freie Termine heute", tomorrow: "Freie Termine morgen", on: (d: string) => `Nächste freie Termine: ${d}`, loading: "Freie Termine werden gesucht…" },
  pl: { today: "Wolne terminy dzisiaj", tomorrow: "Wolne terminy jutro", on: (d: string) => `Najbliższe wolne terminy: ${d}`, loading: "Szukamy wolnych terminów…" }, cs: { today: "Volné termíny dnes", tomorrow: "Volné termíny zítra", on: (d: string) => `Nejbližší volné termíny: ${d}`, loading: "Hledáme volné termíny…" }, th: { today: "คิวว่างวันนี้", tomorrow: "คิวว่างพรุ่งนี้", on: (d: string) => `คิวว่างถัดไป: ${d}`, loading: "กำลังหาคิวว่าง…" }, ja: { today: "本日の空き時間", tomorrow: "明日の空き時間", on: (d: string) => `次の空き時間:${d}`, loading: "空き時間を確認しています…" },
} as const;
const INTL = { fi: "fi-FI", en: "en-GB", vi: "vi-VN", de: "de-DE", pl: "pl-PL", cs: "cs-CZ", th: "th-TH" , ja: "ja-JP"} as const;

interface Next {
  date: string | null;
  dayOffset: number | null;
  times: string[];
}

export function NextTimes({ slug, service, lang, prefix }: { slug: string; service: { id: string; name: string }; lang: Lang; prefix: string }) {
  const [next, setNext] = useState<Next | null>(null);
  const [failed, setFailed] = useState(false);
  const t = T[lang];

  useEffect(() => {
    const stop = new AbortController();
    fetch(`/api/businesses/${slug}/next-times?serviceId=${service.id}`, { signal: stop.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: Next) => setNext(d))
      .catch(() => {
        if (!stop.signal.aborted) setFailed(true);
      });
    return () => stop.abort();
  }, [slug, service.id]);

  // Without times the "Book" button below still does the job.
  if (failed || (next && !next.date)) return null;

  const label = !next?.date
    ? t.loading
    : next.dayOffset === 0
      ? t.today
      : next.dayOffset === 1
        ? t.tomorrow
        : t.on(new Intl.DateTimeFormat(INTL[lang], { weekday: "long", day: "numeric", month: "numeric", timeZone: "UTC" }).format(new Date(`${next.date}T12:00:00Z`)));

  return (
    <div className="mt-4 rounded-2xl bg-[#fbf5e8] p-4" aria-live="polite">
      <p className="flex items-center gap-2 text-sm font-bold text-ink-900">
        <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" aria-hidden />
        {label}
      </p>
      <p className="mt-0.5 text-xs text-ink-500">{service.name}</p>
      <div className="mt-3 flex min-h-[44px] flex-wrap gap-2">
        {next?.times.map((time) => (
          <TrackLink
            key={time}
            href={`${prefix}/b/${slug}/book/${service.id}?date=${next.date}&time=${time}`}
            event={`book:${slug}`}
            className="inline-flex min-h-[44px] items-center rounded-full border border-[#e8d3a6] bg-white px-4 text-[15px] font-bold text-primary-800 transition-colors hover:border-primary-600 hover:bg-primary-600 hover:text-white"
          >
            {time}
          </TrackLink>
        ))}
      </div>
    </div>
  );
}

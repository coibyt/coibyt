"use client";

import { useEffect, useState } from "react";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

/** Days / hours / minutes / seconds until the offer ends. Renders nothing
 * until mounted so the server and browser clocks never disagree in the HTML. */
export function OfferCountdown({
  endsAt,
  labels,
  size = "lg",
}: {
  endsAt: string;
  labels: { days: string; hours: string; minutes: string; seconds: string };
  size?: "lg" | "sm";
}) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const end = new Date(endsAt).getTime();
  const p = parts(now === null ? 0 : end - now);
  const cells: [number, string][] = [
    [p.d, labels.days],
    [p.h, labels.hours],
    [p.m, labels.minutes],
    [p.s, labels.seconds],
  ];

  if (size === "sm") {
    return (
      <span className="font-mono text-xs font-semibold tabular-nums" suppressHydrationWarning>
        {now === null ? "--:--:--" : `${p.d > 0 ? `${p.d}d ` : ""}${String(p.h).padStart(2, "0")}:${String(p.m).padStart(2, "0")}:${String(p.s).padStart(2, "0")}`}
      </span>
    );
  }
  return (
    <div className="flex gap-2 sm:gap-3" suppressHydrationWarning>
      {cells.map(([v, l], i) => (
        <div
          key={i}
          className="flex w-[4.25rem] flex-col items-center rounded-2xl border border-lp-line bg-lp-card/90 py-2.5 shadow-sm backdrop-blur sm:w-20 sm:py-3"
        >
          <span className="font-serif text-2xl font-semibold tabular-nums text-lp-ink sm:text-3xl">
            {now === null ? "--" : String(v).padStart(2, "0")}
          </span>
          <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-lp-muted">{l}</span>
        </div>
      ))}
    </div>
  );
}

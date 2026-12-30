"use client";

import { useState } from "react";
import { BellRing } from "lucide-react";
import { trackListing } from "@/components/listings/track-link";
import { reminderGoogleUrl, reminderIcs } from "@/lib/calendar-reminder";
import type { Lang } from "@/lib/listings";
import { VISIT } from "@/lib/listings/visit-strings";

const WEEKS = [2, 3, 4, 5, 6, 8];

/** "Remind me in 3 weeks": goes into the visitor's own calendar, no account or e-mail needed. */
export function BookAgainReminder({ id, name, address, url, lang, weeks }: { id: string; name: string; address: string; url: string; lang: Lang; weeks: number }) {
  const t = VISIT[lang];
  const [n, setN] = useState(weeks);
  const reminder = () => {
    const d = new Date();
    d.setDate(d.getDate() + n * 7);
    const date = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    return { title: t.remindEvent(name), date, location: address, url };
  };
  function download() {
    trackListing(`remind:${id}`);
    const href = URL.createObjectURL(new Blob([reminderIcs(reminder())], { type: "text/calendar;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = href;
    a.download = "varaaai.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 10_000);
  }
  function google() {
    trackListing(`remind:${id}`);
    window.open(reminderGoogleUrl(reminder()), "_blank", "noopener");
  }
  return (
    <section className="rounded-3xl border border-ink-100 bg-white p-5 shadow-sm sm:p-6">
      <h2 className="flex items-center gap-2.5 text-xl font-extrabold tracking-tight text-ink-900">
        <BellRing className="h-5 w-5 shrink-0 text-[#b08a3e]" aria-hidden /> {t.remindTitle}
      </h2>
      <p className="mt-1 text-sm leading-relaxed text-ink-500">{t.remindHint}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {WEEKS.map((w) => (
          <button key={w} type="button" aria-pressed={w === n} onClick={() => setN(w)} className={`min-h-[44px] rounded-full border px-4 text-sm font-semibold ${w === n ? "border-primary-800 bg-primary-800 text-white" : "border-ink-200 bg-white text-ink-700 hover:bg-mist-50"}`}>
            {t.weeks(w)}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button type="button" onClick={download} className="min-h-[44px] rounded-full bg-primary-600 px-5 text-sm font-bold text-white hover:bg-primary-700">{t.addCalendar}</button>
        <button type="button" onClick={google} className="min-h-[44px] rounded-full px-4 text-sm font-semibold text-primary-700 hover:underline">{t.google}</button>
      </div>
    </section>
  );
}

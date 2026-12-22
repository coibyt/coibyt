import { shareStrings } from "@/lib/share/strings";

/** Three short steps and a half-minute film (vertical, with sound and captions) for clients. */
export function ShareGuide({ locale }: { locale: string }) {
  const s = shareStrings(locale);
  const lang = locale === "vi" || locale === "fi" ? locale : "en";
  return (
    <section className="rounded-3xl bg-white p-5 shadow-card ring-1 ring-ink-100 sm:p-6">
      <h2 className="text-lg font-extrabold text-ink-900">{s.guideTitle}</h2>
      <div className="mt-4 grid items-center gap-5 sm:grid-cols-[1fr_220px]">
        <ol className="space-y-3">
          {s.guideSteps.map((text, i) => (
            <li key={i} className="flex items-start gap-3 text-[16px] leading-snug text-ink-800">
              <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-700 text-sm font-bold text-white">{i + 1}</span>
              <span className="pt-1">{text}</span>
            </li>
          ))}
        </ol>
        <video
          controls
          playsInline
          preload="none"
          poster={`/share/invite-guide-${lang}.jpg`}
          src={`/share/invite-guide-${lang}.mp4`}
          aria-label={s.guideVideo}
          className="mx-auto aspect-[9/16] w-full max-w-[280px] rounded-3xl bg-primary-900 object-cover shadow-card"
        />
      </div>
    </section>
  );
}

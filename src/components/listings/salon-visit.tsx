import { Banknote, Bus, Car, Check, CreditCard, Footprints, Gift, Languages, TrainFront, TramFront } from "lucide-react";
import { OpenBadge } from "@/components/listings/open-badge";
import { countryOf, fmtDate, type Lang, type Listing, type Market } from "@/lib/listings";
import { languageName } from "@/lib/listings/language-name";
import { TIME_ZONE } from "@/lib/listings/open-now";
import { nearbyPlaces, walkMinutes, type SalonFacts } from "@/lib/listings/visit";
import { VISIT } from "@/lib/listings/visit-strings";

const ICON = { metro: TrainFront, train: TrainFront, tram: TramFront, bus: Bus, park: Car };

/** Opening hours, parking, payment and languages from the salon's website, and the nearest stops from OpenStreetMap. */
export function SalonVisit({ m, l, lang, facts }: { m: Market; l: Listing; lang: Lang; facts: SalonFacts | null }) {
  const t = VISIT[lang];
  const stops = nearbyPlaces(l.id);
  const chips = facts
    ? [
        facts.parking && { icon: Car, text: facts.parking === "free" ? t.parkingFree : t.parkingNear },
        facts.pay?.length && { icon: CreditCard, text: t.pay(facts.pay.join(", ")) },
        facts.noCash && { icon: Banknote, text: t.noCash },
        facts.walkIn && { icon: Check, text: t.walkIn },
        facts.stepFree && { icon: Footprints, text: t.stepFree },
        facts.langs?.length && { icon: Languages, text: t.langs(facts.langs.map((x) => languageName(x, lang)).join(", ")) },
        facts.gift && { icon: Gift, text: t.gift },
      ].filter((x): x is { icon: typeof Car; text: string } => !!x)
    : [];
  const hours = facts?.hours;
  if (!stops.length && !chips.length && !hours) return null;
  // 4 January 2027 is a Monday.
  const weekday = (i: number) => new Intl.DateTimeFormat(lang, { weekday: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2027, 0, 4 + i)));
  return (
    <section>
      <h2 className="text-2xl font-extrabold tracking-tight text-ink-900">{facts ? t.title : t.way}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {hours && (
          <div className="rounded-3xl border border-ink-100 bg-white p-5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-bold text-ink-900">{t.hours}</h3>
              <OpenBadge hours={hours} timeZone={TIME_ZONE[countryOf(m)]} open={t.open} shut={t.shut} />
            </div>
            <dl className="mt-2 divide-y divide-ink-50 text-sm">
              {hours.map((h, i) =>
                h ? (
                  <div key={i} className="flex justify-between gap-3 py-1.5">
                    <dt className="text-ink-700 first-letter:uppercase">{weekday(i)}</dt>
                    <dd className={h === "x" ? "text-ink-400" : "font-semibold tabular-nums text-ink-900"}>{h === "x" ? t.closed : h.replace("-", "–")}</dd>
                  </div>
                ) : null,
              )}
            </dl>
          </div>
        )}
        {chips.length > 0 && (
          <ul className="space-y-3 rounded-3xl border border-ink-100 bg-white p-5 text-sm text-ink-800">
            {chips.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3">
                <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#b08a3e]" aria-hidden /> <span>{text}</span>
              </li>
            ))}
          </ul>
        )}
        {stops.length > 0 && (
          <div className="rounded-3xl border border-ink-100 bg-white p-5">
            {facts && <h3 className="font-bold text-ink-900">{t.way}</h3>}
            <ul className={`space-y-3 text-sm ${facts ? "mt-3" : ""}`}>
              {stops.map(([kind, name, metres, en]) => {
                const Icon = ICON[kind];
                const shown = en && lang !== "th" && lang !== "ja" ? en : name;
                return (
                  <li key={kind} className="flex items-start gap-3">
                    <Icon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#b08a3e]" aria-hidden />
                    <span className="min-w-0">
                      <span className="block break-words font-semibold text-ink-900">{shown ? `${t.stop[kind]}: ${shown}` : t.stop[kind]}</span>
                      <span className="text-ink-500">{t.walk(walkMinutes(metres))}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
            <p className="mt-4 text-[11px] leading-snug text-ink-400">
              {t.wayNote}{" "}
              <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer nofollow" className="underline">
                © OpenStreetMap
              </a>
            </p>
          </div>
        )}
      </div>
      {facts && <p className="mt-3 text-[11px] leading-snug text-ink-400">{t.source(fmtDate(facts.on, lang))}</p>}
    </section>
  );
}

"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { WhatsAppIcon } from "@/components/owner-contact";
import { useHydrated } from "@/components/academy/use-progress";
import type { PublicWheel } from "@/lib/wheel/config";
import type { PlayerState } from "@/lib/wheel/server";
import { cardName, placeName, wheelStrings, wheelTexts } from "@/lib/wheel/strings";

const H2 = "text-xl font-extrabold text-ink-900 sm:text-2xl";
const PILL = "inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full px-5 text-sm font-bold transition hover:brightness-105";

/** The person's own link, the friends it has brought, the study cards and the TOP 10. */
export function WheelInvite({ wheel, locale, state, token, onState }: { wheel: PublicWheel; locale: string; state: PlayerState; token: string; onState: (s: PlayerState) => void }) {
  const s = wheelTexts(locale, wheel);
  const hydrated = useHydrated();
  const canShare = hydrated && typeof navigator.share === "function";
  const [open, setOpen] = useState(state.friends > 0);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState(state.displayName ?? "");
  const [saved, setSaved] = useState(false);

  const url = state.inviteUrl;
  const message = `${s.shareText} ${url}`;
  const done = state.friends % wheel.friendsPerCard;
  const left = wheel.friendsPerCard - done;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked: the link can be selected by hand.
    }
  };
  const saveName = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/wheel/me", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token, name }) }).catch(() => null);
    if (!res?.ok) return;
    const data = (await res.json()) as { state: PlayerState };
    onState(data.state);
    setName(data.state.displayName ?? "");
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div id="moi-ban" className="mx-auto mt-10 max-w-3xl scroll-mt-24 space-y-10">
      <section>
        <h2 className={H2}>{s.myTitle}</h2>
        <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-ink-700">{s.myBody}</p>
        {!open ? (
          <button type="button" onClick={() => setOpen(true)} className={`${PILL} mt-4 bg-primary-500 !px-7 !text-base text-white`}>
            {s.getLink}
          </button>
        ) : (
          <>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input readOnly value={url} aria-label={s.myTitle} onFocus={(e) => e.currentTarget.select()} className="min-h-[46px] min-w-0 flex-1 rounded-2xl border border-primary-200 bg-primary-50 px-4 text-base font-semibold text-primary-700" />
              <button type="button" onClick={() => void copy()} className={`${PILL} bg-primary-500 text-white`}>
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                {copied ? s.copied : s.copy}
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer" className={`${PILL} bg-[#1b8a48] text-white`}>
                <WhatsAppIcon />
                WhatsApp
              </a>
              <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className={`${PILL} bg-[#1468d8] text-white`}>
                Facebook
              </a>
              {canShare && (
                <button type="button" onClick={() => void navigator.share({ text: s.shareText, url }).catch(() => {})} className={`${PILL} bg-white text-primary-700 ring-1 ring-primary-200`}>
                  <Share2 className="h-4 w-4" />
                  {locale === "vi" ? "Zalo, Messenger..." : s.shareMore}
                </button>
              )}
            </div>
          </>
        )}
      </section>

      <section className="rounded-3xl bg-primary-50 p-5 sm:p-7">
        <p className="text-lg font-extrabold text-ink-900">{state.friends ? s.friends(state.friends) : s.noRank}</p>
        {state.rank !== null && <p className="text-[15px] text-ink-700">{s.rank(state.rank)}</p>}
        <div className="mt-4 flex gap-2" aria-hidden>
          {Array.from({ length: wheel.friendsPerCard }, (_, i) => (
            <span key={i} className={`h-3 flex-1 rounded-full ${i < done ? "bg-[#b08a3e]" : "bg-primary-200"}`} />
          ))}
        </div>
        <p className="mt-3 text-[15px] font-semibold text-ink-900">{s.toCard(left)}</p>
        <p className="text-sm text-ink-700">{s.cardHow(wheel.friendsPerCard)}</p>
        {state.cards.length > 0 && (
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {state.cards.map((c) => (
              <li key={c.code} className={`flex min-h-[170px] flex-col justify-between rounded-[20px] p-5 text-[#2f2544] ${c.all ? "bg-gradient-to-br from-[#f3e3bd] to-[#d9b977]" : "bg-gradient-to-br from-white to-[#e6dff3] ring-1 ring-primary-200"} ${c.used ? "opacity-60" : ""}`}>
                <span>
                  <b className="block text-lg leading-tight">{c.all ? s.cardAll : s.cardOne}</b>
                  <span className="text-sm">{c.all ? s.cardAllBody : s.cardOneBody}</span>
                </span>
                <span className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="break-all text-base font-extrabold tracking-wide">{c.code}</span>
                  {c.used ? (
                    <span className="text-sm font-bold">{s.cardUsed}</span>
                  ) : (
                    <a href={c.url} className="inline-flex min-h-[44px] items-center rounded-full bg-[#2f2544] px-4 text-sm font-bold text-white">
                      {s.useCode}
                    </a>
                  )}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="grid gap-10 md:grid-cols-2">
        <section>
          <h2 className={H2}>{s.boardTitle}</h2>
          <p className="mt-1 text-sm text-ink-400">{s.boardEnd(wheel.to)}</p>
          {state.board.length ? (
            <table className="mt-3 w-full text-left text-[15px] tabular-nums">
              <thead className="text-sm text-ink-400">
                <tr>
                  <th className="py-2 pl-2 pr-2 font-semibold">{s.place}</th>
                  <th className="py-2 font-semibold">{s.person}</th>
                  <th className="py-2 pr-2 text-right font-semibold">{s.count}</th>
                </tr>
              </thead>
              <tbody>
                {state.board.map((r, i) => (
                  <tr key={i} className={`border-t border-ink-100 ${r.me ? "bg-[#fbf4e2] font-bold" : ""}`}>
                    <td className="py-2.5 pl-2 pr-2">{i + 1}</td>
                    <td className="break-words py-2.5">{r.me ? `${r.name} (${s.you})` : r.name}</td>
                    <td className="py-2.5 pr-2 text-right">{r.count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="mt-3 text-[15px] text-ink-700">{s.boardEmpty}</p>
          )}
          <form onSubmit={saveName} className="mt-5">
            <label className="block text-sm font-bold text-ink-900" htmlFor="wheel-name">
              {s.name}
            </label>
            <span className="mt-1.5 flex gap-2">
              <input id="wheel-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={24} className="min-h-[46px] min-w-0 flex-1 rounded-2xl border border-ink-200 px-4 text-base font-medium" />
              <button type="submit" className={`${PILL} shrink-0 bg-white text-primary-700 ring-1 ring-primary-200`}>
                {saved ? s.saved : s.saveName}
              </button>
            </span>
          </form>
        </section>
        <section>
          <h2 className={H2}>{s.topTitle}</h2>
          <TopTable wheel={wheel} locale={locale} />
        </section>
      </div>
    </div>
  );
}

export function TopTable({ wheel, locale }: { wheel: PublicWheel; locale: string }) {
  const s = wheelStrings(locale);
  return (
    <table className="mt-3 w-full text-left text-[15px] tabular-nums">
      <thead className="text-sm text-ink-400">
        <tr>
          <th className="py-2 pr-3 font-semibold">{s.place}</th>
          <th className="py-2 pr-3 font-semibold">{s.cash}</th>
          <th className="py-2 font-semibold">{s.card}</th>
        </tr>
      </thead>
      <tbody>
        {wheel.top.map((t) => (
          <tr key={t.from} className="border-t border-ink-100">
            <td className="whitespace-nowrap py-2.5 pr-3 font-bold">{placeName(t)}</td>
            <td className="whitespace-nowrap py-2.5 pr-3">{t.euros ? `${t.euros} €` : "–"}</td>
            <td className="py-2.5">{cardName(s, t.card)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

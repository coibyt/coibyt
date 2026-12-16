"use client";

import { useEffect, useRef, useState } from "react";
import { visitorId } from "@/components/listings/track-link";
import { spinTo } from "@/components/wheel/spin";
import { WheelDisc } from "@/components/wheel/wheel-disc";
import { WheelInvite } from "@/components/wheel/wheel-invite";
import { inFinland, readWheel, timeZone, writeWheel } from "@/components/wheel/store";
import { pick } from "@/lib/academy/types";
import type { PublicWheel } from "@/lib/wheel/config";
import type { PlayerState } from "@/lib/wheel/server";
import { pct, wheelStrings, wheelTexts } from "@/lib/wheel/strings";

type Step = "loading" | "form" | "sent" | "ready" | "done";
const BIG =
  "flex min-h-[50px] w-full items-center justify-center rounded-full bg-gradient-to-b from-[#f3e3bd] to-[#d9b977] px-6 py-3 text-base font-extrabold text-[#2f2544] transition hover:brightness-105 disabled:opacity-60";
const SECOND = "mt-3 flex min-h-[48px] w-full items-center justify-center rounded-full px-6 text-base font-bold text-white ring-1 ring-white/40 hover:bg-white/10";

const post = (path: string, body: unknown) => fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).catch(() => null);

/** The lucky wheel: email, spin at once, prize code on the screen (and by email) and invite link. Used in the pop-up and on /vong-quay and /qua/<code>. */
export function WheelPlay({
  wheel,
  locale,
  refCode = null,
  friendName = null,
  inPopup = false,
}: {
  wheel: PublicWheel;
  locale: string;
  refCode?: string | null;
  friendName?: string | null;
  inPopup?: boolean;
}) {
  const s = wheelTexts(locale, wheel.texts);
  const [step, setStep] = useState<Step>(inPopup ? "form" : "loading");
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [trap, setTrap] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [played, setPlayed] = useState(false);
  const [again, setAgain] = useState(false);
  const [state, setState] = useState<PlayerState | null>(null);
  const token = useRef<string | null>(null);
  const turn = useRef<SVGGElement>(null);
  const angle = useRef(0);
  const names = wheel.prizes.map((p) => pick(p.name, locale));

  // The person's private key comes after the # of the link in their email; it is taken out of the address at once.
  useEffect(() => {
    if (inPopup) return;
    const load = async () => {
      const link = new URLSearchParams(window.location.hash.slice(1));
      const fromLink = link.get("k");
      if (fromLink) {
        // Remembered before anything else, so a reload while the page is loading doesn't lose it.
        writeWheel({ token: fromLink });
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
      }
      const key = fromLink ?? readWheel().token;
      if (!key) return setStep("form");
      const res = await post("/api/wheel/me", { token: key, proof: link.get("m") });
      if (!res?.ok) {
        if (fromLink) setError(s.badKey);
        if (res?.status === 404) writeWheel({ token: undefined });
        return setStep("form");
      }
      const data = (await res.json()) as { state: PlayerState };
      token.current = key;
      writeWheel({ token: key, joined: true });
      setError(null);
      setState(data.state);
      setStep(data.state.spinsLeft > 0 ? "ready" : "done");
    };
    void load();
    const changed = () => {
      if (window.location.hash.startsWith("#k=")) void load();
    };
    window.addEventListener("hashchange", changed);
    return () => window.removeEventListener("hashchange", changed);
  }, [inPopup, s.badKey]);

  const join = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError(null);
    if (!/^\S+@\S+\.\S{2,}$/.test(email.trim())) return setError(s.errEmail);
    if (wheel.finlandOnly && !wheel.preview && !inFinland()) return setError(s.errRegion);
    setBusy(true);
    const res = await post("/api/wheel/join", { email, marketing: ok, website: trap, locale, ref: refCode, deviceId: visitorId(), tz: timeZone(), page: window.location.pathname });
    const data = (await res?.json().catch(() => null)) as { token?: string; state?: PlayerState; played?: boolean; error?: string } | null;
    setBusy(false);
    if (res?.ok && data?.token && data.state) {
      writeWheel({ token: data.token, joined: true });
      token.current = data.token;
      setState(data.state);
      setStep("ready");
      return spin();
    }
    if (res?.ok) {
      writeWheel({ joined: true });
      setPlayed(!!data?.played);
      return setStep("sent");
    }
    const code = data?.error;
    setError(code === "EMAIL" ? s.errEmail : code === "LIMIT" ? s.errLimit : code === "REGION" ? s.errRegion : code === "CLOSED" ? s.errClosed : s.errAny);
  };

  const spin = async () => {
    const g = turn.current;
    if (!token.current || !g) return;
    setBusy(true);
    setError(null);
    g.ownerSVGElement?.scrollIntoView({ behavior: "smooth", block: "center" });
    const res = await post("/api/wheel/spin", { token: token.current });
    const data = (await res?.json().catch(() => null)) as { prizeId?: string; again?: boolean; state?: PlayerState; error?: string } | null;
    if (!res?.ok || !data?.state) {
      if (data?.error === "NO_SPINS") return window.location.reload();
      setBusy(false);
      return setError(data?.error === "CLOSED" ? s.errClosed : s.errAny);
    }
    const after = data.state;
    const show = () => {
      setBusy(false);
      setState(after);
      if (data.again) setAgain(true);
      else setStep("done");
    };
    // The server has drawn the prize; the wheel now turns until the pointer is on it.
    const at = Math.max(0, wheel.prizes.findIndex((p) => p.id === data.prizeId));
    angle.current = spinTo(g, angle.current, wheel.prizes.length, at, show);
  };

  const Title = inPopup ? "h2" : "h1";
  const heading =
    step === "sent"
      ? played
        ? s.playedTitle
        : s.sentTitle
      : step === "ready"
        ? again
          ? s.againTitle
          : s.ready
        : step === "done"
          ? state?.prize
            ? s.won(state.prize.name)
            : s.myTitle
          : friendName
            ? s.friendTitle(friendName)
            : s.title;
  const body = step === "sent" ? (played ? s.playedBody : s.sentBody)(email.trim()) : step === "ready" ? (again ? s.againBody : null) : step === "done" ? null : s.intro;

  return (
    <div>
      <div className={inPopup ? "px-5 pb-6 pt-7 text-center text-white" : "mx-auto max-w-lg rounded-[28px] bg-[#2f2544] px-5 pb-7 pt-8 text-center text-white shadow-[0_40px_80px_-30px_rgba(31,24,45,0.85)] ring-1 ring-[#e8d3a6]/30 sm:px-8"}>
        {wheel.preview && <p className={`${inPopup ? "mt-9" : ""} mb-4 rounded-2xl bg-[#e8d3a6] px-4 py-2 text-sm font-semibold text-[#2f2544]`}>{s.preview}</p>}
        <Title id={inPopup ? "wheel-title" : undefined} className={`${inPopup ? "px-9" : ""} text-balance text-2xl font-extrabold leading-tight sm:text-3xl`}>
          {heading}
        </Title>
        {body && <p className="mt-2 break-words text-[15px] leading-relaxed text-[#d9cdee]">{body}</p>}

        {step !== "done" && step !== "sent" && (
          <div className="mt-5">
            <WheelDisc ref={turn} names={names} label={s.wheelLabel} />
          </div>
        )}

        {step === "form" &&
          (wheel.running ? (
            <form onSubmit={join} noValidate className="mt-5 text-left">
              <label className="block text-sm font-bold">
                {s.email}
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={s.emailHint}
                  aria-invalid={!!error}
                  className="mt-1.5 block w-full rounded-2xl border-0 bg-white px-4 py-3 text-base font-medium text-ink-900 outline-none placeholder:text-ink-400 focus:ring-4 focus:ring-[#e8d3a6]"
                />
              </label>
              <span className="sr-only" aria-hidden>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
              </span>
              <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#d9cdee]">
                <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#b08a3e]" />
                {s.consent}
              </label>
              <button type="submit" disabled={busy} className={`${BIG} mt-5`}>
                {busy ? s.sending : s.send}
              </button>
              {wheel.finlandOnly && <p className="mt-3 text-center text-[13px] leading-relaxed text-[#d9cdee]">{s.who}</p>}
            </form>
          ) : (
            <p className="mt-5 rounded-2xl bg-white/10 px-4 py-3 text-[15px]">{s.errClosed}</p>
          ))}

        {step === "sent" && (
          <button type="button" onClick={() => setStep("form")} className="mt-5 min-h-[44px] rounded-full px-5 text-sm font-bold text-[#e8d3a6] underline underline-offset-4">
            {s.otherEmail}
          </button>
        )}

        {step === "ready" && state && (
          <>
            <button type="button" onClick={() => void spin()} disabled={busy} className={`${BIG} mt-4`}>
              {busy ? s.spinning : s.spin}
            </button>
          </>
        )}

        {step === "done" && state?.prize && <PrizeBox state={state} locale={locale} inPopup={inPopup} />}

        <p role="alert" className="text-sm font-semibold text-[#ffc9d4] [&:not(:empty)]:mt-4">
          {error}
        </p>

        {step !== "sent" && step !== "loading" && <Rules wheel={wheel} locale={locale} />}
      </div>

      {step === "done" && state && !inPopup && <WheelInvite wheel={wheel} locale={locale} state={state} token={token.current ?? ""} onState={setState} />}
    </div>
  );
}

function PrizeBox({ state, locale, inPopup }: { state: PlayerState; locale: string; inPopup: boolean }) {
  const s = wheelStrings(locale);
  const prize = state.prize!;
  const [copied, setCopied] = useState(false);
  const text = prize.kind === "pro" && prize.coursesUrl ? s.prizeBody.proYear : s.prizeBody[prize.kind as keyof typeof s.prizeBody];
  // The pop-up has no invite part; the person's own page does.
  const toInvite = () => (inPopup ? window.location.assign(`${locale === "vi" ? "" : `/${locale}`}/vong-quay`) : document.getElementById("moi-ban")?.scrollIntoView({ behavior: "smooth", block: "start" }));
  return (
    <>
      <p className="mt-3 text-[15px] leading-relaxed text-[#d9cdee]">{text}</p>
      {prize.rewardCode && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[#e8d3a6]/60 px-4 py-3 text-left">
          <span className="min-w-0 break-all text-xl font-extrabold tracking-wide text-[#e8d3a6]">{prize.rewardCode}</span>
          <button
            type="button"
            onClick={() =>
              void navigator.clipboard?.writeText(prize.rewardCode!).then(
                () => setCopied(true),
                () => {}
              )
            }
            className="min-h-[44px] shrink-0 rounded-full bg-white/10 px-4 text-sm font-bold hover:bg-white/20"
          >
            {copied ? s.copied : s.copy}
          </button>
        </div>
      )}
      <p className="mt-3 text-sm leading-relaxed text-[#d9cdee]">{state.confirmForFriend ? s.mailedFriend : s.mailed}</p>
      {prize.rewardUrl && (
        <a href={prize.rewardUrl} className={`${BIG} mt-5`}>
          {s.useCode}
        </a>
      )}
      {prize.coursesUrl && (
        <a href={prize.coursesUrl} className={SECOND}>
          {s.openCourses}
        </a>
      )}
      <button type="button" onClick={toInvite} className={prize.rewardUrl ? SECOND : `${BIG} mt-5`}>
        {s.getLink}
      </button>
    </>
  );
}

function Rules({ wheel, locale }: { wheel: PublicWheel; locale: string }) {
  const s = wheelTexts(locale, wheel.texts);
  const total = wheel.prizes.reduce((n, p) => n + p.odds, 0) || 1;
  return (
    <details className="mt-4 text-left text-sm leading-relaxed text-[#d9cdee]">
      <summary className="flex min-h-[44px] cursor-pointer items-center justify-center underline underline-offset-4">{s.rulesTitle}</summary>
      <ul className="mt-1 list-disc space-y-1 pl-5">
        {wheel.prizes.map((p) => (
          <li key={p.id}>{s.odds(pick(p.name, locale), pct((p.odds / total) * 100, locale), p.stock)}</li>
        ))}
      </ul>
      <ul className="mt-4 list-disc space-y-1.5 pl-5">
        {[...s.rules(wheel.from, wheel.to, wheel.friendsPerCard), ...s.moreRules].map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </details>
  );
}

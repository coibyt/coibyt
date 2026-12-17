"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { visitorId } from "@/components/listings/track-link";
import { playAgain, playLost, playSpin, playTick, playWin, setMuted, stopSound, unlock } from "@/components/wheel/sound";
import { lessMotion, spinTo } from "@/components/wheel/spin";
import { WheelDisc } from "@/components/wheel/wheel-disc";
import { Confetti, PrizeScene, WheelCorners } from "@/components/wheel/wheel-art";
import { WheelReveal } from "@/components/wheel/wheel-reveal";
import { WheelInvite } from "@/components/wheel/wheel-invite";
import { inFinland, readWheel, timeZone, writeWheel } from "@/components/wheel/store";
import { pick } from "@/lib/academy/types";
import { CRAWL, pickPrize, type PublicWheel } from "@/lib/wheel/config";
import type { PlayerPrize, PlayerState } from "@/lib/wheel/server";
import { cardVars, panelVars, wheelStyle } from "@/lib/wheel/styles";
import { pct, wheelStrings, wheelTexts } from "@/lib/wheel/strings";

/** "open": the wheel has stopped on a prize and the egg or box is being opened. */
type Step = "loading" | "form" | "sent" | "ready" | "open" | "done";
const BIG = "flex min-h-[52px] w-full flex-col items-center justify-center rounded-full bg-[image:var(--w-btn)] px-6 py-2.5 text-lg font-extrabold leading-tight text-[color:var(--w-btn-ink)] shadow-[0_12px_24px_-12px_rgba(0,0,0,0.6)] transition hover:brightness-105 disabled:opacity-60";
const SECOND = "mt-3 flex min-h-[48px] w-full items-center justify-center rounded-full px-6 text-base font-bold text-[color:var(--w-ink)] ring-1 ring-[color:var(--w-soft)] hover:bg-black/5";
const SOFT = "text-[color:var(--w-soft)]";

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
  const s = wheelTexts(locale, wheel);
  const look = wheelStyle(wheel.style);
  const [step, setStep] = useState<Step>(inPopup ? "form" : "loading");
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [trap, setTrap] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [played, setPlayed] = useState(false);
  const [again, setAgain] = useState(false);
  const [lost, setLost] = useState(false);
  const [quiet, setQuiet] = useState(false);
  const [opened, setOpened] = useState(false);
  const alive = useRef(true);
  /** The wheel has just stopped on a prize: time for the paper shower. */
  const [fresh, setFresh] = useState(false);
  const [state, setState] = useState<PlayerState | null>(null);
  const token = useRef<string | null>(null);
  const turn = useRef<SVGGElement>(null);
  const angle = useRef(0);
  const panel = useRef<HTMLDivElement>(null);
  /** An admin's try-out, unless they came by the link of a real entry. */
  const trial = wheel.preview && !token.current;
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
      // An admin trying it out always starts from the beginning, whatever they have played before.
      const key = fromLink ?? (wheel.preview ? undefined : readWheel().token);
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
  }, [inPopup, s.badKey, wheel.preview]);

  useEffect(() => {
    alive.current = true;
    const off = !!readWheel().muted;
    setQuiet(off);
    setMuted(off);
    const hide = () => document.hidden && stopSound();
    document.addEventListener("visibilitychange", hide);
    return () => {
      alive.current = false;
      document.removeEventListener("visibilitychange", hide);
      stopSound();
    };
  }, []);
  const mute = () => {
    setQuiet(!quiet);
    setMuted(!quiet);
    writeWheel({ muted: !quiet });
  };
  /** Phones allow sound only from inside a tap, so this comes first in every handler that starts a turn. */
  const wake = () => {
    if (wheel.sound) unlock();
  };

  const join = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    wake();
    setError(null);
    if (wheel.preview) {
      setState(trialState(locale, wheel.spins));
      setStep("ready");
      return void trialSpin(trialState(locale, wheel.spins), false);
    }
    if (!/^\S+@\S+\.\S{2,}$/.test(email.trim())) return setError(s.errEmail);
    if (wheel.finlandOnly && !inFinland()) return setError(s.errRegion);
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

  /** Turns the wheel to the prize that was drawn, then shows it. */
  const turnTo = (g: SVGGElement, prizeId: string | undefined, after: PlayerState, isAgain: boolean, isLost: boolean) => {
    const at = Math.max(0, wheel.prizes.findIndex((p) => p.id === prizeId));
    const loud = wheel.sound && !lessMotion();
    if (loud) playSpin(wheel.spinSeconds);
    angle.current = spinTo(g, angle.current, wheel.prizes.length, at, () => {
      if (!alive.current) return;
      setBusy(false);
      setState(after);
      setAgain(isAgain);
      setLost(isLost);
      setFresh(!isAgain && !isLost);
      if (isAgain) return wheel.sound ? playAgain() : undefined;
      const unwrap = !isLost && wheel.opening !== "none" && !lessMotion();
      if (wheel.sound && !unwrap) (isLost ? playLost : playWin)();
      setOpened(false);
      setStep(unwrap ? "open" : "done");
      // The prize card is shorter than the wheel: bring its top back into view.
      setTimeout(() => panel.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    }, { seconds: wheel.spinSeconds, crawl: CRAWL[wheel.suspense], onTick: loud ? playTick : undefined });
  };

  /** An admin's turn: drawn here in the browser, nothing is saved, sent or taken from the stock. */
  const trialSpin = (from: PlayerState, usedAgain: boolean) => {
    const g = turn.current;
    const prize = pickPrize(wheel.prizes.filter((p) => !(usedAgain && p.kind === "again")), Math.random());
    if (!g || !prize) return;
    setBusy(true);
    g.ownerSVGElement?.scrollIntoView({ behavior: "smooth", block: "center" });
    const isAgain = prize.kind === "again";
    const won: PlayerPrize[] = isAgain || prize.kind === "none" ? [] : [{ id: `${prize.id}-${from.spinsLeft}`, kind: prize.kind, name: pick(prize.name, locale), rewardCode: prize.kind === "cash" ? null : "QUA-XEMTHU", rewardUrl: prize.kind === "cash" ? null : "#", coursesUrl: null }];
    turnTo(g, prize.id, { ...from, spinsLeft: from.spinsLeft - (isAgain ? 0 : 1), prizes: [...won, ...from.prizes] }, isAgain, prize.kind === "none");
  };
  const restart = () => {
    angle.current = 0;
    setAgain(false);
    setState(null);
    setStep("form");
  };

  const spin = async () => {
    if (busy) return;
    wake();
    if (trial && state) return trialSpin(state, again);
    const g = turn.current;
    if (!token.current || !g) return;
    setBusy(true);
    setError(null);
    g.ownerSVGElement?.scrollIntoView({ behavior: "smooth", block: "center" });
    const res = await post("/api/wheel/spin", { token: token.current });
    const data = (await res?.json().catch(() => null)) as { prizeId?: string; again?: boolean; lost?: boolean; state?: PlayerState; error?: string } | null;
    if (!res?.ok || !data?.state) {
      if (data?.error === "NO_SPINS") return window.location.reload();
      setBusy(false);
      return setError(data?.error === "CLOSED" ? s.errClosed : s.errAny);
    }
    // The server has drawn the prize; the wheel now turns until the pointer is on it.
    turnTo(g, data.prizeId, data.state, !!data.again, !!data.lost);
  };
  const next = () => {
    // The wheel is drawn anew, standing at its start.
    angle.current = 0;
    setAgain(false);
    setLost(false);
    setFresh(false);
    stopSound();
    setStep("ready");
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
        : step === "open"
          ? opened
            ? s.congrats
            : s.gift
        : step === "done"
          ? lost
            ? s.lost
            : state?.prizes[0]
              ? s.won(state.prizes[0].name)
              : s.myTitle
          : friendName
            ? s.friendTitle(friendName)
            : s.title;
  const body = step === "sent" ? (played ? s.playedBody : s.sentBody)(email.trim()) : step === "ready" ? (again ? s.againBody : null) : step === "open" ? (opened ? "\u00a0" : wheel.opening === "box" ? s.box : s.egg) : step === "done" ? null : s.intro;
  const left = state?.spinsLeft ?? 0;
  const card = step === "done" && look.deco !== "none";
  const won = state?.prizes ?? [];
  // The prize just won is shown large; earlier ones, or all of them after a turn without a prize, in the list.
  const main = lost ? undefined : won[0];
  const others = lost ? won : won.slice(1);
  // The pop-up has no invite part; the person's own page does.
  const toInvite = () => (inPopup ? window.location.assign(`${locale === "vi" ? "" : `/${locale}`}/vong-quay`) : document.getElementById("moi-ban")?.scrollIntoView({ behavior: "smooth", block: "start" }));

  const title = (
    <Title id={inPopup ? "wheel-title" : undefined} role={step === "done" ? "status" : undefined} className={`${card ? "" : "px-9"} text-balance text-2xl font-extrabold leading-tight sm:text-3xl`}>
      {heading}
    </Title>
  );

  return (
    <div>
      <div
        ref={panel}
        style={card ? cardVars(look) : panelVars(look)}
        className={`relative overflow-hidden text-center ${inPopup ? "" : "mx-auto max-w-lg scroll-mt-24 rounded-[28px] shadow-[0_40px_80px_-30px_rgba(31,24,45,0.85)] ring-1 ring-black/10"}`}
      >
        {wheel.sound && step !== "sent" && (
          <button type="button" onClick={mute} aria-label={quiet ? s.unmute : s.mute} title={quiet ? s.unmute : s.mute} className="absolute left-3 top-3 z-20 grid h-11 w-11 place-items-center rounded-full bg-[#1f182d]/80 text-white ring-1 ring-white/40 hover:bg-[#1f182d]">
            {quiet ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
          </button>
        )}
        {fresh && step === "done" && <Confetti />}
        {card && <PrizeScene look={look}>{title}</PrizeScene>}
        <div className={`relative px-5 pb-7 ${card ? "pt-5" : inPopup ? "pt-7" : "pt-8"} ${inPopup ? "" : "sm:px-8"}`}>
        {wheel.preview && step !== "done" && step !== "open" && <p className="mb-4 mt-10 rounded-2xl bg-[#fff3cf] px-4 py-2 text-sm font-semibold text-[#2f2544]">{s.preview}</p>}
        {!card && title}
        {body && <p className={`mt-2 break-words text-[15px] leading-relaxed ${SOFT}`}>{body}</p>}

        {step !== "done" && step !== "open" && step !== "sent" && (
          <div className="relative mx-auto mt-5 max-w-[350px]">
            <WheelCorners deco={look.deco} />
            <div className={`relative ${look.deco === "none" ? "" : "px-1"}`}>
              <WheelDisc ref={turn} names={names} label={s.wheelLabel} theme={look.disc} hubText={s.hub} onHub={step === "ready" && !busy ? () => void spin() : undefined} />
            </div>
          </div>
        )}

        {step === "form" &&
          (wheel.running ? (
            <form onSubmit={join} noValidate className="mt-5 text-left">
              {wheel.spins > 1 && <p className="mb-3 text-center text-base font-extrabold text-[color:var(--w-accent)]">{s.turns(wheel.spins)}</p>}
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
                  className="mt-1.5 block w-full rounded-2xl border-0 bg-white px-4 py-3 text-base font-medium text-ink-900 outline-none ring-1 ring-black/15 placeholder:text-ink-400 focus:ring-4 focus:ring-[color:var(--w-accent)]"
                />
              </label>
              <span className="sr-only" aria-hidden>
                <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
              </span>
              <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[color:var(--w-soft)]">
                <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[#b08a3e]" />
                {s.consent}
              </label>
              <button type="submit" disabled={busy} className={`${BIG} mt-5`}>
                {busy ? s.sending : s.send}
              </button>
              {wheel.finlandOnly && <p className="mt-3 text-center text-[13px] leading-relaxed text-[color:var(--w-soft)]">{s.who}</p>}
            </form>
          ) : (
            <p className="mt-5 rounded-2xl bg-black/15 px-4 py-3 text-[15px]">{s.errClosed}</p>
          ))}

        {step === "sent" && (
          <button type="button" onClick={() => setStep("form")} className="mt-5 min-h-[44px] rounded-full px-5 text-sm font-bold text-[color:var(--w-accent)] underline underline-offset-4">
            {s.otherEmail}
          </button>
        )}

        {step === "ready" && state && (
          <button type="button" onClick={() => void spin()} disabled={busy} className={`${BIG} mt-4`}>
            {busy ? s.spinning : s.spin}
            {!busy && (wheel.spins > 1 || left > 1) && <span className="text-sm font-semibold">{s.left(left)}</span>}
          </button>
        )}

        {step === "open" && won[0] && (
          <WheelReveal
            kind={wheel.opening === "box" ? "box" : "egg"}
            look={look}
            name={won[0].name}
            hint={wheel.opening === "box" ? s.box : s.egg}
            sound={wheel.sound}
            onOpen={() => setOpened(true)}
            onDone={() => setStep("done")}
          />
        )}

        {step === "done" && state && (
          <>
            {lost && <p className={`${card ? "" : "mt-3"} text-[15px] leading-relaxed ${SOFT}`}>{left > 0 ? s.lostMore : s.lostBody}</p>}
            {main && <PrizeBox prize={main} locale={locale} confirm={state.confirmForFriend} first={!card} />}
            {left > 0 && (
              <button type="button" onClick={next} className={`${BIG} mt-5`}>
                {s.nextSpin}
                <span className="text-sm font-semibold">{s.left(left)}</span>
              </button>
            )}
            {main?.rewardUrl && !trial && (
              <a href={main.rewardUrl} className={left > 0 ? SECOND : `${BIG} mt-5`}>
                {s.useCode}
              </a>
            )}
            {main?.rewardUrl && trial && (
              <button type="button" onClick={() => setError(s.previewCode)} className={left > 0 ? SECOND : `${BIG} mt-5`}>
                {s.useCode}
              </button>
            )}
            {main?.coursesUrl && (
              <a href={main.coursesUrl} className={SECOND}>
                {s.openCourses}
              </a>
            )}
            {others.length > 0 && (
              <div className="mt-6 text-left">
                <h3 className="font-extrabold">{s.myPrizes}</h3>
                <ul className="mt-1 divide-y divide-ink-200">
                  {others.map((p) => (
                    <li key={p.id} className="flex items-center justify-between gap-3 py-2.5 text-[15px]">
                      <span className="min-w-0">
                        <span className="block font-semibold">{p.name}</span>
                        {p.rewardCode && <span className="block break-all font-extrabold tracking-wide text-[color:var(--w-accent)]">{p.rewardCode}</span>}
                      </span>
                      {p.rewardUrl && !trial && (
                        <a href={p.rewardUrl} className="flex min-h-[44px] shrink-0 items-center font-bold underline underline-offset-4">
                          {s.useCode}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {left < 1 && (
              <button type="button" onClick={toInvite} className={main?.rewardUrl ? SECOND : `${BIG} mt-5`}>
                {s.getLink}
              </button>
            )}
            {trial && (
              <button type="button" onClick={restart} className="mt-3 min-h-[44px] rounded-full px-5 text-sm font-bold text-[color:var(--w-accent)] underline underline-offset-4">
                {s.previewAgain}
              </button>
            )}
          </>
        )}

        <p role="alert" className="rounded-2xl bg-white text-sm font-semibold text-[#b3122f] [&:not(:empty)]:mt-4 [&:not(:empty)]:px-4 [&:not(:empty)]:py-2.5">
          {error}
        </p>

        {step !== "sent" && step !== "loading" && step !== "open" && <Rules wheel={wheel} locale={locale} />}
        </div>
      </div>

      {step === "done" && state && left < 1 && !inPopup && <WheelInvite wheel={wheel} locale={locale} state={state} token={token.current ?? ""} onState={setState} />}
    </div>
  );
}

/** The state an admin's try-out starts with. */
const trialState = (locale: string, spins: number): PlayerState => ({
  locale,
  code: "",
  refCode: "",
  inviteUrl: "https://varaaai.com/qua/XEMTHU",
  displayName: null,
  spinsLeft: spins,
  confirmForFriend: false,
  prizes: [],
  friends: 0,
  rank: null,
  cards: [],
  board: [],
});

/** What was won: how to use it, and the code. */
function PrizeBox({ prize, locale, confirm, first }: { prize: PlayerPrize; locale: string; confirm: boolean; first: boolean }) {
  const s = wheelStrings(locale);
  const [copied, setCopied] = useState(false);
  const text = prize.kind === "pro" && prize.coursesUrl ? s.prizeBody.proYear : s.prizeBody[prize.kind as keyof typeof s.prizeBody];
  return (
    <>
      <p className={`${first ? "mt-3" : ""} text-[15px] leading-relaxed ${SOFT}`}>{text}</p>
      {prize.rewardCode && (
        <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border-2 border-dashed border-[color:var(--w-accent)] px-4 py-3 text-left">
          <span className="min-w-0 break-all text-xl font-extrabold tracking-wide text-[color:var(--w-accent)]">{prize.rewardCode}</span>
          <button
            type="button"
            onClick={() =>
              void navigator.clipboard?.writeText(prize.rewardCode!).then(
                () => setCopied(true),
                () => {}
              )
            }
            className="min-h-[44px] shrink-0 rounded-full px-4 text-sm font-bold ring-1 ring-[color:var(--w-soft)] hover:bg-black/5"
          >
            {copied ? s.copied : s.copy}
          </button>
        </div>
      )}
      <p className={`mt-3 text-sm leading-relaxed ${SOFT}`}>{confirm ? s.mailedFriend : s.mailed}</p>
    </>
  );
}

function Rules({ wheel, locale }: { wheel: PublicWheel; locale: string }) {
  const s = wheelTexts(locale, wheel);
  const total = wheel.prizes.reduce((n, p) => n + p.odds, 0) || 1;
  return (
    <details className="mt-4 text-left text-sm leading-relaxed text-[color:var(--w-soft)]">
      <summary className="flex min-h-[44px] cursor-pointer items-center justify-center underline underline-offset-4">{s.rulesTitle}</summary>
      <ul className="mt-1 list-disc space-y-1 pl-5">
        {wheel.prizes.map((p) => (
          <li key={p.id}>{s.odds(pick(p.name, locale), pct((p.odds / total) * 100, locale), p.stock)}</li>
        ))}
      </ul>
      <ul className="mt-4 list-disc space-y-1.5 pl-5">
        {[...s.rules(wheel.from, wheel.to, wheel.friendsPerCard, wheel.spins), ...s.moreRules].map((r) => (
          <li key={r}>{r}</li>
        ))}
      </ul>
    </details>
  );
}

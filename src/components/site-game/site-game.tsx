"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Copy, Gift, Send, Volume2, VolumeX, X } from "lucide-react";
import { playLost, playSpin, playTick, playWin, setMuted, unlock } from "@/components/wheel/sound";
import { spinTo } from "@/components/wheel/spin";
import { useAutoOpen } from "@/components/wheel/use-auto-open";
import { WheelDisc, type DiscTheme } from "@/components/wheel/wheel-disc";
import { WheelReveal } from "@/components/wheel/wheel-reveal";
import { drawPrize, type PublicGame } from "@/lib/site-game/config";
import { HOLIDAYS, holidayStyle, type HolidayLook } from "@/lib/site-game/holidays";
import { WHEEL_STYLES, type WheelStyle } from "@/lib/wheel/styles";
import { gameStrings } from "@/lib/site-game/strings";

/** The wheel in the salon website's own colours (the --lp-* variables of its theme). */
const THEME: DiscTheme = {
  slices: [
    { fill: "rgb(var(--lp-accent))", text: "rgb(var(--lp-accent-ink))" },
    { fill: "rgb(var(--lp-card))", text: "rgb(var(--lp-ink))" },
    { fill: "rgb(var(--lp-deep))", text: "rgb(var(--lp-deep-ink))" },
    { fill: "rgb(var(--lp-surface))", text: "rgb(var(--lp-ink))" },
  ],
  rim: "rgb(var(--lp-gold))",
};
/** The egg or box takes the holiday's colours; otherwise VaraaAi's gold. */
const revealLook = (h: HolidayLook | null): WheelStyle => (h ? { ...WHEEL_STYLES.royal, deco: h.id === "tet" ? "tet" : "none", disc: h.disc, strong: h.accent } : WHEEL_STYLES.royal);
const l3 = (t: { vi: string; en: string; fi: string }, locale: string) => (locale === "vi" ? t.vi : locale === "fi" ? t.fi : t.en);

/** Snow, hearts, lanterns… drifting down behind the wheel on a holiday. */
function Falling({ deco }: { deco: string[] }) {
  if (!deco.length) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden">
      <style>{"@keyframes sg-fall{to{transform:translateY(1100px) rotate(220deg)}}"}</style>
      {Array.from({ length: 14 }, (_, i) => (
        <span key={i} className="absolute -top-8 opacity-50" style={{ left: `${(i * 37) % 96}%`, fontSize: 12 + ((i * 7) % 14), animation: `sg-fall ${7 + ((i * 3) % 8)}s linear ${-((i * 5) % 12)}s infinite` }}>
          {deco[i % deco.length]}
        </span>
      ))}
    </div>
  );
}

/** Opens it at the top: the browser scrolls to what it focuses. */
const openDialog = (d: HTMLDialogElement | null) => {
  if (!d || d.open) return;
  d.showModal();
  requestAnimationFrame(() => d.scrollTo(0, 0));
};
const DAY = 864e5;
/** A friend's invite code from the address: ?qua= on the salon's page, ?ref= inside the embed frame. */
const friendCode = () => {
  if (typeof window === "undefined") return null;
  const q = new URLSearchParams(window.location.search);
  const v = (q.get("qua") ?? q.get("ref") ?? "").replace(/[^A-Z0-9]/gi, "").slice(0, 16);
  return v || null;
};
const AGAIN_DAYS = 7;

type Memory = { joined?: boolean; shownAt?: number };
const read = (slug: string): Memory => {
  try {
    return JSON.parse(localStorage.getItem(`varaaai_game_${slug}`) ?? "{}") ?? {};
  } catch {
    return {};
  }
};
const write = (slug: string, patch: Memory) => {
  try {
    localStorage.setItem(`varaaai_game_${slug}`, JSON.stringify({ ...read(slug), ...patch }));
  } catch {
    // Storage blocked: the wheel still works, it just isn't remembered.
  }
};

/** The gift button on a salon's website, and the wheel that opens by itself once. */
export function SiteGame({ game, locale, raised }: { game: PublicGame; locale: string; /** Above the phone's booking bar. */ raised: boolean }) {
  const s = gameStrings(locale);
  const { slug } = game;
  const done = useCallback(() => {
    const m = read(slug);
    return !!(m.joined || (m.shownAt && Date.now() - m.shownAt < AGAIN_DAYS * DAY));
  }, [slug]);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const show = useCallback(() => {
    setOpen(true);
    write(slug, { shownAt: Date.now() });
    openDialog(dialog.current);
  }, [slug]);
  useAutoOpen({ enabled: true, rules: { showTimer: game.showTimer, seconds: game.seconds, showExit: game.showExit, exitSeconds: 10 }, done, open: show });
  // Someone who came through a friend's invite link sees the wheel at once.
  useEffect(() => {
    if (friendCode() && !read(slug).joined) show();
  }, [slug, show]);

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-label={s.open}
        title={s.open}
        className={`fixed left-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-lp-deep text-lp-deep-ink shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6)] ring-2 ring-lp-gold transition-transform hover:-translate-y-0.5 print:hidden sm:bottom-6 sm:left-6 ${raised ? "bottom-28" : "bottom-5"}`}
      >
        <Gift className="h-6 w-6" />
      </button>
      <GameDialog dialogRef={dialog} label={s.close} onClose={() => setOpen(false)}>
        {open && <GamePlay game={game} locale={locale} preview={!!game.demo} />}
      </GameDialog>
    </>
  );
}

function GameDialog({ dialogRef, label, onClose, children }: { dialogRef: React.RefObject<HTMLDialogElement | null>; label: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <dialog
      ref={dialogRef as React.RefObject<HTMLDialogElement>}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
      aria-labelledby="site-game-title"
      className="m-auto max-h-[calc(100dvh-20px)] w-[min(440px,calc(100vw-20px))] overflow-y-auto overscroll-contain rounded-[28px] bg-lp-bg p-0 text-lp-ink backdrop:bg-black/70"
    >
      <button type="button" onClick={() => dialogRef.current?.close()} aria-label={label} className="sticky top-3 z-10 float-right -mb-14 mr-3 mt-3 grid h-11 w-11 place-items-center rounded-full border border-lp-line bg-lp-card text-lp-ink">
        <X className="h-5 w-5" />
      </button>
      {children}
    </dialog>
  );
}

/** The owner's try-out from the dashboard: nothing is sent or saved. */
export function GamePreview({ game, locale, label, className, style }: { game: PublicGame; locale: string; label: string; className: string; style: React.CSSProperties }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  return (
    <div style={style}>
      <button
        type="button"
        className={className}
        onClick={() => {
          setOpen(true);
          openDialog(dialog.current);
        }}
      >
        {label}
      </button>
      <GameDialog dialogRef={dialog} label={gameStrings(locale).close} onClose={() => setOpen(false)}>
        {open && <GamePlay game={game} locale={locale} preview />}
      </GameDialog>
    </div>
  );
}

/** The wheel itself: form, spin, prize. Also the whole page of the embed on a salon's own website (`top`: links leave the frame). */
export function GamePlay({ game, locale, preview = false, top = false }: { game: PublicGame; locale: string; preview?: boolean; top?: boolean }) {
  const s = gameStrings(locale);
  const look = game.look ? HOLIDAYS[game.look] : null;
  const [mute, setMute] = useState(false);
  const sound = game.sound && !mute;
  const fancy = game.opening !== "none" || game.sound;
  const [reveal, setReveal] = useState<PublicGame["prizes"][number] | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [trap, setTrap] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [won, setWon] = useState<PublicGame["prizes"][number] | null>(null);
  const [invite, setInvite] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [friend, setFriend] = useState(false);
  useEffect(() => setFriend(!!friendCode()), []);
  const turn = useRef<SVGGElement>(null);
  const input = "mt-1.5 block w-full rounded-2xl border border-lp-line bg-lp-card px-4 py-3 text-base font-medium text-lp-ink outline-none placeholder:text-lp-muted focus:border-lp-accent focus:ring-4 focus:ring-lp-accent/20";
  const big = "flex min-h-[52px] w-full items-center justify-center rounded-full bg-lp-accent px-6 py-3 text-base font-bold text-lp-accent-ink shadow-[0_10px_30px_-12px_rgb(var(--lp-accent)/0.8)] disabled:opacity-60";

  const spin = async (e: React.FormEvent) => {
    e.preventDefault();
    const g = turn.current;
    if (busy || !g) return;
    setError(null);
    // Phones only allow sound inside the tap.
    if (sound) unlock();
    let id: string | undefined;
    if (preview) {
      id = drawPrize(game.prizes, Math.random())?.id;
      if (game.invite) setInvite(`${window.location.origin}/?qua=EXAMPLE`);
    } else {
      if (!/^\S+@\S+\.\S{2,}$/.test(email.trim())) return setError(s.errEmail);
      setBusy(true);
      const res = await fetch("/api/site-game/play", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: game.slug, email, name, marketing: ok, website: trap, locale, from: top ? "embed" : undefined, ref: friendCode() ?? undefined }),
      }).catch(() => null);
      const data = (await res?.json().catch(() => null)) as { prizeId?: string; invite?: string | null; error?: string } | null;
      if (!res?.ok || !data?.prizeId) {
        setBusy(false);
        if (data?.error === "PLAYED") write(game.slug, { joined: true });
        return setError({ EMAIL: s.errEmail, PLAYED: s.errPlayed, CLOSED: s.errClosed, LIMIT: s.errLimit }[data?.error ?? ""] ?? s.errAny);
      }
      write(game.slug, { joined: true });
      id = data.prizeId;
      setInvite(data.invite ?? null);
    }
    setBusy(true);
    const at = Math.max(0, game.prizes.findIndex((p) => p.id === id));
    if (sound) playSpin(8);
    spinTo(
      g,
      0,
      game.prizes.length,
      at,
      () => {
        setBusy(false);
        const p = game.prizes[at];
        if (!p.none && game.opening !== "none") return setReveal(p);
        if (sound) (p.none ? playLost : playWin)();
        setWon(p);
      },
      fancy ? { seconds: 8, crawl: 300, onTick: sound ? playTick : undefined } : undefined,
    );
  };

  const share = async () => {
    if (!invite) return;
    const data = { title: game.salon, text: s.shareText(game.salon), url: invite };
    if (navigator.share && !preview) {
      try {
        return await navigator.share(data);
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
      }
    }
    await navigator.clipboard?.writeText(invite).then(() => setCopied(true), () => {});
  };
  const total = game.prizes.reduce((n, p) => n + p.odds, 0) || 1;
  const pct = (n: number) => `${n.toLocaleString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { maximumFractionDigits: 2 })}${locale === "fi" ? " " : ""}%`;

  return (
    <div className={`relative overflow-hidden px-5 pb-6 pt-7 text-center ${look ? "bg-lp-bg text-lp-ink" : ""}`} style={look ? holidayStyle(look) : undefined}>
      {look && <Falling deco={look.deco} />}
      {game.sound && (
        <button
          type="button"
          onClick={() => {
            setMuted(!mute);
            setMute(!mute);
          }}
          aria-label={s.sound}
          aria-pressed={!mute}
          className="absolute left-3 top-3 z-10 grid h-11 w-11 place-items-center rounded-full border border-lp-line bg-lp-card text-lp-ink"
        >
          {mute ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
        </button>
      )}
      {preview && <p className="relative mb-4 mt-9 rounded-2xl bg-lp-gold/20 px-4 py-2 text-sm font-semibold">{game.demo ? s.demo : s.preview}</p>}
      {friend && !won && !reveal && <p className="relative mx-auto mb-2 mt-9 w-fit rounded-full bg-lp-gold/25 px-4 py-1.5 text-sm font-bold">{s.friendHi}</p>}
      {look && <p className="relative mt-6 text-xs font-bold uppercase tracking-[0.18em] text-lp-accent">{l3(look.kick, locale)}</p>}
      <h2 id="site-game-title" className="relative text-balance px-9 font-serif text-2xl font-semibold leading-tight sm:text-3xl">
        {won ? (won.none ? s.lost : s.won(won.name)) : reveal ? s.tap : s.title}
      </h2>
      <p role={won ? "status" : undefined} className={`relative mt-2 break-words text-[15px] leading-relaxed text-lp-muted ${reveal && !won ? "hidden" : ""}`}>
        {won ? (won.none ? s.lostBody : s.wonBody(email.trim() || s.emailHint, game.validDays)) : s.intro}
      </p>

      {won ? (
        <>
          {game.note && !won.none && <p className="mt-4 rounded-2xl bg-lp-surface px-4 py-3 text-sm leading-relaxed">{game.note}</p>}
          <a href={game.bookHref} target={top ? "_top" : undefined} className={`${big} relative mt-6`}>
            {s.book}
          </a>
          {invite && game.invite && (
            <div className="relative mt-5 rounded-2xl border border-lp-line bg-lp-card px-4 py-4 text-left">
              <p className="font-bold">{s.inviteTitle}</p>
              <p className="mt-1 text-sm leading-relaxed text-lp-muted">{s.inviteBody(game.invite.need, game.invite.percent)}</p>
              <p className="mt-2 break-all rounded-xl bg-lp-surface px-3 py-2 font-mono text-xs">{invite}</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button type="button" onClick={() => void share()} className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-lp-deep px-3 text-sm font-bold text-lp-deep-ink">
                  <Send className="h-4 w-4" /> {s.share}
                </button>
                <button
                  type="button"
                  onClick={() => void navigator.clipboard?.writeText(invite).then(() => setCopied(true), () => {})}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-lp-line px-3 text-sm font-bold"
                >
                  <Copy className="h-4 w-4" /> {copied ? s.copied : s.copy}
                </button>
              </div>
            </div>
          )}
        </>
      ) : reveal ? (
        <WheelReveal kind={game.opening === "box" ? "box" : "egg"} look={revealLook(look)} name={reveal.name} hint={s.tap} sound={sound} onOpen={() => {}} onDone={() => setWon(reveal)} />
      ) : (
        <>
          <div className="relative mx-auto mt-4 max-w-[270px] sm:max-w-[330px]">
            <WheelDisc ref={turn} names={game.prizes.map((p) => p.name)} label={s.wheelLabel} theme={look ? look.disc : THEME} />
          </div>
          <form onSubmit={spin} noValidate className="relative mt-5 text-left">
            <label className="block text-sm font-semibold">
              {s.name}
              <input autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} className={input} />
            </label>
            <label className="mt-3 block text-sm font-semibold">
              {s.email}
              <input type="email" inputMode="email" autoComplete="email" required maxLength={190} value={email} onChange={(e) => setEmail(e.target.value)} placeholder={s.emailHint} aria-invalid={!!error} className={input} />
            </label>
            <span className="sr-only" aria-hidden>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} />
            </span>
            <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-lp-muted">
              <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[rgb(var(--lp-accent))]" />
              {s.consent(game.salon)}
            </label>
            <p role="alert" className="rounded-2xl text-sm font-semibold text-red-700 [&:not(:empty)]:mt-4 [&:not(:empty)]:bg-red-50 [&:not(:empty)]:px-4 [&:not(:empty)]:py-3">
              {error}
            </p>
            <button type="submit" disabled={busy} className={`${big} mt-5`}>
              {busy ? s.spinning : s.spin}
            </button>
          </form>
        </>
      )}

      <details className="relative mt-4 text-left text-sm leading-relaxed text-lp-muted">
        <summary className="flex min-h-[44px] cursor-pointer items-center justify-center underline underline-offset-4">{s.rulesTitle}</summary>
        <ul className="mt-1 list-disc space-y-1 pl-5">
          {game.prizes.map((p) => (
            <li key={p.id}>{s.odds(p.name, pct((p.odds / total) * 100), p.stock)}</li>
          ))}
        </ul>
        <ul className="mt-4 list-disc space-y-1.5 pl-5">
          {s
            .rules(game.salon, game.from, game.to, game.validDays)
            .filter(Boolean)
            .map((r) => (
              <li key={r}>{r}</li>
            ))}
          {game.note && <li>{game.note}</li>}
          {game.invite && <li>{s.inviteRule(game.invite.need, game.invite.percent)}</li>}
        </ul>
      </details>
    </div>
  );
}

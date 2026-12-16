"use client";

import { useCallback, useRef, useState } from "react";
import { Gift, X } from "lucide-react";
import { spinTo } from "@/components/wheel/spin";
import { useAutoOpen } from "@/components/wheel/use-auto-open";
import { WheelDisc, type DiscTheme } from "@/components/wheel/wheel-disc";
import { drawPrize, type PublicGame } from "@/lib/site-game/config";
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
/** Opens it at the top: the browser scrolls to what it focuses. */
const openDialog = (d: HTMLDialogElement | null) => {
  if (!d || d.open) return;
  d.showModal();
  requestAnimationFrame(() => d.scrollTo(0, 0));
};
const DAY = 864e5;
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
        {open && <GamePlay game={game} locale={locale} />}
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

function GamePlay({ game, locale, preview = false }: { game: PublicGame; locale: string; preview?: boolean }) {
  const s = gameStrings(locale);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [ok, setOk] = useState(false);
  const [trap, setTrap] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [won, setWon] = useState<PublicGame["prizes"][number] | null>(null);
  const turn = useRef<SVGGElement>(null);
  const input = "mt-1.5 block w-full rounded-2xl border border-lp-line bg-lp-card px-4 py-3 text-base font-medium text-lp-ink outline-none placeholder:text-lp-muted focus:border-lp-accent focus:ring-4 focus:ring-lp-accent/20";
  const big = "flex min-h-[52px] w-full items-center justify-center rounded-full bg-lp-accent px-6 py-3 text-base font-bold text-lp-accent-ink shadow-[0_10px_30px_-12px_rgb(var(--lp-accent)/0.8)] disabled:opacity-60";

  const spin = async (e: React.FormEvent) => {
    e.preventDefault();
    const g = turn.current;
    if (busy || !g) return;
    setError(null);
    let id: string | undefined;
    if (preview) {
      id = drawPrize(game.prizes, Math.random())?.id;
    } else {
      if (!/^\S+@\S+\.\S{2,}$/.test(email.trim())) return setError(s.errEmail);
      setBusy(true);
      const res = await fetch("/api/site-game/play", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: game.slug, email, name, marketing: ok, website: trap, locale }),
      }).catch(() => null);
      const data = (await res?.json().catch(() => null)) as { prizeId?: string; error?: string } | null;
      if (!res?.ok || !data?.prizeId) {
        setBusy(false);
        if (data?.error === "PLAYED") write(game.slug, { joined: true });
        return setError({ EMAIL: s.errEmail, PLAYED: s.errPlayed, CLOSED: s.errClosed, LIMIT: s.errLimit }[data?.error ?? ""] ?? s.errAny);
      }
      write(game.slug, { joined: true });
      id = data.prizeId;
    }
    setBusy(true);
    const at = Math.max(0, game.prizes.findIndex((p) => p.id === id));
    spinTo(g, 0, game.prizes.length, at, () => {
      setBusy(false);
      setWon(game.prizes[at]);
    });
  };

  const total = game.prizes.reduce((n, p) => n + p.odds, 0) || 1;
  const pct = (n: number) => `${n.toLocaleString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-GB", { maximumFractionDigits: 2 })}${locale === "fi" ? " " : ""}%`;

  return (
    <div className="px-5 pb-6 pt-7 text-center">
      {preview && <p className="mb-4 mt-9 rounded-2xl bg-lp-gold/20 px-4 py-2 text-sm font-semibold">{s.preview}</p>}
      <h2 id="site-game-title" className="text-balance px-9 font-serif text-2xl font-semibold leading-tight sm:text-3xl">
        {won ? (won.none ? s.lost : s.won(won.name)) : s.title}
      </h2>
      <p role={won ? "status" : undefined} className="mt-2 break-words text-[15px] leading-relaxed text-lp-muted">
        {won ? (won.none ? s.lostBody : s.wonBody(email.trim() || s.emailHint, game.validDays)) : s.intro}
      </p>

      {won ? (
        <>
          {game.note && !won.none && <p className="mt-4 rounded-2xl bg-lp-surface px-4 py-3 text-sm leading-relaxed">{game.note}</p>}
          <a href={game.bookHref} className={`${big} mt-6`}>
            {s.book}
          </a>
        </>
      ) : (
        <>
          <div className="mx-auto mt-4 max-w-[270px] sm:max-w-[330px]">
            <WheelDisc ref={turn} names={game.prizes.map((p) => p.name)} label={s.wheelLabel} theme={THEME} />
          </div>
          <form onSubmit={spin} noValidate className="mt-5 text-left">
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

      <details className="mt-4 text-left text-sm leading-relaxed text-lp-muted">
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
        </ul>
      </details>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { Confetti } from "@/components/wheel/wheel-art";
import { playKnock, playWin } from "@/components/wheel/sound";
import type { Deco, WheelStyle } from "@/lib/wheel/styles";

/** The box stands out from each look: its colour and its ribbon. */
const BOX: Record<Deco, [string, string]> = { none: ["#8b76b9", "#f3e3bd"], fair: ["#1779ba", "#ffd75e"], sky: ["#d6246e", "#ffd93b"], tet: ["#ffd35c", "#c01824"], candy: ["#8f35c8", "#ffe3a3"], night: ["#e01e79", "#6ff0ff"] };
const EGG = "M122 26c44 0 78 66 78 118s-34 84-78 84-78-32-78-84S78 26 122 26z";
const KNOCKS = 3;
/** Nobody taps? It opens by itself, just as slowly. */
const FIRST = 2600;
const NEXT = 1700;
/** From the moment it opens until the prize card: the prize comes out, and there is time to read it. */
const SHOW = 5000;

const CRACKS = ["M120 78l-10 20 16 12-12 20 14 14", "M126 110l22 8 8 18 20 4M110 98l-24 4-10 16", "M128 144l-14 14 12 16M76 118l-14 10M176 140l14 14-6 14"];
// The broken edge between the two halves of the shell.
const EDGE = "V142H204L182 124L162 146L142 124L122 148L102 122L82 146L62 124L40 140H0z";

/** A golden egg to knock open, or a box to unwrap: the prize comes out slowly. */
export function WheelReveal({ kind, look, name, hint, sound, onOpen, onDone }: { kind: "egg" | "box"; look: WheelStyle; name: string; hint: string; sound: boolean; onOpen: () => void; onDone: () => void }) {
  const [hits, setHits] = useState(0);
  const thing = useRef<SVGGElement>(null);
  const mallet = useRef<SVGGElement>(null);
  const calls = useRef({ sound, onOpen, onDone });
  calls.current = { sound, onOpen, onDone };
  const open = hits >= KNOCKS;

  const knock = () => {
    if (open) return;
    if (sound) playKnock(hits);
    navigator.vibrate?.(hits === KNOCKS - 1 ? [60, 40, 120] : 45);
    mallet.current?.animate([{ transform: "rotate(0)" }, { transform: "rotate(-62deg)", offset: 0.45 }, { transform: "rotate(0)" }], { duration: 260, easing: "ease-in" });
    const lean = 4 + hits * 3;
    thing.current?.animate([{ transform: "rotate(0)" }, { transform: `rotate(-${lean}deg)` }, { transform: `rotate(${lean}deg)` }, { transform: `rotate(-${lean / 2}deg)` }, { transform: "rotate(0)" }], { duration: 480 });
    setHits(hits + 1);
  };
  const tap = useRef(knock);
  tap.current = knock;

  useEffect(() => {
    if (hits < KNOCKS) {
      const t = setTimeout(() => tap.current(), hits ? NEXT : FIRST);
      return () => clearTimeout(t);
    }
    if (calls.current.sound) playWin();
    calls.current.onOpen();
    const t = setTimeout(() => calls.current.onDone(), SHOW);
    return () => clearTimeout(t);
  }, [hits]);

  const slow = (ms: number, delay = 0) => ({ transition: `transform ${ms}ms cubic-bezier(.2,.8,.3,1) ${delay}ms, opacity ${ms}ms ease ${delay}ms` });
  const part = (moved: string) => ({ ...slow(1900), transformBox: "fill-box" as const, transformOrigin: "center", transform: open ? moved : "none", opacity: open ? 0 : 1 });
  const [paper, ribbon] = BOX[look.deco];
  const gold = look.disc.rim === "#ffffff" ? "#ffb53e" : look.disc.rim;

  return (
    <div className="relative mx-auto mt-4 h-[340px] max-w-[340px]">
      {open && <Confetti />}
      {/* Light behind it, brighter with every knock. */}
      <div aria-hidden className="absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2">
        <div
          className="h-full w-full motion-safe:animate-[spin_16s_linear_infinite]"
          style={{ opacity: open ? 0.95 : hits * 0.22, transition: "opacity 900ms", background: "repeating-conic-gradient(rgba(255,231,140,.9) 0 11deg,transparent 11deg 30deg)", maskImage: "radial-gradient(circle,#000 12%,transparent 68%)", WebkitMaskImage: "radial-gradient(circle,#000 12%,transparent 68%)" }}
        />
      </div>

      <button type="button" onClick={knock} disabled={open} aria-label={hint} className="absolute inset-0 grid w-full place-items-center rounded-3xl disabled:cursor-default">
        <svg viewBox="0 0 244 250" aria-hidden className="h-[290px] w-full overflow-visible">
          <defs>
            <radialGradient id="wr-gold" cx="38%" cy="28%" r="80%">
              <stop offset="0" stopColor="#fff6cf" />
              <stop offset=".38" stopColor="#ffd75e" />
              <stop offset="1" stopColor="#d08a12" />
            </radialGradient>
            <clipPath id="wr-top">
              <path d={`M0-20H244${EDGE}`} />
            </clipPath>
            <clipPath id="wr-low">
              <path d={`M0 270H244${EDGE}`} />
            </clipPath>
          </defs>
          <ellipse cx="122" cy="232" rx="78" ry="10" opacity={open ? 0 : 0.28} style={{ transition: "opacity 600ms" }} />
          <g ref={thing} style={{ transformOrigin: "122px 224px" }}>
            <g className={open ? "" : "motion-safe:animate-[wiggle_1.1s_ease-in-out_infinite]"} style={{ transformOrigin: "122px 224px" }}>
              {kind === "egg" ? (
                <>
                  {/* Behind the two halves, so the seam does not show before it breaks. */}
                  {!open && <path d={EGG} fill="url(#wr-gold)" />}
                  {(["low", "top"] as const).map((half) => (
                    <g key={half} style={part(half === "top" ? "translate(-34px,-96px) rotate(-38deg)" : "translate(10px,70px) rotate(8deg)")}>
                      <g clipPath={`url(#wr-${half})`}>
                        <path d={EGG} fill="url(#wr-gold)" />
                        <path d="M49 176c40 16 106 16 146 0M60 92c30 12 94 12 124 0" fill="none" stroke={look.strong} strokeWidth="9" opacity=".75" />
                        {[78, 108, 138, 168].map((x) => (
                          <circle key={x} cx={x - 1} cy={x === 78 || x === 168 ? 152 : 156} r="6" fill={look.strong} opacity=".75" />
                        ))}
                        <ellipse cx="90" cy="76" rx="13" ry="25" fill="#fff" opacity=".6" transform="rotate(24 90 76)" />
                      </g>
                    </g>
                  ))}
                  {!open && CRACKS.slice(0, hits).map((d) => <path key={d} d={d} fill="none" stroke="#5a3206" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />)}
                </>
              ) : (
                <>
                  <g style={part("translate(0,60px) scale(.92)")}>
                    <rect x="46" y="112" width="152" height="112" rx="8" fill={paper} />
                    <path d="M46 112h152v14H46z" opacity=".22" />
                    <path d="M108 112h28v112h-28z" fill={ribbon} />
                  </g>
                  <g style={{ ...slow(260), transform: open ? "none" : `translateY(${-hits * 6}px) rotate(${hits % 2 ? -hits * 2 : hits * 2}deg)`, transformOrigin: "122px 110px" }}>
                    <g style={part("translate(46px,-130px) rotate(42deg)")}>
                      <path d="M122 82c-46 2-62-44-34-48 22-3 34 28 34 48zm0 0c46 2 62-44 34-48-22-3-34 28-34 48z" fill="none" stroke={ribbon} strokeWidth="13" strokeLinejoin="round" />
                      <rect x="36" y="78" width="172" height="38" rx="8" fill={paper} />
                      <path d="M108 78h28v38h-28z" fill={ribbon} />
                      <path d="M44 84h52v6H44z" fill="#fff" opacity=".3" />
                    </g>
                  </g>
                </>
              )}
            </g>
          </g>
          {kind === "egg" && (
            <g style={{ ...slow(400), opacity: open ? 0 : 1 }}>
              <g ref={mallet} style={{ transformOrigin: "232px 118px" }}>
                <path d="M226 46l10 2-2 78h-10z" fill="#a8682f" />
                <rect x="198" y="16" width="56" height="34" rx="8" fill="#7a4518" />
                <path d="M198 24a8 8 0 018-8h4v34h-4a8 8 0 01-8-8z" fill={gold} />
              </g>
            </g>
          )}
        </svg>
      </button>

      {/* The prize itself, rising out slowly. */}
      <div aria-hidden={!open} className="pointer-events-none absolute inset-0 grid place-items-center px-3">
        <p
          className="text-balance rounded-[22px] px-6 py-5 text-center text-2xl font-extrabold leading-tight shadow-[0_18px_40px_-12px_rgba(0,0,0,0.65)]"
          style={{ ...slow(2600, 500), background: "linear-gradient(#fffdf3,#ffefb8)", color: look.strong, border: "3px solid #e2a521", transform: open ? "none" : "translateY(60px) scale(.15)", opacity: open ? 1 : 0 }}
        >
          {open ? name : ""}
        </p>
      </div>
    </div>
  );
}

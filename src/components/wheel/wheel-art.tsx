"use client";

import { useEffect, useRef } from "react";
import type { Deco, WheelStyle } from "@/lib/wheel/styles";

/** Small drawings around the wheel and on the prize card. All decoration: hidden from screen readers. */

type P = { x: number; y: number; k?: number; c?: string };
const G = ({ x, y, k = 1, children }: P & { children: React.ReactNode }) => <g transform={`translate(${x} ${y}) scale(${k})`}>{children}</g>;

const Balloon = ({ c = "#ff5a5f", ...p }: P) => (
  <G {...p}>
    <path d="M0 22c3 8-4 12 0 22" fill="none" stroke="#fff" strokeWidth="1.6" opacity=".85" />
    <ellipse rx="14" ry="18" fill={c} />
    <path d="M-4 21l4-5 4 5z" fill={c} />
    <ellipse cx="-5" cy="-7" rx="3" ry="5" fill="#fff" opacity=".55" transform="rotate(20 -5 -7)" />
  </G>
);
const AirBalloon = ({ c = "#3f6fd8", ...p }: P) => (
  <G {...p}>
    <path d="M-6 30L-9 16M6 30l3-14" stroke="#6b4a2b" strokeWidth="1.4" />
    <path d="M0-22c14 0 21 10 21 20 0 9-9 15-13 21H-8C-12 13-21 7-21-2c0-10 7-20 21-20z" fill="#fff" />
    <path d="M0-22c5 0 8 10 8 20 0 9-3 15-5 21h-6c-2-6-5-12-5-21 0-10 3-20 8-20z" fill={c} />
    <path d="M-21-2c0-9 6-18 15-19.500C-12-16-15-9-15-2c0 8 3 14 6 20C-13 12-21 7-21-2zM21-2c0-9-6-18-15-19.500C12-16 15-9 15-2c0 8-3 14-6 20 4-6 12-11 12-20z" fill={c} />
    <rect x="-6" y="29" width="12" height="8" rx="2" fill="#8a5a30" />
  </G>
);
const Gift = ({ c = "#e8334a", ...p }: P) => (
  <G {...p}>
    <path d="M0-14c-12 0-14-12-7-12S0-14 0-14zm0 0c12 0 14-12 7-12S0-14 0-14z" fill="none" stroke="#ffd95a" strokeWidth="4" />
    <rect x="-17" y="-5" width="34" height="25" rx="2" fill={c} />
    <rect x="-20" y="-14" width="40" height="11" rx="2" fill={c} />
    <path d="M-20-5h40v2h-40z" opacity=".18" />
    <path d="M-4-14h8v34h-8z" fill="#ffd95a" />
  </G>
);
const Coin = (p: P) => (
  <G {...p}>
    <circle r="12" fill="#e2a521" />
    <circle r="9" fill="#ffd95a" />
    <path d="M0-5.500l1.700 3.500 3.800.5-2.800 2.700.7 3.800L0 3.200-3.400 5l.7-3.800-2.800-2.700 3.800-.5z" fill="#c98712" />
  </G>
);
const Star = ({ c = "#ffe04d", ...p }: P) => (
  <G {...p}>
    <path d="M0-12l3.500 7.500 8.300 1-6.100 5.700L7.300 10.400 0 6.300-7.300 10.400l1.600-8.200-6.100-5.700 8.300-1z" fill={c} strokeLinejoin="round" />
  </G>
);
const Cloud = ({ c = "#fff", ...p }: P) => (
  <G {...p}>
    <path d="M-30 12a12 12 0 012-23.500A17 17 0 014-18a15 15 0 0122 10 10.500 10.500 0 012 20z" fill={c} />
  </G>
);
const Lantern = (p: P) => (
  <G {...p}>
    <path d="M0-40v20" stroke="#ffd35c" strokeWidth="2" />
    <path d="M0 16v16M-3 18l-1 12M3 18l1 12" stroke="#ffd35c" strokeWidth="1.800" />
    <ellipse rx="18" ry="16" fill="#f0302f" />
    <path d="M-9-14c-4 8-4 20 0 28M9-14c4 8 4 20 0 28M0-16v32" fill="none" stroke="#ffd35c" strokeWidth="1.400" />
    <rect x="-9" y="-20" width="18" height="5" rx="1.500" fill="#ffd35c" />
    <rect x="-9" y="14" width="18" height="5" rx="1.500" fill="#ffd35c" />
  </G>
);
const Blossom = ({ c = "#ffc22e", ...p }: P) => (
  <G {...p}>
    {[0, 72, 144, 216, 288].map((r) => (
      <ellipse key={r} cy="-8" rx="6" ry="8" fill={c} transform={`rotate(${r})`} />
    ))}
    <circle r="4" fill="#d1401f" />
  </G>
);
const Candy = ({ c = "#ff4f9a", ...p }: P) => (
  <G {...p}>
    <path d="M-12 0l-12-8v16zM12 0l12-8v16z" fill={c} opacity=".8" />
    <circle r="13" fill={c} />
    <path d="M-9-9.500a13 13 0 0118 19C4 4-4-3-9-9.500z" fill="#fff" opacity=".6" />
  </G>
);
const Lolly = ({ c = "#8f35c8", ...p }: P) => (
  <G {...p}>
    <path d="M0 12v34" stroke="#fff" strokeWidth="4" strokeLinecap="round" />
    <circle r="17" fill={c} />
    <path d="M0 0c0-5 7-5 7 1s-10 8-13 1 3-15 11-13" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" />
  </G>
);
const Burst = ({ c = "#ffe25c", ...p }: P) => (
  <G {...p}>
    {Array.from({ length: 12 }, (_, i) => (
      <g key={i} transform={`rotate(${i * 30})`}>
        <path d={`M0-7V-${i % 2 ? 15 : 19}`} stroke={c} strokeWidth="2.600" strokeLinecap="round" />
        <circle cy={i % 2 ? -20 : -25} r="1.900" fill={c} />
      </g>
    ))}
  </G>
);

/** Around the wheel: the four corners of its square are free (320 × 334). */
const CORNERS: Record<Exclude<Deco, "none">, React.ReactNode> = {
  fair: [<AirBalloon key="a" x={20} y={28} k={0.85} />, <Balloon key="b" x={302} y={22} c="#ffb53e" />, <Gift key="c" x={24} y={308} c="#1779ba" />, <Coin key="d" x={300} y={296} k={1.2} />, <Coin key="e" x={282} y={318} k={0.85} />],
  sky: [<Cloud key="a" x={26} y={20} k={0.75} />, <AirBalloon key="b" x={300} y={26} c="#d6246e" k={0.85} />, <Balloon key="c" x={18} y={288} c="#ff9f2e" />, <Balloon key="d" x={40} y={306} c="#2fa84f" k={0.7} />, <Cloud key="e" x={294} y={316} k={0.8} />],
  tet: [<Lantern key="a" x={20} y={38} k={0.9} />, <Lantern key="b" x={300} y={38} k={0.9} />, <Blossom key="c" x={18} y={300} k={1.2} />, <Blossom key="d" x={42} y={320} c="#ff9db4" k={0.9} />, <Blossom key="e" x={302} y={300} c="#ff9db4" k={1.2} />, <Blossom key="f" x={278} y={320} k={0.9} />],
  candy: [<Candy key="a" x={26} y={22} k={0.95} />, <Lolly key="b" x={300} y={22} k={0.85} />, <Lolly key="c" x={20} y={288} c="#d6246e" k={0.85} />, <Candy key="d" x={294} y={308} c="#2bb7a3" k={0.95} />],
  night: [<Burst key="a" x={24} y={26} c="#ff7ac8" />, <Burst key="b" x={298} y={28} />, <Burst key="c" x={22} y={304} c="#6ff0ff" k={0.9} />, <Star key="d" x={300} y={300} />, <Star key="e" x={280} y={320} c="#ff7ac8" k={0.6} />],
};

export function WheelCorners({ deco }: { deco: Deco }) {
  if (deco === "none") return null;
  return (
    <svg viewBox="0 0 320 334" aria-hidden className="pointer-events-none absolute inset-0 mx-auto h-full w-full max-w-[350px] overflow-visible">
      {CORNERS[deco]}
    </svg>
  );
}

const SCENE: Record<Exclude<Deco, "none">, React.ReactNode> = {
  fair: [<AirBalloon key="a" x={70} y={52} />, <Balloon key="b" x={328} y={38} c="#ffb53e" k={0.9} />, <Cloud key="c" x={54} y={196} k={1.6} c="#ffedc4" />, <Cloud key="d" x={384} y={196} k={1.7} c="#ffedc4" />, <Gift key="e" x={96} y={172} k={1.4} c="#1779ba" />, <Gift key="f" x={346} y={170} k={1.5} c="#7b3fc4" />, <Coin key="g" x={136} y={188} k={1.1} />, <Coin key="h" x={302} y={190} />],
  sky: [<Cloud key="a" x={84} y={40} k={1.1} />, <Cloud key="b" x={316} y={32} k={0.8} />, <AirBalloon key="c" x={76} y={110} c="#d6246e" />, <Balloon key="d" x={360} y={108} c="#ff9f2e" k={1.1} />, <Balloon key="e" x={386} y={130} c="#2fa84f" k={0.9} />, <Cloud key="f" x={64} y={200} k={1.7} />, <Cloud key="g" x={380} y={200} k={1.7} />, <Gift key="h" x={116} y={180} k={1.2} />, <Gift key="i" x={322} y={180} k={1.2} c="#6a3fc4" />],
  tet: [<Lantern key="a" x={68} y={46} k={1.15} />, <Lantern key="b" x={328} y={40} k={0.95} />, <Blossom key="c" x={58} y={150} k={1.5} />, <Blossom key="d" x={88} y={176} c="#ff9db4" k={1.2} />, <Blossom key="e" x={382} y={146} c="#ff9db4" k={1.5} />, <Blossom key="f" x={356} y={176} k={1.2} />, <Coin key="g" x={128} y={192} k={1.2} />, <Coin key="h" x={316} y={194} k={1.2} />],
  candy: [<Lolly key="a" x={72} y={48} k={1.2} />, <Candy key="b" x={320} y={34} k={1.1} c="#2bb7a3" />, <Candy key="c" x={66} y={158} k={1.3} />, <Lolly key="d" x={380} y={118} c="#d6246e" k={1.3} />, <Gift key="e" x={112} y={182} k={1.3} c="#8f35c8" />, <Gift key="f" x={328} y={184} k={1.2} c="#d6246e" />],
  night: [<Burst key="a" x={80} y={54} k={1.4} c="#ff7ac8" />, <Burst key="b" x={320} y={42} k={1.1} />, <Burst key="c" x={374} y={120} k={1.2} c="#6ff0ff" />, <Star key="d" x={60} y={136} />, <Star key="e" x={146} y={28} k={0.6} c="#6ff0ff" />, <Gift key="f" x={98} y={180} k={1.4} c="#e01e79" />, <Gift key="g" x={340} y={182} k={1.3} c="#37d5f0" />],
};

/** The picture at the top of the prize card: half a wheel, presents, and the name of the prize on a plate. */
export function PrizeScene({ look, children }: { look: WheelStyle; children: React.ReactNode }) {
  const { slices, rim } = look.disc;
  const at = (deg: number): [number, number] => [220 + 148 * Math.cos((deg * Math.PI) / 180), 216 - 148 * Math.sin((deg * Math.PI) / 180)];
  return (
    <div className="relative flex min-h-[210px] items-center justify-center overflow-hidden" style={{ background: look.banner }}>
      <svg viewBox="0 0 440 210" preserveAspectRatio="xMidYMax slice" aria-hidden className="absolute inset-0 h-full w-full">
        <circle cx="220" cy="216" r="162" fill={rim} />
        {Array.from({ length: 6 }, (_, i) => {
          const [x, y] = at(i * 30);
          const [u, v] = at(i * 30 + 30);
          return <path key={i} d={`M220 216L${x} ${y}A148 148 0 0 0 ${u} ${v}Z`} fill={slices[i % slices.length].fill} stroke="#fff" strokeWidth="3" />;
        })}
        {look.deco !== "none" && SCENE[look.deco]}
      </svg>
      <div className="relative mx-auto my-12 w-[74%] -rotate-2 px-4 py-4 text-center shadow-[0_14px_30px_-12px_rgba(0,0,0,0.6)]" style={{ background: look.plate, color: look.plateInk, borderRadius: look.deco === "fair" ? 6 : 22 }}>
        {children}
      </div>
    </div>
  );
}

const PAPER = ["#ff5a5f", "#ffd93b", "#2fa84f", "#3f9fe8", "#b04fe0", "#ff9f2e"];

/** A short shower of paper when something is won; nothing for people who asked for less motion. */
export function Confetti() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const all = Array.from({ length: 46 }, (_, i) => {
      const bit = document.createElement("i");
      Object.assign(bit.style, { position: "absolute", left: `${Math.random() * 100}%`, top: "-16px", width: "8px", height: `${8 + (i % 3) * 4}px`, background: PAPER[i % PAPER.length], borderRadius: i % 4 ? "1px" : "50%" });
      el.append(bit);
      const move = bit.animate([{ transform: "translate(0,0) rotate(0)" }, { transform: `translate(${Math.random() * 120 - 60}px,620px) rotate(${400 + Math.random() * 600}deg)`, opacity: 0.2 }], { duration: 1900 + Math.random() * 1500, delay: Math.random() * 500, easing: "cubic-bezier(.2,.5,.6,1)", fill: "both" });
      move.onfinish = () => bit.remove();
      return move;
    });
    return () => {
      all.forEach((m) => m.cancel());
      el.replaceChildren();
    };
  }, []);
  return <div ref={box} aria-hidden className="pointer-events-none absolute inset-0 z-10 overflow-hidden" />;
}

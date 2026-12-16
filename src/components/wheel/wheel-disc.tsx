"use client";

import { forwardRef } from "react";

const COLORS = ["#624f89", "#e8d3a6", "#8b76b9", "#f6f1ff", "#40325c", "#b08a3e"];
const LIGHT = new Set(["#e8d3a6", "#f6f1ff"]);
const R = 150;
const at = (deg: number, r: number): [string, string] => [(160 + r * Math.sin((deg * Math.PI) / 180)).toFixed(2), (160 - r * Math.cos((deg * Math.PI) / 180)).toFixed(2)];

/** Breaks a prize name into short lines that fit a slice. */
function lines(name: string) {
  const out = [""];
  for (const w of name.replace(/ (?=[€₫%])/g, "\u00a0").split(" ")) {
    const last = out[out.length - 1];
    if (`${last} ${w}`.trim().length > 11) out.push(w);
    else out[out.length - 1] = `${last} ${w}`.trim();
  }
  return out.filter(Boolean).slice(0, 4);
}

export interface DiscTheme {
  slices: { fill: string; text: string }[];
  rim: string;
}
const OWN: DiscTheme = { slices: COLORS.map((fill) => ({ fill, text: LIGHT.has(fill) ? "#2f2544" : "#fff" })), rim: "#b08a3e" };

/** The wheel itself: equal slices, the pointer at the top. The ref is the part that turns. */
export const WheelDisc = forwardRef<SVGGElement, { names: string[]; label: string; /** A salon's own colours; without them VaraaAi's. */ theme?: DiscTheme }>(function WheelDisc({ names, label, theme }, ref) {
  const n = Math.max(names.length, 1);
  const { slices, rim } = theme ?? OWN;
  return (
    <svg viewBox="0 0 320 334" role="img" aria-label={label} className="mx-auto block w-full max-w-[330px]">
      <g ref={ref} style={{ transformOrigin: "160px 160px" }}>
        <circle cx="160" cy="160" r="158" fill={rim} />
        {n < 2 && <circle cx="160" cy="160" r={R} fill={slices[0].fill} />}
        {names.map((name, j) => {
          const [x, y] = at((j * 360) / n, R);
          const [u, v] = at(((j + 1) * 360) / n, R);
          // The last slice must not have the first one's colour next to it.
          const color = slices[n % slices.length === 1 && j === n - 1 ? Math.min(1, slices.length - 1) : j % slices.length];
          return (
            <g key={j}>
              {n > 1 && <path d={`M160 160L${x} ${y}A${R} ${R} 0 0 1 ${u} ${v}Z`} fill={color.fill} stroke={rim} strokeWidth="1.5" />}
              <g transform={`rotate(${((j + 0.5) * 360) / n} 160 160)`}>
                <text x="160" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={color.text}>
                  {lines(name).map((line, q) => (
                    <tspan key={q} x="160" dy={q ? 14.5 : 0}>
                      {line}
                    </tspan>
                  ))}
                </text>
              </g>
            </g>
          );
        })}
        {Array.from({ length: 24 }, (_, q) => {
          const [x, y] = at(q * 15, 154);
          return <circle key={q} cx={x} cy={y} r="2.2" fill="#fff" />;
        })}
      </g>
      <circle cx="160" cy="160" r="27" fill="#fff" />
      <circle cx="160" cy="160" r="21" fill={slices[0].fill} />
      {/* VaraaAi's V, or a star on a salon's wheel. */}
      {theme ? (
        <path d="M160 148l3.6 7.6 8.4 1-6.2 5.8 1.6 8.3-7.4-4.1-7.4 4.1 1.6-8.3-6.2-5.8 8.4-1z" fill={slices[0].text} />
      ) : (
        <path d="M151 151l9 19 9-19" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
      <path d="M144 0h32l-16 30z" fill="#fff" stroke="#2f2544" strokeWidth="2" />
    </svg>
  );
});

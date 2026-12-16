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

/** The wheel itself: equal slices, the pointer at the top. The ref is the part that turns. */
export const WheelDisc = forwardRef<SVGGElement, { names: string[]; label: string }>(function WheelDisc({ names, label }, ref) {
  const n = Math.max(names.length, 1);
  return (
    <svg viewBox="0 0 320 334" role="img" aria-label={label} className="mx-auto block w-full max-w-[330px]">
      <g ref={ref} style={{ transformOrigin: "160px 160px" }}>
        <circle cx="160" cy="160" r="158" fill="#b08a3e" />
        {n < 2 && <circle cx="160" cy="160" r={R} fill={COLORS[0]} />}
        {names.map((name, j) => {
          const [x, y] = at((j * 360) / n, R);
          const [u, v] = at(((j + 1) * 360) / n, R);
          // The last slice must not have the first one's colour next to it.
          const color = n % COLORS.length === 1 && j === n - 1 ? COLORS[2] : COLORS[j % COLORS.length];
          return (
            <g key={j}>
              {n > 1 && <path d={`M160 160L${x} ${y}A${R} ${R} 0 0 1 ${u} ${v}Z`} fill={color} stroke="#b08a3e" strokeWidth="1.5" />}
              <g transform={`rotate(${((j + 0.5) * 360) / n} 160 160)`}>
                <text x="160" y="40" textAnchor="middle" fontSize="12.5" fontWeight="700" fill={LIGHT.has(color) ? "#2f2544" : "#fff"}>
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
      <circle cx="160" cy="160" r="21" fill="#624f89" />
      <path d="M151 151l9 19 9-19" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M144 0h32l-16 30z" fill="#fff" stroke="#2f2544" strokeWidth="2" />
    </svg>
  );
});

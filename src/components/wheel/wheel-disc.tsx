"use client";

import { forwardRef } from "react";
import { WHEEL_STYLES, type DiscTheme } from "@/lib/wheel/styles";

export type { DiscTheme };

const OWN: DiscTheme = WHEEL_STYLES.royal.disc;
const R = 150;
const at = (deg: number, r: number): [string, string] => [(160 + r * Math.sin((deg * Math.PI) / 180)).toFixed(2), (160 - r * Math.cos((deg * Math.PI) / 180)).toFixed(2)];

/** Breaks a prize name into short lines that fit a slice. */
function lines(name: string) {
  const out = [""];
  for (const w of name.replace(/ (?=[€₫%])/g, " ").split(" ")) {
    const last = out[out.length - 1];
    if (`${last} ${w}`.trim().length > 11) out.push(w);
    else out[out.length - 1] = `${last} ${w}`.trim();
  }
  return out.filter(Boolean).slice(0, 4);
}

interface Props {
  names: string[];
  label: string;
  /** A salon's own colours or the look the admin chose; without them VaraaAi's purple and gold. */
  theme?: DiscTheme;
  /** Word on the middle button, when the arrow sits there. */
  hubText?: string;
  /** Pressing the middle of the wheel; the button under the wheel does the same. */
  onHub?: () => void;
}

export const WheelDisc = forwardRef<SVGGElement, Props>(function WheelDisc({ names, label, theme = OWN, hubText = "", onHub }, ref) {
  const n = Math.max(names.length, 1);
  const { slices, rim, bulbs = ["#fff"], pointer = "top", logo } = theme;
  const hub = theme.hub ?? slices[0];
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
              {n > 1 && <path d={`M160 160L${x} ${y}A${R} ${R} 0 0 1 ${u} ${v}Z`} fill={color.fill} stroke={pointer === "hub" ? "#fff" : rim} strokeWidth={pointer === "hub" ? 3 : 1.5} />}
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
          return <circle key={q} cx={x} cy={y} r={bulbs.length > 1 ? 2.8 : 2.2} fill={bulbs[q % bulbs.length]} />;
        })}
      </g>
      {pointer === "hub" ? (
        <g onClick={onHub} style={onHub ? { cursor: "pointer" } : undefined}>
          <path d="M160 102l17 32h-34z" fill={hub.fill} stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="160" cy="160" r="34" fill={hub.fill} stroke="#fff" strokeWidth="4" />
          <text x="160" y={165} textAnchor="middle" fontSize={hubText.length > 6 ? 10 : 15} fontWeight="800" fill={hub.text}>
            {hubText}
          </text>
        </g>
      ) : (
        <>
          <circle cx="160" cy="160" r="27" fill="#fff" />
          <circle cx="160" cy="160" r="21" fill={hub.fill} />
          {/* VaraaAi's V, or a star on a salon's wheel. */}
          {logo ? (
            <path d="M151 151l9 19 9-19" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <path d="M160 148l3.6 7.6 8.4 1-6.2 5.8 1.6 8.3-7.4-4.1-7.4 4.1 1.6-8.3-6.2-5.8 8.4-1z" fill={hub.text} />
          )}
          <path d="M144 0h32l-16 30z" fill="#fff" stroke="#2f2544" strokeWidth="2" />
        </>
      )}
    </svg>
  );
});

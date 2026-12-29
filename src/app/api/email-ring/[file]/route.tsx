import { readFile } from "fs/promises";
import path from "path";
import { ImageResponse } from "next/og";
import { NextResponse } from "next/server";
import { RING_BG, RING_LABEL } from "@/lib/email/loyalty-ring";

/** The ticket ring of the member-card page (TicketRing in
 * src/components/loyalty-member-card.tsx) as a picture for emails, which can't
 * show SVG: "/api/email-ring/3-10-vi.png" is 3 tickets out of 10. Only the
 * numbers are in the URL, nothing about the customer. */

const K = 2; // drawn at twice the size it is shown at, for phone screens
const SIZE = 280 * K;
const R = 90 * K;
const SLOT_R = 121 * K;
const SLOT = 36 * K;
const MAX_SLOTS = 12;
const FONT = "Be Vietnam Pro";

let fonts: Promise<{ name: string; data: Buffer; weight: 600 | 700; style: "normal" }[]> | null = null;
const loadFonts = () =>
  (fonts ??= Promise.all(
    ([["SemiBold", 600], ["Bold", 700]] as const).map(async ([file, weight]) => ({
      name: FONT,
      data: await readFile(path.join(process.cwd(), "public", "fonts", `BeVietnamPro-${file}.ttf`)),
      weight,
      style: "normal" as const,
    }))
  ).catch((err) => {
    fonts = null;
    throw err;
  }));

// The same few pictures are asked for again and again.
const cache = new Map<string, Uint8Array<ArrayBuffer>>();

async function draw(points: number, total: number, label: string) {
  const share = points / total;
  const c = 2 * Math.PI * R;
  const slots = total <= MAX_SLOTS ? total : 0;
  const image = new ImageResponse(
    (
      <div style={{ width: SIZE, height: SIZE, display: "flex", position: "relative", background: RING_BG, fontFamily: FONT }}>
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} style={{ position: "absolute", left: 0, top: 0 }}>
          <defs>
            <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#d9b25c" />
              <stop offset="1" stopColor="#a7792b" />
            </linearGradient>
          </defs>
          <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" stroke="#ead9f0" strokeWidth={10 * K} />
          {points > 0 && (
            <circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={R}
              fill="none"
              stroke="url(#gold)"
              strokeWidth={10 * K}
              strokeLinecap="round"
              strokeDasharray={`${c * share} ${c}`}
              transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
            />
          )}
        </svg>
        {Array.from({ length: slots }, (_, i) => {
          const angle = (i / slots) * 2 * Math.PI - Math.PI / 2;
          const filled = i < points;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: SIZE / 2 + SLOT_R * Math.cos(angle) - SLOT / 2,
                top: SIZE / 2 + SLOT_R * Math.sin(angle) - SLOT / 2,
                width: SLOT,
                height: SLOT,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: 12 * K,
                fontSize: 12 * K,
                fontWeight: 600,
                color: "#94789f",
                ...(filled ? { background: "linear-gradient(135deg, #c2378f, #8e2a8a)" } : { background: "#ffffff", border: `${2 * K}px dashed #cdb6d8` }),
              }}
            >
              {filled ? (
                <svg width={18 * K} height={18 * K} viewBox="0 0 24 24" fill="none" stroke="#fde68a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
                  <path d="M13 5v2" />
                  <path d="M13 17v2" />
                  <path d="M13 11v2" />
                </svg>
              ) : (
                String(i + 1)
              )}
            </div>
          );
        })}
        <div style={{ position: "absolute", left: 0, top: 0, width: SIZE, height: SIZE, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div style={{ display: "flex", alignItems: "baseline", color: "#3d2742", fontWeight: 700 }}>
            <span style={{ fontSize: 46 * K, lineHeight: 1.1 }}>{String(Math.round(share * 100))}</span>
            <span style={{ fontSize: 23 * K }}>%</span>
          </div>
          <div style={{ display: "flex", marginTop: 4 * K, fontSize: 11 * K, fontWeight: 700, letterSpacing: 2 * K, color: "#7c6a85" }}>
            {`${points} / ${total}${label ? ` ${label}` : ""}`}
          </div>
        </div>
      </div>
    ),
    { width: SIZE, height: SIZE, fonts: await loadFonts() }
  );
  return new Uint8Array(await image.arrayBuffer());
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const m = /^(\d{1,3})-(\d{1,3})-([a-z]{2})\.png$/.exec((await params).file);
  const total = m ? Number(m[2]) : 0;
  if (!m || total < 1 || total > 100 || Number(m[1]) > total) return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 });
  const label = RING_LABEL[m[3]] ?? "";
  const key = `${Number(m[1])}-${total}-${label}`;
  let png = cache.get(key);
  if (!png) {
    png = await draw(Number(m[1]), total, label);
    if (cache.size >= 80) cache.clear();
    cache.set(key, png);
  }
  return new NextResponse(png, {
    headers: {
      "Content-Type": "image/png",
      "Content-Length": String(png.length),
      "Cache-Control": "public, max-age=604800",
      "X-Robots-Tag": "noindex",
    },
  });
}

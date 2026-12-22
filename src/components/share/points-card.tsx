import { giftDesign, giftLocale, type Motif } from "@/lib/share/gift-designs";

// One design, two renderers, like gift-card-design.tsx: the picker in the browser and the PNG made
// by next/og (satori). So: inline styles only, display:flex on every box with children, no hooks.

export const POINTS_CARD_WIDTH = 1200;
export const POINTS_CARD_HEIGHT = 750;

export type PointsCardProps = {
  design: string | null;
  locale: string;
  salon: string;
  amount: string;
  /** What is left, once part of it has been used. */
  left: string | null;
  toName: string;
  fromName: string;
  message: string;
  code: string;
  qr: string | null;
  fontFamily: string;
};

const LABELS = {
  vi: { card: "THẺ QUÀ TẶNG", to: "Tặng", from: "Từ", left: "Còn lại", scan: "Quét mã để đặt lịch và xem số dư" },
  en: { card: "GIFT CARD", to: "To", from: "From", left: "Left on the card", scan: "Scan to book and see the balance" },
  fi: { card: "LAHJAKORTTI", to: "Saaja", from: "Antaja", left: "Jäljellä", scan: "Skannaa koodi: varaa aika ja katso saldo" },
};

// Where the ornaments sit: the corners and edges, clear of the words and the QR panel.
const SPOTS: [number, number, number, number][] = [
  [700, 70, 58, 0], [610, 40, 34, 25], [770, 175, 32, 50], [1150, 50, 44, 15], [1060, 30, 26, 60], [1165, 700, 56, 30],
  [1050, 722, 30, 10], [730, 690, 50, 40], [640, 722, 28, 70], [785, 590, 26, 20], [24, 735, 46, 12], [520, 26, 20, 35], [790, 400, 18, 5], [1180, 380, 22, 45],
];

/** One ornament. A plain function, not a component: satori only takes real SVG elements inside <svg>. */
function mark({ motif, x, y, r, turn, color, mid }: { motif: Motif; x: number; y: number; r: number; turn: number; color: string; mid: string }) {
  const at = `translate(${x} ${y}) rotate(${turn})`;
  if (motif === "flowers" || motif === "blossom") {
    const petals = motif === "flowers" ? 6 : 5;
    return (
      <g transform={at}>
        {Array.from({ length: petals }, (_, i) => (
          <ellipse key={i} cx={0} cy={-r * 0.55} rx={r * (motif === "flowers" ? 0.28 : 0.36)} ry={r * 0.5} fill={color} transform={`rotate(${(360 / petals) * i})`} />
        ))}
        <circle cx={0} cy={0} r={r * 0.2} fill={mid} />
      </g>
    );
  }
  if (motif === "hearts") return <path transform={`translate(${x} ${y}) rotate(${turn / 2 - 15}) scale(${r / 14})`} d="M0 12 C-18 0 -14 -13 -6 -13 C-2 -13 0 -10 0 -8 C0 -10 2 -13 6 -13 C14 -13 18 0 0 12 Z" fill={color} />;
  if (motif === "stars") return <path transform={`translate(${x} ${y}) scale(${r / 14})`} d="M0 -14 L2.4 -2.4 L14 0 L2.4 2.4 L0 14 L-2.4 2.4 L-14 0 L-2.4 -2.4 Z" fill={color} />;
  if (motif === "leaves")
    return (
      <g transform={`translate(${x} ${y}) rotate(${turn * 4 - 60}) scale(${r / 14})`}>
        <path d="M0 18 C-14 6 -10 -12 0 -20 C10 -12 14 6 0 18 Z" fill={color} />
        <path d="M0 24 L0 -14" stroke={mid} strokeWidth={0.9} fill="none" />
      </g>
    );
  if (motif === "snow")
    return (
      <g transform={at}>
        {[0, 60, 120].map((a) => (
          <path key={a} d={`M0 ${-r} L0 ${r} M${-r * 0.25} ${-r * 0.8} L0 ${-r * 0.55} L${r * 0.25} ${-r * 0.8} M${-r * 0.25} ${r * 0.8} L0 ${r * 0.55} L${r * 0.25} ${r * 0.8}`} stroke={color} strokeWidth={Math.max(2, r / 13)} fill="none" transform={`rotate(${a})`} />
        ))}
      </g>
    );
  if (motif === "balloons")
    return (
      <g transform={`translate(${x} ${y}) rotate(${turn / 5 - 5})`}>
        <path d={`M0 ${r * 0.9} C${r * 0.4} ${r * 1.4} ${-r * 0.4} ${r * 1.8} 0 ${r * 2.3}`} stroke={color} strokeWidth={2.5} fill="none" />
        <ellipse cx={0} cy={0} rx={r * 0.72} ry={r * 0.9} fill={color} />
        <ellipse cx={-r * 0.25} cy={-r * 0.35} rx={r * 0.12} ry={r * 0.22} fill="#ffffff" opacity={0.6} />
      </g>
    );
  return (
    <g transform={at}>
      <rect x={-r * 0.5} y={-r * 0.16} width={r} height={r * 0.32} rx={r * 0.1} fill={color} />
      <circle cx={r * 0.7} cy={-r * 0.8} r={r * 0.2} fill={mid} />
      <circle cx={-r * 0.8} cy={r * 0.6} r={r * 0.14} fill={color} />
    </g>
  );
}

export function PointsCard(p: PointsCardProps) {
  const d = giftDesign(p.design);
  const l = giftLocale(p.locale);
  const t = LABELS[l];
  const row = (label: string, value: string) => (
    <div style={{ display: "flex", alignItems: "baseline", marginTop: 6 }}>
      <div style={{ display: "flex", fontSize: 22, color: d.soft, width: 100 }}>{label}</div>
      <div style={{ display: "flex", fontSize: 32, fontWeight: 700, color: d.ink, maxWidth: 540, overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{value}</div>
    </div>
  );
  return (
    <div style={{ width: POINTS_CARD_WIDTH, height: POINTS_CARD_HEIGHT, display: "flex", position: "relative", overflow: "hidden", background: `linear-gradient(135deg, ${d.bg[0]} 0%, ${d.bg[1]} 100%)`, color: d.ink, fontFamily: p.fontFamily }}>
      <svg width={POINTS_CARD_WIDTH} height={POINTS_CARD_HEIGHT} viewBox={`0 0 ${POINTS_CARD_WIDTH} ${POINTS_CARD_HEIGHT}`} style={{ position: "absolute", top: 0, left: 0 }}>
        {SPOTS.map(([x, y, r, turn], i) => (
          <g key={i}>{mark({ motif: d.motif, x, y, r, turn, color: d.marks[i % d.marks.length], mid: d.marks[(i + 1) % d.marks.length] })}</g>
        ))}
      </svg>
      <div style={{ position: "absolute", top: 60, left: 70, width: 690, height: 630, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 24, fontWeight: 700, letterSpacing: 3, color: d.ink, maxWidth: 500 }}>{p.salon.toUpperCase()}</div>
          <div style={{ display: "flex", marginTop: 6, fontSize: 20, letterSpacing: 5, color: d.accent, fontWeight: 700 }}>{t.card}</div>
          <div style={{ display: "flex", marginTop: 24, fontSize: 54, fontWeight: 700, lineHeight: 1.12, color: d.ink, maxWidth: 660 }}>{d.title[l]}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 104, fontWeight: 700, lineHeight: 1, color: d.accent }}>{p.amount}</div>
          {p.left ? <div style={{ display: "flex", marginTop: 12, fontSize: 28, fontWeight: 700, color: d.ink }}>{`${t.left}: ${p.left}`}</div> : null}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          {p.message ? <div style={{ display: "flex", marginBottom: 10, fontSize: 25, lineHeight: 1.35, color: d.ink, maxWidth: 640 }}>{`“${p.message}”`}</div> : null}
          {p.toName ? row(t.to, p.toName) : null}
          {p.fromName ? row(t.from, p.fromName) : null}
        </div>
      </div>
      <div style={{ position: "absolute", top: 145, left: 826, width: 310, display: "flex", flexDirection: "column", alignItems: "center", padding: 24, borderRadius: 32, background: "#ffffff" }}>
        {p.qr ? (
          // eslint-disable-next-line @next/next/no-img-element -- a data URL, drawn by satori too
          <img src={p.qr} width={262} height={262} alt="" />
        ) : (
          <div style={{ display: "flex", width: 262, height: 262, borderRadius: 16, alignItems: "center", justifyContent: "center", background: "#eef1f1", color: "#5b6b6c", fontSize: 44, fontWeight: 700 }}>QR</div>
        )}
        <div style={{ display: "flex", marginTop: 14, fontSize: 28, fontWeight: 700, letterSpacing: 2, color: "#1f182d" }}>{p.code}</div>
        <div style={{ display: "flex", marginTop: 10, fontSize: 19, lineHeight: 1.3, textAlign: "center", justifyContent: "center", color: "#4c5a5b" }}>{t.scan}</div>
      </div>
    </div>
  );
}

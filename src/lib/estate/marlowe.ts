import type { Facing, LotKind, ProjectData } from "./types";

/** Marlowe Riverside: the made-up demo project of the Estate portal. Its plan
 * is drawn in code (3 px per metre on a 1600×1000 canvas): three zones of
 * lots around two boulevards, a lake park and the river. */

export const MARLOWE_SLUG = "marlowe-riverside";

export const MARLOWE_DATA: ProjectData = {
  tagline: {
    vi: "Khu đô thị ven sông, sống chậm giữa 86 ha xanh",
    en: "A riverside township, 86 hectares of green living",
    fi: "Joenrantakaupunginosa, 86 hehtaaria vihreää asumista",
  },
  intro: {
    vi: "Marlowe Riverside gồm 3 phân khu biệt thự vườn, nhà phố và shophouse, bao quanh công viên hồ Aurora 6 ha và 1,8 km bờ sông dạo bộ. Đây là dự án mô phỏng để trình diễn hệ thống giỏ hàng và mở bán trực tuyến của VaraaAi Estate.",
    en: "Marlowe Riverside has three zones of garden villas, townhouses and shophouses around the 6-hectare Aurora lake park and 1.8 km of riverside promenade. It is a made-up project that shows the VaraaAi Estate online inventory and launch system.",
    fi: "Marlowe Riversidessa on kolme aluetta: puutarhahuvilat, rivitalot ja liiketalot 6 hehtaarin Aurora-järvipuiston ja 1,8 km:n rantaraitin ympärillä. Hanke on keksitty, ja se esittelee VaraaAi Estaten verkkomyyntijärjestelmää.",
  },
  location: { vi: "Bờ Bắc sông Lam Giang (địa danh mô phỏng)", en: "North bank of the Lam Giang river (fictional)", fi: "Lam Giang -joen pohjoisranta (kuvitteellinen)" },
  developer: "Marlowe Land",
  totalArea: "86 ha",
  handover: { vi: "Quý IV/2027", en: "Q4 2027", fi: "Q4/2027" },
  legal: { vi: "Quy hoạch 1/500, sổ riêng từng nền", en: "1/500 master plan, a title deed per lot", fi: "Asemakaava 1/500, oma lainhuuto joka tontille" },
  zones: [
    {
      key: "OW",
      name: "The Oakwood",
      kind: "VILLA",
      color: "#3f6b4f",
      text: {
        vi: "Biệt thự vườn 240–280 m², sân trước sân sau, nhìn ra vườn Oakwood.",
        en: "Garden villas of 240–280 m² with front and back gardens, facing the Oakwood green.",
        fi: "Puutarhahuvilat 240–280 m², etu- ja takapiha, näkymä Oakwood-puistoon.",
      },
      open: true,
      priceAdjust: 0,
    },
    {
      key: "WP",
      name: "Willow Park",
      kind: "TOWNHOUSE",
      color: "#8a6a3b",
      text: {
        vi: "Nhà phố 120–160 m², đường nội khu 16 m, gần trường học và hồ.",
        en: "Townhouses of 120–160 m² on 16 m inner streets, near the school and the lake.",
        fi: "Rivitalot 120–160 m², 16 m sisäkadut, lähellä koulua ja järveä.",
      },
      open: true,
      priceAdjust: 0,
    },
    {
      key: "HL",
      name: "Harbor Lane",
      kind: "SHOPHOUSE",
      color: "#7a3b52",
      text: {
        vi: "Shophouse 154–198 m² mặt tiền đại lộ Marlowe 34 m, vừa ở vừa kinh doanh.",
        en: "Shophouses of 154–198 m² on the 34 m Marlowe boulevard, to live and do business.",
        fi: "Liiketalot 154–198 m² 34 m Marlowe-bulevardin varrella, asumiseen ja liiketoimintaan.",
      },
      open: false,
      priceAdjust: 0,
    },
  ],
  holdMinutes: 15,
  deposit: { VILLA: 500_000_000, TOWNHOUSE: 200_000_000, SHOPHOUSE: 300_000_000 },
  bank: { bin: "970436", account: "0000000000", holder: "MARLOWE LAND (DEMO)", bankName: "Vietcombank", demo: true },
  discounts: { fast: 8, multi: 2 },
  schedule: [
    { pct: 30, days: 15 },
    { pct: 20, days: 90 },
    { pct: 20, days: 180 },
    { pct: 25, days: 360 },
    { pct: 5, days: -1 },
  ],
  canvas: { w: 1600, h: 1000 },
  amenities: [
    { key: "oakGreen", kind: "park", x: 90, y: 398, w: 640, h: 44 },
    { key: "willowGreen", kind: "sport", x: 870, y: 398, w: 640, h: 44 },
    { key: "school", kind: "school", x: 90, y: 712, w: 300, h: 140 },
    { key: "lake", kind: "lake", x: 430, y: 700, w: 740, h: 160 },
    { key: "club", kind: "club", x: 1210, y: 712, w: 140, h: 140 },
    { key: "mall", kind: "mall", x: 1370, y: 712, w: 140, h: 140 },
    { key: "plaza", kind: "plaza", x: 760, y: 450, w: 100, h: 80 },
  ],
};

type RowSpec = { zone: string; kind: LotKind; f: number; d: number; n: number; pxM: number; m2: number };

const SPECS: Record<string, RowSpec> = {
  OW: { zone: "OW", kind: "VILLA", f: 12, d: 20, n: 8, pxM: 3, m2: 40_000_000 },
  WP: { zone: "WP", kind: "TOWNHOUSE", f: 6, d: 20, n: 16, pxM: 3, m2: 32_000_000 },
  HL: { zone: "HL", kind: "SHOPHOUSE", f: 7, d: 22, n: 14, pxM: 3, m2: 52_000_000 },
};

const BLOCKS: { zone: string; block: string; x: number; y: number; nearPark?: boolean; boulevard?: boolean }[] = [
  { zone: "OW", block: "A", x: 90, y: 80 },
  { zone: "OW", block: "B", x: 430, y: 80 },
  { zone: "OW", block: "C", x: 90, y: 250, nearPark: true },
  { zone: "OW", block: "D", x: 430, y: 250, nearPark: true },
  { zone: "WP", block: "A", x: 870, y: 80 },
  { zone: "WP", block: "B", x: 1210, y: 80 },
  { zone: "WP", block: "C", x: 870, y: 250, nearPark: true },
  { zone: "WP", block: "D", x: 1210, y: 250, nearPark: true },
  { zone: "HL", block: "A", x: 90, y: 540, boulevard: true },
  { zone: "HL", block: "B", x: 430, y: 540, boulevard: true },
  { zone: "HL", block: "C", x: 870, y: 540, boulevard: true },
  { zone: "HL", block: "D", x: 1210, y: 540, boulevard: true },
];

export type PlannedLot = {
  code: string;
  zone: string;
  block: string;
  kind: LotKind;
  shape: string;
  area: number;
  frontage: number;
  depth: number;
  facing: Facing;
  corner: boolean;
  price: bigint;
};

const PREFIX: Record<string, string> = { OW: "OW", WP: "WP", HL: "HL" };

/** Every lot of the plan with its size, facing and list price. */
export function marloweLots(): PlannedLot[] {
  const out: PlannedLot[] = [];
  for (const b of BLOCKS) {
    const s = SPECS[b.zone];
    let num = 1;
    for (const row of [0, 1] as const) {
      let x = b.x;
      const y = b.y + row * s.d * s.pxM;
      for (let i = 0; i < s.n; i++) {
        const corner = i === 0 || i === s.n - 1;
        const f = corner ? s.f + 2 : s.f;
        const w = f * s.pxM;
        const h = s.d * s.pxM;
        const facing: Facing = row === 0 ? "N" : "S";
        let unit = s.m2;
        if (corner) unit *= 1.12;
        if (facing === "S") unit *= 1.03;
        if (b.nearPark) unit *= 1.02;
        if (b.boulevard && row === 0) unit *= 1.06;
        // A little variation along the row, as in a real price list.
        unit *= 1 + (((i * 7 + num * 3) % 5) - 2) * 0.004;
        const area = f * s.d;
        const price = BigInt(Math.round((unit * area) / 10_000_000) * 10_000_000);
        out.push({
          code: `${PREFIX[b.zone]}-${b.block}${String(num).padStart(2, "0")}`,
          zone: b.zone,
          block: `${b.zone}-${b.block}`,
          kind: s.kind,
          shape: `${x},${y},${w},${h}`,
          area,
          frontage: f,
          depth: s.d,
          facing,
          corner,
          price,
        });
        x += w;
        num++;
      }
    }
  }
  return out;
}

const NAMES = [
  "Nguyễn Minh Anh", "Trần Quốc Bảo", "Lê Thu Hà", "Phạm Gia Huy", "Hoàng Ngọc Lan", "Vũ Đức Thịnh", "Đặng Mai Phương",
  "Bùi Thanh Tùng", "Đỗ Khánh Linh", "Ngô Hải Nam", "Dương Bích Ngọc", "Lý Hoàng Long", "Phan Thảo Vy", "Trịnh Công Danh",
];
export const DEMO_SALES = [
  { id: "sales-1", name: "Sales Minh Châu" },
  { id: "sales-2", name: "Sales Quang Vinh" },
  { id: "sales-3", name: "Sales Hồng Nhung" },
];

/** The demo's starting state: about a third sold, some deposits waiting for
 * the accountant, a few holds ticking, and corner lots kept back. */
export function marloweSeedState(code: string, corner: boolean, zone: string, now = Date.now()) {
  // FNV-1a plus a mixer, so neighbouring codes get unrelated states.
  let h = 0x811c9dc5;
  for (const c of code) h = Math.imul(h ^ c.charCodeAt(0), 0x01000193);
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h = (h ^ (h >>> 16)) >>> 0;
  const r = (h % 1000) / 1000;
  const name = NAMES[h % NAMES.length];
  const sales = DEMO_SALES[h % DEMO_SALES.length];
  const phone = `09${String(10_000_000 + (h % 89_999_999)).slice(0, 8)}`;
  const base = { holdUntil: null as Date | null, salesId: null as string | null, salesName: null as string | null, customerName: null as string | null, customerPhone: null as string | null, soldAt: null as Date | null };
  if (zone === "HL") return { ...base, status: "AVAILABLE" };
  if (corner && r < 0.25) return { ...base, status: "LOCKED" };
  if (r < 0.36) return { ...base, status: "SOLD", salesId: sales.id, salesName: sales.name, customerName: name, customerPhone: phone, soldAt: new Date(now - (h % 72) * 3600_000) };
  if (r < 0.4) return { ...base, status: "PENDING", salesId: sales.id, salesName: sales.name, customerName: name, customerPhone: phone, holdUntil: new Date(now + 10 * 60_000) };
  if (r < 0.47) return { ...base, status: "HOLD", salesId: sales.id, salesName: sales.name, customerName: name, customerPhone: phone, holdUntil: new Date(now + (3 + (h % 11)) * 60_000) };
  return { ...base, status: "AVAILABLE" };
}

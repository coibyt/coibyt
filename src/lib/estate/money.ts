import type { LotKind, ProjectData } from "./types";

/** "10.850.000.000" → "10,85 tỷ" style short money for maps and cards. */
export function shortMoney(vnd: number, locale: string) {
  if (vnd >= 1e9) {
    const v = (vnd / 1e9).toLocaleString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US", { maximumFractionDigits: 2 });
    return locale === "vi" ? `${v} tỷ` : `${v} bn ₫`;
  }
  const v = (vnd / 1e6).toLocaleString(locale === "vi" ? "vi-VN" : locale === "fi" ? "fi-FI" : "en-US", { maximumFractionDigits: 0 });
  return locale === "vi" ? `${v} triệu` : `${v} m ₫`;
}

export function fullMoney(vnd: number) {
  return `${Math.round(vnd).toLocaleString("vi-VN")} ₫`;
}

/** Price after the chosen discounts, and the payment rounds of it. */
export function quote(price: number, plan: ProjectData, kind: LotKind, opts: { fast: boolean; multi: boolean }) {
  let pct = 0;
  if (opts.fast) pct += plan.discounts.fast;
  if (opts.multi) pct += plan.discounts.multi;
  const total = Math.round((price * (1 - pct / 100)) / 1_000_000) * 1_000_000;
  const deposit = plan.deposit[kind];
  const rounds = opts.fast
    ? [
        { pct: 95, days: 15, amount: Math.round(total * 0.95) - deposit },
        { pct: 5, days: -1, amount: Math.round(total * 0.05) },
      ]
    : plan.schedule.map((s, i) => ({ pct: s.pct, days: s.days, amount: Math.round((total * s.pct) / 100) - (i === 0 ? deposit : 0) }));
  return { discountPct: pct, total, deposit, rounds };
}

function tlv(id: string, value: string) {
  return `${id}${String(value.length).padStart(2, "0")}${value}`;
}

function crc16(s: string) {
  let crc = 0xffff;
  for (let i = 0; i < s.length; i++) {
    crc ^= s.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) crc = crc & 0x8000 ? ((crc << 1) ^ 0x1021) & 0xffff : (crc << 1) & 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/** The VietQR (NAPAS 247) text for a bank transfer with the amount and the
 * note filled in, which every Vietnamese banking app can scan. */
export function vietQrPayload(bin: string, account: string, amount: number, note: string) {
  const merchant = tlv("00", "A000000727") + tlv("01", tlv("00", bin) + tlv("01", account)) + tlv("02", "QRIBFTTA");
  const clean = note
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^A-Za-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 50);
  const body =
    tlv("00", "01") + tlv("01", "12") + tlv("38", merchant) + tlv("53", "704") + tlv("54", String(Math.round(amount))) + tlv("58", "VN") + tlv("62", tlv("08", clean)) + "6304";
  return body + crc16(body);
}

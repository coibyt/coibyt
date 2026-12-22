/** The looks a points gift card can have (owner, 2026-12-22). Used by the browser (picker) and
 * the server (picture, PDF, email), so nothing here touches either. */

export type Motif = "flowers" | "hearts" | "stars" | "leaves" | "snow" | "balloons" | "confetti" | "blossom";
type Words = { vi: string; en: string; fi: string };
export type GiftDesign = { id: string; name: Words; title: Words; motif: Motif; bg: [string, string]; ink: string; soft: string; accent: string; marks: string[] };

export const GIFT_DESIGNS: GiftDesign[] = [
  { id: "rose", name: { vi: "Hoa hồng", en: "Rose", fi: "Ruusu" }, title: { vi: "Một món quà cho bạn", en: "A gift for you", fi: "Lahja sinulle" }, motif: "flowers", bg: ["#fdf1ee", "#f3cfc9"], ink: "#4a1f33", soft: "#7d4a5c", accent: "#a8395f", marks: ["#e79aa8", "#d8728a", "#f6d9a8"] },
  { id: "gold", name: { vi: "Đêm vàng", en: "Golden night", fi: "Kultainen yö" }, title: { vi: "Dành riêng cho bạn", en: "Especially for you", fi: "Juuri sinulle" }, motif: "stars", bg: ["#1f1830", "#4a3566"], ink: "#ffffff", soft: "#d9cdea", accent: "#f3d9a4", marks: ["#f3d9a4", "#ffffff", "#c9a45c"] },
  { id: "leaves", name: { vi: "Lá xanh", en: "Green leaves", fi: "Vihreät lehdet" }, title: { vi: "Thư giãn nhé", en: "Time to relax", fi: "Hetki sinulle" }, motif: "leaves", bg: ["#f1f6ef", "#cfe0cd"], ink: "#1f3a2c", soft: "#4d6a58", accent: "#2f6b4a", marks: ["#7fae8a", "#4f8a66", "#b9d3a8"] },
  { id: "birthday", name: { vi: "Sinh nhật", en: "Birthday", fi: "Syntymäpäivä" }, title: { vi: "Chúc mừng sinh nhật", en: "Happy birthday", fi: "Hyvää syntymäpäivää" }, motif: "balloons", bg: ["#fff4e4", "#ffd2c2"], ink: "#4b2140", soft: "#7c5068", accent: "#c23b6b", marks: ["#ef7f9b", "#f5b44c", "#7fb7d8", "#9a7fd0"] },
  { id: "love", name: { vi: "Tình yêu", en: "Love", fi: "Rakkaus" }, title: { vi: "Gửi người mình yêu", en: "With all my love", fi: "Rakkaudella" }, motif: "hearts", bg: ["#7a1f3d", "#c4425f"], ink: "#ffffff", soft: "#ffdbe2", accent: "#ffe1b5", marks: ["#ff9db0", "#ffc9d2", "#ffe1b5"] },
  { id: "christmas", name: { vi: "Giáng sinh", en: "Christmas", fi: "Joulu" }, title: { vi: "Giáng sinh an lành", en: "Merry Christmas", fi: "Hyvää joulua" }, motif: "snow", bg: ["#143d33", "#1f6350"], ink: "#ffffff", soft: "#cfe6dc", accent: "#f3d9a4", marks: ["#ffffff", "#cfe6dc", "#f3d9a4"] },
  { id: "newyear", name: { vi: "Năm mới", en: "New Year", fi: "Uusivuosi" }, title: { vi: "Chúc mừng năm mới", en: "Happy New Year", fi: "Hyvää uutta vuotta" }, motif: "confetti", bg: ["#101c3a", "#2c4580"], ink: "#ffffff", soft: "#cdd8f2", accent: "#ffd77a", marks: ["#ffd77a", "#ff9db0", "#8fd3ff", "#ffffff"] },
  { id: "tet", name: { vi: "Tết", en: "Lunar New Year", fi: "Kiinalainen uusivuosi" }, title: { vi: "Mừng xuân mới", en: "Happy Lunar New Year", fi: "Hyvää kuun uuttavuotta" }, motif: "blossom", bg: ["#a3161f", "#d8392f"], ink: "#ffffff", soft: "#ffe0c9", accent: "#ffd77a", marks: ["#ffd77a", "#ffe9b0", "#ffb3a0"] },
  { id: "mother", name: { vi: "Ngày của Mẹ", en: "Mother's Day", fi: "Äitienpäivä" }, title: { vi: "Yêu Mẹ thật nhiều", en: "For a wonderful mum", fi: "Maailman parhaalle äidille" }, motif: "blossom", bg: ["#f6f0fb", "#dccbef"], ink: "#3a2456", soft: "#6b5488", accent: "#7a4bb0", marks: ["#b99adf", "#f0a9c4", "#f6d9a8"] },
  { id: "thanks", name: { vi: "Cảm ơn", en: "Thank you", fi: "Kiitos" }, title: { vi: "Cảm ơn bạn", en: "Thank you", fi: "Kiitos sinulle" }, motif: "leaves", bg: ["#fdf8ec", "#eedcb4"], ink: "#4a3417", soft: "#7a6240", accent: "#96621b", marks: ["#d9b56a", "#b98d3e", "#c9c08a"] },
];

export const giftDesign = (id: string | null | undefined): GiftDesign => GIFT_DESIGNS.find((d) => d.id === id) ?? GIFT_DESIGNS[0];
export const giftLocale = (l: string | null | undefined): "vi" | "en" | "fi" => (l === "vi" || l === "fi" ? l : "en");
export const GIFT_MESSAGE_MAX = 140;
export const GIFT_MAX_SENDS = 5;
/** Codes of points gifts: QUA and 6 or 8 letters and digits. */
export const isGiftCode = (raw: string) => /^QUA[A-Z0-9]{6,8}$/.test(raw);
export const giftPageUrl = (site: string, code: string, locale?: string | null) => `${site}/g/${code}${locale ? `?locale=${locale}` : ""}`;

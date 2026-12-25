// Vietnam: restaurants with FOREIGN food (Italian, Korean, Indian, …) in three cities, not the Asian guide of the other
// countries, so this part has an address of its own, /vietnam/international-restaurants (Region.base).
// Vietnam abolished its districts on 1 July 2025 and drew new wards. People still say and search "Quận 1" or
// "Tay Ho", so the parts of a city are the former districts, and each page names today's wards (vn/wards.json, towns.ts).
// Restaurants' own pictures are not shown for now (owner, 2026-12-25): the data has no `photos`. Adding them is enough to show them.
import type { City } from "./regions";

export const VN_BASE = "/vietnam/international-restaurants";

const plain = (s: string) => s.replace(/đ/g, "d").replace(/Đ/g, "D").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
/** "Quận 1" → "District 1"; "Tây Hồ" → "Tay Ho", as English speakers write it. */
const enName = (name: string) => plain(name).replace(/^Quan (\d+)$/, "District $1");
export const vnSlug = (name: string) => enName(name).toLowerCase().replace(/[^a-z0-9]+/g, "-");

const DISTRICTS: Record<string, string> = {
  "ho-chi-minh-city": "Quận 1|Quận 3|Quận 4|Quận 5|Quận 6|Quận 7|Quận 8|Quận 10|Quận 11|Quận 12|Bình Tân|Bình Thạnh|Gò Vấp|Phú Nhuận|Tân Bình|Tân Phú|Thủ Đức|Bình Chánh|Củ Chi|Cần Giờ|Hóc Môn|Nhà Bè",
  hanoi: "Hoàn Kiếm|Ba Đình|Tây Hồ|Hai Bà Trưng|Đống Đa|Cầu Giấy|Thanh Xuân|Nam Từ Liêm|Bắc Từ Liêm|Hoàng Mai|Long Biên|Hà Đông|Sơn Tây|Thanh Trì|Thường Tín|Phú Xuyên|Thanh Oai|Ứng Hòa|Mỹ Đức|Chương Mỹ|Ba Vì|Phúc Thọ|Thạch Thất|Quốc Oai|Hoài Đức|Đan Phượng|Gia Lâm|Đông Anh|Mê Linh|Sóc Sơn",
  "da-nang": "Hải Châu|Sơn Trà|Ngũ Hành Sơn|Thanh Khê|Cẩm Lệ|Liên Chiểu|Hòa Vang",
};
const city = (slug: string, vi: string, en: string): City => ({
  name: en,
  names: { vi },
  in: {},
  districts: Object.fromEntries(DISTRICTS[slug].split("|").map((d) => [vnSlug(d), { name: { vi: d, en: enName(d) }, in: { vi: `ở ${d}, ${vi}`, en: `in ${enName(d)}, ${en}` } }])),
});
export const VN_CITIES: Record<string, City> = {
  "ho-chi-minh-city": city("ho-chi-minh-city", "TP.HCM", "Ho Chi Minh City"),
  hanoi: city("hanoi", "Hà Nội", "Hanoi"),
  "da-nang": city("da-nang", "Đà Nẵng", "Da Nang"),
};

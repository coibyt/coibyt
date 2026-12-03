// Vietnamese cities with one page per service for the whole city, no areas.
// The salons come from Overture Maps open data (release 2026-11-18, mostly the
// salons' own Facebook pages); made by C:\Hiep\varaaai-seo\overture\vn_merge.py.
import { loadCity } from "./load";
import type { Listing } from "./index";

const daLat = await loadCity("da-lat");
const hoiAn = await loadCity("hoi-an");
const phuQuoc = await loadCity("phu-quoc");
const haLong = await loadCity("ha-long");
const quyNhon = await loadCity("quy-nhon");
const phanThiet = await loadCity("phan-thiet");
const tuyHoa = await loadCity("tuy-hoa");
const thuDauMot = await loadCity("thu-dau-mot");
const longXuyen = await loadCity("long-xuyen");
const myTho = await loadCity("my-tho");
const rachGia = await loadCity("rach-gia");
const caMau = await loadCity("ca-mau");
const vinh = await loadCity("vinh");
const thanhHoa = await loadCity("thanh-hoa");
const thaiNguyen = await loadCity("thai-nguyen");
const bacNinh = await loadCity("bac-ninh");
const namDinh = await loadCity("nam-dinh");
const haiDuong = await loadCity("hai-duong");
const buonMaThuot = await loadCity("buon-ma-thuot");
const pleiku = await loadCity("pleiku");
const diAn = await loadCity("di-an");
const thuanAn = await loadCity("thuan-an");
const tayNinh = await loadCity("tay-ninh");
const thaiBinh = await loadCity("thai-binh");
const ninhBinh = await loadCity("ninh-binh");
const quangNgai = await loadCity("quang-ngai");
const bacGiang = await loadCity("bac-giang");
const vietTri = await loadCity("viet-tri");
const laoCai = await loadCity("lao-cai");
const vinhYen = await loadCity("vinh-yen");
const baoLoc = await loadCity("bao-loc");
const baRia = await loadCity("ba-ria");
const socTrang = await loadCity("soc-trang");
const vinhLong = await loadCity("vinh-long");
const longKhanh = await loadCity("long-khanh");
const phanRang = await loadCity("phan-rang");
const langSon = await loadCity("lang-son");
const benTre = await loadCity("ben-tre");
const caoLanh = await loadCity("cao-lanh");
const haTinh = await loadCity("ha-tinh");

export const ONE_PAGE_VN = ["da-lat", "hoi-an", "phu-quoc", "ha-long", "quy-nhon", "phan-thiet", "tuy-hoa", "thu-dau-mot", "long-xuyen", "my-tho", "rach-gia", "ca-mau", "vinh", "thanh-hoa", "thai-nguyen", "bac-ninh", "nam-dinh", "hai-duong", "buon-ma-thuot", "pleiku", "di-an", "thuan-an", "tay-ninh", "thai-binh", "ninh-binh", "quang-ngai", "bac-giang", "viet-tri", "lao-cai", "vinh-yen", "bao-loc", "ba-ria", "soc-trang", "vinh-long", "long-khanh", "phan-rang", "lang-son", "ben-tre", "cao-lanh", "ha-tinh"] as const;
export type OnePageVn = (typeof ONE_PAGE_VN)[number];

export const VN_CITIES: Record<OnePageVn, { vi: string; en: string; center: [number, number]; match: RegExp; listings: Listing[] }> = {
  "da-lat": { vi: "Đà Lạt", en: "Da Lat", center: [11.9404, 108.4383], match: /[dđ][aà]\s*l[aạ]t/i, listings: daLat },
  "hoi-an": { vi: "Hội An", en: "Hoi An", center: [15.8801, 108.338], match: /h[oộ]i\s*an/i, listings: hoiAn },
  "phu-quoc": { vi: "Phú Quốc", en: "Phu Quoc", center: [10.227, 103.964], match: /ph[uú]\s*qu[oố]c/i, listings: phuQuoc },
  "ha-long": { vi: "Hạ Long", en: "Ha Long", center: [20.9519, 107.08], match: /h[aạ]\s*long/i, listings: haLong },
  "quy-nhon": { vi: "Quy Nhơn", en: "Quy Nhon", center: [13.7765, 109.223], match: /quy\s*nh[oơ]n/i, listings: quyNhon },
  "phan-thiet": { vi: "Phan Thiết", en: "Phan Thiet", center: [10.9289, 108.1021], match: /phan\s*thi[eế]t/i, listings: phanThiet },
  "tuy-hoa": { vi: "Tuy Hòa", en: "Tuy Hoa", center: [13.0955, 109.3209], match: /tuy\s*h[oò]a/i, listings: tuyHoa },
  "thu-dau-mot": { vi: "Thủ Dầu Một", en: "Thu Dau Mot", center: [10.9804, 106.6519], match: /th[uủ]\s*d[aầ]u\s*m[oộ]t/i, listings: thuDauMot },
  "long-xuyen": { vi: "Long Xuyên", en: "Long Xuyen", center: [10.3864, 105.4352], match: /long\s*xuy[eê]n/i, listings: longXuyen },
  "my-tho": { vi: "Mỹ Tho", en: "My Tho", center: [10.36, 106.36], match: /m[yỹ]\s*tho/i, listings: myTho },
  "rach-gia": { vi: "Rạch Giá", en: "Rach Gia", center: [10.0125, 105.0809], match: /r[aạ]ch\s*gi[aá]/i, listings: rachGia },
  "ca-mau": { vi: "Cà Mau", en: "Ca Mau", center: [9.1769, 105.1524], match: /c[aà]\s*mau/i, listings: caMau },
  vinh: { vi: "Vinh", en: "Vinh", center: [18.6734, 105.6923], match: /(^|,\s*)(tp\.?\s*)?vinh(?=$|,)/i, listings: vinh },
  "thanh-hoa": { vi: "Thanh Hóa", en: "Thanh Hoa", center: [19.8067, 105.7768], match: /thanh\s*h[oó]a/i, listings: thanhHoa },
  "thai-nguyen": { vi: "Thái Nguyên", en: "Thai Nguyen", center: [21.5942, 105.8482], match: /th[aá]i\s*nguy[eê]n/i, listings: thaiNguyen },
  "bac-ninh": { vi: "Bắc Ninh", en: "Bac Ninh", center: [21.1861, 106.0763], match: /b[aắ]c\s*ninh/i, listings: bacNinh },
  "nam-dinh": { vi: "Nam Định", en: "Nam Dinh", center: [20.42, 106.1683], match: /nam\s*[dđ][iị]nh/i, listings: namDinh },
  "hai-duong": { vi: "Hải Dương", en: "Hai Duong", center: [20.94, 106.333], match: /h[aả]i\s*d[uư][oơ]ng/i, listings: haiDuong },
  "buon-ma-thuot": { vi: "Buôn Ma Thuột", en: "Buon Ma Thuot", center: [12.6667, 108.05], match: /bu[oô]n\s*ma\s*thu[oộ]t/i, listings: buonMaThuot },
  pleiku: { vi: "Pleiku", en: "Pleiku", center: [13.9833, 108.0], match: /pleiku/i, listings: pleiku },
  "di-an": { vi: "Dĩ An", en: "Di An", center: [10.9068, 106.769], match: /(^|[\s,])d[iĩ]\s*an(?=$|[\s,])/i, listings: diAn },
  "thuan-an": { vi: "Thuận An", en: "Thuan An", center: [10.924, 106.711], match: /thu[aậ]n\s*an/i, listings: thuanAn },
  "tay-ninh": { vi: "Tây Ninh", en: "Tay Ninh", center: [11.31, 106.098], match: /t[aâ]y\s*ninh/i, listings: tayNinh },
  "thai-binh": { vi: "Thái Bình", en: "Thai Binh", center: [20.4463, 106.3366], match: /th[aá]i\s*b[iì]nh/i, listings: thaiBinh },
  "ninh-binh": { vi: "Ninh Bình", en: "Ninh Binh", center: [20.2539, 105.975], match: /ninh\s*b[iì]nh/i, listings: ninhBinh },
  "quang-ngai": { vi: "Quảng Ngãi", en: "Quang Ngai", center: [15.1205, 108.7923], match: /qu[aả]ng\s*ng[aã]i/i, listings: quangNgai },
  "bac-giang": { vi: "Bắc Giang", en: "Bac Giang", center: [21.2731, 106.1946], match: /b[aắ]c\s*giang/i, listings: bacGiang },
  "viet-tri": { vi: "Việt Trì", en: "Viet Tri", center: [21.3227, 105.402], match: /vi[eệ]t\s*tr[iì]/i, listings: vietTri },
  "lao-cai": { vi: "Lào Cai", en: "Lao Cai", center: [22.4856, 103.9707], match: /l[aà]o\s*cai/i, listings: laoCai },
  "vinh-yen": { vi: "Vĩnh Yên", en: "Vinh Yen", center: [21.3089, 105.6049], match: /v[iĩ]nh\s*y[eê]n/i, listings: vinhYen },
  "bao-loc": { vi: "Bảo Lộc", en: "Bao Loc", center: [11.548, 107.807], match: /b[aả]o\s*l[oộ]c/i, listings: baoLoc },
  "ba-ria": { vi: "Bà Rịa", en: "Ba Ria", center: [10.496, 107.168], match: /(^|[\s,])b[aà]\s*r[iị]a(?=$|[\s,])/i, listings: baRia },
  "soc-trang": { vi: "Sóc Trăng", en: "Soc Trang", center: [9.6025, 105.9739], match: /s[oó]c\s*tr[aă]ng/i, listings: socTrang },
  "vinh-long": { vi: "Vĩnh Long", en: "Vinh Long", center: [10.2537, 105.9722], match: /v[iĩ]nh\s*long/i, listings: vinhLong },
  "long-khanh": { vi: "Long Khánh", en: "Long Khanh", center: [10.933, 107.24], match: /long\s*kh[aá]nh/i, listings: longKhanh },
  "phan-rang": { vi: "Phan Rang", en: "Phan Rang", center: [11.567, 108.99], match: /phan\s*rang/i, listings: phanRang },
  "lang-son": { vi: "Lạng Sơn", en: "Lang Son", center: [21.853, 106.761], match: /l[aạ]ng\s*s[oơ]n/i, listings: langSon },
  "ben-tre": { vi: "Bến Tre", en: "Ben Tre", center: [10.2415, 106.3759], match: /b[eế]n\s*tre/i, listings: benTre },
  "cao-lanh": { vi: "Cao Lãnh", en: "Cao Lanh", center: [10.46, 105.633], match: /cao\s*l[aã]nh/i, listings: caoLanh },
  "ha-tinh": { vi: "Hà Tĩnh", en: "Ha Tinh", center: [18.3428, 105.9057], match: /h[aà]\s*t[iĩ]nh/i, listings: haTinh },
};

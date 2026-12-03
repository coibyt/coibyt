// Vietnamese cities with one page per service for the whole city, no areas.
// The salons come from Overture Maps open data (release 2026-11-18, mostly the
// salons' own Facebook pages); made by C:\Hiep\varaaai-seo\overture\vn_merge.py.
import type { Listing } from "./index";
import daLat from "@/content/listings/da-lat.json";
import hoiAn from "@/content/listings/hoi-an.json";
import phuQuoc from "@/content/listings/phu-quoc.json";
import haLong from "@/content/listings/ha-long.json";
import quyNhon from "@/content/listings/quy-nhon.json";
import phanThiet from "@/content/listings/phan-thiet.json";
import tuyHoa from "@/content/listings/tuy-hoa.json";
import thuDauMot from "@/content/listings/thu-dau-mot.json";
import longXuyen from "@/content/listings/long-xuyen.json";
import myTho from "@/content/listings/my-tho.json";
import rachGia from "@/content/listings/rach-gia.json";
import caMau from "@/content/listings/ca-mau.json";
import vinh from "@/content/listings/vinh.json";
import thanhHoa from "@/content/listings/thanh-hoa.json";
import thaiNguyen from "@/content/listings/thai-nguyen.json";
import bacNinh from "@/content/listings/bac-ninh.json";
import namDinh from "@/content/listings/nam-dinh.json";
import haiDuong from "@/content/listings/hai-duong.json";
import buonMaThuot from "@/content/listings/buon-ma-thuot.json";
import pleiku from "@/content/listings/pleiku.json";
import diAn from "@/content/listings/di-an.json";
import thuanAn from "@/content/listings/thuan-an.json";
import tayNinh from "@/content/listings/tay-ninh.json";
import thaiBinh from "@/content/listings/thai-binh.json";
import ninhBinh from "@/content/listings/ninh-binh.json";
import quangNgai from "@/content/listings/quang-ngai.json";
import bacGiang from "@/content/listings/bac-giang.json";
import vietTri from "@/content/listings/viet-tri.json";
import laoCai from "@/content/listings/lao-cai.json";
import vinhYen from "@/content/listings/vinh-yen.json";
import baoLoc from "@/content/listings/bao-loc.json";
import baRia from "@/content/listings/ba-ria.json";
import socTrang from "@/content/listings/soc-trang.json";
import vinhLong from "@/content/listings/vinh-long.json";
import longKhanh from "@/content/listings/long-khanh.json";
import phanRang from "@/content/listings/phan-rang.json";
import langSon from "@/content/listings/lang-son.json";
import benTre from "@/content/listings/ben-tre.json";
import caoLanh from "@/content/listings/cao-lanh.json";
import haTinh from "@/content/listings/ha-tinh.json";

export const ONE_PAGE_VN = ["da-lat", "hoi-an", "phu-quoc", "ha-long", "quy-nhon", "phan-thiet", "tuy-hoa", "thu-dau-mot", "long-xuyen", "my-tho", "rach-gia", "ca-mau", "vinh", "thanh-hoa", "thai-nguyen", "bac-ninh", "nam-dinh", "hai-duong", "buon-ma-thuot", "pleiku", "di-an", "thuan-an", "tay-ninh", "thai-binh", "ninh-binh", "quang-ngai", "bac-giang", "viet-tri", "lao-cai", "vinh-yen", "bao-loc", "ba-ria", "soc-trang", "vinh-long", "long-khanh", "phan-rang", "lang-son", "ben-tre", "cao-lanh", "ha-tinh"] as const;
export type OnePageVn = (typeof ONE_PAGE_VN)[number];

export const VN_CITIES: Record<OnePageVn, { vi: string; en: string; center: [number, number]; match: RegExp; listings: Listing[] }> = {
  "da-lat": { vi: "Đà Lạt", en: "Da Lat", center: [11.9404, 108.4383], match: /[dđ][aà]\s*l[aạ]t/i, listings: daLat as Listing[] },
  "hoi-an": { vi: "Hội An", en: "Hoi An", center: [15.8801, 108.338], match: /h[oộ]i\s*an/i, listings: hoiAn as Listing[] },
  "phu-quoc": { vi: "Phú Quốc", en: "Phu Quoc", center: [10.227, 103.964], match: /ph[uú]\s*qu[oố]c/i, listings: phuQuoc as Listing[] },
  "ha-long": { vi: "Hạ Long", en: "Ha Long", center: [20.9519, 107.08], match: /h[aạ]\s*long/i, listings: haLong as Listing[] },
  "quy-nhon": { vi: "Quy Nhơn", en: "Quy Nhon", center: [13.7765, 109.223], match: /quy\s*nh[oơ]n/i, listings: quyNhon as Listing[] },
  "phan-thiet": { vi: "Phan Thiết", en: "Phan Thiet", center: [10.9289, 108.1021], match: /phan\s*thi[eế]t/i, listings: phanThiet as Listing[] },
  "tuy-hoa": { vi: "Tuy Hòa", en: "Tuy Hoa", center: [13.0955, 109.3209], match: /tuy\s*h[oò]a/i, listings: tuyHoa as Listing[] },
  "thu-dau-mot": { vi: "Thủ Dầu Một", en: "Thu Dau Mot", center: [10.9804, 106.6519], match: /th[uủ]\s*d[aầ]u\s*m[oộ]t/i, listings: thuDauMot as Listing[] },
  "long-xuyen": { vi: "Long Xuyên", en: "Long Xuyen", center: [10.3864, 105.4352], match: /long\s*xuy[eê]n/i, listings: longXuyen as Listing[] },
  "my-tho": { vi: "Mỹ Tho", en: "My Tho", center: [10.36, 106.36], match: /m[yỹ]\s*tho/i, listings: myTho as Listing[] },
  "rach-gia": { vi: "Rạch Giá", en: "Rach Gia", center: [10.0125, 105.0809], match: /r[aạ]ch\s*gi[aá]/i, listings: rachGia as Listing[] },
  "ca-mau": { vi: "Cà Mau", en: "Ca Mau", center: [9.1769, 105.1524], match: /c[aà]\s*mau/i, listings: caMau as Listing[] },
  vinh: { vi: "Vinh", en: "Vinh", center: [18.6734, 105.6923], match: /(^|,\s*)(tp\.?\s*)?vinh(?=$|,)/i, listings: vinh as Listing[] },
  "thanh-hoa": { vi: "Thanh Hóa", en: "Thanh Hoa", center: [19.8067, 105.7768], match: /thanh\s*h[oó]a/i, listings: thanhHoa as Listing[] },
  "thai-nguyen": { vi: "Thái Nguyên", en: "Thai Nguyen", center: [21.5942, 105.8482], match: /th[aá]i\s*nguy[eê]n/i, listings: thaiNguyen as Listing[] },
  "bac-ninh": { vi: "Bắc Ninh", en: "Bac Ninh", center: [21.1861, 106.0763], match: /b[aắ]c\s*ninh/i, listings: bacNinh as Listing[] },
  "nam-dinh": { vi: "Nam Định", en: "Nam Dinh", center: [20.42, 106.1683], match: /nam\s*[dđ][iị]nh/i, listings: namDinh as Listing[] },
  "hai-duong": { vi: "Hải Dương", en: "Hai Duong", center: [20.94, 106.333], match: /h[aả]i\s*d[uư][oơ]ng/i, listings: haiDuong as Listing[] },
  "buon-ma-thuot": { vi: "Buôn Ma Thuột", en: "Buon Ma Thuot", center: [12.6667, 108.05], match: /bu[oô]n\s*ma\s*thu[oộ]t/i, listings: buonMaThuot as Listing[] },
  pleiku: { vi: "Pleiku", en: "Pleiku", center: [13.9833, 108.0], match: /pleiku/i, listings: pleiku as Listing[] },
  "di-an": { vi: "Dĩ An", en: "Di An", center: [10.9068, 106.769], match: /(^|[\s,])d[iĩ]\s*an(?=$|[\s,])/i, listings: diAn as Listing[] },
  "thuan-an": { vi: "Thuận An", en: "Thuan An", center: [10.924, 106.711], match: /thu[aậ]n\s*an/i, listings: thuanAn as Listing[] },
  "tay-ninh": { vi: "Tây Ninh", en: "Tay Ninh", center: [11.31, 106.098], match: /t[aâ]y\s*ninh/i, listings: tayNinh as Listing[] },
  "thai-binh": { vi: "Thái Bình", en: "Thai Binh", center: [20.4463, 106.3366], match: /th[aá]i\s*b[iì]nh/i, listings: thaiBinh as Listing[] },
  "ninh-binh": { vi: "Ninh Bình", en: "Ninh Binh", center: [20.2539, 105.975], match: /ninh\s*b[iì]nh/i, listings: ninhBinh as Listing[] },
  "quang-ngai": { vi: "Quảng Ngãi", en: "Quang Ngai", center: [15.1205, 108.7923], match: /qu[aả]ng\s*ng[aã]i/i, listings: quangNgai as Listing[] },
  "bac-giang": { vi: "Bắc Giang", en: "Bac Giang", center: [21.2731, 106.1946], match: /b[aắ]c\s*giang/i, listings: bacGiang as Listing[] },
  "viet-tri": { vi: "Việt Trì", en: "Viet Tri", center: [21.3227, 105.402], match: /vi[eệ]t\s*tr[iì]/i, listings: vietTri as Listing[] },
  "lao-cai": { vi: "Lào Cai", en: "Lao Cai", center: [22.4856, 103.9707], match: /l[aà]o\s*cai/i, listings: laoCai as Listing[] },
  "vinh-yen": { vi: "Vĩnh Yên", en: "Vinh Yen", center: [21.3089, 105.6049], match: /v[iĩ]nh\s*y[eê]n/i, listings: vinhYen as Listing[] },
  "bao-loc": { vi: "Bảo Lộc", en: "Bao Loc", center: [11.548, 107.807], match: /b[aả]o\s*l[oộ]c/i, listings: baoLoc as Listing[] },
  "ba-ria": { vi: "Bà Rịa", en: "Ba Ria", center: [10.496, 107.168], match: /(^|[\s,])b[aà]\s*r[iị]a(?=$|[\s,])/i, listings: baRia as Listing[] },
  "soc-trang": { vi: "Sóc Trăng", en: "Soc Trang", center: [9.6025, 105.9739], match: /s[oó]c\s*tr[aă]ng/i, listings: socTrang as Listing[] },
  "vinh-long": { vi: "Vĩnh Long", en: "Vinh Long", center: [10.2537, 105.9722], match: /v[iĩ]nh\s*long/i, listings: vinhLong as Listing[] },
  "long-khanh": { vi: "Long Khánh", en: "Long Khanh", center: [10.933, 107.24], match: /long\s*kh[aá]nh/i, listings: longKhanh as Listing[] },
  "phan-rang": { vi: "Phan Rang", en: "Phan Rang", center: [11.567, 108.99], match: /phan\s*rang/i, listings: phanRang as Listing[] },
  "lang-son": { vi: "Lạng Sơn", en: "Lang Son", center: [21.853, 106.761], match: /l[aạ]ng\s*s[oơ]n/i, listings: langSon as Listing[] },
  "ben-tre": { vi: "Bến Tre", en: "Ben Tre", center: [10.2415, 106.3759], match: /b[eế]n\s*tre/i, listings: benTre as Listing[] },
  "cao-lanh": { vi: "Cao Lãnh", en: "Cao Lanh", center: [10.46, 105.633], match: /cao\s*l[aã]nh/i, listings: caoLanh as Listing[] },
  "ha-tinh": { vi: "Hà Tĩnh", en: "Ha Tinh", center: [18.3428, 105.9057], match: /h[aà]\s*t[iĩ]nh/i, listings: haTinh as Listing[] },
};

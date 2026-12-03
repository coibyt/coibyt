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

export const ONE_PAGE_VN = ["da-lat", "hoi-an", "phu-quoc", "ha-long", "quy-nhon", "phan-thiet", "tuy-hoa", "thu-dau-mot", "long-xuyen", "my-tho", "rach-gia", "ca-mau", "vinh", "thanh-hoa", "thai-nguyen", "bac-ninh", "nam-dinh", "hai-duong", "buon-ma-thuot", "pleiku"] as const;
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
};

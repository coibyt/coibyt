import type { DealType, FirmSettings, Legal, ListingKind, ListingStatus, MemberRole } from "./types";
import { DEFAULT_SETTINGS } from "./types";

/** The sample brokerage anyone can try at /estate/agency/an-cu-realty. Names
 * and phone numbers are made up (the 012x prefix no longer exists in Vietnam). */
export const DEMO_SLUG = "an-cu-realty";
export const DEMO_NAME = "An Cư Realty";
const IMG = (n: number) => `/estate/ancu/${n}.jpg`;
export const DEMO_HERO = IMG(22);
export const DEMO_TEAM_PHOTO = IMG(21);
export const DEMO_AGENT_PHOTO = IMG(20);

export const DEMO_SETTINGS: FirmSettings = {
  ...DEFAULT_SETTINGS,
  hotline: "0123 456 7890",
  zalo: "0123 456 7890",
  address: "88 Nguyễn Thị Thập, P. Tân Phú, Quận 7",
  city: "TP. Hồ Chí Minh",
  tagline: "Nhà phố & căn hộ đã kiểm tra pháp lý",
};

export type DemoMember = { key: string; name: string; phone: string; role: MemberRole; team: string };
export const DEMO_MEMBERS: DemoMember[] = [
  { key: "dir", name: "Trần Minh Quân", phone: "0123 456 7001", role: "DIRECTOR", team: "" },
  { key: "lead", name: "Lê Thu Hà", phone: "0123 456 7002", role: "LEADER", team: "Nam Sài Gòn" },
  { key: "tai", name: "Phạm Văn Tài", phone: "0123 456 7003", role: "SALE", team: "Nam Sài Gòn" },
  { key: "binh", name: "Võ Thanh Bình", phone: "0123 456 7004", role: "SALE", team: "Nam Sài Gòn" },
  { key: "vy", name: "Nguyễn Thảo Vy", phone: "0123 456 7005", role: "SALE", team: "Nam Sài Gòn" },
  { key: "huy", name: "Đặng Quốc Huy", phone: "0123 456 7006", role: "SALE", team: "Nam Sài Gòn" },
];

export type DemoListing = {
  code: string;
  status: ListingStatus;
  deal: DealType;
  kind: ListingKind;
  title: string;
  description: string;
  houseNo: string;
  street: string;
  ward: string;
  district: string;
  area: number;
  floors: number;
  bedrooms: number;
  bathrooms: number;
  facing: string;
  frontage: number | null;
  alley: number | null;
  legal: Legal;
  price: number;
  minPrice: number | null;
  feePct: number;
  owner: string;
  ownerPhone: string;
  source: string;
  /** Days ago it came in, and days since the owner was last called. */
  ago: number;
  checked: number;
  photos: number[];
  featured?: boolean;
};

const T = 1_000_000_000;
const M = 1_000_000;

export const DEMO_LISTINGS: DemoListing[] = [
  { code: "AC101", status: "ACTIVE", deal: "SALE", kind: "HOUSE", title: "Nhà phố 4 tầng hẻm xe hơi, gần Lotte Mart", description: "Nhà xây 2021, kết cấu 1 trệt 3 lầu, sân thượng trồng cây. Hẻm 6 m xe hơi vào tận nhà, khu dân trí cao, gần trường và chợ.\n\nNội thất cơ bản để lại: bếp, tủ âm tường, máy lạnh 4 phòng.", houseNo: "24/7", street: "Nguyễn Thị Thập", ward: "Tân Phú", district: "Quận 7", area: 72, floors: 4, bedrooms: 4, bathrooms: 5, facing: "SE", frontage: 4.5, alley: 6, legal: "SO_HONG", price: 9.8 * T, minPrice: 9.3 * T, feePct: 2, owner: "Chú Hùng", ownerPhone: "0123 456 7101", source: "tai", ago: 12, checked: 2, photos: [0, 9, 10, 11, 15, 23], featured: true },
  { code: "AC102", status: "ACTIVE", deal: "SALE", kind: "APARTMENT", title: "Căn hộ 2PN view sông, tầng cao, full nội thất", description: "Căn góc 2 phòng ngủ, 2 WC, ban công hướng sông. Nội thất cao cấp, chỉ việc dọn vào ở.\n\nTiện ích: hồ bơi, gym, công viên nội khu, an ninh 24/7.", houseNo: "Tháp B, tầng 21", street: "Nguyễn Hữu Thọ", ward: "Tân Hưng", district: "Quận 7", area: 78, floors: 1, bedrooms: 2, bathrooms: 2, facing: "E", frontage: null, alley: null, legal: "SO_HONG", price: 4.6 * T, minPrice: 4.4 * T, feePct: 1.5, owner: "Chị Lan", ownerPhone: "0123 456 7102", source: "binh", ago: 9, checked: 4, photos: [7, 8, 10, 11, 12, 6], featured: true },
  { code: "AC103", status: "DEPOSIT", deal: "SALE", kind: "HOUSE", title: "Nhà mặt tiền kinh doanh 5 tầng, Phú Nhuận", description: "Mặt tiền đường lớn, thích hợp vừa ở vừa kinh doanh hoặc cho thuê văn phòng. Thang máy, tầng trệt trống suốt.", houseNo: "152", street: "Phan Đăng Lưu", ward: "Phường 3", district: "Phú Nhuận", area: 85, floors: 5, bedrooms: 5, bathrooms: 6, facing: "S", frontage: 5, alley: null, legal: "SO_HONG", price: 21.5 * T, minPrice: 20.8 * T, feePct: 1, owner: "Anh Tuấn", ownerPhone: "0123 456 7103", source: "tai", ago: 30, checked: 1, photos: [1, 16, 9, 10, 15], featured: true },
  { code: "AC104", status: "ACTIVE", deal: "SALE", kind: "HOUSE", title: "Nhà phố tân cổ điển 3 tầng, khu phân lô", description: "Khu phân lô đường nội bộ 8 m, cây xanh, có bảo vệ. Nhà thiết kế tân cổ điển, trần cao, 4 phòng ngủ rộng.", houseNo: "Lô C12", street: "Đường số 9", ward: "Bình Trưng Tây", district: "Thủ Đức", area: 100, floors: 3, bedrooms: 4, bathrooms: 4, facing: "N", frontage: 5, alley: 8, legal: "SO_HONG", price: 14.2 * T, minPrice: 13.5 * T, feePct: 2, owner: "Cô Mai", ownerPhone: "0123 456 7104", source: "vy", ago: 20, checked: 6, photos: [2, 9, 11, 12, 10] },
  { code: "AC105", status: "ACTIVE", deal: "SALE", kind: "APARTMENT", title: "Căn hộ 3PN gần trung tâm, có chỗ đậu ô tô", description: "Căn 3 phòng ngủ thoáng 2 mặt, bếp riêng, có 1 chỗ đậu ô tô. Đi bộ ra công viên, 10 phút vào Quận 1.", houseNo: "Block A, tầng 12", street: "Điện Biên Phủ", ward: "Phường 25", district: "Bình Thạnh", area: 105, floors: 1, bedrooms: 3, bathrooms: 2, facing: "SW", frontage: null, alley: null, legal: "SO_HONG", price: 6.9 * T, minPrice: 6.6 * T, feePct: 1.5, owner: "Anh Phong", ownerPhone: "0123 456 7105", source: "binh", ago: 6, checked: 3, photos: [6, 8, 17, 11, 13, 12] },
  { code: "AC106", status: "ACTIVE", deal: "SALE", kind: "HOUSE", title: "Nhà 3 tầng hẻm yên tĩnh, gần chợ Gò Vấp", description: "Nhà mới sơn sửa, hẻm 3 m thông, khu an ninh. Phù hợp gia đình 4–5 người.", houseNo: "45/12", street: "Lê Đức Thọ", ward: "Phường 7", district: "Gò Vấp", area: 48, floors: 3, bedrooms: 3, bathrooms: 3, facing: "W", frontage: 4, alley: 3, legal: "SO_HONG", price: 5.4 * T, minPrice: 5.1 * T, feePct: 2, owner: "Bà Sáu", ownerPhone: "0123 456 7106", source: "tai", ago: 15, checked: 9, photos: [5, 9, 23, 11, 12] },
  { code: "AC107", status: "DEAL", deal: "SALE", kind: "APARTMENT", title: "Studio full nội thất, cho thuê sẵn 12 triệu/tháng", description: "Studio đang có khách thuê dài hạn, thích hợp đầu tư dòng tiền. Bàn giao kèm hợp đồng thuê.", houseNo: "Tầng 8", street: "Nguyễn Văn Linh", ward: "Tân Phong", district: "Quận 7", area: 35, floors: 1, bedrooms: 1, bathrooms: 1, facing: "NE", frontage: null, alley: null, legal: "HDMB", price: 2.35 * T, minPrice: 2.25 * T, feePct: 2, owner: "Chị Ngọc", ownerPhone: "0123 456 7107", source: "vy", ago: 25, checked: 5, photos: [14, 18, 12, 6] },
  { code: "AC108", status: "ACTIVE", deal: "SALE", kind: "HOUSE", title: "Nhà phố hiện đại 4 tầng, có gara ô tô", description: "Thiết kế hiện đại, gara ô tô trong nhà, phòng làm việc, sân thượng. Khu dân cư mới, đường 12 m.", houseNo: "17", street: "Đường số 6", ward: "Phước Long B", district: "Thủ Đức", area: 90, floors: 4, bedrooms: 4, bathrooms: 5, facing: "E", frontage: 5, alley: 12, legal: "SO_HONG", price: 12.9 * T, minPrice: 12.3 * T, feePct: 2, owner: "Anh Khoa", ownerPhone: "0123 456 7108", source: "binh", ago: 4, checked: 1, photos: [3, 16, 9, 10, 19, 15], featured: true },
  { code: "AC109", status: "SOLD", deal: "SALE", kind: "HOUSE", title: "Nhà phố khu compound có bảo vệ", description: "Compound 40 căn, hồ bơi chung, an ninh 2 lớp. Đã bán tháng này.", houseNo: "B07", street: "Nguyễn Văn Hưởng", ward: "Thảo Điền", district: "Thủ Đức", area: 120, floors: 3, bedrooms: 4, bathrooms: 4, facing: "S", frontage: 6, alley: 10, legal: "SO_HONG", price: 32 * T, minPrice: 31 * T, feePct: 1, owner: "Ông Long", ownerPhone: "0123 456 7109", source: "tai", ago: 60, checked: 10, photos: [4, 9, 10, 11] },
  { code: "AC110", status: "ACTIVE", deal: "RENT", kind: "APARTMENT", title: "Cho thuê căn hộ 2PN, có nội thất, view hồ bơi", description: "Cho thuê dài hạn, giá đã gồm phí quản lý. Nhận nhà ngay.", houseNo: "Tháp C, tầng 9", street: "Mai Chí Thọ", ward: "An Phú", district: "Thủ Đức", area: 70, floors: 1, bedrooms: 2, bathrooms: 2, facing: "W", frontage: null, alley: null, legal: "SO_HONG", price: 16 * M, minPrice: 15 * M, feePct: 50, owner: "Chị Hằng", ownerPhone: "0123 456 7110", source: "huy", ago: 3, checked: 0, photos: [6, 8, 11, 13, 10] },
  { code: "AC111", status: "ACTIVE", deal: "SALE", kind: "APARTMENT", title: "Căn hộ 2PN Tân Bình, gần sân bay", description: "Căn 2 phòng ngủ, ban công thoáng, nội thất cơ bản. Gần sân bay, tiện đi lại.", houseNo: "Tầng 14", street: "Cộng Hòa", ward: "Phường 13", district: "Tân Bình", area: 68, floors: 1, bedrooms: 2, bathrooms: 2, facing: "N", frontage: null, alley: null, legal: "SO_HONG", price: 3.9 * T, minPrice: 3.75 * T, feePct: 1.5, owner: "Anh Đạt", ownerPhone: "0123 456 7111", source: "huy", ago: 11, checked: 8, photos: [8, 10, 12, 19, 18] },
  { code: "AC112", status: "ACTIVE", deal: "SALE", kind: "HOUSE", title: "Nhà 2 mặt hẻm, Quận 3, gần Hồ Con Rùa", description: "Nhà cũ 2 tầng, 2 mặt hẻm thoáng, vị trí trung tâm. Thích hợp xây mới.", houseNo: "120/5", street: "Trần Quốc Thảo", ward: "Võ Thị Sáu", district: "Quận 3", area: 56, floors: 2, bedrooms: 3, bathrooms: 2, facing: "SE", frontage: 4.2, alley: 4, legal: "SO_HONG", price: 11.5 * T, minPrice: 11 * T, feePct: 2, owner: "Cô Hoa", ownerPhone: "0123 456 7112", source: "vy", ago: 8, checked: 2, photos: [5, 23, 9, 12] },
  { code: "AC113", status: "PAUSED", deal: "SALE", kind: "HOUSE", title: "Nhà phố Quận 10, chủ tạm ngưng bán", description: "Chủ nhà tạm ngưng bán đến sau Tết.", houseNo: "33", street: "Sư Vạn Hạnh", ward: "Phường 12", district: "Quận 10", area: 60, floors: 4, bedrooms: 4, bathrooms: 4, facing: "W", frontage: 4, alley: 5, legal: "SO_HONG", price: 13 * T, minPrice: null, feePct: 2, owner: "Chú Tư", ownerPhone: "0123 456 7113", source: "binh", ago: 40, checked: 12, photos: [1, 9, 10] },
  { code: "AC114", status: "ACTIVE", deal: "SALE", kind: "APARTMENT", title: "Penthouse thông tầng, sân vườn riêng", description: "Penthouse 2 tầng, sân vườn riêng trên cao, 4 phòng ngủ, view toàn thành phố.", houseNo: "Tầng 35–36", street: "Tôn Đức Thắng", ward: "Bến Nghé", district: "Quận 1", area: 260, floors: 2, bedrooms: 4, bathrooms: 5, facing: "S", frontage: null, alley: null, legal: "SO_HONG", price: 48 * T, minPrice: 46 * T, feePct: 1, owner: "Ông Henry", ownerPhone: "0123 456 7114", source: "tai", ago: 18, checked: 3, photos: [17, 7, 8, 11, 12, 15], featured: true },
  { code: "AC115", status: "ACTIVE", deal: "RENT", kind: "HOUSE", title: "Cho thuê nhà nguyên căn 4 tầng, làm văn phòng", description: "Nhà nguyên căn mặt hẻm lớn, phù hợp làm văn phòng hoặc ở gia đình.", houseNo: "88/2", street: "Nguyễn Văn Trỗi", ward: "Phường 8", district: "Phú Nhuận", area: 64, floors: 4, bedrooms: 5, bathrooms: 4, facing: "N", frontage: 4, alley: 6, legal: "SO_HONG", price: 35 * M, minPrice: 32 * M, feePct: 50, owner: "Chị Thu", ownerPhone: "0123 456 7115", source: "huy", ago: 7, checked: 1, photos: [0, 16, 19, 9] },
  { code: "AC116", status: "ACTIVE", deal: "SALE", kind: "APARTMENT", title: "Căn hộ 1PN + 1, giá tốt cho người mua lần đầu", description: "Căn 1 phòng ngủ thêm 1 phòng làm việc nhỏ, đã có sổ, ngân hàng hỗ trợ vay 70%.", houseNo: "Tầng 6", street: "Phạm Hùng", ward: "Bình Hưng", district: "Bình Chánh", area: 52, floors: 1, bedrooms: 1, bathrooms: 1, facing: "E", frontage: null, alley: null, legal: "SO_HONG", price: 2.2 * T, minPrice: 2.1 * T, feePct: 2, owner: "Anh Nam", ownerPhone: "0123 456 7116", source: "binh", ago: 2, checked: 0, photos: [14, 19, 12, 6] },
  { code: "AC117", status: "STALE", deal: "SALE", kind: "HOUSE", title: "Nhà cấp 4 đất rộng, Nhà Bè", description: "Đất rộng, nhà cấp 4. Lâu chưa liên hệ lại chủ nhà.", houseNo: "Ấp 3", street: "Lê Văn Lương", ward: "Phước Kiển", district: "Nhà Bè", area: 150, floors: 1, bedrooms: 2, bathrooms: 1, facing: "S", frontage: 7, alley: 5, legal: "SO_CHUNG", price: 7.5 * T, minPrice: null, feePct: 2, owner: "Ông Bảy", ownerPhone: "0123 456 7117", source: "vy", ago: 75, checked: 40, photos: [5, 9] },
  { code: "AC118", status: "PENDING", deal: "SALE", kind: "HOUSE", title: "Nhà 3 tầng mới xây, hẻm 5 m, Quận 7", description: "Nhà mới hoàn thiện, chưa ở. Chủ cần bán nhanh.", houseNo: "61/9", street: "Huỳnh Tấn Phát", ward: "Tân Thuận Đông", district: "Quận 7", area: 52, floors: 3, bedrooms: 3, bathrooms: 3, facing: "NE", frontage: 4, alley: 5, legal: "SO_HONG", price: 6.2 * T, minPrice: 5.9 * T, feePct: 2, owner: "Anh Lộc", ownerPhone: "0123 456 7118", source: "tai", ago: 0, checked: 0, photos: [3, 23, 11, 15] },
  { code: "AC119", status: "PENDING", deal: "SALE", kind: "APARTMENT", title: "Căn hộ 2PN đang thế chấp ngân hàng", description: "Sổ đang thế chấp, chủ cần bán để tất toán. Hỗ trợ thủ tục giải chấp.", houseNo: "Tầng 17", street: "Nguyễn Hữu Cảnh", ward: "Phường 22", district: "Bình Thạnh", area: 75, floors: 1, bedrooms: 2, bathrooms: 2, facing: "W", frontage: null, alley: null, legal: "MORTGAGE", price: 5.1 * T, minPrice: 4.9 * T, feePct: 1.5, owner: "Chị Quỳnh", ownerPhone: "0123 456 7119", source: "huy", ago: 0, checked: 0, photos: [7, 8, 13, 12] },
  { code: "AC120", status: "ACTIVE", deal: "SALE", kind: "HOUSE", title: "Nhà phố góc 2 mặt tiền đường nội bộ", description: "Căn góc 2 mặt thoáng, khu phân lô đồng bộ, gần trường quốc tế.", houseNo: "Lô A1", street: "Đường số 12", ward: "Tân Phú", district: "Quận 7", area: 110, floors: 4, bedrooms: 5, bathrooms: 5, facing: "SW", frontage: 8, alley: 12, legal: "SO_HONG", price: 23.5 * T, minPrice: 22.8 * T, feePct: 1.5, owner: "Bà Diệp", ownerPhone: "0123 456 7120", source: "vy", ago: 14, checked: 5, photos: [4, 3, 9, 10, 11, 15] },
];

export type DemoLead = { name: string; phone: string; need: string; listing: string | null; source: "WEB" | "FACEBOOK" | "ZALO" | "REFERRAL"; member: string | null; status: "NEW" | "CALLED" | "VIEWING" | "WON" | "LOST"; minsAgo: number };
export const DEMO_LEADS: DemoLead[] = [
  { name: "Chị Trang", phone: "0123 456 7201", need: "Tìm nhà phố Quận 7 khoảng 10 tỷ, hẻm xe hơi.", listing: "AC101", source: "WEB", member: "vy", status: "NEW", minsAgo: 4 },
  { name: "Anh Minh", phone: "0123 456 7202", need: "Mua căn hộ 2PN để ở, dưới 5 tỷ.", listing: "AC102", source: "FACEBOOK", member: "huy", status: "CALLED", minsAgo: 90 },
  { name: "Cô Liên", phone: "0123 456 7203", need: "Đầu tư studio cho thuê.", listing: "AC107", source: "ZALO", member: "vy", status: "VIEWING", minsAgo: 60 * 26 },
  { name: "Anh Sơn", phone: "0123 456 7204", need: "Nhà mặt tiền kinh doanh Phú Nhuận.", listing: "AC103", source: "REFERRAL", member: "huy", status: "WON", minsAgo: 60 * 24 * 5 },
  { name: "Chị Mỹ", phone: "0123 456 7205", need: "Thuê căn hộ 2PN gần Quận 2.", listing: "AC110", source: "WEB", member: "tai", status: "NEW", minsAgo: 1 },
];

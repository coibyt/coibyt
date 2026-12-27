/** "Sổ tay chủ tiệm" / "The Salon Owner's Notebook" (owner, 2026-12-12; season two from 2026-12-13, episodes 31-50 from 2026-12-14, 51-60 from 2026-12-16, 61-70 from 2026-12-27): short vertical videos that follow one
 * salon owner (chị Thu in Vietnamese, Hanna in English and Finnish) through pricing, pay, bookings, reviews and staff.
 * Seven small standalone courses in the Academy's "owner" tab, numbered 1-70 as one series; every lesson has a wiki article.
 *
 * Videos are made outside this repo (C:\\Users\\thehi\\video-use\\area-videos, so-tay-chu-tiem-NN[-fi|-en]); they are
 * 1080×1920. The characters are illustrative and every figure in them is an example. Finnish and English recordings:
 * dubs.ts. Lesson texts: so-tay-lessons.json (built by hocvien/build.py there). */
import { l3, type Course, type CourseIcon, type L3, type Lesson, type LessonVideo, type QuizQuestion } from "@/lib/academy/types";
import { videoUrl } from "@/lib/media";
import TEXTS from "./so-tay-lessons.json";

/** Vietnamese recordings (slug → [seconds, date]). */
const VIDEOS: Record<string, [number, string]> = {
  "khach-chi-chon-chu-tiem": [74, "2026-12-12"],
  "khach-chi-tin-chu-tiem": [66, "2026-12-12"],
  "mong-bong-loi-tai-ai": [68, "2026-12-12"],
  "tang-gia-lam-nail": [73, "2026-12-12"],
  "loi-nhuan-mot-bo-mong": [64, "2026-12-12"],
  "luong-an-chia-thue-ghe": [69, "2026-12-12"],
  "tiem-vang-tim-tren-google": [62, "2026-12-12"],
  "mat-khach-vi-dat-lich-tin-nhan": [59, "2026-12-12"],
  "dat-coc-giu-lich": [71, "2026-12-12"],
  "tho-gioi-muon-nghi": [59, "2026-12-12"],
  "chia-khach-cho-tho": [57, "2026-12-12"],
  "chu-tiem-giao-viec": [62, "2026-12-12"],
  "khach-noi-lam-tu-nhien": [60, "2026-12-12"],
  "khach-moi-khong-quay-lai": [56, "2026-12-12"],
  "tra-loi-danh-gia-1-sao": [63, "2026-12-12"],
  "vi-sao-bo-mong-gia-khac-nhau": [63, "2026-12-12"],
  "giam-gia-50-co-loi": [59, "2026-12-12"],
  "thang-dong-thang-vang": [60, "2026-12-12"],
  "lam-tho-hay-mo-tiem": [66, "2026-12-12"],
  "nghi-mot-tuan-tiem-van-chay": [58, "2026-12-12"],
  "dang-tin-tuyen-tho-nail": [61, "2026-12-13"],
  "phong-van-tho-nail": [60, "2026-12-13"],
  "tuan-dau-cua-tho-moi": [63, "2026-12-13"],
  "tho-lam-dep-ma-cham": [66, "2026-12-13"],
  "hai-tho-gian-nhau": [61, "2026-12-13"],
  "khach-tre-hen": [66, "2026-12-13"],
  "khach-xin-bot-gia": [63, "2026-12-13"],
  "khach-dua-hinh-mau": [64, "2026-12-13"],
  "mong-co-dau-hieu-la": [67, "2026-12-13"],
  "khach-dan-con-nho": [61, "2026-12-13"],
  "moi-them-dich-vu": [48, "2026-12-14"],
  "the-tich-diem-co-loi": [48, "2026-12-14"],
  "ban-phieu-qua-tang": [49, "2026-12-14"],
  "khach-3-thang-khong-toi": [44, "2026-12-14"],
  "nam-con-so-moi-tuan": [42, "2026-12-14"],
  "chup-anh-mong-dien-thoai": [50, "2026-12-14"],
  "lich-dang-bai-7-ngay": [47, "2026-12-14"],
  "quang-cao-500-nghin": [50, "2026-12-14"],
  "xin-khach-danh-gia": [48, "2026-12-14"],
  "khach-gioi-thieu-ban": [48, "2026-12-14"],
  "tach-tien-tiem-tien-nha": [52, "2026-12-14"],
  "thue-tiem-nail-chuan-bi": [46, "2026-12-14"],
  "tu-son-80-mau": [53, "2026-12-14"],
  "mua-may-gia-re": [47, "2026-12-14"],
  "hop-dong-thue-mat-bang": [50, "2026-12-14"],
  "tiem-moi-mo-ben-canh": [50, "2026-12-14"],
  "them-dich-vu-moi": [49, "2026-12-14"],
  "mo-tiem-thu-hai": [49, "2026-12-14"],
  "chon-nguoi-quan-ly": [50, "2026-12-14"],
  "mot-nam-cua-chi-thu": [50, "2026-12-14"],
  "mo-tiem-can-bao-nhieu-tien": [57, "2026-12-16"],
  "vay-tien-mo-tiem": [51, "2026-12-16"],
  "hun-von-voi-ban": [55, "2026-12-16"],
  "chon-mat-bang-mo-tiem": [57, "2026-12-16"],
  "sang-lai-tiem-cu": [56, "2026-12-16"],
  "sua-tiem-doi-gia": [55, "2026-12-16"],
  "xep-cho-lam-trong-tiem": [51, "2026-12-16"],
  "dat-ten-tiem": [55, "2026-12-16"],
  "gia-tiem-moi": [55, "2026-12-16"],
  "ngay-khai-truong": [55, "2026-12-16"],
  "chu-nail-quan-tho-toc": [57, "2026-12-27"],
  "lam-toc-va-mong-cung-buoi": [60, "2026-12-27"],
  "khach-che-mau-toc": [56, "2026-12-27"],
  "noi-mi-bi-ngua-mat": [56, "2026-12-27"],
  "hoa-hong-ban-san-pham": [60, "2026-12-27"],
  "combo-van-co-loi": [58, "2026-12-27"],
  "nguoi-moi-dung-quay": [58, "2026-12-27"],
  "lan-dau-lam-quan-ly": [59, "2026-12-27"],
  "quy-trinh-mot-trang": [58, "2026-12-27"],
  "vang-mat-xem-gi-moi-toi": [54, "2026-12-27"],
};

const video = (slug: string): LessonVideo => ({
  src: videoUrl(`/academy/${slug}.mp4`),
  poster: `/academy/${slug}.jpg`,
  captions: `/academy/${slug}.vtt`,
  seconds: VIDEOS[slug][0],
  published: VIDEOS[slug][1],
  portrait: { poster: `/academy/${slug}-v.jpg` },
});

/** Ten episodes each, in the order of the story (owner, 2026-12-16: small courses, each with its own price; paid.ts locks
 * the last three of each). [icon, title, body] */
const PARTS: [CourseIcon, L3, L3][] = [
  [
    "trending",
    l3("Giá, lương và lịch hẹn", "Prices, pay and bookings", "Hinnat, palkat ja varaukset"),
    l3(
      "Khách chỉ chọn chủ, tăng giá, tiền lời một bộ móng, lương thợ, đặt cọc và giữ thợ giỏi.",
      "Clients who only want the owner, raising prices, what a set really earns, pay, deposits and keeping a good tech.",
      "Asiakkaat haluavat vain omistajan, hinnankorotus, yhden työn tuotto, palkat, ennakkomaksut ja hyvän tekijän pitäminen."
    ),
  ],
  [
    "heart",
    l3("Khách quay lại, tiệm tự chạy", "Clients come back, the salon runs", "Asiakkaat palaavat, salonki pyörii"),
    l3(
      "Chia khách, giao việc, khách mới, đánh giá 1 sao, giảm giá, tháng vắng và một tuần nghỉ của chủ.",
      "Sharing clients, delegating, new clients, 1-star reviews, discounts, slow months and a week off for the owner.",
      "Asiakkaiden jako, tehtävien siirto, uudet asiakkaat, yhden tähden arviot, alennukset, hiljaiset kuukaudet ja omistajan lomaviikko."
    ),
  ],
  [
    "briefcase",
    l3("Tuyển thợ và chuyện khó xử", "Hiring and awkward moments", "Rekrytointi ja hankalat tilanteet"),
    l3(
      "Đăng tin, phỏng vấn, tuần đầu của thợ mới, thợ giận nhau, khách trễ hẹn, khách xin bớt giá.",
      "Job ads, interviews, a new tech's first week, staff quarrels, late clients and clients who ask for a lower price.",
      "Työpaikkailmoitus, haastattelu, uuden tekijän ensimmäinen viikko, tiimin riidat, myöhästyvät asiakkaat ja tinkiminen."
    ),
  ],
  [
    "megaphone",
    l3("Khách quen và quảng cáo", "Regulars and marketing", "Vakioasiakkaat ja markkinointi"),
    l3(
      "Thẻ tích điểm, phiếu quà, nhắn khách cũ, chụp ảnh móng, lịch đăng bài, quảng cáo và xin đánh giá.",
      "Loyalty cards, gift cards, messages to old clients, nail photos, a posting plan, ads and asking for reviews.",
      "Leimakortti, lahjakortit, viestit vanhoille asiakkaille, kynsikuvat, julkaisuaikataulu, mainokset ja arvioiden pyytäminen."
    ),
  ],
  [
    "receipt",
    l3("Tiền, thuế và lớn thêm", "Money, tax and growing", "Raha, verot ja kasvu"),
    l3(
      "Tách tiền tiệm và tiền nhà, thuế, tủ sơn, máy móc, hợp đồng thuê, tiệm mới bên cạnh, chọn người quản lý.",
      "Salon money and home money, tax, polish stock, machines, the lease, a new salon next door and choosing a manager.",
      "Salongin ja kodin rahat erilleen, verot, lakkavarasto, laitteet, vuokrasopimus, uusi naapurisalonki ja esihenkilön valinta."
    ),
  ],
  [
    "rocket",
    l3("Mở tiệm thứ hai", "Opening a second salon", "Toisen salongin avaaminen"),
    l3(
      "Cần bao nhiêu tiền, vay, hùn vốn, chọn mặt bằng, sang tiệm cũ, sửa tiệm, đặt tên và ngày khai trương.",
      "How much money, a loan, a partner, the place, taking over an old salon, renovation, the name and opening day.",
      "Paljonko rahaa, laina, yhtiökumppani, tila, vanhan salongin osto, remontti, nimi ja avajaispäivä."
    ),
  ],
  [
    "scissors",
    l3("Một tiệm, nhiều nghề", "One salon, many trades", "Yksi salonki, monta alaa"),
    l3(
      "Quản nghề mình không rành, hai thợ cho một khách, khách chê màu tóc, mắt ngứa sau nối mi, hoa hồng, combo và quy trình một trang.",
      "Managing a trade you don't know, two techs for one client, a hated hair colour, itchy eyes after lashes, commission, combos and a one-page guide.",
      "Vieraan alan johtaminen, kaksi tekijää yhdelle asiakkaalle, väärä hiusväri, kutisevat silmät, myyntipalkkio, yhdistelmähinnat ja yhden sivun ohje."
    ),
  ],
];
const PART_SIZE = 10;

export const SO_TAY_COURSES: Course[] = PARTS.map(([icon, title, body], i) => ({
  id: `o-so-tay-${i + 1}`,
  audience: "owner",
  icon,
  standalone: true,
  series: "so-tay",
  title: l3(`Sổ tay chủ tiệm ${i + 1}: ${title.vi}`, `The Salon Owner's Notebook ${i + 1}: ${title.en}`, `Salonkiyrittäjän muistikirja ${i + 1}: ${title.fi}`),
  body: l3(`${body.vi} Nhân vật và con số là ví dụ.`, `${body.en} Characters and figures are examples.`, `${body.fi} Hahmot ja luvut ovat esimerkkejä.`),
}));

interface LessonText {
  slug: string;
  title: L3;
  summary: L3;
  steps: L3[];
  quiz: QuizQuestion[];
}

export const SO_TAY_LESSONS: Lesson[] = (TEXTS as LessonText[]).map((t, i) => ({
  ...t,
  course: `o-so-tay-${Math.floor(i / PART_SIZE) + 1}`,
  video: video(t.slug),
  href: "/business",
  hrefLabel: l3("Mở salon miễn phí trên VaraaAi", "Open your salon on VaraaAi for free", "Avaa salonki VaraaAissa maksutta"),
}));

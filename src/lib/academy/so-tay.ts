/** "Sổ tay chủ tiệm" / "The Salon Owner's Notebook" (owner, 2026-12-12; season two from 2026-12-13, episodes 31-50 from 2026-12-14, 51-60 from 2026-12-16): short vertical videos that follow one
 * salon owner (chị Thu in Vietnamese, Hanna in English and Finnish) through pricing, pay, bookings, reviews and staff.
 * A standalone course in the Academy's "owner" tab, numbered from 1 on its own; every lesson has a wiki article.
 *
 * Videos are made outside this repo (C:\\Users\\thehi\\video-use\\area-videos, so-tay-chu-tiem-NN[-fi|-en]); they are
 * 1080×1920. The characters are illustrative and every figure in them is an example. Finnish and English recordings:
 * dubs.ts. Lesson texts: so-tay-lessons.json (built by hocvien/build.py there). */
import { l3, type Course, type L3, type Lesson, type LessonVideo, type QuizQuestion } from "@/lib/academy/types";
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
};

const video = (slug: string): LessonVideo => ({
  src: videoUrl(`/academy/${slug}.mp4`),
  poster: `/academy/${slug}.jpg`,
  captions: `/academy/${slug}.vtt`,
  seconds: VIDEOS[slug][0],
  published: VIDEOS[slug][1],
  portrait: { poster: `/academy/${slug}-v.jpg` },
});

export const SO_TAY_COURSES: Course[] = [
  {
    id: "o-so-tay",
    audience: "owner",
    icon: "briefcase",
    standalone: true,
    title: l3("Sổ tay chủ tiệm: 60 chuyện chủ salon nào cũng gặp", "The Salon Owner's Notebook: 60 situations every owner meets", "Salonkiyrittäjän muistikirja: 60 tilannetta salongin arjesta"),
    body: l3(
      "Sáu mươi video ngắn kể chuyện một chủ tiệm nail: tăng giá, trả lương, tuyển và giữ thợ, đặt cọc, quảng cáo, thuế, mở tiệm thứ hai. Nhân vật và con số là ví dụ.",
      "Sixty short videos about one nail salon owner: prices, hiring and keeping techs, deposits, ads, taxes, opening a second salon. Characters and figures are examples.",
      "Kuusikymmentä lyhyttä videota kynsisalongin omistajasta: hinnat, palkat, rekrytointi, ennakkomaksut, mainonta, verot ja toisen salongin avaaminen. Hahmot ja luvut ovat esimerkkejä."
    ),
  },
];

interface LessonText {
  slug: string;
  title: L3;
  summary: L3;
  steps: L3[];
  quiz: QuizQuestion[];
}

export const SO_TAY_LESSONS: Lesson[] = (TEXTS as LessonText[]).map((t) => ({
  ...t,
  course: "o-so-tay",
  video: video(t.slug),
  href: "/business",
  hrefLabel: l3("Mở salon miễn phí trên VaraaAi", "Open your salon on VaraaAi for free", "Avaa salonki VaraaAissa maksutta"),
}));

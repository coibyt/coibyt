/** Interface text of /video (vi / en / fi; other languages read English). The videos themselves are in Vietnamese. */
import type { VideoTopic } from "@/lib/video";

type TopicText = Record<VideoTopic, { name: string; lead: string }>;

const vi = {
  nav: "Video hữu ích",
  home: "Trang chủ",
  title: "Video hữu ích",
  metaTitle: "Video hữu ích: làm đẹp, mở tiệm nail, sống xa nhà | VaraaAi",
  metaDescription: "Video tiếng Việt 2–4 phút, nói thẳng vào việc: chọn dịch vụ làm đẹp, mở và chạy tiệm nail, học nghề, ăn uống mua sắm khi sống xa nhà. Miễn phí, có phụ đề.",
  lead: "Mỗi video 2–4 phút, trả lời đúng một câu hỏi. Có phụ đề và lời đọc đầy đủ để xem lại.",
  notice: "",
  count: (n: number) => `${n} video`,
  chapters: "Trong video này",
  transcript: "Lời đọc đầy đủ",
  tools: "Xem thêm trên VaraaAi",
  related: "Video tiếp theo",
  all: "Xem tất cả video",
  jump: (t: string) => `Xem từ phút ${t}`,
  published: "Đăng ngày",
  topics: {
    "lam-dep": { name: "Đi làm đẹp", lead: "Hỏi gì, xem gì trước khi ngồi xuống ghế." },
    "mo-tiem": { name: "Mở tiệm", lead: "Tiền, mặt bằng, giấy tờ và đồ nghề." },
    "kinh-doanh": { name: "Chạy tiệm", lead: "Giữ khách, xếp lịch, sổ sách và quảng bá." },
    "hoc-nghe": { name: "Học nghề", lead: "Cho người mới học và thợ mới đi làm." },
    "xa-nha": { name: "Sống xa nhà", lead: "Đi chợ, đi ăn và mua sắm cho người Việt." },
  } as TopicText,
};

type S = typeof vi;

const en: S = {
  nav: "Useful videos",
  home: "Home",
  title: "Useful videos",
  metaTitle: "Useful videos in Vietnamese: beauty, opening a salon, life abroad | VaraaAi",
  metaDescription: "Short videos in Vietnamese, 2–4 minutes each: choosing beauty services, opening and running a nail salon, learning the trade, and food and shopping abroad.",
  lead: "Each video answers one question in 2–4 minutes, with captions and a full transcript.",
  notice: "These videos are spoken and written in Vietnamese.",
  count: (n) => `${n} videos`,
  chapters: "In this video",
  transcript: "Full transcript",
  tools: "More on VaraaAi",
  related: "Next videos",
  all: "See all videos",
  jump: (t) => `Play from ${t}`,
  published: "Published",
  topics: {
    "lam-dep": { name: "Going to a salon", lead: "What to ask and check before you sit down." },
    "mo-tiem": { name: "Opening a salon", lead: "Money, premises, paperwork and equipment." },
    "kinh-doanh": { name: "Running a salon", lead: "Keeping clients, scheduling, bookkeeping and marketing." },
    "hoc-nghe": { name: "Learning the trade", lead: "For students and new nail technicians." },
    "xa-nha": { name: "Life abroad", lead: "Groceries, eating out and shopping." },
  },
};

const fi: S = {
  nav: "Hyödylliset videot",
  home: "Etusivu",
  title: "Hyödylliset videot",
  metaTitle: "Hyödyllisiä videoita vietnamiksi: kauneus, salongin avaaminen | VaraaAi",
  metaDescription: "Lyhyitä, 2–4 minuutin videoita vietnamiksi: kauneuspalvelun valinta, kynsistudion avaaminen ja pyörittäminen, ammatin opiskelu sekä ruoka ja ostokset ulkomailla.",
  lead: "Jokainen video vastaa yhteen kysymykseen 2–4 minuutissa. Mukana tekstitys ja koko puhe tekstinä.",
  notice: "Videot on puhuttu ja kirjoitettu vietnamiksi.",
  count: (n) => `${n} videota`,
  chapters: "Tällä videolla",
  transcript: "Koko puhe tekstinä",
  tools: "Lisää VaraaAissa",
  related: "Seuraavat videot",
  all: "Näytä kaikki videot",
  jump: (t) => `Katso kohdasta ${t}`,
  published: "Julkaistu",
  topics: {
    "lam-dep": { name: "Kauneushoitoon", lead: "Mitä kysyä ja tarkistaa ennen hoitoa." },
    "mo-tiem": { name: "Salongin avaaminen", lead: "Raha, liiketila, luvat ja välineet." },
    "kinh-doanh": { name: "Salongin arki", lead: "Kanta-asiakkaat, ajanvaraus, kirjanpito ja markkinointi." },
    "hoc-nghe": { name: "Ammatin opiskelu", lead: "Opiskelijoille ja uusille kynsiteknikoille." },
    "xa-nha": { name: "Elämä ulkomailla", lead: "Ruokakaupat, ravintolat ja ostokset." },
  },
};

export const videoStrings = (locale: string): S => (locale === "vi" ? vi : locale === "fi" ? fi : en);

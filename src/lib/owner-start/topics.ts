/** What the daily email to a salon owner can be about. First whatever the
 * salon's profile still misses, then one VaraaAi feature a day, leaving out
 * those the salon already uses. Each topic goes to an owner once
 * (OwnerStartMail). Add a feature here and every salon hears about it. */
import { findLesson, videoFor } from "@/lib/academy";
import { l3, pick, type L3 } from "@/lib/academy/types";
import { CHECK_TARGET, settingsStrings, type ChecklistId } from "@/lib/settings-strings";

export interface SalonState {
  checklist: { id: ChecklistId; done: boolean }[];
  /** Loyalty and marketing are open (profile complete enough). */
  unlocked: boolean;
  /** The website is on the free plan, so Pro features are closed. */
  free: boolean;
  bookings: number;
  website: boolean;
  loyaltyCards: number;
  game: boolean;
  share: boolean;
  aiChat: boolean;
  weeklySchedule: boolean;
  posts: number;
  articles: number;
  offers: number;
  campaigns: number;
  giftCards: number;
  products: number;
  incomeReports: number;
  branches: number;
}

interface Topic {
  id: string;
  /** Academy lesson: its video, and its texts unless `own` is given. */
  lesson?: string;
  /** A longer Academy video for those who want more. */
  more?: string;
  /** Profile items this email helps to fill in. */
  missing?: ChecklistId[];
  own?: { title: L3; summary: L3; steps: L3[] };
  href?: string;
  /** Opens once the profile is complete enough; the email says so until then. */
  gated?: boolean;
  pro?: boolean;
  used?: (s: SalonState) => boolean;
}

/** How to fill in each profile item. */
const FIX: Record<ChecklistId, L3> = {
  logo: l3("Tải logo lên, ảnh vuông là đẹp nhất. Chưa có logo thì dùng ảnh bảng hiệu.", "Upload your logo; a square picture looks best. No logo yet? Use a photo of your sign.", "Lataa logo; neliökuva näyttää parhaalta. Jos logoa ei ole, käytä kuvaa kyltistäsi."),
  cover: l3("Tải một ảnh ngang, sáng, chụp thật tại tiệm. Đây là ảnh khách thấy đầu tiên.", "Upload a bright, wide photo taken in your salon. It is the first thing customers see.", "Lataa valoisa vaakakuva omasta salongistasi. Sen asiakkaat näkevät ensimmäisenä."),
  description: l3("Viết từ 80 ký tự: tiệm chuyên gì, ở gần đâu, có gì khác biệt.", "Write at least 80 characters: what you specialise in, where you are and what makes you different.", "Kirjoita vähintään 80 merkkiä: mihin olet erikoistunut, missä olet ja mikä tekee sinusta erilaisen."),
  location: l3("Nhập địa chỉ và kiểm tra vị trí trên bản đồ, để khách tìm thấy tiệm khi bấm “Gần tôi”.", "Enter the address and check the place on the map, so customers find you with “Near me”.", "Anna osoite ja tarkista sijainti kartalta, jotta asiakkaat löytävät sinut läheltään."),
  categories: l3("Chọn các nhóm dịch vụ tiệm có làm, để tiệm hiện đúng trong kết quả tìm kiếm.", "Choose the kinds of service you offer, so you appear in the right searches.", "Valitse tarjoamasi palveluryhmät, jotta näyt oikeissa hauissa."),
  phone: l3("Điền số khách gọi được trong giờ mở cửa.", "Add a number customers can call during opening hours.", "Lisää numero, johon asiakkaat voivat soittaa aukioloaikoina."),
  social: l3("Dán link website, Facebook, Instagram hoặc TikTok. Chỉ cần một link.", "Paste your website, Facebook, Instagram or TikTok link. One is enough.", "Liitä verkkosivun, Facebookin, Instagramin tai TikTokin linkki. Yksi riittää."),
  policy: l3("Ghi ngắn gọn khách được hủy trước bao lâu và nếu không đến thì sao.", "Say briefly how early customers can cancel and what happens if they don't show up.", "Kerro lyhyesti, milloin ajan voi perua ja mitä tapahtuu, jos asiakas ei saavu."),
  bank: l3("Điền số tài khoản và tên chủ tài khoản, để khách chuyển khoản được.", "Add the account number and the account holder's name, so customers can pay by transfer.", "Lisää tilinumero ja tilin omistajan nimi, jotta asiakkaat voivat maksaa tilisiirrolla."),
  invoice: l3("Điền tên công ty hoặc hộ kinh doanh và mã số thuế. Có đủ thì tiệm mới xuất được hóa đơn.", "Add your business name and business ID. You need both to issue invoices.", "Lisää yrityksen nimi ja Y-tunnus. Molemmat tarvitaan laskujen tekemiseen."),
  hours: l3("Chọn ngày và giờ mở cửa. Chưa có giờ thì khách không thấy giờ trống để đặt.", "Set your days and hours. Without them customers see no free times to book.", "Aseta päivät ja kellonajat. Ilman niitä asiakkaat eivät näe vapaita aikoja."),
  services: l3("Thêm ít nhất một dịch vụ có giá và thời gian làm.", "Add at least one service with its price and duration.", "Lisää vähintään yksi palvelu, sen hinta ja kesto."),
  staff: l3("Thêm người làm dịch vụ. Làm một mình thì thêm chính bạn.", "Add the people who do the work. If you work alone, add yourself.", "Lisää työntekijät. Jos työskentelet yksin, lisää itsesi."),
};

const SETUP: Topic[] = [
  { id: "setup-services", missing: ["services"], lesson: "dich-vu", href: "/business/dashboard/services" },
  { id: "setup-hours", missing: ["hours"], lesson: "gio-mo-cua", href: "/business/dashboard/hours" },
  { id: "setup-staff", missing: ["staff"], lesson: "nhan-vien", href: "/business/dashboard/staff" },
  { id: "setup-profile", missing: ["logo", "cover", "description", "location", "categories"], lesson: "ho-so-salon", href: "/business/dashboard/settings#profile" },
  { id: "setup-contact", missing: ["phone", "social"], lesson: "ho-so-salon", href: "/business/dashboard/settings#contact" },
  { id: "setup-payment", missing: ["policy", "bank", "invoice"], lesson: "thanh-toan-chinh-sach", href: "/business/dashboard/settings#payments" },
];

const FEATURES: Topic[] = [
  { id: "chia-se-link", lesson: "chia-se-link", more: "huong-dan-keo-them-khach" },
  { id: "website-salon", lesson: "website-salon", more: "huong-dan-lam-website-tu-mau", used: (s) => s.website },
  { id: "the-tich-diem", lesson: "the-tich-diem", more: "huong-dan-giu-khach-quay-lai", gated: true, used: (s) => s.loyaltyCards > 0 },
  {
    id: "vong-quay",
    pro: true,
    href: "/business/dashboard/marketing/game",
    used: (s) => s.game,
    own: {
      title: l3("Vòng quay may mắn trên website của tiệm", "A prize wheel on your salon's website", "Onnenpyörä salonkisi verkkosivuille"),
      summary: l3(
        "Khách vào website để lại email, quay một lần và nhận mã quà mang tới tiệm. Bạn có thêm khách mới, còn khách có lý do để ghé.",
        "Visitors leave their email, spin once and get a prize code to bring to the salon. You gain new customers, and they get a reason to come.",
        "Kävijä jättää sähköpostinsa, pyöräyttää kerran ja saa palkintokoodin, jonka hän tuo salonkiin. Sinä saat uusia asiakkaita ja he syyn tulla.",
      ),
      steps: [
        l3("Mở “Mini game quay thưởng” trong trang quản trị. Website của tiệm cần được xuất bản trước.", "Open “Prize wheel” in your dashboard. Your salon's website has to be published first.", "Avaa hallintapaneelista ”Onnenpyörä”. Salongin verkkosivut pitää julkaista ensin."),
        l3("Ở “Quà và tỷ lệ trúng”, chọn quà và tỷ lệ của từng ô. Tổng tỷ lệ phải đúng 100%.", "Choose the prizes and the odds of each slice. The odds must add up to 100%.", "Valitse palkinnot ja kunkin lohkon todennäköisyys. Yhteensä tulee olla 100 %."),
        l3("Bấm “Quay thử” để xem trước, rồi bấm “Bật cho khách”.", "Try a spin yourself, then press “Switch on”.", "Kokeile pyöräytystä itse ja paina sitten ”Kytke päälle”."),
        l3("Khách mang mã tới tiệm thì đánh dấu “Đã dùng” trong danh sách người chơi.", "When a customer brings a code, mark it as used in the list of players.", "Kun asiakas tuo koodin, merkitse se käytetyksi pelaajien luettelossa."),
        l3("Trước khi bật, xem quy định về khuyến mại có quay thưởng. Ở Việt Nam cần đăng ký với Sở Công Thương.", "Before you switch it on, check the rules on prize promotions in your country.", "Tarkista ennen käyttöönottoa maasi säännöt arvontoja sisältävistä kampanjoista."),
      ],
    },
  },
  {
    id: "moi-ban-be",
    pro: true,
    href: "/business/dashboard/marketing/share",
    used: (s) => s.share,
    own: {
      title: l3("Bạn bè giới thiệu: khách cũ mang khách mới tới", "Share with friends: customers bring new customers", "Kutsu ystävä: asiakkaat tuovat uusia asiakkaita"),
      summary: l3(
        "Khách gửi link hoặc mã cho bạn bè. Bạn bè được giảm ngay lần đầu, còn người giới thiệu nhận điểm sau khi bạn bè đã đến làm.",
        "Customers send friends a link or code. Friends get money off their first visit, and the sharer earns points once the friend has been.",
        "Asiakas lähettää ystävälle linkin tai koodin. Ystävä saa alennuksen ensikäynnistä, ja suosittelija saa pisteitä, kun ystävä on käynyt.",
      ),
      steps: [
        l3("Mở “Giới thiệu bạn bè” trong mục Marketing. Website của tiệm cần được xuất bản trước.", "Open “Share with friends” under Marketing. Your salon's website has to be published first.", "Avaa markkinoinnista ”Suosittele ystävälle”. Salongin verkkosivut pitää julkaista ensin."),
        l3("Chọn tổng phần trăm tiệm bỏ ra, chia cho người bạn và người giới thiệu.", "Choose the total percent you give, shared between the friend and the sharer.", "Valitse kokonaisprosentti, joka jaetaan ystävän ja suosittelijan kesken."),
        l3("Chạy thử với email của chính bạn trước, thấy đúng rồi mới bật cho khách.", "Test it with your own email first, then switch it on for customers.", "Testaa ensin omalla sähköpostillasi ja ota sitten käyttöön asiakkaille."),
        l3("Xem ai giới thiệu được nhiều khách nhất ở “Xem thống kê”.", "Press “See the statistics” to find out who brings the most customers.", "Paina ”Katso tilastot” ja näe, kuka tuo eniten asiakkaita."),
      ],
    },
  },
  { id: "nhan-vien", lesson: "nhan-vien" },
  {
    id: "lich-tuan",
    href: "/business/dashboard/schedule",
    used: (s) => s.weeklySchedule,
    own: {
      title: l3("Lịch làm việc tuần: nhân viên tự gửi, bạn chỉ duyệt", "Weekly schedule: staff send it, you approve it", "Viikon työvuorot: työntekijät lähettävät, sinä hyväksyt"),
      summary: l3(
        "Mỗi thứ 2, nhân viên gửi lịch làm việc tuần sau. Bạn duyệt là giờ trống trên trang đặt lịch tự đổi theo, không phải hỏi từng người.",
        "Every Monday your staff send their hours for the next week. Once you approve them, your free times follow, with no need to ask everyone.",
        "Joka maanantai työntekijät lähettävät seuraavan viikon työaikansa. Kun hyväksyt ne, vapaat ajat päivittyvät itsestään.",
      ),
      steps: [
        l3("Mở “Lịch làm việc tuần” và bật “Nhân viên gửi lịch làm việc hằng tuần”.", "Open “Weekly schedule” and turn on “Staff send their schedule every week”.", "Avaa ”Viikon työvuorot” ja ota käyttöön ”Työntekijät lähettävät työvuoronsa viikoittain”."),
        l3("Nhân viên cần có tài khoản đăng nhập. Tạo ở mục “Nhân viên”.", "Each staff member needs a login. Create it under “Staff”.", "Jokainen työntekijä tarvitsee tunnukset. Luo ne työntekijän tiedoissa."),
        l3("Thứ 2 nhân viên nhận thông báo và email; thứ 4 hệ thống nhắc người chưa gửi.", "Staff get a notice and an email on Monday, and a reminder on Wednesday if they haven't answered.", "Työntekijät saavat maanantaina ilmoituksen ja sähköpostin ja keskiviikkona muistutuksen, jos eivät ole vastanneet."),
        l3("Ai giữ lịch cũ thì không cần duyệt. Ai đổi lịch thì chờ bạn duyệt.", "Keeping the same hours needs no approval. New hours wait for you.", "Entiset ajat eivät vaadi hyväksyntää. Uudet ajat odottavat sinua."),
      ],
    },
  },
  { id: "doanh-thu-nhan-vien", lesson: "doanh-thu-nhan-vien", used: (s) => s.incomeReports > 0 },
  { id: "tien-ich-nhom", lesson: "tien-ich-nhom" },
  { id: "lich-hen", lesson: "lich-hen", more: "huong-dan-quan-ly-lich-hen", used: (s) => s.bookings >= 20 },
  { id: "poster-qr", lesson: "poster-qr" },
  { id: "tin-nhan-ai", lesson: "tin-nhan-ai", used: (s) => s.aiChat },
  { id: "danh-gia-google", lesson: "danh-gia-google" },
  { id: "khach-dan-khach", lesson: "khach-dan-khach", gated: true },
  {
    id: "email-cham-soc",
    href: "/business/dashboard/settings#notifications",
    own: {
      title: l3("Email chăm sóc: dặn khách và nhắc đặt lại", "Care emails: advice after the visit and a reminder to rebook", "Hoitosähköpostit: kotihoito-ohjeet ja muistutus uudesta ajasta"),
      summary: l3(
        "Sau khi làm xong, hệ thống gửi khách cách giữ cho bền. Gần tới lúc cần làm lại, khách nhận email nhắc đặt lịch.",
        "After a visit, customers get advice on making the result last. When it's nearly time for the next one, they get a reminder to book.",
        "Käynnin jälkeen asiakas saa ohjeet, joilla tulos kestää. Kun seuraava käynti lähestyy, hän saa muistutuksen varata ajan.",
      ),
      steps: [
        l3("Vào “Cài đặt”, mục “Email và thông báo”, tìm khung “Email chăm sóc khách”.", "Go to Settings, emails and notifications, and find “Customer care emails”.", "Avaa asetuksista sähköpostit ja ilmoitukset ja etsi ”Asiakkaan hoitosähköpostit”."),
        l3("Xem hai công tắc “Dặn khách sau khi làm” và “Nhắc khách đặt lại”.", "Check the two switches: “Aftercare advice” and “Reminder to book again”.", "Tarkista kaksi kytkintä: ”Kotihoito-ohjeet” ja ”Muistutus uudesta ajasta”."),
        l3("Sửa số tuần của từng loại dịch vụ và thêm lời nhắn riêng của tiệm.", "Adjust the weeks for each type of treatment and add your own note.", "Muuta viikkomäärää palvelutyypeittäin ja lisää oma viestisi."),
        l3("Bấm “Gửi thử cho tôi” để xem email khách sẽ nhận.", "Press “Send me a test” to see what customers get.", "Lähetä testi itsellesi ja katso, mitä asiakas saa."),
      ],
    },
  },
  { id: "khach-hang", lesson: "khach-hang" },
  { id: "fanpage", lesson: "fanpage", used: (s) => s.posts > 0 },
  { id: "bang-gia", lesson: "bang-gia" },
  { id: "email-marketing", lesson: "email-marketing", gated: true, pro: true, used: (s) => s.campaigns > 0 },
  { id: "the-qua-tang-salon", lesson: "the-qua-tang-salon", used: (s) => s.giftCards > 0 },
  {
    id: "trang-uu-dai",
    href: "/business/dashboard/offers",
    used: (s) => s.offers > 0,
    own: {
      title: l3("Trang ưu đãi để chạy quảng cáo", "Offer pages for your ads", "Tarjoussivut mainoksillesi"),
      summary: l3(
        "Mỗi trang là một ưu đãi cho một dịch vụ, có đồng hồ đếm ngược và nút đặt lịch. Khách bấm quảng cáo là đặt được ngay.",
        "Each page is one offer on one service, with a countdown and booking on the page. People who tap your ad can book right away.",
        "Jokainen sivu on yksi tarjous yhteen palveluun, laskurilla ja ajanvarauksella. Mainoksesta tuleva voi varata heti.",
      ),
      steps: [
        l3("Mở “Trang ưu đãi” và chọn một mẫu theo ngành.", "Open “Offer pages” and choose a template for your trade.", "Avaa ”Tarjoussivut” ja valitse alasi pohja."),
        l3("Chọn dịch vụ, phần trăm giảm và thời điểm kết thúc.", "Choose the service, the discount and when it ends.", "Valitse palvelu, alennus ja päättymisaika."),
        l3("Bấm “Xem trước”, thấy ổn thì bấm “Xuất bản”.", "Preview it, then press “Publish”.", "Esikatsele ja paina ”Julkaise”."),
        l3("Chép link và dán vào quảng cáo hoặc bài đăng. Trang tự đếm lượt xem và lượt đặt.", "Copy the link into your ad or post. The page counts views and bookings for you.", "Kopioi linkki mainokseen tai julkaisuun. Sivu laskee katselut ja varaukset."),
      ],
    },
  },
  {
    id: "tin-tuc",
    href: "/business/dashboard/news",
    used: (s) => s.articles > 0,
    own: {
      title: l3("Viết bài để khách tìm thấy tiệm trên Google", "Write articles so customers find you on Google", "Kirjoita artikkeleita, niin asiakkaat löytävät sinut Googlesta"),
      summary: l3(
        "Mục “Tin tức” cho bạn đăng bài trên website của tiệm, ví dụ cách giữ móng bền hay bảng giá mùa lễ.",
        "Under “News” you can post articles on your salon's website, for example how to make nails last or holiday prices.",
        "”Ajankohtaista”-osiossa voit julkaista artikkeleita salonkisi sivuilla, vaikka kynsien kestosta tai juhlakauden hinnoista.",
      ),
      steps: [
        l3("Mở “Tin tức” và bấm “Viết bài mới”.", "Open “News” and press “New article”.", "Avaa ”Ajankohtaista” ja paina ”Uusi artikkeli”."),
        l3("Chọn một câu khách hay hỏi làm tiêu đề, rồi trả lời bằng lời của bạn.", "Use a question customers often ask as the title, then answer it in your own words.", "Ota otsikoksi asiakkaiden yleinen kysymys ja vastaa siihen omin sanoin."),
        l3("Thêm ảnh thật của tiệm rồi bấm “Đăng bài”.", "Add your own photos and press “Publish”.", "Lisää omia kuvia ja paina ”Julkaise”."),
      ],
    },
  },
  { id: "thanh-toan-hoa-don", lesson: "thanh-toan-hoa-don" },
  { id: "san-pham-don-hang", lesson: "san-pham-don-hang", more: "huong-dan-ban-hang-kho-doanh-thu", used: (s) => s.products > 0 },
  { id: "kho-hang", lesson: "kho-hang" },
  { id: "cong-tac-vien", lesson: "cong-tac-vien", gated: true, pro: true },
  { id: "mau-lich-hen", lesson: "mau-lich-hen" },
  { id: "xuat-excel", lesson: "xuat-excel" },
  { id: "kiem-tra-salon", lesson: "kiem-tra-salon" },
  { id: "chi-nhanh", lesson: "chi-nhanh", pro: true, used: (s) => s.branches > 1 },
  { id: "tong-quan", lesson: "tong-quan" },
];

const ALL = [...SETUP, ...FEATURES];

/** Every topic this salon still has coming, the next one first. */
export function topicsLeft(s: SalonState, sent: Set<string>): string[] {
  const open = new Set(s.checklist.filter((c) => !c.done).map((c) => c.id));
  const setup = SETUP.filter((t) => !sent.has(t.id) && t.missing!.some((id) => open.has(id)));
  const features = FEATURES.filter((t) => !sent.has(t.id) && !t.used?.(s) && !(t.id === "nhan-vien" && sent.has("setup-staff")));
  return [...setup, ...features].map((t) => t.id);
}

export interface TopicText {
  setup: boolean;
  title: string;
  summary: string;
  /** `title` is set for profile items, empty for plain steps. */
  steps: { title: string; body: string; href: string | null }[];
  video: { slug: string; poster: string; seconds: number } | null;
  more: { slug: string; title: string; seconds: number } | null;
  href: string | null;
  needsPro: boolean;
  needsProfile: boolean;
}

const checkHref = (id: ChecklistId) => (CHECK_TARGET[id].startsWith("#") ? `/business/dashboard/settings${CHECK_TARGET[id]}` : CHECK_TARGET[id]);

export function missingItems(s: Pick<SalonState, "checklist">, locale: string) {
  const labels = settingsStrings(locale).checklist;
  return s.checklist.filter((c) => !c.done).map((c) => ({ id: c.id, label: labels[c.id], href: checkHref(c.id) }));
}

export function topicText(id: string, s: SalonState, locale: string): TopicText | null {
  const topic = ALL.find((t) => t.id === id);
  if (!topic) return null;
  const lesson = topic.lesson ? findLesson(topic.lesson) : undefined;
  const video = lesson && videoFor(lesson, locale);
  const long = topic.more ? findLesson(topic.more) : undefined;
  const longVideo = long && videoFor(long, locale);
  const text = topic.own ?? lesson;
  if (!text) return null;
  const plain = (text.steps ?? []).map((x) => ({ title: "", body: pick(x, locale), href: null }));
  const missing = topic.missing ? missingItems(s, locale).filter((m) => topic.missing!.includes(m.id)) : [];
  return {
    setup: !!topic.missing,
    title: topic.missing ? missing.map((m) => m.label).join(", ") : pick(text.title, locale),
    summary: pick(text.summary, locale),
    // One thing missing: the lesson's own steps say more than one line can.
    steps: missing.length && topic.missing!.length > 1 ? missing.map((m) => ({ title: m.label, body: pick(FIX[m.id], locale), href: m.href })) : plain,
    video: lesson && video ? { slug: lesson.slug, poster: video.poster, seconds: video.seconds } : null,
    more: long && longVideo ? { slug: long.slug, title: pick(long.title, locale), seconds: longVideo.seconds } : null,
    href: topic.href ?? lesson?.href ?? null,
    needsPro: !!topic.pro && s.free,
    needsProfile: !!topic.gated && !s.unlocked,
  };
}

const SETUP_NAMES: Record<string, string> = {
  "setup-services": "Còn thiếu: dịch vụ",
  "setup-hours": "Còn thiếu: giờ mở cửa",
  "setup-staff": "Còn thiếu: nhân viên",
  "setup-profile": "Còn thiếu: ảnh, giới thiệu, địa chỉ",
  "setup-contact": "Còn thiếu: liên hệ",
  "setup-payment": "Còn thiếu: chính sách, thanh toán",
};

/** A topic's name on the admin's pages (Vietnamese only, like the rest there). */
export function topicName(id: string) {
  const topic = ALL.find((t) => t.id === id);
  const lesson = topic?.lesson ? findLesson(topic.lesson) : undefined;
  return SETUP_NAMES[id] ?? topic?.own?.title.vi ?? lesson?.title.vi ?? id;
}

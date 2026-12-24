import { contractPath, FORMS_PATHS } from "./forms";
import { CHECKLIST_PATHS, COST_PATH, PREMISES_PATH, SUPPLIERS_PATH, TEMPLATES_PATH, type ToolkitLang } from "./paths";

/** "Opening file": one route from the first sum to the first year of business, tying the toolkit's pages together.
 *  Rules, fees and deadlines are stated only where a source below supports them; the rest is practical advice.
 *  Sample for Vietnam and Finland (2026-12-24); other countries follow when the owner has approved it. */
export const PLAN_COUNTRIES = ["VN", "FI"] as const;
export type PlanCountry = (typeof PLAN_COUNTRIES)[number];
export const isPlanCountry = (v: unknown): v is PlanCountry => PLAN_COUNTRIES.includes(v as PlanCountry);
export const PLAN_CHECKED = "2026-12-24";

export type T = Record<ToolkitLang, string>;
const t = (vi: string, en: string, fi: string): T => ({ vi, en, fi });

export const STAGES = ["money", "premises", "papers", "prepare", "open"] as const;
export type Stage = (typeof STAGES)[number];
/** staff: hires someone. big: over the VAT/tax limit. small: under it. sole / company: Finland's two usual forms. */
export type When = "staff" | "big" | "small" | "sole" | "company";

/* ── Documents ── */
export type DocKind = "tool" | "file" | "page" | "read";
export interface Doc { kind: DocKind; label: T; href: (c: PlanCountry, l: ToolkitLang) => string }
/** Each wiki article has its own address in every language. */
const wiki = (slugs: T, label: T): Doc => ({ kind: "read", label, href: (_c, l) => `/wiki/${slugs[l]}` });
const file = (slug: string, ext: "xlsx" | "docx", label: T): Doc => ({ kind: "file", label, href: (_c, l) => `/salon-files/${slug}-${l}.${ext}` });

export const DOCS = {
  cost: { kind: "tool", label: t("Bảng tính vốn", "Cost calculator", "Kustannuslaskuri"), href: (c) => `${COST_PATH}?country=${c}` },
  premises: { kind: "tool", label: t("Chấm điểm mặt bằng, giấy đặt cọc", "Premises scorecard, deposit note", "Tilojen pisteytys, vakuuskuitti"), href: () => PREMISES_PATH },
  checklist: { kind: "page", label: t("Checklist giấy tờ đầy đủ", "Full paperwork checklist", "Koko lupien muistilista"), href: (c) => CHECKLIST_PATHS[c] },
  contract: { kind: "page", label: t("Mẫu hợp đồng lao động, thuê ghế", "Employment and chair rental contracts", "Työ- ja tuolivuokrasopimukset"), href: (c) => contractPath(c) },
  forms: { kind: "page", label: t("Phiếu khách, phiếu dặn dò cho nail", "Client card and aftercare for nails", "Kynsien asiakaskortti ja hoito-ohje"), href: () => FORMS_PATHS.nail },
  suppliers: { kind: "page", label: t("Nhà cung cấp", "Suppliers", "Tavarantoimittajat"), href: (c) => `${SUPPLIERS_PATH}?country=${c}` },
  templates: { kind: "page", label: t("Tất cả biểu mẫu", "All templates", "Kaikki mallit"), href: () => TEMPLATES_PATH },
  market: { kind: "page", label: t("Đăng tin tìm thợ", "Post a job ad", "Jätä työpaikkailmoitus"), href: () => "/market" },
  apply: { kind: "tool", label: t("Tạo trang đặt lịch", "Create your booking page", "Luo varaussivu"), href: () => "/business/apply" },
  budget: file("opening-budget", "xlsx", t("Dự toán mở tiệm (Excel)", "Opening budget (Excel)", "Aloitusbudjetti (Excel)")),
  lease: file("lease-review", "docx", t("Phiếu kiểm tra hợp đồng thuê (Word)", "Lease review sheet (Word)", "Vuokrasopimuksen tarkistuslista (Word)")),
  stock: file("stock-list", "xlsx", t("Sổ kho vật tư (Excel)", "Stock list (Excel)", "Varastolista (Excel)")),
  cash: file("cash-book", "xlsx", t("Sổ thu chi (Excel)", "Cash book (Excel)", "Kassakirja (Excel)")),
  payroll: file("payroll", "xlsx", t("Bảng lương (Excel)", "Payroll (Excel)", "Palkkalaskelma (Excel)")),
  terms: file("staff-terms", "docx", t("Phiếu chốt điều kiện làm việc (Word)", "Working terms sheet (Word)", "Työehtojen muistio (Word)")),
  disinfection: file("disinfection-log", "docx", t("Sổ khử khuẩn (Word)", "Disinfection log (Word)", "Desinfiointipäiväkirja (Word)")),
  wMoney: wiki(t("mo-tiem-nail-can-bao-nhieu-tien", "how-much-does-it-cost-to-open-a-salon", "paljonko-salongin-perustaminen-maksaa"), t("Mở tiệm cần bao nhiêu tiền", "How much money a salon needs", "Paljonko salonki vaatii rahaa")),
  wLoan: wiki(t("vay-tien-mo-tiem-nail", "loan-to-open-a-salon", "laina-salongin-perustamiseen"), t("Vay tiền mở tiệm", "Borrowing to open", "Laina salonkia varten")),
  wPartner: wiki(t("hun-von-mo-tiem-nail-voi-ban", "opening-a-salon-with-a-friend", "yritys-ystavan-kanssa-mita-paperille"), t("Hùn vốn với bạn", "Opening with a friend", "Salonki ystävän kanssa")),
  wPrice: wiki(t("cach-tinh-gia-dich-vu-salon", "how-to-price-salon-services", "salongin-hinnoittelu-uusi-toimipiste"), t("Đặt giá cho tiệm mới", "Prices for a new salon", "Uuden salongin hinnat")),
  wPlace: wiki(t("chon-mat-bang-mo-tiem-nail", "choosing-a-salon-location", "liiketilan-valinta-salongille"), t("Chọn mặt bằng", "Choosing premises", "Liiketilan valinta")),
  wLease: wiki(t("hop-dong-thue-mat-bang-tiem-nail", "salon-lease-agreement-what-to-check", "liiketilan-vuokrasopimus-salongille"), t("Hợp đồng thuê mặt bằng", "The lease", "Vuokrasopimus")),
  wTax: wiki(t("thue-tiem-nail-chuan-bi-so-sach-hoa-don", "nail-salon-taxes-and-bookkeeping-habits", "salongin-kirjanpito-ja-verot"), t("Chuẩn bị cho kỳ thuế", "Getting ready for tax time", "Valmistaudu verokauteen")),
  wSplit: wiki(t("quan-ly-tien-tiem-nail-tach-tien-nha", "separate-business-and-personal-finances-salon", "yrityksen-rahat-ja-omat-rahat-salongissa"), t("Tách tiền tiệm và tiền nhà", "Salon money, home money", "Salongin ja kodin rahat")),
  wStock: wiki(t("quan-ly-kho-hang-salon-tiem-nail", "salon-inventory-management-scan-in-scan-out", "salongin-varastonhallinta-puhelimella"), t("Quản lý kho", "Managing stock", "Varaston hallinta")),
  wTools: wiki(t("khu-khuan-tiet-trung-dung-cu-nail-spa", "how-to-disinfect-nail-tools", "kauneushoitolan-valinehuolto"), t("Vệ sinh dụng cụ", "Cleaning tools", "Välineiden puhdistus")),
  wAd: wiki(t("dang-tin-tuyen-tho-nail", "nail-tech-job-ad", "kynsiteknikon-tyopaikkailmoitus"), t("Viết tin tuyển thợ", "Writing a job ad", "Työpaikkailmoitus")),
  wPay: wiki(t("cach-tra-luong-tho-nail-an-chia-hay-thue-ghe", "how-to-pay-nail-techs-salary-commission-chair-rental", "kynsiteknikon-palkka-provisio-vai-vuokratuoli"), t("Lương, ăn chia hay thuê ghế", "Wage, commission or chair rental", "Palkka, provisio vai tuolivuokra")),
  wFirstWeek: wiki(t("dao-tao-tho-nail-moi-tuan-dau", "training-a-new-nail-tech-first-week", "uuden-tyontekijan-perehdytys-salongissa"), t("Tuần đầu của thợ mới", "A new technician's first week", "Uuden tekijän ensimmäinen viikko")),
  wKeep: wiki(t("tho-nail-gioi-muon-nghi-viec-giu-lai-cach-nao", "how-to-keep-good-nail-techs-from-leaving", "miten-pitaa-hyva-tyontekija-kynsistudiossa"), t("Thợ giỏi muốn nghỉ", "When a good technician wants to leave", "Kun hyvä tekijä haluaa lähteä")),
  wOpening: wiki(t("khai-truong-tiem-nail", "salon-grand-opening-plan", "salongin-avajaiset-ilman-kaaosta"), t("Ngày khai trương", "Opening day", "Avajaispäivä")),
} satisfies Record<string, Doc>;
export type DocKey = keyof typeof DOCS;

/* ── Sources ── */
export const PLAN_SOURCES = {
  vnRegister: { name: "Nghị định 168/2025/NĐ-CP về đăng ký doanh nghiệp, hộ kinh doanh", url: "https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-168-2025-nd-cp-ve-dang-ky-doanh-nghiep-119250702175708554.htm" },
  vnTax: { name: "Nghị định 141/2026/NĐ-CP: ngưỡng 1 tỷ đồng, hóa đơn điện tử", url: "https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-so-141-2026-nd-cp-nang-nguong-doanh-thu-khong-phai-chiu-thue-len-1-ty-dong-119260504154326455.htm" },
  vnNotice: { name: "Báo Hà Tĩnh: hướng dẫn thông báo doanh thu năm 2026, hạn 31/1/2027", url: "https://baohatinh.vn/infographic-huong-dan-ho-kinh-doanh-thong-bao-doanh-thu-nam-2026-online-post323206.html" },
  vnFirstNotice: { name: "Tỉnh Hà Tĩnh: khai thuế, nộp thuế với hộ kinh doanh mới (Nghị định 68/2026/NĐ-CP)", url: "https://hatinh.gov.vn/vi/bai-viet/huong-dan-khai-thue-nop-thue-gtgt-thue-thu-nhap-ca-nhan-doi-voi-ho-kinh-doanh-ca-nhan-kinh-doanh" },
  vnQuarter: { name: "LuatVietnam: thời hạn nộp hồ sơ khai thuế theo quý của hộ kinh doanh", url: "https://luatvietnam.vn/tin-van-ban-moi/thoi-han-nop-ho-so-khai-thue-doi-voi-ho-ca-nhan-kinh-doanh-tu-05-3-2026-186-107470-article.html" },
  vnInsurance: { name: "Luật Bảo hiểm xã hội 2024, Điều 28 và Điều 34", url: "https://ketoananpha.vn/luat-bao-hiem-xa-hoi-2024" },
  vnOwner: { name: "Tạp chí Luật sư Việt Nam: chủ hộ kinh doanh và bảo hiểm xã hội bắt buộc", url: "https://lsvn.vn/se-co-huong-dan-lien-quan-den-thay-doi-quy-dinh-dong-bhxh-voi-chu-ho-kinh-doanh-a182892.html" },
  vnWage: { name: "VietnamPlus: lương tối thiểu từ 1/1/2027 (Nghị định 399/2026/NĐ-CP)", url: "https://www.vietnamplus.vn/luong-toi-thieu-chinh-thuc-tang-tu-dau-nam-2027-muc-thap-nhat-la-404-trieu-dong-post1145853.vnp" },
  vnReport: { name: "DHTax: hộ kinh doanh và báo cáo tình hình sử dụng lao động", url: "https://dhtaxlaw.com.vn/ho-kinh-doanh-co-phai-nop-bao-cao-tinh-hinh-su-dung-lao-dong-6-thang-dau-nam-2026-khong-han-chot-la-ngay-nao?lang=vn" },
  vnFire: { name: "LuatVietnam: cơ sở thuộc diện quản lý về phòng cháy (Nghị định 105/2025/NĐ-CP)", url: "https://luatvietnam.vn/linh-vuc-khac/danh-muc-co-so-thuoc-dien-quan-ly-ve-phong-chay-chua-chay-883-102227-article.html" },
  vnLabour: { name: "Bộ luật Lao động 2019: Điều 35–37, 45, 46, 48 và 113", url: "https://hoatieu.vn/phap-luat/luat-lao-dong-45-2019-qh14-189872" },
  vnReduce: { name: "Tạp chí Luật sư Việt Nam: BHXH Việt Nam trả lời về báo tăng, báo giảm", url: "https://lsvn.vn/thoi-han-muon-nhat-de-doanh-nghiep-thuc-hien-ho-so-bao-tang-giam-bhxh-cho-nguoi-lao-dong-a184459.html" },
  fiNotice: { name: "Työsuojeluviranomainen: irtisanomisajat", url: "https://tyosuojelu.fi/tyosuhde/tyosuhteen-paattyminen/sopimuksen-irtisanominen/irtisanomisajat" },
  fiReason: { name: "Työsuojeluviranomainen: henkilökohtaiset irtisanomisperusteet", url: "https://tyosuojelu.fi/tyosuhde/tyosuhteen-paattyminen/sopimuksen-irtisanominen/henkilokohtaiset-perusteet" },
  fiEnd: { name: "Työsuojeluviranomainen: työsuhteen päättyminen", url: "https://tyosuojelu.fi/tyosuhde/tyosuhteen-paattyminen" },
  fiCertificate: { name: "Työsuojeluviranomainen: työtodistus", url: "https://tyosuojelu.fi/tyosuhde/tyotodistus" },
  fiMigri: { name: "Migri: employer's announcements on employment relationships", url: "https://migri.fi/en/employer-s-announcements-on-employment-relationships" },
  fiHealth: { name: "Helsingin kaupunki: terveydensuojelun ilmoitukset", url: "https://www.hel.fi/fi/yritykset-ja-tyo/hae-lupia-ja-tiloja/terveydensuojelun-ja-vedenjakelun-ilmoitukset/terveydensuojelun-ilmoitukset" },
  fiPrh: { name: "PRH: handling fees from 1 January 2026", url: "https://www.prh.fi/en/presentation_and_duties/uutislistaus/announcements/2026/companies-organisations-auditors-handling-fees-changes-1.1.2026.html" },
  fiVatLimit: { name: "Verohallinto: vähäinen liiketoiminta on arvonlisäverotonta", url: "https://www.vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/arvonlisaverotus/vahainen-liiketoiminta-on-arvonlisaverotonta/" },
  fiVatDates: { name: "Verohallinto: arvonlisäveron maksuohjeet", url: "https://vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/arvonlisaverotus/arvonlisaveron-maksuohjeet/" },
  fiSole: { name: "Verohallinto: liikkeen- tai ammatinharjoittajan veroilmoitus", url: "https://www.vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/liikkeen-tai-ammatinharjoittaja/veroilmoitus/" },
  fiCompany: { name: "Verohallinto: osakeyhtiön veroilmoitus", url: "https://vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/osakeyhtio-ja-osuuskunta/veroilmoitus/" },
  fiIncomes: { name: "Tulorekisteri: ilmoittamisen määräajat", url: "https://vero.fi/tulorekisteri/yritykset-ja-organisaatiot/ilmoittamisen-maaraajat/" },
  fiYel: { name: "Työeläke.fi: milloin tarvitsen YEL-eläkevakuutuksen?", url: "https://www.tyoelake.fi/yrittajan-elaketurva/milloin-tarvitsen-yel-elakevakuutuksen/" },
  fiTyel: { name: "Ilmarinen: employer's social security contributions", url: "https://www.ilmarinen.fi/en/employer/managing-tyel-insurance/employers-social-security-contributions/" },
  fiCare: { name: "Kela: työterveyshuollon järjestäminen", url: "https://www.kela.fi/tyonantajat-tyoterveyshuolto-jarjestaminen" },
  fiContract: { name: "Työsuojeluviranomainen: työsopimus", url: "https://tyosuojelu.fi/tyosuhde/tyosopimus" },
  fiShifts: { name: "Finlex: työaikalaki 872/2019, työvuoroluettelo", url: "https://www.finlex.fi/fi/lainsaadanto/2019/872" },
  fiReceipt: { name: "Verohallinto: kuitintarjoamisvelvollisuus", url: "https://vero.fi/yritykset-ja-yhteisot/yhteistyo-ja-palvelut/verotarkastus-ja-harmaa-talous/kuitinantovelvollisuus-harmaan-talouden-torjunnassa/kuitintarjoamisvelvollisuudesta-kateiskaupassa/" },
  euTpo: { name: "European Commission: TPO in nail products", url: "https://single-market-economy.ec.europa.eu/sectors/cosmetics/tpo-nail-products-questions-answers_en" },
} as const;
export type SourceKey = keyof typeof PLAN_SOURCES;

/* ── Before opening ── */
export interface PlanTask { id: string; stage: Exclude<Stage, "open"> | "open"; before: number; title: T; how: T; takes?: T; costs?: T; docs: DocKey[]; src?: SourceKey[]; when?: When; must?: boolean }

const shared = {
  money: [
    { id: "capital", stage: "money", before: 90, title: t("Tính tổng vốn cần có", "Work out the money you need", "Laske tarvittava pääoma"), how: t("Nhập tiền thuê, sửa chữa, ghế, máy, vật tư và lương. Bảng tính cho biết tổng vốn và số khách cần mỗi ngày.", "Enter rent, renovation, chairs, machines, supplies and wages. You see the total and the customers you need each day.", "Syötä vuokra, remontti, tuolit, laitteet, tarvikkeet ja palkat. Näet kokonaissumman ja tarvittavan asiakasmäärän päivässä."), docs: ["cost", "budget", "wMoney"] },
    { id: "reserve", stage: "money", before: 85, title: t("Để riêng quỹ dự phòng ít nhất 3 tháng", "Set aside a reserve of at least 3 months", "Varaa puskuri vähintään 3 kuukaudeksi"), how: t("Gồm tiền thuê, lương, điện nước và tiền công của chính bạn. Để ở tài khoản khác, không dùng cho trang trí hay khai trương.", "Cover rent, wages, power and your own pay. Keep it in another account and don't spend it on decoration or the opening.", "Kata vuokra, palkat, sähkö ja oma palkkasi. Pidä raha toisella tilillä äläkä käytä sitä sisustukseen tai avajaisiin."), docs: ["cost", "wSplit"] },
    { id: "funding", stage: "money", before: 80, title: t("Chốt nguồn tiền: tự có, vay hay hùn vốn", "Settle where the money comes from", "Päätä, mistä raha tulee"), how: t("Vay thì chọn mức trả được cả trong tháng vắng khách. Hùn vốn thì viết ra ai góp bao nhiêu và khi tách thì chia thế nào.", "If you borrow, choose a payment you can meet in a quiet month. With a partner, write down who puts in what and how you would split.", "Jos lainaat, valitse erä, jonka pystyt maksamaan hiljaisessakin kuussa. Kumppanin kanssa kirjatkaa osuudet ja se, miten erotaan."), docs: ["wLoan", "wPartner"] },
    { id: "prices", stage: "money", before: 60, title: t("Lập bảng giá dịch vụ", "Draw up your price list", "Laadi hinnasto"), how: t("Lấy số khách cần mỗi ngày trong bảng tính, thử vài mức giá rồi chọn mức tiệm làm nổi.", "Take the daily customers from the calculator, try a few prices and choose one the salon can live on.", "Katso laskurista tarvittava asiakasmäärä, kokeile eri hintoja ja valitse taso, jolla salonki pärjää."), docs: ["cost", "wPrice"] },
  ],
  prepare: [
    { id: "supplies", stage: "prepare", before: 35, title: t("Đặt vật tư theo số ghế", "Order supplies for your chairs", "Tilaa tarvikkeet tuolien mukaan"), how: t("Dùng danh sách gợi ý bên dưới. Mua màu bán chạy trước, đừng ôm màu lạ, để tiền cho đèn, máy và sơn nền loại tốt.", "Use the list below. Start with the popular colours and put the money into good lamps, drills and base coats.", "Käytä alla olevaa listaa. Aloita suosituista väreistä ja panosta hyviin lamppuihin, poriin ja aluslakkoihin."), docs: ["suppliers", "stock", "wStock"] },
    { id: "hygiene", stage: "prepare", before: 21, title: t("Viết quy trình khử khuẩn", "Write down how you disinfect", "Kirjaa desinfiointi ylös"), how: t("Ghi từng bước rửa, ngâm hoặc hấp, cất dụng cụ. Treo ở chỗ rửa và ghi sổ mỗi ngày.", "List each step: wash, soak or sterilise, store. Put it up by the sink and keep a daily log.", "Listaa vaiheet: pesu, liotus tai sterilointi, säilytys. Kiinnitä ohje altaan viereen ja pidä päivittäistä kirjaa."), docs: ["disinfection", "wTools"] },
    { id: "clientCard", stage: "prepare", before: 14, title: t("In phiếu khách và phiếu dặn dò", "Print client cards and aftercare sheets", "Tulosta asiakaskortit ja hoito-ohjeet"), how: t("Phiếu hỏi về dị ứng và bệnh móng trước khi làm. Cất phiếu ở nơi người khác không đọc được.", "The card asks about allergies and nail conditions before you start. Keep cards where others can't read them.", "Kortti kysyy allergioista ja kynsisairauksista ennen hoitoa. Säilytä kortit muiden ulottumattomissa."), docs: ["forms"] },
    { id: "hire", stage: "prepare", before: 40, when: "staff", title: t("Tìm thợ và cho làm thử", "Find technicians and do a trial", "Etsi tekijät ja tee koetyö"), how: t("Quyết định trả lương, ăn chia hay cho thuê ghế trước khi đăng tin, vì mỗi cách có nghĩa vụ khác nhau.", "Decide between wages, commission and chair rental before you advertise: each brings different duties.", "Päätä palkasta, provisiosta tai tuolivuokrasta ennen ilmoitusta: jokaisella on omat velvoitteensa."), docs: ["wAd", "market", "wPay"] },
    { id: "bookingPage", stage: "prepare", before: 14, title: t("Mở trang đặt lịch và Google Maps", "Open your booking page and Google Maps", "Avaa varaussivu ja Google Maps"), how: t("Đưa địa chỉ, giờ mở cửa, bảng giá và ảnh thật. Khách đặt được từ trước ngày khai trương.", "Add your address, hours, prices and real photos, so customers can book before opening day.", "Lisää osoite, aukioloajat, hinnat ja oikeita kuvia, niin asiakkaat voivat varata jo ennen avajaisia."), docs: ["apply"] },
    { id: "trial", stage: "prepare", before: 7, title: t("Chạy thử vài ngày với người quen", "Run a few trial days", "Harjoittele muutama päivä"), how: t("Thử đủ một vòng: đặt lịch, làm, thu tiền, ghi sổ, dọn dụng cụ. Treo bảng giá ở chỗ khách nhìn thấy.", "Try the whole round: booking, service, payment, cash book, cleaning. Put prices where customers see them.", "Kokeile koko kierros: varaus, hoito, maksu, kassakirja, puhdistus. Laita hinnat näkyville."), docs: ["cash", "wOpening"] },
  ],
} satisfies Record<string, PlanTask[]>;

export const TASKS: Record<PlanCountry, PlanTask[]> = {
  VN: [
    ...shared.money,
    { id: "place", stage: "premises", before: 75, title: t("Xem mặt bằng và đếm khách", "Visit premises and count passers-by", "Käy katsomassa tiloja ja laske ohikulkijat"), how: t("Đếm người qua lại sáng, chiều, tối, cả ngày thường và cuối tuần. Hỏi chỗ để xe, biển hiệu, điện và thoát nước.", "Count in the morning, afternoon and evening, on weekdays and weekends. Ask about parking, signs, power and drainage.", "Laske aamulla, iltapäivällä ja illalla, arkena ja viikonloppuna. Kysy pysäköinnistä, kylteistä, sähköstä ja viemäristä."), docs: ["premises", "wPlace"] },
    { id: "lease", stage: "premises", before: 65, title: t("Đọc hợp đồng thuê trước khi đặt cọc", "Read the lease before you pay a deposit", "Lue vuokrasopimus ennen vakuutta"), how: t("Ghi rõ lúc nào được lấy lại cọc, ai trả tiền sửa, tăng giá thế nào. Xin miễn tiền thuê những ngày sửa tiệm.", "Get in writing when the deposit comes back, who pays for repairs and how rent goes up. Ask for free rent while you renovate.", "Kirjauta, milloin vakuus palautetaan, kuka maksaa korjaukset ja miten vuokra nousee. Pyydä vuokravapaata remontin ajaksi."), docs: ["premises", "lease", "wLease"] },
    { id: "fire", stage: "premises", before: 60, title: t("Hỏi về phòng cháy trước khi sửa tiệm", "Ask about fire safety before renovating", "Kysy paloturvallisuudesta ennen remonttia"), how: t("Từ 100 m² kinh doanh, hoặc nhà ở kết hợp kinh doanh từ 50 m², thuộc diện quản lý. Nhỏ hơn vẫn nên có bình chữa cháy và lối thoát thứ hai.", "Business space of 100 m² or more, or 50 m² or more in a home, is on the fire-safety list. Below that, still keep an extinguisher and a second way out.", "Vähintään 100 m²:n liiketila tai 50 m² kodin yhteydessä kuuluu valvontaan. Pienemmässäkin on hyvä olla sammutin ja toinen uloskäynti."), docs: ["checklist"], src: ["vnFire"] },
    { id: "register", stage: "papers", before: 45, must: true, title: t("Đăng ký hộ kinh doanh", "Register a household business", "Rekisteröi kotitalousyritys"), how: t("Nộp tại cơ quan đăng ký kinh doanh cấp xã. Mỗi người chỉ được đứng tên một hộ, nhưng hộ đó có thể có nhiều địa điểm.", "File at the commune-level office. Each person may register one household business, which can have several locations.", "Jätä hakemus kuntatason toimistoon. Kukin voi rekisteröidä yhden kotitalousyrityksen, jolla voi olla useita toimipaikkoja."), takes: t("3 ngày làm việc khi hồ sơ đủ", "3 working days if the file is complete", "3 työpäivää, kun hakemus on kunnossa"), costs: t("Tùy nơi, hỏi khi nộp", "Varies by place, ask when you file", "Vaihtelee, kysy jättäessäsi"), docs: ["checklist"], src: ["vnRegister"] },
    { id: "special", stage: "papers", before: 45, title: t("Hỏi giấy riêng nếu làm thêm ngoài nail", "Ask about extra papers beyond nails", "Kysy lisäluvista, jos teet muuta kuin kynsiä"), how: t("Xoa bóp và phun xăm có tiêm tê cần giấy riêng. Xem danh sách đầy đủ trước khi ghi vào bảng giá.", "Massage and tattooing with injected anaesthetic need separate papers. See the full list before you put them on the menu.", "Hieronta ja puudutuspistoksella tehtävä pigmentointi vaativat omat luvat. Katso koko lista ennen kuin lisäät ne hinnastoon."), docs: ["checklist"] },
    { id: "account", stage: "papers", before: 40, title: t("Mở tài khoản riêng cho tiệm, cài eTax Mobile", "Open a salon account and set up eTax Mobile", "Avaa salongin tili ja ota eTax Mobile käyttöön"), how: t("Chỉ nhận tiền khách vào tài khoản này. Hỏi cơ quan thuế quản lý bạn về việc thông báo số tài khoản.", "Take customer payments only here. Ask your tax office about reporting the account number.", "Ota asiakasmaksut vain tälle tilille. Kysy verotoimistosta tilinumeron ilmoittamisesta."), docs: ["wSplit", "cash"] },
    { id: "invoice", stage: "papers", before: 30, when: "big", title: t("Chọn phần mềm hóa đơn điện tử", "Choose e-invoice software", "Valitse sähköinen laskutusohjelma"), how: t("Doanh thu trên 1 tỷ đồng một năm thì bắt buộc dùng. Khi vượt mức giữa năm, bạn có 30 ngày kể từ ngày cuối kỳ tính thuế đó để đăng ký.", "It is required above 1 billion đồng a year. If you pass the limit mid-year, you have 30 days from the end of that tax period to register.", "Pakollinen, kun myynti ylittää miljardi dongia vuodessa. Jos raja ylittyy kesken vuoden, rekisteröintiaikaa on 30 päivää verokauden lopusta."), docs: ["wTax"], src: ["vnTax"] },
    ...shared.prepare,
    { id: "contract", stage: "prepare", before: 10, when: "staff", must: true, title: t("Ký hợp đồng lao động với thợ", "Sign employment contracts", "Allekirjoita työsopimukset"), how: t("Lương tháng từ 1/1/2027 không dưới 5,7 triệu đồng ở vùng 1 và 5,08 triệu ở vùng 2. Vùng 3 là 4,45 triệu, vùng 4 là 4,04 triệu.", "From 1 January 2027 monthly pay may not be below 5.7 million đồng in region 1 and 5.08 million in region 2 (4.45 million in region 3, 4.04 million in region 4).", "1.1.2027 alkaen kuukausipalkka on vähintään 5,7 milj. dongia alueella 1 ja 5,08 milj. alueella 2 (alue 3: 4,45 milj., alue 4: 4,04 milj.)."), docs: ["contract", "terms", "payroll"], src: ["vnWage"] },
  ],
  FI: [
    ...shared.money,
    { id: "permit", stage: "papers", before: 90, title: t("Kiểm tra thẻ cư trú có cho làm chủ không", "Check that your permit lets you run a business", "Tarkista, sallitko oleskelulupasi yrittäjyyden"), how: t("Dành cho người không phải công dân EU. Xem trên migri.fi trước khi ký bất cứ hợp đồng nào.", "For people who are not EU citizens. Check on migri.fi before you sign anything.", "Koskee muita kuin EU-kansalaisia. Tarkista migri.fi-sivulta ennen kuin allekirjoitat mitään."), docs: ["checklist"] },
    { id: "place", stage: "premises", before: 75, title: t("Xem mặt bằng và đếm khách", "Visit premises and count passers-by", "Käy katsomassa tiloja ja laske ohikulkijat"), how: t("Đếm người qua lại vào ngày thường và cuối tuần. Xem chỗ có nước, thông gió và lối vào.", "Count on weekdays and at the weekend. Look at the water points, ventilation and entrance.", "Laske arkena ja viikonloppuna. Katso vesipisteet, ilmanvaihto ja sisäänkäynti."), docs: ["wPlace"] },
    { id: "use", stage: "premises", before: 70, title: t("Hỏi mặt bằng có được dùng làm tiệm không", "Ask if the space may be a salon", "Kysy, saako tilaa käyttää salonkina"), how: t("Hỏi chủ nhà và phòng xây dựng của thành phố. Nhận câu trả lời bằng email để còn giữ lại.", "Ask the landlord and the city's building control. Get the answer by email so you can keep it.", "Kysy vuokranantajalta ja rakennusvalvonnasta. Pyydä vastaus sähköpostilla, jotta se jää talteen."), docs: ["checklist"] },
    { id: "lease", stage: "premises", before: 65, title: t("Đọc hợp đồng thuê trước khi ký", "Read the lease before you sign", "Lue vuokrasopimus ennen allekirjoitusta"), how: t("Xem thời hạn, tiền cọc, mức tăng giá, ai trả tiền sửa và cách chấm dứt.", "Check the term, deposit, rent increases, repairs and how to end it.", "Tarkista kesto, vakuus, korotukset, korjaukset ja irtisanominen."), docs: ["lease", "wLease"] },
    { id: "register", stage: "papers", before: 60, must: true, title: t("Nộp thông báo thành lập trên ytj.fi", "File the start-up notice at ytj.fi", "Tee perustamisilmoitus ytj.fi-palvelussa"), how: t("Bạn nhận mã số kinh doanh (Y-tunnus) và ghi danh với cơ quan thuế ở cùng một chỗ.", "You get a business ID (Y-tunnus) and join the tax registers in one place.", "Saat Y-tunnuksen ja ilmoittaudut samalla Verohallinnon rekistereihin."), costs: t("Toiminimi: 75 € khi ghi vào sổ thương mại (2026). Osakeyhtiö: xem bảng giá PRH", "Toiminimi: €75 in the Trade Register (2026). Osakeyhtiö: see PRH's price list", "Toiminimi: 75 € kaupparekisteriin (2026). Osakeyhtiö: katso PRH:n hinnasto"), docs: ["checklist"], src: ["fiPrh"] },
    { id: "health", stage: "papers", before: 45, title: t("Khai báo vệ sinh với thành phố", "Notify the city's health authority", "Tee terveydensuojeluilmoitus"), how: t("Tiệm chăm sóc sắc đẹp phải khai ít nhất 30 ngày trước khi mở. Chỉ làm nail thì hỏi thành phố xem có thuộc diện này không. Kèm bản vẽ có chỗ lấy nước.", "A beauty salon must notify at least 30 days before opening. If you only do nails, ask the city whether it applies. Attach a floor plan showing the water points.", "Kauneushoitolan on ilmoitettava vähintään 30 päivää ennen avaamista. Jos teet vain kynsiä, kysy kunnalta, koskeeko se sinua. Liitä pohjapiirros, jossa näkyvät vesipisteet."), takes: t("Helsinki cố gắng xử lý trong 7 ngày khi đủ thông tin", "Helsinki aims for 7 days once the details are complete", "Helsinki pyrkii käsittelemään 7 päivässä, kun tiedot ovat kunnossa"), costs: t("Có phí, xem bảng giá của thành phố", "There is a fee, see your city's price list", "Maksullinen, katso kunnan hinnasto"), docs: ["checklist"], src: ["fiHealth"] },
    { id: "vat", stage: "papers", before: 30, title: t("Quyết định về alv và trả thuế trước", "Decide on VAT and prepaid tax", "Päätä alv:stä ja ennakkoverosta"), how: t("Doanh thu trên 20.000 € trong năm dương lịch thì phải đăng ký alv. Xin trả thuế trước (ennakkovero) để không bị dồn một lần.", "Above €20,000 in a calendar year you must register for VAT. Apply for prepayment (ennakkovero) so the tax does not come all at once.", "Yli 20 000 €:n liikevaihto kalenterivuodessa vaatii alv-rekisteröinnin. Hae ennakkovero, jotta vero ei tule kerralla."), docs: ["checklist", "wTax"], src: ["fiVatLimit"] },
    { id: "insurance", stage: "papers", before: 14, title: t("Mua bảo hiểm cho tiệm", "Insure the salon", "Vakuuta salonki"), how: t("Hỏi công ty bảo hiểm về trách nhiệm, tài sản và tai nạn. Bảo hiểm hưu trí YEL của bạn nằm trong lịch sau khi mở.", "Ask an insurer about liability, property and accident cover. Your own YEL pension insurance is in the calendar after opening.", "Kysy vakuutusyhtiöltä vastuu-, omaisuus- ja tapaturmavakuutuksesta. Oma YEL-vakuutuksesi on avaamisen jälkeisessä kalenterissa."), docs: ["checklist"] },
    ...shared.prepare,
    { id: "tpo", stage: "prepare", before: 30, must: true, title: t("Kiểm tra sơn gel không có TPO", "Check your gels for TPO", "Tarkista, ettei geeleissä ole TPO:ta"), how: t("Từ 1.9.2025, tiệm trong EU không được dùng sản phẩm có chất này cho khách, kể cả hàng cũ. Giữ bảng an toàn hóa chất của từng loại.", "Since 1 September 2025 salons in the EU may not use products containing it on customers, even old stock. Keep the safety data sheets.", "1.9.2025 alkaen EU:n salongit eivät saa käyttää sitä sisältäviä tuotteita asiakkaisiin, ei edes vanhaa varastoa. Säilytä käyttöturvallisuustiedotteet."), docs: ["suppliers"], src: ["euTpo"] },
    { id: "contract", stage: "prepare", before: 10, when: "staff", must: true, title: t("Ký hợp đồng lao động với thợ", "Sign employment contracts", "Allekirjoita työsopimukset"), how: t("Không có hợp đồng viết thì phải đưa bản ghi điều kiện làm việc chính, phần đầu trong 7 ngày. Hỏi kế toán về mức lương theo thỏa ước ngành.", "Without a written contract you must give the main terms in writing, the first part within 7 days. Ask your accountant about pay under the collective agreement.", "Ilman kirjallista sopimusta on annettava selvitys keskeisistä ehdoista, ensimmäinen osa 7 päivässä. Kysy kirjanpitäjältä työehtosopimuksen palkoista."), docs: ["contract", "terms", "payroll"], src: ["fiContract"] },
    { id: "employer", stage: "prepare", before: 10, when: "staff", must: true, title: t("Lo bảo hiểm và khám sức khỏe cho thợ", "Arrange staff insurance and health care", "Järjestä henkilöstön vakuutukset ja työterveys"), how: t("Lương trên 74,27 € một tháng (năm 2027) thì phải đóng bảo hiểm hưu trí TyEL. Mọi chủ thuê người đều phải có dịch vụ y tế lao động phòng ngừa.", "Pay above €74.27 a month (2027) needs TyEL pension insurance. Every employer must arrange preventive occupational health care.", "Yli 74,27 €:n kuukausipalkka (2027) vaatii TyEL-vakuutuksen. Jokaisen työnantajan on järjestettävä ehkäisevä työterveyshuolto."), docs: ["checklist"], src: ["fiTyel", "fiCare"] },
    { id: "music", stage: "prepare", before: 7, title: t("Xin phép mở nhạc cho khách nghe", "Get a music licence", "Hanki musiikkilupa"), how: t("Nhạc nền trong tiệm cần giấy phép, xem musiikkiluvat.fi. Không mở nhạc thì bỏ qua.", "Background music needs a licence, see musiikkiluvat.fi. Skip this if you play none.", "Taustamusiikki vaatii luvan, katso musiikkiluvat.fi. Ohita, jos et soita musiikkia."), docs: ["checklist"] },
  ],
};

/* ── After opening ── */
export type Rule =
  | { k: "routine"; every: "day" | "week" | "pay" | "month" }
  /** day -1 is the last day of the month; lag counts months from the opening month. */
  | { k: "monthly"; day: number; lag: number }
  /** [month, day]; nextYear: first due the year after opening; covers: the period ended with the month before. */
  | { k: "dates"; md: [number, number][]; nextYear?: boolean; covers?: boolean }
  | { k: "after"; days?: number; months?: number }
  | { k: "vnRevenue" };
export interface Duty { id: string; title: T; how: T; rule: Rule; docs: DocKey[]; src?: SourceKey[]; when?: When; ask?: boolean }

const habits: Duty[] = [
  { id: "log", rule: { k: "routine", every: "day" }, title: t("Ghi sổ khử khuẩn", "Fill in the disinfection log", "Täytä desinfiointipäiväkirja"), how: t("Ai làm, giờ nào, bộ dụng cụ nào.", "Who, when and which set of tools.", "Kuka, milloin ja mitkä välineet."), docs: ["disinfection"] },
  { id: "cashbook", rule: { k: "routine", every: "day" }, title: t("Chốt sổ thu chi", "Close the cash book", "Sulje kassakirja"), how: t("So tiền mặt và chuyển khoản với sổ. Chụp lại hóa đơn giấy nhiệt vì chữ sẽ phai.", "Match cash and card with the book. Photograph thermal receipts, because they fade.", "Vertaa käteistä ja korttimaksuja kirjaan. Kuvaa lämpöpaperikuitit, sillä ne haalistuvat."), docs: ["cash", "wSplit"] },
  { id: "stocktake", rule: { k: "routine", every: "week" }, title: t("Đếm vật tư sắp hết", "Count what is running low", "Tarkista vähissä olevat tarvikkeet"), how: t("Đặt thêm khi còn đủ dùng hai tuần. Bỏ hàng quá hạn.", "Reorder when two weeks' supply is left. Throw out expired products.", "Tilaa lisää, kun jäljellä on kahden viikon tarve. Hävitä vanhentuneet."), docs: ["stock"] },
  { id: "review", rule: { k: "routine", every: "month" }, title: t("So số thật với dự tính", "Compare real numbers with the plan", "Vertaa lukuja suunnitelmaan"), how: t("Nhập lại số thật vào bảng tính. Thấp hơn mức hòa vốn hai tháng liền thì xem lại giá, giờ mở cửa hoặc chi phí.", "Put the real numbers in the calculator. Two months below break-even means it is time to look at prices, hours or costs.", "Syötä todelliset luvut laskuriin. Jos kaksi kuukautta jää alle nollatuloksen, tarkista hinnat, aukiolo tai kulut."), docs: ["cost", "cash"] },
];

export const DUTIES: Record<PlanCountry, Duty[]> = {
  VN: [
    ...habits,
    { id: "revenue", when: "small", rule: { k: "vnRevenue" }, title: t("Thông báo doanh thu cho cơ quan thuế", "Report your sales to the tax office", "Ilmoita myynti verottajalle"), how: t("Doanh thu từ 1 tỷ đồng trở xuống thì không phải nộp thuế, nhưng vẫn phải thông báo. Tiệm mở trong 6 tháng đầu năm có thêm một lần vào 31/7.", "With sales of 1 billion đồng or less there is no tax, but you still report them. A salon opened in January to June also reports once by 31 July.", "Enintään miljardin dongin myynnistä ei makseta veroa, mutta se on ilmoitettava. Tammi–kesäkuussa avattu salonki ilmoittaa myös 31.7. mennessä."), docs: ["cash", "wTax"], src: ["vnFirstNotice", "vnTax", "vnNotice"] },
    { id: "quarter", when: "big", rule: { k: "dates", md: [[1, 31], [4, 30], [7, 31], [10, 31]], covers: true }, title: t("Khai và nộp thuế theo quý", "File and pay tax each quarter", "Ilmoita ja maksa verot neljännesvuosittain"), how: t("Hạn là ngày cuối của tháng đầu quý sau. Áp dụng từ quý mà doanh thu cộng dồn vượt 1 tỷ đồng.", "Due on the last day of the first month of the next quarter, from the quarter in which total sales pass 1 billion đồng.", "Määräpäivä on seuraavan neljänneksen ensimmäisen kuukauden viimeinen päivä, siitä neljänneksestä alkaen, jolla myynti ylittää miljardi dongia."), docs: ["cash", "wTax"], src: ["vnFirstNotice", "vnQuarter"] },
    { id: "ownerInsurance", when: "big", rule: { k: "after", days: 30 }, title: t("Đăng ký bảo hiểm xã hội cho chủ tiệm", "Register the owner for social insurance", "Ilmoita omistaja sosiaalivakuutukseen"), how: t("Hạn 30 ngày kể từ khi bạn thuộc diện bắt buộc. Hiện áp dụng cho chủ hộ kê khai thuế có doanh thu trên 1 tỷ đồng một năm.", "You have 30 days from the day it becomes compulsory for you. It now covers owners who declare tax with sales above 1 billion đồng a year.", "Aikaa on 30 päivää velvollisuuden alkamisesta. Se koskee nyt omistajia, joiden ilmoitettu myynti ylittää miljardi dongia vuodessa."), docs: ["checklist"], src: ["vnOwner", "vnInsurance"], ask: true },
    { id: "staffInsurance", when: "staff", rule: { k: "after", days: 30 }, title: t("Đăng ký bảo hiểm xã hội cho thợ", "Register staff for social insurance", "Ilmoita työntekijät sosiaalivakuutukseen"), how: t("Trong 30 ngày kể từ khi thợ thuộc diện tham gia. Ngày ở đây tính theo thợ bắt đầu làm từ hôm khai trương.", "Within 30 days of the day a worker comes under the scheme. The date here assumes staff start on opening day.", "30 päivän kuluessa siitä, kun työntekijä kuuluu piiriin. Päivä olettaa, että työ alkaa avajaispäivänä."), docs: ["contract"], src: ["vnInsurance"] },
    { id: "staffPay", when: "staff", rule: { k: "monthly", day: -1, lag: 1 }, title: t("Đóng bảo hiểm xã hội của tháng trước", "Pay last month's social insurance", "Maksa edellisen kuun sosiaalivakuutus"), how: t("Chậm nhất ngày cuối cùng của tháng tiếp theo, nếu đóng hằng tháng.", "By the last day of the following month, if you pay monthly.", "Viimeistään seuraavan kuukauden viimeisenä päivänä, jos maksat kuukausittain."), docs: ["payroll"], src: ["vnInsurance"] },
    { id: "labour", when: "staff", ask: true, rule: { k: "dates", md: [[6, 4], [12, 4]] }, title: t("Báo cáo tình hình sử dụng lao động", "Report on the staff you employ", "Raportoi henkilöstöstä"), how: t("Trước 5/6 và trước 5/12 mỗi năm.", "Before 5 June and before 5 December each year.", "Ennen 5.6. ja ennen 5.12. joka vuosi."), docs: ["payroll"], src: ["vnReport"] },
    { id: "wage", when: "staff", rule: { k: "dates", md: [[1, 1]] }, title: t("Xem lại lương tối thiểu và hợp đồng", "Check the minimum wage and contracts", "Tarkista minimipalkka ja sopimukset"), how: t("Mức lương tối thiểu vùng thường đổi vào đầu năm.", "The regional minimum wage usually changes at the start of the year.", "Alueellinen minimipalkka muuttuu yleensä vuoden alussa."), docs: ["contract", "payroll"], src: ["vnWage"] },
  ],
  FI: [
    ...habits,
    { id: "receipt", rule: { k: "routine", every: "day" }, title: t("Đưa hóa đơn cho khách", "Offer every customer a receipt", "Tarjoa kuitti jokaiselle asiakkaalle"), how: t("Bắt buộc khi khách trả tiền mặt hoặc cách tương tự và doanh thu mỗi kỳ kế toán trên 10.000 €. Gửi bản điện tử cũng được.", "Required for cash and similar payments when sales are above €10,000 per financial year. It can be electronic.", "Pakollinen käteis- ja vastaavissa maksuissa, kun tilikauden liikevaihto on yli 10 000 €. Kuitti voi olla sähköinen."), docs: ["cash"], src: ["fiReceipt"] },
    { id: "shifts", when: "staff", rule: { k: "routine", every: "week" }, title: t("Đưa lịch làm việc trước một tuần", "Give the rota a week ahead", "Anna työvuoroluettelo viikkoa ennen"), how: t("Thợ phải biết lịch chậm nhất một tuần trước khi kỳ làm việc bắt đầu.", "Staff must have the rota at least a week before the period starts.", "Työntekijöiden on saatava luettelo viimeistään viikkoa ennen jakson alkua."), docs: ["terms"], src: ["fiShifts"] },
    { id: "incomes", when: "staff", rule: { k: "routine", every: "pay" }, title: t("Báo lương vào sổ thu nhập", "Report wages to the Incomes Register", "Ilmoita palkat tulorekisteriin"), how: t("Trong 5 ngày sau mỗi ngày trả lương, tính cả thứ bảy và chủ nhật.", "Within 5 days of every payday, counting weekends.", "5 päivän kuluessa jokaisesta maksupäivästä, viikonloput mukaan lukien."), docs: ["payroll"], src: ["fiIncomes"] },
    { id: "vatReturn", when: "big", rule: { k: "monthly", day: 12, lag: 2 }, title: t("Khai và nộp alv", "File and pay VAT", "Ilmoita ja maksa alv"), how: t("Kỳ một tháng: ngày 12 của tháng thứ hai sau đó. Tiệm nhỏ có thể xin khai theo quý (12.5, 12.8, 12.11, 12.2) hoặc theo năm (cuối tháng 2).", "Monthly period: the 12th of the second month after it. Smaller salons can apply for quarters (12 May, 12 Aug, 12 Nov, 12 Feb) or a year (end of February).", "Kuukausikausi: toisen seuraavan kuukauden 12. päivä. Pienempi yritys voi hakea neljännesvuotta (12.5., 12.8., 12.11., 12.2.) tai vuotta (helmikuun loppu)."), docs: ["cash", "wTax"], src: ["fiVatDates"] },
    { id: "yel", rule: { k: "after", months: 6 }, title: t("Mua bảo hiểm hưu trí YEL cho bạn", "Take out your YEL pension insurance", "Ota YEL-vakuutus"), how: t("Hạn 6 tháng kể từ khi bắt đầu, nếu bạn làm ít nhất 4 tháng liền và thu nhập ước tính từ 9.423,09 € một năm (mức năm 2026, đổi mỗi năm).", "Within 6 months of starting, if you work at least 4 months in a row and expect to earn €9,423.09 a year or more (2026 limit, changes yearly).", "Kuuden kuukauden kuluessa aloittamisesta, jos toiminta kestää vähintään 4 kuukautta ja työtulo on vähintään 9 423,09 € vuodessa (vuoden 2026 raja, muuttuu vuosittain)."), docs: ["checklist"], src: ["fiYel"] },
    { id: "taxSole", when: "sole", rule: { k: "dates", md: [[4, 1]], nextYear: true }, title: t("Nộp khai thuế của toiminimi", "File the sole trader's tax return", "Anna toiminimen veroilmoitus"), how: t("Khai thuế kinh doanh và sửa tờ khai cá nhân in sẵn, cùng hạn 1.4 của năm sau.", "The business tax return and corrections to your pre-filled return are both due on 1 April of the next year.", "Elinkeinotoiminnan veroilmoitus ja esitäytetyn ilmoituksen korjaukset annetaan seuraavan vuoden 1.4. mennessä."), docs: ["cash", "wTax"], src: ["fiSole"] },
    { id: "taxCompany", when: "company", rule: { k: "dates", md: [[4, 30]], nextYear: true }, title: t("Nộp khai thuế của osakeyhtiö", "File the company's tax return", "Anna osakeyhtiön veroilmoitus"), how: t("Trong 4 tháng sau tháng cuối của kỳ kế toán. Ngày ở đây tính theo kỳ kết thúc 31.12.", "Within 4 months of the last month of the financial year. The date assumes it ends on 31 December.", "4 kuukauden kuluessa tilikauden viimeisestä kuukaudesta. Päivä olettaa, että tilikausi päättyy 31.12."), docs: ["cash", "wTax"], src: ["fiCompany"] },
    { id: "kela", when: "staff", rule: { k: "dates", md: [[6, 30]], nextYear: true }, title: t("Xin Kela hoàn tiền y tế lao động", "Claim occupational health costs from Kela", "Hae Kelan korvaus työterveyshuollosta"), how: t("Trong 6 tháng sau khi hết kỳ kế toán. Quá hạn thì mất quyền xin.", "Within 6 months of the end of the financial year.", "6 kuukauden kuluessa tilikauden päättymisestä."), docs: [], src: ["fiCare"] },
    { id: "inspection", rule: { k: "after", months: 3 }, title: t("Sẵn sàng cho lần kiểm tra vệ sinh đầu tiên", "Be ready for the first health inspection", "Valmistaudu ensimmäiseen tarkastukseen"), how: t("Helsinki thường đến trong 3–12 tháng sau khi nhận khai báo. Để sẵn sổ khử khuẩn và bảng an toàn hóa chất.", "Helsinki usually visits 3 to 12 months after the notice. Keep the disinfection log and safety data sheets at hand.", "Helsinki tarkastaa yleensä 3–12 kuukauden kuluttua ilmoituksesta. Pidä päiväkirja ja käyttöturvallisuustiedotteet esillä."), docs: ["disinfection"], src: ["fiHealth"] },
  ],
};

/* ── What to buy ── */
export interface Supply { id: string; name: T; qty: (seats: number) => number; unit: T }
const pcs = t("cái", "pcs", "kpl"), sets = t("bộ", "sets", "sarjaa"), bottles = t("chai", "bottles", "pulloa"), boxes = t("hộp", "boxes", "rasiaa");
export const SUPPLIES: { title: T; items: Supply[] }[] = [
  { title: t("Bàn ghế, máy", "Furniture and machines", "Kalusteet ja laitteet"), items: [
    { id: "s-table", name: t("Bàn làm móng", "Nail desk", "Kynsipöytä"), qty: (n) => n, unit: pcs },
    { id: "s-chairs", name: t("Ghế khách và ghế thợ", "Client and technician chairs", "Asiakas- ja työtuolit"), qty: (n) => n * 2, unit: pcs },
    { id: "s-pedi", name: t("Ghế làm móng chân có bồn ngâm", "Pedicure chair with foot bath", "Jalkahoitotuoli ja jalka-allas"), qty: (n) => Math.max(1, Math.round(n / 2)), unit: pcs },
    { id: "s-shelf", name: t("Kệ sơn gel, tủ vật tư", "Polish shelf, supply cabinet", "Lakkahylly, tarvikekaappi"), qty: () => 1, unit: t("bộ", "set", "sarja") },
    { id: "s-counter", name: t("Quầy thu ngân, gương", "Front desk, mirror", "Kassatiski, peili"), qty: () => 1, unit: t("bộ", "set", "sarja") },
    { id: "s-sign", name: t("Bảng hiệu mặt tiền", "Shop sign", "Kyltti"), qty: () => 1, unit: t("cái", "pc", "kpl") },
    { id: "s-light", name: t("Đèn sáng cho mỗi bàn làm", "Bright light over each desk", "Kirkas valo joka työpisteelle"), qty: (n) => n, unit: pcs },
    { id: "s-lamp", name: t("Đèn hơ gel (thêm 1 cái dự phòng)", "Gel lamp (one spare)", "Geelilamppu (yksi varalla)"), qty: (n) => n + 1, unit: pcs },
    { id: "s-drill", name: t("Máy mài", "Nail drill", "Kynsipora"), qty: (n) => n, unit: pcs },
    { id: "s-dust", name: t("Máy hút bụi móng", "Dust extractor", "Pölynimuri"), qty: (n) => n, unit: pcs },
    { id: "s-steril", name: t("Máy tiệt trùng dụng cụ", "Steriliser", "Sterilointilaite"), qty: () => 1, unit: t("cái", "pc", "kpl") },
  ] },
  { title: t("Sơn và dụng cụ", "Polish and tools", "Lakat ja välineet"), items: [
    { id: "s-base", name: t("Sơn nền, sơn phủ loại tốt", "Good base and top coats", "Laadukkaat alus- ja päällyslakat"), qty: (n) => n * 2, unit: bottles },
    { id: "s-colour", name: t("Màu bán chạy: nude, thạch, đỏ, trắng, đen", "Popular colours: nude, jelly, red, white, black", "Suositut värit: nude, jelly, puna, valko, musta"), qty: (n) => 80 + n * 8, unit: bottles },
    { id: "s-tools", name: t("Bộ kềm, sủi, đầu mài để thay sau mỗi khách", "Nipper, pusher and drill bit sets to change after each client", "Pihti-, työnnin- ja teräsarjat vaihdettavaksi joka asiakkaan jälkeen"), qty: (n) => n * 4, unit: sets },
    { id: "s-files", name: t("Dũa dùng một lần", "Single-use files", "Kertakäyttöviilat"), qty: (n) => n * 100, unit: pcs },
  ] },
  { title: t("Vệ sinh, an toàn", "Hygiene and safety", "Hygienia ja turvallisuus"), items: [
    { id: "s-gloves", name: t("Găng tay nitrile, khẩu trang", "Nitrile gloves, masks", "Nitriilikäsineet, maskit"), qty: (n) => n * 3, unit: boxes },
    { id: "s-towels", name: t("Khăn", "Towels", "Pyyhkeet"), qty: (n) => n * 12, unit: pcs },
    { id: "s-disinfect", name: t("Dung dịch khử khuẩn bề mặt và dụng cụ", "Surface and tool disinfectant", "Pintojen ja välineiden desinfiointiaine"), qty: (n) => n * 2, unit: bottles },
    { id: "s-aid", name: t("Bình chữa cháy, túi sơ cứu", "Fire extinguisher, first-aid kit", "Sammutin, ensiapulaukku"), qty: () => 1, unit: t("bộ", "of each", "kumpaakin") },
  ] },
];

/** The owner's own estimate for a salon with 3-5 chairs and 20-35 m² in Vietnam, in millions of đồng. */
export const VN_BUDGET: { label: T; min: number; max: number }[] = [
  { label: t("Thuê và cọc mặt bằng", "Rent and deposit", "Vuokra ja vakuus"), min: 25, max: 45 },
  { label: t("Sửa chữa, trang trí", "Renovation, decoration", "Remontti, sisustus"), min: 20, max: 40 },
  { label: t("Nội thất", "Furniture", "Kalusteet"), min: 20, max: 35 },
  { label: t("Vật tư, sơn gel", "Supplies, gels", "Tarvikkeet, geelit"), min: 15, max: 25 },
  { label: t("Máy móc, dụng cụ", "Machines, tools", "Laitteet, välineet"), min: 10, max: 15 },
  { label: t("Khai trương, phần mềm", "Opening, software", "Avajaiset, ohjelmistot"), min: 5, max: 10 },
];
export const VN_RESERVE = 75;

/** The stage a toolkit page belongs to, for the "back to your file" strip. */
export function stageOfPath(path: string): Stage | null {
  if (path === COST_PATH) return "money";
  if (path === PREMISES_PATH) return "premises";
  if (path === CHECKLIST_PATHS.VN || path === CHECKLIST_PATHS.FI) return "papers";
  if (path === SUPPLIERS_PATH || path === FORMS_PATHS.nail || path === contractPath("VN") || path === contractPath("FI")) return "prepare";
  if (path === TEMPLATES_PATH) return "open";
  return null;
}

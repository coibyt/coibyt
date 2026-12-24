import type { ToolkitLang } from "./paths";
import type { Block } from "./docx";

/** Finding and renting premises for a nail salon in Vietnam: scoring, checks before signing, deposit note, handover record.
 *  Built from the owner's lesson-2 worksheets (December 2026). The two papers are in Vietnamese in every language, because they are signed there. */
export const PREMISES_CHECKED = "2026-12-24";
type T = Record<ToolkitLang, string>;
const t = (vi: string, en: string, fi: string): T => ({ vi, en, fi });

export const PASS = 60;
export const MAX_SCORE = 75;

/** Whatever the score, no deposit until each of these is a yes. */
export const MUSTS: { id: string; title: T; how: T }[] = [
  { id: "right", title: t("Người ký có quyền cho thuê", "The person signing has the right to let", "Allekirjoittajalla on oikeus vuokrata"), how: t("Xem giấy tờ nhà và CCCD có khớp tên. Nếu thuê lại, cần văn bản đồng ý của chủ nhà gốc.", "Compare the property papers with their ID. For a sublease you need the owner's written consent.", "Vertaa kiinteistön papereita henkilötodistukseen. Alivuokrauksessa tarvitset omistajan kirjallisen suostumuksen.") },
  { id: "use", title: t("Được mở tiệm nail ở địa chỉ này", "A nail salon is allowed at this address", "Kynsisalonki on sallittu tässä osoitteessa"), how: t("Hỏi chủ nhà và nơi đăng ký kinh doanh ở phường, xã. Nhà trong chung cư phải hỏi kỹ hơn.", "Ask the landlord and the commune-level business registration office. Be extra careful in apartment buildings.", "Kysy vuokranantajalta ja paikallisesta rekisteröintitoimistosta. Ole erityisen tarkka kerrostaloissa.") },
  { id: "water", title: t("Có nước vào và thoát nước, hoặc được lắp thêm", "Water and drainage exist, or may be added", "Vesi ja viemäri ovat valmiina tai ne saa lisätä"), how: t("Mở vòi, đổ một xô nước xuống lỗ thoát sàn xem nước rút nhanh không.", "Run the tap and pour a bucket of water into the floor drain to see how fast it goes.", "Avaa hana ja kaada ämpärillinen vettä lattiakaivoon. Katso, kuinka nopeasti se menee alas.") },
  { id: "power", title: t("Điện đủ tải, có chỗ lắp quạt hút", "Enough power and a place for an extractor fan", "Sähkö riittää ja poistotuulettimelle on paikka"), how: t("Nhờ thợ điện xem dây và cầu dao trước. Máy lạnh, đèn, máy hơ và máy mài chạy cùng lúc.", "Have an electrician check the wiring and breakers. Air conditioning, lights, lamps and drills run together.", "Pyydä sähköasentajaa tarkistamaan johdot ja sulakkeet. Ilmastointi, valot, lamput ja porat ovat päällä yhtä aikaa.") },
];

export const CRITERIA: { title: T; items: { id: string; name: T }[] }[] = [
  { title: t("Vị trí và khách hàng", "Location and customers", "Sijainti ja asiakkaat"), items: [
    { id: "a1", name: t("Gần đúng khách của bạn: chung cư, văn phòng, khu dân cư, trường học", "Close to your customers: flats, offices, homes, schools", "Lähellä asiakkaitasi: asuntoja, toimistoja, kouluja") },
    { id: "a2", name: t("Người qua lại đều, đã đếm cả buổi sáng và chiều tối", "Steady foot traffic, counted both morning and evening", "Tasainen ohikulku, laskettu aamulla ja illalla") },
    { id: "a3", name: t("Chỗ để xe máy an toàn, dễ dắt, đủ cho khách ngồi 1–2 tiếng", "Safe, easy motorbike parking for 1–2 hours", "Turvallinen ja helppo pysäköinti 1–2 tunniksi") },
    { id: "a4", name: t("Mặt tiền thoáng, bảng hiệu nhìn thấy từ hai chiều", "Open front, sign visible from both directions", "Avoin julkisivu, kyltti näkyy molemmista suunnista") },
    { id: "a5", name: t("Mát, không bị nắng chiều rọi gắt", "Cool, no harsh afternoon sun", "Viileä, ei paahtavaa iltapäiväaurinkoa") },
  ] },
  { title: t("Điện, nước và hiện trạng", "Power, water and condition", "Sähkö, vesi ja kunto"), items: [
    { id: "b6", name: t("Rộng 20–35 m², ngang từ 3,5 m, vuông vức dễ xếp ghế", "20–35 m², at least 3.5 m wide, regular shape", "20–35 m², leveys vähintään 3,5 m, selkeä muoto") },
    { id: "b7", name: t("Có sẵn nước sạch và ống thoát sàn cho ghế làm chân", "Clean water and a floor drain ready for pedicure chairs", "Vesi ja lattiakaivo valmiina jalkahoitotuoleille") },
    { id: "b8", name: t("Điện đủ cho máy lạnh, máy hơ, máy mài và đèn cùng lúc", "Power for cooling, lamps, drills and lights together", "Sähkö riittää jäähdytykseen, lamppuihin, poriin ja valoihin") },
    { id: "b9", name: t("Giá điện, nước ghi rõ, không cao hơn nhiều so với hóa đơn", "Clear power and water prices, close to the real bill", "Selkeä sähkön ja veden hinta, lähellä oikeaa laskua") },
    { id: "b10", name: t("Có cửa sổ sau, giếng trời hoặc chỗ lắp quạt hút mùi", "Back window, light well or place for an extractor", "Takaikkuna, valokuilu tai paikka poistotuulettimelle") },
    { id: "b11", name: t("Cửa kính, trần, nền, WC còn tốt, ít phải sửa", "Glass, ceiling, floor and WC in good shape", "Lasit, katto, lattia ja WC hyvässä kunnossa") },
  ] },
  { title: t("Đối thủ và tiền thuê", "Competition and rent", "Kilpailu ja vuokra"), items: [
    { id: "c12", name: t("Gần đó có 1–2 tiệm nail đang chạy, tức là có nhu cầu", "1–2 nail salons nearby, so there is demand", "Lähellä 1–2 kynsisalonkia eli kysyntää on") },
    { id: "c13", name: t("Bạn có điểm khác: sạch đẹp hơn, đặt lịch online", "You can stand out: cleaner, online booking", "Voit erottua: siistimpi, verkkovaraus") },
    { id: "c14", name: t("Tiền thuê khoảng 10–15% doanh thu bạn dự kiến", "Rent is about 10–15% of the sales you expect", "Vuokra on noin 10–15 % arvioidusta myynnistä") },
    { id: "c15", name: t("Chủ nhà thiện chí, cho sửa chữa và ký dài hạn", "Willing landlord: renovation and a long lease are fine", "Yhteistyöhaluinen vuokranantaja: remontti ja pitkä sopimus sopivat") },
  ] },
];

export const CHECKS: { title: T; items: { id: string; name: T; write: T; say: T }[] }[] = [
  { title: t("Bốn điều nên thương lượng", "Four things to negotiate", "Neljä neuvoteltavaa asiaa"), items: [
    { id: "free", name: t("Ngày sửa tiệm không tính tiền thuê", "Rent-free days while you renovate", "Vuokravapaat päivät remontin ajaksi"), write: t("Xin 10–15 ngày, sửa nhiều thì xin một tháng. Ghi ngày bắt đầu tính tiền thuê.", "Ask for 10–15 days, or a month for bigger work. Write down the day rent starts.", "Pyydä 10–15 päivää, isompaan remonttiin kuukausi. Kirjaa päivä, jolloin vuokra alkaa."), say: t("Dạ em sửa khoảng hai tuần, anh chị cho em tính tiền thuê từ ngày khai trương được không ạ?", "I need about two weeks to renovate. Could the rent start on opening day?", "Remontti kestää noin kaksi viikkoa. Voisiko vuokra alkaa avajaispäivästä?") },
    { id: "deposit", name: t("Tiền cọc và kỳ trả tiền", "Deposit and payment schedule", "Vakuus ja maksuaikataulu"), write: t("Cọc tối đa 2 tháng, trả tiền từng tháng. Ghi rõ bao nhiêu ngày sau khi trả nhà thì nhận lại cọc.", "At most 2 months' deposit, rent paid monthly. State how many days after leaving you get it back.", "Vakuus enintään 2 kuukautta, vuokra kuukausittain. Kirjaa, monessako päivässä vakuus palautetaan."), say: t("Dạ em xin cọc hai tháng và đóng từng tháng để còn vốn mua đồ ạ.", "Could I pay two months' deposit and then month by month, so I have money for equipment?", "Voisinko maksaa kahden kuukauden vakuuden ja vuokran kuukausittain, jotta rahaa jää laitteisiin?") },
    { id: "term", name: t("Thời hạn và mức tăng giá", "Term and rent increases", "Kesto ja vuokrankorotukset"), write: t("Thuê từ 2–3 năm. Giữ giá 1–2 năm đầu, sau đó ghi mức tăng tối đa, ví dụ 5–10% mỗi năm. Ghi quyền thuê tiếp.", "At least 2–3 years. Fixed rent for 1–2 years, then a cap, for example 5–10% a year. Add a right to renew.", "Vähintään 2–3 vuotta. Kiinteä vuokra 1–2 vuotta, sitten katto, esimerkiksi 5–10 % vuodessa. Lisää jatko-oikeus."), say: t("Dạ mỗi năm tăng tối đa bao nhiêu phần trăm, mình ghi vào hợp đồng được không ạ?", "What is the most the rent can rise each year, and can we write it in?", "Paljonko vuokra voi enintään nousta vuodessa, ja voimmeko kirjata sen?") },
    { id: "alter", name: t("Quyền sửa chữa và sang nhượng", "Right to alter and to transfer", "Oikeus muutoksiin ja siirtoon"), write: t("Ghi được khoan kệ, treo bảng hiệu, lắp ghế làm chân, lắp quạt hút và được sang lại tiệm khi cần.", "Shelves, sign, pedicure chairs and an extractor are allowed, and the lease may be passed on.", "Hyllyt, kyltti, jalkahoitotuolit ja poistotuuletin sallitaan, ja sopimuksen saa siirtää."), say: t("Dạ em xin ghi rõ những chỗ được khoan và lắp, để sau này mình khỏi hiểu nhầm ạ.", "Can we list what I may drill and install, so there are no misunderstandings later?", "Voimmeko luetella, mitä saan porata ja asentaa, jotta väärinkäsityksiä ei tule?") },
  ] },
  { title: t("Năm chỗ dễ mất tiền", "Five places where money is lost", "Viisi kohtaa, joissa raha katoaa"), items: [
    { id: "owner", name: t("Đúng người có quyền cho thuê", "The right person is letting", "Oikea henkilö vuokraa"), write: t("Tên trên giấy tờ nhà khớp CCCD người ký. Thuê lại thì kèm văn bản đồng ý của chủ nhà gốc.", "The name on the property papers matches the signer's ID. For a sublease, attach the owner's written consent.", "Kiinteistön papereiden nimi vastaa allekirjoittajan henkilötodistusta. Alivuokrassa liitä omistajan suostumus."), say: t("Dạ anh chị cho em xem giấy tờ nhà để em ghi đúng vào hợp đồng ạ.", "May I see the property papers so I can write the lease correctly?", "Voinko nähdä kiinteistön paperit, jotta kirjaan tiedot oikein?") },
    { id: "refund", name: t("Khi nào được lấy lại cọc", "When the deposit comes back", "Milloin vakuus palautetaan"), write: t("Ghi từng trường hợp được trả lại 100% và trả trong mấy ngày. Đừng ghi chung chung “lý do chính đáng”.", "List each case with a full refund and the number of days. Avoid vague words such as “good reason”.", "Luettele tapaukset, joissa vakuus palautetaan kokonaan, ja määräaika. Vältä epämääräistä ”hyvää syytä”."), say: t("Dạ nếu phường không cho mở tiệm ở đây thì anh chị trả lại cọc cho em nhé, mình ghi vào giấy ạ.", "If the authorities don't allow a salon here, I get the deposit back. Can we write that down?", "Jos salonkia ei sallita tässä, saan vakuuden takaisin. Voimmeko kirjata sen?") },
    { id: "early", name: t("Chủ nhà lấy lại nhà sớm", "The landlord ends the lease early", "Vuokranantaja päättää sopimuksen ennenaikaisesti"), write: t("Ngoài thời gian báo trước, ghi rõ tổng số tiền bạn nhận: tiền cọc trả lại, cộng khoản đền bao nhiêu, cộng tiền sửa tiệm còn lại.", "Besides the notice period, state the total you receive: deposit back, plus how much compensation, plus the unused renovation cost.", "Irtisanomisajan lisäksi kirjaa kokonaissumma: vakuus takaisin, korvaus ja jäljellä oleva remonttikulu."), say: t("Dạ nếu anh chị cần lấy lại nhà trước hạn thì em được đền bao nhiêu, mình ghi con số ạ.", "If you need the place back early, how much do I receive? Let's write the figure.", "Jos tarvitset tilan takaisin etuajassa, paljonko saan? Kirjataan summa.") },
    { id: "return", name: t("Trả nhà theo tình trạng nào", "Condition when you leave", "Tilan kunto lähtiessä"), write: t("Ghi những gì được để lại như sơn, đèn, vách, và những gì phải tháo.", "List what may stay, such as paint, lights and partitions, and what must go.", "Luettele, mitä saa jättää, kuten maali, valot ja väliseinät, ja mitä pitää purkaa."), say: t("Dạ sau này em trả nhà thì sơn, đèn em để lại được không ạ?", "When I leave, may the paint and lights stay?", "Kun lähden, saavatko maali ja valot jäädä?") },
    { id: "video", name: t("Quay video ngày nhận nhà", "Film the place on handover day", "Kuvaa tila luovutuspäivänä"), write: t("Quay tường, sàn, cửa kính, công tơ điện nước rồi gửi cho chủ nhà. Hai bên ký biên bản bàn giao ở phần 4.", "Film the walls, floor, glass and meters and send it to the landlord. Both sign the handover record in part 4.", "Kuvaa seinät, lattia, lasit ja mittarit ja lähetä video vuokranantajalle. Molemmat allekirjoittavat osan 4 pöytäkirjan."), say: t("Dạ em quay lại hiện trạng rồi gửi anh chị một bản để hai bên cùng giữ nhé.", "I'll film the current condition and send you a copy, so we both have it.", "Kuvaan nykytilan ja lähetän sinulle kopion, niin se on meillä molemmilla.") },
  ] },
];

export const PREMISES_SOURCES = [
  { name: "Tạp chí Tòa án nhân dân: đặt cọc theo Điều 328 Bộ luật Dân sự 2015", url: "https://tapchitoaan.vn/index.php/mot-so-van-de-ve-dat-coc-va-vuong-mac10316.html" },
  { name: "Luật Dương Gia: cho thuê lại cần bên cho thuê đồng ý, Điều 475 Bộ luật Dân sự 2015", url: "https://luatduonggia.vn/phap-luat/ben-thue-nha-co-duoc-phep-cho-thue-lai-nha-khi-chua-hoi-chu-nha-khong/" },
  { name: "Nghị định 168/2025/NĐ-CP về đăng ký doanh nghiệp, hộ kinh doanh", url: "https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-168-2025-nd-cp-ve-dang-ky-doanh-nghiep-119250702175708554.htm" },
  { name: "LuatVietnam: cơ sở thuộc diện quản lý về phòng cháy (Nghị định 105/2025/NĐ-CP)", url: "https://luatvietnam.vn/linh-vuc-khac/danh-muc-co-so-thuoc-dien-quan-ly-ve-phong-chay-chua-chay-883-102227-article.html" },
];

/* ── The two papers ── */
export const ROLES = ["owner", "agent", "sublet"] as const;
export type Role = (typeof ROLES)[number];
/** Typed values; the two ID numbers are never stored, not even on the device. */
export const PAPER_FIELDS = ["city", "date", "aName", "aId", "aHome", "aPhone", "aPaper", "bName", "bId", "bHome", "bPhone", "address", "area", "hold", "rent", "years", "months", "freeDays", "signBy", "refundDays", "handDate", "power", "powerPrice", "water", "waterPrice", "keys"] as const;
export type PaperField = (typeof PAPER_FIELDS)[number];
export const NEVER_STORED: PaperField[] = ["aId", "bId"];
export type Paper = Record<PaperField, string> & { role: Role; cash: boolean };
export const EMPTY_PAPER: Paper = { ...(Object.fromEntries(PAPER_FIELDS.map((f) => [f, ""])) as Record<PaperField, string>), refundDays: "7", role: "owner", cash: false };
export const ROOM = ["Cửa kính, cửa cuốn, khóa", "Tường sơn, trần", "Nền gạch", "Đèn, ổ cắm, cầu dao", "Nước vào, thoát sàn, WC", "Máy lạnh, quạt, thiết bị khác"] as const;
export const ROOM_LABELS: T[] = [
  t("Cửa kính, cửa cuốn, khóa", "Glass door, shutter, locks", "Lasiovi, rullaovi, lukot"),
  t("Tường sơn, trần", "Walls and ceiling", "Seinät ja katto"),
  t("Nền gạch", "Floor", "Lattia"),
  t("Đèn, ổ cắm, cầu dao", "Lights, sockets, breakers", "Valot, pistorasiat, sulakkeet"),
  t("Nước vào, thoát sàn, WC", "Water, floor drain, WC", "Vesi, lattiakaivo, WC"),
  t("Máy lạnh, quạt, thiết bị khác", "Air conditioning, fans, other", "Ilmastointi, tuulettimet, muut"),
];

const D = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
function three(n: number, full: boolean) {
  const [h, c, u] = [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
  const o: string[] = [];
  if (h || full) o.push(D[h], "trăm");
  if (c > 1) o.push(D[c], "mươi");
  else if (c === 1) o.push("mười");
  else if (u && (h || full)) o.push("lẻ");
  if (u) o.push(u === 1 && c > 1 ? "mốt" : u === 5 && c > 0 ? "lăm" : D[u]);
  return o.join(" ");
}
/** 12500000 → "Mười hai triệu năm trăm nghìn đồng" */
export function inWords(n: number) {
  if (!Number.isSafeInteger(n) || n <= 0 || n >= 1e12) return "";
  const parts = [Math.floor(n / 1e9), Math.floor(n / 1e6) % 1000, Math.floor(n / 1e3) % 1000, n % 1000];
  const names = ["tỷ", "triệu", "nghìn", ""];
  let s = "";
  parts.forEach((p, i) => {
    if (p) s += ` ${three(p, s !== "")} ${names[i]}`;
  });
  s = s.trim().replace(/\s+/g, " ");
  return `${s[0].toUpperCase()}${s.slice(1)} đồng`;
}
export const digits = (s: string) => Number(s.replace(/\D/g, "")) || 0;
const dots = (n: number) => "…".repeat(n);
const or = (v: string, n = 12) => v.trim() || dots(n);
const vnd = (v: string) => (digits(v) ? new Intl.NumberFormat("vi-VN").format(digits(v)) : dots(10));
const day = (v: string) => (/^\d{4}-\d\d-\d\d$/.test(v) ? `ngày ${v.slice(8)} tháng ${v.slice(5, 7)} năm ${v.slice(0, 4)}` : `ngày ${dots(2)} tháng ${dots(2)} năm ${dots(3)}`);

const NATION: Block[] = [
  { k: "center", text: "CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", bold: true },
  { k: "center", text: "Độc lập – Tự do – Hạnh phúc", bold: true },
];
const RIGHT: Record<Role, (paper: string) => string> = {
  owner: (p) => `Là chủ sở hữu mặt bằng, theo giấy tờ số: ${p}`,
  agent: (p) => `Được chủ sở hữu ủy quyền cho thuê, theo giấy ủy quyền: ${p}`,
  sublet: (p) => `Đang thuê mặt bằng và được chủ sở hữu đồng ý bằng văn bản cho thuê lại, theo văn bản: ${p}`,
};

export function depositPaper(p: Paper): Block[] {
  const words = inWords(digits(p.hold));
  return [
    ...NATION,
    { k: "title", text: "GIẤY ĐẶT CỌC THUÊ MẶT BẰNG" },
    { k: "center", text: `${or(p.city, 8)}, ${day(p.date)}` },
    { k: "h", text: "Bên nhận đặt cọc (bên cho thuê, gọi là Bên A)" },
    { k: "p", text: `Ông/Bà: ${or(p.aName, 18)}     Số CCCD: ${or(p.aId)}` },
    { k: "p", text: `Địa chỉ: ${or(p.aHome, 20)}     Điện thoại: ${or(p.aPhone, 8)}` },
    { k: "p", text: `${RIGHT[p.role](or(p.aPaper, 14))}.` },
    { k: "h", text: "Bên đặt cọc (bên thuê, gọi là Bên B)" },
    { k: "p", text: `Ông/Bà: ${or(p.bName, 18)}     Số CCCD: ${or(p.bId)}` },
    { k: "p", text: `Địa chỉ: ${or(p.bHome, 20)}     Điện thoại: ${or(p.bPhone, 8)}` },
    { k: "h", text: "Điều 1. Mặt bằng" },
    { k: "p", text: `Địa chỉ: ${or(p.address, 24)}. Diện tích: ${or(p.area, 4)} m². Mục đích thuê: mở tiệm nail, dịch vụ làm đẹp.` },
    { k: "h", text: "Điều 2. Tiền đặt cọc" },
    { k: "p", text: `Bên B đặt cọc cho Bên A số tiền ${vnd(p.hold)} đồng (bằng chữ: ${words || dots(18)}), trả bằng ${p.cash ? "tiền mặt" : "chuyển khoản"}, để bảo đảm hai bên ký hợp đồng thuê mặt bằng.` },
    { k: "h", text: "Điều 3. Những điều đã thống nhất cho hợp đồng thuê" },
    { k: "p", text: `Tiền thuê: ${vnd(p.rent)} đồng mỗi tháng. Thời hạn thuê: ${or(p.years, 3)} năm. Tiền cọc của hợp đồng: ${or(p.months, 3)} tháng tiền thuê. Không tính tiền thuê trong ${or(p.freeDays, 3)} ngày sửa chữa kể từ ngày bàn giao.` },
    { k: "p", text: `Hai bên ký hợp đồng thuê chậm nhất ${day(p.signBy)}. Khi ký, tiền đặt cọc này được trả lại hoặc trừ vào tiền phải trả theo hợp đồng.` },
    { k: "h", text: "Điều 4. Trả lại và mất tiền cọc" },
    { k: "p", text: `4.1. Bên A trả lại 100% tiền cọc trong ${or(p.refundDays, 3)} ngày, không bên nào bị phạt, khi:` },
    { k: "bullet", text: "hai bên không thống nhất được những điều khoản khác của hợp đồng thuê, ngoài các điều đã ghi ở Điều 3;" },
    { k: "bullet", text: "cơ quan nhà nước không chấp nhận đăng ký hoặc mở tiệm nail tại địa chỉ này;" },
    { k: "bullet", text: "mặt bằng bị thiên tai, cháy hoặc hư hỏng nên không dùng được, không do lỗi của bên nào." },
    { k: "p", text: "4.2. Bên A trả lại tiền cọc và trả thêm một khoản bằng số tiền cọc khi Bên A không cho thuê nữa, đổi các điều đã ghi ở Điều 3, hoặc không chứng minh được quyền cho thuê." },
    { k: "p", text: "4.3. Bên B mất tiền cọc khi Bên B không thuê nữa hoặc không đến ký đúng hạn, mà không thuộc các trường hợp ở mục 4.1 và 4.2." },
    { k: "h", text: "Điều 5. Cam kết chung" },
    { k: "p", text: "Trong thời hạn trên, Bên A không nhận cọc và không cho người khác thuê mặt bằng này. Giấy này lập thành hai bản như nhau, mỗi bên giữ một bản. Hai bên đã đọc, hiểu và tự nguyện ký." },
    { k: "sign", a: "BÊN A", b: "BÊN B", line: "(Ký, ghi rõ họ tên)" },
  ];
}

export function handoverPaper(p: Paper, room: { state: string; note: string }[]): Block[] {
  return [
    ...NATION,
    { k: "title", text: "BIÊN BẢN BÀN GIAO MẶT BẰNG" },
    { k: "p", text: `Hôm nay, ${day(p.handDate)}, tại địa chỉ: ${or(p.address, 24)}` },
    { k: "p", text: `Bên giao (Bên A): ${or(p.aName, 18)}     Điện thoại: ${or(p.aPhone, 8)}` },
    { k: "p", text: `Bên nhận (Bên B): ${or(p.bName, 18)}     Điện thoại: ${or(p.bPhone, 8)}` },
    { k: "h", text: "1. Công tơ và chìa khóa" },
    { k: "table", widths: [3, 3, 4], rows: [["Hạng mục", "Chỉ số, số lượng", "Giá thỏa thuận"], ["Công tơ điện", p.power, `${vnd(p.powerPrice)} đ/kWh`], ["Công tơ nước", p.water, `${vnd(p.waterPrice)} đ/m³`], ["Chìa khóa, remote", p.keys, ""]] },
    { k: "h", text: "2. Hiện trạng" },
    { k: "table", widths: [4, 3, 5], rows: [["Hạng mục", "Tình trạng", "Vết nứt, hư hỏng có sẵn"], ...ROOM.map((r, i) => [r, room[i]?.state ?? "", room[i]?.note ?? ""])] },
    { k: "p", text: "Hai bên đã cùng quay video, chụp ảnh hiện trạng và gửi cho nhau trong ngày bàn giao. Video, ảnh và biên bản này dùng để đối chiếu khi trả mặt bằng. Hao mòn do sử dụng bình thường không tính là hư hỏng." },
    { k: "p", text: "Biên bản lập thành hai bản như nhau, mỗi bên giữ một bản." },
    { k: "sign", a: "BÊN GIAO (BÊN A)", b: "BÊN NHẬN (BÊN B)", line: "(Ký, ghi rõ họ tên)" },
  ];
}

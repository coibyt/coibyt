import type { Country, Field, Inputs } from "./calc";
import type { ToolkitLang } from "./paths";

type T = Record<ToolkitLang, string>;
const t = (vi: string, en: string, fi: string): T => ({ vi, en, fi });

/** The one-off costs of a nail salon with 3-5 chairs, item by item. Each group adds up to one box of the calculator.
 *  Quantities and prices come from the owner's own budget sheet for Vietnam (December 2026); other countries start without prices. */
export type ItemField = Extract<Field, "renovation" | "equipment" | "stock" | "launch">;
export interface CostItem { id: string; name: T; unit: T; qty: number; vnd: number; tip: T }

const pcs = t("cái", "pcs", "kpl"), set = t("bộ", "sets", "sarjaa"), pack = t("gói", "lot", "erä");

export const COST_ITEMS: { field: ItemField; title: T; items: CostItem[] }[] = [
  { field: "renovation", title: t("Sửa chữa, trang trí", "Renovation and decoration", "Remontti ja sisustus"), items: [
    { id: "walls", qty: 1, vnd: 12_000_000, unit: pack, name: t("Sơn tường, trần, đi lại điện nước", "Walls, ceiling, wiring and plumbing", "Seinät, katto, sähkö ja vesi"), tip: t("Ưu tiên mặt bằng đã có nền gạch và trần đẹp.", "Look for premises with a good floor and ceiling already in place.", "Suosi tilaa, jossa lattia ja katto ovat valmiiksi hyvät.") },
    { id: "light", qty: 1, vnd: 4_000_000, unit: set, name: t("Đèn chiếu sáng chỗ làm móng", "Lighting for the nail desks", "Työpisteiden valaistus"), tip: t("Chọn ánh sáng trắng hoặc trung tính để thợ nhìn đúng màu.", "Choose white or neutral light so colours look right.", "Valitse valkoinen tai neutraali valo, jotta värit näkyvät oikein.") },
    { id: "decor", qty: 1, vnd: 6_000_000, unit: pack, name: t("Quầy thu ngân, gương, rèm, tranh", "Front desk, mirrors, curtains, pictures", "Kassatiski, peilit, verhot, taulut"), tip: t("Gọn gàng, sạch sẽ quan trọng hơn nhiều đồ.", "Clean and tidy matters more than many things.", "Siisteys on tärkeämpää kuin tavaran määrä.") },
  ] },
  { field: "equipment", title: t("Nội thất, máy móc", "Furniture and machines", "Kalusteet ja laitteet"), items: [
    { id: "desk", qty: 3, vnd: 2_200_000, unit: pcs, name: t("Bàn làm móng tay", "Nail desks", "Kynsipöydät"), tip: t("Bàn thanh lý còn mới thường rẻ hơn nhiều.", "Good second-hand desks often cost much less.", "Hyväkuntoinen käytetty pöytä on usein paljon halvempi.") },
    { id: "chairs", qty: 3, vnd: 1_500_000, unit: set, name: t("Ghế thợ và ghế khách", "Technician and client chairs", "Tekijän ja asiakkaan tuolit"), tip: t("Chọn ghế ngồi êm, dễ lau chùi.", "Pick comfortable chairs that wipe clean.", "Valitse mukavat ja helposti pyyhittävät tuolit.") },
    { id: "pedi", qty: 2, vnd: 5_500_000, unit: set, name: t("Ghế spa làm móng chân, có bồn ngâm", "Pedicure chairs with a foot bath", "Jalkahoitotuolit ja jalka-altaat"), tip: t("Kiểm tra đường cấp và thoát nước trước khi lắp.", "Check the water supply and drain before fitting.", "Tarkista vesiliitäntä ja viemäri ennen asennusta.") },
    { id: "shelf", qty: 1, vnd: 3_500_000, unit: set, name: t("Kệ sơn gel và tủ đựng vật tư", "Polish shelves and a supply cabinet", "Lakkahyllyt ja tarvikekaappi"), tip: t("Kệ treo tường giúp tiệm nhỏ rộng hơn.", "Wall shelves save space in a small salon.", "Seinähyllyt säästävät tilaa.") },
    { id: "lamp", qty: 4, vnd: 650_000, unit: pcs, name: t("Đèn hơ gel", "Gel lamps", "Geelilamput"), tip: t("Đừng tiết kiệm khoản này: đèn tốt giúp gel khô đều và bền. Có một cái dự phòng.", "Don't save here: a good lamp cures evenly. Keep one spare.", "Älä säästä tässä: hyvä lamppu kovettaa tasaisesti. Pidä yksi varalla.") },
    { id: "drill", qty: 3, vnd: 1_200_000, unit: pcs, name: t("Máy mài móng", "Nail drills", "Kynsiporat"), tip: t("Chọn máy êm, ít rung tay.", "Choose a quiet one with little vibration.", "Valitse hiljainen ja vähän tärisevä.") },
    { id: "dust", qty: 3, vnd: 450_000, unit: pcs, name: t("Máy hút bụi móng để bàn", "Desk dust extractors", "Pöytäpölynimurit"), tip: t("Bỏ qua nếu bàn đã có sẵn máy hút.", "Skip this if the desk has one built in.", "Ohita, jos pöydässä on imuri valmiina.") },
    { id: "tools", qty: 4, vnd: 600_000, unit: set, name: t("Bộ kềm, dũa, cọ vẽ, đẩy da", "Nippers, files, brushes, pushers", "Pihdit, viilat, siveltimet, työntimet"), tip: t("Mua dư kềm để kịp tiệt trùng giữa các lượt khách.", "Buy spare nippers so there is time to sterilise between clients.", "Osta varapihtejä, jotta ehdit steriloida asiakkaiden välillä.") },
    { id: "steril", qty: 1, vnd: 1_800_000, unit: pcs, name: t("Máy tiệt trùng dụng cụ", "Tool steriliser", "Välineiden sterilointilaite"), tip: t("Đặt ở chỗ khách nhìn thấy để khách yên tâm.", "Put it where clients can see it.", "Sijoita se asiakkaiden näkyville.") },
  ] },
  { field: "stock", title: t("Vật tư, sơn gel ban đầu", "First supplies and gels", "Ensimmäiset tarvikkeet ja geelit"), items: [
    { id: "colours", qty: 1, vnd: 8_000_000, unit: set, name: t("Sơn gel 100–120 màu bán chạy", "100–120 popular gel colours", "100–120 suosittua geelilakkaa"), tip: t("Tập trung màu nude, thạch, đỏ, trắng, đen. Đừng ôm màu lạ.", "Focus on nude, jelly, red, white and black. Leave unusual colours for later.", "Keskity nude-, jelly-, puna-, valko- ja mustasävyihin. Jätä erikoisvärit myöhemmäksi.") },
    { id: "base", qty: 1, vnd: 3_500_000, unit: pack, name: t("Sơn nền, sơn phủ, cứng móng, liên kết", "Base, top, builder and bonder", "Alus- ja päällyslakat, kovettajat, tartunta-aineet"), tip: t("Chọn hãng tốt để ít phải sửa miễn phí.", "A good brand means fewer free repairs.", "Hyvä merkki vähentää ilmaisia korjauksia.") },
    { id: "build", qty: 1, vnd: 3_000_000, unit: pack, name: t("Bột đắp, gel đắp, móng úp, keo", "Acrylic, builder gel, tips, glue", "Akryyli, rakennegeeli, tipit, liima"), tip: t("Nhập đủ dùng 1–2 tháng đầu.", "Buy enough for the first 1–2 months.", "Osta 1–2 ensimmäisen kuukauden tarve.") },
    { id: "extras", qty: 1, vnd: 3_500_000, unit: pack, name: t("Charm, đá, nhũ, bông, cồn", "Charms, stones, glitter, cotton, alcohol", "Korut, kivet, glitterit, vanu, alkoholi"), tip: t("Đừng ôm phụ kiện theo trend, dễ tồn kho.", "Don't stock up on trend items: they are left over.", "Älä hamstraa trendituotteita: ne jäävät varastoon.") },
  ] },
  { field: "launch", title: t("Đăng ký, bảng hiệu, khai trương", "Registration, sign, opening", "Rekisteröinti, kyltti, avajaiset"), items: [
    { id: "sign", qty: 1, vnd: 6_000_000, unit: set, name: t("Bảng hiệu mặt tiền, hộp đèn", "Shop sign and light box", "Kyltti ja valomainos"), tip: t("Đơn giản, đọc được từ xa. Hỏi quy định treo biển trước khi đặt.", "Simple and readable from afar. Ask about sign rules before you order.", "Yksinkertainen ja kauas näkyvä. Kysy kylttisäännöistä ennen tilausta.") },
    { id: "register", qty: 1, vnd: 1_500_000, unit: pack, name: t("Thủ tục đăng ký kinh doanh", "Business registration", "Yrityksen rekisteröinti"), tip: t("Làm sớm, trước ngày khai trương.", "Do it early, before opening day.", "Hoida ajoissa ennen avajaisia.") },
    { id: "prints", qty: 1, vnd: 1_500_000, unit: pack, name: t("Menu, bảng giá, thẻ tích điểm, băng rôn", "Menu, price list, loyalty cards, banner", "Hinnasto, kanta-asiakaskortit, banderolli"), tip: t("Ghi giá rõ ràng, dễ hiểu.", "Keep the prices clear.", "Pidä hinnat selkeinä.") },
    { id: "ads", qty: 1, vnd: 4_000_000, unit: pack, name: t("Khai trương và quảng cáo tháng đầu", "Opening day and first-month adverts", "Avajaiset ja ensimmäisen kuun mainonta"), tip: t("Chạy quảng cáo trong bán kính 3–5 km quanh tiệm.", "Advertise within 3–5 km of the salon.", "Mainosta 3–5 km:n säteellä salongista.") },
    { id: "online", qty: 1, vnd: 1_000_000, unit: pack, name: t("Wifi và đặt lịch online", "Wifi and online booking", "Wifi ja verkkovaraus"), tip: t("Gắn link đặt lịch lên Facebook, TikTok và Google Maps từ ngày đầu.", "Put the booking link on Facebook, TikTok and Google Maps from day one.", "Lisää varauslinkki Facebookiin, TikTokiin ja Google Mapsiin heti alussa.") },
  ] },
];

/** [quantity, unit price] by item id. */
export type ItemValues = Record<string, [number, number]>;
export const defaultItems = (c: Country): ItemValues => Object.fromEntries(COST_ITEMS.flatMap((g) => g.items.map((i) => [i.id, [i.qty, c === "VN" ? i.vnd : 0]])));
export const groupSum = (field: ItemField, v: ItemValues) => COST_ITEMS.find((g) => g.field === field)!.items.reduce((n, i) => n + v[i.id][0] * v[i.id][1], 0);

/** Where the one-off money goes. */
export const SPLIT: { title: T; of: (i: Inputs) => number }[] = [
  { title: t("Tiền cọc và thuê trước khi mở", "Deposit and rent before opening", "Vakuus ja vuokra ennen avajaisia"), of: (i) => i.rent * (i.depositMonths + i.preRent) },
  ...COST_ITEMS.map((g) => ({ title: g.title, of: (i: Inputs) => i[g.field] })),
];

/** The share of the owner's money that should at most go into opening; the rest stays as a reserve. */
export const MAX_SPEND = 70;

export const COST_EXTRA: Record<ToolkitLang, {
  cash: string; cashNote: string; have: string; spare: string; short: string; shortHelp: string; share: (n: string) => string; shareOk: string; shareHigh: string;
  items: string; itemsLead: string; itemsEmpty: string; qty: string; price: string; use: (sum: string) => string; differs: (sum: string) => string; split: string;
}> = {
  vi: {
    cash: "Vốn bạn đang có", cashNote: "Nhập số tiền mặt của bạn để biết đủ hay thiếu. Không tính khoản vay nóng.", have: "Vốn đang có", spare: "Còn dư", short: "Còn thiếu",
    shortHelp: "Hãy giảm quy mô, bớt món mua hoặc gom thêm vốn trước khi đặt cọc.",
    share: (n) => `Chi một lần chiếm ${n}% vốn đang có.`, shareOk: "Nằm trong mức nên giữ, tối đa 70%.", shareHigh: "Nên giữ tối đa 70% để còn tiền dự phòng.",
    items: "Tính từng món cho tiệm nail", itemsLead: "Sửa số lượng và đơn giá theo báo giá thật. Tổng của mỗi nhóm tự vào ô ở trên.", itemsEmpty: "Nhập đơn giá ở nước bạn, tổng của mỗi nhóm sẽ thay số ví dụ ở trên.",
    qty: "Số lượng", price: "Đơn giá", use: (n) => `Dùng ${n} trong bảng tính`, differs: (n) => `Ô ở trên đang là ${n}.`, split: "Tiền đầu tư chia vào đâu",
  },
  en: {
    cash: "Money you have now", cashNote: "Enter your own cash to see if it is enough. Leave out expensive quick loans.", have: "Money you have", spare: "Left over", short: "Still missing",
    shortHelp: "Start smaller, buy less or save more before you pay a deposit.",
    share: (n) => `One-off costs take ${n}% of the money you have.`, shareOk: "That is within the suggested limit of 70%.", shareHigh: "Aim for 70% at most, so a reserve is left.",
    items: "Work it out item by item for a nail salon", itemsLead: "Change quantities and prices to match real quotes. Each group's total goes into the box above.", itemsEmpty: "Enter prices from your country. Each group's total replaces the example above.",
    qty: "Quantity", price: "Unit price", use: (n) => `Use ${n} in the calculator`, differs: (n) => `The box above says ${n}.`, split: "Where the one-off money goes",
  },
  fi: {
    cash: "Rahaa käytettävissä", cashNote: "Syötä omat rahasi, niin näet riittävätkö ne. Älä laske mukaan kalliita pikalainoja.", have: "Rahaa käytettävissä", spare: "Jää yli", short: "Puuttuu vielä",
    shortHelp: "Aloita pienemmin, osta vähemmän tai säästä lisää ennen vakuuden maksamista.",
    share: (n) => `Kertakulut vievät ${n} % rahoistasi.`, shareOk: "Se on suositellun 70 %:n rajoissa.", shareHigh: "Pidä osuus enintään 70 %:ssa, jotta puskuria jää.",
    items: "Laske tuote kerrallaan kynsisalongille", itemsLead: "Muuta määrät ja hinnat oikeiden tarjousten mukaan. Ryhmän summa siirtyy yllä olevaan kenttään.", itemsEmpty: "Syötä oman maasi hinnat. Ryhmän summa korvaa yllä olevan esimerkin.",
    qty: "Määrä", price: "Yksikköhinta", use: (n) => `Käytä laskurissa ${n}`, differs: (n) => `Yllä olevassa kentässä on ${n}.`, split: "Mihin kertakulut menevät",
  },
};

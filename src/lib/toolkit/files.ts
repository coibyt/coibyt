import type { ToolkitLang } from "./paths";

/** The files scripts/salon-templates.py writes to public/salon-files. */
export interface TemplateFile { slug: string; type: "xlsx" | "docx"; draft?: boolean; text: Record<ToolkitLang, { title: string; inside: string }> }

export const FILES: TemplateFile[] = [
  { slug: "opening-budget", type: "xlsx", text: {
    vi: { title: "Dự toán mở tiệm", inside: "Danh sách các khoản chi một lần và mỗi tháng, cột báo giá thật, đã trả và còn phải trả. Tự cộng ra tổng vốn." },
    en: { title: "Opening budget", inside: "One-off and monthly costs, with columns for real quotes, paid and still to pay. Adds up the money you need." },
    fi: { title: "Aloitusbudjetti", inside: "Kertakulut ja kuukausikulut sekä sarakkeet tarjouksille, maksetuille ja maksamattomille. Laskee tarvittavan pääoman." } } },
  { slug: "payroll", type: "xlsx", text: {
    vi: { title: "Bảng lương, hoa hồng, thưởng", inside: "Lương cứng hoặc theo giờ, hoa hồng dịch vụ và bán hàng, thưởng khi đạt doanh thu, tiền tip, tiền ứng. Dùng cho 12 người." },
    en: { title: "Pay, commission and bonus", inside: "Base or hourly pay, commission on services and products, bonus at a sales target, tips and advances. For up to 12 people." },
    fi: { title: "Palkka, provisio ja bonus", inside: "Perus- tai tuntipalkka, provisio palveluista ja tuotteista, bonus myyntirajasta, tipit ja ennakot. Enintään 12 henkilölle." } } },
  { slug: "cash-book", type: "xlsx", text: {
    vi: { title: "Sổ thu chi", inside: "Ghi từng khoản thu, chi trong 1.000 dòng. Trang thứ hai tự cộng theo tháng và theo nhóm." },
    en: { title: "Cash book", inside: "1,000 rows for money in and out. The second sheet adds it up by month and by group." },
    fi: { title: "Kassakirja", inside: "1 000 riviä tuloille ja menoille. Toinen välilehti laskee summat kuukausittain ja ryhmittäin." } } },
  { slug: "stock-list", type: "xlsx", text: {
    vi: { title: "Sổ kho vật tư", inside: "Ghi hàng nhập và hàng đã dùng. File tự tính số còn lại và nhắc món nào cần mua thêm." },
    en: { title: "Stock list", inside: "Note what comes in and what is used. The file works out what is left and flags what to reorder." },
    fi: { title: "Varastolista", inside: "Merkitse saapuneet ja käytetyt tarvikkeet. Tiedosto laskee jäljellä olevan määrän ja näyttää, mitä pitää tilata." } } },
  { slug: "lease-review", type: "docx", text: {
    vi: { title: "Phiếu kiểm tra hợp đồng thuê", inside: "Những câu cần hỏi chủ nhà về tiền, sửa chữa, thời hạn và 5 điều khoản dễ mất tiền." },
    en: { title: "Lease review sheet", inside: "Questions for the landlord about money, repairs and the term, plus 5 terms that often cost money." },
    fi: { title: "Vuokrasopimuksen tarkistuslista", inside: "Kysymykset vuokranantajalle rahasta, korjauksista ja kestosta sekä 5 ehtoa, jotka tulevat usein kalliiksi." } } },
  { slug: "chair-rental", type: "docx", draft: true, text: {
    vi: { title: "Thỏa thuận thuê ghế", inside: "Cho thợ tự kinh doanh thuê ghế: tiền cố định hoặc phần trăm, tiền của khách, trách nhiệm và cách dừng." },
    en: { title: "Chair rental agreement", inside: "For self-employed renters: fixed fee or percentage, customers' payments, responsibility and ending it." },
    fi: { title: "Tuolivuokrasopimus", inside: "Itsenäiselle yrittäjälle: kiinteä vuokra tai prosentti, asiakkaiden maksut, vastuu ja päättäminen." } } },
  { slug: "staff-terms", type: "docx", draft: true, text: {
    vi: { title: "Phiếu chốt điều kiện làm việc", inside: "Những điều cần thống nhất với thợ trước khi soạn hợp đồng: giờ làm, lương, hoa hồng, tip, làm lại và nghỉ việc." },
    en: { title: "Working terms sheet", inside: "What to settle with staff before the contract: hours, pay, commission, tips, redos and leaving." },
    fi: { title: "Työehtojen muistio", inside: "Mitä työntekijän kanssa sovitaan ennen sopimusta: työaika, palkka, provisio, tipit, uusintatyöt ja päättyminen." } } },
];

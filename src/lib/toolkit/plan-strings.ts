import type { ToolkitLang } from "./paths";
import type { PlanCountry, Stage } from "./plan";

export interface PlanText {
  name: string; title: string; lead: string; metaTitle: string; meta: string; back: string; backButton: string;
  about: string; country: string; countries: Record<PlanCountry, string>; seats: string; date: string; staff: string; yes: string; no: string; form: string;
  sales: Record<PlanCountry, string>; under: string; over: string; salesHint: (sum: string) => string;
  progress: (a: number, b: number) => string; nextUp: string; stages: Record<Stage, [string, string]>;
  by: (d: string) => string; late: (d: string) => string; daysBefore: (n: number) => string; must: string; takes: string; costs: string; source: string; ask: string;
  total: string; oneOff: string; reserveOf: (n: number) => string; ownPay: string; clients: string; thin: string; noOwnPay: string; example: string; enterOwn: string; reserveMonths: string; months: (n: number) => string;
  rangeTitle: string; rangeUnit: string; toOpen: string; really: string; rangeNote: string;
  rent: string; rentNote: (deposit: string, capital: string) => string; shopping: (n: number) => string; shoppingNote: string;
  habits: string; every: Record<"day" | "week" | "pay" | "month", string>; calendar: string; calendarNote: string; everyMonth: string; then: string; openingDay: string;
  keep: string; keepBody: string; print: string; ics: string; disclaimer: string;
  leaving: { title: string; lead: string; last: string; rental: string; reset: string; before: string; onLast: string; days: (n: number) => string; work: (n: number) => string; asked: string; soon: string };
}

export const PLAN_TEXT: Record<ToolkitLang, PlanText> = {
  vi: {
    name: "Hồ sơ mở tiệm nail", title: "Hồ sơ mở tiệm nail, từ đồng vốn đầu tiên đến năm đầu mở cửa",
    lead: "Chọn nước, số ghế và ngày khai trương. Bạn có ngay danh sách việc cần làm, hạn của từng việc và biểu mẫu đi kèm.",
    metaTitle: "Hồ sơ mở tiệm nail: chi phí, giấy phép, thuế, hợp đồng", meta: "Lộ trình mở tiệm nail ở Việt Nam và Phần Lan: vốn, quỹ dự phòng, thuê mặt bằng, giấy phép, vật tư, hợp đồng thợ và lịch thuế năm đầu. Miễn phí.",
    back: "Trang này thuộc Hồ sơ mở tiệm nail, chặng", backButton: "Về hồ sơ của bạn",
    about: "Tiệm của bạn", country: "Mở ở đâu", countries: { VN: "Việt Nam", FI: "Phần Lan" }, seats: "Số ghế làm nail", date: "Ngày khai trương dự kiến", staff: "Có thuê thợ không", yes: "Có", no: "Không", form: "Loại hình",
    sales: { VN: "Doanh thu một năm so với 1 tỷ đồng", FI: "Doanh thu một năm so với 20.000 €" }, under: "Không quá", over: "Trên mức", salesHint: (s) => `Theo bảng tính của bạn: khoảng ${s} một năm.`,
    progress: (a, b) => `Đã xong ${a} trên ${b} việc`, nextUp: "Việc tiếp theo",
    stages: { money: ["Tính tiền", "Biết cần bao nhiêu trước khi đặt cọc."], premises: ["Mặt bằng", "Đọc kỹ rồi mới ký."], papers: ["Giấy tờ", "Đăng ký, giấy phép, thuế và bảo hiểm."], prepare: ["Chuẩn bị tiệm", "Vật tư, vệ sinh, thợ và hợp đồng."], open: ["Khi đã mở", "Việc hằng ngày và lịch thuế năm đầu."] },
    by: (d) => `Trước ${d}`, late: (d) => `Nên làm ngay (hạn gợi ý ${d})`, daysBefore: (n) => `${n} ngày trước khai trương`, must: "Bắt buộc", takes: "Thời gian chờ", costs: "Lệ phí", source: "Nguồn", ask: "Các nguồn chưa thống nhất hoặc còn chờ hướng dẫn. Hỏi cơ quan quản lý trước khi làm.",
    total: "Tổng vốn nên có", oneOff: "Tiền để mở cửa", reserveOf: (n) => `Quỹ dự phòng ${n} tháng`, ownPay: "Tiền công của bạn mỗi tháng (đã tính)", clients: "Số khách cần mỗi ngày để đủ chi phí",
    thin: "Quỹ dưới 3 tháng là mỏng: tiệm mới thường cần vài tháng mới đông khách.", noOwnPay: "Bạn chưa tính tiền công cho mình. Hãy thêm vào để biết số vốn thật.", example: "Trong bảng còn số ví dụ. Nhập số của bạn để có kết quả đúng.", enterOwn: "Nhập số của tôi", reserveMonths: "Quỹ dự phòng", months: (n) => `${n} tháng`,
    rangeTitle: "Khoảng chi phí tham khảo cho tiệm 3–5 ghế", rangeUnit: "Tiệm 20–35 m² ở Việt Nam, tính bằng triệu đồng", toOpen: "Tiền để mở cửa", really: "Vốn thật cần có", rangeNote: "Đây là số ước tính để so sánh, giá thật tùy thành phố. Quỹ 75 triệu chưa có tiền công của chủ tiệm.",
    rent: "Tiền thuê một tháng", rentNote: (d, k) => `Tiền cọc thành ${d}, tổng vốn thành ${k}. Số này lưu luôn vào bảng tính vốn.`,
    shopping: (n) => `Danh sách mua cho ${n} ghế`, shoppingNote: "Số lượng gợi ý để bắt đầu. Đổi số ghế ở đầu trang thì danh sách tự tính lại.",
    habits: "Việc làm đều", every: { day: "Mỗi ngày", week: "Mỗi tuần", pay: "Mỗi lần trả lương", month: "Mỗi tháng" }, calendar: "Lịch thuế và báo cáo năm đầu", calendarNote: "Tính từ ngày khai trương của bạn. Hạn rơi vào cuối tuần hay ngày lễ có thể được dời, hãy xem lại với cơ quan thuế.", everyMonth: "Sau đó mỗi tháng một lần", then: "Sau đó:", openingDay: "Khai trương tiệm",
    keep: "Giữ hồ sơ bên mình", keepBody: "In ra hoặc lưu PDF để mang theo khi gặp chủ nhà, kế toán. Tệp lịch nhắc bạn trước mỗi hạn một tuần. Mọi thứ bạn nhập chỉ lưu trên máy này.", print: "In hoặc lưu PDF", ics: "Thêm hạn vào lịch",
    leaving: { title: "Khi thợ nghỉ việc", lead: "Dùng khi thợ xin nghỉ hoặc bạn cho thợ nghỉ. Nhập ngày làm cuối để biết hạn từng việc.", last: "Ngày làm cuối của thợ", rental: "Người thuê ghế không phải là nhân viên: làm theo điều khoản chấm dứt trong hợp đồng thuê ghế.", reset: "Xóa để dùng cho thợ khác", before: "Trước ngày làm cuối", onLast: "Đúng ngày làm cuối", days: (n) => `Trong ${n} ngày sau ngày làm cuối`, work: (n) => `Trong ${n} ngày làm việc sau ngày làm cuối`, asked: "Khi thợ yêu cầu", soon: "Ngay khi thợ nghỉ" },
    disclaimer: "Thông tin để tham khảo, không thay cho tư vấn thuế hay luật. Quy định thay đổi thường xuyên, hãy hỏi kế toán hoặc cơ quan quản lý trước khi quyết định.",
  },
  en: {
    name: "Nail salon opening file", title: "Your nail salon opening file, from first budget to first year",
    lead: "Choose the country, number of chairs and opening date. You get the tasks, a date for each one and the templates that go with it.",
    metaTitle: "Opening a nail salon: costs, permits, tax, contracts", meta: "A step-by-step plan for opening a nail salon in Vietnam or Finland: capital, reserve, lease, permits, supplies, staff contracts and first-year tax dates. Free.",
    back: "This page is part of the nail salon opening file, stage", backButton: "Back to your file",
    about: "Your salon", country: "Where you open", countries: { VN: "Vietnam", FI: "Finland" }, seats: "Nail chairs", date: "Planned opening day", staff: "Will you hire staff", yes: "Yes", no: "No", form: "Business form",
    sales: { VN: "Yearly sales against 1 billion đồng", FI: "Yearly sales against €20,000" }, under: "Up to it", over: "Above it", salesHint: (s) => `Your calculator says about ${s} a year.`,
    progress: (a, b) => `${a} of ${b} tasks done`, nextUp: "Next task",
    stages: { money: ["Money", "Know what you need before you pay a deposit."], premises: ["Premises", "Read first, sign later."], papers: ["Paperwork", "Registration, permits, tax and insurance."], prepare: ["Get ready", "Supplies, hygiene, staff and contracts."], open: ["Once open", "Daily routines and first-year tax dates."] },
    by: (d) => `By ${d}`, late: (d) => `Do this now (suggested date ${d})`, daysBefore: (n) => `${n} days before opening`, must: "Required", takes: "Waiting time", costs: "Fee", source: "Source", ask: "Sources differ or guidance is still pending. Ask the authority first.",
    total: "Money you should have", oneOff: "Money to open the doors", reserveOf: (n) => `Reserve for ${n} ${n === 1 ? "month" : "months"}`, ownPay: "Your own monthly pay (included)", clients: "Customers a day to cover costs",
    thin: "Less than 3 months is thin: a new salon often needs a few months to fill up.", noOwnPay: "You have not counted your own pay. Add it to see the real sum.", example: "Some numbers are still examples. Enter your own for a true result.", enterOwn: "Enter my numbers", reserveMonths: "Reserve", months: (n) => `${n} ${n === 1 ? "month" : "months"}`,
    rangeTitle: "Typical costs for a salon with 3–5 chairs", rangeUnit: "A 20–35 m² salon in Vietnam, in millions of đồng", toOpen: "Money to open the doors", really: "Money you really need", rangeNote: "Estimates for comparison; real prices depend on the city. The reserve of 75 million does not include the owner's pay.",
    rent: "Monthly rent", rentNote: (d, k) => `The deposit becomes ${d} and the total ${k}. The calculator is updated too.`,
    shopping: (n) => `Shopping list for ${n} ${n === 1 ? "chair" : "chairs"}`, shoppingNote: "Suggested starting quantities. Change the number of chairs at the top and the list follows.",
    habits: "Routines", every: { day: "Every day", week: "Every week", pay: "Every payday", month: "Every month" }, calendar: "First-year tax and reporting dates", calendarNote: "Counted from your opening day. A deadline on a weekend or holiday may move, so check with the tax office.", everyMonth: "Then once a month", then: "Then:", openingDay: "Salon opening day",
    keep: "Keep your file at hand", keepBody: "Print it or save a PDF to take to your landlord or accountant. The calendar file reminds you a week before each date. What you enter stays on this device.", print: "Print or save PDF", ics: "Add dates to calendar",
    leaving: { title: "When a technician leaves", lead: "Use this when someone resigns or you end the job. Enter the last day to see each deadline.", last: "The technician's last day", rental: "Someone renting a chair is not staff: follow the ending terms in the chair rental contract.", reset: "Clear for the next person", before: "Before the last day", onLast: "On the last day", days: (n) => `Within ${n} days of the last day`, work: (n) => `Within ${n} working days of the last day`, asked: "When the worker asks", soon: "As soon as they leave" },
    disclaimer: "For information only, not tax or legal advice. Rules change often, so ask an accountant or the authority before you decide.",
  },
  fi: {
    name: "Kynsistudion avauskansio", title: "Kynsistudion avauskansio ensimmäisestä budjetista ensimmäiseen vuoteen",
    lead: "Valitse maa, tuolien määrä ja avajaispäivä. Saat tehtävät, päivämäärän jokaiselle ja niihin kuuluvat mallit.",
    metaTitle: "Kynsistudion perustaminen: kulut, luvat, verot", meta: "Vaiheittainen suunnitelma kynsistudion avaamiseen Suomessa tai Vietnamissa: pääoma, puskuri, vuokra, luvat, tarvikkeet, työsopimukset ja verokalenteri.",
    back: "Tämä sivu kuuluu kynsistudion avauskansioon, vaihe", backButton: "Takaisin kansioon",
    about: "Salonkisi", country: "Missä avaat", countries: { VN: "Vietnam", FI: "Suomi" }, seats: "Kynsipaikkoja", date: "Suunniteltu avajaispäivä", staff: "Palkkaatko työntekijöitä", yes: "Kyllä", no: "En", form: "Yritysmuoto",
    sales: { VN: "Vuosimyynti verrattuna miljardiin dongiin", FI: "Vuosimyynti verrattuna 20 000 euroon" }, under: "Enintään", over: "Yli", salesHint: (s) => `Laskurisi mukaan noin ${s} vuodessa.`,
    progress: (a, b) => `${a}/${b} tehtävää valmiina`, nextUp: "Seuraava tehtävä",
    stages: { money: ["Raha", "Tiedä tarve ennen kuin maksat vakuuden."], premises: ["Liiketila", "Lue ensin, allekirjoita sitten."], papers: ["Paperit", "Rekisteröinti, luvat, verot ja vakuutukset."], prepare: ["Valmistelut", "Tarvikkeet, hygienia, tekijät ja sopimukset."], open: ["Avaamisen jälkeen", "Päivän rutiinit ja ensimmäisen vuoden veropäivät."] },
    by: (d) => `Viimeistään ${d}`, late: (d) => `Tee nyt (suositus ${d})`, daysBefore: (n) => `${n} päivää ennen avajaisia`, must: "Pakollinen", takes: "Käsittelyaika", costs: "Maksu", source: "Lähde", ask: "Lähteet eroavat tai ohjeistus on kesken. Kysy ensin viranomaiselta.",
    total: "Tarvittava pääoma", oneOff: "Rahaa ovien avaamiseen", reserveOf: (n) => `Puskuri ${n} kk`, ownPay: "Oma palkkasi kuukaudessa (mukana)", clients: "Asiakkaita päivässä kulujen kattamiseen",
    thin: "Alle 3 kuukauden puskuri on ohut: uusi salonki täyttyy usein vasta kuukausien päästä.", noOwnPay: "Oma palkkasi puuttuu. Lisää se, niin näet todellisen summan.", example: "Osa luvuista on vielä esimerkkejä. Syötä omasi, niin tulos pitää paikkansa.", enterOwn: "Syötä omat luvut", reserveMonths: "Puskuri", months: (n) => `${n} kk`,
    rangeTitle: "Suuntaa antavat kulut 3–5 tuolin salongille", rangeUnit: "20–35 m²:n salonki Vietnamissa, miljoonaa dongia", toOpen: "Rahaa ovien avaamiseen", really: "Todellinen tarve", rangeNote: "Arvioita vertailuun; todelliset hinnat riippuvat kaupungista. 75 miljoonan puskurissa ei ole omistajan palkkaa.",
    rent: "Vuokra kuukaudessa", rentNote: (d, k) => `Vakuus on nyt ${d} ja kokonaissumma ${k}. Luku päivittyy myös laskuriin.`,
    shopping: (n) => `Ostoslista: ${n} ${n === 1 ? "tuoli" : "tuolia"}`, shoppingNote: "Suositeltu aloitusmäärä. Muuta tuolien määrää sivun alussa, niin lista päivittyy.",
    habits: "Rutiinit", every: { day: "Joka päivä", week: "Joka viikko", pay: "Joka palkanmaksussa", month: "Joka kuukausi" }, calendar: "Ensimmäisen vuoden vero- ja ilmoituspäivät", calendarNote: "Laskettu avajaispäivästäsi. Viikonloppuun tai pyhään osuva määräpäivä voi siirtyä, joten tarkista verottajalta.", everyMonth: "Sen jälkeen kerran kuukaudessa", then: "Sen jälkeen:", openingDay: "Salongin avajaiset",
    keep: "Pidä kansio mukana", keepBody: "Tulosta tai tallenna PDF vuokranantajaa ja kirjanpitäjää varten. Kalenteritiedosto muistuttaa viikkoa ennen. Syöttämäsi tiedot jäävät tälle laitteelle.", print: "Tulosta tai tallenna PDF", ics: "Lisää päivät kalenteriin",
    leaving: { title: "Kun työntekijä lähtee", lead: "Käytä, kun työntekijä irtisanoutuu tai sinä päätät työsuhteen. Syötä viimeinen päivä, niin näet määräajat.", last: "Työntekijän viimeinen päivä", rental: "Tuolin vuokraaja ei ole työntekijä: noudata tuolivuokrasopimuksen päättämisehtoja.", reset: "Tyhjennä seuraavaa varten", before: "Ennen viimeistä päivää", onLast: "Viimeisenä päivänä", days: (n) => `${n} päivän kuluessa viimeisestä päivästä`, work: (n) => `${n} työpäivän kuluessa viimeisestä päivästä`, asked: "Työntekijän pyynnöstä", soon: "Heti työn päätyttyä" },
    disclaimer: "Tiedoksi, ei vero- tai lakineuvontaa. Säännöt muuttuvat usein, joten kysy kirjanpitäjältä tai viranomaiselta ennen päätöstä.",
  },
};

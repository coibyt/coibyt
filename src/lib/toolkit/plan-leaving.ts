import { addDays, type Day } from "./plan-dates";
import type { DocKey, PlanCountry, SourceKey, T } from "./plan";

const t = (vi: string, en: string, fi: string): T => ({ vi, en, fi });

/** When a step is due, counted from the technician's last day.
 *  work: working days, Sundays left out. Saturdays count and holidays are ignored, so the date is never too late. */
export type LeaveWhen = { k: "before" } | { k: "last" } | { k: "days"; n: number } | { k: "work"; n: number } | { k: "asked" } | { k: "soon" };
export interface LeaveStep { id: string; when: LeaveWhen; title: T; how: T; list?: T[]; must?: boolean; docs: DocKey[]; src?: SourceKey[] }

export function leaveDue(w: LeaveWhen, last: Day): Day | null {
  if (w.k === "last") return last;
  if (w.k === "days") return addDays(last, w.n);
  if (w.k !== "work") return null;
  let d = last;
  for (let left = w.n; left > 0; ) {
    d = addDays(d, 1);
    if (new Date(`${d}T00:00:00Z`).getUTCDay() !== 0) left--;
  }
  return d;
}

const handover: LeaveStep = {
  id: "l-handover", when: { k: "before" },
  title: t("Bàn giao lịch khách, chìa khóa và đồ nghề", "Hand over bookings, keys and tools", "Siirrä varaukset, avaimet ja välineet"),
  how: t("Báo khách đã hẹn và mời họ chọn thợ khác. Nhận lại chìa khóa, đồ của tiệm, rồi khóa quyền vào lịch và đổi mật khẩu dùng chung.", "Tell booked customers and offer them another technician. Collect keys and salon tools, then close calendar access and change shared passwords.", "Kerro asiakkaille, joilla on aika, ja tarjoa toista tekijää. Ota avaimet ja salongin välineet takaisin, poista kalenterin käyttöoikeus ja vaihda yhteiset salasanat."),
  docs: ["wKeep", "market"],
};

export const LEAVING: Record<PlanCountry, LeaveStep[]> = {
  VN: [
    { id: "l-notice", when: { k: "before" }, must: true,
      title: t("Kiểm tra thời gian báo trước", "Check the notice period", "Tarkista irtisanomisaika"),
      how: t("Thợ xin nghỉ hay chủ cho nghỉ đều theo loại hợp đồng đã ký. Thợ được nghỉ ngay nếu bị trả thiếu lương, trả trễ hoặc bị xúc phạm.", "It depends on the contract, whether the worker resigns or you end it. Workers may leave at once if pay is short or late, or if they are insulted.", "Aika riippuu sopimuksesta, irtisanoipa kumpi tahansa. Työntekijä saa lähteä heti, jos palkka on vajaa tai myöhässä tai häntä loukataan."),
      list: [
        t("Hợp đồng không xác định thời hạn: 45 ngày", "Open-ended contract: 45 days", "Toistaiseksi voimassa oleva sopimus: 45 päivää"),
        t("Hợp đồng 12 đến 36 tháng: 30 ngày", "Contract of 12 to 36 months: 30 days", "12–36 kuukauden sopimus: 30 päivää"),
        t("Hợp đồng dưới 12 tháng: 3 ngày làm việc", "Contract under 12 months: 3 working days", "Alle 12 kuukauden sopimus: 3 työpäivää"),
      ], docs: ["contract"], src: ["vnLabour"] },
    { id: "l-reason", when: { k: "before" },
      title: t("Nếu chủ cho nghỉ: xem có đúng lý do luật cho phép", "If you end it: check that the law allows your reason", "Jos sinä irtisanot: tarkista laillinen peruste"),
      how: t("Ví dụ thường xuyên không hoàn thành việc theo quy chế của tiệm, hoặc tự ý bỏ việc từ 5 ngày làm việc liên tục. Báo bằng văn bản. Không được đơn phương cho nghỉ khi thợ đang mang thai, nghỉ thai sản, nuôi con dưới 12 tháng hoặc đang điều trị bệnh theo chỉ định.", "For example repeatedly failing the salon's written work standards, or staying away 5 working days in a row without good reason. Tell the worker in writing. You may not dismiss someone who is pregnant, on maternity leave, raising a child under 12 months or under prescribed medical treatment.", "Esimerkiksi toistuva alisuoriutuminen salongin kirjallisten sääntöjen mukaan tai 5 peräkkäisen työpäivän luvaton poissaolo. Ilmoita kirjallisesti. Et saa irtisanoa raskaana olevaa, äitiysvapaalla olevaa, alle 12 kuukauden ikäistä lasta hoitavaa tai määrätyssä hoidossa olevaa."),
      docs: ["contract"], src: ["vnLabour"] },
    handover,
    { id: "l-insurance", when: { k: "soon" }, must: true,
      title: t("Báo giảm bảo hiểm và chốt thời gian đóng", "Report the change to social insurance", "Ilmoita muutos sosiaalivakuutukseen"),
      how: t("Nộp tờ khai ngay khi thợ nghỉ, vì luật không ấn định một ngày trong tháng. Làm thủ tục xác nhận thời gian đóng và trả lại bản chính giấy tờ nếu tiệm đang giữ.", "File the form as soon as the worker leaves; the law sets no fixed day of the month. Confirm the contribution period and return any original papers you hold.", "Tee ilmoitus heti työn päätyttyä; laissa ei ole tiettyä päivää. Vahvista maksuaika ja palauta hallussasi olevat alkuperäiset paperit."),
      docs: ["payroll"], src: ["vnReduce", "vnLabour"] },
    { id: "l-pay", when: { k: "work", n: 14 }, must: true,
      title: t("Trả hết lương và ngày phép còn lại", "Pay all wages and unused leave", "Maksa palkat ja pitämättömät lomat"),
      how: t("Hạn 14 ngày làm việc kể từ ngày chấm dứt hợp đồng. Tính cả tiền ăn chia, tiền tip tiệm đang giữ hộ và ngày phép chưa nghỉ. Hai bên ký vào bảng tính.", "You have 14 working days from the end of the contract. Include commission, tips you hold and unused leave. Both sign the sheet.", "Aikaa on 14 työpäivää sopimuksen päättymisestä. Laske mukaan provisio, hallussasi olevat tipit ja pitämättömät lomat. Molemmat allekirjoittavat laskelman."),
      docs: ["payroll"], src: ["vnLabour"] },
    { id: "l-severance", when: { k: "work", n: 14 },
      title: t("Tính trợ cấp thôi việc nếu làm từ đủ 12 tháng", "Work out severance after 12 months of work", "Laske eroraha, jos työ kesti vähintään 12 kuukautta"),
      how: t("Mỗi năm làm việc bằng nửa tháng lương, trừ thời gian đã đóng bảo hiểm thất nghiệp. Vì vậy thợ được đóng đủ từ đầu thường không còn khoản này. Vài trường hợp không được nhận, hãy hỏi kế toán.", "Half a month's pay for each year, minus the time covered by unemployment insurance, so a worker insured from the start usually has none left. Some cases are excluded; ask your accountant.", "Puolen kuukauden palkka vuodelta, vähennettynä työttömyysvakuutetulla ajalla. Alusta asti vakuutetulle ei yleensä jää maksettavaa. Joitakin tapauksia on rajattu pois, kysy kirjanpitäjältä."),
      docs: ["payroll"], src: ["vnLabour"] },
    { id: "l-papers", when: { k: "asked" },
      title: t("Đưa bản sao giấy tờ khi thợ cần", "Give copies of work papers on request", "Anna kopiot työpapereista pyynnöstä"),
      how: t("Tiệm trả tiền sao và gửi các giấy tờ về quá trình làm việc của thợ.", "The salon pays for copying and sending papers about the person's work.", "Salonki maksaa työsuhdetta koskevien papereiden kopioinnin ja lähetyksen."),
      docs: [], src: ["vnLabour"] },
  ],
  FI: [
    { id: "l-notice", when: { k: "before" }, must: true,
      title: t("Kiểm tra thời gian báo trước", "Check the notice period", "Tarkista irtisanomisaika"),
      how: t("Đây là mức trong luật. Nếu hợp đồng hoặc thỏa ước ngành ghi khác thì theo mức đó. Thợ được trả lương đủ đến hết thời gian báo trước.", "These are the legal periods. If the contract or collective agreement says otherwise, follow that. Pay runs to the end of the notice period.", "Nämä ovat lain mukaiset ajat. Noudata työsopimusta tai työehtosopimusta, jos niissä on sovittu toisin. Palkka maksetaan irtisanomisajan loppuun."),
      list: [
        t("Thợ xin nghỉ: 14 ngày, làm trên 5 năm thì 1 tháng", "Worker resigns: 14 days, or 1 month after 5 years", "Työntekijä irtisanoutuu: 14 päivää, yli 5 vuoden jälkeen 1 kuukausi"),
        t("Chủ cho nghỉ, thợ làm đến 1 năm: 14 ngày", "You end it, up to 1 year of work: 14 days", "Sinä irtisanot, työtä enintään 1 vuosi: 14 päivää"),
        t("Từ 1 đến 4 năm: 1 tháng. Từ 4 đến 8 năm: 2 tháng", "1 to 4 years: 1 month. 4 to 8 years: 2 months", "1–4 vuotta: 1 kuukausi. 4–8 vuotta: 2 kuukautta"),
        t("Từ 8 đến 12 năm: 4 tháng. Trên 12 năm: 6 tháng", "8 to 12 years: 4 months. Over 12 years: 6 months", "8–12 vuotta: 4 kuukautta. Yli 12 vuotta: 6 kuukautta"),
      ], docs: ["contract"], src: ["fiNotice"] },
    { id: "l-reason", when: { k: "before" },
      title: t("Nếu chủ cho nghỉ: cảnh cáo trước và nghe thợ nói", "If you end it: warn first and hear the worker", "Jos sinä irtisanot: varoita ja kuule ensin"),
      how: t("Phải có lý do chính đáng, lỗi nhỏ hay một lần sai không đủ. Thường phải cảnh cáo để thợ có cơ hội sửa, rồi cho họ trình bày. Đưa thông báo tận tay và nên viết ra giấy.", "You need a proper reason; small faults or a single mistake are not enough. Normally give a warning and a chance to improve, then hear their side. Hand over the notice in person, preferably in writing.", "Tarvitset asiallisen syyn; vähäinen puute tai yksittäinen virhe ei riitä. Anna yleensä varoitus ja mahdollisuus korjata, ja kuule sitten työntekijää. Toimita ilmoitus henkilökohtaisesti, mieluiten kirjallisena."),
      docs: ["contract"], src: ["fiReason", "fiEnd"] },
    handover,
    { id: "l-pay", when: { k: "last" }, must: true,
      title: t("Trả lương cuối và tiền phép còn lại", "Pay the final wages and holiday compensation", "Maksa lopputili ja lomakorvaus"),
      how: t("Hạn là chính ngày làm cuối, trừ khi hợp đồng hoặc thỏa ước ngành ghi khác. Trả trễ thì thợ có quyền nhận lương cho những ngày chờ, tối đa 6 ngày. Đưa kèm bảng lương.", "Due on the last day itself, unless the contract or collective agreement says otherwise. If you are late, the worker can claim pay for the waiting days, up to 6. Give a payslip.", "Eräpäivä on työsuhteen viimeinen päivä, ellei työsopimuksessa tai työehtosopimuksessa ole sovittu toisin. Viivästyksestä voi seurata odotusajan palkka, enintään 6 päivältä. Anna palkkalaskelma."),
      docs: ["payroll"], src: ["fiEnd"] },
    { id: "l-incomes", when: { k: "days", n: 5 }, must: true,
      title: t("Báo lương cuối vào sổ thu nhập", "Report the final pay to the Incomes Register", "Ilmoita lopputili tulorekisteriin"),
      how: t("Trong 5 ngày sau ngày trả, tính cả cuối tuần. Ngày ở đây tính theo việc trả lương đúng ngày làm cuối.", "Within 5 days of payment, counting weekends. The date assumes you pay on the last day.", "5 päivän kuluessa maksusta, viikonloput mukaan lukien. Päivä olettaa, että maksat viimeisenä päivänä."),
      docs: ["payroll"], src: ["fiIncomes"] },
    { id: "l-migri", when: { k: "days", n: 14 }, must: true,
      title: t("Báo Migri nếu thợ có thẻ cư trú theo việc làm", "Tell Migri if the worker has a work-based permit", "Ilmoita Migrille, jos työntekijällä on työperusteinen lupa"),
      how: t("Áp dụng với thợ ngoài EU/EEA khi việc làm kết thúc sớm hơn dự kiến, kể cả khi thợ tự xin nghỉ. Báo trong 14 ngày qua Enter Finland for Employers, không báo có thể bị phạt. Không cần báo nếu thợ có thẻ thường trú hoặc thẻ không dựa trên việc làm.", "For workers from outside the EU/EEA when the job ends earlier than planned, even if they resign. Report within 14 days in Enter Finland for Employers, or you may face a penalty. Not needed for a permanent permit or one not based on work.", "Koskee EU/ETA-maiden ulkopuolelta tulevia, kun työ päättyy ennenaikaisesti, myös jos työntekijä irtisanoutuu. Ilmoita 14 päivän kuluessa työnantajan Enter Finlandissa; laiminlyönnistä voi tulla seuraamus. Ei koske pysyvää lupaa tai muuta kuin työperusteista lupaa."),
      docs: [], src: ["fiMigri"] },
    { id: "l-certificate", when: { k: "asked" },
      title: t("Viết giấy xác nhận công việc (työtodistus)", "Write a work certificate (työtodistus)", "Kirjoita työtodistus"),
      how: t("Bắt buộc khi thợ yêu cầu, trong vòng 10 năm sau khi nghỉ. Ghi thời gian làm và loại việc. Chỉ ghi lý do nghỉ và nhận xét khi thợ muốn.", "Required if the worker asks, up to 10 years after leaving. State how long they worked and what they did. Add the reason and an assessment only if they ask.", "Pakollinen pyynnöstä 10 vuoden ajan työn päättymisestä. Kirjaa työsuhteen kesto ja työtehtävät. Lisää päättymisen syy ja arvio vain, jos työntekijä pyytää."),
      docs: [], src: ["fiCertificate"] },
  ],
};

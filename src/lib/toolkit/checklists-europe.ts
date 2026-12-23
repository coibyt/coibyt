import type { Checklist } from "./checklists";
import type { ToolkitLang } from "./paths";

// Same rule as checklists.ts: a legal claim needs a source in EUROPE_SOURCES.
type EuropeCountry = "DE" | "PL" | "CZ" | "GB";

const TPO = { name: "European Commission: TPO in nail products, questions and answers", url: "https://single-market-economy.ec.europa.eu/sectors/cosmetics/tpo-nail-products-questions-answers_en" };

export const EUROPE_SOURCES: Record<EuropeCountry, { url: string; name: string }[]> = {
  DE: [
    { name: "Gewerbeordnung § 14 (Gewerbeanzeige)", url: "https://www.gesetze-im-internet.de/gewo/__14.html" },
    { name: "Handwerksordnung, Anlage A (Friseure)", url: "https://www.gesetze-im-internet.de/hwo/anlage_a.html" },
    { name: "Handwerksordnung § 7 (Handwerksrolle, Meisterprüfung)", url: "https://www.gesetze-im-internet.de/hwo/__7.html" },
    { name: "IHK Regensburg: Nagelstudio und Handwerk", url: "https://www.ihk.de/regensburg/fachthemen/recht/wirtschafts-und-gewerberecht/abgrenzung-industrie-handwerk/nagelstudio-6948048" },
    { name: "SGB VII § 192 (Meldung an die Berufsgenossenschaft)", url: "https://www.gesetze-im-internet.de/sgb_7/__192.html" },
    { name: "Stadt Dortmund: Anzeige nach der Hygiene-Verordnung NRW", url: "https://www.dortmund.de/services/an-ab-oder-ummeldungen-von-gewerben-nach-der-hygiene-verordnung-nrw.html" },
    { name: "Wiesbaden: Hygiene in gewerblichen Einrichtungen", url: "https://www.wiesbaden.de/vv/produkte/53/Hygiene-in-gewerblichen-Einrichtungen" },
    { name: "NiSV § 3 (Anzeige von Anlagen)", url: "https://www.gesetze-im-internet.de/nisv/__3.html" },
    { name: "Umsatzsteuergesetz § 19 (Kleinunternehmer)", url: "https://www.gesetze-im-internet.de/ustg_1980/__19.html" },
    { name: "Umsatzsteuergesetz § 12 (Steuersätze)", url: "https://www.gesetze-im-internet.de/ustg_1980/__12.html" },
    { name: "Abgabenordnung § 146a (Kasse und Beleg)", url: "https://www.gesetze-im-internet.de/ao_1977/__146a.html" },
    { name: "Preisangabenverordnung § 12", url: "https://www.gesetze-im-internet.de/pangv_2022/__12.html" },
    { name: "Nachweisgesetz § 2", url: "https://www.gesetze-im-internet.de/nachwg/__2.html" },
    TPO,
  ],
  PL: [
    { name: "PSSE Łowicz: wymagania dla zakładu fryzjerskiego i kosmetycznego", url: "https://www.gov.pl/web/psse-lowicz/podstawowe-wymagania-dotyczace-zakladu-fryzjerskiego-kosmetycznego-tatuazu-odnowy-biologicznej" },
    { name: "GIS: zalecenia dla branży beauty", url: "https://www.gov.pl/web/gis/zalecenia-i-wymagania-higieniczno-sanitarne-glownego-inspektora-sanitarnego-w-zakresie-swiadczenia-uslug-beauty" },
    { name: "Biznes.gov.pl", url: "https://www.biznes.gov.pl/" },
    { name: "iFirma: limit zwolnienia z VAT 240 000 zł", url: "https://www.ifirma.pl/blog/vat-2027-ile-bedzie-wynosil-limit-podatku-vat-od-nowego-roku/" },
    { name: "INFOR: stawka 8% VAT dla usług kosmetycznych, manicure i pedicure", url: "https://ksiegowosc.infor.pl/wiadomosci/6502935,nizszy-vat-od-1-kwietnia-2024-r-stawka-8-dla-uslug-kosmetycznych-manicure-i-pedicure.html" },
    { name: "Poradnik Przedsiębiorcy: obowiązek posiadania kasy fiskalnej", url: "https://poradnikprzedsiebiorcy.pl/-obowiazek-posiadania-kasy-fiskalnej-w-dzialalnosci" },
    TPO,
  ],
  CZ: [
    { name: "Ministerstvo zdravotnictví: změna povinností od ledna 2026", url: "https://mzd.gov.cz/zmena-povinnosti-pro-osoby-podnikajici-ve-sluzbach-pece-o-telo-od-ledna-2026/" },
    { name: "Živnostenský zákon č. 455/1991 Sb.", url: "https://www.zakonyprolidi.cz/cs/1991-455" },
    { name: "Portál veřejné správy: registrace k DPH", url: "https://portal.gov.cz/informace/registrace-k-dph-INF-204" },
    { name: "Fakturoid: sazby DPH", url: "https://www.fakturoid.cz/almanach/dane/dph-dan-z-pridane-hodnoty" },
    { name: "Finanční správa: EET 2.0 od 1. ledna 2027", url: "https://eet.gov.cz/cs/pro-media/tiskove-zpravy/2026/prezident-podepsal-zakon-o-eet-2-0-evidence-trzeb-1315" },
    { name: "EET 2.0: co evidovat a režim EET OFF", url: "https://eet.gov.cz/cs" },
    TPO,
  ],
  GB: [
    { name: "GOV.UK: register as a sole trader", url: "https://www.gov.uk/become-sole-trader/register-sole-trader" },
    { name: "GOV.UK: register for VAT", url: "https://www.gov.uk/register-for-vat" },
    { name: "Redbridge Council: special treatment licences", url: "https://www.redbridge.gov.uk/business/licences-and-permits/special-treatment-licences/" },
    { name: "Local Government (Miscellaneous Provisions) Act 1982, section 15", url: "https://www.legislation.gov.uk/ukpga/1982/30/section/15" },
    { name: "Cosmetic Products (Restriction of Chemical Substances) Regulations 2026, SI 2026/23 (TPO)", url: "https://www.legislation.gov.uk/uksi/2026/23/made" },
    { name: "HSE: COSHH and beauticians", url: "https://www.hse.gov.uk/coshh/industry/beauty.htm" },
    { name: "HSE: COSHH and hairdressers", url: "https://www.hse.gov.uk/coshh/industry/hairdressing.htm" },
    { name: "GOV.UK: employers' liability insurance", url: "https://www.gov.uk/employers-liability-insurance" },
    { name: "GOV.UK: written statement of employment particulars", url: "https://www.gov.uk/employment-contracts-and-conditions/written-statement-of-employment-particulars" },
    { name: "GOV.UK: employment status in hair and beauty", url: "https://www.gov.uk/guidance/check-employment-status-if-you-work-in-hair-and-beauty" },
    { name: "GOV.UK: licence to play music", url: "https://www.gov.uk/licence-to-play-live-or-recorded-music" },
    TPO,
  ],
};

export const EUROPE_CHECKLISTS: Record<EuropeCountry, Record<ToolkitLang, Checklist>> = {
  DE: {
    vi: {
      metaTitle: "Mở tiệm nail, tóc, spa ở Đức cần giấy tờ gì? Checklist",
      meta: "Từng bước mở tiệm ở Đức: Gewerbeanmeldung, bằng Meister cho tiệm tóc, Handwerkskammer cho tiệm nail, vệ sinh, thuế 19%, máy tính tiền TSE và nhân viên.",
      title: "Mở tiệm làm đẹp ở Đức: những việc cần làm",
      lead: "Tiệm nail và mỹ phẩm không cần bằng Meister, tiệm tóc thì thường cần. Quy định vệ sinh khác nhau theo từng bang.",
      steps: [
        { title: "Trước khi thuê mặt bằng", items: [
          "Nhập số của bạn vào bảng tính vốn, kể cả tiền dự phòng.",
          "Nếu bạn không phải công dân EU, hỏi sở ngoại kiều (Ausländerbehörde) xem giấy cư trú có cho tự kinh doanh không.",
          "Hỏi chủ nhà và sở xây dựng (Bauamt) xem mặt bằng có được dùng làm tiệm không, hay phải xin đổi mục đích sử dụng (Nutzungsänderung).",
          "Đọc kỹ thời hạn thuê, tiền cọc, phụ phí (Nebenkosten) và ai trả tiền sửa chữa." ] },
        { title: "Đăng ký kinh doanh", items: [
          "Đăng ký kinh doanh (**Gewerbeanmeldung**) với thành phố **ngay khi bắt đầu**. Đổi địa chỉ, đổi ngành hoặc đóng tiệm cũng phải khai.",
          "**Tiệm tóc:** nghề tóc (Friseur) phải ghi vào sổ nghề thủ công (Handwerksrolle). Người phụ trách chuyên môn thường phải có bằng **Meister** hoặc giấy phép ngoại lệ. Hỏi Handwerkskammer trước khi thuê.",
          "**Tiệm nail, mỹ phẩm:** không cần bằng Meister. Từ 9.4.2025 tiệm nail thường thuộc nghề Kosmetiker, nên bạn khai với **Handwerkskammer**, không phải IHK.",
          "Báo cho Berufsgenossenschaft (bảo hiểm tai nạn lao động, ngành làm đẹp là BGW) **trong vòng một tuần**. Nếu bạn đã đăng ký kinh doanh trong tuần đó thì coi như đã báo, nhưng nên hỏi lại BGW." ] },
        { title: "Vệ sinh", items: [
          "Mỗi bang có quy định vệ sinh riêng. Ở Nordrhein-Westfalen, tiệm mỹ phẩm, nail, pedicure và tóc phải khai với **sở y tế (Gesundheitsamt)** khi mở, thay đổi hoặc đóng.",
          "Ở Hessen, sở y tế có thể đến kiểm tra không báo trước. Các bang khác: hỏi sở y tế nơi mở tiệm.",
          "Viết kế hoạch vệ sinh (Hygieneplan): làm sạch gì, bằng gì, khi nào, ai làm. Có mẫu chính thức ở cuối trang." ] },
        { title: "Máy laser, IPL và máy tương tự", items: [
          "Khai với cơ quan phụ trách **ít nhất 2 tuần trước khi dùng máy**, kèm giấy chứng minh người dùng máy có chuyên môn (Fachkunde).",
          "Hỏi trước khi mua máy: một số dịch vụ chỉ bác sĩ được làm." ] },
        { title: "Thuế và máy tính tiền", items: [
          "Doanh thu năm trước không quá **25.000 €** và năm nay không quá **100.000 €** thì có thể được miễn thuế giá trị gia tăng (Kleinunternehmer). Năm đầu tiên, hãy tính theo mức 25.000 €.",
          "Ngoài trường hợp đó, dịch vụ chịu mức chung **19%**.",
          "Máy tính tiền điện tử phải có thiết bị bảo mật được chứng nhận (**TSE**), và bạn phải đưa hóa đơn cho khách.",
          "Tìm người làm thuế (Steuerberater) trước khi mua máy tính tiền." ] },
        { title: "Sản phẩm và an toàn", items: [
          "Từ 1.9.2025, tiệm trong EU **không được dùng sơn gel có chất TPO** cho khách, kể cả hàng mua từ trước.",
          "Mua hàng có nhãn, có tên người chịu trách nhiệm ở EU và giữ bảng an toàn hóa chất.",
          "Lắp hút bụi ở bàn nail, thông gió tốt ở chỗ pha thuốc nhuộm và dùng găng tay." ] },
        { title: "Khi thuê người", items: [
          "Đưa điều kiện làm việc bằng văn bản: tên hai bên, tiền lương và giờ làm **chậm nhất ngày đầu tiên**, phần chính còn lại trong 7 ngày.",
          "Trả ít nhất lương tối thiểu và khai báo bảo hiểm xã hội trước khi người đó làm.",
          "Cho thuê ghế: nếu người thuê làm theo giờ và giá của bạn như nhân viên, cơ quan có thể coi là **tự doanh giả** (Scheinselbstständigkeit) và đòi tiền bảo hiểm. Hãy hỏi luật sư trước." ] },
        { title: "Trước ngày mở cửa", items: [
          "Treo **bảng giá đã gồm thuế** trong tiệm. Nếu có cửa kính trưng bày thì treo cả ở đó.",
          "Nhạc cho khách nghe thường cần giấy phép của GEMA.",
          "Đưa tiệm lên Google Maps và mở trang đặt lịch." ] },
      ],
      faqs: [
        ["Mở tiệm nail ở Đức có cần bằng Meister không?", "Không. Nghề Kosmetiker, gồm cả tiệm nail, là nghề thủ công không cần giấy phép. Bạn vẫn phải đăng ký kinh doanh và khai với Handwerkskammer."],
        ["Tôi không có bằng Meister thì có mở tiệm tóc được không?", "Có thể, nếu tiệm có người phụ trách đủ điều kiện hoặc bạn được cấp giấy phép ngoại lệ. Handwerkskammer nơi mở tiệm quyết định."],
        ["Tiệm nhỏ có phải thu thuế giá trị gia tăng không?", "Không bắt buộc nếu bạn trong mức Kleinunternehmer: 25.000 € năm trước và 100.000 € năm nay."],
      ],
    },
    en: {
      metaTitle: "Opening a nail, hair or beauty salon in Germany: checklist",
      meta: "Step by step: Gewerbeanmeldung, the Meister rule for hairdressers, the Handwerkskammer for nail studios, hygiene, 19% VAT, certified tills and staff.",
      title: "Opening a beauty salon in Germany: what to do",
      lead: "Nail and beauty studios do not need a Meister certificate, hair salons usually do. Hygiene rules differ from state to state.",
      steps: [
        { title: "Before you rent", items: [
          "Put your own numbers in the cost calculator, reserve included.",
          "If you are not an EU citizen, ask the immigration office (Ausländerbehörde) whether your permit allows self-employment.",
          "Ask the landlord and the building authority (Bauamt) whether the premises may be used as a salon or need a change of use (Nutzungsänderung).",
          "Read the lease term, deposit, service charges (Nebenkosten) and who pays for repairs." ] },
        { title: "Register the business", items: [
          "File the trade registration (**Gewerbeanmeldung**) with the city **when you start**. Moving, changing trade or closing must be reported too.",
          "**Hair salon:** hairdressing (Friseur) must be entered in the register of crafts (Handwerksrolle). The person in charge usually needs a **Meister** certificate or an exemption. Ask the Handwerkskammer before you rent.",
          "**Nail or beauty studio:** no Meister certificate needed. Since 9 April 2025 nail studios generally count as the Kosmetiker craft, so you report to the **Handwerkskammer**, not the IHK.",
          "Notify the Berufsgenossenschaft (accident insurer, BGW for beauty) **within one week**. A trade registration filed in that week counts as the notice, but check with BGW." ] },
        { title: "Hygiene", items: [
          "Each state has its own hygiene rules. In North Rhine-Westphalia beauty, nail, pedicure and hair businesses must notify the **health office (Gesundheitsamt)** when they open, change or close.",
          "In Hesse the health office may inspect without notice. In other states, ask the health office where you open.",
          "Write a hygiene plan (Hygieneplan): what is cleaned, with what, when and by whom. There is an official model at the end of this page." ] },
        { title: "Lasers, IPL and similar devices", items: [
          "Notify the authority **at least two weeks before you use the device**, with proof that the people using it have the required training (Fachkunde).",
          "Ask before you buy: some treatments are reserved for doctors." ] },
        { title: "Tax and till", items: [
          "With sales of no more than **€25,000** last year and **€100,000** this year you can be exempt from VAT (Kleinunternehmer). In your first year, work with the €25,000 limit.",
          "Otherwise the general rate of **19%** applies.",
          "An electronic till needs a certified security device (**TSE**), and you must give customers a receipt.",
          "Find a tax adviser (Steuerberater) before you buy a till." ] },
        { title: "Products and safety", items: [
          "Since 1 September 2025 salons in the EU **may not use gel products containing TPO** on customers, even old stock.",
          "Buy labelled products that name a responsible person in the EU, and keep the safety data sheets.",
          "Install extraction at the nail desk, ventilate where you mix colour and wear gloves." ] },
        { title: "When you hire", items: [
          "Give the terms in writing: names, pay and working hours **by the first day of work**, most of the rest within 7 days.",
          "Pay at least the minimum wage and register the person for social insurance before they start.",
          "Renting out a chair: if the renter works to your hours and prices like staff, it can be treated as **false self-employment** (Scheinselbstständigkeit), with contributions to pay back. Ask a lawyer first." ] },
        { title: "Before opening day", items: [
          "Put up a **price list with VAT included** in the salon, and in the shop window if you have one.",
          "Background music for customers usually needs a GEMA licence.",
          "Put the salon on Google Maps and open your booking page." ] },
      ],
      faqs: [
        ["Do I need a Meister certificate for a nail salon in Germany?", "No. Kosmetiker, which covers nail studios, is a craft that needs no licence. You still have to register the business and report to the Handwerkskammer."],
        ["Can I open a hair salon without a Meister certificate?", "Possibly, if a qualified person is in charge of the work or you are given an exemption. The Handwerkskammer where you open decides."],
        ["Does a small salon have to charge VAT?", "Not if you stay within the Kleinunternehmer limits: €25,000 last year and €100,000 this year."],
      ],
    },
    fi: {
      metaTitle: "Kynsistudion, kampaamon tai hoitolan avaaminen Saksassa",
      meta: "Vaihe vaiheelta: Gewerbeanmeldung, kampaajan Meister-vaatimus, kynsistudion Handwerkskammer, hygienia, 19 %:n arvonlisävero, kassa ja henkilöstö.",
      title: "Kauneusalan salongin avaaminen Saksassa: mitä pitää tehdä",
      lead: "Kynsi- ja kauneusstudio ei tarvitse Meister-tutkintoa, kampaamo yleensä tarvitsee. Hygieniasäännöt vaihtelevat osavaltioittain.",
      steps: [
        { title: "Ennen vuokraamista", items: [
          "Syötä omat lukusi laskuriin, myös puskuri.",
          "Jos et ole EU-kansalainen, kysy ulkomaalaisvirastosta (Ausländerbehörde), salliiko lupasi yrittäjyyden.",
          "Kysy vuokranantajalta ja rakennusvirastosta (Bauamt), saako tilassa pitää salonkia vai tarvitaanko käyttötarkoituksen muutos (Nutzungsänderung).",
          "Lue vuokra-aika, vakuus, sivukulut (Nebenkosten) ja kuka maksaa korjaukset." ] },
        { title: "Yrityksen rekisteröinti", items: [
          "Tee elinkeinoilmoitus (**Gewerbeanmeldung**) kaupungille **aloittaessasi**. Myös muutto, alan vaihto ja lopettaminen on ilmoitettava.",
          "**Kampaamo:** kampaajan ammatti (Friseur) on merkittävä käsityörekisteriin (Handwerksrolle). Vastuuhenkilö tarvitsee yleensä **Meister**-tutkinnon tai poikkeusluvan. Kysy Handwerkskammerista ennen vuokraamista.",
          "**Kynsi- tai kauneusstudio:** Meister-tutkintoa ei tarvita. 9.4.2025 alkaen kynsistudio kuuluu yleensä Kosmetiker-alaan, joten ilmoittaudut **Handwerkskammeriin**, et IHK:hon.",
          "Ilmoita tapaturmavakuuttajalle (Berufsgenossenschaft, kauneusalalla BGW) **viikon kuluessa**. Samalla viikolla tehty elinkeinoilmoitus riittää, mutta varmista asia BGW:ltä." ] },
        { title: "Hygienia", items: [
          "Jokaisella osavaltiolla on omat sääntönsä. Nordrhein-Westfalenissa kauneus-, kynsi-, jalkahoito- ja hiusalan yritysten on ilmoitettava **terveysvirastolle (Gesundheitsamt)** aloittamisesta, muutoksista ja lopettamisesta.",
          "Hessenissä terveysvirasto voi tarkastaa ilmoittamatta. Muualla kysy paikkakunnan terveysvirastosta.",
          "Kirjoita hygieniasuunnitelma (Hygieneplan): mitä puhdistetaan, millä, milloin ja kuka. Virallinen malli on sivun lopussa." ] },
        { title: "Laserit, IPL ja vastaavat laitteet", items: [
          "Ilmoita viranomaiselle **vähintään kaksi viikkoa ennen käyttöönottoa** ja liitä todistus käyttäjien pätevyydestä (Fachkunde).",
          "Kysy ennen ostamista: osan hoidoista saa tehdä vain lääkäri." ] },
        { title: "Verot ja kassa", items: [
          "Jos myynti oli viime vuonna enintään **25 000 €** ja on tänä vuonna enintään **100 000 €**, voit olla vapautettu arvonlisäverosta (Kleinunternehmer). Laske ensimmäinen vuosi 25 000 €:n rajalla.",
          "Muuten verokanta on yleinen **19 %**.",
          "Sähköinen kassa tarvitsee sertifioidun suojauslaitteen (**TSE**), ja asiakkaalle on annettava kuitti.",
          "Etsi veroneuvoja (Steuerberater) ennen kassan ostamista." ] },
        { title: "Tuotteet ja turvallisuus", items: [
          "1.9.2025 alkaen EU:n salongeissa **ei saa käyttää TPO:ta sisältäviä geelituotteita** asiakkaille, ei edes vanhaa varastoa.",
          "Osta merkittyjä tuotteita, joissa on EU:n vastuuhenkilön nimi, ja säilytä käyttöturvallisuustiedotteet.",
          "Asenna poistoimu kynsipöytään, tuuleta värien sekoituspaikka ja käytä käsineitä." ] },
        { title: "Kun palkkaat", items: [
          "Anna ehdot kirjallisesti: nimet, palkka ja työaika **viimeistään ensimmäisenä työpäivänä**, suurin osa muista 7 päivässä.",
          "Maksa vähintään minimipalkka ja tee sosiaalivakuutusilmoitus ennen työn alkua.",
          "Vuokratuoli: jos vuokralainen työskentelee sinun aikojesi ja hintojesi mukaan kuin työntekijä, se voidaan katsoa **näennäisyrittäjyydeksi** (Scheinselbstständigkeit). Kysy ensin juristilta." ] },
        { title: "Ennen avajaisia", items: [
          "Laita **hinnasto veroineen** esille salonkiin ja myös näyteikkunaan, jos sellainen on.",
          "Taustamusiikki asiakkaille vaatii yleensä GEMA-luvan.",
          "Lisää salonki Google Mapsiin ja avaa varaussivu." ] },
      ],
      faqs: [
        ["Tarvitaanko kynsistudioon Meister-tutkinto Saksassa?", "Ei. Kosmetiker-ala, johon kynsistudiot kuuluvat, ei vaadi lupaa. Yritys on silti rekisteröitävä ja ilmoitettava Handwerkskammeriin."],
        ["Voiko kampaamon avata ilman Meister-tutkintoa?", "Joskus, jos työstä vastaa pätevä henkilö tai saat poikkeusluvan. Paikkakunnan Handwerkskammer päättää."],
        ["Pitääkö pienen salongin periä arvonlisäveroa?", "Ei, jos pysyt Kleinunternehmer-rajoissa: 25 000 € viime vuonna ja 100 000 € tänä vuonna."],
      ],
    },
  },
  PL: {
    vi: {
      metaTitle: "Mở tiệm nail, tóc, spa ở Ba Lan cần giấy tờ gì? Checklist",
      meta: "Từng bước mở tiệm ở Ba Lan: đăng ký CEIDG, báo sanepid, quy trình vệ sinh, mức VAT 240.000 zł, máy tính tiền từ khách đầu tiên và nhân viên.",
      title: "Mở tiệm làm đẹp ở Ba Lan: những việc cần làm",
      lead: "Hai việc hay bị quên là báo cho sanepid và có máy tính tiền ngay từ khách đầu tiên.",
      steps: [
        { title: "Trước khi thuê mặt bằng", items: [
          "Nhập số của bạn vào bảng tính vốn, kể cả tiền dự phòng.",
          "Nếu bạn không phải công dân EU, kiểm tra xem giấy cư trú có cho mở doanh nghiệp cá nhân (JDG) không, hay phải lập công ty.",
          "Hỏi trạm vệ sinh (PSSE, thường gọi là sanepid) về yêu cầu của mặt bằng: chỗ rửa tay có nước nóng và lạnh, nhà vệ sinh, thông gió và không dùng chung phòng với nhà ở.",
          "Đọc kỹ thời hạn thuê, tiền cọc, phí tòa nhà (czynsz administracyjny) và ai trả tiền sửa chữa." ] },
        { title: "Đăng ký kinh doanh", items: [
          "Doanh nghiệp một chủ đăng ký vào **CEIDG** trên biznes.gov.pl hoặc tại ủy ban xã, phường. Đơn này cũng dùng để báo cho bảo hiểm xã hội ZUS.",
          "Hỏi kế toán nên chọn cách tính thuế nào trước khi nộp đơn, vì sau đó khó đổi giữa năm.",
          "Mở tài khoản ngân hàng riêng cho tiệm." ] },
        { title: "Sanepid và vệ sinh", items: [
          "**Báo ngày bắt đầu hoạt động** cho thanh tra vệ sinh của huyện (powiatowy inspektor sanitarny).",
          "Dịch vụ có thể làm rách da thì phải có **quy trình viết sẵn**: cách làm, khử trùng dụng cụ, sát khuẩn da và làm sạch phòng.",
          "Dụng cụ dùng lại và có thể làm rách da phải **tiệt trùng**. Cơ quan vệ sinh khuyên dùng nồi hấp hơi nước (autoklaw).",
          "Tải kế hoạch vệ sinh mẫu cho tiệm tóc và tiệm mỹ phẩm ở cuối trang." ] },
        { title: "Thuế và máy tính tiền", items: [
          "Doanh thu không quá **240.000 zł một năm** thì có thể được miễn VAT. Mở giữa năm thì mức này tính theo số ngày còn lại.",
          "Dịch vụ tóc, manicure, pedicure và mỹ phẩm thường chịu mức giảm **8%**. Xăm, xỏ khuyên và dịch vụ khác có thể là 23%, hãy hỏi kế toán.",
          "Dịch vụ tóc và mỹ phẩm cho khách cá nhân phải có **máy tính tiền (kasa fiskalna) từ lần bán đầu tiên**, dù doanh thu thấp." ] },
        { title: "Sản phẩm và an toàn", items: [
          "Từ 1.9.2025, tiệm trong EU **không được dùng sơn gel có chất TPO** cho khách, kể cả hàng mua từ trước.",
          "Mua hàng có nhãn, có tên người chịu trách nhiệm ở EU và giữ bảng an toàn hóa chất.",
          "Lắp hút bụi ở bàn nail và hỏi khách về dị ứng trước khi nhuộm hoặc nối mi." ] },
        { title: "Khi thuê người", items: [
          "Ký hợp đồng lao động bằng văn bản **trước khi người đó bắt đầu làm** và đăng ký ZUS. Bộ lao động có mẫu, xem cuối trang.",
          "Người nước ngoài: kiểm tra giấy cư trú và quyền làm việc trước khi ký.",
          "Cho thuê ghế: ghi rõ tiền thuê, ai thu tiền khách, máy tính tiền của ai và ai chịu trách nhiệm khi khách khiếu nại." ] },
        { title: "Trước ngày mở cửa", items: [
          "Treo bảng giá đã gồm thuế ở chỗ khách nhìn thấy.",
          "Nhạc cho khách nghe thường cần giấy phép của các tổ chức bản quyền, ví dụ ZAiKS.",
          "Đưa tiệm lên Google Maps và mở trang đặt lịch." ] },
      ],
      faqs: [
        ["Mở tiệm nail ở Ba Lan có cần bằng nghề không?", "Nghề tóc không phải nghề bị quản lý bằng cấp ở Ba Lan, và chúng tôi không thấy yêu cầu bằng cấp cho nail. Bạn vẫn phải làm đúng yêu cầu vệ sinh."],
        ["Doanh thu nhỏ có cần máy tính tiền không?", "Có. Mức miễn chung theo doanh thu không áp dụng cho dịch vụ tóc và mỹ phẩm bán cho khách cá nhân."],
        ["Có cần xin phép sanepid trước không?", "Nguồn của chúng tôi yêu cầu báo ngày bắt đầu hoạt động. Hãy hỏi trạm ở huyện của bạn xem có cần họ xem mặt bằng trước không."],
      ],
    },
    en: {
      metaTitle: "Opening a nail, hair or beauty salon in Poland: checklist",
      meta: "Step by step: CEIDG registration, notifying sanepid, hygiene procedures, the 240,000 zł VAT limit, a cash register from the first customer, and staff.",
      title: "Opening a beauty salon in Poland: what to do",
      lead: "Two things are often forgotten: telling sanepid, and having a cash register from the very first customer.",
      steps: [
        { title: "Before you rent", items: [
          "Put your own numbers in the cost calculator, reserve included.",
          "If you are not an EU citizen, check whether your residence status allows a sole proprietorship (JDG) or whether you need a company.",
          "Ask the sanitary station (PSSE, known as sanepid) what the premises need: a hand basin with hot and cold water, a toilet, ventilation and no rooms shared with a home.",
          "Read the lease term, deposit, building charges (czynsz administracyjny) and who pays for repairs." ] },
        { title: "Register the business", items: [
          "A sole trader registers in **CEIDG** at biznes.gov.pl or at the municipal office. The same form reports you to the social insurer ZUS.",
          "Ask an accountant which form of taxation to choose before you file, as it is hard to change during the year.",
          "Open a separate bank account for the salon." ] },
        { title: "Sanepid and hygiene", items: [
          "**Report the start of your activity** to the district sanitary inspector (powiatowy inspektor sanitarny).",
          "If a service can break the skin you need **written procedures**: how the work is done, how tools are sterilised, how skin is disinfected and rooms are cleaned.",
          "Reusable tools that can break the skin must be **sterilised**. The authority recommends a steam autoclave (autoklaw).",
          "Download the model hygiene plans for hair and beauty salons at the end of this page." ] },
        { title: "Tax and cash register", items: [
          "With sales of no more than **240,000 zł a year** you can be exempt from VAT. If you start during the year the limit is reduced in proportion to the days left.",
          "Hair, manicure, pedicure and cosmetic services usually carry the reduced rate of **8%**. Tattoos, piercing and other services may be 23%, so ask your accountant.",
          "Hair and beauty services for private customers need a **cash register (kasa fiskalna) from the first sale**, however small your sales are." ] },
        { title: "Products and safety", items: [
          "Since 1 September 2025 salons in the EU **may not use gel products containing TPO** on customers, even old stock.",
          "Buy labelled products that name a responsible person in the EU, and keep the safety data sheets.",
          "Install extraction at the nail desk and ask about allergies before colour or lashes." ] },
        { title: "When you hire", items: [
          "Sign a written employment contract **before the person starts** and register them with ZUS. The labour ministry has a template, see the end of this page.",
          "Foreign staff: check their residence and work rights before you sign.",
          "Renting out a chair: write down the rent, who takes the customer's money, whose cash register is used and who answers complaints." ] },
        { title: "Before opening day", items: [
          "Show your prices, VAT included, where customers can see them.",
          "Background music for customers usually needs a licence from rights organisations such as ZAiKS.",
          "Put the salon on Google Maps and open your booking page." ] },
      ],
      faqs: [
        ["Do I need a diploma to open a nail salon in Poland?", "Hairdressing is not a regulated profession in Poland, and we found no diploma requirement for nails. You still have to meet the hygiene requirements."],
        ["Do I need a cash register if my sales are small?", "Yes. The general exemption for small sales does not cover hair and beauty services sold to private customers."],
        ["Do I need sanepid's approval first?", "Our source asks you to report the start of your activity. Ask the station in your district whether they want to see the premises first."],
      ],
    },
    fi: {
      metaTitle: "Kynsistudion, kampaamon tai hoitolan avaaminen Puolassa",
      meta: "Vaihe vaiheelta: CEIDG-rekisteröinti, ilmoitus sanepidille, hygieniaohjeet, 240 000 zł:n arvonlisäveroraja, kassakone ensimmäisestä asiakkaasta.",
      title: "Kauneusalan salongin avaaminen Puolassa: mitä pitää tehdä",
      lead: "Kaksi asiaa unohtuu usein: ilmoitus sanepidille ja kassakone heti ensimmäisestä asiakkaasta.",
      steps: [
        { title: "Ennen vuokraamista", items: [
          "Syötä omat lukusi laskuriin, myös puskuri.",
          "Jos et ole EU-kansalainen, tarkista, salliiko oleskelulupasi yksityisen elinkeinon (JDG) vai tarvitsetko yhtiön.",
          "Kysy terveysviranomaiselta (PSSE eli sanepid) tilan vaatimuksista: käsienpesupiste, jossa on kuuma ja kylmä vesi, WC, ilmanvaihto eikä yhteisiä huoneita asunnon kanssa.",
          "Lue vuokra-aika, vakuus, talon maksut (czynsz administracyjny) ja kuka maksaa korjaukset." ] },
        { title: "Yrityksen rekisteröinti", items: [
          "Yksityinen elinkeinonharjoittaja rekisteröityy **CEIDG**-rekisteriin osoitteessa biznes.gov.pl tai kunnanvirastossa. Sama lomake ilmoittaa sinut sosiaalivakuutukseen (ZUS).",
          "Kysy kirjanpitäjältä verotustavasta ennen hakemusta, sillä sitä on vaikea vaihtaa kesken vuoden.",
          "Avaa salongille oma pankkitili." ] },
        { title: "Sanepid ja hygienia", items: [
          "**Ilmoita toiminnan aloittamisesta** piirin terveystarkastajalle (powiatowy inspektor sanitarny).",
          "Jos palvelu voi rikkoa ihon, tarvitset **kirjalliset ohjeet**: miten työ tehdään, välineet steriloidaan, iho desinfioidaan ja tilat puhdistetaan.",
          "Uudelleen käytettävät välineet, jotka voivat rikkoa ihon, on **steriloitava**. Viranomainen suosittelee höyryautoklaavia (autoklaw).",
          "Lataa kampaamon ja hoitolan mallisuunnitelmat sivun lopusta." ] },
        { title: "Verot ja kassakone", items: [
          "Jos myynti on enintään **240 000 zł vuodessa**, voit olla vapautettu arvonlisäverosta. Kesken vuoden aloittavalla raja pienenee jäljellä olevien päivien mukaan.",
          "Hius-, manikyyri-, pedikyyri- ja kosmetologipalveluissa on yleensä alennettu **8 %:n** verokanta. Tatuoinnit, lävistykset ja muut palvelut voivat olla 23 %, joten kysy kirjanpitäjältä.",
          "Hius- ja kauneuspalvelut yksityisasiakkaille vaativat **kassakoneen (kasa fiskalna) ensimmäisestä myynnistä** alkaen, vaikka myynti olisi pientä." ] },
        { title: "Tuotteet ja turvallisuus", items: [
          "1.9.2025 alkaen EU:n salongeissa **ei saa käyttää TPO:ta sisältäviä geelituotteita** asiakkaille, ei edes vanhaa varastoa.",
          "Osta merkittyjä tuotteita, joissa on EU:n vastuuhenkilön nimi, ja säilytä käyttöturvallisuustiedotteet.",
          "Asenna poistoimu kynsipöytään ja kysy allergioista ennen värjäystä tai ripsiä." ] },
        { title: "Kun palkkaat", items: [
          "Tee kirjallinen työsopimus **ennen työn alkua** ja ilmoita työntekijä ZUSiin. Työministeriöllä on malli, katso sivun loppu.",
          "Ulkomaalaiset työntekijät: tarkista oleskelu- ja työnteko-oikeus ennen sopimusta.",
          "Vuokratuoli: kirjaa vuokra, kuka ottaa asiakkaan maksun, kenen kassakonetta käytetään ja kuka vastaa valituksista." ] },
        { title: "Ennen avajaisia", items: [
          "Laita hinnat veroineen asiakkaiden nähtäville.",
          "Taustamusiikki vaatii yleensä luvan tekijänoikeusjärjestöiltä, kuten ZAiKSilta.",
          "Lisää salonki Google Mapsiin ja avaa varaussivu." ] },
      ],
      faqs: [
        ["Tarvitaanko kynsistudioon tutkinto Puolassa?", "Kampaajan ammatti ei ole Puolassa säännelty, emmekä löytäneet tutkintovaatimusta kynsille. Hygieniavaatimukset on silti täytettävä."],
        ["Tarvitaanko kassakone, jos myynti on pientä?", "Kyllä. Yleinen pienen myynnin vapautus ei koske yksityisasiakkaille myytäviä hius- ja kauneuspalveluja."],
        ["Tarvitaanko sanepidin hyväksyntä etukäteen?", "Lähteemme pyytää ilmoittamaan toiminnan aloittamisesta. Kysy oman piirisi asemalta, haluavatko he nähdä tilat ensin."],
      ],
    },
  },
  CZ: {
    vi: {
      metaTitle: "Mở tiệm nail, tóc, spa ở Séc cần giấy tờ gì? Checklist",
      meta: "Từng bước mở tiệm ở Séc: giấy phép nghề manikúra và chứng chỉ, báo trạm vệ sinh KHS, provozní řád, DPH 21%, EET 2.0 từ 1.1.2027 và nhân viên.",
      title: "Mở tiệm làm đẹp ở Séc: những việc cần làm",
      lead: "Ở Séc, nail, tóc và mỹ phẩm đều là nghề phải chứng minh tay nghề. Từ 1.1.2027 còn phải khai doanh thu điện tử (EET 2.0).",
      steps: [
        { title: "Trước khi thuê mặt bằng", items: [
          "Nhập số của bạn vào bảng tính vốn, kể cả tiền dự phòng.",
          "Nếu bạn không phải công dân EU, kiểm tra xem giấy cư trú có cho kinh doanh không.",
          "Hỏi chủ nhà và sở xây dựng (stavební úřad) xem mặt bằng có được phép dùng làm tiệm không.",
          "Đọc kỹ thời hạn thuê, tiền cọc, phí dịch vụ và ai trả tiền sửa chữa." ] },
        { title: "Giấy phép nghề (živnost)", items: [
          "Tóc (holičství, kadeřnictví), nail (pedikúra, manikúra) và mỹ phẩm (kosmetické služby) là **ba nghề thủ công riêng** (živnost řemeslná). Làm dịch vụ nào thì đăng ký nghề đó tại sở nghề (živnostenský úřad).",
          "Bạn phải **chứng minh tay nghề**: bằng nghề, hoặc chứng chỉ đào tạo lại được công nhận kèm 1 năm làm nghề, hoặc **6 năm làm nghề**.",
          "Chưa có bằng thì có thể thuê người chịu trách nhiệm chuyên môn (odpovědný zástupce) đủ điều kiện. Hỏi sở nghề trước.",
          "Giấy tờ bằng tiếng nước ngoài: hỏi sở nghề có cần dịch công chứng không." ] },
        { title: "Trạm vệ sinh (KHS)", items: [
          "**Báo bằng văn bản cho trạm vệ sinh vùng (KHS) chậm nhất trong ngày bắt đầu**: ngày mở, làm dịch vụ gì và địa chỉ. Đổi dịch vụ nhiều hoặc đóng tiệm cũng phải báo.",
          "Viết **provozní řád** (nội quy vệ sinh của tiệm) và làm đúng theo đó. Từ tháng 1.2026 không phải nộp để duyệt và không phải treo trong tiệm, nhưng phải đưa ra khi bị kiểm tra.",
          "Bộ Y tế có mẫu riêng cho nail, tóc và mỹ phẩm, xem cuối trang.",
          "Có hộp sơ cứu phù hợp với dịch vụ của tiệm." ] },
        { title: "Thuế và EET 2.0", items: [
          "Doanh thu trên **2.000.000 Kč một năm** thì phải đăng ký DPH, nộp đơn trong 10 ngày làm việc và thường bắt đầu từ 1 tháng 1 năm sau. Trên **2.536.500 Kč** thì phải tính DPH ngay từ hôm sau.",
          "Dịch vụ tóc chịu mức chung **21%**. Các dịch vụ khác hãy hỏi kế toán.",
          "**Từ 1.1.2027 phải khai doanh thu điện tử (EET 2.0)** cho tiền mặt và cả thẻ, mã QR khi khách trả tại tiệm. Không bắt buộc in hóa đơn cho EET.",
          "Cơ quan thuế có ứng dụng miễn phí **MOJE eet**, dùng trên điện thoại. Một số người đóng thuế khoán (paušální daň) có thể xin chế độ EET OFF." ] },
        { title: "Sản phẩm và an toàn", items: [
          "Từ 1.9.2025, tiệm trong EU **không được dùng sơn gel có chất TPO** cho khách, kể cả hàng mua từ trước.",
          "Mua hàng có nhãn, có tên người chịu trách nhiệm ở EU và giữ bảng an toàn hóa chất.",
          "Lắp hút bụi ở bàn nail. Khử khuẩn hoặc tiệt trùng dụng cụ đúng như trong provozní řád." ] },
        { title: "Khi thuê người", items: [
          "Ký hợp đồng lao động bằng văn bản. Thông tin về điều kiện làm việc phải đưa trong **7 ngày** nếu chưa có trong hợp đồng.",
          "Khai báo bảo hiểm xã hội và y tế đúng hạn, hãy hỏi kế toán.",
          "Người thuê ghế phải có giấy phép nghề của họ và tự khai doanh thu. Hãy ghi rõ trong thỏa thuận." ] },
        { title: "Trước ngày mở cửa", items: [
          "Treo bảng giá đã gồm thuế ở chỗ khách nhìn thấy.",
          "Nhạc cho khách nghe thường cần giấy phép của OSA và Intergram.",
          "Đưa tiệm lên Google Maps và mở trang đặt lịch." ] },
      ],
      faqs: [
        ["Mở tiệm nail ở Séc có cần bằng không?", "Có. Pedikúra, manikúra là nghề thủ công, phải có bằng, chứng chỉ được công nhận kèm kinh nghiệm, hoặc 6 năm làm nghề. Nếu không có, tiệm cần một người chịu trách nhiệm đủ điều kiện."],
        ["Provozní řád còn phải duyệt không?", "Không, từ tháng 1.2026. Bạn vẫn phải viết, làm theo và đưa ra khi trạm vệ sinh kiểm tra."],
        ["Tiệm nhỏ có phải làm EET 2.0 không?", "Thường là có. Chế độ EET OFF chỉ dành cho một số người tự doanh đóng thuế khoán. Xem điều kiện trên eet.gov.cz."],
      ],
    },
    en: {
      metaTitle: "Opening a nail, hair or beauty salon in Czechia: checklist",
      meta: "Step by step: the trade licence and proof of skill, notifying the hygiene station, the provozní řád, 21% VAT, EET 2.0 from 1 January 2027, and staff.",
      title: "Opening a beauty salon in Czechia: what to do",
      lead: "Nails, hair and beauty are all trades that need proof of skill here. From 1 January 2027 sales must also be reported electronically (EET 2.0).",
      steps: [
        { title: "Before you rent", items: [
          "Put your own numbers in the cost calculator, reserve included.",
          "If you are not an EU citizen, check that your residence status allows you to run a business.",
          "Ask the landlord and the building office (stavební úřad) whether the premises may be used as a salon.",
          "Read the lease term, deposit, service charges and who pays for repairs." ] },
        { title: "The trade licence (živnost)", items: [
          "Hair (holičství, kadeřnictví), nails (pedikúra, manikúra) and beauty (kosmetické služby) are **three separate craft trades** (živnost řemeslná). Register each one you offer at the trade office (živnostenský úřad).",
          "You must **prove your skill**: a vocational certificate, or accredited retraining plus one year of practice, or **six years of practice**.",
          "Without that, you may be able to appoint a qualified responsible representative (odpovědný zástupce). Ask the trade office first.",
          "Documents in another language: ask whether you need a certified translation." ] },
        { title: "The hygiene station (KHS)", items: [
          "**Notify the regional hygiene station (KHS) in writing no later than the day you start**: opening date, services and address. A major change of services or closing must be reported too.",
          "Write a **provozní řád** (the salon's hygiene rules) and follow it. Since January 2026 it no longer has to be approved or displayed, but inspectors will ask to see it.",
          "The health ministry has separate models for nails, hair and beauty, see the end of this page.",
          "Keep a first aid kit that suits your services." ] },
        { title: "Tax and EET 2.0", items: [
          "With sales above **2,000,000 Kč a year** you must register for VAT (DPH) within 10 working days, usually starting on 1 January of the next year. Above **2,536,500 Kč** you become liable the very next day.",
          "Hairdressing carries the general rate of **21%**. Ask your accountant about other services.",
          "**From 1 January 2027 sales must be reported electronically (EET 2.0)**: cash, and also card and QR payments made in person. No printed receipt is required for EET.",
          "The tax office offers a free app, **MOJE eet**, that works on a phone. Some sole traders on flat-rate tax (paušální daň) can apply for EET OFF." ] },
        { title: "Products and safety", items: [
          "Since 1 September 2025 salons in the EU **may not use gel products containing TPO** on customers, even old stock.",
          "Buy labelled products that name a responsible person in the EU, and keep the safety data sheets.",
          "Install extraction at the nail desk. Disinfect or sterilise tools exactly as your provozní řád says." ] },
        { title: "When you hire", items: [
          "Sign a written employment contract. Details of the terms that are not in it must be given within **7 days**.",
          "Register staff for social and health insurance on time, and ask your accountant how.",
          "Someone who rents a chair needs their own trade licence and reports their own sales. Say so in the agreement." ] },
        { title: "Before opening day", items: [
          "Show your prices, VAT included, where customers can see them.",
          "Background music for customers usually needs licences from OSA and Intergram.",
          "Put the salon on Google Maps and open your booking page." ] },
      ],
      faqs: [
        ["Do I need a qualification for a nail salon in Czechia?", "Yes. Pedicure and manicure is a craft trade: you need a certificate, accredited training plus practice, or six years of practice. Otherwise the salon needs a qualified responsible person."],
        ["Does the provozní řád still have to be approved?", "No, not since January 2026. You still have to write it, follow it and show it to inspectors."],
        ["Does a small salon have to use EET 2.0?", "Usually yes. EET OFF is only for some sole traders on flat-rate tax. The conditions are on eet.gov.cz."],
      ],
    },
    fi: {
      metaTitle: "Kynsistudion, kampaamon tai hoitolan avaaminen Tšekissä",
      meta: "Vaihe vaiheelta: elinkeinolupa ja ammattitaidon todistaminen, ilmoitus hygieniaviranomaiselle, provozní řád, 21 %:n vero ja EET 2.0 1.1.2027 alkaen.",
      title: "Kauneusalan salongin avaaminen Tšekissä: mitä pitää tehdä",
      lead: "Kynnet, hiukset ja kauneushoito ovat täällä aloja, joilla ammattitaito on todistettava. 1.1.2027 alkaen myynti on myös ilmoitettava sähköisesti (EET 2.0).",
      steps: [
        { title: "Ennen vuokraamista", items: [
          "Syötä omat lukusi laskuriin, myös puskuri.",
          "Jos et ole EU-kansalainen, tarkista, salliiko oleskelulupasi yritystoiminnan.",
          "Kysy vuokranantajalta ja rakennusvirastosta (stavební úřad), saako tilassa pitää salonkia.",
          "Lue vuokra-aika, vakuus, palvelumaksut ja kuka maksaa korjaukset." ] },
        { title: "Elinkeinolupa (živnost)", items: [
          "Hiukset (holičství, kadeřnictví), kynnet (pedikúra, manikúra) ja kauneushoito (kosmetické služby) ovat **kolme erillistä käsityöalaa** (živnost řemeslná). Rekisteröi jokainen tarjoamasi ala elinkeinovirastossa (živnostenský úřad).",
          "**Ammattitaito on todistettava**: ammattitutkinto, hyväksytty uudelleenkoulutus ja vuosi työtä, tai **kuusi vuotta alan työtä**.",
          "Muuten voit ehkä nimetä pätevän vastuuhenkilön (odpovědný zástupce). Kysy ensin elinkeinovirastosta.",
          "Vieraskieliset asiakirjat: kysy, tarvitaanko virallinen käännös." ] },
        { title: "Hygieniaviranomainen (KHS)", items: [
          "**Ilmoita kirjallisesti alueen hygienia-asemalle (KHS) viimeistään aloituspäivänä**: avauspäivä, palvelut ja osoite. Myös suuri muutos ja lopettaminen on ilmoitettava.",
          "Kirjoita **provozní řád** (salongin hygieniasäännöt) ja noudata sitä. Tammikuusta 2026 alkaen sitä ei tarvitse hyväksyttää eikä pitää esillä, mutta tarkastaja pyytää sen nähtäväksi.",
          "Terveysministeriöllä on omat mallit kynsille, hiuksille ja kauneushoidolle, katso sivun loppu.",
          "Pidä palveluihisi sopiva ensiapulaukku." ] },
        { title: "Verot ja EET 2.0", items: [
          "Jos myynti ylittää **2 000 000 Kč vuodessa**, ilmoittaudu arvonlisäverovelvolliseksi (DPH) 10 työpäivässä. Velvollisuus alkaa yleensä seuraavan vuoden alusta. Yli **2 536 500 Kč:n** myynnissä se alkaa heti seuraavana päivänä.",
          "Kampaamopalveluissa on yleinen **21 %:n** verokanta. Kysy muista palveluista kirjanpitäjältä.",
          "**1.1.2027 alkaen myynti on ilmoitettava sähköisesti (EET 2.0)**: käteinen sekä paikan päällä maksetut kortti- ja QR-maksut. Paperikuittia ei EET:n vuoksi vaadita.",
          "Verohallinnolla on maksuton sovellus **MOJE eet**, joka toimii puhelimella. Osa kiinteää veroa (paušální daň) maksavista voi hakea EET OFF -menettelyä." ] },
        { title: "Tuotteet ja turvallisuus", items: [
          "1.9.2025 alkaen EU:n salongeissa **ei saa käyttää TPO:ta sisältäviä geelituotteita** asiakkaille, ei edes vanhaa varastoa.",
          "Osta merkittyjä tuotteita, joissa on EU:n vastuuhenkilön nimi, ja säilytä käyttöturvallisuustiedotteet.",
          "Asenna poistoimu kynsipöytään. Desinfioi tai steriloi välineet juuri niin kuin provozní řád sanoo." ] },
        { title: "Kun palkkaat", items: [
          "Tee kirjallinen työsopimus. Siitä puuttuvat ehdot on annettava **7 päivässä**.",
          "Ilmoita työntekijät sosiaali- ja sairausvakuutukseen ajoissa ja kysy ohjeet kirjanpitäjältä.",
          "Vuokratuolilla työskentelevä tarvitsee oman elinkeinoluvan ja ilmoittaa oman myyntinsä. Kirjaa se sopimukseen." ] },
        { title: "Ennen avajaisia", items: [
          "Laita hinnat veroineen asiakkaiden nähtäville.",
          "Taustamusiikki vaatii yleensä OSA:n ja Intergramin luvat.",
          "Lisää salonki Google Mapsiin ja avaa varaussivu." ] },
      ],
      faqs: [
        ["Tarvitaanko kynsistudioon pätevyys Tšekissä?", "Kyllä. Pedikyyri ja manikyyri on käsityöala: tarvitset tutkinnon, hyväksytyn koulutuksen ja työkokemusta, tai kuusi vuotta alan työtä. Muuten salonki tarvitsee pätevän vastuuhenkilön."],
        ["Pitääkö provozní řád vielä hyväksyttää?", "Ei tammikuusta 2026 alkaen. Se on silti kirjoitettava, sitä on noudatettava ja se on näytettävä tarkastajalle."],
        ["Koskeeko EET 2.0 pientä salonkia?", "Yleensä kyllä. EET OFF on vain osalle kiinteää veroa maksavista yrittäjistä. Ehdot ovat sivulla eet.gov.cz."],
      ],
    },
  },
  GB: {
    vi: {
      metaTitle: "Mở tiệm nail, tóc, spa ở Anh cần giấy tờ gì? Checklist",
      meta: "Từng bước mở tiệm ở Anh: đăng ký HMRC, giấy phép của council, mức VAT £90,000, sơn gel TPO, bảo hiểm nhân viên £5 triệu và cho thuê ghế.",
      title: "Mở tiệm làm đẹp ở Anh: những việc cần làm",
      lead: "Giấy phép do council nơi mở tiệm quyết định. Ở London, tiệm nail thường phải có giấy phép riêng.",
      steps: [
        { title: "Trước khi thuê mặt bằng", items: [
          "Nhập số của bạn vào bảng tính vốn, kể cả tiền dự phòng.",
          "Nếu bạn cần visa, kiểm tra xem visa có cho tự kinh doanh không.",
          "Hỏi council xem mặt bằng có được dùng làm tiệm không, và hỏi luôn về giấy phép làm dịch vụ.",
          "Đọc kỹ thời hạn thuê, tiền cọc, business rates, service charge và ai trả tiền sửa chữa." ] },
        { title: "Đăng ký kinh doanh", items: [
          "Tự kinh doanh (**sole trader**): đăng ký Self Assessment với HMRC nếu thu trên **£1,000 trong một năm thuế**. Hạn báo là ngày 5 tháng 10 sau khi năm thuế đó kết thúc.",
          "Muốn mở công ty (limited company) thì đăng ký với Companies House.",
          "Mở tài khoản ngân hàng riêng và giữ hóa đơn từ ngày đầu." ] },
        { title: "Giấy phép của council", items: [
          "**London:** nhiều quận yêu cầu **special treatment licence** cho manicure, pedicure, massage, chăm sóc da và dịch vụ dùng máy. Xin trước khi mở, vì council có thể đến xem tiệm.",
          "**Xăm, phun xăm, xỏ khuyên và triệt lông bằng điện** (electrolysis): ở Anh và xứ Wales phải đăng ký với council ở những nơi áp dụng quy định này. Đăng ký cả người làm và địa điểm.",
          "Nơi khác, và ở Scotland, Bắc Ireland: quy định khác nhau. Hãy gửi council danh sách dịch vụ của bạn và hỏi bằng email để có câu trả lời viết." ] },
        { title: "Thuế VAT", items: [
          "Phải đăng ký VAT khi doanh thu **12 tháng gần nhất vượt £90,000**, hoặc khi bạn biết sẽ vượt mức đó trong 30 ngày tới.",
          "Đã đăng ký thì dịch vụ làm đẹp thường chịu mức chung 20%.",
          "Mức này tính theo 12 tháng liên tiếp, không phải theo năm. Hãy cộng lại mỗi tháng." ] },
        { title: "Sản phẩm và an toàn", items: [
          "**Sơn gel có TPO:** từ 15.8.2026 không được đưa hàng mới ra thị trường ở Anh, Scotland và Wales. Hàng đã ra thị trường trước đó chỉ được bán đến hết **14.2.2027**. Từ giờ chỉ nên mua hàng không có TPO.",
          "Bắc Ireland theo quy định của EU: không được dùng sản phẩm có TPO cho khách từ 1.9.2025.",
          "Tiệm nail cần **bàn hút bụi hoặc máy hút** và thông gió tốt. Tiệm tóc dùng găng tay không có latex khi gội, nhuộm và tẩy.",
          "Viết bản đánh giá rủi ro (risk assessment). Cơ quan HSE có mẫu, xem cuối trang." ] },
        { title: "Khi thuê người", items: [
          "Mua **employers' liability insurance ít nhất £5 triệu** ngay khi có nhân viên. Không có thì có thể bị phạt £2,500 mỗi ngày.",
          "Đưa bản điều kiện làm việc bằng văn bản **ngay ngày làm đầu tiên**.",
          "Kiểm tra quyền làm việc (right to work) trước khi nhận người.",
          "**Cho thuê ghế:** HMRC xem cách làm việc thật chứ không chỉ xem hợp đồng. Người thuê nên tự đặt giá, tự sắp lịch và có khách riêng. Hãy có hợp đồng viết." ] },
        { title: "Trước ngày mở cửa", items: [
          "Mua bảo hiểm trách nhiệm với khách (public liability và treatment liability). Council có thể hỏi giấy này.",
          "Nhạc cho khách nghe thường cần **TheMusicLicence** của PPL PRS.",
          "Treo bảng giá, đưa tiệm lên Google Maps và mở trang đặt lịch." ] },
      ],
      faqs: [
        ["Mở tiệm nail ở Anh có cần giấy phép không?", "Tùy council. Ở London nhiều quận yêu cầu special treatment licence cho manicure và pedicure. Nơi khác hãy hỏi council trước khi ký hợp đồng thuê."],
        ["Khi nào phải đăng ký VAT?", "Khi doanh thu 12 tháng gần nhất vượt £90,000. Bạn phải đăng ký trong 30 ngày kể từ cuối tháng vượt mức."],
        ["Tôi còn sơn gel có TPO thì sao?", "Quy định của Anh nói về việc đưa hàng ra thị trường và bán hàng, hạn cuối là 14.2.2027. Hãy hỏi nhà cung cấp hoặc Trading Standards về hàng tồn của bạn, và chuyển sớm sang loại không có TPO."],
      ],
    },
    en: {
      metaTitle: "Opening a nail, hair or beauty salon in the UK: checklist",
      meta: "Step by step: registering with HMRC, council licences, the £90,000 VAT threshold, the TPO rule for gel, £5 million staff insurance and renting out chairs.",
      title: "Opening a beauty salon in the UK: what to do",
      lead: "Licences are decided by the council where you open. In London, nail salons usually need one.",
      steps: [
        { title: "Before you rent", items: [
          "Put your own numbers in the cost calculator, reserve included.",
          "If you need a visa, check that it allows self-employment.",
          "Ask the council whether the premises may be used as a salon, and about treatment licences at the same time.",
          "Read the lease term, deposit, business rates, service charge and who pays for repairs." ] },
        { title: "Register the business", items: [
          "**Sole trader:** register for Self Assessment with HMRC if you earn more than **£1,000 in a tax year**. The deadline is 5 October after that tax year ends.",
          "For a limited company, register with Companies House.",
          "Open a separate bank account and keep receipts from day one." ] },
        { title: "Council licences", items: [
          "**London:** many boroughs require a **special treatment licence** for manicures, pedicures, massage, facials and treatments with electrical devices. Apply before you open, as the council may inspect.",
          "**Tattooing, semi-permanent make-up, piercing and electrolysis:** in England and Wales you must register with the council wherever it has adopted these rules. Both the person and the premises are registered.",
          "Elsewhere, and in Scotland and Northern Ireland, the rules differ. Email the council your list of services so that you get a written answer." ] },
        { title: "VAT", items: [
          "You must register for VAT when your sales over **the last 12 months go above £90,000**, or when you expect to pass that in the next 30 days.",
          "Once registered, beauty services usually carry the standard rate of 20%.",
          "The threshold covers any 12 months in a row, not a calendar year. Add it up every month." ] },
        { title: "Products and safety", items: [
          "**Gel products with TPO:** since 15 August 2026 no new ones may be placed on the market in England, Scotland and Wales. Stock already on the market may be supplied until the end of **14 February 2027**. Buy TPO-free from now on.",
          "Northern Ireland follows the EU rule: no products with TPO on customers since 1 September 2025.",
          "Nail salons need a **downdraught table or extractor** and good ventilation. Hairdressers should wear non-latex gloves for shampooing, colouring and bleaching.",
          "Write a risk assessment. HSE has a template, see the end of this page." ] },
        { title: "When you hire", items: [
          "Take out **employers' liability insurance of at least £5 million** as soon as you employ someone. You can be fined £2,500 a day without it.",
          "Give the written terms of employment **on the first day**.",
          "Check the right to work before you take someone on.",
          "**Renting out a chair:** HMRC looks at how the work is really done, not only at the contract. Renters should set their own prices and hours and have their own clients. Have a written agreement." ] },
        { title: "Before opening day", items: [
          "Take out public liability and treatment liability insurance. The council may ask for proof.",
          "Background music for customers usually needs **TheMusicLicence** from PPL PRS.",
          "Show your prices, put the salon on Google Maps and open your booking page." ] },
      ],
      faqs: [
        ["Do you need a licence for a nail salon in the UK?", "It depends on the council. In London many boroughs require a special treatment licence for manicures and pedicures. Elsewhere, ask the council before you sign a lease."],
        ["When do I have to register for VAT?", "When your sales over the last 12 months go above £90,000. You must register within 30 days of the end of the month in which that happened."],
        ["What about gel with TPO that I already have?", "The regulation covers placing products on the market and supplying them, with a final date of 14 February 2027. Ask your supplier or Trading Standards about your own stock, and move to TPO-free products soon."],
      ],
    },
    fi: {
      metaTitle: "Kynsistudion, kampaamon tai hoitolan avaaminen Britanniassa",
      meta: "Vaihe vaiheelta: HMRC-rekisteröinti, kunnan luvat, 90 000 punnan arvonlisäveroraja, TPO-geelit, 5 miljoonan punnan vakuutus ja vuokratuolit.",
      title: "Kauneusalan salongin avaaminen Britanniassa: mitä pitää tehdä",
      lead: "Luvista päättää kunta (council), jossa avaat. Lontoossa kynsistudio tarvitsee yleensä luvan.",
      steps: [
        { title: "Ennen vuokraamista", items: [
          "Syötä omat lukusi laskuriin, myös puskuri.",
          "Jos tarvitset viisumin, tarkista, että se sallii yrittäjyyden.",
          "Kysy kunnalta, saako tilassa pitää salonkia, ja samalla hoitoluvista.",
          "Lue vuokra-aika, vakuus, business rates, service charge ja kuka maksaa korjaukset." ] },
        { title: "Yrityksen rekisteröinti", items: [
          "**Yksityinen yrittäjä (sole trader):** rekisteröidy HMRC:n Self Assessmentiin, jos ansaitset yli **1 000 puntaa verovuodessa**. Määräaika on 5. lokakuuta kyseisen verovuoden päätyttyä.",
          "Osakeyhtiö (limited company) rekisteröidään Companies Houseen.",
          "Avaa oma pankkitili ja säilytä kuitit ensimmäisestä päivästä alkaen." ] },
        { title: "Kunnan luvat", items: [
          "**Lontoo:** monessa kaupunginosassa tarvitaan **special treatment licence** manikyyriin, pedikyyriin, hierontaan, kasvohoitoihin ja laitehoitoihin. Hae ennen avaamista, sillä kunta voi tarkastaa tilat.",
          "**Tatuointi, kestopigmentointi, lävistys ja sähköinen karvanpoisto:** Englannissa ja Walesissa on rekisteröidyttävä kuntaan siellä, missä säännöt on otettu käyttöön. Sekä tekijä että tila rekisteröidään.",
          "Muualla sekä Skotlannissa ja Pohjois-Irlannissa säännöt vaihtelevat. Lähetä kunnalle palvelulistasi sähköpostilla, niin saat vastauksen kirjallisena." ] },
        { title: "Arvonlisävero (VAT)", items: [
          "Rekisteröidy, kun **viimeisten 12 kuukauden myynti ylittää 90 000 puntaa** tai tiedät ylittäväsi rajan seuraavien 30 päivän aikana.",
          "Rekisteröidyn yrityksen kauneuspalveluissa on yleensä yleinen 20 %:n verokanta.",
          "Raja koskee mitä tahansa 12 peräkkäistä kuukautta, ei kalenterivuotta. Laske summa joka kuukausi." ] },
        { title: "Tuotteet ja turvallisuus", items: [
          "**TPO:ta sisältävät geelit:** uusia ei ole saanut tuoda markkinoille Englannissa, Skotlannissa ja Walesissa 15.8.2026 alkaen. Jo markkinoilla olleita saa toimittaa **14.2.2027** loppuun. Osta tästä lähtien TPO-vapaita tuotteita.",
          "Pohjois-Irlanti noudattaa EU:n sääntöä: TPO-tuotteita ei ole saanut käyttää asiakkaille 1.9.2025 alkaen.",
          "Kynsistudio tarvitsee **imupöydän tai poistoimurin** ja hyvän ilmanvaihdon. Kampaajan kannattaa käyttää lateksittomia käsineitä pesussa, värjäyksessä ja vaalennuksessa.",
          "Tee riskinarviointi. HSE:llä on malli, katso sivun loppu." ] },
        { title: "Kun palkkaat", items: [
          "Ota **vähintään 5 miljoonan punnan employers' liability -vakuutus** heti, kun sinulla on työntekijä. Ilman sitä sakko voi olla 2 500 puntaa päivässä.",
          "Anna työehdot kirjallisina **ensimmäisenä työpäivänä**.",
          "Tarkista työnteko-oikeus (right to work) ennen palkkaamista.",
          "**Vuokratuoli:** HMRC katsoo, miten työ todella tehdään, ei vain sopimusta. Vuokralaisen pitäisi päättää itse hinnoista ja ajoista, ja hänellä pitäisi olla omat asiakkaat. Tee kirjallinen sopimus." ] },
        { title: "Ennen avajaisia", items: [
          "Ota vastuuvakuutukset (public liability ja treatment liability). Kunta voi pyytää todistusta.",
          "Taustamusiikki asiakkaille vaatii yleensä PPL PRS:n **TheMusicLicence**-luvan.",
          "Laita hinnat esille, lisää salonki Google Mapsiin ja avaa varaussivu." ] },
      ],
      faqs: [
        ["Tarvitaanko kynsistudioon lupa Britanniassa?", "Se riippuu kunnasta. Lontoossa moni kaupunginosa vaatii special treatment licence -luvan manikyyriin ja pedikyyriin. Muualla kysy kunnalta ennen vuokrasopimusta."],
        ["Milloin arvonlisäverovelvolliseksi on rekisteröidyttävä?", "Kun viimeisten 12 kuukauden myynti ylittää 90 000 puntaa. Aikaa on 30 päivää sen kuukauden lopusta, jolloin raja ylittyi."],
        ["Entä TPO-geelit, joita minulla jo on?", "Asetus koskee tuotteiden markkinoille tuontia ja toimittamista, ja viimeinen päivä on 14.2.2027. Kysy omasta varastostasi toimittajalta tai Trading Standardsilta ja siirry pian TPO-vapaisiin tuotteisiin."],
      ],
    },
  },
};

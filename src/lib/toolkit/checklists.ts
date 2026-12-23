import type { Country } from "./calc";
import { EUROPE_CHECKLISTS, EUROPE_SOURCES } from "./checklists-europe";
import type { ToolkitLang } from "./paths";

// Rules are stated only where a source below supports them; the rest is practical advice.
export interface CheckStep { title: string; items: string[] }
export interface Checklist { metaTitle: string; meta: string; title: string; lead: string; steps: CheckStep[]; faqs: [string, string][] }

export const CHECK_SOURCES: Record<Country, { url: string; name: string }[]> = {
  ...EUROPE_SOURCES,
  FI: [
    { name: "Helsingin kaupunki: terveydensuojelun ilmoitukset", url: "https://www.hel.fi/fi/yritykset-ja-tyo/hae-lupia-ja-tiloja/terveydensuojelun-ja-vedenjakelun-ilmoitukset/terveydensuojelun-ilmoitukset" },
    { name: "Verohallinto: vähäinen liiketoiminta on arvonlisäverotonta", url: "https://www.vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/arvonlisaverotus/vahainen-liiketoiminta-on-arvonlisaverotonta/" },
    { name: "Verohallinto: arvonlisäveroprosentit", url: "https://www.vero.fi/yritykset-ja-yhteisot/verot-ja-maksut/arvonlisaverotus/arvonlisaveroprosentit/" },
    { name: "Työeläke.fi: milloin tarvitsen YEL-eläkevakuutuksen?", url: "https://www.tyoelake.fi/yrittajan-elaketurva/milloin-tarvitsen-yel-elakevakuutuksen/" },
    { name: "Verohallinto: kuitintarjoamisvelvollisuus käteiskaupassa", url: "https://vero.fi/yritykset-ja-yhteisot/yhteistyo-ja-palvelut/verotarkastus-ja-harmaa-talous/kuitinantovelvollisuus-harmaan-talouden-torjunnassa/kuitintarjoamisvelvollisuudesta-kateiskaupassa/" },
    { name: "Työsuojeluviranomainen: työsopimus", url: "https://tyosuojelu.fi/tyosuhde/tyosopimus" },
    { name: "European Commission: TPO in nail products, questions and answers", url: "https://single-market-economy.ec.europa.eu/sectors/cosmetics/tpo-nail-products-questions-answers_en" },
  ],
  VN: [
    { name: "Nghị định 168/2025/NĐ-CP về đăng ký doanh nghiệp, Điều 82 đến 99 (đã được Nghị định 296/2026/NĐ-CP sửa đổi, bản sửa đổi chưa đọc toàn văn)", url: "https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-168-2025-nd-cp-ve-dang-ky-doanh-nghiep-119250702175708554.htm" },
    { name: "Nghị định 141/2026/NĐ-CP về thuế với hộ kinh doanh", url: "https://xaydungchinhsach.chinhphu.vn/toan-van-nghi-dinh-so-141-2026-nd-cp-nang-nguong-doanh-thu-khong-phai-chiu-thue-len-1-ty-dong-119260504154326455.htm" },
    { name: "Tạp chí Luật sư Việt Nam: công an cấp xã cấp giấy chứng nhận an ninh, trật tự theo Nghị định 392/2026/NĐ-CP", url: "https://lsvn.vn/cong-an-xa-cap-giay-chung-nhan-an-ninh-trat-tu-cho-quan-karaoke-tiem-cam-do-a181762.html" },
    { name: "Sở Y tế Đà Nẵng: ngừng nhận thủ tục công bố đủ điều kiện dịch vụ thẩm mỹ", url: "https://soyte.danang.gov.vn/vi/web/syt/w/ngung-tiep-nhan-giai-quyet-thu-tuc-cong-bo-co-so-dap-ung-du-dieu-kien-cung-cap-dich-vu-tham-my-207902" },
    { name: "Thư Viện Pháp Luật: dịch vụ xăm, phun, thêu trên da theo khoản 12 Điều 40 Nghị định 96/2023/NĐ-CP", url: "https://thuvienphapluat.vn/cong-dong-dan-luat/dich-vu-tham-my-xam-phun-theu-tren-da-co-buoc-phai-thanh-lap-phong-kham-chuyen-khoa-khong-210100.html" },
    { name: "LuatVietnam: cơ sở thuộc diện quản lý về phòng cháy chữa cháy theo Nghị định 105/2025/NĐ-CP", url: "https://luatvietnam.vn/linh-vuc-khac/danh-muc-co-so-thuoc-dien-quan-ly-ve-phong-chay-chua-chay-883-102227-article.html" },
  ],
};

export const CHECKLISTS: Record<Country, Record<ToolkitLang, Checklist>> = {
  ...EUROPE_CHECKLISTS,
  FI: {
    vi: {
      metaTitle: "Mở tiệm nail, tóc, spa ở Phần Lan cần giấy tờ gì? Checklist",
      meta: "Từng bước mở tiệm làm đẹp ở Phần Lan: đăng ký công ty, khai báo vệ sinh 30 ngày trước, thuế 25,5%, bảo hiểm YEL, hóa đơn, hóa chất và nhân viên.",
      title: "Mở tiệm làm đẹp ở Phần Lan: những việc cần làm",
      lead: "Đi theo thứ tự này để không ký hợp đồng thuê rồi mới biết còn thiếu giấy tờ.",
      steps: [
        { title: "Trước khi thuê mặt bằng", items: [
          "Nhập số của bạn vào bảng tính vốn, kể cả tiền dự phòng.",
          "Nếu bạn không phải công dân EU, kiểm tra trên migri.fi xem thẻ cư trú có cho làm chủ kinh doanh không.",
          "Hỏi chủ nhà và phòng xây dựng của thành phố xem mặt bằng có được dùng làm tiệm không.",
          "Đọc kỹ thời hạn thuê, tiền cọc, mức tăng giá và ai trả tiền sửa chữa." ] },
        { title: "Đăng ký kinh doanh", items: [
          "Chọn hình thức: toiminimi (một chủ) hoặc osakeyhtiö (công ty).",
          "Nộp thông báo thành lập trên ytj.fi. Bạn nhận mã số kinh doanh (Y-tunnus) và ghi danh với cơ quan thuế ở cùng một chỗ.",
          "Mở tài khoản ngân hàng riêng cho tiệm và tìm người làm kế toán." ] },
        { title: "Khai báo vệ sinh với thành phố", items: [
          "Tiệm chăm sóc sắc đẹp (kauneushoitola), tiệm xăm và solarium phải khai báo **ít nhất 30 ngày trước khi mở**.",
          "Tiệm chỉ cắt và làm tóc thì không phải khai báo.",
          "Làm tại nhà: ở Helsinki chỉ phải khai báo khi dịch vụ làm rách da, ví dụ microblading, hoặc khi bạn dùng phòng riêng như gara, nhà phụ.",
          "Ghi hết mọi dịch vụ sẽ làm. Tiệm chỉ làm nail hoặc nối mi thì hỏi cơ quan y tế môi trường của thành phố xem có thuộc nhóm này không.",
          "Đổi chủ, đổi dịch vụ nhiều hoặc đóng tiệm cũng phải khai báo." ] },
        { title: "Thuế và hóa đơn", items: [
          "Doanh thu trên **20.000 € trong một năm dương lịch** thì phải đăng ký thuế giá trị gia tăng (alv). Đăng ký trước khi vượt mức.",
          "Dịch vụ tóc chịu mức chung **25,5%**. Dịch vụ làm đẹp nói chung cũng theo mức này.",
          "Khách trả tiền mặt hoặc cách trả tương tự thì phải đưa hóa đơn, nếu doanh thu mỗi kỳ kế toán của tiệm trên 10.000 €. Có thể gửi hóa đơn điện tử.",
          "Đăng ký trả thuế trước (ennakkovero) để không bị dồn một lần." ] },
        { title: "Bảo hiểm của chủ tiệm", items: [
          "Mua bảo hiểm hưu trí YEL **trong vòng 6 tháng** kể từ khi bắt đầu, nếu bạn làm liên tục từ 4 tháng và thu nhập ước tính ít nhất 9.423,09 € một năm (mức năm 2026).",
          "Hỏi công ty bảo hiểm về bảo hiểm trách nhiệm, tài sản và tai nạn." ] },
        { title: "Sản phẩm và an toàn", items: [
          "Từ 1.9.2025, tiệm trong EU **không được dùng sơn gel có chất TPO** cho khách, kể cả hàng mua từ trước. Kiểm tra thành phần từng chai.",
          "Mua hàng có nhãn, có tên người chịu trách nhiệm ở EU và giữ bảng an toàn hóa chất.",
          "Lắp thông gió tốt ở bàn nail và chỗ pha thuốc nhuộm.",
          "Viết ra cách làm sạch và khử khuẩn dụng cụ sau mỗi khách." ] },
        { title: "Khi thuê người", items: [
          "Dùng hợp đồng lao động viết. Nếu không có, bạn phải đưa bản ghi các điều kiện làm việc chính, phần đầu trong vòng 7 ngày.",
          "Hỏi kế toán về lương tối thiểu theo thỏa ước ngành, bảo hiểm hưu trí, bảo hiểm tai nạn và báo lương vào sổ thu nhập (tulorekisteri).",
          "Người thuê ghế là chủ kinh doanh riêng, không phải nhân viên. Hãy ghi rõ trong thỏa thuận." ] },
        { title: "Trước ngày mở cửa", items: [
          "Treo bảng giá đã gồm thuế ở chỗ khách nhìn thấy.",
          "Nhạc trong tiệm cho khách nghe cần giấy phép, xem musiikkiluvat.fi.",
          "Đưa tiệm lên Google Maps và mở trang đặt lịch.",
          "Làm thử vài ngày với người quen." ] },
      ],
      faqs: [
        ["Tiệm nail ở Phần Lan có cần giấy phép không?", "Không có giấy phép hành nghề nail riêng, nhưng tiệm chăm sóc sắc đẹp phải khai báo vệ sinh với thành phố ít nhất 30 ngày trước khi mở. Hãy hỏi cơ quan của thành phố bạn xem tiệm nail của bạn có phải khai báo không."],
        ["Tiệm nhỏ có phải đăng ký thuế giá trị gia tăng không?", "Doanh thu không quá 20.000 € trong năm dương lịch thì thường không bắt buộc. Bạn vẫn có thể tự nguyện đăng ký."],
        ["Các thành phố có quy định giống nhau không?", "Luật giống nhau, nhưng cách nộp và phí có thể khác. Các ví dụ ở đây lấy từ trang của thành phố Helsinki."],
      ],
    },
    en: {
      metaTitle: "Opening a nail, hair or beauty salon in Finland: checklist",
      meta: "Step by step: registration, the health notice 30 days before opening, 25.5% VAT, YEL insurance, receipts, chemicals and staff for a salon in Finland.",
      title: "Opening a beauty salon in Finland: what to do",
      lead: "Follow this order, so you do not sign a lease and only then find out what is missing.",
      steps: [
        { title: "Before you rent", items: [
          "Put your own numbers in the cost calculator, reserve included.",
          "If you are not an EU citizen, check on migri.fi that your residence permit lets you run a business.",
          "Ask the landlord and the city's building control whether the premises may be used as a salon.",
          "Read the lease term, deposit, rent increases and who pays for repairs." ] },
        { title: "Register the business", items: [
          "Choose the form: toiminimi (sole trader) or osakeyhtiö (limited company).",
          "File the start-up notice at ytj.fi. You get a business ID (Y-tunnus) and join the tax registers in the same place.",
          "Open a separate bank account and find an accountant." ] },
        { title: "Notify the city's health authority", items: [
          "A beauty salon (kauneushoitola), tattoo shop or solarium must file a notice **at least 30 days before opening**.",
          "A shop that only cuts and styles hair does not have to.",
          "Working at home: in Helsinki you only need to notify if you break the skin, as in microblading, or use a separate space such as a garage or outbuilding.",
          "List every service you will offer. If you only do nails or lashes, ask the city's environmental health unit whether this applies to you.",
          "A new owner, a major change of services or closing also needs a notice." ] },
        { title: "Tax and receipts", items: [
          "With sales above **€20,000 in a calendar year** you must register for VAT (alv). Register before you pass the limit.",
          "Hairdressing carries the general rate of **25.5%**, and beauty services in general do too.",
          "For cash and similar payments you must offer a receipt if your sales are above €10,000 per financial year. It can be electronic.",
          "Apply for prepayment of tax (ennakkovero), so the bill does not come all at once." ] },
        { title: "The owner's insurance", items: [
          "Take out YEL pension insurance **within 6 months** of starting if you work for at least 4 months in a row and your estimated income is at least €9,423.09 a year (2026 limit).",
          "Ask an insurer about liability, property and accident cover." ] },
        { title: "Products and safety", items: [
          "Since 1 September 2025 salons in the EU **may not use gel products containing TPO** on customers, even old stock. Check the ingredients of every bottle.",
          "Buy labelled products that name a responsible person in the EU, and keep the safety data sheets.",
          "Install good ventilation at the nail desk and where you mix colour.",
          "Write down how tools are cleaned and disinfected after each customer." ] },
        { title: "When you hire", items: [
          "Use a written employment contract. Without one you must give a written statement of the main terms, the first part within 7 days.",
          "Ask your accountant about minimum pay under the collective agreement, pension and accident insurance, and reporting wages to the Incomes Register.",
          "Someone who rents a chair is a business of their own, not staff. Say so in the agreement." ] },
        { title: "Before opening day", items: [
          "Show your prices, VAT included, where customers can see them.",
          "Background music for customers needs a licence, see musiikkiluvat.fi.",
          "Put the salon on Google Maps and open your booking page.",
          "Run a few trial days with people you know." ] },
      ],
      faqs: [
        ["Do you need a licence for a nail salon in Finland?", "There is no separate nail licence, but a beauty salon must notify the city's health authority at least 30 days before opening. Ask your city whether your nail salon has to."],
        ["Does a small salon have to register for VAT?", "Usually not, if sales stay at €20,000 or less in the calendar year. You can still register voluntarily."],
        ["Are the rules the same in every city?", "The law is the same, but how you file and what it costs can differ. The examples here come from the City of Helsinki."],
      ],
    },
    fi: {
      metaTitle: "Kauneushoitolan tai kynsistudion perustaminen: muistilista",
      meta: "Salongin avaaminen vaihe vaiheelta: rekisteröinti, terveydensuojeluilmoitus 30 päivää ennen, alv 25,5 %, YEL, kuitit, kemikaalit ja henkilöstö.",
      title: "Kauneusalan salongin avaaminen Suomessa: mitä pitää tehdä",
      lead: "Etene tässä järjestyksessä, niin et allekirjoita vuokrasopimusta ennen kuin tiedät, mitä puuttuu.",
      steps: [
        { title: "Ennen vuokraamista", items: [
          "Syötä omat lukusi laskuriin, myös puskuri.",
          "Jos et ole EU-kansalainen, tarkista migri.fi-sivulta, saatko oleskeluluvallasi toimia yrittäjänä.",
          "Kysy vuokranantajalta ja kaupungin rakennusvalvonnasta, saako tilaa käyttää salonkina.",
          "Lue vuokra-aika, vakuus, vuokrankorotukset ja kuka maksaa korjaukset." ] },
        { title: "Yrityksen rekisteröinti", items: [
          "Valitse muoto: toiminimi tai osakeyhtiö.",
          "Tee perustamisilmoitus osoitteessa ytj.fi. Saat Y-tunnuksen ja ilmoittaudut samalla Verohallinnon rekistereihin.",
          "Avaa yritykselle oma pankkitili ja etsi kirjanpitäjä." ] },
        { title: "Terveydensuojeluilmoitus kunnalle", items: [
          "Kauneushoitolasta, tatuointiliikkeestä ja solariumista on ilmoitettava **viimeistään 30 vuorokautta ennen toiminnan aloittamista**.",
          "Pelkistä parturi-kampaamopalveluista ei tarvitse ilmoittaa.",
          "Kotona: Helsingissä ilmoitus tarvitaan vain, jos teet ihoa rikkovaa työtä, kuten microbladingia, tai jos sinulla on erilliset tilat, esimerkiksi autotalli tai piharakennus.",
          "Luettele kaikki palvelut. Jos teet vain kynsiä tai ripsiä, kysy kunnan ympäristöterveydenhuollosta, koskeeko ilmoitus sinua.",
          "Ilmoita myös yrittäjän vaihtumisesta, olennaisista muutoksista ja lopettamisesta." ] },
        { title: "Verot ja kuitit", items: [
          "Jos liikevaihto ylittää **20 000 € kalenterivuodessa**, on rekisteröidyttävä alv-velvolliseksi. Tee se ennen rajan ylittymistä.",
          "Parturi- ja kampaamopalveluissa on yleinen verokanta **25,5 %**, ja sama koskee yleensä kauneuspalveluja.",
          "Käteismaksusta ja siihen rinnastettavasta maksusta on tarjottava kuitti, jos tilikauden liikevaihto on yli 10 000 €. Kuitti voi olla sähköinen.",
          "Hae ennakkovero, jotta vero ei tule kerralla maksettavaksi." ] },
        { title: "Yrittäjän vakuutukset", items: [
          "Ota YEL-vakuutus **kuuden kuukauden kuluessa** aloittamisesta, jos yrittäjyytesi kestää yhtäjaksoisesti vähintään neljä kuukautta ja arvioitu työtulosi on vähintään 9 423,09 € vuodessa (vuoden 2026 raja).",
          "Kysy vakuutusyhtiöltä vastuu-, omaisuus- ja tapaturmavakuutuksesta." ] },
        { title: "Tuotteet ja turvallisuus", items: [
          "Salonki **ei ole saanut käyttää TPO:ta sisältäviä geelituotteita** asiakkaisiin EU:ssa 1.9.2025 alkaen, ei edes vanhaa varastoa. Tarkista jokaisen pullon ainesosat.",
          "Osta tuotteita, joissa on merkinnät ja vastuuhenkilö EU:ssa, ja säilytä käyttöturvallisuustiedotteet.",
          "Järjestä hyvä ilmanvaihto kynsipöydän ja värien sekoituspaikan luo.",
          "Kirjoita ylös, miten välineet puhdistetaan ja desinfioidaan jokaisen asiakkaan jälkeen." ] },
        { title: "Kun palkkaat", items: [
          "Tee työsopimus kirjallisesti. Muuten sinun on annettava kirjallinen selvitys keskeisistä ehdoista, ensimmäinen osa seitsemän päivän kuluessa.",
          "Kysy kirjanpitäjältä työehtosopimuksen vähimmäispalkoista, eläke- ja tapaturmavakuutuksesta ja tulorekisteri-ilmoituksista.",
          "Vuokratuolilla työskentelevä on itsenäinen yrittäjä, ei työntekijä. Kirjaa se sopimukseen." ] },
        { title: "Ennen avajaisia", items: [
          "Laita verolliset hinnat asiakkaiden nähtäville.",
          "Taustamusiikki asiakkaille vaatii luvan, katso musiikkiluvat.fi.",
          "Lisää salonki Google Mapsiin ja avaa varaussivu.",
          "Harjoittele muutama päivä tuttujen kanssa." ] },
      ],
      faqs: [
        ["Tarvitseeko kynsistudio luvan?", "Erillistä kynsilupaa ei ole, mutta kauneushoitolasta on tehtävä terveydensuojeluilmoitus viimeistään 30 vuorokautta ennen aloittamista. Kysy omasta kunnastasi, koskeeko se kynsistudiotasi."],
        ["Pitääkö pienen salongin rekisteröityä alv-velvolliseksi?", "Yleensä ei, jos liikevaihto on enintään 20 000 € kalenterivuodessa. Voit silti rekisteröityä vapaaehtoisesti."],
        ["Ovatko säännöt samat joka kunnassa?", "Laki on sama, mutta ilmoitustapa ja maksut voivat vaihdella. Esimerkit ovat Helsingin kaupungin sivuilta."],
      ],
    },
  },
  VN: {
    vi: {
      metaTitle: "Mở tiệm nail, tóc, spa ở Việt Nam cần giấy tờ gì? Checklist",
      meta: "Checklist mở tiệm nail, tóc, spa: đăng ký hộ kinh doanh, thuế từ 1 tỷ đồng, giấy an ninh trật tự cho xoa bóp, phun xăm có tiêm tê, phòng cháy, nhân viên.",
      title: "Mở tiệm nail, tóc, spa ở Việt Nam: những việc cần làm",
      lead: "Cắt tóc và làm nail khá gọn về giấy tờ. Xoa bóp hoặc can thiệp vào da thì phải hỏi giấy riêng trước khi nhận khách.",
      steps: [
        { title: "Trước khi thuê mặt bằng", items: [
          "Nhập số của bạn vào bảng tính vốn, kể cả tiền dự phòng.",
          "Đếm khách đi qua vào sáng, chiều, tối của ngày thường và cuối tuần.",
          "Xem giấy tờ nhà, hỏi về chỗ để xe, biển hiệu, công suất điện và thoát nước.",
          "Chỉ đặt cọc khi có thỏa thuận viết ghi rõ lúc nào được lấy lại cọc." ] },
        { title: "Đăng ký kinh doanh", items: [
          "Tiệm nhỏ một chủ thường chọn **hộ kinh doanh**. Muốn tách tài sản riêng hoặc nhiều người góp vốn thì xem công ty TNHH.",
          "Nộp hồ sơ ở cơ quan đăng ký kinh doanh cấp xã. Hồ sơ đủ điều kiện thì có giấy trong **3 ngày làm việc**.",
          "Mỗi người chỉ đăng ký **một hộ kinh doanh trên cả nước**, nhưng hộ đó được có nhiều địa điểm." ] },
        { title: "Dịch vụ cần giấy riêng", items: [
          "**Xoa bóp:** cần giấy chứng nhận đủ điều kiện về an ninh, trật tự. Từ 15/11/2026 công an cấp xã cấp giấy này.",
          "**Xăm, phun, thêu có tiêm thuốc tê:** phải là phòng khám hoặc bệnh viện có giấy phép hoạt động.",
          "**Tiêm, laser, thủ thuật xâm lấn:** hỏi Sở Y tế trước khi quảng cáo hoặc nhận khách.",
          "Phun xăm không tiêm tê: từ năm 2024 một số Sở Y tế không còn nhận bản thông báo đủ điều kiện. Hãy hỏi Sở Y tế nơi bạn mở." ] },
        { title: "Phòng cháy chữa cháy", items: [
          "Cơ sở dịch vụ có diện tích kinh doanh **từ 100 m²**, hoặc nhà ở kết hợp kinh doanh **từ 50 m²**, thuộc danh mục quản lý về phòng cháy chữa cháy.",
          "Nhỏ hơn vẫn nên có bình chữa cháy, lối thoát thứ hai và ngắt điện khi đóng cửa.",
          "Hỏi ủy ban xã, phường về hồ sơ trước khi sửa mặt bằng." ] },
        { title: "Thuế và hóa đơn", items: [
          "Hộ kinh doanh có doanh thu năm **từ 1 tỷ đồng trở xuống** không phải nộp thuế giá trị gia tăng và thuế thu nhập cá nhân, nhưng vẫn phải thông báo doanh thu cho cơ quan thuế.",
          "**Trên 1 tỷ đồng** thì phải dùng hóa đơn điện tử.",
          "Giữ hóa đơn mua hàng và ghi sổ thu chi từ ngày đầu." ] },
        { title: "Sản phẩm và vệ sinh", items: [
          "Mua mỹ phẩm có nguồn gốc, có nhãn tiếng Việt và hóa đơn.",
          "Làm sạch và khử khuẩn kềm, kéo, đầu mài sau mỗi khách.",
          "Lắp quạt hút ở bàn nail và chỗ pha thuốc nhuộm.",
          "Hỏi khách về dị ứng và thử trước khi nhuộm hoặc dán mi." ] },
        { title: "Nhân viên", items: [
          "Ký hợp đồng lao động, trả lương không dưới mức tối thiểu vùng.",
          "Hỏi cơ quan bảo hiểm xã hội về việc đóng bảo hiểm.",
          "Ghi rõ lương cứng, hoa hồng, tiền vật tư ai chịu và ngày trả lương." ] },
        { title: "Trước ngày khai trương", items: [
          "Treo bảng giá, viết ra quy trình mở cửa, đóng cửa và thu tiền.",
          "Đưa tiệm lên Google Maps với ảnh thật và mở trang đặt lịch.",
          "Làm thử một tuần với người quen." ] },
      ],
      faqs: [
        ["Tiệm nail tại nhà có phải đăng ký không?", "Nếu bạn làm thường xuyên ở một chỗ cố định thì nên đăng ký hộ kinh doanh. Hãy hỏi cơ quan đăng ký kinh doanh cấp xã về trường hợp của bạn."],
        ["Spa có massage thì cần giấy gì thêm?", "Ngoài đăng ký kinh doanh, dịch vụ xoa bóp cần giấy chứng nhận đủ điều kiện về an ninh, trật tự."],
        ["Thuê ghế trong tiệm người khác thì sao?", "Hãy có thỏa thuận viết: tiền ghế, ai thu tiền khách, ai chịu trách nhiệm khi khách khiếu nại. Trang biểu mẫu có bản nháp để dùng."],
      ],
    },
    en: {
      metaTitle: "Opening a nail, hair or spa business in Vietnam: checklist",
      meta: "Checklist for a salon in Vietnam: household business registration, the 1 billion đồng tax threshold, massage and tattoo rules, fire safety and staff.",
      title: "Opening a nail, hair or spa business in Vietnam: what to do",
      lead: "Hair and nails need little paperwork. For massage or anything that goes into the skin, ask about separate papers before you take customers.",
      steps: [
        { title: "Before you rent", items: [
          "Put your own numbers in the cost calculator, reserve included.",
          "Count passers-by in the morning, afternoon and evening, on weekdays and weekends.",
          "Check the property papers and ask about parking, signs, power supply and drainage.",
          "Pay a deposit only with a written agreement that says when you get it back." ] },
        { title: "Register the business", items: [
          "Most one-owner shops choose a **household business** (hộ kinh doanh). Only Vietnamese citizens can register one. With several investors, look at a limited company.",
          "File at the commune-level registration office. If the file is in order, the certificate comes within **3 working days**.",
          "Each person may register **one household business nationwide**, but it can have several locations." ] },
        { title: "Services that need separate papers", items: [
          "**Massage:** needs a certificate of security and order conditions. Since 15 November 2026 the commune police issue it.",
          "**Tattooing or permanent make-up with injected anaesthetic:** only in a licensed clinic or hospital.",
          "**Injections, lasers, invasive treatments:** ask the provincial health department before you advertise or take customers.",
          "Permanent make-up without injections: since 2024 some health departments no longer take the old notice of conditions. Ask the one where you open." ] },
        { title: "Fire safety", items: [
          "Service premises with **100 m² or more** of business space, and homes with **50 m² or more** used for business, are on the fire-safety list.",
          "Below that, still keep extinguishers and a second way out, and cut the power at closing time.",
          "Ask the commune or ward office what you must file before you renovate." ] },
        { title: "Tax and invoices", items: [
          "A household business with yearly sales of **1 billion đồng or less** pays no VAT and no personal income tax, but must still report its sales.",
          "**Above 1 billion đồng** you must use e-invoices.",
          "Keep purchase invoices and a cash book from day one." ] },
        { title: "Products and hygiene", items: [
          "Buy cosmetics with a known origin, a Vietnamese label and an invoice.",
          "Clean and disinfect clippers, scissors and drill bits after each customer.",
          "Install extraction at the nail desk and where you mix colour.",
          "Ask customers about allergies and do a patch test before colour or lashes." ] },
        { title: "Staff", items: [
          "Sign employment contracts and pay at least the regional minimum wage.",
          "Ask the social insurance office about contributions.",
          "Write down base pay, commission, who pays for materials and the pay day." ] },
        { title: "Before opening day", items: [
          "Show your prices, and write down how to open, close and handle cash.",
          "Put the salon on Google Maps with real photos and open your booking page.",
          "Run a trial week with people you know." ] },
      ],
      faqs: [
        ["Must a home nail salon register?", "If you work regularly at a fixed place, you should register a household business. Ask the commune registration office about your case."],
        ["What else does a spa with massage need?", "On top of the business registration, massage needs a certificate of security and order conditions."],
        ["What about renting a chair in someone's salon?", "Have a written agreement: the chair fee, who takes the customer's money and who answers complaints. There is a draft on the templates page."],
      ],
    },
    fi: {
      metaTitle: "Kynsistudion, kampaamon tai span avaaminen Vietnamissa",
      meta: "Muistilista salongin avaamiseen Vietnamissa: yritysmuoto, miljardin đồngin veroraja, hieronnan ja tatuoinnin säännöt, paloturvallisuus ja henkilöstö.",
      title: "Kauneusalan yrityksen avaaminen Vietnamissa: mitä pitää tehdä",
      lead: "Hiukset ja kynnet vaativat vähän papereita. Hieronnasta ja ihoon menevistä hoidoista on kysyttävä erikseen ennen asiakkaiden ottamista.",
      steps: [
        { title: "Ennen vuokraamista", items: [
          "Syötä omat lukusi laskuriin, myös puskuri.",
          "Laske ohikulkijat aamulla, iltapäivällä ja illalla, arkena ja viikonloppuna.",
          "Tarkista kiinteistön paperit ja kysy pysäköinnistä, kyltistä, sähkötehosta ja viemäristä.",
          "Maksa vakuus vain kirjallista sopimusta vastaan, jossa lukee, milloin saat sen takaisin." ] },
        { title: "Yrityksen rekisteröinti", items: [
          "Yhden omistajan pieni liike on yleensä **kotitalousyritys** (hộ kinh doanh). Sen voi rekisteröidä vain Vietnamin kansalainen. Jos sijoittajia on useita, harkitse osakeyhtiötä vastaavaa yhtiötä.",
          "Jätä hakemus kunnan (xã) rekisteröintiviranomaiselle. Kunnossa olevasta hakemuksesta saa todistuksen **kolmessa työpäivässä**.",
          "Yksi henkilö voi rekisteröidä koko maassa **vain yhden kotitalousyrityksen**, mutta sillä voi olla useita toimipaikkoja." ] },
        { title: "Palvelut, jotka vaativat omat paperit", items: [
          "**Hieronta:** vaatii turvallisuus- ja järjestystodistuksen. Sen on 15.11.2026 alkaen myöntänyt kunnan poliisi.",
          "**Tatuointi tai kestopigmentointi pistettävällä puudutteella:** vain luvan saaneella klinikalla tai sairaalassa.",
          "**Pistokset, laserit ja kajoavat hoidot:** kysy maakunnan terveysviranomaiselta ennen mainontaa tai asiakkaita.",
          "Kestopigmentointi ilman pistoksia: osa terveysviranomaisista ei ole vuoden 2024 jälkeen enää ottanut vastaan vanhaa ilmoitusta. Kysy paikkakuntasi viranomaiselta." ] },
        { title: "Paloturvallisuus", items: [
          "Palvelutilat, joissa on **vähintään 100 m²** liiketilaa, ja asunnot, joista **vähintään 50 m²** on yrityskäytössä, kuuluvat palovalvonnan luetteloon.",
          "Pienemmässäkin tilassa pidä sammutin ja toinen poistumistie ja katkaise virta sulkiessasi.",
          "Kysy kunnasta tarvittavat paperit ennen remonttia." ] },
        { title: "Verot ja laskut", items: [
          "Kotitalousyritys, jonka vuosimyynti on **enintään miljardi đồngia**, ei maksa arvonlisäveroa eikä henkilön tuloveroa, mutta myynti on silti ilmoitettava.",
          "**Yli miljardin** myynnissä on käytettävä sähköisiä laskuja.",
          "Säilytä ostolaskut ja pidä kassakirjaa ensimmäisestä päivästä alkaen." ] },
        { title: "Tuotteet ja hygienia", items: [
          "Osta kosmetiikkaa, jonka alkuperä tiedetään ja jossa on vietnaminkielinen etiketti ja lasku.",
          "Puhdista ja desinfioi leikkurit, sakset ja poranterät jokaisen asiakkaan jälkeen.",
          "Asenna poistoimu kynsipöydän ja värien sekoituspaikan luo.",
          "Kysy allergioista ja tee koe ennen värjäystä tai ripsiä." ] },
        { title: "Henkilöstö", items: [
          "Tee työsopimukset ja maksa vähintään alueen minimipalkka.",
          "Kysy vakuutusmaksuista sosiaalivakuutusvirastosta.",
          "Kirjaa peruspalkka, provisio, kuka maksaa tarvikkeet ja palkkapäivä." ] },
        { title: "Ennen avajaisia", items: [
          "Laita hinnat esille ja kirjoita ohjeet avaamiseen, sulkemiseen ja kassaan.",
          "Lisää salonki Google Mapsiin oikeilla kuvilla ja avaa varaussivu.",
          "Pidä koeviikko tuttujen kanssa." ] },
      ],
      faqs: [
        ["Pitääkö kotona toimiva kynsistudio rekisteröidä?", "Jos työskentelet säännöllisesti kiinteässä paikassa, kotitalousyritys kannattaa rekisteröidä. Kysy omasta tilanteestasi kunnan rekisteröintiviranomaiselta."],
        ["Mitä muuta hierontaa tarjoava spa tarvitsee?", "Rekisteröinnin lisäksi hieronta vaatii turvallisuus- ja järjestystodistuksen."],
        ["Entä vuokratuoli toisen salongissa?", "Tee kirjallinen sopimus: tuolivuokra, kuka ottaa maksun ja kuka vastaa valituksista. Mallipohjasivulla on luonnos."],
      ],
    },
  },
};

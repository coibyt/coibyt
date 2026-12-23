/** Two standalone courses (published 2026-12-23, owner's order "Đưa cả hai bộ"):
 *
 * - "o-guides", the full guide for salon owners: six long, slow tutorials (4-9 minutes, landscape) that follow each
 *   other from opening the salon to bringing in clients. Made outside this repo
 *   (C:\Hiep\hoat-hinh-ai\projects\varaaai-hoc, lessons_long1.py / lessons_long2.py).
 * - "p-talk", "Nói gì với khách?": twelve 15-second vertical videos on what a technician says to a client
 *   (C:\Users\thehi\video-use\area-videos\noi-gi-voi-khach, lessons.py). Characters are illustrative and prices are examples.
 *
 * Both are spoken in Vietnamese only for now; the page texts are in three languages. */
import { l3, type Course, type Lesson, type LessonVideo } from "@/lib/academy/types";
import { videoUrl } from "@/lib/media";

const PUBLISHED = "2026-12-23";
const video = (slug: string, seconds: number, upright = false): LessonVideo => ({
  src: videoUrl(`/academy/${slug}.mp4`),
  poster: `/academy/${slug}.jpg`,
  captions: `/academy/${slug}.vtt`,
  seconds,
  published: PUBLISHED,
  ...(upright ? { portrait: { poster: `/academy/${slug}-v.jpg` } } : {}),
});

type T3 = [string, string, string];
const all = (list: T3[]) => list.map((t) => l3(...t));

/* ───────────── The full guide ───────────── */

export const GUIDE_COURSES: Course[] = [
  {
    id: "o-guides",
    audience: "owner",
    icon: "compass",
    standalone: true,
    title: l3("Hướng dẫn đầy đủ cho chủ tiệm", "The full guide for salon owners", "Täysi opas salonkiyrittäjälle"),
    body: l3(
      "Sáu video đi chậm từng nút bấm: mở tiệm, lịch hẹn, giữ khách, website, bán hàng và kéo thêm khách.",
      "Six slow videos, button by button: opening, bookings, keeping clients, website, sales and finding new clients.",
      "Kuusi rauhallista videota painike painikkeelta: aloitus, varaukset, asiakkaiden pitäminen, verkkosivut, myynti ja uudet asiakkaat."
    ),
  },
];

const guide = (slug: string, seconds: number, href: string, title: T3, summary: T3, steps: T3[], related: string[]): Lesson => ({
  slug,
  course: "o-guides",
  title: l3(...title),
  summary: l3(...summary),
  video: video(slug, seconds),
  href,
  hrefLabel: l3("Mở trang để làm theo", "Open the page and follow along", "Avaa sivu ja tee mukana"),
  steps: all(steps),
  related,
});

export const GUIDE_LESSONS: Lesson[] = [
  guide(
    "huong-dan-mo-tiem-tu-dau",
    568,
    "/business/apply",
    ["Mở tiệm trên VaraaAi từ con số 0", "Open your salon on VaraaAi from scratch", "Avaa salonkisi VaraaAissa alusta alkaen"],
    [
      "Từ đăng ký tài khoản đến lúc khách đặt được lịch: hồ sơ, giờ mở cửa, dịch vụ, nhân viên, link và mã QR.",
      "From signing up to your first booking: profile, opening hours, services, staff, booking link and QR code.",
      "Rekisteröitymisestä ensimmäiseen varaukseen: profiili, aukioloajat, palvelut, työntekijät, varauslinkki ja QR-koodi.",
    ],
    [
      ["Đăng ký bằng tên tiệm, email và mật khẩu, rồi mở email bấm “Xác minh email”. Tiệm hoạt động ngay.", "Sign up with your salon name, email and password, then confirm the address from the email. The salon is live at once.", "Rekisteröidy salongin nimellä, sähköpostilla ja salasanalla ja vahvista osoite viestistä. Salonki on heti käytössä."],
      ["Vào Cài đặt, điền hồ sơ ít nhất 85% để mở Thẻ tích điểm và Marketing. Mỗi khung có nút Lưu riêng.", "In Settings, complete at least 85% of the profile to unlock loyalty cards and Marketing. Each box has its own Save button.", "Täytä asetuksissa profiilista vähintään 85 %, niin kanta-asiakaskortit ja markkinointi avautuvat. Jokaisella osiolla on oma tallennuspainike."],
      ["Đặt giờ mở cửa bằng mẫu nhanh, thêm ca nếu nghỉ trưa, thêm ngày nghỉ lễ, rồi bấm Lưu.", "Set opening hours from a quick template, add a second shift if you close for lunch, add holidays, then save.", "Aseta aukioloajat pikamallista, lisää toinen vuoro lounastauon takia, merkitse vapaapäivät ja tallenna."],
      ["Thêm từng dịch vụ: tên, nhóm, thời lượng, giá và thời gian dọn dẹp.", "Add each service: name, category, duration, price and clean-up time.", "Lisää palvelut: nimi, ryhmä, kesto, hinta ja siivousaika."],
      ["Thêm nhân viên và chọn dịch vụ họ làm được. Làm một mình thì thêm chính mình.", "Add your staff and choose which services they do. If you work alone, add yourself.", "Lisää työntekijät ja valitse heidän palvelunsa. Jos työskentelet yksin, lisää itsesi."],
      ["Sao chép link đặt lịch gửi cho khách, tải mã QR để in và dán ở quầy.", "Copy the booking link for your clients and download the QR code to print for the desk.", "Kopioi varauslinkki asiakkaille ja lataa QR-koodi tulostettavaksi tiskille."],
    ],
    ["dang-ky-salon", "ho-so-salon", "gio-mo-cua", "nhan-vien"]
  ),
  guide(
    "huong-dan-quan-ly-lich-hen",
    400,
    "/business/dashboard/bookings",
    ["Quản lý lịch hẹn mỗi ngày", "Run your bookings every day", "Hallitse varauksia joka päivä"],
    [
      "Xem, thêm, dời, hủy lịch và tính tiền; phần sau dành cho nhân viên báo cáo thu nhập và gửi lịch làm việc.",
      "View, add, move and cancel bookings and take payment; the second half shows staff how to report income and send their hours.",
      "Katso, lisää, siirrä ja peru varauksia ja ota maksu; loppuosa näyttää työntekijöille tuloraportin ja työvuorojen lähettämisen.",
    ],
    [
      ["Mở Lịch hẹn: mỗi nhân viên một cột, mỗi ô màu là một lịch. Xem theo ngày, tuần hoặc tháng.", "Open Bookings: one column per person, one coloured box per booking. View by day, week or month.", "Avaa varaukset: jokaisella työntekijällä on oma sarake ja jokainen värillinen ruutu on varaus. Näkymä päivän, viikon tai kuukauden mukaan."],
      ["Khách gọi điện: nhấn giữ ô giờ trống khoảng một giây, chọn dịch vụ, điền tên khách rồi bấm Đặt lịch.", "A client calls: press and hold a free slot for about a second, choose the service, enter the name and book.", "Asiakas soittaa: paina vapaata aikaa noin sekunnin, valitse palvelu, kirjoita nimi ja varaa."],
      ["Dời lịch bằng cách kéo ô sang giờ khác hoặc sang cột của thợ khác, rồi gửi email báo giờ mới.", "Move a booking by dragging it to another time or person, then email the client the new time.", "Siirrä varaus raahaamalla se toiseen aikaan tai toiselle tekijälle ja lähetä asiakkaalle uusi aika."],
      ["Hủy lịch thì chọn đúng lý do, để hệ thống nhớ khách nào hay bỏ hẹn.", "When you cancel, pick the right reason so the system remembers who often misses appointments.", "Valitse perumiselle oikea syy, jotta järjestelmä muistaa, kuka jättää usein tulematta."],
      ["Khách làm xong: bấm Đến quầy thanh toán, kiểm tra giá, chọn cách trả rồi xác nhận.", "When the work is done, go to checkout, check the price, choose the payment method and confirm.", "Kun työ on valmis, siirry kassalle, tarkista hinta, valitse maksutapa ja vahvista."],
      ["Nhân viên gửi Báo cáo thu nhập sau mỗi khách. Tiền tip là của riêng nhân viên.", "Staff send an income report after each client. Tips belong to the staff member.", "Työntekijä lähettää tuloraportin jokaisen asiakkaan jälkeen. Tippi kuuluu työntekijälle."],
    ],
    ["lich-hen", "mau-lich-hen", "thanh-toan-hoa-don"]
  ),
  guide(
    "huong-dan-giu-khach-quay-lai",
    330,
    "/business/dashboard/customers",
    ["Giữ khách quay lại tiệm", "Bring clients back to your salon", "Saa asiakkaat palaamaan salonkiin"],
    [
      "Sổ khách hàng, thẻ tích điểm, thẻ quà tặng, tin nhắn và đánh giá, làm từng bước trên màn hình thật.",
      "Client book, loyalty cards, gift cards, messages and reviews, step by step on the real screens.",
      "Asiakasrekisteri, kanta-asiakaskortit, lahjakortit, viestit ja arviot vaihe vaiheelta oikeilla näytöillä.",
    ],
    [
      ["Mở Khách hàng, bấm vào từng người để xem lịch sử và viết ghi chú nội bộ. Khách không thấy ghi chú này.", "Open Customers and tap a person to see their history and write an internal note. The client never sees it.", "Avaa asiakkaat ja napauta henkilöä: näet historian ja voit kirjoittaa sisäisen muistiinpanon. Asiakas ei näe sitä."],
      ["Đặt luật thẻ tích điểm: bao nhiêu lần thì giảm, giảm bao nhiêu phần trăm.", "Set the loyalty rules: how many visits earn a discount, and how big it is.", "Aseta kanta-asiakaskortin säännöt: montako käyntiä oikeuttaa alennukseen ja kuinka suureen."],
      ["Bật “Tự động tặng thẻ tích điểm” để ai đặt lịch cũng có thẻ kèm mã QR.", "Turn on automatic loyalty cards so everyone who books gets a card with a QR code.", "Ota käyttöön automaattinen kanta-asiakaskortti, niin jokainen varaaja saa kortin ja QR-koodin."],
      ["Tạo mẫu thẻ quà tặng, gửi qua email và quét mã khi người nhận tới tiệm.", "Create a gift card design, send it by email and scan the code when the recipient visits.", "Luo lahjakorttimalli, lähetä se sähköpostilla ja skannaa koodi, kun saaja tulee salonkiin."],
      ["Trả lời tin nhắn bằng câu có sẵn, hoặc bật Trợ lý AI khi bận tay.", "Answer messages with quick replies, or turn on the AI assistant when your hands are full.", "Vastaa viesteihin pikavastauksilla tai ota tekoälyavustaja käyttöön, kun kädet ovat varatut."],
      ["Trả lời mọi đánh giá. Gặp điểm thấp thì xin lỗi và mời khách quay lại.", "Reply to every review. When the score is low, apologise and invite the client back.", "Vastaa jokaiseen arvioon. Jos pisteet ovat matalat, pahoittele ja kutsu asiakas takaisin."],
    ],
    ["khach-hang", "the-tich-diem", "the-qua-tang-salon", "tin-nhan-ai"]
  ),
  guide(
    "huong-dan-lam-website-tu-mau",
    266,
    "/website",
    ["Làm website cho tiệm từ mẫu có sẵn", "Build your salon website from a template", "Tee salongin verkkosivut valmiista mallista"],
    [
      "Chọn mẫu, điền tên tiệm, sửa chữ, ảnh, giá ngay trên trang, rồi sao chép link gửi cho khách.",
      "Choose a template, enter your salon name, edit text, photos and prices on the page, then share the link.",
      "Valitse malli, kirjoita salongin nimi, muokkaa tekstit, kuvat ja hinnat suoraan sivulla ja jaa linkki.",
    ],
    [
      ["Mở varaaai.com/website, chọn nơi và ngành của tiệm, bấm Xem website để xem thử như khách.", "Open varaaai.com/website, choose your region and trade, and view a template as a client would.", "Avaa varaaai.com/website, valitse alue ja toimiala ja katso mallia asiakkaan silmin."],
      ["Bấm “Dùng mẫu này”, điền tên tiệm, email và mật khẩu. Đã có tài khoản thì đăng nhập trước.", "Press “Use this template” and enter your salon name, email and password. If you have an account, sign in first.", "Paina mallin käyttöpainiketta ja anna salongin nimi, sähköposti ja salasana. Jos sinulla on jo tili, kirjaudu ensin."],
      ["Vào Website & Marketing, bấm Sửa trực tiếp. Chỗ nào có viền vàng đứt nét là sửa được.", "Go to Website & Marketing and edit directly on the page. Anything with a dashed gold outline can be changed.", "Siirry kohtaan Verkkosivut ja markkinointi ja muokkaa suoraan sivulla. Kullanvärisellä katkoviivalla merkityt kohdat ovat muokattavissa."],
      ["Đổi bảng giá, giờ mở cửa, nhân viên, địa chỉ. Đừng để sót thông tin của mẫu.", "Change prices, opening hours, staff and address. Leave nothing from the template behind.", "Vaihda hinnat, aukioloajat, työntekijät ja osoite. Älä jätä mallin tietoja sivulle."],
      ["Chọn kiểu thiết kế và bộ màu hợp logo. Đổi kiểu không làm mất chữ hay ảnh.", "Pick a design style and colours that suit your logo. Changing style keeps your text and photos.", "Valitse logoosi sopiva tyyli ja värit. Tyylin vaihto ei poista tekstejä tai kuvia."],
      ["Xem lại trên điện thoại, đặt thử một lịch rồi hủy, sau đó sao chép link.", "Check it on your phone, make a test booking and cancel it, then copy the link.", "Tarkista sivu puhelimella, tee testivaraus ja peru se, ja kopioi sitten linkki."],
    ],
    ["website-salon", "fanpage"]
  ),
  guide(
    "huong-dan-ban-hang-kho-doanh-thu",
    283,
    "/business/dashboard/products",
    ["Bán hàng, kho vật tư và doanh thu", "Products, stock and income", "Tuotteet, varasto ja tulot"],
    [
      "Bán sản phẩm online, xử lý đơn, quét mã nhập xuất kho và duyệt báo cáo thu nhập mỗi tối.",
      "Sell products online, handle orders, scan stock in and out, and approve income reports each evening.",
      "Myy tuotteita verkossa, käsittele tilaukset, skannaa varasto ja hyväksy tuloraportit joka ilta.",
    ],
    [
      ["Vào Dịch vụ & Bán hàng › Sản phẩm, thêm ảnh, tên, mô tả và giá.", "Go to Services & Sales › Products and add photos, a name, a description and a price.", "Siirry kohtaan Palvelut ja myynti › Tuotteet ja lisää kuvat, nimi, kuvaus ja hinta."],
      ["Đơn mới: bấm xác nhận, gói hàng để riêng; khách nhận và trả tiền thì bấm hoàn thành.", "New order: confirm it and set the goods aside; mark it complete when the client collects and pays.", "Uusi tilaus: vahvista ja laita tuotteet sivuun; merkitse valmiiksi, kun asiakas noutaa ja maksaa."],
      ["Thêm vật tư vào Kho hàng và đặt mức tối thiểu, để món sắp hết tự vào danh sách Cần mua.", "Add supplies to Inventory with a minimum level, so low items land on the shopping list by themselves.", "Lisää tarvikkeet varastoon ja aseta vähimmäismäärä, niin vähissä olevat siirtyvät itsestään ostoslistalle."],
      ["Lấy hay nhập đồ đều quét mã vạch; không có mã thì chụp hình sản phẩm.", "Scan the barcode whenever items come in or go out; with no barcode, take a photo.", "Skannaa viivakoodi aina, kun tavaraa tulee tai lähtee; jos koodia ei ole, ota kuva."],
      ["Mỗi tối mở Báo cáo thu nhập: số khớp thì duyệt, số lệch thì ghi lý do để nhân viên sửa.", "Each evening open the income reports: approve matching figures, and send the rest back with a reason.", "Avaa tuloraportit joka ilta: hyväksy täsmäävät ja palauta muut perustelun kanssa."],
      ["Cuối tháng tải bảng Excel gửi kế toán, và xem Tổng quan để biết tiệm đang lên hay xuống.", "At month end, download the Excel sheet for your accountant and check the Overview for the trend.", "Lataa kuun lopussa Excel-taulukko kirjanpitäjälle ja katso yleisnäkymästä kehityksen suunta."],
    ],
    ["san-pham-don-hang", "kho-hang", "xuat-excel"]
  ),
  guide(
    "huong-dan-keo-them-khach",
    294,
    "/business/dashboard/marketing",
    ["Kéo thêm khách về tiệm", "Bring more clients to your salon", "Hanki salonkiin lisää asiakkaita"],
    [
      "Email ưu đãi, trang ưu đãi cho quảng cáo, fanpage, bài viết lên Google, chống khách bỏ hẹn và chỗ hỏi khi cần giúp.",
      "Offer emails, offer pages for ads, fanpage posts, articles for Google, fewer no-shows and where to get help.",
      "Tarjoussähköpostit, tarjoussivut mainoksille, fanisivu, artikkelit Googleen, vähemmän saapumatta jääviä asiakkaita ja mistä saa apua.",
    ],
    [
      ["Marketing: chọn nhóm khách, bấm một mẫu có sẵn, luôn xem trước rồi mới gửi.", "Marketing: choose a client group, pick a ready-made template, and always preview before sending.", "Markkinointi: valitse asiakasryhmä ja valmis malli, ja katso aina esikatselu ennen lähetystä."],
      ["Chỉ nhập từ Excel những khách đã đồng ý nhận thư của tiệm.", "Only import clients from Excel who have agreed to receive your emails.", "Tuo Excelistä vain asiakkaita, jotka ovat antaneet luvan sähköposteihin."],
      ["Chạy quảng cáo thì dẫn khách về Trang ưu đãi, nơi chỉ nói một ưu đãi và có nút đặt lịch.", "Send ad clicks to an offer page with a single offer and a booking button.", "Ohjaa mainosten klikkaukset tarjoussivulle, jossa on yksi tarjous ja varauspainike."],
      ["Đăng fanpage một, hai bài mỗi tuần, kèm nút Đặt lịch ngay.", "Post on your fanpage once or twice a week with a “Book now” button.", "Julkaise fanisivulla kerran tai kahdesti viikossa ja lisää varauspainike."],
      ["Viết Tin tức với tiêu đề đúng câu khách hay tìm trên Google.", "Write news articles whose titles match what clients search for on Google.", "Kirjoita uutisia, joiden otsikko vastaa asiakkaiden Google-hakuja."],
      ["Trong Cài đặt, bật duyệt trước cho khách hay bỏ hẹn. Cần giúp thì bấm Hỗ trợ.", "In Settings, require approval for clients who often miss appointments. For help, press Support.", "Vaadi asetuksissa hyväksyntä asiakkailta, jotka jättävät usein tulematta. Apua saat tukisivulta."],
    ],
    ["email-marketing", "fanpage", "website-salon"]
  ),
];

/* ───────────── What to say to a client ───────────── */

export const TALK_COURSES: Course[] = [
  {
    id: "p-talk",
    audience: "pro",
    icon: "heart",
    standalone: true,
    title: l3("Nói gì với khách?", "What do you say to a client?", "Mitä sanot asiakkaalle?"),
    body: l3(
      "Mười hai tình huống ở tiệm, mỗi video khoảng 15 giây: câu đừng nói, câu nên nói và ba điều cần nhớ.",
      "Twelve salon situations, about 15 seconds each: what not to say, what to say and three things to remember.",
      "Kaksitoista tilannetta salongissa, noin 15 sekuntia kukin: mitä ei kannata sanoa, mitä kannattaa ja kolme muistettavaa asiaa."
    ),
  },
];

/** The bad line, the good line, then the three things to remember. */
const talk = (slug: string, seconds: number, title: T3, summary: T3, bad: T3, good: T3, tips: T3[], related: string[] = []): Lesson => ({
  slug,
  course: "p-talk",
  title: l3(...title),
  summary: l3(...summary),
  video: video(slug, seconds, true),
  steps: [
    l3(`Đừng nói: “${bad[0]}”`, `Don't say: “${bad[1]}”`, `Älä sano: ”${bad[2]}”`),
    l3(`Nên nói: “${good[0]}”`, `Say: “${good[1]}”`, `Sano: ”${good[2]}”`),
  ],
  tips: all(tips),
  related,
});

export const TALK_LESSONS: Lesson[] = [
  talk(
    "noi-gi-khach-buoc-vao", 16,
    ["Khách bước vào tiệm, nói gì trước?", "A client walks in: what do you say first?", "Asiakas astuu sisään: mitä sanot ensin?"],
    ["Câu chào đầu tiên để khách biết có người đang đón mình.", "A first greeting that shows the client someone is expecting them.", "Ensitervehdys, josta asiakas huomaa olevansa odotettu."],
    ["Ngồi đó đợi xíu nha!", "Sit there and wait a bit!", "Istu siihen odottamaan!"],
    ["Chào chị, em là Mia. Chị có hẹn lúc hai giờ phải không ạ?", "Hello, I'm Mia. You have an appointment at two, don't you?", "Hei, olen Mia. Sinulla on aika kello kaksi, eikö niin?"],
    [["Nhìn khách.", "Look at the client.", "Katso asiakasta."], ["Xưng tên.", "Give your name.", "Kerro nimesi."], ["Nhắc giờ hẹn.", "Mention the appointment time.", "Mainitse varattu aika."]]
  ),
  talk(
    "noi-gi-khi-tiem-kin", 15,
    ["Khách ghé ngang mà tiệm đang kín", "A walk-in arrives and you are full", "Asiakas tulee ilman varausta ja salonki on täynnä"],
    ["Nói thật là kín nhưng vẫn giữ được khách.", "Say you are full and still keep the client.", "Kerro, että on täyttä, ja pidä asiakas silti."],
    ["Hết chỗ rồi anh ơi!", "We're full!", "Meillä on täyttä!"],
    ["Giờ em kín rồi, bốn giờ còn chỗ. Em giữ cho anh nhé?", "I'm full right now, but four o'clock is free. Shall I hold it for you?", "Juuri nyt on täyttä, mutta kello neljä on vapaana. Varaanko sen sinulle?"],
    [["Nói thật là kín.", "Be honest that you are full.", "Kerro rehellisesti, että on täyttä."], ["Đưa giờ gần nhất.", "Offer the next free time.", "Tarjoa seuraavaa vapaata aikaa."], ["Giữ chỗ luôn.", "Hold the slot straight away.", "Varaa aika heti."]],
    ["lich-hen"]
  ),
  talk(
    "noi-gi-khach-noi-nhanh", 17,
    ["Khách nói nhanh quá, nghe không kịp", "The client talks too fast to follow", "Asiakas puhuu liian nopeasti"],
    ["Hỏi lại cho chắc thay vì gật đại rồi làm sai kiểu.", "Ask again instead of nodding and doing the wrong style.", "Kysy uudelleen sen sijaan, että nyökkäät ja teet väärän mallin."],
    ["Dạ, dạ, được chị!", "Yes, yes, sure!", "Joo joo, selvä!"],
    ["Em chưa hiểu hết. Chị nói chậm lại giúp em nhé?", "I didn't catch all of that. Could you say it more slowly, please?", "En ymmärtänyt kaikkea. Voisitko sanoa sen hitaammin?"],
    [["Nói là chưa hiểu.", "Say you did not understand.", "Kerro, ettet ymmärtänyt."], ["Xin nói chậm lại.", "Ask them to slow down.", "Pyydä puhumaan hitaammin."], ["Nhắc lại cho chắc.", "Repeat it back to be sure.", "Toista kuulemasi varmistaaksesi."]]
  ),
  talk(
    "noi-gi-bao-gia-truoc", 17,
    ["Khách chưa hỏi giá, có nói trước không?", "The client hasn't asked the price: do you tell them?", "Asiakas ei kysynyt hintaa: kerrotko sen?"],
    ["Báo giá và thời gian trước khi làm, để lúc trả tiền không ai giật mình.", "Give the price and time before you start, so nobody is surprised at the till.", "Kerro hinta ja kesto ennen aloitusta, niin kassalla ei tule yllätyksiä."],
    ["Dạ chị cứ ngồi, giá tính sau!", "Just sit down, we'll sort out the price later!", "Istu vain, katsotaan hinta myöhemmin!"],
    ["Bộ này sáu mươi lăm euro, khoảng một tiếng rưỡi. Mình làm nhé?", "This set is sixty-five euros and takes about an hour and a half. Shall we start?", "Tämä maksaa kuusikymmentäviisi euroa ja kestää noin puolitoista tuntia. Aloitetaanko?"],
    [["Nói giá trước. Giá trong video chỉ là ví dụ.", "Give the price first. The price in the video is only an example.", "Kerro hinta ensin. Videon hinta on vain esimerkki."], ["Nói thời gian.", "Say how long it takes.", "Kerro kesto."], ["Khách gật mới làm.", "Start once the client agrees.", "Aloita vasta, kun asiakas hyväksyy."]]
  ),
  talk(
    "noi-gi-khach-met", 15,
    ["Khách mệt, chỉ muốn yên tĩnh", "A tired client who just wants quiet", "Väsynyt asiakas haluaa vain rauhaa"],
    ["Để khách tự chọn trò chuyện hay nghỉ ngơi.", "Let the client choose between a chat and a rest.", "Anna asiakkaan valita, jutellaanko vai levätäänkö."],
    ["Sao mệt vậy chị? Chồng con sao rồi?", "Why so tired? How are your husband and kids?", "Miksi olet noin väsynyt? Mitä miehelle ja lapsille kuuluu?"],
    ["Chị muốn trò chuyện, hay nghỉ yên một lát?", "Would you like to chat, or rest quietly for a while?", "Haluatko jutella vai levätä hetken rauhassa?"],
    [["Hỏi một câu.", "Ask one question.", "Kysy yksi kysymys."], ["Để khách chọn.", "Let the client choose.", "Anna asiakkaan valita."], ["Làm nhẹ tay.", "Work gently.", "Työskentele kevyesti."]]
  ),
  talk(
    "noi-gi-khach-keu-nong", 16,
    ["Khách kêu nóng giữa lúc đang làm", "“It's hot!” in the middle of a set", "Asiakas sanoo, että polttaa, kesken työn"],
    ["Nóng rát thì phải dừng ngay, không bắt khách ráng chịu.", "Heat that burns means stop at once; never ask the client to put up with it.", "Jos polttaa, lopeta heti äläkä pyydä asiakasta kestämään."],
    ["Ráng chút đi chị, sắp xong rồi!", "Hang on, it's nearly done!", "Kestä vielä hetki, kohta on valmista!"],
    ["Em dừng ngay. Nóng hay đau thì chị cứ nói em nhé!", "I'll stop right away. Just tell me if anything feels hot or hurts!", "Lopetan heti. Sano aina, jos polttaa tai sattuu!"],
    [["Dừng ngay.", "Stop at once.", "Lopeta heti."], ["Xem tay khách.", "Check the client's hand.", "Tarkista asiakkaan käsi."], ["Hết đau mới làm tiếp.", "Carry on only when the pain is gone.", "Jatka vasta, kun kipu on poissa."]]
  ),
  talk(
    "noi-gi-khach-chua-ung", 15,
    ["Khách nói “Ừ, đẹp” nhưng chưa ưng", "“It's nice”, but the client isn't happy", "”Ihan kiva”, mutta asiakas ei ole tyytyväinen"],
    ["Nhận ra khách ngại nói và hỏi khi vẫn còn sửa kịp.", "Notice when a client is too polite to say, and ask while you can still fix it.", "Huomaa, kun asiakas ei kehtaa sanoa, ja kysy, kun korjaus on vielä mahdollinen."],
    ["Đẹp mà chị, khỏi lo!", "It's lovely, don't worry!", "Hienot ne ovat, älä huoli!"],
    ["Có chỗ nào chị muốn sửa không? Giờ vẫn còn kịp.", "Is there anything you'd like me to change? There's still time.", "Haluatko, että korjaan jotain? Vielä ehtii hyvin."],
    [["Dừng tay.", "Stop working for a moment.", "Pysähdy hetkeksi."], ["Nhìn khách.", "Look at the client.", "Katso asiakasta."], ["Hỏi một câu.", "Ask one question.", "Kysy yksi kysymys."]]
  ),
  talk(
    "noi-gi-lam-sai-mong", 16,
    ["Khách chỉ ra lỗi bạn làm sai", "The client points out your mistake", "Asiakas huomaa virheesi"],
    ["Nhận lỗi, xin lỗi và sửa ngay, đừng đổ cho khách.", "Own it, apologise and fix it; never blame the client.", "Myönnä virhe, pyydä anteeksi ja korjaa se. Älä syytä asiakasta."],
    ["Tại chị nhúc nhích đó!", "That's because you moved!", "Se johtuu siitä, että liikuit!"],
    ["Chỗ này em làm chưa tốt, em xin lỗi. Em sửa ngay, không tính tiền.", "I didn't do this part well, I'm sorry. I'll fix it now, free of charge.", "Tämä kohta ei onnistunut, olen pahoillani. Korjaan sen heti veloituksetta."],
    [["Nhận lỗi.", "Admit the mistake.", "Myönnä virhe."], ["Xin lỗi.", "Apologise.", "Pyydä anteeksi."], ["Sửa ngay.", "Fix it right away.", "Korjaa heti."]]
  ),
  talk(
    "noi-gi-khach-lon-tieng", 15,
    ["Khách lớn tiếng giữa tiệm đông", "A client raises their voice in a busy salon", "Asiakas korottaa ääntään täydessä salongissa"],
    ["Giữ bình tĩnh mà vẫn nói rõ giới hạn của mình.", "Stay calm and still make your limits clear.", "Pysy rauhallisena ja kerro silti rajasi selvästi."],
    ["Không thích thì anh đi chỗ khác!", "If you don't like it, go somewhere else!", "Jos ei kelpaa, mene muualle!"],
    ["Em sẵn lòng làm tiếp, nhưng mình nói chuyện lịch sự với nhau nhé.", "I'm happy to carry on, but let's speak politely to each other.", "Jatkan mielelläni, mutta puhutaan toisillemme kohteliaasti."],
    [["Giữ giọng nhỏ.", "Keep your voice low.", "Pidä ääni matalana."], ["Nói rõ giới hạn.", "State your limit clearly.", "Kerro raja selvästi."], ["Cần thì gọi chủ.", "Call the owner if you need to.", "Pyydä tarvittaessa omistaja paikalle."]]
  ),
  talk(
    "noi-gi-khen-khach", 16,
    ["Khách hỏi: “Màu này hợp không?”", "“Does this colour suit me?”", "”Sopiiko tämä väri minulle?”"],
    ["Khen màu, khen kiểu và tránh nói về cơ thể khách.", "Praise the colour and the style, and leave the client's body out of it.", "Kehu väriä ja tyyliä, älä puhu asiakkaan kehosta."],
    ["Hợp! Dạo này chị mập lên, nhìn phúc hậu ghê!", "Yes! You've put on weight, it looks so good on you!", "Sopii! Olet pyöristynyt, se pukee sinua!"],
    ["Màu này hợp với chị lắm. Đi với áo chị đẹp luôn!", "This colour really suits you. It goes beautifully with your top!", "Tämä väri sopii sinulle todella hyvin. Se käy kauniisti paitaasi!"],
    [["Khen màu.", "Praise the colour.", "Kehu väriä."], ["Khen kiểu.", "Praise the style.", "Kehu tyyliä."], ["Không nói về cơ thể, kể cả khi khen.", "Don't mention the body, even as a compliment.", "Älä puhu kehosta edes kehuna."]]
  ),
  talk(
    "noi-gi-khach-khen-dep", 15,
    ["Khách khen đẹp, đáp lại sao?", "The client loves it: how do you reply?", "Asiakas kehuu: mitä vastaat?"],
    ["Nhận lời khen và hẹn luôn lần sau.", "Accept the compliment and book the next visit.", "Ota kehu vastaan ja sovi seuraava käynti."],
    ["Có gì đâu chị!", "Oh, it's nothing!", "Ei se mitään!"],
    ["Cảm ơn chị, em vui lắm! Ba tuần nữa mình gặp lại nhé?", "Thank you, that makes me happy! Shall we meet again in three weeks?", "Kiitos, ilahduin kovasti! Nähdäänkö taas kolmen viikon päästä?"],
    [["Cảm ơn.", "Say thank you.", "Kiitä."], ["Nói mình vui.", "Say it makes you happy.", "Kerro, että ilahduit."], ["Hẹn lần sau.", "Arrange the next visit.", "Sovi seuraava käynti."]],
    ["lich-hen"]
  ),
  talk(
    "noi-gi-chu-giao-them", 17,
    ["Lịch đã kín mà chủ còn giao thêm khách", "You're fully booked and the boss adds more", "Kalenteri on täynnä ja pomo antaa lisää"],
    ["Nói thật với chủ và cùng chọn việc làm trước.", "Be honest with the owner and choose together what comes first.", "Ole omistajalle rehellinen ja valitkaa yhdessä, mikä tehdään ensin."],
    ["Dạ… cũng được ạ.", "Well… all right.", "No… kai se käy."],
    ["Hôm nay em kín lịch rồi. Em làm việc nào trước ạ?", "I'm fully booked today. Which should I do first?", "Olen tänään täynnä. Kumman teen ensin?"],
    [["Nói thật là kín.", "Be honest that you are full.", "Kerro rehellisesti, että on täyttä."], ["Đưa lịch ra xem.", "Show the calendar.", "Näytä kalenteri."], ["Hỏi việc nào trước.", "Ask what comes first.", "Kysy, mikä tehdään ensin."]]
  ),
];

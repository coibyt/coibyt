/** Course pages of the seven Salon Owner's Notebook courses (so-tay.ts). They are sold
 * one by one, so each has its own page like the other courses (2026-12-17). The
 * introduction, audience and FAQ are shared; titles and outcomes are per course. */
import { l3, type L3 } from "@/lib/academy/types";
import type { CourseSeo } from "@/lib/academy/course-pages";

type T3 = [string, string, string];
interface Part {
  slug: string;
  meta: T3;
  description: T3;
  headline: T3;
  tagline: T3;
  outcomes: T3[];
  keywords: string[];
}

const PARTS: Part[] = [
  {
    slug: "gia-luong-lich-hen-tiem-nail",
    meta: ["Giá, lương thợ và lịch hẹn cho chủ tiệm nail", "Salon Prices, Staff Pay and Bookings for Owners", "Salongin hinnat, palkat ja varaukset yrittäjälle"],
    description: [
      "10 video ngắn cho chủ tiệm: tăng giá không mất khách, tính tiền lời một bộ móng, trả lương hay ăn chia, lấy cọc giữ lịch và giữ thợ giỏi.",
      "10 short videos for salon owners: raising prices, what one set really earns, salary or commission, deposits that protect bookings and keeping good techs.",
      "10 lyhyttä videota yrittäjälle: hinnankorotus, yhden työn tuotto, palkka vai provisio, ennakkomaksut ja hyvän tekijän pitäminen salongissa.",
    ],
    headline: ["Giá, lương và lịch hẹn: 10 chuyện chủ tiệm gặp mỗi ngày", "Prices, pay and bookings: 10 things every salon owner faces", "Hinnat, palkat ja varaukset: 10 arjen tilannetta salongissa"],
    tagline: ["Mỗi video khoảng một phút, kể một chuyện thật quen ở tiệm rồi chỉ cách xử lý.", "Each video takes about a minute: a familiar situation, then what to do about it.", "Jokainen video kestää noin minuutin: tuttu tilanne ja tapa ratkaista se."],
    outcomes: [
      ["Đưa khách sang thợ khác mà khách vẫn vui.", "Move clients to your other techs and keep them happy.", "Ohjaat asiakkaita muille tekijöille niin, että he viihtyvät."],
      ["Tăng giá theo ba bước, báo trước cho khách quen.", "Raise prices in three steps and tell your regulars first.", "Nostat hintoja kolmessa vaiheessa ja kerrot vakioasiakkaille ensin."],
      ["Tính được một bộ móng còn lại bao nhiêu cho chủ.", "Work out what one set leaves for the owner.", "Lasket, paljonko yhdestä työstä jää omistajalle."],
      ["So sánh lương cứng, ăn chia và cho thuê ghế.", "Compare salary, commission and chair rental.", "Vertailet kuukausipalkkaa, provisiota ja vuokratuolia."],
      ["Đặt luật lấy cọc để bớt khách hủy sát giờ.", "Set a deposit rule that cuts last-minute cancellations.", "Teet ennakkomaksulle säännön, joka vähentää viime hetken peruutuksia."],
      ["Nói chuyện với thợ giỏi trước khi họ muốn nghỉ.", "Talk to a great tech before they decide to leave.", "Juttelet hyvän tekijän kanssa ennen kuin hän päättää lähteä."],
    ],
    keywords: ["tăng giá làm nail", "lương thợ nail", "ăn chia tiệm nail", "cho thuê ghế nail", "tiền lời một bộ móng", "đặt cọc làm nail"],
  },
  {
    slug: "giu-khach-tiem-tu-chay",
    meta: ["Giữ khách quay lại, để tiệm nail tự chạy", "Bring Salon Clients Back and Let the Salon Run", "Asiakkaat palaavat ja salonki pyörii itsestään"],
    description: [
      "10 video ngắn: chia khách công bằng cho thợ, giao việc, giữ khách mới, trả lời đánh giá 1 sao, tính giảm giá có lời không và nghỉ một tuần mà tiệm vẫn chạy.",
      "10 short videos: sharing clients fairly, delegating, keeping new clients, answering 1-star reviews, testing a discount and taking a week off while the salon runs.",
      "10 lyhyttä videota: asiakkaiden reilu jako, tehtävien siirto, uusien asiakkaiden pitäminen, yhden tähden arviot, alennusten laskeminen ja viikon loma.",
    ],
    headline: ["Khách quay lại, tiệm tự chạy: 10 việc giúp chủ tiệm nhẹ người", "Clients come back, the salon runs: 10 habits that lighten your load", "Asiakkaat palaavat, salonki pyörii: 10 tapaa keventää arkea"],
    tagline: ["Học cách giao việc, chia khách và giữ khách mới, mỗi bài khoảng một phút.", "Learn to hand work over, share clients and keep new ones, about a minute each.", "Opit jakamaan työtä ja asiakkaita sekä pitämään uudet asiakkaat, noin minuutti kerrallaan."],
    outcomes: [
      ["Chia khách theo ba luật để không ai ngồi chờ.", "Share clients by three rules so nobody sits waiting.", "Jaat asiakkaat kolmella säännöllä, eikä kukaan istu odottamassa."],
      ["Biết việc nào nên giao cho thợ trước.", "Know which jobs to hand over first.", "Tiedät, mitkä tehtävät kannattaa siirtää ensin."],
      ["Hỏi lại cho trúng khi khách nói “tự nhiên thôi”.", "Ask the right question when a client says “something natural”.", "Kysyt oikean kysymyksen, kun asiakas haluaa ”jotain luonnollista”."],
      ["Trả lời đánh giá 1 sao bình tĩnh và ngắn gọn.", "Answer a 1-star review calmly and briefly.", "Vastaat yhden tähden arvioon rauhallisesti ja lyhyesti."],
      ["Bấm thử giảm giá 50% có lời không.", "Check whether a 50% discount pays before you offer it.", "Lasket ensin, kannattaako 50 %:n alennus."],
      ["Chuẩn bị năm việc để nghỉ một tuần.", "Prepare five things so you can take a week off.", "Valmistelet viisi asiaa, jotta voit pitää viikon lomaa."],
    ],
    keywords: ["giữ khách tiệm nail", "chia khách cho thợ", "trả lời đánh giá 1 sao", "giảm giá tiệm nail", "chủ tiệm giao việc", "tháng vắng khách"],
  },
  {
    slug: "tuyen-tho-quan-ly-tiem-nail",
    meta: ["Tuyển thợ nail và xử lý chuyện khó ở tiệm", "Hiring Nail Techs and Handling Awkward Moments", "Kynsiteknikon rekrytointi ja hankalat tilanteet"],
    description: [
      "10 video ngắn: viết tin tuyển thợ, phỏng vấn cho làm thử, lịch tuần đầu của thợ mới, thợ giận nhau, khách trễ hẹn và khách xin bớt giá.",
      "10 short videos: job ads that get calls, trial-set interviews, a new tech's first week, staff quarrels, late clients and people who ask for a discount.",
      "10 lyhyttä videota: työpaikkailmoitus, koetyö haastattelussa, uuden tekijän ensimmäinen viikko, riidat, myöhästyvät asiakkaat ja alennuspyynnöt.",
    ],
    headline: ["Tuyển thợ và chuyện khó xử: 10 tình huống ở tiệm", "Hiring and awkward moments: 10 situations in the salon", "Rekrytointi ja hankalat tilanteet: 10 hetkeä salongissa"],
    tagline: ["Từ tin tuyển thợ đến lúc khách trễ hẹn: có sẵn câu nói để dùng.", "From the job ad to the late client, with words you can use as they are.", "Työpaikkailmoituksesta myöhästyvään asiakkaaseen, valmiine lauseineen."],
    outcomes: [
      ["Viết tin tuyển thợ có đủ bốn điều thợ muốn biết.", "Write a job ad with the four things techs want to know.", "Kirjoitat ilmoituksen, jossa on neljä hakijalle tärkeää asiaa."],
      ["Phỏng vấn bằng một bộ làm thử và bốn điểm cần nhìn.", "Interview with one trial set and four things to watch.", "Haastattelet koetyöllä ja seuraat neljää asiaa."],
      ["Lên lịch năm ngày đầu cho thợ mới.", "Plan a new tech's first five days.", "Suunnittelet uuden tekijän viisi ensimmäistä päivää."],
      ["Xử lý khi hai thợ giận nhau trước mặt khách.", "Step in when two techs argue in front of clients.", "Toimit oikein, kun kaksi tekijää riitelee asiakkaiden kuullen."],
      ["Quyết định làm tiếp hay hẹn lại khi khách trễ.", "Decide whether to carry on or rebook a late client.", "Päätät, tehdäänkö työ vai siirretäänkö aika, kun asiakas myöhästyy."],
      ["Biết lúc nào nên từ chối làm vì móng có dấu hiệu lạ.", "Know when to say no because a nail looks wrong.", "Tiedät, milloin työstä kannattaa kieltäytyä kynnen vuoksi."],
    ],
    keywords: ["tuyển thợ nail", "phỏng vấn thợ nail", "đăng tin tuyển thợ", "khách trễ hẹn", "khách xin bớt giá", "quản lý thợ nail"],
  },
  {
    slug: "khach-quen-quang-cao-tiem-nail",
    meta: ["Khách quen và quảng cáo cho tiệm nail", "Regular Clients and Marketing for Your Salon", "Vakioasiakkaat ja markkinointi kynsisalongille"],
    description: [
      "10 video ngắn: thẻ tích điểm, phiếu quà tặng, nhắn khách lâu không tới, chụp ảnh móng bằng điện thoại, lịch đăng bài 7 ngày và tiền quảng cáo.",
      "10 short videos: loyalty cards, gift cards, messages to clients who stopped coming, phone photos of nails, a 7-day posting plan and what ads bring in.",
      "10 lyhyttä videota: leimakortti, lahjakortit, viesti poissaolleelle asiakkaalle, kynsikuvat puhelimella, 7 päivän julkaisulista ja mainosraha.",
    ],
    headline: ["Khách quen và quảng cáo: 10 cách để tiệm có khách đều", "Regulars and marketing: 10 ways to keep the calendar full", "Vakioasiakkaat ja markkinointi: 10 tapaa täyttää kalenteri"],
    tagline: ["Cách mời khách quay lại, chụp ảnh đẹp và tiêu tiền quảng cáo cho đáng.", "How to invite clients back, take better photos and spend ad money wisely.", "Näin kutsut asiakkaat takaisin, otat paremmat kuvat ja käytät mainosrahan järkevästi."],
    outcomes: [
      ["Mời khách làm thêm một món mà không ép.", "Offer one extra without being pushy.", "Tarjoat yhtä lisäpalvelua painostamatta."],
      ["Tính thẻ làm 5 tặng 1 có lời hay không.", "Check whether a five-plus-one card pays.", "Lasket, kannattaako viisi plus yksi -kortti."],
      ["Nhắn khách ba tháng không tới sao cho khéo.", "Write to a client who has been away for three months.", "Kirjoitat asiakkaalle, joka on ollut poissa kolme kuukautta."],
      ["Đọc năm con số của tiệm mỗi sáng thứ Hai.", "Read your salon's five numbers every Monday.", "Katsot salongin viisi lukua joka maanantai."],
      ["Chụp ảnh móng rõ và đẹp bằng điện thoại.", "Take clear nail photos with your phone.", "Otat selkeät kynsikuvat puhelimella."],
      ["Có lịch đăng bài sẵn cho bảy ngày.", "Follow a ready plan for seven days of posts.", "Saat valmiin julkaisulistan seitsemälle päivälle."],
    ],
    keywords: ["quảng cáo tiệm nail", "thẻ tích điểm tiệm nail", "chụp ảnh móng đẹp", "lịch đăng bài tiệm nail", "xin khách đánh giá", "phiếu quà tặng nail"],
  },
  {
    slug: "tien-thue-tiem-nail",
    meta: ["Tiền, thuế và hợp đồng thuê cho tiệm nail", "Salon Money, Tax and the Lease for Owners", "Salongin raha, verot ja vuokrasopimus"],
    description: [
      "10 video ngắn: tách tiền tiệm và tiền nhà, chuẩn bị thuế, dọn tủ sơn, mua máy, đọc hợp đồng thuê mặt bằng và chọn người quản lý.",
      "10 short videos: keeping salon and home money apart, getting ready for tax, sorting stock, buying machines, reading a lease and choosing a manager.",
      "10 lyhyttä videota: salongin ja kodin rahat erilleen, veroihin valmistautuminen, lakkavarasto, laitteet, vuokrasopimus ja esihenkilön valinta.",
    ],
    headline: ["Tiền, thuế và lớn thêm: 10 bài cho chủ tiệm muốn vững", "Money, tax and growing: 10 lessons for a steadier salon", "Raha, verot ja kasvu: 10 oppituntia vakaampaan salonkiin"],
    tagline: ["Biết tiệm lời hay lỗ, và đọc kỹ giấy tờ trước khi ký.", "Know whether the salon makes money, and read the papers before you sign.", "Tiedät, tuottaako salonki, ja luet paperit ennen allekirjoitusta."],
    outcomes: [
      ["Tách tiền tiệm và tiền nhà trong ba bước.", "Separate salon money from home money in three steps.", "Erotat salongin ja kodin rahat kolmessa vaiheessa."],
      ["Giữ bốn thói quen để tới hạn thuế không cuống.", "Keep four habits that make tax time calmer.", "Pidät neljä tapaa, jotka rauhoittavat verojen määräpäivää."],
      ["Dọn tủ sơn, chỉ mua màu thật sự dùng.", "Sort the polish cabinet and buy only what you use.", "Järjestät lakkakaapin ja ostat vain sen, mitä käytät."],
      ["Đọc năm chỗ quan trọng trong hợp đồng thuê.", "Read the five parts of a lease that matter most.", "Luet vuokrasopimuksen viisi tärkeintä kohtaa."],
      ["Biết làm gì khi tiệm bên cạnh giảm nửa giá.", "Know what to do when the salon next door goes half price.", "Tiedät, mitä tehdä, kun naapurisalonki puolittaa hinnat."],
      ["Chọn người quản lý hợp với tiệm.", "Choose a manager who fits the salon.", "Valitset salongille sopivan vetäjän."],
    ],
    keywords: ["thuế tiệm nail", "quản lý tiền tiệm nail", "hợp đồng thuê mặt bằng", "mua máy làm nail", "chọn quản lý tiệm", "chủ tiệm nail"],
  },
  {
    slug: "mo-tiem-nail-thu-hai",
    meta: ["Mở tiệm nail: vốn, mặt bằng, ngày khai trương", "Opening a Salon: Money, Location, Opening Day", "Salongin avaaminen: raha, tila ja avajaiset"],
    description: [
      "10 video ngắn: mở tiệm cần bao nhiêu tiền, vay và hùn vốn, chọn mặt bằng, sang lại tiệm cũ, sửa tiệm, đặt tên, đặt giá và ngày khai trương.",
      "10 short videos: what opening a salon costs, loans and partners, choosing a location, taking over a salon, renovation, the name, prices and opening day.",
      "10 lyhyttä videota: paljonko avaaminen maksaa, laina ja kumppani, tilan valinta, vanhan salongin osto, remontti, nimi, hinnat ja avajaispäivä.",
    ],
    headline: ["Mở tiệm: từ tính vốn đến ngày khai trương", "Opening a salon: from the first sums to opening day", "Salongin avaaminen: ensimmäisistä laskelmista avajaisiin"],
    tagline: ["Mười bước theo đúng thứ tự, cho người mở tiệm đầu tiên hay tiệm thứ hai.", "Ten steps in order, for your first salon or your second.", "Kymmenen vaihetta järjestyksessä, ensimmäiseen tai toiseen salonkiin."],
    outcomes: [
      ["Cộng đủ ba phần tiền trước khi ký giấy tờ.", "Add up all three kinds of cost before you sign.", "Lasket kaikki kolme kuluerää ennen allekirjoitusta."],
      ["Biết mỗi tháng trả nợ nổi bao nhiêu.", "Know how much you can repay each month.", "Tiedät, paljonko jaksat lyhentää lainaa kuussa."],
      ["Ghi ra giấy những điều cần rõ khi hùn vốn.", "Put on paper what partners must agree on.", "Kirjaat paperille, mistä kumppanin kanssa sovitaan."],
      ["Chọn mặt bằng bằng cách đếm người đi qua.", "Choose a location by counting who walks by.", "Valitset tilan laskemalla ohikulkijat."],
      ["Hỏi đúng câu khi sang lại tiệm cũ.", "Ask the right questions when taking over a salon.", "Kysyt oikeat kysymykset, kun ostat vanhan salongin."],
      ["Chuẩn bị ngày khai trương đông mà không rối.", "Plan an opening day that is busy but calm.", "Suunnittelet vilkkaat mutta rauhalliset avajaiset."],
    ],
    keywords: ["mở tiệm nail cần bao nhiêu tiền", "mở tiệm nail", "chọn mặt bằng mở tiệm", "sang tiệm nail", "đặt tên tiệm nail", "khai trương tiệm nail"],
  },
  {
    slug: "quan-ly-tiem-nhieu-nghe",
    meta: ["Quản lý tiệm nhiều nghề: tóc, móng, mi", "Running a Salon with Hair, Nails and Lashes", "Monen alan salongin johtaminen: hiukset, kynnet, ripset"],
    description: [
      "10 video ngắn: quản thợ tóc khi chủ làm nail, xếp hai thợ cho một khách, khách chê màu tóc, hoa hồng bán sản phẩm, combo có lời, quy trình một trang.",
      "10 short videos: managing a hairdresser when you do nails, two techs for one client, a hated hair colour, retail commission, combos that earn and a one-page guide.",
      "10 lyhyttä videota: kampaajan johtaminen, kaksi tekijää yhdelle asiakkaalle, väärä hiusväri, myyntipalkkio, kannattava yhdistelmä ja yhden sivun ohje.",
    ],
    headline: ["Một tiệm, nhiều nghề: tóc, móng và mi dưới một mái nhà", "One salon, many trades: hair, nails and lashes under one roof", "Yksi salonki, monta alaa: hiukset, kynnet ja ripset saman katon alla"],
    tagline: ["Quản được cả nghề mình không rành, và tiệm vẫn chạy khi chủ vắng mặt.", "Manage a trade you don't know, and keep the salon running when you're away.", "Johdat alaa, jota et itse osaa, ja salonki pyörii myös ilman sinua."],
    outcomes: [
      ["Quản thợ tóc bằng ba con số mỗi tuần.", "Manage a hairdresser with three numbers a week.", "Johdat kampaajaa kolmella luvulla viikossa."],
      ["Xếp làm tóc và làm móng trong cùng một buổi.", "Book hair and nails into one visit.", "Järjestät hiukset ja kynnet samalle käynnille."],
      ["Biết khi nào sửa, khi nào bớt giá, khi nào hoàn tiền.", "Know when to fix, when to discount and when to refund.", "Tiedät, milloin korjataan, milloin annetaan alennus ja milloin rahat takaisin."],
      ["Có bốn luật chia hoa hồng rõ ràng.", "Have four clear rules for sharing commission.", "Sinulla on neljä selvää sääntöä myyntipalkkioille."],
      ["Tính combo để tiệm vẫn còn lời.", "Price a combo so the salon still earns.", "Hinnoittelet yhdistelmän niin, että salongille jää voittoa."],
      ["Viết quy trình một trang mà thợ chịu đọc.", "Write a one-page guide your team will read.", "Kirjoitat yhden sivun ohjeen, jonka tiimi lukee."],
    ],
    keywords: ["quản lý tiệm tóc và nail", "chia hoa hồng bán sản phẩm", "combo làm tóc làm móng", "khách chê màu tóc", "quy trình tiệm nail", "đào tạo lễ tân tiệm nail"],
  },
];

const t = (x: T3): L3 => l3(...x);

const LEVEL = l3("Cho chủ tiệm và thợ sắp mở tiệm", "For salon owners and future owners", "Salonkiyrittäjille ja sellaiseksi aikoville");

const intro = (p: Part): L3[] => [
  t(p.description),
  l3(
    "Khóa học theo chân chị Thu, chủ một tiệm nhỏ, qua mười chuyện mà chủ tiệm nào cũng gặp. Mỗi video khoảng một phút: một tình huống, vì sao nó xảy ra, rồi ba hay bốn việc làm được ngay. Nhân vật là minh họa và các con số là ví dụ để bạn thay bằng số của tiệm mình.",
    "The course follows Hanna, who runs a small salon, through ten situations every owner meets. Each video takes about a minute: what happened, why, and three or four things you can do right away. The characters are illustrations and the figures are examples to replace with your own.",
    "Kurssilla seurataan pientä salonkia pitävää Hannaa kymmenessä tilanteessa, jotka jokainen yrittäjä tunnistaa. Jokainen video kestää noin minuutin: mitä tapahtui, miksi, ja kolme tai neljä asiaa, jotka voit tehdä heti. Hahmot ovat kuvitettuja ja luvut esimerkkejä, jotka vaihdat omiisi."
  ),
  l3(
    "Dưới mỗi video có phần tóm tắt từng bước, vài câu hỏi ôn tập và một bài viết để đọc lại khi cần. Đây là một trong bảy khóa của bộ Sổ tay chủ tiệm. Bạn có thể học riêng khóa này hoặc lấy trọn bộ.",
    "Under each video you get the steps in writing, a short quiz and an article to come back to. This is one of the seven courses in The Salon Owner's Notebook. Take it on its own or get the whole set.",
    "Jokaisen videon alla on vaiheet kirjallisena, lyhyt visa ja artikkeli, johon voi palata. Tämä on yksi Salonkiyrittäjän muistikirjan seitsemästä kurssista. Voit ottaa sen yksinään tai koko sarjan."
  ),
];

const FOR_WHO: L3[] = [
  l3("Chủ tiệm nail, mi, tóc, spa đang tự lo mọi việc.", "Owners of nail, lash, hair or beauty salons who do everything themselves.", "Kynsi-, ripsi-, hius- ja kauneussalonkien omistajat, jotka hoitavat kaiken itse."),
  l3("Thợ sắp mở tiệm riêng, muốn biết trước chuyện tiền và người.", "Techs about to open their own place who want to understand money and people first.", "Tekijät, jotka aikovat avata oman paikan ja haluavat ymmärtää rahan ja ihmiset ensin."),
  l3("Người quản lý tiệm thay chủ.", "Managers who run the salon for the owner.", "Esihenkilöt, jotka pyörittävät salonkia omistajan puolesta."),
  l3("Người bận, chỉ có vài phút giữa hai khách.", "Busy people with a few minutes between clients.", "Kiireiset, joilla on muutama minuutti asiakkaiden välissä."),
];

const FAQ: { q: L3; a: L3 }[] = [
  {
    q: l3("Tôi có xem thử trước khi mua được không?", "Can I try it before I buy?", "Voinko kokeilla ennen ostamista?"),
    a: l3(
      "Được. Các bài đầu của khóa mở cho tất cả mọi người, không cần tài khoản. Danh sách bài ở trên ghi rõ bài nào học thử được.",
      "Yes. The first lessons are open to everyone and need no account. The lesson list above shows which ones you can try.",
      "Voit. Ensimmäiset oppitunnit ovat avoinna kaikille ilman tiliä. Yllä olevasta luettelosta näet, mitä voi kokeilla."
    ),
  },
  {
    q: l3("Video nói tiếng gì?", "What language are the videos in?", "Millä kielellä videot ovat?"),
    a: l3(
      "Có bản tiếng Việt, tiếng Anh và tiếng Phần Lan. Trang đang ở ngôn ngữ nào thì video phát ngôn ngữ đó.",
      "They are recorded in Vietnamese, English and Finnish. The video follows the language of the page.",
      "Videot on äänitetty vietnamiksi, englanniksi ja suomeksi. Video toistuu sivun kielellä."
    ),
  },
  {
    q: l3("Con số trong video có đúng với tiệm tôi không?", "Are the figures right for my salon?", "Sopivatko luvut omaan salonkiini?"),
    a: l3(
      "Các con số là ví dụ để bạn thấy cách tính. Hãy thay bằng giá, tiền thuê và lương của tiệm bạn. Với thuế và hợp đồng, nên hỏi kế toán hoặc người tư vấn ở nước bạn kinh doanh.",
      "The figures are examples that show how to calculate. Use your own prices, rent and pay. For tax and contracts, ask an accountant or adviser in the country where you do business.",
      "Luvut ovat esimerkkejä, jotka näyttävät laskutavan. Käytä omia hintojasi, vuokraasi ja palkkojasi. Vero- ja sopimusasioissa kysy kirjanpitäjältä tai neuvojalta siinä maassa, jossa yrität."
    ),
  },
  {
    q: l3("Mua một lần thì học được bao lâu?", "How long can I watch after buying?", "Kuinka kauan voin katsoa oston jälkeen?"),
    a: l3(
      "Trả một lần rồi xem lại bao nhiêu lần cũng được. Khóa học nằm trong tài khoản VaraaAi của bạn, nên mở được trên điện thoại, máy tính bảng và máy tính.",
      "You pay once and can watch as often as you like. The course belongs to your VaraaAi account, so it opens on your phone, tablet and computer.",
      "Maksat kerran ja katsot niin usein kuin haluat. Kurssi kuuluu VaraaAi-tiliisi, joten se avautuu puhelimella, tabletilla ja tietokoneella."
    ),
  },
];

export const NOTEBOOK_SEO: CourseSeo[] = PARTS.map((p, i) => ({
  id: `o-so-tay-${i + 1}`,
  slug: p.slug,
  metaTitle: t(p.meta),
  metaDescription: t(p.description),
  headline: t(p.headline),
  tagline: t(p.tagline),
  level: LEVEL,
  outcomes: p.outcomes.map(t),
  intro: intro(p),
  forWho: FOR_WHO,
  faq: FAQ,
  keywords: p.keywords,
}));

/** Course pages of the two courses in guides.ts: the full guide for salon owners and "Nói gì với khách?" (2026-12-23). */
import { l3 } from "@/lib/academy/types";
import type { CourseSeo } from "@/lib/academy/course-pages";

type T3 = [string, string, string];
const all = (list: T3[]) => list.map((t) => l3(...t));
const pairs = (list: [T3, T3][]) => list.map(([q, a]) => ({ q: l3(...q), a: l3(...a) }));

export const GUIDES_SEO: CourseSeo[] = [
  {
    id: "o-guides",
    slug: "huong-dan-day-du-chu-salon",
    metaTitle: l3("Hướng dẫn dùng VaraaAi cho chủ tiệm: 6 video đầy đủ", "VaraaAi Guide for Salon Owners: 6 Full Videos", "VaraaAi-opas salonkiyrittäjälle: 6 videota"),
    metaDescription: l3(
      "Sáu video miễn phí hướng dẫn chủ tiệm từng nút bấm: mở tiệm trên VaraaAi, quản lý lịch hẹn, giữ khách, làm website, bán hàng, kho và kéo thêm khách mới.",
      "Six free videos that take salon owners through VaraaAi button by button: opening, bookings, keeping clients, website, sales, stock and finding new clients.",
      "Kuusi ilmaista videota salonkiyrittäjälle painike painikkeelta: aloitus, varaukset, asiakkaiden pitäminen, verkkosivut, myynti, varasto ja uudet asiakkaat."
    ),
    headline: l3(
      "Hướng dẫn đầy đủ cho chủ tiệm: từ con số 0 đến tiệm đông khách",
      "The full guide for salon owners: from zero to a busy salon",
      "Täysi opas salonkiyrittäjälle: tyhjästä täyteen kalenteriin"
    ),
    tagline: l3(
      "Sáu video đi chậm, chỉ rõ từng nút bấm. Mở điện thoại lên, xem một bước, dừng lại và làm theo.",
      "Six slow videos that point at every button. Take out your phone, watch a step, pause and follow along.",
      "Kuusi rauhallista videota, joissa näytetään jokainen painike. Katso vaihe, pysäytä video ja tee perässä."
    ),
    level: l3("Cho người mới, không cần rành máy tính", "For beginners, no computer skills needed", "Aloittelijoille, tietokonetaitoja ei tarvita"),
    outcomes: all([
      ["Đăng ký tiệm, điền hồ sơ, giờ mở cửa, dịch vụ và gửi link đặt lịch cho khách.", "Register your salon, fill in the profile, hours and services, and share your booking link.", "Rekisteröit salongin, täytät profiilin, aukioloajat ja palvelut ja jaat varauslinkin."],
      ["Thêm, dời, hủy, lặp lại lịch hẹn và tính tiền ngay trên điện thoại.", "Add, move, cancel and repeat bookings and take payment, all on your phone.", "Lisäät, siirrät, perut ja toistat varauksia ja otat maksun suoraan puhelimella."],
      ["Đặt thẻ tích điểm, thẻ quà tặng và trả lời đánh giá để khách quay lại.", "Set up loyalty and gift cards and answer reviews so that clients come back.", "Otat käyttöön kanta-asiakas- ja lahjakortit ja vastaat arvioihin, jotta asiakkaat palaavat."],
      ["Làm website riêng từ mẫu có sẵn, tự đổi chữ, ảnh, giá và màu.", "Build your own website from a template and change text, photos, prices and colours yourself.", "Teet omat verkkosivut valmiista mallista ja vaihdat itse tekstit, kuvat, hinnat ja värit."],
      ["Bán sản phẩm, quét mã nhập xuất kho và duyệt doanh thu mỗi tối.", "Sell products, scan stock in and out and approve the day's income each evening.", "Myyt tuotteita, skannaat varaston tapahtumat ja hyväksyt päivän tulot joka ilta."],
      ["Gửi email ưu đãi, làm trang ưu đãi cho quảng cáo và giảm khách bỏ hẹn.", "Send offer emails, create offer pages for your ads and cut down on no-shows.", "Lähetät tarjouksia sähköpostilla, teet tarjoussivuja mainoksille ja vähennät saapumatta jättämisiä."],
    ]),
    intro: all([
      [
        "Nhiều chủ tiệm giỏi nghề nhưng ngại máy tính. Tối về mệt, mở trang quản trị ra thấy nhiều mục quá thì đóng lại, rồi hôm sau vẫn ghi lịch vào sổ giấy. Sáu video này làm cho đúng trường hợp đó. Người hướng dẫn nói chậm, màn hình thật hiện bên cạnh, nút nào cần bấm thì có viền vàng quanh nút đó. Anh chị chỉ cần chiếc điện thoại đang dùng hằng ngày.",
        "Many salon owners are excellent at their craft but uneasy with computers. After a long day they open the dashboard, see a lot of menus and close it again, and the next morning bookings still go into a paper diary. These six videos are made for exactly that situation. The narrator speaks slowly, the real screen is shown alongside, and every button you need gets a gold outline. All you need is the phone you use every day.",
        "Moni salonkiyrittäjä osaa ammattinsa erinomaisesti mutta vierastaa tietokonetta. Pitkän päivän jälkeen hallintasivu näyttää täydeltä valikoita, ja aamulla varaukset kirjataan taas paperikalenteriin. Nämä kuusi videota on tehty juuri siihen tilanteeseen. Kertoja puhuu rauhallisesti, oikea näyttö on vieressä ja jokainen tarvittava painike on kehystetty kullalla. Tarvitset vain oman puhelimesi.",
      ],
      [
        "Video đầu tiên dài gần mười phút, đi từ lúc chưa có tài khoản đến lúc khách đặt được lịch: đăng ký, xác minh email, điền hồ sơ, đặt giờ mở cửa, thêm dịch vụ với giá và thời lượng, thêm nhân viên, rồi lấy link và mã QR. Video thứ hai là việc hằng ngày với lịch hẹn. Nửa đầu cho chủ tiệm: xem lịch, thêm lịch khi khách gọi, kéo ô lịch để dời, hủy đúng lý do và tính tiền. Nửa sau dành cho nhân viên: báo cáo thu nhập và gửi lịch làm việc hằng tuần.",
        "The first video runs for almost ten minutes and goes from having no account to taking a booking: signing up, confirming your email, the profile, opening hours, services with prices and durations, staff, and finally the link and QR code. The second covers daily work with bookings. The first half is for the owner: viewing the calendar, adding a booking when someone calls, dragging it to a new time, cancelling with the right reason and taking payment. The second half is for staff: income reports and weekly working hours.",
        "Ensimmäinen video kestää lähes kymmenen minuuttia ja vie tilin luomisesta ensimmäiseen varaukseen: rekisteröityminen, sähköpostin vahvistus, profiili, aukioloajat, palvelut hintoineen ja kestoineen, työntekijät sekä lopuksi linkki ja QR-koodi. Toinen video käsittelee päivittäisiä varauksia. Alkuosa on omistajalle: kalenterin katselu, varauksen lisääminen puhelun aikana, siirtäminen raahaamalla, peruminen oikealla syyllä ja maksu. Loppuosa on työntekijöille: tuloraportit ja viikon työvuorot.",
      ],
      [
        "Hai video tiếp theo nói về khách và bộ mặt của tiệm. Anh chị học ghi chú cho từng khách, bật thẻ tích điểm tự động, tạo thẻ quà tặng, trả lời tin nhắn và đánh giá. Sau đó là cách lấy một mẫu website có sẵn, điền tên tiệm vào, bấm thẳng lên trang để đổi chữ, đổi ảnh, đổi giá, rồi gửi link cho khách.",
        "The next two videos are about your clients and how your salon looks online. You learn to keep notes on each client, turn on automatic loyalty cards, create gift cards and answer messages and reviews. Then you take a ready-made website template, enter your salon name, click directly on the page to change text, photos and prices, and send the link to your clients.",
        "Seuraavat kaksi videota kertovat asiakkaista ja siitä, miltä salonkisi näyttää verkossa. Opit tekemään muistiinpanoja asiakkaista, ottamaan käyttöön automaattisen kanta-asiakaskortin, luomaan lahjakortteja ja vastaamaan viesteihin ja arvioihin. Sitten otat valmiin verkkosivumallin, kirjoitat siihen salongin nimen, vaihdat tekstit, kuvat ja hinnat suoraan sivulla ja lähetät linkin asiakkaille.",
      ],
      [
        "Hai video cuối là tiền, hàng và khách mới. Một video chỉ cách bán sản phẩm, xử lý đơn, quét mã khi nhập xuất vật tư và duyệt báo cáo thu nhập mỗi tối, để cuối tháng có sẵn bảng Excel gửi kế toán. Video còn lại chỉ cách gửi email cho khách cũ, làm trang ưu đãi để chạy quảng cáo, viết bài để khách tìm thấy trên Google, và đặt quy định cho khách hay bỏ hẹn.",
        "The last two videos cover money, stock and new clients. One shows how to sell products, handle orders, scan supplies in and out and approve income reports each evening, so an Excel sheet is ready for your accountant at month end. The other shows how to email past clients, build an offer page for your ads, write articles that people can find on Google, and set rules for clients who often miss appointments.",
        "Kaksi viimeistä videota käsittelevät rahaa, varastoa ja uusia asiakkaita. Toinen näyttää tuotteiden myynnin, tilausten käsittelyn, tarvikkeiden skannauksen ja tuloraporttien hyväksymisen joka ilta, jotta Excel-taulukko on kuun lopussa valmiina kirjanpitäjälle. Toinen näyttää, miten lähetät sähköpostia vanhoille asiakkaille, teet tarjoussivun mainoksille, kirjoitat Googlessa löytyviä artikkeleita ja asetat säännöt usein saapumatta jättäville.",
      ],
      [
        "Đừng cố làm hết trong một ngày. Tuần đầu, dùng thật quen lịch hẹn. Tuần sau bật thẻ tích điểm, rồi mới tới website và quảng cáo. Tiệm trong video là tiệm mẫu, tên khách và con số chỉ để minh họa. Video có lời đọc và phụ đề tiếng Việt. VaraaAi được cập nhật thường xuyên, nên vài nút trên màn hình của anh chị có thể nằm hơi khác.",
        "Don't try to do everything in one day. Spend the first week getting comfortable with bookings. Turn on loyalty cards the week after, and only then move on to the website and advertising. The salon in the videos is a sample, and the client names and figures are only illustrations. Narration and subtitles are in Vietnamese. VaraaAi is updated often, so a few buttons on your screen may sit in a slightly different place.",
        "Älä yritä tehdä kaikkea yhdessä päivässä. Totuttele ensimmäisellä viikolla varauksiin. Ota kanta-asiakaskortit käyttöön seuraavalla viikolla ja siirry vasta sitten verkkosivuihin ja mainontaan. Videoiden salonki on esimerkki, ja asiakkaiden nimet ja luvut ovat vain havainnollistamista varten. Selostus ja tekstitys ovat vietnamiksi. VaraaAita päivitetään usein, joten jokin painike voi olla näytölläsi hieman eri paikassa.",
      ],
    ]),
    forWho: all([
      ["Chủ tiệm mới đăng ký VaraaAi và chưa biết bắt đầu từ đâu.", "Owners who have just joined VaraaAi and don't know where to start.", "Yrittäjät, jotka ovat juuri liittyneet VaraaAihin eivätkä tiedä, mistä aloittaa."],
      ["Chủ tiệm đang ghi lịch bằng sổ giấy hoặc tin nhắn và muốn chuyển sang đặt lịch online.", "Owners who keep bookings on paper or in chats and want to move online.", "Yrittäjät, jotka pitävät varauksia paperilla tai viesteissä ja haluavat siirtyä verkkoon."],
      ["Người quản lý tiệm cần nắm đủ lịch hẹn, kho hàng và doanh thu.", "Managers who need a grip on bookings, stock and income.", "Esihenkilöt, joiden pitää hallita varaukset, varasto ja tulot."],
      ["Nhân viên cần biết cách xem lịch của mình và gửi báo cáo thu nhập.", "Staff who need to check their own calendar and send income reports.", "Työntekijät, jotka katsovat omaa kalenteriaan ja lähettävät tuloraportteja."],
    ]),
    faq: pairs([
      [
        ["Khóa học này có mất tiền không?", "Does this course cost anything?", "Maksaako kurssi jotain?"],
        [
          "Không. Cả sáu video xem miễn phí, không cần đăng nhập. Đăng ký tiệm trên VaraaAi cũng miễn phí và không cần thẻ ngân hàng. Vài tính năng nói trong video thuộc gói trả phí, ví dụ tên miền riêng cho website, và video có nhắc khi tới chỗ đó.",
          "No. All six videos are free to watch without signing in. Registering your salon on VaraaAi is also free and needs no bank card. A few features mentioned belong to a paid plan, for example your own domain name for the website, and the video says so when it gets there.",
          "Ei. Kaikki kuusi videota voi katsoa ilmaiseksi kirjautumatta. Myös salongin rekisteröinti VaraaAihin on ilmaista eikä vaadi pankkikorttia. Muutama videoissa mainittu ominaisuus kuuluu maksulliseen pakettiin, esimerkiksi verkkosivujen oma verkkotunnus, ja video kertoo siitä kyseisessä kohdassa.",
        ],
      ],
      [
        ["Tôi không rành công nghệ, có làm theo được không?", "I'm not good with technology. Can I follow along?", "En ole hyvä tekniikan kanssa. Pysynkö mukana?"],
        [
          "Được. Video được làm cho người mới: nói chậm, mỗi lần chỉ một nút, và nút đó có viền vàng trên màn hình. Anh chị xem một bước, bấm dừng, làm theo trên điện thoại rồi xem tiếp. Vướng chỗ nào, vào Cài đặt, bấm Hỗ trợ và nhắn cho VaraaAi.",
          "Yes. The videos are made for beginners: the narration is slow, only one button is explained at a time, and that button has a gold outline on the screen. Watch a step, pause, do it on your phone and carry on. If you get stuck, open Settings, press Support and write to VaraaAi.",
          "Kyllä. Videot on tehty aloittelijoille: selostus on rauhallinen, painikkeet käydään läpi yksi kerrallaan ja kyseinen painike on kehystetty kullalla. Katso vaihe, pysäytä, tee se puhelimella ja jatka. Jos jäät jumiin, avaa asetukset, paina tukea ja kirjoita VaraaAille.",
        ],
      ],
      [
        ["Nên xem video nào trước?", "Which video should I watch first?", "Minkä videon katson ensin?"],
        [
          "Tiệm mới thì xem video một để mở tiệm, rồi video hai về lịch hẹn, vì đây là màn hình dùng nhiều nhất. Bốn video sau xem theo việc đang cần: giữ khách, làm website, bán hàng và kho, hoặc kéo thêm khách. Mỗi video đứng riêng được, không bắt buộc xem liền nhau.",
          "If your salon is new, start with video one to open it, then video two on bookings, because that is the screen you will use most. Pick the other four by what you need now: keeping clients, a website, sales and stock, or finding new clients. Each video works by itself.",
          "Jos salonki on uusi, aloita ensimmäisestä videosta ja katso sitten toinen varauksista, sillä sitä näyttöä käytät eniten. Valitse muut neljä tarpeen mukaan: asiakkaiden pitäminen, verkkosivut, myynti ja varasto tai uudet asiakkaat. Jokainen video toimii myös yksinään.",
        ],
      ],
      [
        ["Khóa này khác gì các bài ngắn trong Học viện?", "How is this different from the short lessons?", "Miten tämä eroaa lyhyistä tunneista?"],
        [
          "Bài ngắn chỉ nói một việc trong khoảng một phút, tiện khi anh chị quên một thao tác. Khóa này gom nhiều việc liền nhau thành một buổi làm, dài từ bốn đến gần mười phút, đi theo đúng thứ tự khi mở và vận hành tiệm. Dưới mỗi video có liên kết tới bài ngắn cùng chủ đề.",
          "The short lessons cover one task in about a minute, which is handy when you forget a step. This course joins related tasks into one sitting of four to almost ten minutes, in the order you need them when opening and running a salon. Under each video there are links to short lessons on the same topic.",
          "Lyhyet tunnit käsittelevät yhden asian noin minuutissa, mikä auttaa, kun jokin vaihe unohtuu. Tämä kurssi yhdistää asiat neljän–lähes kymmenen minuutin kokonaisuuksiksi siinä järjestyksessä, jossa niitä tarvitaan salonkia avattaessa ja pyöritettäessä. Jokaisen videon alla on linkkejä saman aiheen lyhyisiin tunteihin.",
        ],
      ],
      [
        ["Video có tiếng Anh hay tiếng Phần Lan không?", "Are the videos in English or Finnish?", "Ovatko videot englanniksi tai suomeksi?"],
        [
          "Hiện lời đọc và phụ đề của sáu video chỉ có tiếng Việt. Phần chữ dưới mỗi video, gồm tóm tắt và các bước chính, có đủ ba thứ tiếng Việt, Anh và Phần Lan. Trong Học viện còn nhiều bài ngắn cho chủ tiệm đã có lời đọc tiếng Anh và tiếng Phần Lan.",
          "For now, the narration and subtitles of these six videos are in Vietnamese only. The text under each video, with a summary and the main steps, is available in Vietnamese, English and Finnish. The Academy also has many short lessons for owners with English and Finnish narration.",
          "Toistaiseksi näiden kuuden videon selostus ja tekstitys ovat vain vietnamiksi. Videon alla oleva teksti, eli tiivistelmä ja tärkeimmät vaiheet, on vietnamiksi, englanniksi ja suomeksi. Akatemiassa on lisäksi paljon lyhyitä tunteja yrittäjille englanniksi ja suomeksi.",
        ],
      ],
    ]),
    keywords: ["hướng dẫn dùng VaraaAi", "phần mềm quản lý tiệm nail", "cách mở tiệm nail online", "quản lý lịch hẹn salon", "làm website tiệm nail", "quản lý kho tiệm nail", "cách kéo khách về tiệm", "đặt lịch online cho salon"],
  },
  {
    id: "p-talk",
    slug: "noi-gi-voi-khach-tiem-nail",
    metaTitle: l3("Nói gì với khách ở tiệm nail? 62 video 15 giây", "What to Say to Salon Clients: 62 Short Videos", "Mitä sanoa asiakkaalle? 62 lyhyttä videota"),
    metaDescription: l3(
      "Khách chê đắt, tới trễ, chưa ưng, lớn tiếng: 62 video 15 giây miễn phí chỉ thợ nail câu đừng nói, câu nên nói và ba điều cần nhớ.",
      "Too expensive, too late, not happy: 62 free videos of 15 seconds each show nail technicians what not to say, what to say and three things to remember.",
      "Liian kallista, myöhässä, tyytymätön: 62 ilmaista 15 sekunnin videota näyttävät kynsiteknikolle, mitä ei kannata sanoa, mitä kannattaa ja mitä muistaa."
    ),
    headline: l3("Nói gì với khách? 62 câu cứu bạn ở tiệm", "What do you say to a client? 62 lines that help in the salon", "Mitä sanot asiakkaalle? 62 lausetta salongin arkeen"),
    tagline: l3(
      "Mỗi video một tình huống, một câu đừng nói và một câu nên nói. Xem trong lúc chờ khách là đủ.",
      "One situation, one line to avoid and one line to use in every video. Short enough to watch between clients.",
      "Jokaisessa videossa yksi tilanne, yksi vältettävä lause ja yksi toimiva lause. Ehdit katsoa asiakkaiden välissä."
    ),
    level: l3("Cho thợ mới và thợ đang làm nghề", "For new and working technicians", "Uusille ja kokeneille tekijöille"),
    outcomes: all([
      ["Chào khách bước vào sao cho khách thấy mình đang được đón.", "Greet a client who walks in so that they feel expected and welcome.", "Tervehdit sisään astuvaa asiakasta niin, että hän tuntee olevansa odotettu."],
      ["Từ chối khi tiệm kín mà vẫn giữ được khách cho giờ sau.", "Say you are full and still keep the client for a later time.", "Kerrot, että on täyttä, ja saat asiakkaan silti myöhemmälle ajalle."],
      ["Báo giá và thời gian trước khi làm, để không cãi nhau lúc trả tiền.", "Give the price and time before you start, so nobody argues at the till.", "Kerrot hinnan ja keston ennen aloitusta, jotta kassalla ei tule kiistaa."],
      ["Nhận ra khách chưa ưng và hỏi khi vẫn còn sửa kịp.", "Notice when a client isn't happy and ask while there is time to fix it.", "Huomaat tyytymättömän asiakkaan ja kysyt, kun korjaus on vielä mahdollinen."],
      ["Xử lý khi khách kêu nóng, chỉ ra lỗi hoặc lớn tiếng giữa tiệm.", "Handle a client who feels burning, points out a mistake or raises their voice.", "Toimit oikein, kun asiakasta polttaa, hän huomaa virheen tai korottaa ääntään."],
      ["Trả lời khi khách chê đắt, xin bớt giá, tới trễ hoặc hủy hẹn sát giờ.", "Answer a client who finds it expensive, wants a discount, comes late or cancels at the last minute.", "Vastaat, kun asiakas pitää hintaa kalliina, pyytää alennusta, myöhästyy tai peruu viime hetkellä."],
      ["Dừng lại đúng lúc khi khách ngứa, chảy máu, có bầu hoặc móng có màu lạ.", "Stop at the right moment when a client itches, bleeds, is pregnant or has an unusual nail.", "Keskeytät oikeassa kohdassa, kun asiakkaalla on kutinaa, haava, raskaus tai poikkeava kynsi."],
      ["Nhận lời khen, hẹn lần sau, và nói thật với chủ khi lịch đã kín.", "Accept a compliment, arrange the next visit and be honest with the owner when you are full.", "Otat kehun vastaan, sovit seuraavan käynnin ja kerrot omistajalle, kun kalenterisi on täynnä."],
    ]),
    intro: all([
      [
        "Ở trường nghề, thợ học cầm cọ, dũa móng, đắp gel. Ít ai dạy lúc khách nói “Ừ, đẹp” mà mặt không vui thì phải làm gì. Nhiều khách không phàn nàn, họ trả tiền rồi lần sau đi tiệm khác. Người thợ thì không biết mình đã mất khách vì một câu nói. Khóa học này tập đúng những lúc đó, mỗi video một tình huống mà tiệm nào cũng gặp.",
        "At beauty school you learn to hold a brush, file a nail and apply gel. Few people teach you what to do when a client says “it's nice” with an unhappy face. Many clients never complain: they pay and go somewhere else next time, and the technician never learns that one sentence lost them. This course practises exactly those moments, with one situation per video that every salon knows.",
        "Ammattikoulussa opitaan pitämään sivellintä, viilaamaan kynttä ja levittämään geeliä. Harva opettaa, mitä tehdä, kun asiakas sanoo ”ihan kiva” mutta ei näytä iloiselta. Moni asiakas ei valita: hän maksaa ja menee ensi kerralla muualle, eikä tekijä koskaan saa tietää, että syynä oli yksi lause. Tämä kurssi harjoittelee juuri näitä hetkiä, yksi jokaiselle salongille tuttu tilanne videota kohden.",
      ],
      [
        "Mỗi video dài khoảng mười lăm giây và đi theo cùng một nhịp. Khách nói hoặc làm một điều. Đồng hồ đếm ngược để bạn tự nghĩ câu trả lời. Sau đó là câu nhiều người lỡ miệng, lý do câu đó làm khách buồn, câu nên nói, và hai hoặc ba điều để nhớ. Bạn nên thử trả lời thành tiếng trước khi đồng hồ hết giờ, vì nói ra miệng khó hơn nghĩ trong đầu.",
        "Each video lasts about fifteen seconds and follows the same rhythm. The client says or does something. A countdown gives you time to think of an answer. Then comes the line many people blurt out, why it hurts, the line that works, and two or three things to remember. Try answering out loud before the countdown ends, because saying it is harder than thinking it.",
        "Jokainen video kestää noin viisitoista sekuntia ja etenee samassa rytmissä. Asiakas sanoo tai tekee jotain. Ajastin antaa sinulle hetken miettiä vastausta. Sitten kuulet lauseen, joka monelta lipsahtaa, miksi se loukkaa, lauseen, joka toimii, ja kaksi tai kolme muistettavaa asiaa. Kokeile vastata ääneen ennen kuin aika loppuu, sillä sanominen on vaikeampaa kuin ajatteleminen.",
      ],
      [
        "Các tình huống đi theo một buổi làm. Khách bước vào, khách ghé ngang khi tiệm kín, khách nói nhanh quá nghe không kịp, khách chọn mẫu mà chưa hỏi giá. Rồi tới lúc đang làm: khách mệt chỉ muốn yên tĩnh, khách kêu nóng, khách chưa ưng, khách chỉ ra lỗi, khách lớn tiếng, khách hỏi màu này có hợp không. Phần còn lại đi vào từng nhóm việc: điện thoại và lịch hẹn, tư vấn màu và mẫu, sức khỏe và an toàn, tiền và khiếu nại, giữ khách quay lại, nói với chủ và đồng nghiệp. Mười hai bài cuối là những lúc bất ngờ, như khách dẫn con nhỏ, khách ngủ quên hay khách nói lời khiếm nhã.",
        "The situations follow a working day. A client walks in, a walk-in arrives when you are full, someone talks too fast to follow, another picks a design without asking the price. Then you are at work: a tired client wants quiet, one says it burns, one isn't happy, one points out a mistake, one raises their voice, one asks whether a colour suits them. The rest goes topic by topic: the phone and bookings, colours and designs, health and safety, money and complaints, bringing clients back, and talking to the owner and colleagues. The last twelve are the unexpected moments, such as a client with a small child, one who falls asleep or one who makes an inappropriate remark.",
        "Tilanteet seuraavat työpäivää. Asiakas astuu sisään, toinen tulee ilman varausta täyteen salonkiin, kolmas puhuu liian nopeasti ja neljäs valitsee mallin kysymättä hintaa. Sitten ollaan työssä: väsynyt asiakas haluaa rauhaa, yhtä polttaa, yksi ei ole tyytyväinen, yksi huomaa virheen, yksi korottaa ääntään ja yksi kysyy, sopiiko väri. Loput etenevät aiheittain: puhelin ja varaukset, värit ja mallit, terveys ja turvallisuus, raha ja valitukset, asiakkaan paluu sekä omistajan ja työkaverien kanssa puhuminen. Viimeiset kaksitoista ovat yllättäviä hetkiä, kuten pieni lapsi mukana, nukahtanut asiakas tai sopimaton huomautus.",
      ],
      [
        "Câu mẫu trong video viết theo cách nói trong tiệm Việt, xưng em gọi chị. Bạn đổi lại cho hợp với tuổi khách và giọng của mình, miễn giữ ý chính. Tiệm có khách nước ngoài thì mở trang bằng tiếng Anh hoặc tiếng Phần Lan để xem câu tương đương. Chủ tiệm có thể mở một video đầu buổi họp, cho cả nhóm trả lời rồi mới xem đáp án.",
        "The sample lines are written the way people speak in Vietnamese salons. Adapt them to the client's age and to your own voice, as long as the main idea stays. If you have foreign clients, open the page in English or Finnish to see matching lines. Owners can play one video at the start of a team meeting, let everyone answer, and only then watch the solution.",
        "Esimerkkilauseet on kirjoitettu niin kuin vietnamilaisissa salongeissa puhutaan. Sovita ne asiakkaan ikään ja omaan tyyliisi, kunhan pääajatus säilyy. Jos sinulla on ulkomaalaisia asiakkaita, avaa sivu englanniksi tai suomeksi, niin näet vastaavat lauseet. Omistaja voi näyttää yhden videon tiimipalaverin alussa, antaa kaikkien vastata ja katsoa ratkaisun vasta sitten.",
      ],
      [
        "Nhân vật và tiệm trong video là hình minh họa tạo bằng máy, giá tiền chỉ là ví dụ. Video dạy cách nói chuyện, không thay cho quy định an toàn của tiệm. Khi khách đau, bỏng rát hoặc da có dấu hiệu lạ, hãy dừng làm trước, rồi mới nghĩ tới câu nói.",
        "The people and the salon in the videos are computer-generated illustrations, and the prices are only examples. The videos teach how to talk to clients and do not replace your salon's safety rules. If a client feels pain or burning, or the skin looks unusual, stop working first and think about words second.",
        "Videoiden henkilöt ja salonki ovat koneella luotuja kuvituskuvia, ja hinnat ovat vain esimerkkejä. Videot opettavat keskustelua eivätkä korvaa salongin turvallisuusohjeita. Jos asiakkaalla on kipua tai polttelua tai iho näyttää poikkeavalta, lopeta työ ensin ja mieti sanoja vasta sitten.",
      ],
    ]),
    forWho: all([
      ["Thợ nail mới ra nghề, còn ngại nói chuyện với khách.", "New nail technicians who are still shy with clients.", "Uudet kynsiteknikot, joita asiakkaiden kanssa puhuminen vielä jännittää."],
      ["Thợ Việt làm ở nước ngoài, hay lúng túng khi khách nói nhanh hoặc phàn nàn.", "Vietnamese technicians abroad who struggle when clients talk fast or complain.", "Ulkomailla työskentelevät vietnamilaiset tekijät, joille nopea puhe tai valitukset ovat vaikeita."],
      ["Lễ tân và thợ tóc, thợ mi, thợ spa gặp những tình huống giống vậy.", "Receptionists and hair, lash and spa staff who meet the same situations.", "Vastaanottovirkailijat sekä hius-, ripsi- ja kylpylätyöntekijät, jotka kohtaavat samat tilanteet."],
      ["Chủ tiệm muốn cả nhóm nói chuyện với khách theo cùng một cách.", "Owners who want the whole team to speak to clients in the same way.", "Omistajat, jotka haluavat koko tiimin puhuvan asiakkaille samalla tavalla."],
    ]),
    faq: pairs([
      [
        ["Khách nói “Ừ, đẹp” nhưng mặt không vui thì làm gì?", "What if a client says “it's nice” but looks unhappy?", "Mitä teen, kun asiakas sanoo ”ihan kiva” mutta ei näytä iloiselta?"],
        [
          "Dừng tay, nhìn khách và hỏi một câu cụ thể: “Có chỗ nào chị muốn sửa không? Giờ vẫn còn kịp.” Nhiều khách ngại chê nên chỉ nói cho qua. Khi bạn hỏi trước và cho biết vẫn sửa được, khách dễ nói thật hơn, và bạn có cơ hội giữ khách ngay tại ghế.",
          "Stop, look at the client and ask something specific: “Is there anything you'd like me to change? There's still time.” Many clients are too polite to criticise. When you ask first and say it can still be fixed, it is easier for them to be honest, and you get a chance to keep them.",
          "Pysähdy, katso asiakasta ja kysy tarkasti: ”Haluatko, että korjaan jotain? Vielä ehtii hyvin.” Moni asiakas on liian kohtelias arvostellakseen. Kun kysyt itse ja kerrot, että korjaus onnistuu, hänen on helpompi olla rehellinen, ja sinulla on mahdollisuus pitää asiakas.",
        ],
      ],
      [
        ["Khách kêu nóng khi hơ đèn thì nói gì?", "What do I say when the lamp feels hot?", "Mitä sanon, kun lamppu polttaa?"],
        [
          "Bảo khách rút tay ra và dừng ngay, rồi mới nói: “Em dừng ngay. Nóng hay đau thì chị cứ nói em nhé!” Xem lại tay khách, đợi hết đau mới làm tiếp. Đừng nói “ráng chút đi”, vì nóng rát là dấu hiệu phải dừng, và khách sẽ mất tin tưởng.",
          "Have the client take their hand out and stop at once, then say: “I'll stop right away. Just tell me if anything feels hot or hurts!” Check the hand and wait until the pain has gone before you go on. Never say “hang on a bit”: burning is a sign to stop, and the client will lose trust.",
          "Pyydä asiakasta ottamaan käsi pois ja lopeta heti, ja sano sitten: ”Lopetan heti. Sano aina, jos polttaa tai sattuu!” Tarkista käsi ja odota, että kipu on poissa, ennen kuin jatkat. Älä sano ”kestä vielä hetki”: polttelu on merkki lopettaa, ja asiakas menettää luottamuksensa.",
        ],
      ],
      [
        ["Có nên báo giá khi khách chưa hỏi không?", "Should I give the price if nobody asks?", "Kerronko hinnan, vaikka asiakas ei kysy?"],
        [
          "Nên. Nói giá và thời gian trước khi bắt đầu, ví dụ “Bộ này sáu mươi lăm euro, khoảng một tiếng rưỡi. Mình làm nhé?”, và đợi khách gật rồi mới làm. Khách biết trước thì lúc trả tiền không giật mình. Con số trong video chỉ là ví dụ, bạn thay bằng giá của tiệm mình.",
          "Yes. Give the price and the time before you start, for example “This set is sixty-five euros and takes about an hour and a half. Shall we start?”, and wait for the client to agree. Then nobody is surprised at the till. The figure in the video is only an example, so use your own prices.",
          "Kyllä. Kerro hinta ja kesto ennen aloitusta, esimerkiksi ”Tämä maksaa kuusikymmentäviisi euroa ja kestää noin puolitoista tuntia. Aloitetaanko?”, ja odota, että asiakas hyväksyy. Silloin kassalla ei tule yllätyksiä. Videon summa on vain esimerkki, joten käytä omia hintojasi.",
        ],
      ],
      [
        ["Khách lớn tiếng giữa tiệm thì xử lý sao?", "How do I handle a client who raises their voice?", "Miten toimin, kun asiakas korottaa ääntään?"],
        [
          "Giữ giọng nhỏ và chậm, rồi nói rõ giới hạn: “Em sẵn lòng làm tiếp, nhưng mình nói chuyện lịch sự với nhau nhé.” Đừng thách khách đi chỗ khác, vì cả tiệm đang nghe. Nếu khách vẫn lớn tiếng hoặc bạn thấy không an toàn, hãy gọi chủ hoặc quản lý ra.",
          "Keep your voice low and slow, then state your limit: “I'm happy to carry on, but let's speak politely to each other.” Don't dare the client to go elsewhere, because the whole salon is listening. If the shouting goes on or you feel unsafe, call the owner or manager.",
          "Pidä äänesi matalana ja rauhallisena ja kerro rajasi: ”Jatkan mielelläni, mutta puhutaan toisillemme kohteliaasti.” Älä käske asiakasta menemään muualle, sillä koko salonki kuulee. Jos huutaminen jatkuu tai olosi on turvaton, pyydä omistaja tai esihenkilö paikalle.",
        ],
      ],
      [
        ["Khách chê đắt thì trả lời sao?", "What do I say when a client finds it too expensive?", "Mitä sanon, kun asiakkaan mielestä hinta on kallis?"],
        [
          "Đừng bảo khách qua chỗ rẻ hơn. Hãy nói giá gồm những gì rồi đưa thêm một lựa chọn: “Dạ giá này gồm dũa, sơn và dưỡng. Em có gói gọn hơn, chị xem nhé?” Khách xin bớt thì nói nhẹ nhàng rằng giá như nhau cho mọi khách. Tiệm bạn có chính sách giảm giá riêng thì làm theo tiệm.",
          "Don't tell the client to go somewhere cheaper. Explain what the price includes and offer another option: “The price includes filing, polish and care. I also have a simpler package, would you like to see it?” If they ask for a discount, say kindly that the price is the same for everyone. If your salon has its own discount policy, follow that.",
          "Älä käske asiakasta menemään halvempaan paikkaan. Kerro, mitä hintaan kuuluu, ja tarjoa toista vaihtoehtoa: ”Hintaan kuuluu viilaus, lakkaus ja hoito. Minulla on myös kevyempi paketti, haluatko nähdä sen?” Jos asiakas pyytää alennusta, kerro ystävällisesti, että hinta on sama kaikille. Jos salongillasi on oma alennuskäytäntö, noudata sitä.",
        ],
      ],
      [
        ["Khóa học có mất tiền và có tiếng Anh không?", "Is the course free, and is it in English?", "Onko kurssi ilmainen ja saako sen suomeksi?"],
        [
          "Cả 62 video xem miễn phí, không cần đăng nhập. Lời đọc và phụ đề hiện chỉ có tiếng Việt. Phần chữ dưới mỗi video ghi lại câu đừng nói, câu nên nói và những điều cần nhớ bằng cả ba thứ tiếng, nên bạn có thể dùng để tập câu tiếng Anh hoặc tiếng Phần Lan.",
          "All 62 videos are free to watch without signing in. For now, narration and subtitles are in Vietnamese only. The text under each video gives the line to avoid, the line to use and what to remember in Vietnamese, English and Finnish, so you can practise the English lines too.",
          "Kaikki 62 videota voi katsoa ilmaiseksi kirjautumatta. Selostus ja tekstitys ovat toistaiseksi vain vietnamiksi. Videon alla oleva teksti kertoo vältettävän lauseen, toimivan lauseen ja muistettavat asiat vietnamiksi, englanniksi ja suomeksi, joten voit harjoitella myös suomenkielisiä lauseita.",
        ],
      ],
    ]),
    keywords: ["cách nói chuyện với khách làm nail", "giao tiếp với khách tiệm nail", "xử lý khách khó tính", "thợ nail mới ra nghề", "khách phàn nàn tiệm nail", "cách giữ khách tiệm nail", "chăm sóc khách hàng salon"],
  },
];

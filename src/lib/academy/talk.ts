/** "Nói gì với khách?", situations 13-62 (published 2026-12-24, owner's order "Đăng lên web").
 *
 * The first twelve are in guides.ts, together with the course itself. Same rhythm for all: the client says something,
 * a countdown, the line to avoid, the line that works, three things to remember. The videos are made outside this repo
 * (C:\Users\thehi\video-use\area-videos\noi-gi-voi-khach, lessons.py) and are spoken in Vietnamese only.
 * Characters are illustrative and prices are examples. */
import { l3, type Lesson } from "@/lib/academy/types";
import { videoUrl } from "@/lib/media";

type T3 = [string, string, string];

/** Returns the lesson builder for one publishing date. Arguments: the bad line, the good line, the things to remember. */
export const talkOn =
  (published: string) =>
  (slug: string, seconds: number, title: T3, summary: T3, bad: T3, good: T3, tips: T3[], related: string[] = []): Lesson => ({
    slug,
    course: "p-talk",
    title: l3(...title),
    summary: l3(...summary),
    video: {
      src: videoUrl(`/academy/${slug}.mp4`),
      poster: `/academy/${slug}.jpg`,
      captions: `/academy/${slug}.vtt`,
      seconds,
      published,
      portrait: { poster: `/academy/${slug}-v.jpg` },
    },
    steps: [
      l3(`Đừng nói: “${bad[0]}”`, `Don't say: “${bad[1]}”`, `Älä sano: ”${bad[2]}”`),
      l3(`Nên nói: “${good[0]}”`, `Say: “${good[1]}”`, `Sano: ”${good[2]}”`),
    ],
    tips: tips.map((t) => l3(...t)),
    related,
  });

const talk = talkOn("2026-12-24");

export const TALK_MORE: Lesson[] = [
  /* ── Phone and bookings ── */
  talk(
    "noi-gi-khach-hoi-gia", 15,
    ["Khách hỏi giá, trả lời sao?", "A client asks the price: what do you answer?", "Asiakas kysyy hintaa: mitä vastaat?"],
    ["Trả lời giá rõ ràng rồi mời khách đặt giờ luôn.", "Give a clear price, then offer a time straight away.", "Kerro hinta selvästi ja tarjoa heti aikaa."],
    ["Tùy chị ơi, làm rồi tính!", "It depends, we'll work it out afterwards!", "Se riippuu, lasketaan sitten lopuksi!"],
    ["Dạ bốn mươi lăm euro, khoảng một tiếng. Chị muốn em giữ giờ nào ạ?", "It's forty-five euros and takes about an hour. What time shall I hold for you?", "Se maksaa neljäkymmentäviisi euroa ja kestää noin tunnin. Minkä ajan varaan sinulle?"],
    [["Nói giá rõ. Giá trong video chỉ là ví dụ.", "Give a clear price. The price in the video is only an example.", "Kerro hinta selvästi. Videon hinta on vain esimerkki."], ["Nói thời gian.", "Say how long it takes.", "Kerro kesto."], ["Mời đặt giờ.", "Offer a time.", "Tarjoa aikaa."]],
    ["noi-gi-bao-gia-truoc"]
  ),
  talk(
    "noi-gi-dien-thoai-reo", 16,
    ["Khách gọi tới lúc bạn đang làm", "The phone rings while you are working", "Puhelin soi kesken työn"],
    ["Giữ được khách trên điện thoại mà không bỏ rơi khách trên ghế.", "Keep the caller without neglecting the client in the chair.", "Pidä soittaja unohtamatta tuolissa istuvaa asiakasta."],
    ["Em đang bận, gọi lại sau nha!", "I'm busy, call back later!", "Olen kiireinen, soita myöhemmin!"],
    ["Em đang làm khách. Nửa tiếng nữa em gọi lại chị nhé?", "I'm with a client. May I call you back in half an hour?", "Minulla on asiakas. Voinko soittaa sinulle puolen tunnin päästä?"],
    [["Nói mình đang làm khách.", "Say you are with a client.", "Kerro, että sinulla on asiakas."], ["Hẹn giờ gọi lại.", "Say when you will call back.", "Kerro, milloin soitat takaisin."], ["Gọi đúng giờ đã hẹn.", "Call at the time you promised.", "Soita luvattuun aikaan."]]
  ),
  talk(
    "noi-gi-khach-toi-tre", 16,
    ["Khách tới trễ hai mươi phút", "The client is twenty minutes late", "Asiakas on kaksikymmentä minuuttia myöhässä"],
    ["Không trách khách, chỉ nói còn bao nhiêu giờ và làm được gì.", "Don't blame the client: say how much time is left and what fits into it.", "Älä moiti: kerro, paljonko aikaa on jäljellä ja mitä siinä ehtii."],
    ["Trễ vậy sao em làm kịp!", "You're so late, how can I finish in time?", "Noin myöhässä, miten muka ehdin!"],
    ["Mình còn bốn mươi phút. Hôm nay em sơn, còn vẽ thì hẹn hôm khác nhé?", "We have forty minutes left. I can polish today, and we book the nail art for another day?", "Meillä on neljäkymmentä minuuttia. Lakkaan tänään ja sovitaan koristelu toiselle päivälle, sopiiko?"],
    [["Đừng trách.", "Don't blame the client.", "Älä moiti."], ["Nói giờ còn lại.", "Say how much time is left.", "Kerro jäljellä oleva aika."], ["Cho khách chọn.", "Let the client choose.", "Anna asiakkaan valita."]]
  ),
  talk(
    "noi-gi-khach-huy-hen", 16,
    ["Khách hủy hẹn sát giờ", "A last-minute cancellation", "Asiakas peruu viime hetkellä"],
    ["Đổi một lần hủy thành một giờ hẹn mới.", "Turn a cancellation into a new booking.", "Tee peruutuksesta uusi varaus."],
    ["Lần nào chị cũng hủy!", "You cancel every time!", "Sinä perut joka kerta!"],
    ["Dạ, em dời chị sang thứ năm nhé? Lần sau báo em trước một ngày giúp em.", "All right, shall I move you to Thursday? Next time, please let me know a day ahead.", "Selvä, siirränkö aikasi torstaille? Ilmoitathan ensi kerralla päivää ennen."],
    [["Đừng trách.", "Don't blame the client.", "Älä moiti."], ["Dời sang giờ mới.", "Move the booking to a new time.", "Siirrä varaus uuteen aikaan."], ["Nhờ khách báo sớm.", "Ask for earlier notice.", "Pyydä ilmoittamaan aiemmin."]],
    ["lich-hen"]
  ),
  talk(
    "noi-gi-khach-quen-hen", 17,
    ["Khách quên hẹn, hôm sau ghé lại", "The client forgot and comes the day after", "Asiakas unohti ajan ja tulee seuraavana päivänä"],
    ["Bỏ qua lỗi, đặt lại giờ và nhắn nhắc lần sau.", "Let it go, book again and send a reminder next time.", "Anna olla, varaa uusi aika ja lähetä ensi kerralla muistutus."],
    ["Chị làm em đợi cả tiếng đó!", "You kept me waiting a whole hour!", "Odotin sinua kokonaisen tunnin!"],
    ["Không sao chị. Em đặt lại giờ, rồi hôm trước em nhắn nhắc chị nhé?", "No problem. I'll book you in again and send you a reminder the day before, all right?", "Ei haittaa. Varaan uuden ajan ja lähetän muistutuksen edellisenä päivänä, sopiiko?"],
    [["Bỏ qua lỗi.", "Let the mistake go.", "Älä takerru virheeseen."], ["Đặt giờ mới.", "Book a new time.", "Varaa uusi aika."], ["Nhắn nhắc trước một ngày.", "Send a reminder the day before.", "Muistuta edellisenä päivänä."]],
    ["lich-hen"]
  ),
  talk(
    "noi-gi-tiem-tre-gio", 16,
    ["Tiệm trễ giờ, khách phải đợi", "You are running late and the client waits", "Salonki on myöhässä ja asiakas odottaa"],
    ["Xin lỗi và nói rõ phải đợi bao lâu, thay cho câu “chút xíu nữa”.", "Apologise and say how long, instead of “just a moment”.", "Pyydä anteeksi ja kerro odotusaika, älä sano vain ”ihan pian”."],
    ["Chút xíu nữa thôi anh!", "Just a little longer!", "Ihan pieni hetki vielä!"],
    ["Em xin lỗi, em trễ mười phút. Anh uống cà phê hay trà ạ?", "I'm sorry, I'm ten minutes behind. Would you like coffee or tea?", "Anteeksi, olen kymmenen minuuttia myöhässä. Otatko kahvia vai teetä?"],
    [["Xin lỗi trước.", "Apologise first.", "Pyydä ensin anteeksi."], ["Nói rõ bao lâu.", "Say exactly how long.", "Kerro tarkka odotusaika."], ["Mời nước.", "Offer a drink.", "Tarjoa juotavaa."]]
  ),

  /* ── Advice and extras ── */
  talk(
    "noi-gi-khach-lam-gi-cung-duoc", 15,
    ["Khách nói: “Làm gì cũng được”", "“Do whatever you like”", "”Tee mitä vain”"],
    ["Hỏi một câu và đưa hai mẫu để khách dễ chọn.", "Ask one question and show two designs, so choosing is easy.", "Kysy yksi kysymys ja näytä kaksi mallia, niin valinta on helppo."],
    ["Vậy em làm đại nha!", "I'll just do something, then!", "No, teen sitten jotain!"],
    ["Chị thích nhẹ nhàng hay nổi bật? Em đưa chị xem hai mẫu.", "Do you prefer something soft or something bold? I'll show you two designs.", "Pidätkö hillitystä vai näyttävästä? Näytän sinulle kaksi mallia."],
    [["Hỏi một câu.", "Ask one question.", "Kysy yksi kysymys."], ["Đưa hai mẫu.", "Show two designs.", "Näytä kaksi mallia."], ["Để khách chỉ.", "Let the client point.", "Anna asiakkaan osoittaa."]]
  ),
  talk(
    "noi-gi-anh-mau-kho", 16,
    ["Khách đưa ảnh mẫu khó làm", "The client shows a design that won't work", "Asiakas näyttää mallin, joka ei onnistu sellaisenaan"],
    ["Khen mẫu rồi gợi ý cách làm hợp với móng của khách.", "Praise the design, then suggest a version that suits the client's nails.", "Kehu mallia ja ehdota versiota, joka sopii asiakkaan kynsiin."],
    ["Móng chị ngắn, làm không được đâu!", "Your nails are short, it can't be done!", "Kyntesi ovat lyhyet, ei onnistu!"],
    ["Mẫu này đẹp lắm. Với móng chị, em làm ngắn hơn cho bền nhé?", "That's a lovely design. On your nails, shall I make it shorter so it lasts?", "Todella kaunis malli. Teenkö sen sinun kynsillesi lyhyempänä, jotta se kestää?"],
    [["Khen mẫu trước.", "Praise the design first.", "Kehu ensin mallia."], ["Nói cách làm hợp với móng.", "Explain what suits the nails.", "Kerro, mikä sopii kynsiin."], ["Hỏi ý khách.", "Ask what the client thinks.", "Kysy asiakkaan mielipidettä."]]
  ),
  talk(
    "noi-gi-phan-van-hai-mau", 16,
    ["Khách phân vân hai màu", "Pink or red? The client can't decide", "Asiakas epäröi kahden värin välillä"],
    ["Giúp khách chọn bằng dịp sắp tới, thay vì nói màu nào cũng đẹp.", "Help the client choose by the occasion instead of saying both are nice.", "Auta valitsemaan tilanteen mukaan sen sijaan, että sanot molempien olevan kivoja."],
    ["Màu nào cũng đẹp hết!", "They're all pretty!", "Kaikki värit ovat kauniita!"],
    ["Hồng hợp đi làm, đỏ hợp đi tiệc. Tuần này chị có dịp gì không?", "Pink suits work, red suits a party. Do you have anything on this week?", "Pinkki sopii töihin, punainen juhliin. Onko sinulla tällä viikolla jotain erityistä?"],
    [["Nói màu nào hợp lúc nào.", "Say which colour suits which occasion.", "Kerro, mikä väri sopii mihinkin."], ["Hỏi dịp của khách.", "Ask about the client's plans.", "Kysy asiakkaan suunnitelmista."], ["Để khách chọn.", "Let the client choose.", "Anna asiakkaan valita."]]
  ),
  talk(
    "noi-gi-mau-khong-hop", 14,
    ["Khách chọn màu bạn thấy không hợp", "The client picks a colour you don't like", "Asiakas valitsee värin, joka ei mielestäsi sovi"],
    ["Không chê, chỉ sơn thử một ngón cho khách tự xem.", "No criticism: polish one nail and let the client see.", "Älä arvostele: lakkaa yksi kynsi ja anna asiakkaan katsoa."],
    ["Màu này già lắm chị!", "That colour makes you look old!", "Tuo väri vanhentaa!"],
    ["Em sơn thử một ngón cho chị xem trước nhé?", "Shall I try it on one nail first so you can see?", "Kokeillaanko ensin yhteen kynteen, niin näet?"],
    [["Đừng chê.", "Don't criticise.", "Älä arvostele."], ["Sơn thử một ngón.", "Try it on one nail.", "Kokeile yhteen kynteen."], ["Khách tự quyết.", "The client decides.", "Asiakas päättää."]]
  ),
  talk(
    "noi-gi-moi-them-dich-vu", 15,
    ["Mời khách làm thêm mà không ép", "Offer an extra without pushing", "Tarjoa lisäpalvelua tyrkyttämättä"],
    ["Mời đúng thứ khách đang cần, nói giá và để khách quyết.", "Offer what the client needs, give the price and let them decide.", "Tarjoa sitä, mitä asiakas tarvitsee, kerro hinta ja anna hänen päättää."],
    ["Làm thêm chân luôn đi chị!", "Come on, get your feet done too!", "Otetaan nyt jalatkin samalla!"],
    ["Em có thêm phần dưỡng tay, mười euro. Chị muốn thử không ạ?", "I also have a hand treatment for ten euros. Would you like to try it?", "Minulla on myös käsihoito, kymmenen euroa. Haluaisitko kokeilla?"],
    [["Mời đúng cái khách cần.", "Offer what the client needs.", "Tarjoa sitä, mitä asiakas tarvitsee."], ["Nói giá. Giá trong video chỉ là ví dụ.", "Give the price. The price in the video is only an example.", "Kerro hinta. Videon hinta on vain esimerkki."], ["Để khách quyết.", "Let the client decide.", "Anna asiakkaan päättää."]]
  ),
  talk(
    "noi-gi-khach-tu-choi", 14,
    ["Khách từ chối làm thêm", "The client says no to an extra", "Asiakas kieltäytyy lisäpalvelusta"],
    ["Nghe chữ “không” một lần là đủ, rồi làm thật kỹ phần khách chọn.", "Accept the first “no” and do the chosen service well.", "Hyväksy ensimmäinen ”ei” ja tee valittu palvelu huolella."],
    ["Uổng vậy anh!", "What a shame!", "Onpa harmi!"],
    ["Dạ được ạ. Em làm đúng như anh chọn nhé.", "Of course. I'll do exactly what you chose.", "Totta kai. Teen juuri sen, minkä valitsit."],
    [["Nghe chữ “không”.", "Hear the “no”.", "Kuule ”ei”."], ["Nói “dạ được”.", "Say “of course”.", "Sano ”totta kai”."], ["Làm thật kỹ.", "Do the job well.", "Tee työ huolella."]],
    ["noi-gi-moi-them-dich-vu"]
  ),
  talk(
    "noi-gi-giu-duoc-bao-lau", 16,
    ["Khách hỏi: “Giữ được bao lâu?”", "“How long will it last?”", "”Kuinka kauan se kestää?”"],
    ["Nói con số thật, đừng hứa cho khách vui.", "Give an honest figure instead of a nice promise.", "Kerro todellinen aika äläkä lupaa liikaa."],
    ["Cả tháng luôn, bảo đảm!", "A whole month, guaranteed!", "Koko kuukauden, takaan sen!"],
    ["Thường hai tới ba tuần. Bong sớm thì chị gọi em nhé.", "Usually two to three weeks. If it lifts earlier, just call me.", "Yleensä kahdesta kolmeen viikkoa. Jos se irtoaa aiemmin, soita minulle."],
    [["Nói số thật.", "Give an honest figure.", "Kerro todellinen aika."], ["Đừng hứa quá.", "Don't overpromise.", "Älä lupaa liikaa."], ["Dặn khách gọi khi bong sớm.", "Ask them to call if it lifts early.", "Pyydä soittamaan, jos se irtoaa aikaisin."]],
    ["noi-gi-mong-bong-sau-ba-ngay"]
  ),

  /* ── While you work ── */
  talk(
    "noi-gi-khach-bam-dien-thoai", 14,
    ["Khách bấm điện thoại, tay động hoài", "The client keeps texting and moving", "Asiakas näpyttää puhelinta ja käsi liikkuu"],
    ["Xin khách để yên một tay trong hai phút, thay vì cấm.", "Ask for one still hand for two minutes instead of forbidding it.", "Pyydä pitämään yksi käsi paikallaan kaksi minuuttia, älä kiellä."],
    ["Chị đừng nhúc nhích nữa!", "Stop moving!", "Älä liiku enää!"],
    ["Tay này chị để yên giúp em hai phút nhé?", "Could you keep this hand still for two minutes, please?", "Voisitko pitää tämän käden paikallaan kaksi minuuttia?"],
    [["Nói tay nào.", "Say which hand.", "Kerro, kumpi käsi."], ["Nói bao lâu.", "Say for how long.", "Kerro, kuinka kauan."], ["Cảm ơn khách.", "Thank the client.", "Kiitä asiakasta."]]
  ),
  talk(
    "noi-gi-khach-ke-chuyen-buon", 16,
    ["Khách kể chuyện buồn", "The client shares sad news", "Asiakas kertoo surullisen asian"],
    ["Lắng nghe trước, chưa cần khuyên gì cả.", "Listen first; advice can wait.", "Kuuntele ensin, neuvot ehtivät myöhemmin."],
    ["Chuyện nhỏ mà, quên đi chị!", "It's nothing, just forget it!", "Pikkujuttu, unohda se!"],
    ["Nghe mà thương chị quá. Chị cứ kể, em vẫn nghe đây.", "I'm so sorry to hear that. Go on, I'm listening.", "Olen todella pahoillani. Kerro vain, minä kuuntelen."],
    [["Đừng khuyên vội.", "Don't rush to give advice.", "Älä kiirehdi neuvomaan."], ["Nói là bạn hiểu.", "Show that you understand.", "Osoita, että ymmärrät."], ["Lắng nghe.", "Listen.", "Kuuntele."]],
    ["noi-gi-khach-met"]
  ),
  talk(
    "noi-gi-khach-hoi-chuyen-rieng", 15,
    ["Khách hỏi chuyện riêng của bạn", "The client asks personal questions", "Asiakas kyselee yksityisasioitasi"],
    ["Giữ chuyện riêng cho mình mà không làm khách mất lòng.", "Keep your private life private without hurting feelings.", "Pidä yksityisasiat omana tietonasi loukkaamatta asiakasta."],
    ["Chị hỏi chi vậy?", "Why do you want to know?", "Miksi sinä sitä kysyt?"],
    ["Chuyện đó em xin giữ riêng ạ. Cuối tuần này chị đi đâu chơi?", "I'd rather keep that to myself. Are you going anywhere this weekend?", "Pidän sen mieluummin omana tietonani. Mitä teet viikonloppuna?"],
    [["Cười nhẹ.", "Smile a little.", "Hymyile kevyesti."], ["Xin giữ riêng.", "Say you prefer to keep it private.", "Kerro, että pidät sen omana tietonasi."], ["Đổi sang chuyện khác.", "Change the subject.", "Vaihda puheenaihetta."]]
  ),
  talk(
    "noi-gi-khach-che-tieng", 15,
    ["Khách chê bạn nói tiếng dở", "The client complains about your language", "Asiakas moittii kielitaitoasi"],
    ["Giữ bình tĩnh và dùng hình mẫu để hai bên hiểu nhau.", "Stay calm and use pictures to understand each other.", "Pysy rauhallisena ja käytä kuvia, niin ymmärrätte toisianne."],
    ["Hiểu hay không kệ anh!", "Understand or not, that's your problem!", "Ymmärrä tai ole ymmärtämättä, sama se!"],
    ["Em đang học mỗi ngày. Anh chỉ vào mẫu, em làm kỹ cho anh.", "I'm learning every day. Point at the design and I'll do it carefully for you.", "Opiskelen joka päivä. Näytä malli, niin teen sen sinulle huolella."],
    [["Giữ bình tĩnh.", "Stay calm.", "Pysy rauhallisena."], ["Nói mình đang học.", "Say you are learning.", "Kerro, että opettelet."], ["Dùng hình để chỉ.", "Use pictures.", "Käytä kuvia."]],
    ["noi-gi-khach-noi-nhanh"]
  ),
  talk(
    "noi-gi-khach-che-tiem-khac", 16,
    ["Khách nói xấu tiệm khác", "The client speaks badly of another salon", "Asiakas puhuu pahaa toisesta salongista"],
    ["Không chê theo, chỉ hỏi khách chưa ưng chỗ nào để làm cho đúng.", "Don't join in; ask what went wrong so you can get it right.", "Älä lähde mukaan, vaan kysy, mikä meni pieleen, jotta onnistut itse."],
    ["Ừ, tiệm đó dở lắm chị!", "Yes, that salon is awful!", "Joo, se salonki on surkea!"],
    ["Tiếc quá ạ. Chị chưa ưng chỗ nào, để em làm cho đúng?", "That's a pity. What weren't you happy with, so I can get it right?", "Harmillista. Mihin et ollut tyytyväinen, niin teen sen oikein?"],
    [["Đừng chê theo.", "Don't join in.", "Älä moiti mukana."], ["Hỏi điều khách chưa ưng.", "Ask what the client disliked.", "Kysy, mikä ei miellyttänyt."], ["Làm cho đúng.", "Get it right.", "Tee se oikein."]]
  ),
  talk(
    "noi-gi-noi-tieng-viet-truoc-khach", 16,
    ["Thợ nói tiếng Việt trước mặt khách", "Speaking your own language in front of a client", "Puhutte omaa kieltänne asiakkaan edessä"],
    ["Khách dễ nghĩ bạn đang nói về họ, nên hãy nói lại cho khách hiểu.", "Clients may think you are talking about them, so tell them what you said.", "Asiakas voi luulla, että puhutte hänestä, joten kerro, mistä oli kyse."],
    ["Không có gì đâu chị!", "It's nothing!", "Ei mitään!"],
    ["Em xin lỗi chị. Em vừa nhờ bạn lấy màu đỏ thôi ạ.", "I'm sorry. I just asked my colleague to pass me the red.", "Anteeksi. Pyysin vain työkaveria ojentamaan punaisen lakan."],
    [["Xin lỗi.", "Apologise.", "Pyydä anteeksi."], ["Nói thật mình vừa nói gì.", "Say honestly what you said.", "Kerro rehellisesti, mitä sanoit."], ["Nói tiếng khách hiểu.", "Use a language the client understands.", "Puhu kieltä, jota asiakas ymmärtää."]]
  ),

  /* ── Health and safety ── */
  talk(
    "noi-gi-mong-co-mau-la", 16,
    ["Móng khách có màu lạ", "The client's nail has an unusual colour", "Asiakkaan kynnessä on outo väri"],
    ["Không đoán bệnh, dừng lại và khuyên khách hỏi bác sĩ.", "Don't guess the cause: stop and suggest a doctor.", "Älä arvaile syytä: keskeytä ja kehota kysymään lääkäriltä."],
    ["Chị bị nấm rồi!", "You've got a fungus!", "Sinulla on kynsisieni!"],
    ["Chỗ này em thấy khác thường. Chị hỏi bác sĩ trước, rồi em làm sau nhé.", "This looks unusual to me. Please ask a doctor first, and I'll do your nails afterwards.", "Tämä näyttää minusta poikkeavalta. Kysy ensin lääkäriltä, niin teen kynnet sen jälkeen."],
    [["Không đoán bệnh.", "Don't guess the illness.", "Älä arvaile sairautta."], ["Dừng lại, đừng sơn che.", "Stop, and don't cover it with polish.", "Keskeytä äläkä peitä sitä lakalla."], ["Khuyên gặp bác sĩ.", "Suggest seeing a doctor.", "Kehota käymään lääkärissä."]]
  ),
  talk(
    "noi-gi-lam-khach-chay-mau", 16,
    ["Lỡ tay làm khách chảy máu", "You nick the client and it bleeds", "Asiakkaalle tuli haava ja se vuotaa"],
    ["Xin lỗi, dừng tay, rửa sạch và băng lại ngay.", "Apologise, stop, clean it and cover it at once.", "Pyydä anteeksi, lopeta, puhdista ja laita laastari heti."],
    ["Có chút xíu à!", "It's just a tiny bit!", "Sehän on ihan pikkuinen!"],
    ["Em xin lỗi chị. Em dừng lại, rửa sạch rồi băng cho chị ngay.", "I'm so sorry. I'll stop, clean it and put a plaster on right away.", "Olen pahoillani. Lopetan, puhdistan haavan ja laitan heti laastarin."],
    [["Xin lỗi.", "Apologise.", "Pyydä anteeksi."], ["Dừng tay.", "Stop working.", "Lopeta työ."], ["Rửa sạch, băng lại. Máu không cầm thì đưa khách đi khám.", "Clean and cover it. If the bleeding doesn't stop, get medical help.", "Puhdista ja peitä. Jos vuoto ei lakkaa, hakeutukaa hoitoon."]]
  ),
  talk(
    "noi-gi-khach-bi-ngua", 17,
    ["Khách bị ngứa sau lần trước", "The client's hands itched after last time", "Asiakkaan kädet kutisivat viime kerran jälkeen"],
    ["Ngứa có thể là dị ứng, nên hôm nay chưa làm gel.", "Itching can be an allergy, so no gel today.", "Kutina voi olla allergiaa, joten geeliä ei tehdä tänään."],
    ["Chắc tại kem của chị đó!", "It must be your hand cream!", "Se johtuu varmaan käsivoiteestasi!"],
    ["Hôm nay em chưa làm gel cho chị. Chị đi khám trước giúp em nhé.", "I won't do gel for you today. Please see a doctor first.", "En tee sinulle geeliä tänään. Käythän ensin lääkärissä."],
    [["Đừng đoán.", "Don't guess.", "Älä arvaile."], ["Đừng làm gel tiếp.", "Don't apply more gel.", "Älä jatka geelillä."], ["Khuyên khách đi khám.", "Suggest seeing a doctor.", "Kehota käymään lääkärissä."]]
  ),
  talk(
    "noi-gi-do-co-sach-khong", 14,
    ["Khách hỏi: “Đồ có sạch không?”", "“Are your tools clean?”", "”Ovatko välineet puhtaat?”"],
    ["Cho khách thấy tận mắt thay vì nói suông.", "Show the client instead of just saying so.", "Näytä asiakkaalle, älä vain vakuuta."],
    ["Sạch mà, khỏi lo!", "They're clean, don't worry!", "Puhtaat ne ovat, älä huoli!"],
    ["Dạ bộ này đã tiệt trùng, em mở trước mặt chị nhé.", "This set has been sterilised. I'll open it in front of you.", "Tämä setti on steriloitu. Avaan sen edessäsi."],
    [["Đừng nói suông.", "Don't just say it.", "Älä vain vakuuta."], ["Mở trước mặt khách.", "Open the pack in front of the client.", "Avaa pakkaus asiakkaan edessä."], ["Giải thích ngắn. Chỉ nói khi đồ thật sự đã tiệt trùng.", "Explain briefly, and only say it if the tools really are sterile.", "Selitä lyhyesti ja sano näin vain, jos välineet todella on steriloitu."]]
  ),
  talk(
    "noi-gi-khach-co-bau", 15,
    ["Khách có bầu hỏi làm được không", "A pregnant client asks if it's all right", "Raskaana oleva asiakas kysyy, voiko hoidon tehdä"],
    ["Không hứa thay bác sĩ, để khách hỏi rồi tự quyết.", "Don't answer for the doctor; let the client ask and decide.", "Älä vastaa lääkärin puolesta, vaan anna asiakkaan kysyä ja päättää."],
    ["Được hết, không sao đâu!", "Of course, it's all fine!", "Kaikki käy, ei hätää!"],
    ["Chị hỏi bác sĩ trước cho chắc nhé. Em đợi chị được mà.", "Please check with your doctor first, to be sure. I'm happy to wait.", "Kysy varmuuden vuoksi ensin lääkäriltä. Voin hyvin odottaa."],
    [["Đừng hứa.", "Don't promise.", "Älä lupaa."], ["Khuyên hỏi bác sĩ.", "Suggest asking a doctor.", "Kehota kysymään lääkäriltä."], ["Để khách quyết.", "Let the client decide.", "Anna asiakkaan päättää."]]
  ),

  /* ── Money and complaints ── */
  talk(
    "noi-gi-khach-che-dat", 15,
    ["Khách chê: “Sao đắt vậy?”", "“Why is it so expensive?”", "”Miksi näin kallista?”"],
    ["Nói giá gồm những gì và đưa thêm một lựa chọn gọn hơn.", "Explain what the price includes and offer a simpler option.", "Kerro, mitä hintaan kuuluu, ja tarjoa kevyempää vaihtoehtoa."],
    ["Vậy chị qua chỗ rẻ đi!", "Then go somewhere cheaper!", "Mene sitten halvempaan paikkaan!"],
    ["Dạ giá này gồm dũa, sơn và dưỡng. Em có gói gọn hơn, chị xem nhé?", "The price includes filing, polish and care. I also have a simpler package, would you like to see it?", "Hintaan kuuluu viilaus, lakkaus ja hoito. Minulla on myös kevyempi paketti, haluatko nähdä sen?"],
    [["Giữ bình tĩnh.", "Stay calm.", "Pysy rauhallisena."], ["Nói giá gồm gì.", "Say what the price includes.", "Kerro, mitä hintaan kuuluu."], ["Đưa thêm lựa chọn.", "Offer another option.", "Tarjoa toista vaihtoehtoa."]],
    ["noi-gi-khach-hoi-gia"]
  ),
  talk(
    "noi-gi-khach-xin-bot-gia", 14,
    ["Khách xin bớt giá", "The client asks for a discount", "Asiakas pyytää alennusta"],
    ["Giữ một giá cho mọi khách mà vẫn vui vẻ.", "Keep one price for everyone and stay friendly.", "Pidä sama hinta kaikille ja pysy ystävällisenä."],
    ["Thôi được, em bớt cho anh!", "All right, I'll give you a discount!", "No hyvä on, saat alennusta!"],
    ["Dạ giá này em tính như nhau cho mọi khách ạ.", "This is the same price for all my clients.", "Tämä hinta on sama kaikille asiakkailleni."],
    [["Cười nhẹ.", "Smile a little.", "Hymyile kevyesti."], ["Nói giá như nhau cho mọi khách.", "Say the price is the same for everyone.", "Kerro, että hinta on sama kaikille."], ["Cảm ơn khách.", "Thank the client.", "Kiitä asiakasta."]]
  ),
  talk(
    "noi-gi-phat-sinh-them-tien", 17,
    ["Phát sinh thêm tiền, báo lúc nào?", "An extra cost comes up: when do you say it?", "Tulee lisäkuluja: milloin kerrot niistä?"],
    ["Báo trước khi làm và chờ khách đồng ý.", "Say it before you do the work, and wait for a yes.", "Kerro ennen työn tekemistä ja odota hyväksyntää."],
    ["Tại móng chị gãy, em phải nối!", "Your nail was broken, I had to extend it!", "Kyntesi oli katkennut, pakko oli pidentää!"],
    ["Ngón này phải nối, thêm năm euro. Chị đồng ý thì em mới làm ạ.", "This nail needs an extension, five euros more. I'll only do it if you agree.", "Tämä kynsi pitää pidentää, viisi euroa lisää. Teen sen vain, jos sopii sinulle."],
    [["Dừng tay trước.", "Stop first.", "Pysähdy ensin."], ["Nói giá thêm. Giá trong video chỉ là ví dụ.", "Give the extra price. The price in the video is only an example.", "Kerro lisähinta. Videon hinta on vain esimerkki."], ["Chờ khách đồng ý.", "Wait for the client to agree.", "Odota asiakkaan hyväksyntää."]],
    ["noi-gi-bao-gia-truoc"]
  ),
  talk(
    "noi-gi-mong-bong-sau-ba-ngay", 15,
    ["Móng bong sau ba ngày", "The gel lifts after three days", "Geeli irtoaa kolmen päivän jälkeen"],
    ["Xem móng trước rồi sửa, đừng đổ lỗi cho khách.", "Look at the nail and fix it; don't blame the client.", "Katso kynsi ja korjaa se, älä syytä asiakasta."],
    ["Chắc chị rửa chén nhiều!", "You must be washing too many dishes!", "Tiskaat varmaan liikaa!"],
    ["Chị đưa em xem nhé. Em sửa ngón này cho chị ngay.", "Let me have a look. I'll fix this nail for you right away.", "Annapa, kun katson. Korjaan tämän kynnen sinulle heti."],
    [["Đừng đổ lỗi.", "Don't blame.", "Älä syytä."], ["Xem móng trước.", "Look at the nail first.", "Katso ensin kynsi."], ["Sửa ngay.", "Fix it right away.", "Korjaa heti."]],
    ["noi-gi-giu-duoc-bao-lau"]
  ),
  talk(
    "noi-gi-khach-doi-tra-tien", 16,
    ["Khách đòi trả lại tiền", "The client wants a refund", "Asiakas vaatii rahoja takaisin"],
    ["Nghe hết câu và mời chủ tiệm ra cùng giải quyết.", "Hear the client out and bring in the owner.", "Kuuntele loppuun ja pyydä omistaja mukaan."],
    ["Làm rồi không trả đâu!", "It's done, no refunds!", "Työ on tehty, rahoja ei palauteta!"],
    ["Em nghe chị rồi. Để em mời chủ tiệm ra nói chuyện với chị nhé.", "I hear you. Let me ask the owner to come and talk with you.", "Ymmärrän. Pyydän omistajan juttelemaan kanssasi."],
    [["Nghe hết câu.", "Hear the client out.", "Kuuntele loppuun."], ["Đừng cãi.", "Don't argue.", "Älä väittele."], ["Mời chủ tiệm ra.", "Bring in the owner.", "Pyydä omistaja paikalle."]],
    ["noi-gi-khach-lon-tieng"]
  ),
  talk(
    "noi-gi-khach-cham-mot-sao", 15,
    ["Khách chấm một sao", "A one-star review", "Yhden tähden arvostelu"],
    ["Cảm ơn, không cãi và mời khách quay lại để sửa.", "Say thank you, don't argue and invite the client back.", "Kiitä, älä väittele ja kutsu asiakas takaisin."],
    ["Chị nói không đúng!", "That's not true!", "Tuo ei pidä paikkaansa!"],
    ["Cảm ơn chị đã góp ý. Chị ghé tiệm, để em sửa lại cho chị nhé.", "Thank you for your feedback. Please come by and let me put it right.", "Kiitos palautteestasi. Tule käymään, niin korjaan asian."],
    [["Cảm ơn trước.", "Say thank you first.", "Kiitä ensin."], ["Đừng cãi.", "Don't argue.", "Älä väittele."], ["Mời khách quay lại.", "Invite the client back.", "Kutsu asiakas takaisin."]],
    ["noi-gi-xin-danh-gia"]
  ),
  talk(
    "noi-gi-the-khong-tra-duoc", 15,
    ["Thẻ của khách không trả được", "The client's card doesn't work", "Asiakkaan kortti ei toimi"],
    ["Giữ thể diện cho khách bằng cách nói về cái máy, không nói về tiền.", "Save the client's face: talk about the machine, not their money.", "Säästä asiakas nololta tilanteelta: puhu laitteesta, älä rahasta."],
    ["Thẻ chị hết tiền rồi!", "There's no money on your card!", "Kortillasi ei ole katetta!"],
    ["Máy chưa nhận thẻ ạ. Mình thử lại, hay chị trả cách khác?", "The machine hasn't taken the card. Shall we try again, or would you like to pay another way?", "Laite ei hyväksynyt korttia. Kokeillaanko uudelleen, vai maksatko toisella tavalla?"],
    [["Nói nhỏ thôi.", "Speak quietly.", "Puhu hiljaa."], ["Đừng đoán lý do.", "Don't guess the reason.", "Älä arvaile syytä."], ["Đưa cách trả khác.", "Offer another way to pay.", "Tarjoa toista maksutapaa."]]
  ),

  /* ── Bringing clients back ── */
  talk(
    "noi-gi-xin-danh-gia", 15,
    ["Xin khách viết đánh giá", "Asking for a review", "Pyydä asiakkaalta arvostelua"],
    ["Xin lời thật lòng lúc khách đang vui, đừng xin năm sao.", "Ask for honest words while the client is happy, not for five stars.", "Pyydä vilpitöntä palautetta, kun asiakas on iloinen, älä viittä tähteä."],
    ["Cho em năm sao nha chị!", "Give me five stars, please!", "Annathan viisi tähteä!"],
    ["Chị viết vài dòng thật lòng trên Google giúp em nhé?", "Would you write a few honest lines on Google for me?", "Kirjoittaisitko muutaman vilpittömän rivin Googleen?"],
    [["Chờ khách khen.", "Wait for a compliment.", "Odota kehua."], ["Xin lời thật lòng.", "Ask for honest words.", "Pyydä vilpitöntä palautetta."], ["Cảm ơn khách.", "Thank the client.", "Kiitä asiakasta."]],
    ["noi-gi-khach-khen-dep"]
  ),
  talk(
    "noi-gi-de-chi-goi-sau", 15,
    ["Khách nói: “Để chị gọi sau”", "“I'll call you later”", "”Soitan myöhemmin”"],
    ["Đưa một ngày cụ thể và giữ chỗ trước cho khách.", "Offer a specific day and hold the slot.", "Ehdota tiettyä päivää ja pidä aika varattuna."],
    ["Dạ, vậy thôi!", "Oh, okay then!", "No, selvä sitten!"],
    ["Ba tuần nữa em còn thứ năm. Em giữ cho chị, cần thì mình đổi nhé?", "I have a Thursday free in three weeks. Shall I hold it, and we can change it if needed?", "Kolmen viikon päästä on vapaa torstai. Pidänkö sen sinulle, ja vaihdetaan tarvittaessa?"],
    [["Đưa ngày cụ thể.", "Offer a specific day.", "Ehdota tiettyä päivää."], ["Giữ chỗ trước.", "Hold the slot.", "Pidä aika varattuna."], ["Cho khách đổi.", "Let the client change it.", "Anna asiakkaan vaihtaa aikaa."]],
    ["lich-hen"]
  ),
  talk(
    "noi-gi-khach-cu-tro-lai", 15,
    ["Khách cũ lâu ngày trở lại", "An old client comes back", "Vanha asiakas palaa pitkän ajan jälkeen"],
    ["Mừng khách trước, đừng hỏi khách đã đi đâu.", "Show you are glad, and don't ask where they have been.", "Ilahdu äläkä kysy, missä asiakas on käynyt."],
    ["Lâu quá, chị đi tiệm khác hả?", "It's been ages, did you go to another salon?", "Onpa siitä aikaa, kävitkö muualla?"],
    ["Gặp lại chị em mừng quá! Làm như lần trước hay đổi mới ạ?", "It's so good to see you again! Same as last time, or something new?", "Ihana nähdä taas! Tehdäänkö sama kuin viimeksi vai jotain uutta?"],
    [["Mừng khách trước.", "Show you are glad first.", "Ilahdu ensin."], ["Đừng hỏi đi đâu.", "Don't ask where they went.", "Älä kysy, missä hän kävi."], ["Nhắc lần trước.", "Mention the last visit.", "Mainitse edellinen käynti."]]
  ),
  talk(
    "noi-gi-khach-muon-tho-khac", 15,
    ["Khách chỉ muốn thợ khác", "The client only wants your colleague", "Asiakas haluaa vain toisen tekijän"],
    ["Không tự ái, nói ngày thợ đó làm và để khách chọn.", "Don't take it personally: give that person's day and let the client choose.", "Älä loukkaannu: kerro, milloin toinen on töissä, ja anna asiakkaan valita."],
    ["Em làm cũng vậy mà!", "I do it just the same!", "Minä teen ihan samalla tavalla!"],
    ["Dạ Anna làm thứ sáu. Chị đợi Anna, hay hôm nay để em làm ạ?", "Anna works on Friday. Would you like to wait for her, or shall I do it today?", "Anna on töissä perjantaina. Odotatko häntä, vai teenkö minä tänään?"],
    [["Đừng tự ái.", "Don't take it personally.", "Älä loukkaannu."], ["Nói ngày thợ đó làm.", "Say when that person works.", "Kerro, milloin toinen on töissä."], ["Để khách chọn.", "Let the client choose.", "Anna asiakkaan valita."]]
  ),

  /* ── With the owner and colleagues ── */
  talk(
    "noi-gi-dong-nghiep-muon-do", 16,
    ["Đồng nghiệp mượn đồ không trả", "A colleague borrows and doesn't return", "Työkaveri lainaa eikä palauta"],
    ["Nói giờ mình cần và chỗ để lại, thay vì trách.", "Say when you need it and where to leave it, instead of scolding.", "Kerro, milloin tarvitset sen ja mihin sen voi jättää, äläkä moiti."],
    ["Lần nào cũng lấy đồ của em!", "You always take my things!", "Aina otat minun tavaroitani!"],
    ["Hai giờ em cần cái máy này. Chị dùng xong để lại đây giúp em nhé?", "I need this machine at two. Could you put it back here when you're done?", "Tarvitsen tätä konetta kahdelta. Laitatko sen tähän, kun olet valmis?"],
    [["Nói giờ mình cần.", "Say when you need it.", "Kerro, milloin tarvitset sen."], ["Chỉ chỗ để lại.", "Show where to put it.", "Näytä, mihin sen voi jättää."], ["Nói nhẹ nhàng.", "Say it kindly.", "Sano se ystävällisesti."]]
  ),
  talk(
    "noi-gi-xin-nghi-phep", 15,
    ["Xin chủ nghỉ phép", "Asking the owner for time off", "Pyydä omistajalta vapaata"],
    ["Xin sớm, nói rõ ngày và xem lịch khách trước.", "Ask early, give the dates and check your bookings first.", "Pyydä ajoissa, kerro päivät ja tarkista ensin varauksesi."],
    ["Tuần sau em nghỉ nha!", "I'm off next week!", "Olen ensi viikolla vapaalla!"],
    ["Em xin nghỉ từ ngày mười tới mười bốn. Lịch đó em chưa có khách ạ.", "I'd like to take the tenth to the fourteenth off. I have no clients booked then.", "Haluaisin olla vapaalla kymmenennestä neljänteentoista. Minulla ei ole silloin asiakkaita."],
    [["Xin sớm.", "Ask early.", "Pyydä ajoissa."], ["Nói rõ ngày.", "Give exact dates.", "Kerro tarkat päivät."], ["Xem lịch khách trước.", "Check your bookings first.", "Tarkista ensin varauksesi."]],
    ["noi-gi-chu-giao-them"]
  ),
  talk(
    "noi-gi-lam-hong-bao-chu", 15,
    ["Làm hỏng rồi, báo chủ sao?", "You made a mistake: how do you tell the owner?", "Teit virheen: miten kerrot omistajalle?"],
    ["Nhận lỗi, nói thật và đưa luôn cách sửa.", "Own it, be honest and bring a solution.", "Myönnä virhe, ole rehellinen ja ehdota ratkaisua."],
    ["Không phải tại em!", "It wasn't my fault!", "Ei ollut minun vikani!"],
    ["Em làm hỏng một bộ, em xin lỗi khách rồi. Em xin sửa miễn phí nhé?", "I spoiled a set and apologised to the client. May I redo it free of charge?", "Yksi setti epäonnistui ja pyysin asiakkaalta anteeksi. Saanko korjata sen veloituksetta?"],
    [["Nhận lỗi.", "Admit the mistake.", "Myönnä virhe."], ["Nói thật.", "Be honest.", "Ole rehellinen."], ["Đưa cách sửa.", "Suggest how to fix it.", "Ehdota korjausta."]],
    ["noi-gi-lam-sai-mong"]
  ),

  /* ── Twelve more everyday moments ── */
  talk(
    "noi-gi-khach-dan-con-nho", 16,
    ["Khách dẫn con nhỏ theo", "The client brings a small child", "Asiakas tuo pienen lapsen mukaan"],
    ["Cho bé chỗ ngồi và đồ vẽ để mẹ yên tâm làm.", "Give the child a seat and something to draw, so the parent can relax.", "Anna lapselle paikka ja piirustusvälineet, niin vanhempi voi rentoutua."],
    ["Chị giữ bé giùm, ồn quá!", "Please control your child, it's too loud!", "Pidä lapsesi kurissa, täällä on liian meluisaa!"],
    ["Bé ngồi đây với chị nhé. Em có giấy với bút màu cho bé vẽ.", "Your little one can sit here with you. I have paper and coloured pencils.", "Lapsi voi istua tässä vieressäsi. Minulla on paperia ja värikyniä."],
    [["Chào bé trước.", "Say hello to the child first.", "Tervehdi ensin lasta."], ["Cho bé chỗ ngồi, xa máy và hóa chất.", "Give the child a seat away from machines and chemicals.", "Anna lapselle paikka kaukana laitteista ja kemikaaleista."], ["Đưa giấy và bút màu.", "Offer paper and pencils.", "Anna paperia ja kyniä."]]
  ),
  talk(
    "noi-gi-khach-can-gap", 15,
    ["Khách cần xong trong ba mươi phút", "The client has only thirty minutes", "Asiakkaalla on vain puoli tuntia"],
    ["Nói việc làm kịp thay vì nói không kịp.", "Say what you can do in time, not what you can't.", "Kerro, mitä ehdit tehdä, älä sitä, mitä et ehdi."],
    ["Gấp vậy ai làm kịp!", "Who could finish that fast!", "Kuka nyt noin nopeasti ehtisi!"],
    ["Ba mươi phút thì em sơn gọn một màu cho chị. Vậy được không ạ?", "In thirty minutes I can do a neat single colour. Would that be all right?", "Puolessa tunnissa ehdin lakata siististi yhdellä värillä. Sopiiko se?"],
    [["Nói việc làm kịp.", "Say what you can finish.", "Kerro, mitä ehdit."], ["Đừng hứa quá.", "Don't overpromise.", "Älä lupaa liikaa."], ["Hỏi khách trước khi làm.", "Ask the client before you start.", "Kysy asiakkaalta ennen aloitusta."]]
  ),
  talk(
    "noi-gi-hai-ban-cung-luc", 16,
    ["Hai người bạn muốn làm cùng lúc", "Two friends want to be done together", "Kaksi ystävää haluaa hoidon yhtä aikaa"],
    ["Nói rõ ai trước, đợi bao lâu, và đưa một giờ có hai thợ.", "Say who goes first and how long it takes, and offer a time with two technicians.", "Kerro, kumpi on ensin ja kauanko kestää, ja ehdota aikaa, jolloin tekijöitä on kaksi."],
    ["Một người đợi đi chị!", "One of you has to wait!", "Toinen saa odottaa!"],
    ["Em làm chị trước, bốn mươi phút nữa tới bạn chị. Hay mình hẹn giờ có hai thợ?", "I'll start with you, and your friend is next in forty minutes. Or shall we book a time with two technicians?", "Aloitan sinusta, ja ystäväsi vuoro on neljänkymmenen minuutin päästä. Vai varataanko aika, jolloin meitä on kaksi?"],
    [["Nói rõ ai trước.", "Say who goes first.", "Kerro, kumpi on ensin."], ["Nói đợi bao lâu.", "Say how long the wait is.", "Kerro odotusaika."], ["Đưa giờ khác.", "Offer another time.", "Ehdota toista aikaa."]]
  ),
  talk(
    "noi-gi-khach-khiem-nha", 16,
    ["Khách nói lời khiếm nhã", "A client makes an inappropriate remark", "Asiakas puhuu sopimattomasti"],
    ["Nói thẳng giới hạn bằng giọng bình tĩnh. Bạn không có lỗi.", "State your limit in a calm voice. It is not your fault.", "Kerro rajasi rauhallisesti. Vika ei ole sinussa."],
    ["Dạ, anh kỳ quá à!", "Oh, you're so naughty!", "Voi, olet sinä hassu!"],
    ["Em không thoải mái với câu đó. Mình chỉ nói chuyện làm móng nhé anh.", "I'm not comfortable with that. Let's just talk about your nails.", "Tuo tuntuu minusta epämukavalta. Puhutaan vain kynsistä."],
    [["Nói thẳng, đừng cười cho qua.", "Say it directly; don't laugh it off.", "Sano suoraan äläkä naura sitä pois."], ["Giữ giọng bình tĩnh.", "Keep your voice calm.", "Pidä ääni rauhallisena."], ["Khách còn nói nữa hoặc đụng chạm thì dừng làm và gọi chủ.", "If it goes on, or the client touches you, stop working and call the owner.", "Jos se jatkuu tai asiakas koskettaa sinua, lopeta työ ja kutsu omistaja."]],
    ["noi-gi-khach-lon-tieng"]
  ),
  talk(
    "noi-gi-khach-ngu-quen", 16,
    ["Khách ngủ quên, cần đổi tay", "The client has dozed off and you need the other hand", "Asiakas nukahti ja tarvitset toisen käden"],
    ["Gọi thật nhỏ để khách được nghỉ tiếp.", "Speak softly so the client can go on resting.", "Puhu hiljaa, jotta asiakas voi jatkaa lepäämistä."],
    ["Dậy đi chị ơi!", "Wake up!", "Herätys!"],
    ["Chị ơi, em xin tay bên kia ạ. Chị cứ nghỉ tiếp nhé.", "May I have your other hand, please? Just keep resting.", "Saisinko toisen käden? Lepää vain rauhassa."],
    [["Gọi thật nhỏ.", "Speak very softly.", "Puhu aivan hiljaa."], ["Xin đổi tay.", "Ask for the other hand.", "Pyydä toinen käsi."], ["Để khách nghỉ tiếp.", "Let the client rest.", "Anna asiakkaan levätä."]],
    ["noi-gi-khach-met"]
  ),
  talk(
    "noi-gi-khach-noi-dien-thoai-to", 15,
    ["Khách nói điện thoại lớn tiếng", "The client is loud on the phone", "Asiakas puhuu kovaan ääneen puhelimessa"],
    ["Lại gần, xin nhẹ nhàng và nói lý do.", "Go closer, ask gently and give the reason.", "Mene lähelle, pyydä ystävällisesti ja kerro syy."],
    ["Chị nói nhỏ lại coi!", "Keep your voice down!", "Puhu nyt hiljempaa!"],
    ["Chị nói nhỏ giúp em một chút nhé? Khách bên cạnh đang nghỉ ạ.", "Could you speak a little more quietly, please? The client next to you is resting.", "Voisitko puhua vähän hiljempaa? Viereinen asiakas lepää."],
    [["Lại gần.", "Go closer.", "Mene lähelle."], ["Xin nhẹ nhàng.", "Ask gently.", "Pyydä ystävällisesti."], ["Nói lý do.", "Give the reason.", "Kerro syy."]]
  ),
  talk(
    "noi-gi-khach-tu-cay-gel", 18,
    ["Khách tự cạy gel ở nhà", "The client peeled off the gel at home", "Asiakas repi geelin irti kotona"],
    ["Không la khách, làm nhẹ tay và mời lần sau ghé tháo.", "Don't scold: work gently and offer proper removal next time.", "Älä toru: työskentele kevyesti ja tarjoa ensi kerralla poistoa."],
    ["Trời, ai biểu chị cạy!", "Oh no, who told you to peel it!", "Voi ei, kuka käski repiä!"],
    ["Móng đang mỏng, em làm nhẹ tay. Lần sau chị ghé, em tháo đúng cách cho.", "Your nails are thin now, so I'll work gently. Next time come by and I'll remove it properly.", "Kyntesi ovat nyt ohuet, joten työskentelen kevyesti. Tule ensi kerralla käymään, niin poistan geelin oikein."],
    [["Đừng la khách.", "Don't scold.", "Älä toru."], ["Làm nhẹ tay. Móng đau hoặc quá mỏng thì để móng nghỉ.", "Work gently. If the nails hurt or are too thin, let them rest.", "Työskentele kevyesti. Jos kynnet ovat kipeät tai liian ohuet, anna niiden levätä."], ["Mời lần sau ghé tháo.", "Offer removal next time.", "Tarjoa poistoa ensi kerralla."]]
  ),
  talk(
    "noi-gi-giu-mong-o-nha", 15,
    ["Khách hỏi cách giữ móng ở nhà", "“How do I look after them at home?”", "”Miten hoidan kynsiä kotona?”"],
    ["Dặn hai việc dễ nhớ, dễ làm.", "Give two tips that are easy to remember.", "Anna kaksi helposti muistettavaa neuvoa."],
    ["Thì chị giữ kỹ thôi!", "Just be careful!", "Ole vain varovainen!"],
    ["Chị đeo găng khi rửa chén, tối thoa dầu quanh móng nhé.", "Wear gloves when you do the dishes, and put oil around your nails in the evening.", "Käytä hanskoja tiskatessa ja levitä iltaisin öljyä kynsien ympärille."],
    [["Dặn hai việc thôi.", "Give only two tips.", "Anna vain kaksi neuvoa."], ["Nói thật dễ làm.", "Keep them easy to do.", "Pidä ne helppoina."], ["Mời khách nhắn khi cần.", "Invite the client to message you.", "Pyydä laittamaan viestiä tarvittaessa."]],
    ["noi-gi-giu-duoc-bao-lau"]
  ),
  talk(
    "noi-gi-khach-cho-tip", 14,
    ["Khách cho tiền tip", "The client gives you a tip", "Asiakas antaa tippiä"],
    ["Cảm ơn gọn và hẹn gặp lại, tip ít hay nhiều cũng vậy.", "Say a short thank you, whether the tip is big or small.", "Kiitä lyhyesti, oli tippi pieni tai suuri."],
    ["Trời, nhiều vậy chị!", "Wow, that's a lot!", "Vau, noin paljon!"],
    ["Em cảm ơn chị nhiều. Hẹn gặp lại chị nhé!", "Thank you so much. See you again!", "Paljon kiitoksia. Nähdään taas!"],
    [["Nhìn khách.", "Look at the client.", "Katso asiakasta."], ["Cảm ơn gọn.", "Say a short thank you.", "Kiitä lyhyesti."], ["Hẹn gặp lại.", "Say you hope to meet again.", "Toivota tervetulleeksi uudelleen."]],
    ["noi-gi-khach-khen-dep"]
  ),
  talk(
    "noi-gi-khach-quen-do", 15,
    ["Khách để quên đồ ở tiệm", "The client left something behind", "Asiakkaalta jäi tavara salonkiin"],
    ["Tìm ngay, xin số và báo lại dù có hay không.", "Look at once, take a number and call back either way.", "Etsi heti, pyydä numero ja ilmoita joka tapauksessa."],
    ["Đồ chị tự giữ chứ!", "You should look after your own things!", "Pidä itse huolta tavaroistasi!"],
    ["Em tìm ngay ạ. Chị cho em xin số, thấy là em gọi liền.", "I'll look right away. May I have your number? I'll call as soon as I find it.", "Etsin heti. Saisinko numerosi? Soitan heti, kun löydän sen."],
    [["Tìm ngay.", "Look at once.", "Etsi heti."], ["Xin số điện thoại.", "Take a phone number.", "Pyydä puhelinnumero."], ["Báo lại cho khách, dù có hay không.", "Get back to the client whether you find it or not.", "Ilmoita asiakkaalle, löytyi se tai ei."]]
  ),
  talk(
    "noi-gi-khach-ru-lam-rieng", 17,
    ["Khách rủ làm riêng ở nhà", "The client asks you to work privately", "Asiakas pyytää tekemään työn yksityisesti"],
    ["Từ chối nhẹ một câu rồi mời khách đặt ở tiệm.", "Decline kindly in one sentence and offer a salon booking.", "Kieltäydy ystävällisesti yhdellä lauseella ja tarjoa aikaa salongista."],
    ["Dạ, đừng nói chủ em nha!", "Okay, but don't tell my boss!", "Joo, mutta älä kerro pomolle!"],
    ["Em chỉ nhận khách ở tiệm thôi ạ. Em đặt giờ cho chị ở đây nhé?", "I only see clients at the salon. Shall I book you a time here?", "Otan asiakkaita vain salongissa. Varaanko sinulle ajan täältä?"],
    [["Từ chối nhẹ.", "Decline kindly.", "Kieltäydy ystävällisesti."], ["Nói một câu thôi.", "One sentence is enough.", "Yksi lause riittää."], ["Mời đặt ở tiệm.", "Offer a salon booking.", "Tarjoa aikaa salongista."]]
  ),
  talk(
    "noi-gi-sap-dong-cua", 15,
    ["Khách tới lúc sắp đóng cửa", "A client arrives at closing time", "Asiakas tulee juuri ennen sulkemista"],
    ["Nói thật là sắp đóng cửa và đưa ngay giờ sớm nhất.", "Be honest that you are closing and offer the first free time.", "Kerro, että suljette pian, ja tarjoa ensimmäistä vapaata aikaa."],
    ["Tụi em đóng cửa rồi!", "We're closed!", "Olemme jo kiinni!"],
    ["Hôm nay em sắp đóng cửa. Sáng mai mười giờ em làm cho chị nhé?", "I'm about to close for today. Shall I do it for you tomorrow at ten?", "Suljen tältä päivältä pian. Sopisiko huomenaamulla kello kymmenen?"],
    [["Chào khách.", "Greet the client.", "Tervehdi asiakasta."], ["Nói thật.", "Be honest.", "Ole rehellinen."], ["Đưa giờ sớm nhất.", "Offer the first free time.", "Tarjoa ensimmäistä vapaata aikaa."]],
    ["noi-gi-khi-tiem-kin"]
  ),
];

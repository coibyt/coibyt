// The two places in and near Warsaw where the Vietnamese community shops: ul. Bakalarska 11 and Wólka Kosowska.
// Only what the sources say; where a source is a few years old, the text gives its year.
import type { Market } from "./markets";

const WTP = "wtp.waw.pl";

export const PL_MARKETS: Market[] = [
  {
    slug: "bakalarska",
    region: "PL",
    city: "warszawa",
    name: "Bakalarska",
    title: { vi: "Chợ Bakalarska ở Warszawa: hàng Việt, rau thơm, quán ăn", en: "Bakalarska market in Warsaw: Vietnamese food and groceries", fi: "Bakalarskan tori Varsovassa: vietnamilaista ruokaa ja tarvikkeita", pl: "Targowisko Bakalarska w Warszawie: wietnamskie sklepy i jedzenie" },
    lead: {
      vi: "Khu chợ hơn 400 gian ở quận Włochy, có tiệm thực phẩm Việt và khu ăn uống Asian Town. Người Việt gọi đây là chợ hoa.",
      en: "A market of more than 400 stalls in the Włochy district, with Vietnamese grocery shops and the Asian Town food hall.",
      fi: "Yli 400 myyntipaikan tori Włochyn kaupunginosassa. Alueella on vietnamilaisia ruokakauppoja ja Asian Town -ruokahalli.",
      pl: "Ponad 400 stoisk na Włochach, wietnamskie sklepy spożywcze i hala z jedzeniem Asian Town.",
    },
    address: "ul. Bakalarska 11, 02-212 Warszawa",
    lat: 52.192753,
    lng: 20.957873,
    hours: [
      [{ vi: "Các gian chợ", en: "Market stalls", fi: "Torin myyntipaikat", pl: "Stoiska targowe" }, { vi: "khoảng 6:00–17:00, theo sách hướng dẫn thành phố", en: "about 6:00–17:00, according to a city guide", fi: "noin 6.00–17.00 kaupunkioppaan mukaan", pl: "około 6:00–17:00, według przewodnika miejskiego" }],
      [{ vi: "Khu ăn uống Asian Town", en: "Asian Town food hall", fi: "Asian Town -ruokahalli", pl: "Hala Asian Town" }, { vi: "11:00–21:00, từng quán có thể khác", en: "11:00–21:00, single eateries may differ", fi: "11.00–21.00, ravintoloiden ajat voivat vaihdella", pl: "11:00–21:00, poszczególne lokale mogą mieć inne godziny" }],
    ],
    text: {
      vi: {
        sections: [
          { id: "gioi-thieu", title: "Chợ Bakalarska có gì?", paragraphs: ["Chợ mở năm 2010 cho hơn 500 tiểu thương phải rời chợ Jarmark Europa ở sân vận động Stadion Dziesięciolecia. Bây giờ ở đây bán quần áo, đồ gia dụng, trái cây, rau và thực phẩm châu Á, châu Phi. Khu ăn uống **Asian Town** mở tháng 8 năm 2020."] },
          { id: "mua-gi", title: "Mua thực phẩm Việt", paragraphs: ["Một bài hướng dẫn tháng 3 năm 2025 kể những món đã thấy ở các tiệm trong chợ:"], list: ["Rau thơm Việt Nam, mướp đắng", "Thanh long, vải", "Trứng vịt lộn, cua sống", "Phù trúc và các loại bánh Việt"] },
          { id: "an-gi", title: "Ăn ở đâu?", paragraphs: ["Trong Asian Town có **Hanoi Grill** (gian HA4) bán bún chả và vịt quay, và **Bánh mì 3T** (gian HA3). Cùng khu còn có quán Ấn Độ Hindia và quán Hàn Quốc Home BBQ."] },
          { id: "duong-di", title: "Đi đến chợ", paragraphs: [`Tàu điện (tram) số 9 và 15 dừng ở bến Hynka và Włochy-Ratusz. Ga tàu hỏa gần nhất là Warszawa Włochy và Warszawa Rakowiec. Bạn xem giờ chạy trên ${WTP} trước khi đi, vì tuyến có thể đổi.`] },
        ],
        faq: [
          { q: "Chợ Bakalarska mở cửa mấy giờ?", a: "Theo sách hướng dẫn thành phố, các gian chợ mở khoảng 6:00–17:00. Khu ăn uống Asian Town mở 11:00–21:00. Mua rau và đồ tươi thì bạn nên đi buổi sáng." },
          { q: "Chợ ở địa chỉ nào?", a: "ul. Bakalarska 11, 02-212 Warszawa, quận Włochy." },
        ],
      },
      en: {
        sections: [
          { id: "gioi-thieu", title: "What is at Bakalarska?", paragraphs: ["The market opened in 2010 for more than 500 traders who had to leave Jarmark Europa, the market at the old Stadion Dziesięciolecia. Today it sells clothes, household goods, fruit, vegetables and food from Asia and Africa. The **Asian Town** food hall followed in August 2020."] },
          { id: "mua-gi", title: "Vietnamese groceries", paragraphs: ["A guide from March 2025 lists what its author found in the shops here:"], list: ["Fresh Vietnamese herbs and bitter melon", "Dragon fruit and lychees", "Balut eggs and live crabs", "Yuba (tofu skin) and Vietnamese cakes"] },
          { id: "an-gi", title: "Where to eat", paragraphs: ["In Asian Town, **Hanoi Grill** (unit HA4) serves bún chả and roast duck, and **Bánh mì 3T** (unit HA3) sells Vietnamese sandwiches. The hall also has Hindia with Indian food and Home BBQ with Korean food."] },
          { id: "duong-di", title: "Getting there", paragraphs: [`Trams 9 and 15 stop at Hynka and Włochy-Ratusz. The nearest railway stations are Warszawa Włochy and Warszawa Rakowiec. Routes can change, so check ${WTP} before you go.`] },
        ],
        faq: [
          { q: "When is Bakalarska market open?", a: "A city guide gives about 6:00–17:00 for the stalls. The Asian Town food hall is open 11:00–21:00." },
          { q: "What is the address?", a: "ul. Bakalarska 11, 02-212 Warszawa, in the Włochy district." },
        ],
      },
      fi: {
        sections: [
          { id: "gioi-thieu", title: "Mitä Bakalarskassa on?", paragraphs: ["Tori avattiin vuonna 2010 yli 500 kauppiaalle, jotka joutuivat lähtemään vanhan Stadion Dziesięciolecia -stadionin Jarmark Europa -torilta. Nykyään täällä myydään vaatteita, taloustavaroita, hedelmiä, vihanneksia sekä aasialaista ja afrikkalaista ruokaa. **Asian Town** -ruokahalli avattiin elokuussa 2020."] },
          { id: "mua-gi", title: "Vietnamilaisia elintarvikkeita", paragraphs: ["Maaliskuussa 2025 julkaistun oppaan kirjoittaja löysi torin kaupoista muun muassa näitä:"], list: ["Tuoreita vietnamilaisia yrttejä ja karvasmelonia", "Pitaijaa ja litsejä", "Balut-munia ja eläviä rapuja", "Yubaa (tofunahkaa) ja vietnamilaisia leivonnaisia"] },
          { id: "an-gi", title: "Missä syödä?", paragraphs: ["Asian Townissa **Hanoi Grill** (paikka HA4) tarjoaa bún chả -annoksia ja paahdettua ankkaa, ja **Bánh mì 3T** (paikka HA3) myy vietnamilaisia täytettyjä patonkeja. Hallissa ovat myös intialainen Hindia ja korealainen Home BBQ."] },
          { id: "duong-di", title: "Näin pääset perille", paragraphs: [`Raitiovaunut 9 ja 15 pysähtyvät pysäkeillä Hynka ja Włochy-Ratusz. Lähimmät rautatieasemat ovat Warszawa Włochy ja Warszawa Rakowiec. Reitit voivat muuttua, joten tarkista ne osoitteesta ${WTP}.`] },
        ],
        faq: [
          { q: "Milloin Bakalarskan tori on auki?", a: "Kaupunkioppaan mukaan myyntipaikat ovat auki noin 6.00–17.00. Asian Town -ruokahalli on auki 11.00–21.00." },
          { q: "Mikä on torin osoite?", a: "ul. Bakalarska 11, 02-212 Warszawa, Włochyn kaupunginosa." },
        ],
      },
      pl: {
        sections: [
          { id: "gioi-thieu", title: "Co jest na Bakalarskiej?", paragraphs: ["Targowisko powstało w 2010 roku dla ponad 500 kupców, którzy musieli opuścić Jarmark Europa przy Stadionie Dziesięciolecia. Dziś kupisz tu odzież, artykuły domowe, owoce, warzywa oraz żywność z Azji i Afryki. Hala z jedzeniem **Asian Town** działa od sierpnia 2020 roku."] },
          { id: "mua-gi", title: "Wietnamskie produkty", paragraphs: ["Autorka przewodnika z marca 2025 roku znalazła w tutejszych sklepach między innymi:"], list: ["świeże wietnamskie zioła i gorzki melon (przepękla)", "pitaje i liczi", "jaja balut i żywe kraby", "yubę (kożuch sojowy) i wietnamskie ciasta"] },
          { id: "an-gi", title: "Gdzie zjeść?", paragraphs: ["W Asian Town **Hanoi Grill** (lokal HA4) podaje bún chả i pieczoną kaczkę, a **Bánh mì 3T** (lokal HA3) wietnamskie kanapki. W hali działa też Hindia z kuchnią indyjską i Home BBQ z kuchnią koreańską."] },
          { id: "duong-di", title: "Dojazd", paragraphs: [`Tramwaje 9 i 15 zatrzymują się na przystankach Hynka i Włochy-Ratusz. Najbliższe stacje kolejowe to Warszawa Włochy i Warszawa Rakowiec. Trasy mogą się zmienić, więc przed wyjazdem sprawdź rozkład na ${WTP}.`] },
        ],
        faq: [
          { q: "W jakich godzinach działa targowisko Bakalarska?", a: "Według przewodnika miejskiego stoiska są czynne około 6:00–17:00. Hala Asian Town jest otwarta 11:00–21:00." },
          { q: "Jaki jest adres targowiska?", a: "ul. Bakalarska 11, 02-212 Warszawa, dzielnica Włochy." },
        ],
      },
    },
    sources: ["https://halabakalarska.pl/asian-town/", "https://www.inyourpocket.com/poland/warsaw/venues/targowisko-bakalarska", "https://nakarmionastarecka.pl/wege-przewodnik-po-bakalarskiej-gdzie-i-co-zjesc/", "https://www.nagroda-architektoniczna.pl/winners/targowisko-bakalarska-asian-town/", "https://pyzamadeinpoland.pl/2020/08/asian-town-bakalarska-w-hali-bakalarska-wreszcie-ruszylo/", "https://www.openstreetmap.org/way/35023413"],
    checked: "2026-12-24",
  },
  {
    slug: "wolka-kosowska",
    region: "PL",
    city: "lesznowola",
    name: "Wólka Kosowska",
    title: { vi: "Wólka Kosowska: khu chợ sỉ người Việt gần Warszawa", en: "Wólka Kosowska: Asian trade centres and food near Warsaw", fi: "Wólka Kosowska: aasialaiset tukkukeskukset Varsovan lähellä", pl: "Wólka Kosowska: centra handlowe i azjatyckie jedzenie pod Warszawą" },
    lead: {
      vi: "Các trung tâm bán sỉ EACC, GD, ASG và ASEAN trên phố Nadrzeczna, xã Lesznowola. Quanh đây có tiệm thực phẩm, quán ăn và dịch vụ của người Việt.",
      en: "The wholesale centres EACC, GD, ASG and ASEAN on ul. Nadrzeczna in the municipality of Lesznowola, with Asian grocery shops, eateries and Vietnamese services around them.",
      fi: "Tukkukeskukset EACC, GD, ASG ja ASEAN sijaitsevat Nadrzeczna-kadulla Lesznowolan kunnassa. Niiden ympärillä on aasialaisia ruokakauppoja, ruokapaikkoja ja vietnaminkielisiä palveluja.",
      pl: "Centra hurtowe EACC, GD, ASG i ASEAN przy ul. Nadrzecznej w gminie Lesznowola, a wokół nich azjatyckie sklepy spożywcze, bary i wietnamskie usługi.",
    },
    address: "ul. Nadrzeczna, 05-552 Wólka Kosowska",
    lat: 52.057698,
    lng: 20.858512,
    hours: [
      [{ vi: "EACC, Nadrzeczna 7A", en: "EACC, Nadrzeczna 7A", fi: "EACC, Nadrzeczna 7A", pl: "EACC, Nadrzeczna 7A" }, { vi: "T2–T6 5:00–17:00, T7 6:00–15:00, Chủ nhật nghỉ", en: "Mon–Fri 5:00–17:00, Sat 6:00–15:00, Sun closed", fi: "ma–pe 5.00–17.00, la 6.00–15.00, su suljettu", pl: "pon.–pt. 5:00–17:00, sob. 6:00–15:00, niedz. zamknięte" }],
      [{ vi: "GD Poland", en: "GD Poland", fi: "GD Poland", pl: "GD Poland" }, { vi: "T2–T6 7:00–16:00, T7 8:00–14:00, Chủ nhật nghỉ", en: "Mon–Fri 7:00–16:00, Sat 8:00–14:00, Sun closed", fi: "ma–pe 7.00–16.00, la 8.00–14.00, su suljettu", pl: "pon.–pt. 7:00–16:00, sob. 8:00–14:00, niedz. zamknięte" }],
      [{ vi: "ASG, Nadrzeczna 7C", en: "ASG, Nadrzeczna 7C", fi: "ASG, Nadrzeczna 7C", pl: "ASG, Nadrzeczna 7C" }, { vi: "T2–T6 8:00–16:00, T7 8:00–14:00, Chủ nhật nghỉ", en: "Mon–Fri 8:00–16:00, Sat 8:00–14:00, Sun closed", fi: "ma–pe 8.00–16.00, la 8.00–14.00, su suljettu", pl: "pon.–pt. 8:00–16:00, sob. 8:00–14:00, niedz. zamknięte" }],
    ],
    text: {
      vi: {
        sections: [
          { id: "gioi-thieu", title: "Wólka Kosowska là nơi nào?", paragraphs: ["Đây là khu bán sỉ của người châu Á ở phía nam Warszawa. Trung tâm GD có từ đầu những năm 1990, ASG và EACC mở năm 2002. Người Việt buôn bán ở đây từ cuối những năm 1990.", "EACC bán quần áo, giày dép, túi, đồ chơi, chăn ga, mỹ phẩm và đồ điện nhỏ. GD chuyên quần áo và giày dép."] },
          { id: "mua-gi", title: "Mua thực phẩm châu Á", paragraphs: ["Theo một bài hướng dẫn năm 2019, trong khu có nhiều tiệm thực phẩm Việt và một tiệm Trung Quốc, bán:"], list: ["Mì, bún, gạo, cà phê", "Nước chấm và gia vị", "Trái cây, rau và rau thơm tươi", "Đồ bếp, có tiệm bán hải sản sống"] },
          { id: "an-gi", title: "Ăn uống và dịch vụ", paragraphs: ["Quán ăn nằm trên phố Międzynarodowa và trong khu ăn uống của các trung tâm. Quanh đây còn có dịch vụ dịch thuật, việc làm, nhà đất và làm đẹp của người Việt. Gần đó có chùa Việt ở Łazy và Laszczki."] },
          { id: "duong-di", title: "Đi từ Warszawa", paragraphs: [`Xe buýt **721** chạy từ bến P+R Al. Krakowska, dừng ở bến CH Wólka Kosowska ngay giữa các trung tâm. Bạn xem giờ xe trên ${WTP} trước khi đi. Tuyến địa phương L-3 từ Piaseczno cũng đi qua Wólka Kosowska.`] },
        ],
        faq: [
          { q: "Chủ nhật Wólka Kosowska có mở cửa không?", a: "Không. EACC, GD và ASG đều nghỉ Chủ nhật. Bạn nên đi buổi sáng từ thứ Hai đến thứ Bảy." },
          { q: "Đi xe buýt nào từ Warszawa đến Wólka Kosowska?", a: `Xe 721 từ P+R Al. Krakowska, xuống ở CH Wólka Kosowska. Hãy xem lại giờ trên ${WTP}.` },
        ],
      },
      en: {
        sections: [
          { id: "gioi-thieu", title: "What is Wólka Kosowska?", paragraphs: ["It is a cluster of Asian-run wholesale centres south of Warsaw. The GD centre dates from the early 1990s; ASG and EACC opened in 2002. Vietnamese traders have worked here since the late 1990s.", "EACC sells clothes, shoes, bags, toys, bedding, cosmetics and small appliances. GD specialises in clothes and shoes."] },
          { id: "mua-gi", title: "Asian groceries", paragraphs: ["According to a guide from 2019, there are several Vietnamese grocery shops and one Chinese shop here, selling:"], list: ["Noodles, rice and coffee", "Sauces and spices", "Fruit, vegetables and fresh herbs", "Kitchenware and, in some shops, live seafood"] },
          { id: "an-gi", title: "Food and services", paragraphs: ["There are restaurants on ul. Międzynarodowa and food areas inside the halls. The area also has Vietnamese translation, job and estate agencies and beauty salons. Two Vietnamese pagodas stand nearby, in Łazy and Laszczki."] },
          { id: "duong-di", title: "Getting there from Warsaw", paragraphs: [`Bus **721** runs from P+R Al. Krakowska and stops at CH Wólka Kosowska, between the centres. Check the times on ${WTP}. The local L-3 bus from Piaseczno also passes through Wólka Kosowska.`] },
        ],
        faq: [
          { q: "Is Wólka Kosowska open on Sundays?", a: "No. EACC, GD and ASG are all closed on Sundays." },
          { q: "Which bus goes from Warsaw to Wólka Kosowska?", a: `Bus 721 from P+R Al. Krakowska to the stop CH Wólka Kosowska. Check the times on ${WTP}.` },
        ],
      },
      fi: {
        sections: [
          { id: "gioi-thieu", title: "Mikä on Wólka Kosowska?", paragraphs: ["Se on aasialaisten yrittäjien tukkukeskusten alue Varsovan eteläpuolella. GD-keskus on 1990-luvun alusta, ja ASG ja EACC avattiin vuonna 2002. Vietnamilaisia kauppiaita alueella on ollut 1990-luvun lopulta lähtien.", "EACC:ssä myydään vaatteita, kenkiä, laukkuja, leluja, vuodevaatteita, kosmetiikkaa ja pienkoneita. GD on erikoistunut vaatteisiin ja kenkiin."] },
          { id: "mua-gi", title: "Aasialaisia elintarvikkeita", paragraphs: ["Vuoden 2019 oppaan mukaan alueella on useita vietnamilaisia ruokakauppoja ja yksi kiinalainen. Niissä myydään:"], list: ["Nuudeleita, riisiä ja kahvia", "Kastikkeita ja mausteita", "Hedelmiä, vihanneksia ja tuoreita yrttejä", "Keittiötarvikkeita ja joissakin kaupoissa eläviä äyriäisiä"] },
          { id: "an-gi", title: "Ruokaa ja palveluja", paragraphs: ["Ravintoloita on Międzynarodowa-kadulla, ja halleissa on ruokailualueita. Lisäksi alueella on vietnamilaisia käännös-, työnvälitys- ja kiinteistötoimistoja sekä kauneushoitoloita. Lähistöllä on kaksi vietnamilaista pagodia, Łazyssa ja Laszczkissa."] },
          { id: "duong-di", title: "Näin pääset perille Varsovasta", paragraphs: [`Bussi **721** lähtee pysäkiltä P+R Al. Krakowska ja pysähtyy keskusten välissä pysäkillä CH Wólka Kosowska. Tarkista aikataulu osoitteesta ${WTP}. Myös paikallisbussi L-3 Piasecznosta kulkee Wólka Kosowskan kautta.`] },
        ],
        faq: [
          { q: "Onko Wólka Kosowska auki sunnuntaisin?", a: "Ei. EACC, GD ja ASG ovat kaikki sunnuntaisin suljettuina." },
          { q: "Millä bussilla Varsovasta pääsee Wólka Kosowskaan?", a: `Bussilla 721 pysäkiltä P+R Al. Krakowska pysäkille CH Wólka Kosowska. Tarkista aikataulu osoitteesta ${WTP}.` },
        ],
      },
      pl: {
        sections: [
          { id: "gioi-thieu", title: "Czym jest Wólka Kosowska?", paragraphs: ["To zespół azjatyckich centrów hurtowych na południe od Warszawy. Centrum GD działa od początku lat 90., a ASG i EACC otwarto w 2002 roku. Wietnamscy kupcy pracują tu od końca lat 90.", "W EACC kupisz odzież, buty, torby, zabawki, pościel, kosmetyki i drobne AGD. GD specjalizuje się w odzieży i obuwiu."] },
          { id: "mua-gi", title: "Azjatyckie produkty spożywcze", paragraphs: ["Według przewodnika z 2019 roku działa tu kilka wietnamskich sklepów spożywczych i jeden chiński. W ofercie są:"], list: ["makarony, ryż i kawa", "sosy i przyprawy", "owoce, warzywa i świeże zioła", "naczynia i przybory kuchenne, a w niektórych sklepach żywe owoce morza"] },
          { id: "an-gi", title: "Jedzenie i usługi", paragraphs: ["Restauracje znajdziesz przy ul. Międzynarodowej, a w halach są strefy z jedzeniem. Działają tu także wietnamskie biura tłumaczeń, pośrednictwa pracy i nieruchomości oraz salony kosmetyczne. W pobliżu, w Łazach i Laszczkach, stoją wietnamskie pagody."] },
          { id: "duong-di", title: "Dojazd z Warszawy", paragraphs: [`Autobus **721** odjeżdża z P+R Al. Krakowska i zatrzymuje się między centrami, na przystanku CH Wólka Kosowska. Godziny sprawdź na ${WTP}. Przez Wólkę Kosowską przejeżdża też lokalna linia L-3 z Piaseczna.`] },
        ],
        faq: [
          { q: "Czy Wólka Kosowska jest czynna w niedziele?", a: "Nie. EACC, GD i ASG są w niedziele zamknięte." },
          { q: "Jakim autobusem dojechać z Warszawy do Wólki Kosowskiej?", a: `Autobusem 721 z P+R Al. Krakowska do przystanku CH Wólka Kosowska. Godziny sprawdź na ${WTP}.` },
        ],
      },
    },
    sources: ["https://eacc.pl/contact/", "https://gdpoland.pl/o-nas/", "http://www.asg-pl.com/kontakt.php", "https://lesznowola.pl/transport-publiczny/", "https://mazowsze.etnograficzna.pl/destination-item/wolka-kosowska/", "https://queviet.eu/cong-dong/ba-lan/117185-wolka-kosowska-di-ve-dau-la-tuy-o-chung-ta", "https://pyzamadeinpoland.pl/wolka-kosowska/", "https://www.openstreetmap.org/node/1055981777"],
    checked: "2026-12-24",
  },
];

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mong-co-can-tho/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "czy-paznokcie-musza-oddychac",
  lesson: "mong-co-can-tho",
  category: "tips",
  title: "Czy paznokcie muszą oddychać? Prawda o przerwie między kolejnymi hybrydami",
  metaTitle: "Czy paznokcie muszą oddychać? Kiedy zrobić przerwę",
  metaDescription:
    "Czy paznokcie muszą oddychać między hybrydami? Co naprawdę je niszczy, kiedy przestać i zapytać lekarza oraz jak dbać o nie, gdy nosisz hybrydę bez przerwy.",
  keyword: "czy paznokcie muszą oddychać",
  keywords: [
    "czy paznokcie muszą odpocząć od hybrydy",
    "czy trzeba robić przerwę między hybrydami",
    "czy hybryda cały czas szkodzi paznokciom",
    "kiedy dać paznokciom odpocząć",
    "słabe paznokcie po hybrydzie",
    "hybryda przy grzybicy paznokci",
  ],
  excerpt: "Paznokcie nie oddychają, więc „danie im odetchnąć” nie czyni ich zdrowszymi. Paznokcie osłabia sposób zdejmowania i piłowania hybrydy, a są sytuacje, w których naprawdę trzeba przestać.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-soi-mong-khach-bang-den-lup"),
    alt: "Stylistka paznokci w czarnym ubraniu i czarnych rękawiczkach przygląda się z bliska paznokciom klientki przez okrągłą lampę z lupą przy marmurowym biurku w eleganckim salonie",
  },
  takeaways: [
    "**Paznokcie nie oddychają.** Widoczna część paznokcia to keratyna i nie potrzebuje powietrza.",
    "Paznokieć jest odżywiany z **macierzy pod skórą**, przez naczynia krwionośne.",
    "Paznokcie cieńszeją przez **zrywanie hybrydy, zbyt mocne piłowanie powierzchni płytki i złe zdejmowanie**.",
    "Zrób przerwę, gdy paznokieć jest **cienki, bolesny, dziwnie przebarwiony albo podejrzewasz grzybicę**, i przed dalszym malowaniem zapytaj lekarza lub farmaceutę.",
    "Przy prawidłowym podejściu, czyli **z oliwką codziennie i hybrydą zdejmowaną w salonie**, możesz nosić hybrydę bez przerwy, a paznokcie zostają w dobrej kondycji.",
  ],
  intro: [
    "Czy paznokcie muszą oddychać i czy co kilka hybryd trzeba zostawić je gołe, żeby „odetchnęły”? To rada, którą wiele osób słyszy od znajomych i rodziny. Krótka odpowiedź: paznokcie nie oddychają. Nie znaczy to, że nigdy nie potrzebują przerwy. Potrzebują jej z innych powodów, a znajomość prawdziwych powodów pozwala utrzymać je w zdrowiu.",
    "Ten artykuł powstał na podstawie lekcji „Czy paznokcie muszą «oddychać» między hybrydami?” z kursu Moja Beauty w VaraaAi Academy, czyli krótkich filmów dla klientów z salonu Moja Beauty w Helsinkach. Po lekturze będziesz wiedzieć, skąd paznokieć bierze pokarm, co naprawdę mu szkodzi, kiedy przestać i jak dbać o paznokcie między wizytami.",
  ],
  sections: [
    {
      id: "fakt-paznokcie-nie-oddychaja",
      title: "Fakt: paznokcie nie oddychają",
      blocks: [
        { p: "Twarda część paznokcia, którą widzisz i malujesz, nazywa się płytką paznokcia. Składa się z keratyny ułożonej w wiele cienkich, nałożonych na siebie warstw i nie potrzebuje powietrza. Przykrycie jej żelem jej „nie dusi”." },
        { p: "Paznokieć jest odżywiany z macierzy, czyli części ukrytej pod skórą u nasady paznokcia. Tam naczynia krwionośne dostarczają składników odżywczych i powstaje nowy paznokieć, który stopniowo przesuwa się w stronę czubka palca. To, czy paznokieć wyrośnie mocny, czy słaby, nie ma więc nic wspólnego z tym, czy jego powierzchnia jest odsłonięta." },
        { img: { src: img("mat-cat-dau-ngon-tay-goc-mong-va-mach-mau"), alt: "Ilustracja przekroju podłużnego opuszki palca: na górze płytka paznokcia, macierz ukryta pod fałdem skóry, a poniżej naczynia krwionośne", caption: "Płytka paznokcia jest na wierzchu. Paznokieć jest odżywiany z macierzy pod skórą, przez naczynia krwionośne." } },
        { note: "Zostawienie paznokci gołych na kilka tygodni nie czyni ich „zdrowszymi” tak, jak wiele osób sądzi. Jeśli po przerwie wyglądają lepiej, to zwykle dlatego, że uszkodzona część odrosła i została obcięta albo paznokcie nie są już zdejmowane w zły sposób.", kind: "info", title: "Co więc daje „danie im odetchnąć”?" },
      ],
    },
    {
      id: "co-naprawde-oslabia-paznokcie-po-hybrydzie",
      title: "Co naprawdę osłabia paznokcie po hybrydzie",
      blocks: [
        { p: "Gdy paznokcie cieńszeją po okresie noszenia hybrydy, przyczyną są utracone warstwy, a nie brak powietrza. Oto trzy najczęstsze sposoby, w jakie do tego dochodzi:" },
        {
          table: {
            head: ["Co się dzieje", "Co to robi z paznokciem"],
            rows: [
              ["Samodzielne zrywanie hybrydy", "Żel zabiera ze sobą wierzchnią warstwę keratyny"],
              ["Zbyt mocne piłowanie powierzchni", "Każda wizyta zdejmuje kolejną warstwę"],
              ["Złe zdejmowanie", "Zeskrobywanie lub zeszlifowywanie, zanim żel zmięknie, ścienia paznokieć"],
            ],
          },
        },
        { img: { src: img("cha-nham-nhe-mat-mong-truoc-khi-son-gel"), alt: "Stylistka paznokci w czarnych rękawiczkach lekko matowi białym bloczkiem naturalną płytkę klientki, w tle lampa do żelu", caption: "Przed nałożeniem żelu wystarczy zdjąć połysk. Mocniejsze matowienie nie poprawia przyczepności żelu, tylko ścienia paznokieć." } },
        { p: "Zniszczony, cienki paznokieć sam nie robi się znowu grubszy; trzeba poczekać, aż odrośnie nowy. Paznokcie u rąk rosną około 3 mm miesięcznie, a całkowita wymiana paznokcia trwa około 4–6 miesięcy. Artykuł [co robi zdrapywanie hybrydy z paznokciami](lesson:tu-cay-son-gel) wyraźnie pokazuje, jak wygląda paznokieć po zdarciu hybrydy." },
        { img: { src: img("mong-mong-tach-lop-o-dau-mong"), alt: "Zbliżenie na krótki, cienki naturalny paznokieć z rozdwojonym, lekko białym końcem, spoczywający na dłoni technika w czarnej rękawiczce" } },
        { p: "Z kolei paznokieć, który zaraz po prawidłowym zdjęciu hybrydy wygląda na lekko biały i suchy, jest zwykle tylko chwilowo odwodniony przez zmywacz. Po kilku dniach stosowania oliwki do skórek jest mniej suchy." },
        { img: { src: img("mong-trang-kho-sau-khi-thao-gel"), alt: "Zbliżenie na naturalny paznokieć tuż po zdjęciu żelu, powierzchnia lekko biała i sucha, na palcach technika w czarnych rękawiczkach", caption: "Biały i suchy po zdjęciu: zwykle chwilowe odwodnienie, a nie uszkodzenie." } },
      ],
    },
    {
      id: "kiedy-dac-paznokciom-odpoczac",
      title: "Kiedy dać paznokciom odpocząć",
      blocks: [
        { p: "Paznokcie nie potrzebują przerwy, żeby oddychać, ale są sytuacje, w których trzeba przestać nosić hybrydę. Chodzi o przypadki, gdy z paznokciem dzieje się coś złego:" },
        {
          ul: [
            "Paznokieć jest **cienki**, miękki i wygina się pod lekkim naciskiem.",
            "Paznokieć lub skóra wokół niego jest **bolesna**.",
            "Paznokieć jest **dziwnie przebarwiony**: żółtawy, zielonkawy lub brązowawy albo ma nietypowe smugi.",
            "**Podejrzewasz grzybicę** albo paznokieć oddziela się od łożyska.",
          ],
        },
        { img: { src: img("mong-doi-mau-can-hoi-bac-si"), alt: "Zbliżenie na naturalny paznokieć żółknący na końcu i wykazujący oznaki odklejania od łożyska, na dłoni technika w czarnej rękawiczce", caption: "Przebarwiony paznokieć odklejający się od łożyska: przestań i zapytaj lekarza lub farmaceutę." } },
        { note: "Jeśli twoje paznokcie mają którykolwiek z tych objawów, przed dalszym malowaniem zapytaj lekarza lub farmaceutę. Stylistki paznokci nie stawiają diagnoz, a rzetelny salon odmówi pracy na problematycznym paznokciu, dopóki nie zostanie sprawdzony.", kind: "warn", title: "Najpierw zapytaj lekarza" },
        { p: "W czasie przerwy trzymaj paznokcie krótkie, żeby cienkie łamały się rzadziej, codziennie nakładaj oliwkę do skórek i poczekaj, aż odrośnie nowy paznokieć. Gdy paznokcie znów będą w porządku albo lekarz powie, że można, wrócisz do zwykłej rutyny." },
      ],
    },
    {
      id: "noszenie-hybrydy-bez-przerwy-i-zdrowe-paznokcie",
      title: "Noszenie hybrydy bez przerwy i zdrowe paznokcie",
      blocks: [
        { p: "Lekcja ujmuje to prosto: przy prawidłowym podejściu hybrydę można nosić bez przerwy, a paznokcie zostają w porządku. „Prawidłowo” sprowadza się do kilku prostych nawyków:" },
        {
          ol: [
            "**Codziennie nakładaj oliwkę do skórek** na paznokieć i skórę wokół niego, także w czasie noszenia hybrydy.",
            "**Zdejmuj hybrydę w salonie**: najpierw ją zmiękczyć, potem delikatnie unieść, bez zrywania i bez skrobania.",
            "**Nie używaj paznokci jako narzędzi** i zakładaj rękawiczki do długich prac w wodzie.",
            "**Umawiaj uzupełnianie na czas**, żeby żel nie przesuwał się w stronę końca i nie sprawiał, że paznokieć łatwiej się łamie.",
          ],
        },
        { img: { src: img("nho-dau-duong-quanh-mong-son-gel"), alt: "Stylistka paznokci w czarnych rękawiczkach nakrapla złotą oliwkę do skórek na skórę przy nasadzie czerwonego żelowego paznokcia klientki na poduszce do manicure" } },
        { p: "Jeśli twoje paznokcie są z natury cienkie i często się łamią, zapytaj stylistkę o BIAB: warstwa żelu budującego sprawia, że paznokieć nie jest codziennie zaginany do tyłu. Różnicę wyjaśnia artykuł [BIAB czy hybryda](lesson:gel-biab-bot-gelx). Nawyki, przez które hybryda odchodzi wcześniej i kuszą, żeby ją zerwać, opisuje artykuł [5 nawyków, przez które hybryda odchodzi](lesson:5-thoi-quen-gel-bong)." },
      ],
    },
    {
      id: "zapytaj-salon-przed-kolejnym-zestawem",
      title: "Zapytaj salon przed kolejnym zestawem",
      blocks: [
        { p: "Nie wiesz, czy z paznokciami wszystko w porządku i czy trzeba przestać? Zrób zdjęcie paznokci i najpierw [napisz do salonu](lesson:chat-voi-salon), a gdy będziesz już wiedzieć, [zarezerwuj wizytę online](lesson:dat-lich-online). Ta lekcja pochodzi z salonu Moja Beauty w Helsinkach, a jego usługi zobaczysz i wizytę zarezerwujesz na [stronie rezerwacji Moja Beauty](/b/moja-beauty). Od strony stylistki artykuł [czy zdejmowanie hybrydy niszczy paznokcie](lesson:thao-gel-hieu-dung) szczegółowo wyjaśnia, dlaczego paznokcie cieńszeją i kiedy poradzić klientce przerwę." },
      ],
    },
  ],
  faq: [
    {
      q: "Czy paznokcie muszą oddychać?",
      a: "Nie. Widoczna część paznokcia to keratyna i nie potrzebuje powietrza. Paznokieć jest odżywiany z macierzy pod skórą przez naczynia krwionośne, więc pokrycie powierzchni żelem nie pozbawia go powietrza.",
    },
    {
      q: "Czy trzeba robić przerwę między hybrydami?",
      a: "Nie, jeśli twoje paznokcie są zdrowe, a hybryda jest prawidłowo nakładana i zdejmowana. Zrób przerwę, gdy paznokieć jest cienki, bolesny, dziwnie przebarwiony albo podejrzewasz grzybicę, i przed dalszym malowaniem zapytaj lekarza lub farmaceutę.",
    },
    {
      q: "Czy ciągłe noszenie hybrydy szkodzi paznokciom?",
      a: "Przy prawidłowym podejściu hybrydę można nosić bez przerwy, a paznokcie zostają w porządku. Liczy się to, żeby hybrydę zdejmować w salonie, nigdy jej nie zrywać, nie piłować zbyt mocno powierzchni paznokcia i między wizytami codziennie stosować oliwkę do skórek.",
    },
    {
      q: "Dlaczego moje paznokcie są słabe i cienkie po hybrydzie?",
      a: "Paznokcie cieńszeją, bo zostały zdarte warstwy, a nie z braku powietrza. Trzy najczęstsze przyczyny to zrywanie hybrydy, zbyt mocne piłowanie powierzchni paznokcia i złe zdejmowanie. Ścieniony paznokieć staje się mocniejszy dopiero wtedy, gdy odrasta nowy.",
    },
    {
      q: "Czy można robić hybrydę przy grzybicy paznokci?",
      a: "Lepiej nie. Jeśli paznokieć jest dziwnie przebarwiony lub pogrubiony albo podejrzewasz grzybicę, przestań i najpierw zapytaj lekarza lub farmaceutę. Do hybrydy wróć dopiero wtedy, gdy paznokieć zostanie sprawdzony i usłyszysz, że jest w porządku.",
    },
  ],
  related: ["tu-cay-son-gel", "5-thoi-quen-gel-bong", "gel-biab-bot-gelx", "thao-gel-hieu-dung"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-soi-da-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "typy-cery-i-stany-skory",
  lesson: "spa-soi-da-hieu-dung",
  category: "spa",
  title: "Typy cery i stany skóry: cera tłusta, sucha, mieszana i wrażliwa oraz czym różni się typ od stanu",
  metaTitle: "Typy cery: tłusta, sucha, mieszana, wrażliwa i stany skóry",
  metaDescription:
    "Typy cery i czym różnią się od stanów skóry: dlaczego cera tłusta może być odwodniona, na co patrzy analiza skóry i kiedy skierować klientkę do lekarza.",
  keyword: "typy cery",
  keywords: [
    "typy cery charakterystyka",
    "typ cery a stan skóry",
    "cera sucha czy odwodniona",
    "cera tłusta odwodniona",
    "cera mieszana jak rozpoznać",
    "cera wrażliwa jak rozpoznać",
    "karta konsultacji kosmetycznej",
  ],
  excerpt: "Pięć typów cery, pięć najczęstszych stanów skóry i dlaczego nigdy nie wolno ich mylić, a do tego pytania, które kosmetyczka zadaje przed każdym zabiegiem.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-spa-chuan-bi-soi-da-cho-khach"),
    alt: "Kosmetyczka w kremowej tunice stoi obok klientki leżącej na leżance zabiegowej, przy okrągłej lampie z lupą, w trawertynowym gabinecie z łukowymi oknami",
  },
  takeaways: [
    "**Typ cery** jest dość stały: normalna, sucha, tłusta, mieszana, wrażliwa. **Stan skóry** zmienia się wraz z porą roku, kosmetykami, wiekiem i snem.",
    "Brak sebum to cera sucha. Brak wody to stan, który może mieć każdy typ cery, **także cera tłusta**.",
    "Oceniaj skórę oczami, dłońmi i pytaniami: czysta skóra, dobre światło, lampa z lupą i karta konsultacji z pytaniami o alergie, leki i używane kosmetyki.",
    "Klientka przyjmująca izotretynoinę albo taka, która przestała ją brać w ciągu około sześciu miesięcy: bez depilacji woskiem. Skóra na retinoidach lub kwasach: unikaj mocnego peelingu.",
    "Kosmetyczka **nie stawia diagnoz**. Jeśli coś cię niepokoi, omiń to miejsce, opisz, co widzisz, i zaproponuj wizytę u lekarza.",
  ],
  intro: [
    "Typy cery podaje się zwykle jako pięć: normalna, sucha, tłusta, mieszana i wrażliwa. Znajomość tych pięciu nazw to tylko połowa obrazu. Druga połowa to stan skóry, który zmienia się wraz z porą roku i z każdym nowym słoiczkiem kremu i który tłumaczy, dlaczego cera tłusta nadal może być napięta i obolała z odwodnienia. Mylenie jednego z drugim to najczęstszy błąd przy doborze kosmetyków i zabiegów.",
    "Ten artykuł opiera się na lekcji VaraaAi Academy „Analiza skóry i konsultacja: zrozum ją, żeby dobrać właściwy zabieg”, otwierającej kurs Spa i pielęgnacja skóry. Po lekturze odróżnisz typ cery od stanu skóry, będziesz wiedzieć, na co patrzeć i o co pytać, zanim dotkniesz skóry klientki, i kiedy przerwać. Analizę skóry krok po kroku na klientce opisuje artykuł praktyczny [Jak rozpoznać typ cery](lesson:spa-soi-da).",
  ],
  sections: [
    {
      id: "dlaczego-kazdy-zabieg-zaczyna-sie-od-oceny-skory",
      title: "Dlaczego każdy zabieg zaczyna się od oceny skóry",
      blocks: [
        { p: "Odczytaj skórę prawidłowo, a dobierzesz właściwe kosmetyki i właściwą metodę. Odczytaj ją źle, a choćby kosmetyki były drogie, klientka może wyjść czerwona, ze szczypiącą skórą albo z wypryskami i już nie wrócić." },
        { p: "Sytuacja, która zdarza się nieustannie: klientka wchodzi i mówi, że ma bardzo tłustą skórę. Kosmetyczka sięga po mocny preparat myjący, dokładny peeling i glinkową maskę wchłaniającą sebum. Następnego dnia klientka pisze: skóra jest napięta, szczypie i łuszczy się, a mimo to się świeci. Ta skóra była jednocześnie tłusta i odwodniona. Gdy usuniesz całe sebum, robi się tylko bardziej sucha i napięta." },
        { note: "Błąd polegał na słuchaniu bez patrzenia, dotykania i dopytywania. To, co klientka mówi o swojej skórze, jest użyteczną informacją, a nie wnioskiem.", kind: "tip", title: "Najpierw posłuchaj, a potem sprawdź to na skórze" },
      ],
    },
    {
      id: "piec-typow-cery-normalna-sucha-tlusta-mieszana-wrazliwa",
      title: "Pięć typów cery: normalna, sucha, tłusta, mieszana, wrażliwa",
      blocks: [
        { p: "Typ cery to podstawowa natura skóry. Jest dość stały i w dużej mierze zależy od genów. Każdy typ ma kilka cech, które widać i czuć." },
        {
          table: {
            head: ["Typ cery", "Jak rozpoznać"],
            rows: [
              ["Normalna", "Gładka, małe pory, niezbyt się świeci, nie jest napięta"],
              ["Sucha", "Mało sebum, wyczuwalnie lekko szorstka, napięta po oczyszczeniu, czasem lekko się łuszczy"],
              ["Tłusta", "Świeci się wszędzie, większe pory, skłonność do zaskórników"],
              ["Mieszana", "Świeci się w strefie T (czoło, nos, broda), policzki normalne lub suche"],
              ["Wrażliwa", "Łatwo się czerwieni, szczypie lub swędzi przy zmianie kosmetyków lub pogody"],
            ],
          },
        },
        { img: { src: img("da-hon-hop-bong-dau-vung-chu-t"), alt: "Zbliżenie: kobieta w białej opasce z zamkniętymi oczami, z lekko błyszczącym czołem, nosem i brodą i matowymi policzkami", caption: "Cera mieszana: połysk w strefie T, policzki bez połysku." } },
        { img: { src: img("da-kho-li-khong-bong-dau"), alt: "Zbliżenie: kobieta w białej opasce z zamkniętymi oczami, z matowymi, lekko przygaszonymi policzkami i bez żadnych błyszczących miejsc", caption: "Cera sucha: matowa powierzchnia bez połysku, łatwo napięta po oczyszczeniu." } },
      ],
    },
    {
      id: "stany-skory-odwodnienie-zaczerwienienie-zanieczyszczenie-prz",
      title: "Stany skóry: odwodnienie, zaczerwienienie, zanieczyszczenie, przebarwienia, starzenie",
      blocks: [
        { p: "Stan skóry to to, co dzieje się na niej w tej chwili. Zmienia się wraz z porą roku, pogodą, kosmetykami, których używa klientka, jej wiekiem i jakością snu. Skóra odwodniona dziś może być w porządku za miesiąc." },
        {
          table: {
            head: ["Stan", "Co widać"],
            rows: [
              ["Odwodnienie", "Napięta, matowa skóra z bardzo drobnymi zmarszczkami, która nadal może być tłusta"],
              ["Zaczerwienienie", "Czerwona skóra, wyraźnie widoczne drobne naczynka"],
              ["Zanieczyszczenie", "Zaskórniki, drobne grudki pod skórą"],
              ["Przebarwienia", "Brązowe plamy, piegi, ciemne ślady"],
              ["Oznaki starzenia", "Zmarszczki, skóra mniej jędrna"],
            ],
          },
        },
        { note: "Brak sebum oznacza cerę suchą, czyli typ skóry. Brak wody to stan, który może mieć każdy typ cery, także tłusta. Błyszcząca skóra nie jest dowodem, że ma dość wody.", kind: "info", title: "Cera sucha a cera odwodniona" },
        { img: { src: img("da-nhay-cam-do-o-hai-ma"), alt: "Zbliżenie: kobieta w białej opasce z zamkniętymi oczami, z delikatnym rumieńcem rozlewającym się na obu policzkach i bokach nosa", caption: "Zaczerwienienie na policzkach: skóra jest teraz wrażliwa, więc każdy ruch musi być delikatny." } },
        { img: { src: img("da-bit-tac-mun-dau-den-o-mui"), alt: "Zbliżenie: kobieta w białej opasce z zamkniętymi oczami, z drobnymi ciemnymi zaskórnikami rozsianymi na nosie i po jego bokach", caption: "Zaskórniki na nosie i brodzie: skóra zanieczyszczona." } },
      ],
    },
    {
      id: "czym-jest-analiza-skory-oczy-dlonie-i-pytania",
      title: "Czym jest analiza skóry: oczy, dłonie i pytania",
      blocks: [
        { p: "Analiza skóry to oglądanie czystej skóry bez makijażu przy dobrym świetle i przez lampę z lupą. Klientce zakrywa się oczy wacikami, bo lampa świeci bardzo jasno. Patrzysz, czy powierzchnia jest gładka, czy szorstka, gdzie pory są większe i które miejsca się świecą. Potem bardzo lekko dotykasz: czy skóra jest miękka, napięta czy szorstka? Każde miejsce, które rumieni się od samego dotyku, jest w tej chwili wrażliwe." },
        { note: "Pracuj zawsze w tej samej kolejności: czoło, strefa T, policzki, żuchwa i broda, szyja. Nic nie zostaje pominięte, a następnym razem notatki łatwo porównać.", kind: "tip", title: "Jedna stała kolejność" },
        { h3: "O co pyta karta konsultacji" },
        { p: "Samo patrzenie nie wystarczy. To karta konsultacji chroni cię przed największym ryzykiem, a stałe klientki trzeba pytać ponownie, bo od ostatniej wizyty mogło się coś zmienić." },
        { img: { src: img("phieu-tu-van-da-truoc-lieu-trinh"), alt: "Klientka w białym szlafroku siedzi w fotelu i rozmawia z kosmetyczką, która trzyma podkładkę z kartą konsultacji i długopis" } },
        {
          ul: [
            "Wszelkie alergie i wcześniejsze reakcje na kosmetyki.",
            "Jakie leki przyjmuje.",
            "Czego używa na skórę w domu, zwłaszcza retinoidów lub kwasów złuszczających.",
            "Czy przyjmuje lek na trądzik, izotretynoinę.",
            "Niedawne zabiegi: peeling chemiczny, laser, depilacja woskiem.",
            "Ile czasu spędza na słońcu.",
          ],
        },
        { h3: "Dlaczego pytania mają znaczenie" },
        {
          table: {
            head: ["Klientka mówi", "Co to oznacza", "Co robi kosmetyczka"],
            rows: [
              ["Używa retinoidów lub kwasów", "Skóra jest cieńsza i bardziej reaktywna niż zwykle", "Unika mocnego peelingu, który łatwo ociera i szczypie"],
              ["Przyjmuje izotretynoinę albo przestała ją brać w ciągu około sześciu miesięcy", "Skóra bardzo łatwo ulega uszkodzeniu", "Bez depilacji woskiem; wyjaśnia dlaczego i notuje to"],
              ["Jest w ciąży", "Przy kosmetykach potrzeba więcej ostrożności", "Dopytuje więcej i wybiera kosmetyki według wskazówek producenta"],
            ],
          },
        },
        { p: "Przy izotretynoinie strony [NHS](https://www.nhs.uk/medicines/isotretinoin-capsules/common-questions-about-isotretinoin-capsules/) o lekach również odradzają depilację woskiem w trakcie leczenia. Przy lekach, aktywnych kosmetykach i ciąży ogólna zasada brzmi: stosuj się do wskazówek producenta kosmetyku i zaleceń lekarza prowadzącego. Żadnego zgadywania i żadnych własnych wniosków." },
      ],
    },
    {
      id: "nie-stawiaj-diagnoz-kiedy-nie-wykonywac-zabiegu-i-co-powiedz",
      title: "Nie stawiaj diagnoz: kiedy nie wykonywać zabiegu i co powiedzieć",
      blocks: [
        { p: "To najważniejsza zasada dla każdego, kto pracuje ze skórą. Pielęgnujesz skórę, a nie badasz jej jak lekarz. Jeśli zobaczysz cokolwiek z poniższego, nie wykonuj zabiegu w tym miejscu:" },
        {
          ul: [
            "Oparzenie słoneczne lub uszkodzona skóra.",
            "Opryszczka na wardze.",
            "Miejsce opuchnięte, czerwone, bolesne lub z ropą.",
            "Nietypowy pieprzyk, który zmienia kolor lub kształt.",
          ],
        },
        { img: { src: img("mun-rop-o-moi-khong-lam-tren-vung-do"), alt: "Zbliżenie dolnej połowy twarzy kobiety z niewielkim skupiskiem pęcherzyków w kąciku górnej wargi na lekko różowej skórze", caption: "Skupisko pęcherzyków na wardze: omiń to miejsce i zaproponuj, żeby klientka zapytała lekarza." } },
        { p: "Nie nazywaj choroby. Opisz, co widzisz, i zaproponuj wizytę u lekarza. Właściwe słowa brzmią tak: „Widzę, że to miejsce jest opuchnięte i czerwone, więc nie będę tu wykonywać zabiegu. Proszę zapytać o to lekarza”. Powiedzenie „To infekcja” to diagnoza, a to nie jest zadanie kosmetyczki." },
        { note: "Lekcja [Kiedy nie wykonywać zabiegu](lesson:khi-nao-khong-lam) omawia szczegółowo sygnały ostrzegawcze i to, jak odmówić. Zakres pracy kosmetyczki jest regulowany inaczej w każdym kraju, więc sprawdź przepisy tam, gdzie pracujesz. Lekcja jest materiałem szkoleniowym, a nie uprawnieniem.", kind: "warn", title: "Kiedy skierować do lekarza" },
      ],
    },
    {
      id: "uczciwe-efekty-i-prosty-plan-pielegnacji-domowej",
      title: "Uczciwe efekty i prosty plan pielęgnacji domowej",
      blocks: [
        { p: "Dopiero po odczytaniu skóry i wysłuchaniu klientki dobierasz zabieg. Potem mów uczciwie, co zabieg może dać. Zabieg na twarz zostawia skórę czystą, miękką i świeższą. Brązowe plamy, zmarszczki czy długotrwały trądzik nie znikają po jednej wizycie. Obiecaj za dużo, a klientka się rozczaruje; mów szczerze, a zyskasz jej zaufanie. Zapisz jej cel, żeby następnym razem porównać." },
        { p: "Efekty z salonu utrzymują się tylko wtedy, gdy klientka dba o skórę w domu. Plan, który jej dajesz, powinien mieć mało kroków, wykonywanych konsekwentnie:" },
        {
          ol: [
            "Łagodny preparat myjący.",
            "Krem nawilżający odpowiedni do jej typu skóry.",
            "Krem z filtrem każdego ranka.",
          ],
        },
        { img: { src: img("ke-hoach-cham-soc-da-tai-nha-ba-san-pham"), alt: "Kosmetyczka pokazuje klientce w białym szlafroku trzy kosmetyki do pielęgnacji bez etykiet, stojące na małej kamiennej tacy", caption: "Na początek wystarczą trzy kroki. Nie sprzedawaj klientce dziesięciu produktów." } },
        { p: "Potem umów kolejną wizytę, żebyście razem zobaczyły, jak skóra się zmieniła. Co dzieje się podczas samego zabiegu, opisuje artykuł o [podstawowym zabiegu na twarz](lesson:spa-facial-hieu-dung)." },
      ],
    },
    {
      id: "zachowaj-poufnosc-karty-klientki",
      title: "Zachowaj poufność karty klientki",
      blocks: [
        { p: "To, co klientka mówi o alergiach, lekach i zdrowiu, jest prywatne. Zapisuj to tylko za jej zgodą i zachowaj ścisłą poufność. W VaraaAi możesz zapisać typ skóry, jej stan i odpowiedzi z konsultacji w notatkach wewnętrznych w karcie klientki na [liście klientów](lesson:khach-hang). Notatki widzi tylko salon. Następnym razem osoba, która będzie ją obsługiwać, od razu wie, jaka jest skóra, czego użyto i jak zareagowała, jeszcze zanim klientka przyjdzie na swoją [wizytę](lesson:lich-hen)." },
      ],
    },
  ],
  faq: [
    {
      q: "Ile jest typów cery twarzy?",
      a: "Zwykle pięć: normalna, sucha, tłusta, mieszana i wrażliwa. Typ cery to podstawowa natura skóry, dość stała i w dużej mierze zależna od genów. Obok niej są stany skóry, takie jak odwodnienie czy zanieczyszczenie, które zmieniają się w czasie.",
    },
    {
      q: "Czym różni się typ cery od stanu skóry?",
      a: "Typ cery, na przykład tłusta lub sucha, jest dość stały. Stan skóry zmienia się wraz z porą roku, pogodą, używanymi kosmetykami, wiekiem i snem: odwodnienie, zaczerwienienie, zanieczyszczenie, przebarwienia i oznaki starzenia. Jedna skóra ma jeden typ, ale może jednocześnie wykazywać kilka stanów.",
    },
    {
      q: "Czy cera tłusta może być odwodniona?",
      a: "Tak. Brak sebum to cera sucha, a brak wody to stan, który może mieć każdy typ cery. Cera tłusta i odwodniona często jest napięta, wygląda matowo i ma bardzo drobne zmarszczki, a mimo to się świeci. Mocne oczyszczanie, które usuwa całe sebum, tylko ją wysusza i napina.",
    },
    {
      q: "Czym jest cera mieszana?",
      a: "Cera mieszana świeci się w strefie T, czyli na czole, nosie i brodzie, a policzki są normalne lub suche. W analizie skóry to typ, przy którym każdą okolicę twarzy trzeba oceniać osobno.",
    },
    {
      q: "Czy można robić depilację woskiem przy izotretynoinie?",
      a: "Nie. Izotretynoina sprawia, że skóra jest bardzo krucha, więc nie robi się depilacji woskiem w czasie jej przyjmowania ani przez około sześć miesięcy po zakończeniu. Powiedz kosmetyczce, jakie leki przyjmujesz, a jeśli masz wątpliwości, zapytaj lekarza, który ją przepisał.",
    },
    {
      q: "Czy kosmetyczka może diagnozować problemy skórne?",
      a: "Nie. Kosmetyczka nie stawia diagnoz. Gdy widzi oparzenie słoneczne, uszkodzoną skórę, opryszczkę, opuchnięte, czerwone, bolesne lub ropiejące miejsce albo nietypowy pieprzyk zmieniający kolor lub kształt, omija to miejsce, opisuje, co widzi, i proponuje wizytę u lekarza.",
    },
  ],
  related: ["spa-soi-da", "spa-facial-hieu-dung", "khi-nao-khong-lam", "di-ung-hoa-chat"],
};

export default article;

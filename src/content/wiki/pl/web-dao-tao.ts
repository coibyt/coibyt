import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-dao-tao/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-szkoly",
  lesson: "web-dao-tao",
  category: "website",
  title: "Strona internetowa szkoły: akademia kosmetyczna, szkoła zawodowa lub językowa, z lekcjami próbnymi, testami poziomującymi, zajęciami grupowymi i karnetami na kursy",
  metaTitle: "Strona internetowa szkoły z rezerwacją zajęć online",
  metaDescription:
    "Jak zrobić stronę internetową szkoły z szablonu: lekcje próbne, darmowy test poziomujący, zajęcia grupowe z limitem miejsc, lekcje 1:1 i karnety.",
  keyword: "strona internetowa szkoły",
  keywords: [
    "strona internetowa dla szkoły",
    "program do zapisów na zajęcia",
    "lekcja próbna",
    "próbna lekcja angielskiego",
    "strona szkoły językowej",
    "rezerwacja zajęć online",
  ],
  excerpt: "Dwa szablony dla firm uczących: Bella Beauty Academy (kursy paznokci, rzęs i pielęgnacji skóry) w Ho Chi Minh i Lingo Bridge Language Center w Hanoi. Jak napisać cennik kursów, zaproponować lekcję próbną lub darmowy test poziomujący, włączyć „Group classes”, żeby ograniczyć liczbę miejsc, i sprzedawać karnety na wiele zajęć.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-hoc-vien-lam-dep-bella", 1200, 675),
    alt: "Strona główna Bella Beauty Academy na laptopie z dużym nagłówkiem o nauce zawodu w branży beauty i przyciskiem zapisu na kurs",
  },
  takeaways: [
    "Są szablony dla **akademii kosmetycznych i szkół zawodowych** (Bella Beauty Academy) oraz dla **szkół językowych i korepetytorów** (Lingo Bridge).",
    "Na samej górze daj mały pierwszy krok: tanią **lekcję próbną** albo **darmowy test poziomujący**. Taką rezerwację robi się o wiele łatwiej niż zapis na cały kurs.",
    "Oba szablony używają zwykłej rezerwacji: kursant **wybiera kurs, nauczyciela, a potem dzień i godzinę**. To pasuje do lekcji 1:1 i elastycznych grafików.",
    "Dla zajęć według stałego planu włącz **„Group classes”**: każde zajęcia mają **liczbę miejsc** i **listę oczekujących**, gdy miejsc zabraknie.",
    "Karnety na wiele zajęć sprzedawaj jako **kartę podarunkową o wielu użyciach**, z kodem QR, który skanujesz na każdej lekcji.",
  ],
  intro: [
    "Kto chce nauczyć się stylizacji paznokci albo poprawić angielski, zwykle porównuje kilka miejsc, zanim zapłaci. Dobra strona internetowa szkoły od razu odpowiada na trzy pytania: czego się nauczę, ile to potrwa i ile kosztuje. Potem daje jeden mały krok, który można zarezerwować w telefonie, na przykład lekcję próbną albo test poziomujący.",
    "W tym poradniku korzystamy z dwóch szablonów z biblioteki [szablonów stron](/website) VaraaAi: Bella Beauty Academy w Ho Chi Minh i Lingo Bridge Language Center w Hanoi. Ceny w szablonach to przykłady demo w VND, więc wpisz własne. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-strony-internetowej-dla-swojego-rodzaju-szko",
      title: "Wybierz szablon strony internetowej dla swojego rodzaju szkoły",
      blocks: [
        {
          table: {
            head: ["Szablon", "Najlepszy dla", "Styl strony głównej"],
            rows: [
              ["Bella Beauty Academy", "Akademie kosmetyczne, kursy stylizacji paznokci, rzęs i spa, krótkie warsztaty", "Głęboka śliwka, duża czcionka, złoty przycisk zapisu"],
              ["Lingo Bridge Language Center", "Szkoły językowe, korepetytorzy, zajęcia dla dzieci, kluby konwersacyjne", "Jasny, z pomarańczowymi przyciskami, zaprasza na darmowy test poziomujący"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-hoc-vien-lam-dep"), alt: "Strona główna Bella Beauty Academy na telefonie z nagłówkiem o nauce zawodu w branży beauty i przyciskiem zapisu na kurs", caption: "Szablon Bella Beauty Academy." } },
        { p: "Strona główna Bella mówi kursantom, co dostają: małe grupy, praktykę na prawdziwych modelach, certyfikat i zaproszenie, by zacząć od lekcji próbnej. Główny przycisk prowadzi do zapisów na kurs, a drugi pokazuje wszystkie usługi." },
        { img: { ...img("trang-chu-website-trung-tam-ngoai-ngu"), alt: "Strona główna Lingo Bridge na telefonie z nagłówkiem o swobodnym mówieniu w obcym języku i przyciskiem rezerwacji darmowego testu poziomującego", caption: "Szablon Lingo Bridge Language Center." } },
        { p: "Lingo Bridge umieszcza przycisk darmowego testu poziomującego tuż pod nagłówkiem. W szkole językowej to najprostszy sposób, żeby nawiązać kontakt z osobami szukającymi zajęć. Zmień nagłówek tak, by pasował do twoich kursantów, na przykład „IELTS 6.5 w trzy miesiące” albo „Naucz się stylizacji paznokci i zacznij pracować po 5 lekcjach”." },
      ],
    },
    {
      id: "cennik-kursow-liczba-zajec-czas-trwania-i-czego-ucza-sie-kur",
      title: "Cennik kursów: liczba zajęć, czas trwania i czego uczą się kursanci",
      blocks: [
        { p: "Bella dzieli kursy na trzy grupy: kursy paznokci, kursy rzęs oraz pielęgnacja skóry i biznes." },
        {
          table: {
            head: ["Kurs", "Opłata", "Czas trwania"],
            rows: [
              ["Podstawy paznokci (5 zajęć)", "6 500 000 VND", "360 min"],
              ["Zaawansowany nail art", "3 500 000 VND", "300 min"],
              ["Kurs przedłużania żelem", "5 000 000 VND", "360 min"],
              ["Klasyczne przedłużanie rzęs", "5 500 000 VND", "360 min"],
              ["Zaawansowane rzęsy objętościowe", "4 500 000 VND", "300 min"],
              ["Kurs pielęgnacji twarzy", "5 000 000 VND", "360 min"],
              ["Otwórz własny salon", "2 000 000 VND", "180 min"],
              ["Lekcja próbna", "100 000 VND", "120 min"],
            ],
          },
        },
        { img: { ...img("khoa-hoc-nail-noi-mi-va-gia"), alt: "Lista kursów paznokci w Bella Beauty Academy: podstawy paznokci w 5 zajęciach za 6 500 000 VND, zaawansowany nail art i kurs żelu", caption: "Grupa kursów paznokci." } },
        {
          ul: [
            "Wpisz **liczbę zajęć** w nazwie kursu, jak „Podstawy paznokci (5 zajęć)”. Czas usługi to czas jednej lekcji w kalendarzu.",
            "W krótkim opisie napisz, **co kursanci potrafią** po ukończeniu kursu.",
            "Przy kursach zaawansowanych napisz, **kto powinien je wybrać**, na przykład osoby, które już robią rzęsy klasyczne.",
            "Krótki kurs biznesowy, jak „Otwórz własny salon”, pokazuje kursantom, dokąd prowadzi szkolenie.",
          ],
        },
        { img: { ...img("buoi-hoc-thu-va-khoa-kinh-doanh"), alt: "Lista kursów Bella z kursem biznesowym za 2 000 000 VND, lekcją próbną za 100 000 VND i ramką z zasadami odwołania", caption: "Lekcja próbna za 100 000 VND i zasady odwołania." } },
        { p: "Pod cennikiem jest ramka z zasadami odwołania. Bella pozwala kursantom bezpłatnie zmienić kurs na inny, jeśli powiadomią szkołę z trzydniowym wyprzedzeniem. Wpisz tam własną zasadę, bo kursanci często pytają o to przed zapłatą." },
      ],
    },
    {
      id: "lekcje-probne-i-testy-poziomujace-pierwszy-krok-kursanta",
      title: "Lekcje próbne i testy poziomujące: pierwszy krok kursanta",
      blocks: [
        { p: "Niewiele osób płaci 6 milionów dongów za kurs, zanim pozna nauczyciela. Dlatego oba szablony mają małą usługę na początek:" },
        {
          ul: [
            "Bella ma **lekcję próbną** za 100 000 VND: dwie godziny praktyki, żeby sprawdzić, czy ten zawód ci odpowiada.",
            "Lingo Bridge ma grupę usług do porady i testowania, z **testem poziomującym** (pisanie i mówienie) oraz **konsultacją planu nauki**, obie darmowe i trwające po 30 minut.",
          ],
        },
        { img: { ...img("kiem-tra-trinh-do-mien-phi"), alt: "Usługi Lingo Bridge do porady i testowania: darmowy test poziomujący i darmowa konsultacja planu nauki, po 30 minut każda", caption: "Darmowy test poziomujący i konsultacja." } },
        { p: "Kursanci rezerwują je tak jak wizytę w salonie: wybierają usługę, klikają **„Continue”**, wybierają osobę albo **„Dowolny dostępny pracownik”**, wybierają dzień i godzinę i klikają **„Potwierdź rezerwację”**. Dostajesz rezerwację z numerem telefonu i adresem e-mail kursanta. Po teście znasz jego poziom i możesz zaprosić go na właściwe zajęcia." },
        { note: "Darmowym spotkaniom nadaj stały czas trwania i osobę z imienia, jak Thu Ha, doradca ds. nauki w Lingo Bridge. Kursanci, którzy wiedzą, z kim się spotkają, rzadziej nie przychodzą, a pomagają też e-maile z przypomnieniem na 24 godziny i 2 godziny przed spotkaniem.", kind: "tip", title: "Traktuj darmowe spotkania poważnie" },
      ],
    },
    {
      id: "zajecia-w-malych-grupach-i-lekcje-1-1",
      title: "Zajęcia w małych grupach i lekcje 1:1",
      blocks: [
        { p: "Lingo Bridge wycenia lekcje za pojedyncze zajęcia:" },
        {
          table: {
            head: ["Lekcja", "Cena", "Czas trwania"],
            rows: [
              ["Zajęcia w małej grupie (do 8 kursantów)", "250 000 VND", "90 min"],
              ["Lekcja 1:1", "450 000 VND", "60 min"],
              ["Angielski dla dzieci (5–10 lat)", "200 000 VND", "60 min"],
              ["Lekcja online", "350 000 VND", "60 min"],
              ["Klub konwersacyjny", "100 000 VND", "60 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-lop-nhom-va-hoc-1-kem-1"), alt: "Cennik Lingo Bridge z zajęciami w małej grupie za 250 000 VND na 90 minut, lekcją 1:1 za 450 000 VND i angielskim dla dzieci", caption: "Zajęcia w małych grupach i lekcje 1:1." } },
        { p: "Lekcje 1:1 i online zostaw do rezerwacji z konkretnym nauczycielem. Kursant wybiera Mai Anh (IELTS 8.5) albo Jamesa (native speaker), a potem wolny termin w kalendarzu tego nauczyciela. Nauczycieli dodajesz w sekcji **„Personel”**, ze zdjęciem, imieniem i nazwiskiem, tytułem i godzinami zajęć." },
        { img: { ...img("chon-giang-vien-dat-khoa-hoc"), alt: "Krok rezerwacji kursu podstaw paznokci za 6 500 000 VND z wyborem dowolnej dostępnej osoby albo nauczyciela Le Ha Na", caption: "Wybierz nauczyciela, potem dzień." } },
        { p: "W Bella każdy kurs jest powiązany z nauczycielami, którzy go prowadzą. Przy kursie paznokci widać tylko głównego nauczyciela paznokci, a przy kursach rzęs nauczyciela rzęs, więc kursanci nie mogą wybrać niewłaściwej osoby." },
        { p: "Zwróć uwagę, że w obu szablonach zajęcia w małej grupie rezerwuje się nadal w zwykły sposób. „Do 8 kursantów” to tylko opis i nic nie liczy miejsc. Jeśli chcesz prawdziwego limitu, włącz „Group classes”, jak opisano niżej." },
      ],
    },
    {
      id: "zajecia-wedlug-planu-wlacz-group-classes-zeby-ograniczyc-lic",
      title: "Zajęcia według planu: włącz „Group classes”, żeby ograniczyć liczbę miejsc",
      blocks: [
        { p: "Wieczorne zajęcia konwersacyjne we wtorki i czwartki dla 8 osób albo sobotnie zajęcia z paznokci dla 6 osób powinny używać **„Group classes”**:" },
        {
          ol: [
            "Wejdź w **„Ustawienia”**, otwórz **„Booking & policies”**, znajdź **„Extra features”** i włącz **„Group classes”**.",
            "Otwórz **„Group classes”** w menu administratora. Zaznacz **„Group class”** przy każdej usłudze, którą prowadzisz jako zajęcia.",
            "Wpisz **„Places per session”**, na przykład 8.",
            "W sekcji **„Weekly schedule”** kliknij **„Add a class time”** dla każdych zajęć: dzień, godzinę i nauczyciela. Potem kliknij **„Save”**.",
          ],
        },
        { p: "Kursanci, którzy otworzą te zajęcia, widzą **„Choose a session”** z terminami z najbliższych dwóch tygodni, a przy każdym liczbę wolnych miejsc, na przykład **„5 places left”**. Wybierają liczbę miejsc (**„Places”**), wpisują swoje dane i klikają **„Book my place”**. Zajęcia mogą też mieć opcję **„Pay at the class”**." },
        { p: "Pełny termin pokazuje **„Full · Waitlist”**, a kursanci klikają **„Join the waitlist”**. Gdy ktoś zrezygnuje, wszyscy oczekujący od razu dostają e-mail, a miejsce zajmuje ten, kto zarezerwuje pierwszy. W „Group classes” widzisz, ile osób zarezerwowało każdy termin i kto czeka." },
        { note: "Testy poziomujące, konsultacje i lekcje 1:1 nadal rezerwuje się z konkretnym nauczycielem. „Group classes” służą do zajęć o stałej godzinie, z wieloma kursantami. Oba tryby działają obok siebie na tej samej stronie.", kind: "tip", title: "Nie musisz używać „Group classes” do wszystkiego" },
        { p: "Rezerwacja zajęć działa tak samo jak w studiu jogi. Więcej przykładów znajdziesz w poradniku o [stronach siłowni, jogi i zajęć fitness](lesson:web-gym-yoga)." },
      ],
    },
    {
      id: "karnety-na-wiele-zajec-oferty-i-sprzedaz-materialow-do-nauki",
      title: "Karnety na wiele zajęć, oferty i sprzedaż materiałów do nauki",
      blocks: [
        { p: "Szkoły językowe często sprzedają karnety, na przykład na dziesięć lekcji 1:1. Na stronie utwórz **kartę podarunkową o wielu użyciach**: powiąż ją z lekcją 1:1, ustaw procentowy rabat, 10 użyć i ważność 90 dni. Kursant kupuje ją online i dostaje kartę z kodem QR, który skanujesz raz na każdej lekcji. Rodzice mogą też kupić taką kartę dla swojego dziecka." },
        {
          ul: [
            "**Oferta** z odliczaniem na nowy nabór na kurs, na przykład 10% zniżki dla zapisanych wcześniej.",
            "**Kod rabatowy** dla kursantów, którzy przyprowadzą znajomego, albo dla grup zapisujących się razem.",
            "**Karta lojalnościowa** dla klubu konwersacyjnego: po określonej liczbie wizyt jedne zajęcia są za darmo.",
          ],
        },
        { p: "Oba szablony mają mały sklep. Lingo Bridge sprzedaje materiały do nauki, takie jak książki i fiszki, a akademia kosmetyczna może sprzedawać zestawy startowe. Menu sklepu pojawia się tylko wtedy, gdy masz produkty." },
        { img: { ...img("cua-hang-sach-hoc-tieng-anh"), alt: "Sklep na stronie Lingo Bridge z kategorią materiałów do nauki, książkami i fiszkami wśród polecanych produktów", caption: "Sprzedawaj książki i materiały do nauki na tej samej stronie." } },
        { p: "Karty podarunkowe, oferty, kody rabatowe i sklep opisuje poradnik o [funkcjach szablonów stron](lesson:web-tinh-nang). Jeśli prowadzisz krótkie warsztaty lub sesje zdjęciowe, przeczytaj też poradnik o [stronach studia fotograficznego, warsztatów i doradztwa](lesson:web-studio)." },
      ],
    },
  ],
  howTo: {
    title: "Uruchom zapisy online w swojej szkole",
    lead: "Zajmuje około 30–45 minut.",
    supplies: ["Twoje kursy, liczba zajęć i opłaty", "Imiona i nazwiska nauczycieli, zdjęcia i przedmioty", "Daty startu kursów albo tygodniowy plan zajęć"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz Bella Beauty Academy do szkoleń zawodowych albo Lingo Bridge do języków, potem kliknij „Use this template”." },
      { name: "Edytuj cennik", text: "Zmień nazwy kursów i dodaj liczbę zajęć, opłatę, czas jednej lekcji i to, czego uczą się kursanci." },
      { name: "Dodaj pierwszy krok", text: "Utwórz tanią lekcję próbną albo darmowy test poziomujący i skieruj do niego główny przycisk." },
      { name: "Dodaj nauczycieli", text: "W sekcji „Personel” dodaj zdjęcie, imię i nazwisko, tytuł i godziny zajęć oraz powiąż każdego nauczyciela z jego kursami." },
      { name: "Włącz „Group classes” dla zajęć o stałych terminach", text: "Wejdź w „Ustawienia”, „Booking & policies”, „Extra features” i włącz „Group classes”. Wpisz liczbę miejsc i tygodniowy plan." },
      { name: "Utwórz karnet na wiele zajęć", text: "Utwórz dla tej usługi kartę podarunkową o wielu użyciach, z rabatem i okresem ważności." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa szkoły jest darmowa?", a: "Tak. Strona, rezerwacje i zajęcia grupowe są darmowe. Nowe strony dostają 30-dniowy okres próbny Pro." },
    { q: "Jak kursanci rezerwują kurs z kilkoma zajęciami?", a: "W obu szablonach kursant rezerwuje pierwszą lekcję w kalendarzu, a czas usługi to jedna lekcja. Resztę ustalasz z nim osobno albo używasz „Group classes” z tygodniowym planem, żeby kursanci sami rezerwowali każde zajęcia." },
    { q: "Co się dzieje, gdy zajęcia są pełne?", a: "Przy włączonych „Group classes” termin jest oznaczony jako pełny, a kursanci mogą zapisać się na listę oczekujących. Gdy ktoś zrezygnuje, osoby z listy od razu dostają e-mail." },
    { q: "Jak sprzedawać karnet na 10 lekcji?", a: "Utwórz kartę podarunkową na 10 użyć dla tej usługi, z rabatem procentowym i okresem ważności. Na każdej lekcji skanuj kod QR z karty." },
    { q: "Czy test poziomujący może być darmowy?", a: "Tak. Lingo Bridge ma darmowy test poziomujący i darmową konsultację planu nauki. Kursanci nadal wybierają termin i zostawiają numer telefonu oraz adres e-mail." },
    { q: "Czy mogę sprzedawać książki lub zestawy na stronie?", a: "Tak. Dodaj produkty do magazynu, a w menu strony pojawi się sklep." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-gym-yoga", "web-studio"],
};

export default article;

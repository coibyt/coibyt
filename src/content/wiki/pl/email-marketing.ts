import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/email-marketing/${name}.webp`;
const shot = (name: string) => `/wiki/email-marketing/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "email-marketing-dla-salonu",
  lesson: "email-marketing",
  category: "marketing",
  title: "Email marketing dla salonu: jak wysłać mailing promocyjny do właściwych klientów w 7 krokach",
  metaTitle: "Email marketing dla salonu: mailing promocyjny w 7 krokach",
  metaDescription:
    "Jak wysłać w VaraaAi mailing promocyjny dla salonu: wybierz odbiorców, użyj szablonu, dodaj kupon, wyślij test i zaplanuj wysyłkę. E-mail to 1 punkt Vara.",
  keyword: "email marketing dla salonu",
  keywords: [
    "mailing promocyjny",
    "mailing promocyjny do klientów salonu",
    "jak napisać mailing promocyjny dla salonu paznokci",
    "wzór maila z ofertą dla klientów salonu",
    "jak odzyskać klientów salonu",
    "czym są punkty Vara",
    "e-mail do klientów, którzy dawno nie byli w salonie",
  ],
  excerpt: "Wybierz właściwą grupę klientów, dotknij gotowego szablonu, dodaj kupon z ofertą i przycisk rezerwacji, obejrzyj podgląd i wyślij. Każdy wysłany e-mail kosztuje 1 punkt Vara.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-salon-om-chao-khach-quen-quay-lai"),
    alt: "Dwie kobiety przytulają się pośrodku jasnego salonu z dużymi oknami, a za nimi kilka klientek pije kawę",
  },
  takeaways: [
    "Pierwszy krok to zawsze **wybór odbiorców**. Oferta zachęcająca do powrotu działa lepiej wysłana do grupy „Haven't been back” niż do wszystkich.",
    "Dotknij **gotowego szablonu**, żeby temat i treść wypełniły się same, a potem dopasuj je do swojego salonu.",
    "Przycisk **„Customer name”** wstawia imię każdej osoby, więc każdy klient dostaje spersonalizowane powitanie.",
    "**„Preview email”** i **„Send a test”** są darmowe. Punkty schodzą dopiero przy wysyłce do klientów.",
    "Każdy wysłany e-mail kosztuje **1 punkt Vara**. Więcej punktów zdobędziesz przyciskiem „Zalicz się” albo polecając VaraaAi innemu salonowi.",
  ],
  intro: [
    "Email marketing dla salonu brzmi jak coś dla wielkich sieci z własnym działem marketingu, a tymczasem każdy salon ma tę samą potrzebę: stałe klientki, które od dawna nie były, i nową ofertę, o której klienci jeszcze nie słyszeli. Jeden e-mail wysłany do właściwych osób, z imieniem klienta w powitaniu i przyciskiem rezerwacji na końcu, robi to, co pisanie do każdego osobno.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Promotional emails and Vara points”. Na końcu będziesz umieć przygotować kampanię e-mailową z szablonu, wybrać właściwą grupę klientów, rozumieć, jak wykorzystywane są punkty Vara, i śledzić wyniki po wysyłce.",
  ],
  sections: [
    {
      id: "dlaczego-salon-powinien-pisac-do-klientow-e-mailem",
      title: "Dlaczego salon powinien pisać do klientów e-mailem",
      blocks: [
        { p: "Większość klientów, którzy nie wracają, nie ma żadnych zastrzeżeń. Są zajęci, zapominają albo ktoś z innego salonu blisko domu przypomniał im o sobie pierwszy. Każdy w branży wie, że utrzymanie klienta kosztuje mniej wysiłku niż zdobycie nowego, ale w środku dnia pracy nikt nie ma czasu pisać do każdego osobno." },
        { p: "E-mail wypełnia tę lukę. Piszesz raz, wybierasz grupę, a każda osoba dostaje wiadomość ze swoim imieniem. Wiadomość czeka w skrzynce, aż klient ją otworzy, w przeciwieństwie do posta, który znika z widoku po kilku godzinach. Jeśli twój salon już publikuje oferty na [fanpage'u salonu](lesson:fanpage), e-mail to uzupełnia: post dociera do osób, które cię obserwują, a e-mail trafia wprost do klientów, którzy już się u ciebie umawiali." },
        { p: "W VaraaAi znajdziesz to w zakładce „Marketing” w panelu salonu. Odbiorcy pochodzą z własnych klientów salonu, więc nigdy nie musisz kopiować adresów e-mail do innego narzędzia." },
      ],
    },
    {
      id: "co-przygotowac-zanim-wyslesz-mailing-promocyjny",
      title: "Co przygotować, zanim wyślesz mailing promocyjny",
      blocks: [
        { p: "Kampania zajmuje kilka minut, jeśli wcześniej zdecydujesz o trzech sprawach:" },
        {
          ul: [
            "**Do kogo jest skierowana.** Klienci, którzy dawno nie byli, nowi klienci i stali bywalcy potrzebują innych wiadomości.",
            "**Jaka jest oferta.** Jedna krótka linijka, jak w przykładzie z filmu: 20% zniżki na każdą usługę. Jeśli oferta ma datę końca, ustal ją teraz.",
            "**Dokąd klient trafia po przeczytaniu.** Zwykle do przycisku rezerwacji, żeby mógł zająć termin, kiedy jeszcze jest zainteresowany.",
          ],
        },
        { p: "Przydaje się też zdjęcie salonu albo ostatnich prac, bo e-mail ma sekcję „Picture”. Jest ona opcjonalna." },
        { note: "Zanim zaczniesz pisać, sprawdź „Saldo punktów Vara”, które jest pod krokiem „Send the campaign” w zakładce „Marketing”. Każdy wysłany e-mail kosztuje 1 punkt, więc saldo mówi, do ilu klientów dotrzesz tym razem.", kind: "info", title: "Najpierw sprawdź punkty" },
      ],
    },
    {
      id: "do-kogo-pisac-grupy-klientow-i-wiadomosc-dopasowana-do-kazde",
      title: "Do kogo pisać: grupy klientów i wiadomość dopasowana do każdej",
      blocks: [
        { p: "Linijka pod „Choose who receives it” wyjaśnia pomysł: właściwa wiadomość do właściwych osób sprawia, że klienci czują, że e-mail napisano właśnie dla nich. Każda grupa na ekranie pokazuje, ilu klientów w niej jest. Trzecia kolumna tabeli poniżej to propozycja z tego artykułu, więc dopasuj ją do swojego salonu." },
        {
          table: {
            head: ["Grupa", "Kto w niej jest", "Proponowana wiadomość (przykład)"],
            rows: [
              ["„All customers”", "Wszyscy, którzy się umawiali", "Ogólne nowości salonu, na przykład nowa usługa"],
              ["„Recent customers”", "Byli w ciągu ostatnich 60 dni", "Przypomnienie, że zbliża się termin uzupełnienia albo poprawek"],
              ["„Haven't been back”", "Nie było ich ponad 90 dni i nic nie mają zarezerwowane", "Oferta zapraszająca do powrotu"],
              ["„Loyal customers”", "Byli 3 razy lub częściej", "Podziękowanie z ofertą tylko dla nich"],
              ["„New customers”", "Pierwsza wizyta w ciągu ostatnich 30 dni", "Powitanie i przedstawienie twoich innych usług"],
              ["„Card members”", "Mają twoją kartę członkowską", "Nowości dotyczące korzyści z karty"],
            ],
          },
        },
        { img: { src: shot("new-customers-card-members-contact-list"), alt: "Karty odbiorców New customers i Card members, każda z liczbą klientów, a pod nimi karta Your contact list dla kontaktów zaimportowanych z Excela", caption: "Przewiń w dół w kroku 1, żeby zobaczyć więcej grup. Film pokazuje też „Your contact list” dla klientów zaimportowanych z Excela albo dodanych ręcznie." } },
        { p: "Lekcja podkreśla jeden przykład: oferta zachęcająca do powrotu, wysłana do „Haven't been back”, działa lepiej niż wysłana do wszystkich. Powód jest prosty. Klient, który był tydzień temu i dostaje e-mail „dawno was nie widzieliśmy”, wie, że to wysyłka masowa, i mniej chętnie otworzy następną." },
        { p: "Jeśli twój salon prowadzi [karty lojalnościowe](lesson:the-tich-diem), grupa „Card members” jest warta osobnej wiadomości, bo to osoby, które zdecydowały się z tobą zostać. Żeby sprawdzić, ile razy był każdy klient, otwórz [kartotekę klientów](lesson:khach-hang)." },
      ],
    },
    {
      id: "jak-napisac-mailing-promocyjny-temat-tresc-i-kupon-z-oferta",
      title: "Jak napisać mailing promocyjny: temat, treść i kupon z ofertą",
      blocks: [
        { p: "„Email content” zaczyna się od „Start from a template”. Dotknij szablonu, na przykład „Special offer”, a pola poniżej wypełnią się za ciebie, przy czym wszystko nadal można edytować. Każde pole ma swoją rolę w skrzynce klienta:" },
        {
          table: {
            head: ["Pole", "Gdzie widzi je klient", "Jak je napisać"],
            rows: [
              ["„Subject line”", "Pogrubiona linijka w skrzynce, przed otwarciem", "Krótko, podaje ofertę, zawiera imię klienta"],
              ["„Preview text”", "Jaśniejsza linijka tuż po temacie", "Jeszcze jeden powód, żeby otworzyć, na przykład termin"],
              ["„Headline in the email”", "Duża linijka na górze po otwarciu", "Jedno zdanie pasujące do tematu"],
              ["„Message”", "Treść e-maila", "Kilka zdań, tak jak do stałej klientki"],
            ],
          },
        },
        { img: { src: shot("customer-name-button"), alt: "Pole Subject line z tekstem {ten}, here's 20% off just for you, a nad nim przycisk Customer name obwiedziony złotą ramką", caption: "{ten} w temacie albo treści jest zastępowane imieniem każdego klienta w chwili wysyłki e-maila." } },
        { p: "Przycisk „Customer name” wstawia {ten} tam, gdzie jest kursor. Gdy e-mail jest wysyłany, zostaje zastąpiony imieniem każdego klienta. W podglądzie z filmu temat „{ten}, here's 20% off just for you” zamienia się w powitanie z imieniem Anna. Imię na początku linijki robi różnicę między reklamą a zaproszeniem." },
        { h3: "Kupon z ofertą i przycisk" },
        { p: "Włącz „Add an offer coupon”, a pośrodku e-maila pojawi się wyróżniający się złoty kupon. Wpisz ofertę w polu „Offer”. „Offer code (optional)” i „Valid until (optional)” mogą zostać puste. Kupon z datą końca daje klientom powód, żeby zarezerwować wizytę szybko, zamiast odkładać ją na później." },
        { p: "Pod „Button” są trzy opcje: „Booking”, „Other link” i „No button”. W mailingu promocyjnym najsensowniejsza jest „Booking”, bo jedno dotknięcie prowadzi klienta do rezerwacji, tak jak w [rezerwacji online](lesson:dat-lich-online), którą już zna." },
        { img: { src: shot("button-booking-other-link-no-button"), alt: "Pole Offer z tekstem 20% off every service, opcjonalne pola Offer code i Valid until oraz opcje przycisku Booking, Other link i No button z tekstem przycisku Book now" } },
        { note: "Pisz wiadomość tak, jak mówi się do klienta przy ladzie: swobodnie, krótkimi zdaniami i z jedną ofertą. Im więcej pomysłów w jednym e-mailu, tym trudniej zapamiętać, do czego klient jest zapraszany.", kind: "tip", title: "Jeden e-mail, jedno zaproszenie" },
      ],
    },
    {
      id: "czym-sa-punkty-vara-i-ile-kosztuje-kazdy-e-mail",
      title: "Czym są punkty Vara i ile kosztuje każdy e-mail",
      blocks: [
        { p: "Punkty Vara służą w VaraaAi do wysyłania e-maili. Zasada jest krótka: każdy wysłany e-mail kosztuje 1 punkt Vara. Wysłanie do 40 klientów zużywa 40 punktów (40 to tylko przykład). „Send a test” na twój własny adres jest darmowe, a punkty schodzą dopiero przy wysyłce do klientów." },
        { p: "Krok „Send the campaign” pokazuje trzy liczby do sprawdzenia przed naciśnięciem wysyłki: „Recipients”, „Cost” i „Points left”. Razem mówią, do ilu osób dotrze kampania i ile punktów ci zostanie." },
        { img: { src: shot("vara-points-balance-check-in"), alt: "Saldo punktów Vara w wysokości 1000 i przycisk Zalicz się (+5) obwiedzione złotą ramką, a pod nimi link polecający dla właścicieli salonów i Historia punktów", caption: "Pod krokiem „Send the campaign” w filmie: twoje saldo, przycisk „Zalicz się” i link polecający salonu." } },
        { p: "Lekcja podaje dwa sposoby na zdobycie większej liczby punktów:" },
        {
          ul: [
            "**„Zalicz się”.** Przycisk jest obok „Saldo punktów Vara”. W filmie widnieje jako „Zalicz się (+5)”.",
            "**Polecenie VaraaAi innemu salonowi.** Niżej jest link polecający dla przyszłych właścicieli salonów, który możesz skopiować i wysłać znanym ci właścicielom. Notatka z filmu mówi, że zdobywasz punkty, gdy ktoś się zarejestruje i uzupełni profil salonu.",
          ],
        },
        { p: "„Historia punktów” tuż poniżej pokazuje, kiedy punkty zostały dodane, więc możesz to sprawdzić w razie potrzeby." },
      ],
    },
    {
      id: "po-wysylce-sledz-otwarcia-i-klikniecia-oraz-typowe-sytuacje",
      title: "Po wysyłce: śledź otwarcia i kliknięcia oraz typowe sytuacje",
      blocks: [
        { p: "Wysłana kampania pojawia się w zakładce „Campaigns”, obok „New campaign”. Tam możesz śledzić jej otwarcia i kliknięcia. Te dwie liczby odpowiadają na różne pytania. Otwarcia mówią, czy temat wzbudził ciekawość klientów. Kliknięcia mówią, czy po przeczytaniu nacisnęli przycisk, czyli czy oferta i wiadomość ich przekonały." },
        { p: "Dużo otwarć, ale mało kliknięć: następnym razem zostaw temat i zmień ofertę. Mało otwarć: przede wszystkim popracuj nad tematem i tekstem podglądu." },
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Wybrana grupa pokazuje 0 klientów", "Wybierz inną grupę. Każda grupa pokazuje swoją liczbę, a pusta nie ma jeszcze do kogo wysłać"],
              ["Chcesz, żeby e-mail dotarł innego dnia lub o innej porze", "Wybierz „Schedule” zamiast „Send now” i ustaw datę oraz godzinę"],
              ["Nie masz pewności, jak e-mail wygląda w prawdziwej skrzynce", "Wpisz swój adres w „Send a test to” i naciśnij „Send a test”. Punkty nie schodzą"],
              ["Chcesz zobaczyć e-mail na większym ekranie", "W podglądzie przełączaj się między „Phone” i „Desktop”"],
              ["Nie chcesz przycisku w e-mailu", "W „Button” wybierz „No button”"],
            ],
          },
        },
        { p: "E-mail działa najlepiej razem z powodem do powrotu. Dobrze pasują do niego dwa narzędzia: [karty lojalnościowe](lesson:the-tich-diem), które mają gotowy szablon „Loyalty card gift” wśród szablonów e-maili, oraz [polecenia klientów](lesson:khach-dan-khach) dla stałych klientów, którzy chętnie polecą cię znajomym." },
      ],
    },
  ],
  howTo: {
    title: "Jak zrobić email marketing dla salonu w VaraaAi krok po kroku",
    id: "jak-zrobic-email-marketing-dla-salonu-w-varaaai-krok-po-krok",
    after: "co-przygotowac-zanim-wyslesz-mailing-promocyjny",
    lead: "Siedem kroków idzie od góry do dołu zakładki „New campaign”, w tej samej kolejności co w filmie z lekcji.",
    steps: [
      {
        name: "Otwórz „Marketing” i wybierz odbiorców",
        text: "W panelu salonu naciśnij „Marketing”. W „Choose who receives it” dotknij grupy: All customers, Recent customers, Haven't been back, Loyal customers, New customers albo Card members. Zanim wybierzesz, spójrz na liczbę na każdej karcie, żeby wiedzieć, do ilu osób dotrze e-mail.",
        image: { src: shot("choose-who-receives-it"), alt: "Zakładka New campaign z nagłówkiem Choose who receives it obwiedzionym złotą ramką i zaznaczoną kartą All customers obok Recent customers" },
      },
      {
        name: "Dotknij szablonu w „Email content”",
        text: "Przewiń do „Email content” i dotknij szablonu, na przykład „Special offer”. Temat i treść wypełnią się za ciebie. To szybsze niż zaczynanie od pustej strony, a nadal możesz zmienić każde słowo.",
        image: { src: shot("start-from-a-template-subject-line"), alt: "Krok 2 Email content z rzędem Start from a template i polem Subject line z tekstem {ten}, here's 20% off just for you obwiedzionym złotą ramką" },
      },
      {
        name: "Zmień temat i treść i dodaj imię klienta",
        text: "Zmień temat i treść tak, żeby pasowały do oferty twojego salonu. Dotknij „Customer name”, żeby e-mail witał każdą osobę po imieniu. Jeśli masz dobre zdjęcie salonu, dodaj je w „Picture”.",
      },
      {
        name: "Włącz „Add an offer coupon”",
        text: "Włącz przełącznik „Add an offer coupon”, żeby pośrodku e-maila pojawił się złoty kupon. Pod nim wpisz ofertę, na przykład „20% off every service” jak w filmie. Oferuj tylko to, co salon naprawdę zrealizuje, kiedy klient przyjdzie.",
        image: { src: shot("add-an-offer-coupon"), alt: "Krok 3 Offer and button z włączonym przełącznikiem Add an offer coupon obwiedzionym złotą ramką i polem Offer z tekstem 20% off every service" },
      },
      {
        name: "Wybierz przycisk „Booking”",
        text: "W „Button” wybierz „Booking”, żeby klienci mogli rezerwować jednym dotknięciem. Pole „Button text” pozwala zmienić słowa na przycisku. Bez niego klient, któremu spodobała się oferta, musi sam szukać twojej strony rezerwacji.",
        image: { src: shot("email-customers-get-offer-coupon"), alt: "E-mail, który dostaje klient: nagłówek A special offer just for you, powitanie dla Anny, złoty kupon na 20% zniżki na każdą usługę i przycisk Book now obwiedziony złotą ramką" },
      },
      {
        name: "Naciśnij „Preview email” i „Send a test”",
        text: "Naciśnij „Preview email”, żeby zobaczyć e-mail dokładnie tak, jak wygląda na telefonie klienta. Dla pewności naciśnij „Send a test”, żeby dostać kopię we własnej skrzynce, bezpłatnie. Sprawdź teraz nazwę salonu, ofertę i datę końca, bo wysłanego e-maila nie da się zmienić.",
        image: { src: shot("preview-email-and-send-a-test"), alt: "Recipients 1, Cost 1 i Points left 999 nad złotym przyciskiem wysyłki, Save draft, przycisk Preview email obwiedziony złotą ramką i pole Send a test" },
      },
      {
        name: "Wybierz „Send now” albo „Schedule” i wyślij",
        text: "W „Send the campaign” wybierz „Send now” albo „Schedule”, żeby wysłać w wybranym dniu i o wybranej porze. Sprawdź liczbę odbiorców i pozostałe punkty, a potem naciśnij złoty przycisk wysyłki. Potem otwórz zakładkę „Campaigns”, żeby śledzić otwarcia i kliknięcia.",
        image: { src: shot("send-now-or-schedule"), alt: "Krok 4 Send the campaign z opcjami Send now i Schedule obwiedzionymi złotą ramką, polami Recipients, Cost i Points left oraz złotym przyciskiem Send" },
      },
    ],
  },
  faq: [
    {
      q: "Ile kosztuje wysłanie mailingu promocyjnego do klientów w VaraaAi?",
      a: "Każdy wysłany e-mail kosztuje 1 punkt Vara. Testowy e-mail na twój adres jest darmowy, a punkty schodzą dopiero przy wysyłce do klientów. Przed wysyłką krok „Send the campaign” pokazuje odbiorców, koszt i pozostałe punkty.",
    },
    {
      q: "Jak zdobyć więcej punktów Vara?",
      a: "Lekcja podaje dwa sposoby: naciśnij „Zalicz się” albo poleć VaraaAi innemu salonowi swoim linkiem polecającym. Oba są w części „Marketing” poświęconej punktom Vara.",
    },
    {
      q: "Czy w email marketingu dla salonu pisać do wszystkich klientów, czy dzielić ich na grupy?",
      a: "Dziel ich na grupy. Oferta zachęcająca do powrotu, wysłana do „Haven't been back”, działa lepiej niż wysłana do wszystkich, bo klienci czują, że e-mail jest dla nich. „All customers” pasuje do ogólnych nowości salonu.",
    },
    {
      q: "Jak sprawić, żeby e-mail witał każdego klienta po imieniu?",
      a: "Pisząc temat albo treść, naciśnij przycisk „Customer name”. Wstawia on {ten}, które jest zastępowane imieniem każdego klienta w chwili wysyłki e-maila.",
    },
    {
      q: "Czy mogę zobaczyć e-mail przed wysłaniem do klientów?",
      a: "Tak. Naciśnij „Preview email”, żeby zobaczyć go dokładnie tak, jak na telefonie klienta. Możesz też nacisnąć „Send a test”, żeby dostać kopię we własnej skrzynce bez zużywania punktów.",
    },
    {
      q: "Czy mogę zaplanować mailing promocyjny?",
      a: "Tak. W kroku „Send the campaign” wybierz „Schedule” zamiast „Send now” i ustaw datę oraz godzinę, o której e-mail ma wyjść.",
    },
    {
      q: "Skąd wiem, czy klienci otworzyli e-mail salonu?",
      a: "Otwórz zakładkę „Campaigns” w „Marketing”. Każda wysłana kampania pokazuje swoje otwarcia i kliknięcia.",
    },
  ],
  related: ["khach-hang", "the-tich-diem", "the-khach-quen", "fanpage"],
};

export default article;

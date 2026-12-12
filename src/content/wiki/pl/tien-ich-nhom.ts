import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tien-ich-nhom/${name}.webp`;
const shot = (name: string) => `/wiki/tien-ich-nhom/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "szkolenie-pracownikow-salonu",
  lesson: "tien-ich-nhom",
  category: "salon",
  title: "Szkolenie pracowników salonu: czat zespołu, ogłoszenia dla personelu i biblioteka szkoleń dla całego salonu",
  metaTitle: "Szkolenie pracowników salonu: czat, ogłoszenia, lekcje",
  metaDescription:
    "Jak używać Team hub w VaraaAi z zespołem salonu: czat zespołu, ogłoszenia z potwierdzeniem przeczytania i obowiązkowe lekcje z podglądem, kto je skończył.",
  keyword: "szkolenie pracowników salonu",
  keywords: [
    "szkolenie nowych stylistek paznokci",
    "czat zespołu w salonie",
    "ogłoszenie o zasadach w salonie dla pracowników",
    "procedury w salonie kosmetycznym",
    "potwierdzenie przeczytania ogłoszenia przez pracowników",
    "komunikacja wewnętrzna w salonie",
    "obowiązkowe szkolenia dla pracowników",
  ],
  excerpt: "Jedno wspólne miejsce dla właściciela i zespołu: czat grupowy, oficjalne ogłoszenia z potwierdzeniem przeczytania i biblioteka szkoleń otwierana w telefonie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("doi-ngu-tho-lam-viec-trong-salon-toc-lon"),
    alt: "Kilku fryzjerów pracuje z klientami przy rzędzie foteli w dużym salonie z wysokimi łukowymi oknami i żyrandolami",
  },
  takeaways: [
    "**„Team hub”** ma trzy główne części: „Team chat”, „Notices” i „Training”.",
    "Grupa **„Whole salon”** obejmuje już każdą osobę z zespołu. Dotknij „New chat”, żeby napisać prywatnie do jednej osoby.",
    "Ogłoszenia mają trzy priorytety, **„Normal”, „Important” i „Urgent”**, i można je przypiąć na górze.",
    "Włącz **„Ask staff to confirm”**, żeby zobaczyć, kto przeczytał ogłoszenie.",
    "Lekcja może zawierać kroki, link do filmu na YouTube i załączone pliki. Włącz **„Required”**, żeby śledzić, kto ją ukończył.",
  ],
  intro: [
    "Szkolenie pracowników salonu najczęściej odbywa się pocztą pantoflową: doświadczona osoba pokazuje nowej coś między dwoma klientami i każdy zapamiętuje to trochę inaczej. Tak samo wędrują zmiany grafiku i nowe zasady w salonie, więc w większym zespole łatwo o sytuację, w której każdy słyszał inną wersję.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Team hub: chat, notices and staff training”. Nauczysz się korzystać z czatu zespołu salonu, publikować oficjalne ogłoszenie i sprawdzać, kto je przeczytał, pisać lekcję szkoleniową dla całego zespołu i śledzić, kto ją ukończył.",
  ],
  sections: [
    {
      id: "dlaczego-salon-z-rosnacym-zespolem-potrzebuje-jednego-miejsc",
      title: "Dlaczego salon z rosnącym zespołem potrzebuje jednego miejsca na komunikację wewnętrzną",
      blocks: [
        { p: "Zespół trzech czy czterech osób nadal może rozmawiać twarzą w twarz. Dodaj więcej osób, więcej zmian i osoby na część etatu, a nigdy nie ma chwili, w której wszyscy są w salonie naraz. Właściciel tłumaczy coś rano, a zmiana popołudniowa o tym nie słyszy. Ktoś, kto zaczął w zeszłym tygodniu, nie zna reguły ustalonej w zeszłym miesiącu." },
        { p: "Wiele salonów używa grupy w prywatnym komunikatorze. Działa to przez jakiś czas, a potem wychodzą trzy słabości. Służbowe wiadomości mieszają się z prywatnymi. Ważne ogłoszenie ginie pod kilkudziesięcioma wiadomościami. I nikt nie wie na pewno, czy ktoś je przeczytał." },
        { p: "„Team hub” w VaraaAi to wspólna przestrzeń pracy całego zespołu, oddzielona od prywatnych wiadomości. Dzieli informacje na trzy rodzaje, każdy z własnym miejscem: codzienna rozmowa w „Team chat”, oficjalne wiadomości w „Notices” i fachowa wiedza w „Training”." },
        { img: { src: shot("team-hub-your-salons-workspace"), alt: "Przegląd Team hub z kartą Your salon's workspace w złotym obrysie, pokazującą liczbę osób w zespole", caption: "Przegląd Team hub pokazuje, ilu członków ma zespół." } },
      ],
    },
    {
      id: "co-przygotowac-zanim-wprowadzisz-caly-zespol",
      title: "Co przygotować, zanim wprowadzisz cały zespół",
      blocks: [
        { p: "Przegląd Team hub pokazuje, ilu członków ma twój zespół. Jeśli ta liczba nie zgadza się z osobami w twoim salonie, najpierw przejdź poradnik o [dodawaniu pracowników i ustawianiu uprawnień](lesson:nhan-vien)." },
        { p: "Najprzydatniejsze przed startem jest ustalenie, jaki rodzaj wiadomości trafia gdzie. Poniższa tabela idzie za tym, jak lekcja opisuje trzy części:" },
        {
          table: {
            head: ["Rodzaj informacji", "Gdzie to trafia", "Dlaczego"],
            rows: [
              ["Szybkie pytania w ciągu dnia, zdjęcie stylizacji, jakiej chce klient", "„Team chat”", "Potrzebna odpowiedź od razu, po przeczytaniu sprawa załatwiona"],
              ["Grafiki, zasady w salonie, wydarzenia", "„Notices”", "Oficjalne wiadomości od właściciela, które mają zostać w jednym miejscu"],
              ["Jak wykonać usługę, jak czyścić narzędzia", "„Training”", "Używane długo, a nowe osoby nadal muszą to przeczytać"],
            ],
          },
        },
        { note: "Powiedz całemu salonowi jasno od pierwszego dnia: wszystko, co pojawia się w „Notices”, uznaje się za przekazane każdemu. Ta umowa jest uczciwa tylko wtedy, gdy naprawdę publikujesz tam każdą oficjalną wiadomość.", kind: "tip", title: "Jedna umowa dla całego salonu" },
      ],
    },
    {
      id: "czat-zespolu-w-salonie-do-czego-go-uzywac",
      title: "Czat zespołu w salonie: do czego go używać",
      blocks: [
        { p: "W „Team chat” jest już grupa „Whole salon”, do której każdy członek należy automatycznie. Nie musisz nikogo zapraszać, a nowe osoby nie zostają pominięte. Wpisz wiadomość i dotknij wyślij; możesz wysyłać też zdjęcia i filmy." },
        { p: "Zdjęcia i filmy sprawiają, że czat jest przydatny w salonie beauty. Stylistka pokazuje zestaw paznokci, który właśnie skończyła. Recepcjonistka wrzuca zdjęcie inspiracji od klientki i pyta, kto może to zrobić. Takie wymiany mają być szybkie i nie muszą być długo przechowywane." },
        { p: "„New chat” otwiera prywatną rozmowę z jedną osobą. Używaj jej do spraw dotyczących tylko jednej osoby, takich jak uwagi o przebiegu dyżuru albo zamiana dyżurów. Prywatna uwaga na osobności to uprzejmość, jakiej potrzebuje każdy salon." },
        { img: { src: shot("type-a-message-in-team-chat"), alt: "Ekran czatu zespołu z polem wiadomości z tekstem Don't forget: team meeting on Monday at 9 am w złotym obrysie i okrągłym przyciskiem wysyłania po prawej", caption: "Wpisz wiadomość i dotknij przycisku wysyłania po prawej." } },
      ],
    },
    {
      id: "ogloszenia-dla-personelu-trzy-priorytety-przypinanie-i-potwi",
      title: "Ogłoszenia dla personelu: trzy priorytety, przypinanie i potwierdzenie przeczytania",
      blocks: [
        { p: "„Notices” służy do oficjalnych wiadomości od właściciela: grafików, zasad w salonie, wydarzeń. W odróżnieniu od czatu ogłoszenie ma tytuł i priorytet i zostaje na tablicy, dopóki go nie zmienisz lub nie usuniesz." },
        {
          table: {
            head: ["Priorytet", "Proponowane użycie (przykłady)"],
            rows: [
              ["„Normal”", "Warto wiedzieć, ale nie pilne, na przykład wydarzenie w salonie w przyszłym miesiącu"],
              ["„Important”", "Dotyczy dyżurów wszystkich osób, na przykład grafik świąteczny"],
              ["„Urgent”", "Trzeba to wiedzieć jeszcze dziś, na przykład nagłe zamknięcie salonu"],
            ],
          },
        },
        { p: "Lekcja nazywa tylko trzy priorytety; przykłady to propozycja tego poradnika. Pamiętaj, żeby używać „Urgent” oszczędnie. Jeśli co tydzień jest pilne ogłoszenie, to słowo przestaje działać." },
        { img: { src: shot("posted-notice-important-pinned"), alt: "Tablica ogłoszeń z ogłoszeniem Christmas week schedule w złotym obrysie, oznaczonym Important i Pinned, z tekstem o godzinach otwarcia od 21 do 24 grudnia", caption: "Przykładowe ogłoszenie z filmu: grafik na tydzień świąteczny, oznaczony „Important” i przypięty na górze." } },
        { p: "Dwa przełączniki pod priorytetem decydują, jak ogłoszenie jest traktowane. „Pin to top” trzyma je na górze tablicy. „Ask staff to confirm” pokazuje, kto je przeczytał: personel dotyka, żeby potwierdzić, że przeczytał i zrozumiał, a ty widzisz, kto to zrobił. Włącz to przy zasadach w salonie i zmianach grafiku. Zastępuje pytanie, które trzeba by zadawać każdej osobie osobno: czy to już przeczytane?" },
        { p: "Do ogłoszenia możesz też dołączyć zdjęcia, filmy i dokumenty, na przykład grafik jako obraz." },
      ],
    },
    {
      id: "biblioteka-szkolen-salonu-jak-napisac-lekcje-dla-nowych-prac",
      title: "Biblioteka szkoleń salonu: jak napisać lekcję dla nowych pracowników",
      blocks: [
        { p: "„Training” to własna biblioteka salonu. Każda lekcja ma tytuł, temat, spisane kroki i, jeśli chcesz, link do filmu na YouTube albo załączone pliki. Personel otwiera ją i uczy się w telefonie o każdej porze." },
        { img: { src: shot("training-library-lesson-card"), alt: "Biblioteka szkoleń z kartą lekcji Our gel manicure routine w złotym obrysie, z tematem Service techniques i czasem 10 min", caption: "Zapisana lekcja pojawia się w bibliotece jako karta z tematem i czasem trwania." } },
        { p: "Pisząc lekcję, wybierasz temat. W filmie są takie tematy: Service techniques, Hygiene & safety, Customer care, Products, House rules, Sales i Other. Ta lista jest też dobrym przypomnieniem, o czym w salonie powinny być lekcje." },
        { p: "Przydatna lekcja jest zwykle krótka i idzie w kolejności, w jakiej faktycznie pracują ręce. Kilka propozycji:" },
        {
          ul: [
            "**Jedno zadanie na lekcję.** Rutyna jednej usługi to jedna lekcja; jak posprzątać stanowisko po każdym kliencie to druga.",
            "**Pisz ponumerowane kroki**, po jednej czynności, tak jak chcesz, żeby wykonywała ją każda stylistka w twoim salonie.",
            "**Dodaj powód** do kroków, które ludzie lubią pomijać. Kto rozumie, po co, ten rzadziej idzie na skróty.",
            "**Dodaj film, gdy ruch trudno opisać.** Wklej link do YouTube w polu filmu.",
          ],
        },
        { p: "Nie musisz pisać wszystkiego od zera. Lekcje rzemiosła w [VaraaAi Academy](/academy) mogą posłużyć za ramę dla rutyn twojego salonu, na przykład [jak zrobić lakier hybrydowy](lesson:son-gel) dla techniki i [dezynfekcja narzędzi](lesson:ve-sinh-dung-cu) dla higieny. Dostosuj je do produktów i sposobu pracy twojego salonu." },
        { note: "Włącz „Required” przy lekcjach, które musi przejść każda osoba z zespołu, takich jak higiena i bezpieczeństwo. Możesz wtedy śledzić, kto je ukończył. Nie włączaj tego przy każdej lekcji, bo gdy wszystko jest obowiązkowe, nic nie ma pierwszeństwa.", kind: "info", title: "Które lekcje uczynić obowiązkowymi" },
      ],
    },
    {
      id: "typowe-sytuacje-z-team-hub",
      title: "Typowe sytuacje z Team hub",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Ważne ogłoszenie zjeżdża w dół pod nowszymi", "Włącz „Pin to top” przy tym ogłoszeniu"],
              ["Nie masz pewności, kto przeczytał nowe zasady w salonie", "Włącz „Ask staff to confirm” przy publikowaniu"],
              ["Chcesz porozmawiać z jedną osobą prywatnie", "Dotknij „New chat” w „Team chat”"],
              ["Nowa stylistka nie zna jeszcze rutyn salonu", "Pokaż jej „Training” i włącz „Required” przy lekcjach do przejścia na początek"],
              ["Ruch trudno wyjaśnić słowami", "Wklej link do filmu na YouTube w lekcji"],
            ],
          },
        },
        { p: "Trzy części Team hub wspierają też inne prace w salonie. Gdy zaczniesz korzystać z [magazynu salonu](lesson:kho-hang), krótka lekcja o skanowaniu przyjęć i wydań pomoże wszystkim robić to tak samo. Gdy zmienisz sposób, w jaki [pracownicy raportują swoje przychody](lesson:doanh-thu-nhan-vien), ogłoszenie z potwierdzeniem przeczytania zadba, żeby nikt nie mógł powiedzieć, że nie wiedział." },
      ],
    },
  ],
  howTo: {
    title: "Jak korzystać z czatu, ogłoszeń i szkolenia pracowników salonu w VaraaAi: kroki",
    id: "jak-korzystac-z-czatu-ogloszen-i-szkolenia-pracownikow-salon",
    after: "co-przygotowac-zanim-wprowadzisz-caly-zespol",
    lead: "Siedem kroków prowadzi po kolei przez trzy części Team hub, w kolejności z filmu z lekcji.",
    steps: [
      {
        name: "Otwórz „Team hub”",
        text: "W panelu firmy dotknij „Team hub”. Przegląd pokazuje, ilu członków ma zespół, i trzy główne części: „Team chat”, „Notices” i „Training”. Dotknij każdej z nich, żeby ją otworzyć.",
      },
      {
        name: "Otwórz „Team chat” i grupę „Whole salon”",
        text: "Dotknij „Team chat”. Grupa „Whole salon” obejmuje już każdą osobę z zespołu, więc nie musisz tworzyć grupy ani nikogo zapraszać. Dotknij grupy, żeby otworzyć rozmowę.",
        image: { src: shot("team-chat-whole-salon-new-chat"), alt: "Sekcja Team chat z grupą Whole salon w złotym obrysie oraz polem wyszukiwania i przyciskiem New chat nad nią" },
      },
      {
        name: "Wpisz wiadomość i dotknij wyślij",
        text: "Wpisz wiadomość w polu wiadomości i dotknij wyślij. Możesz wysyłać też zdjęcia i filmy. Żeby napisać prywatnie do jednej osoby, wróć do listy i dotknij „New chat”.",
      },
      {
        name: "Dotknij „Write a notice” i wpisz tekst",
        text: "W „Notices” dotknij „Write a notice”. Wpisz tytuł i treść. Napisz tytuł, który mówi, czego dotyczy ogłoszenie, bo wiele osób czyta najpierw tylko tytuł.",
        image: { src: shot("write-a-notice-title-and-message"), alt: "Okno Write a notice z tytułem Christmas week schedule i jego treścią w złotym obrysie oraz trzema priorytetami poniżej" },
      },
      {
        name: "Wybierz priorytet, przypnij, poproś o potwierdzenie, potem dotknij „Post notice”",
        text: "Wybierz priorytet: „Normal”, „Important” albo „Urgent”. Włącz „Pin to top”, jeśli ogłoszenie ma zostać na górze tablicy, i „Ask staff to confirm”, jeśli chcesz wiedzieć, kto je przeczytał. Potem dotknij „Post notice”.",
        image: { src: shot("pin-to-top-ask-staff-to-confirm"), alt: "Priorytety Normal, Important i Urgent z przełącznikami Pin to top i Ask staff to confirm w złotym obrysie oraz przyciskiem Post notice poniżej" },
      },
      {
        name: "Dotknij „Add a lesson”, nadaj tytuł i temat i napisz kroki",
        text: "W „Training” dotknij „Add a lesson”. Nadaj tytuł, wybierz temat, potem napisz kroki albo wklej link do YouTube. Pisz je w prawdziwej kolejności pracy w twoim salonie, żeby nowa stylistka mogła od razu za nimi iść.",
        image: { src: shot("add-a-lesson-topic-and-steps"), alt: "Formularz nowej lekcji z tematami w złotym obrysie, polem filmu YouTube poniżej i pierwszymi krokami rutyny manicure hybrydowego" },
      },
      {
        name: "W razie potrzeby włącz „Required”, potem dotknij „Save lesson”",
        text: "Włącz „Required”, jeśli każda osoba z zespołu musi przejść tę lekcję; możesz wtedy śledzić, kto ją ukończył. Dotknij „Save lesson”, a personel może ją otworzyć i uczyć się w telefonie o każdej porze.",
        image: { src: shot("required-lesson-visible-to-staff"), alt: "Przełącznik Required w złotym obrysie z uwagą, że każda osoba z zespołu musi ukończyć lekcję, przełącznik Visible to staff, czas w minutach i przycisk Save lesson" },
      },
    ],
  },
  faq: [
    {
      q: "Z jakich części składa się Team hub w VaraaAi?",
      a: "Trzy główne części to „Team chat”, „Notices” i „Training”. To wspólna przestrzeń pracy salonu dla właściciela i zespołu, gdzie zespół rozmawia, dostaje ogłoszenia i się uczy.",
    },
    {
      q: "Jak sprawdzić, którzy pracownicy przeczytali ogłoszenie?",
      a: "Pisząc ogłoszenie, włącz „Ask staff to confirm”. Personel potwierdza po przeczytaniu, a ty widzisz, kto to zrobił.",
    },
    {
      q: "Czy grafiki i zasady w salonie mają trafiać na czat zespołu, czy do ogłoszeń?",
      a: "Do „Notices”. Ta część służy do oficjalnych wiadomości od właściciela, takich jak grafiki, zasady w salonie i wydarzenia. Możesz ustawić priorytet i przypiąć ogłoszenie na górze, żeby się nie zgubiło.",
    },
    {
      q: "Co może zawierać lekcja w szkoleniu pracowników salonu?",
      a: "Spisane kroki, link do filmu na YouTube i załączone pliki. Personel otwiera lekcję i uczy się w telefonie o każdej porze.",
    },
    {
      q: "Skąd wiem, kto skończył lekcję szkoleniową?",
      a: "Włącz „Required” podczas pisania lekcji. Staje się ona lekcją, którą musi przejść każda osoba z zespołu, a ty możesz śledzić, kto ją ukończył.",
    },
    {
      q: "Jak napisać prywatnie do jednej osoby z zespołu?",
      a: "W „Team chat” dotknij „New chat”, żeby otworzyć prywatną rozmowę z tą osobą. Grupa „Whole salon” służy do wiadomości do wszystkich członków.",
    },
  ],
  related: ["nhan-vien", "kho-hang", "chi-nhanh", "doanh-thu-nhan-vien"],
};

export default article;

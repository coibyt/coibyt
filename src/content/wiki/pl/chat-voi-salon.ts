import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chat-voi-salon/${name}.webp`;
const shot = (name: string) => `/wiki/chat-voi-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "napisac-do-salonu-online",
  lesson: "chat-voi-salon",
  category: "booking",
  title: "Jak napisać do salonu online na VaraaAi: zapytaj o ceny i wolne terminy bez dzwonienia",
  metaTitle: "Napisać do salonu online: ceny i wolne terminy | VaraaAi",
  metaDescription:
    "Jak napisać do salonu w VaraaAi: naciśnij „Napisz do salonu”, wpisz pytanie, dołącz zdjęcie stylizacji, przeczytaj odpowiedź i znajdź czaty w „Wiadomościach”.",
  keyword: "napisać do salonu online",
  keywords: [
    "czat z salonem",
    "zapytać salon paznokci o cenę",
    "czy salon ma wolny termin",
    "wysłać salonowi zdjęcie wzoru na paznokcie",
    "stare wiadomości z salonem",
    "wiadomości VaraaAi",
  ],
  excerpt: "Naciśnij „Napisz do salonu” na stronie salonu, żeby zapytać o ceny lub wolne terminy, dołącz zdjęcie wymarzonej stylizacji i szukaj odpowiedzi w „Wiadomościach”.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-nhan-tin-cho-salon-lam-dep-tren-dien-thoai"),
    alt: "Młoda kobieta z długimi falowanymi włosami w kremowym swetrze siedzi na kanapie przy oknie i z uśmiechem pisze na telefonie",
  },
  takeaways: [
    "Przycisk **„Napisz do salonu”** jest na stronie każdego salonu, tuż obok „Book now”.",
    "Wpisz pytanie w polu „Type a message...” i naciśnij wyślij. Salon odpowiada w tym samym oknie czatu.",
    "Możesz **dołączyć zdjęcie**, na przykład wzoru paznokci, który ci się podoba, żeby salon mógł dokładniej doradzić i podać cenę.",
    "Każda rozmowa jest zapisana w **„Wiadomościach”**: stuknij swoje imię u góry, żeby je otworzyć.",
    "Czat służy do pytań. Żeby zarezerwować miejsce, nadal naciskasz „Book now” i wybierasz termin jak zwykle.",
  ],
  intro: [
    "Wiele pytań przed wizytą w salonie nie jest warte telefonu: czy w sobotę po południu jest wolny termin, ile kosztuje ten wzór na paznokcie, czy trzeba najpierw zdjąć stary żel. W VaraaAi możesz napisać do salonu online prosto z jego strony, dołączyć zdjęcie wymarzonej stylizacji i przeczytać odpowiedź, kiedy ci wygodnie.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Chat with the salon”. Dowiesz się, gdzie jest przycisk czatu, jak napisać wiadomość, na którą salon od razu odpowie, i gdzie szukać dawnych rozmów w „Wiadomościach”.",
  ],
  sections: [
    {
      id: "kiedy-lepiej-napisac-do-salonu-a-kiedy-zadzwonic",
      title: "Kiedy lepiej napisać do salonu, a kiedy zadzwonić",
      blocks: [
        { p: "Telefon ma dwie wady. Stylistka zajęta klientką trudno odbiera, a głosem nie pokażesz stylizacji, której chcesz. Wiadomość rozwiązuje oba problemy: salon odpowiada, gdy ma wolne ręce, a jedno zdjęcie mówi więcej niż kilka zdań." },
        { p: "Lekcja wymienia rzeczy, o które klienci piszą najczęściej:" },
        {
          ul: [
            "**Wolne terminy:** czy salon może cię przyjąć w dniu i o godzinie, które masz na myśli.",
            "**Ceny:** ile kosztuje konkretny wzór, strzyżenie lub zabieg.",
            "**Uwagi przed wizytą:** wszystko, o czym salon ma wiedzieć przed spotkaniem.",
          ],
        },
        { note: "Zanim zaczniesz, zaloguj się. „Wiadomości”, gdzie zapisują się rozmowy, są częścią twojego konta. Jeśli nie masz jeszcze konta, zobacz [załóż konto i zaloguj się](lesson:tai-khoan): zajmuje to około minuty i jest bezpłatne.", kind: "info", title: "Zanim zaczniesz" },
      ],
    },
    {
      id: "jak-napisac-wiadomosc-na-ktora-salon-od-razu-odpowie",
      title: "Jak napisać wiadomość, na którą salon od razu odpowie",
      blocks: [
        { p: "Wiadomość w stylu „ile kosztuje taki?” bez zdjęcia zwykle wywołuje trzy czy cztery pytania zwrotne od salonu. Oszczędzisz czas obu stronom, jeśli najważniejsze szczegóły podasz już w pierwszej wiadomości." },
        {
          table: {
            head: ["O co chcesz zapytać", "Co dołączyć"],
            rows: [
              ["Czy jest wolny termin", "Usługę, dzień i mniej więcej, o której możesz przyjść"],
              ["Cenę wzoru na paznokcie", "Zdjęcie wzoru i swoich obecnych paznokci: naturalnych albo ze starym żelem lub akrylem do zdjęcia"],
              ["Cenę strzyżenia lub koloryzacji", "Zdjęcie fryzury, która ci się podoba, i swoich włosów teraz oraz informację, czy były już rozjaśniane lub farbowane"],
              ["Przedłużanie rzęs lub lifting rzęs", "Zdjęcie wymarzonego efektu i informację, czy masz jeszcze stare rzęsy przedłużane"],
              ["Uwagi przed wizytą", "Co salon powinien wiedzieć: wrażliwa skóra lub oczy, przyjście z małym dzieckiem, konieczność skończenia o określonej godzinie"],
            ],
          },
        },
        { note: "Dołączenie zdjęcia wymarzonej stylizacji to główna rada z lekcji. Dwie osoby mogą wyobrażać sobie coś zupełnie innego pod tą samą nazwą, na przykład „cat-eye” na paznokciach czy „fryzura w warstwach”, ale zdjęcie można odczytać tylko w jeden sposób. Ze zdjęciem salon doradzi i wyceni dokładniej.", kind: "tip", title: "Jedno zdjęcie zamiast wielu słów" },
      ],
    },
    {
      id: "wiadomosci-tu-zapisuja-sie-twoje-rozmowy-z-salonami",
      title: "Wiadomości: tu zapisują się twoje rozmowy z salonami",
      blocks: [
        { p: "Nie musisz wracać na stronę każdego salonu, żeby znaleźć odpowiedź. Stuknij swoje imię u góry i wybierz „Wiadomości”: są tam wszystkie rozmowy ze wszystkimi salonami, po jednym wierszu na salon, z ostatnią wiadomością." },
        { img: { src: shot("inbox-conversations-with-salons"), alt: "Strona Inbox w VaraaAi z rozmową z Lumi Beauty Paris zaznaczoną na złoto i jej ostatnią wiadomością o rezerwacji na 14:00 w sobotę (widok angielski)", caption: "Każdy salon, z którym korespondujesz, to jeden wiersz w „Wiadomościach” (na zrzucie widok angielski: „Inbox”)." } },
        { p: "Wiadomości przydają się najbardziej w dniu wizyty. Otwierasz rozmowę ponownie i masz cenę podaną przez salon, zaproponowaną godzinę i wysłane zdjęcie, gotowe do pokazania stylistce." },
      ],
    },
    {
      id: "czat-uwaga-przy-rezerwacji-czy-telefon-co-wybrac",
      title: "Czat, uwaga przy rezerwacji czy telefon: co wybrać",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Najlepszy sposób"],
            rows: [
              ["Jeszcze nie wiesz, czy rezerwować, i najpierw chcesz zapytać o cenę lub terminy", "Naciśnij „Napisz do salonu” na stronie salonu"],
              ["Masz już wybraną usługę i godzinę i chcesz tylko dopisać jedno zdanie", "Wpisz je w polu „Wiadomość do salonu (opcjonalnie)” w kroku ze szczegółami rezerwacji"],
              ["Chcesz, żeby salon zobaczył wzór, zanim poda cenę", "Napisz na czacie i dołącz zdjęcie"],
              ["Coś pilnego w dniu wizyty, na przykład spóźnienie", "Zadzwoń pod numer ze strony salonu lub z „View booking details”"],
              ["Minął termin samodzielnego anulowania, a musisz odwołać lub przesunąć wizytę", "Skontaktuj się bezpośrednio z salonem, telefonicznie lub wiadomością"],
            ],
          },
        },
        { p: "To, jak szybko salon odpowie, zależy od salonu i od tego, jak ma zajęty dzień. Gdy sprawa liczy się w minutach, telefon nadal jest bezpieczniejszym wyborem." },
      ],
    },
    {
      id: "po-odpowiedzi-salonu",
      title: "Po odpowiedzi salonu",
      blocks: [
        { p: "Wiadomość nie rezerwuje ci miejsca. Gdy salon napisze, że ma wolny termin, zamknij czat i naciśnij tuż obok „Book now”, żeby wybrać usługę, osobę, datę i godzinę, tak jak w poradniku o [rezerwacji wizyty w salonie online](lesson:dat-lich-online). Rezerwacja pojawi się wtedy w [Moich rezerwacjach](lesson:lich-hen-cua-toi), gdzie możesz ją sprawdzić albo anulować samodzielnie." },
        { p: "Jeśli to salon, do którego planujesz wracać, [obserwuj salon](lesson:theo-doi-salon), a jego oferty i nowe stylizacje będą pojawiać się w twoich aktualnościach." },
        { note: "Salony odpowiadają klientom w sekcji wiadomości swojego panelu, z zapisanymi odpowiedziami i asystentem AI, który może odpisywać pod ich nieobecność. Zobacz lekcję [Wiadomości i asystent AI](lesson:tin-nhan-ai).", kind: "info", title: "Prowadzisz salon?" },
      ],
    },
  ],
  howTo: {
    title: "Jak napisać do salonu na VaraaAi",
    id: "jak-napisac-do-salonu-na-varaaai",
    after: "kiedy-lepiej-napisac-do-salonu-a-kiedy-zadzwonic",
    lead: "Sześć kroków, z których dołączenie zdjęcia jest opcjonalne. Nazwy przycisków w cudzysłowie to napisy, które widzisz na ekranie.",
    steps: [
      {
        name: "Otwórz stronę salonu i naciśnij „Napisz do salonu”",
        text: "Znajdź salon na [stronie wyszukiwania](/search) i otwórz jego stronę. Pod nazwą, adresem i numerem telefonu salonu jest rząd przycisków: „Napisz do salonu” stoi tuż obok „Book now”. Naciśnij go, a otworzy się okno czatu.",
        image: { src: shot("chat-with-salon-button-next-to-book-now"), alt: "Strona salonu Lumi Beauty Paris w VaraaAi z przyciskiem Chat with salon zaznaczonym na złoto obok czarnego przycisku Book now (widok angielski)" },
      },
      {
        name: "Wpisz pytanie w polu „Type a message...”",
        text: "Napisz pytanie jak najdokładniej: jaka usługa, który dzień, mniej więcej o której. W filmie z lekcji klientka pyta, czy w sobotę po południu jest wolny termin na manicure hybrydowy.",
        image: { src: shot("type-your-question-in-message-box"), alt: "Okno czatu na stronie salonu z polem wiadomości zaznaczonym na złoto i wpisywanym pytaniem o rezerwację liftingu rzęs (widok angielski)" },
      },
      {
        name: "Dołącz zdjęcie, jeśli to pomoże",
        text: "Przycisk dołączania zdjęcia jest po lewej stronie pola wiadomości. Użyj go, żeby wysłać wzór paznokci, fryzurę lub efekt rzęs, który ci się podoba. Ze zdjęciem salon poda dokładniejszą cenę, a ty nie musisz opisywać wszystkiego słowami.",
        image: { src: shot("attach-photo-button-chat"), alt: "Okno czatu z przyciskiem spinacza do dołączania zdjęcia zaznaczonym na złoto po lewej stronie pola wiadomości (widok angielski)" },
      },
      {
        name: "Naciśnij wyślij",
        text: "Przycisk wysyłania to okrągły przycisk ze strzałką, po prawej stronie pola wiadomości. Naciśnij go raz, a twoja wiadomość pojawi się na czacie.",
        image: { src: shot("press-send-message-to-salon"), alt: "Okno czatu w VaraaAi z okrągłym przyciskiem wysyłania ze strzałką zaznaczonym na złoto po prawej stronie pola wiadomości (widok angielski)" },
      },
      {
        name: "Przeczytaj odpowiedź salonu",
        text: "Gdy salon odpowie, odpowiedź od razu pojawi się na czacie, pod twoją wiadomością. Jeśli coś zostaje niejasne, po prostu zapytaj ponownie w tym samym oknie.",
        image: { src: shot("salon-reply-in-chat-window"), alt: "Czat z Lumi Beauty Paris, z odpowiedzią, że klientka może zarezerwować sobotę na 14:00, zaznaczoną na złoto (widok angielski)" },
      },
      {
        name: "Znajdź rozmowę później w „Wiadomościach”",
        text: "Żeby przeczytać ją później, stuknij swoje imię u góry strony i wybierz „Wiadomości”. Naciśnij wiersz salonu, a cała rozmowa otworzy się ponownie.",
        image: { src: shot("open-inbox-page"), alt: "Strona Inbox w VaraaAi z nagłówkiem Inbox zaznaczonym na złoto i listą rozmów pod nim (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Gdzie jest przycisk „Napisz do salonu”?",
      a: "Na stronie każdego salonu w VaraaAi, tuż obok przycisku „Book now”. Każdy salon ma własny przycisk czatu, więc otwórz stronę salonu, do którego chcesz napisać, i naciśnij go tam.",
    },
    {
      q: "Czy pisanie do salonu w VaraaAi coś kosztuje?",
      a: "Nie. VaraaAi jest bezpłatne dla klientów, także szukanie salonów, rezerwowanie i pisanie do salonów.",
    },
    {
      q: "Czy mogę wysłać salonowi zdjęcie wymarzonej stylizacji?",
      a: "Tak. Po lewej stronie pola „Type a message...” jest przycisk dołączania zdjęcia. Zdjęcie wzoru paznokci, fryzury lub efektu rzęs pomaga salonowi dokładniej doradzić i podać cenę.",
    },
    {
      q: "Gdzie zobaczę stare wiadomości z salonem?",
      a: "Stuknij swoje imię u góry strony i wybierz „Wiadomości”. Są tam wszystkie twoje rozmowy z salonami.",
    },
    {
      q: "Czy po zapytaniu wiadomością o wolny termin nadal muszę zarezerwować wizytę?",
      a: "Tak. Wiadomości służą tylko do pytań i ustalania szczegółów. Żeby zająć miejsce, naciśnij „Book now” na stronie salonu, wybierz usługę oraz wolną datę i godzinę, a potem potwierdź.",
    },
    {
      q: "Gdzie zobaczę odpowiedź salonu?",
      a: "Odpowiedź pojawia się w otwartym oknie czatu. Jeśli nie masz już otwartego czatu, otwórz „Wiadomości” na swoim koncie, żeby ją przeczytać.",
    },
  ],
  related: ["lich-hen-cua-toi", "viet-danh-gia", "dat-lich-online", "theo-doi-salon"],
};

export default article;

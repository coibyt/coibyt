import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-thanh-vien/${name}.webp`;
const shot = (name: string) => `/wiki/the-thanh-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "karta-lojalnosciowa-w-salonie",
  lesson: "the-thanh-vien",
  category: "booking",
  title: "Karta lojalnościowa w salonie w VaraaAi: jak zbierać punkty, zapraszać znajomych i dostać rabat",
  metaTitle: "Karta lojalnościowa w salonie: punkty, znajomi, rabat",
  metaDescription:
    "Jak działa karta lojalnościowa salonu w VaraaAi: pokaż kod QR i zbieraj punkty przy wizytach, zaproś znajomych po 2 punkty i odbierz rabat za pełną kartę.",
  keyword: "karta lojalnościowa w salonie",
  keywords: [
    "program lojalnościowy salonu kosmetycznego",
    "karta lojalnościowa salon paznokci",
    "zbieranie pieczątek w salonie",
    "nagroda za polecenie salonu znajomej",
    "jak działa karta stałego klienta w salonie",
    "karta stałego klienta z kodem QR",
  ],
  excerpt: "Każda wizyta w ulubionym salonie daje punkt, pełna karta daje rabat, a pierwsza wizyta znajomej osoby przynosi ci dwa kolejne. Karta jest w twoim koncie VaraaAi.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-quen-lam-mong-tai-salon-co-the-thanh-vien"),
    alt: "Blond stylistka paznokci w kremowym swetrze maluje paznokcie klientce o kasztanowych włosach przy drewnianym stole w jasnym salonie",
  },
  takeaways: [
    "Kartę **aktywuje salon** i wysyła ci ją e-mailem. Żeby ją zobaczyć, stuknij swoje imię u góry i wybierz „Karty lojalnościowe”.",
    "Przy każdej wizycie pokaż obsłudze **kod QR z karty**, żeby go zeskanowała i dodała 1 punkt.",
    "Karta pokazuje, ile masz punktów i ile jeszcze brakuje do rabatu.",
    "Wyślij znajomym link z zaproszeniem: gdy ktoś zarezerwuje przez niego i **po raz pierwszy odwiedzi salon**, dostajesz 2 dodatkowe punkty.",
    "Gdy karta jest pełna, powiedz obsłudze przy następnej wizycie, żeby dostać rabat.",
  ],
  intro: [
    "Karta lojalnościowa salonu to sposób, w jaki salon dziękuje klientom, którzy wracają: każdy zabieg daje punkt, a odpowiednio dużo punktów daje rabat. W VaraaAi to nie jest papierowa karta zostawiona w domu. Jest w twoim koncie, ma własny kod QR i sama liczy punkty.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Member card: collect stamps, invite friends”. Dowiesz się, skąd wziąć kartę, jak ją otworzyć, co zrobić przy recepcji, żeby dostać punkt, i jak zapraszać znajomych po punkty bonusowe.",
  ],
  sections: [
    {
      id: "czym-jest-karta-stalego-klienta-salonu-i-dla-kogo-jest",
      title: "Czym jest karta stałego klienta salonu i dla kogo jest",
      blocks: [
        { p: "To karta lojalnościowa dla jednego konkretnego salonu. Możesz mieć kartę w salonie paznokci i drugą w salonie fryzjerskim, a każda liczy własne punkty. Jeśli co kilka tygodni chodzisz w to samo miejsce na uzupełnianie paznokci, uzupełnianie rzęs czy strzyżenie, karta zamienia te wizyty w rabat." },
        { p: "Na karcie warto zwrócić uwagę na cztery rzeczy:" },
        {
          ul: [
            "**Nazwa salonu i nagroda:** mały wiersz pod nazwą salonu mówi, ile punktów potrzebujesz i co dostajesz. W filmie z lekcji karta brzmi „Collect 5 tickets, get 15% off”.",
            "**Twój własny kod QR:** to on jest skanowany przy każdej wizycie.",
            "**Punkty („Tickets”):** ile ich masz z ilu, z wierszem mówiącym, ilu jeszcze brakuje do rabatu.",
            "**Przycisk „Open card & invite friends (+2 tickets)”:** otwiera pełną stronę karty.",
          ],
        },
        { img: { src: shot("member-card-qr-code-and-tickets"), alt: "Karta członkowska Lumi Beauty Paris zaznaczona na złoto z kodem QR, wierszem Tickets 1 of 5 i przyciskiem Open card and invite friends (widok angielski)" } },
        { note: "Każdy salon ustala własną liczbę punktów i własny rabat, więc liczby na twojej karcie mogą różnić się od przykładu z filmu. Przeczytaj wiersz z nagrodą tuż pod nazwą salonu na własnej karcie.", kind: "info", title: "Każdy salon ustala własną nagrodę" },
      ],
    },
    {
      id: "skad-wziac-karte-stalego-klienta",
      title: "Skąd wziąć kartę stałego klienta",
      blocks: [
        { p: "Karty nie zakładasz samodzielnie. Aktywuje ją dla ciebie salon, a ona trafia na twój e-mail. Zdobycie jej jest więc proste: następnym razem w ulubionym salonie zapytaj, czy mają karty lojalnościowe w VaraaAi, i poproś o aktywowanie jednej dla ciebie." },
        { p: "Podaj salonowi adres e-mail, którym logujesz się do VaraaAi, żeby karta trafiła na właściwą skrzynkę i pojawiła się w twoim koncie. Jeśli nie masz jeszcze konta, [załóż konto i zaloguj się](lesson:tai-khoan): zajmuje to około minuty." },
      ],
    },
    {
      id: "zapraszanie-znajomych-po-dodatkowe-punkty-warunki",
      title: "Zapraszanie znajomych po dodatkowe punkty: warunki",
      blocks: [
        { p: "Każda karta ma własny link z zaproszeniem w sekcji „Invite a friend”. Skopiuj link i wyślij go znajomym dowolnym komunikatorem. Gdy go otworzą, zobaczą stronę z informacją, kto ich zaprasza i do którego salonu, z przyciskiem „Book now”. Strona wyjaśnia też, że rezerwacja przez ten link pozwala salonowi wiedzieć, kto ich przysłał." },
        { img: { src: shot("friend-invite-page-book-now"), alt: "Strona zaproszenia, którą dostaje znajomy, z imieniem osoby zapraszającej i nazwą Lumi Beauty Paris oraz złotym przyciskiem Book now (widok angielski)", caption: "Co widzi twój znajomy po otwarciu twojego linku z zaproszeniem (widok angielski)." } },
        { p: "Punkty bonusowe mają dwa warunki i oba muszą być spełnione:" },
        {
          ol: [
            "Twój znajomy **rezerwuje przez twój link**, a nie sam znajduje salon i rezerwuje na własną rękę.",
            "Twój znajomy **po raz pierwszy odwiedza salon** przy tej rezerwacji.",
          ],
        },
        { note: "Punkty bonusowe są dodawane dopiero wtedy, gdy znajomy naprawdę odwiedzi salon, a nie gdy wyślesz link. Rozesłanie linku wielu osobom nic nie zmienia, dopóki ktoś nie przyjdzie. Gdy oba warunki są spełnione, 2 punkty dodają się automatycznie; nie musisz nikomu o tym mówić.", kind: "warn", title: "Samo wysłanie linku nie wystarczy" },
      ],
    },
    {
      id: "typowe-sytuacje-z-karta-stalego-klienta",
      title: "Typowe sytuacje z kartą stałego klienta",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["W „Karty lojalnościowe” nie ma żadnej karty", "Salon może jeszcze nie aktywował jej dla ciebie. Zapytaj salon i sprawdź skrzynkę, czy jest e-mail z kartą"],
              ["Zapomniano zeskanować kod", "Punkt dodaje się tylko wtedy, gdy obsługa zeskanuje kod. Otwórz kartę, czekając na płatność"],
              ["Chcesz sprawdzić, czy punkt został dodany", "Naciśnij „Open card & invite friends” i zajrzyj do „Ticket history”: każda wizyta w salonie to jeden wiersz"],
              ["Link z zaproszeniem poszedł, a bonusu nie ma", "Punkty bonusowe dodają się dopiero, gdy znajomy zarezerwuje przez link i po raz pierwszy odwiedzi salon"],
              ["Karta jest pełna", "Powiedz obsłudze przy następnej wizycie, żeby dostać rabat"],
              ["Masz karty w kilku salonach", "Każdy salon ma własną kartę w „Karty lojalnościowe”, z własnym kodem QR i liczbą punktów"],
            ],
          },
        },
      ],
    },
    {
      id: "karta-razem-z-rezerwacja-online",
      title: "Karta razem z rezerwacją online",
      blocks: [
        { p: "Karta lojalnościowa dobrze pasuje do rezerwowania z wyprzedzeniem. [Rezerwujesz wizytę w salonie online](lesson:dat-lich-online) w ulubionym salonie, przychodzisz, pokazujesz kod QR przy recepcji, a punkty rosną wizyta po wizycie. Żeby szybko otwierać kartę przy recepcji bez wpisywania adresu, [zainstaluj aplikację VaraaAi](lesson:cai-app) na ekranie głównym." },
        { p: "Jeśli wolisz komuś podarować zabieg, niż zapraszać go do rezerwacji, zobacz [kup i wykorzystaj kartę podarunkową](lesson:the-qua-tang). To dwie różne karty: karta lojalnościowa zbiera punkty dla ciebie, a karta podarunkowa to prezent kupiony wcześniej dla kogoś innego." },
        { note: "Salony ustawiają program, aktywują karty i dodają punkty w swoim panelu. Zobacz lekcje [Karty lojalnościowe QR w panelu](lesson:the-tich-diem) i [Polecenia: stali klienci przyprowadzają nowych](lesson:khach-dan-khach).", kind: "info", title: "Prowadzisz salon?" },
      ],
    },
  ],
  howTo: {
    title: "Jak korzystać z karty lojalnościowej salonu w VaraaAi",
    id: "jak-korzystac-z-karty-lojalnosciowej-salonu-w-varaaai",
    after: "skad-wziac-karte-stalego-klienta",
    lead: "Gdy salon aktywuje twoją kartę, wszystko inne dzieje się na telefonie.",
    steps: [
      {
        name: "Otwórz „Karty lojalnościowe” na swoim koncie",
        text: "Zaloguj się do VaraaAi, stuknij swoje imię u góry i wybierz „Karty lojalnościowe”. Strona „My member cards” pokazuje twoje karty, po jednej na salon.",
        image: { src: shot("open-my-member-cards-from-account-menu"), alt: "Strona My member cards w VaraaAi z przyciskiem konta zaznaczonym i kartą Lumi Beauty Paris z kodem QR i wierszem Tickets 1 of 5 (widok angielski)" },
      },
      {
        name: "Sprawdź, ile masz punktów",
        text: "Wiersz „Tickets” pokazuje, ile masz z ilu. Tuż pod nim jest wiersz mówiący, ilu jeszcze brakuje do odblokowania rabatu. Zerknij na te dwa wiersze przed każdą wizytą, żeby wiedzieć, czy to wizyta z rabatem.",
        image: { src: shot("tickets-left-to-unlock-discount"), alt: "Karta członkowska w VaraaAi z wierszem Tickets 1 of 5 i wierszem o 4 brakujących punktach do odblokowania rabatu zaznaczonymi na złoto (widok angielski)" },
      },
      {
        name: "Pokaż kod QR obsłudze w salonie",
        text: "Przy recepcji otwórz kartę i pokaż obsłudze ekran z kodem QR. Gdy tylko go zeskanuje, dostajesz 1 punkt. Rób tak przy każdej wizycie, bo bez skanowania nie ma punktu.",
        image: { src: shot("show-qr-code-to-staff"), alt: "Kod QR na karcie członkowskiej Lumi Beauty Paris zaznaczony na złoto, gotowy do zeskanowania przez obsługę salonu (widok angielski)" },
      },
      {
        name: "Naciśnij „Open card & invite friends”, żeby zobaczyć postępy",
        text: "Ten przycisk otwiera pełną stronę karty. Pierścień postępu pokazuje, jak daleko jesteś od rabatu, z przypomnieniem, ilu punktów jeszcze brakuje.",
        image: { src: shot("open-card-and-invite-friends-button"), alt: "Czarny przycisk Open card and invite friends plus 2 tickets zaznaczony na złoto na dole karty członkowskiej (widok angielski)" },
      },
      {
        name: "Przeczytaj „How to collect tickets” i swoją „Ticket history”",
        text: "Niżej „How to collect tickets” powtarza zasady karty, a „Ticket history” wymienia każdy otrzymany punkt z datą. Tu sprawdzisz, gdy nie masz pewności, czy ostatnia wizyta została zeskanowana.",
        image: { src: shot("how-to-collect-tickets-and-ticket-history"), alt: "Sekcja How to collect tickets i Ticket history na karcie zaznaczona na złoto, z jednym wierszem Salon visit plus 1 (widok angielski)" },
      },
      {
        name: "Naciśnij „Copy my invite link” i wyślij go znajomym",
        text: "W sekcji „Invite a friend” naciśnij „Copy my invite link” i wklej link do wiadomości dla znajomych. Gdy ktoś z nich zarezerwuje przez link i po raz pierwszy odwiedzi salon, do twojej karty dodają się automatycznie 2 dodatkowe punkty.",
        image: { src: shot("copy-my-invite-link"), alt: "Sekcja Invite a friend na karcie członkowskiej z złotym przyciskiem Copy my invite link zaznaczonym i etykietą plus 2 (widok angielski)" },
      },
      {
        name: "Karta pełna: poproś obsługę o rabat",
        text: "Gdy karta pokazuje, że masz wszystkie punkty, wspomnij o tym obsłudze przy następnej wizycie. Salon zastosuje rabat widoczny na twojej karcie do tej wizyty.",
        image: { src: shot("tickets-away-from-discount"), alt: "Pierścień postępu przy 1 z 5 punktów z wierszem Only 4 tickets away from 15% off zaznaczonym na złoto (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Jak dostać kartę stałego klienta salonu w VaraaAi?",
      a: "Zapytaj w swoim ulubionym salonie. Salon aktywuje kartę, a ona przychodzi do ciebie e-mailem. Potem zobaczysz ją, stukając swoje imię u góry i wybierając „Karty lojalnościowe”.",
    },
    {
      q: "Ile punktów dostaję za jedną wizytę?",
      a: "Jeden. Otwierasz kartę, pokazujesz obsłudze kod QR, a gdy tylko go zeskanuje, za tę wizytę dodaje się 1 punkt.",
    },
    {
      q: "Ile punktów potrzebuję na rabat?",
      a: "To zależy od salonu. Liczba punktów i rabat są zapisane na twojej karcie, tuż pod nazwą salonu. W filmie z lekcji 5 punktów daje 15% rabatu na następną wizytę.",
    },
    {
      q: "Co dostaję za zaproszenie znajomego i kiedy?",
      a: "Dostajesz 2 dodatkowe punkty. Dodają się automatycznie, gdy znajomy zarezerwuje przez twój link i po raz pierwszy odwiedzi salon, a nie gdy wyślesz link.",
    },
    {
      q: "Gdzie zobaczę swoją kartę i punkty?",
      a: "Zaloguj się do VaraaAi, stuknij swoje imię u góry i wybierz „Karty lojalnościowe”. Każda karta pokazuje własny kod QR, twoje punkty i ile jeszcze brakuje do rabatu.",
    },
    {
      q: "Czy rabat stosuje się automatycznie, gdy karta jest pełna?",
      a: "Powiedz obsłudze przy następnej wizycie, żeby dostać rabat. Otwórz kartę i pokaż punkty przy płatności.",
    },
  ],
  related: ["the-qua-tang", "theo-doi-salon", "hoa-don", "lich-hen-cua-toi"],
};

export default article;

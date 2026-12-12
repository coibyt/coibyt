import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cong-tac-vien/${name}.webp`;
const shot = (name: string) => `/wiki/cong-tac-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "program-partnerski-dla-salonu",
  lesson: "cong-tac-vien",
  category: "salon",
  title: "Program partnerski dla salonu: własny link polecający dla każdego partnera, prowizja i śledzenie sprowadzonych klientów",
  metaTitle: "Program partnerski dla salonu: linki, prowizja, statystyki",
  metaDescription:
    "Marketing afiliacyjny w VaraaAi dla salonu paznokci, fryzjerskiego lub spa: dodaj partnerów, ustaw prowizję, wyślij link lub kod QR i śledź należną prowizję.",
  keyword: "program partnerski dla salonu",
  keywords: [
    "marketing afiliacyjny dla salonów",
    "partnerzy polecający salon paznokci",
    "prowizja za polecenie w spa",
    "jak pozyskać partnerów polecających klientów",
    "osobny link polecający dla każdego partnera",
    "jak wypłacać prowizję osobom polecającym",
    "kod QR partnera na ulotki",
  ],
  excerpt: "Każda osoba polecająca dostaje własny link i kod QR. Rezerwacja zrobiona przez taki link jest przypisana do niej razem z prowizją, a wypłacasz ją samodzielnie, poza systemem.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("le-tan-chao-don-khach-duoc-gioi-thieu-den-salon"),
    alt: "Uśmiechnięta recepcjonistka w fioletowym żakiecie wita kobietę w kremowym płaszczu przy marmurowej ladzie salonu, a za nią czeka kilku klientów",
  },
  takeaways: [
    "Klientów mogą polecać pracownicy, znajomi i stali klienci. Każda osoba dostaje **własny link i kod QR**.",
    "Dodajesz ich w **„Marketing”, „Marketing afiliacyjny”, „Add partner”**, podając imię i nazwisko, e-mail i procent prowizji.",
    "Prowizja to **5%, 10%, 15%, 20%** albo dowolna własna wartość, liczona od wartości rezerwacji zrobionych przez link.",
    "Dla każdego partnera śledzisz kliknięcia w link, rezerwacje, przychód i należną prowizję.",
    "**VaraaAi tylko śledzi i oblicza prowizję.** Partnerom płacisz samodzielnie, a potem zapisujesz wypłatę.",
  ],
  intro: [
    "Program partnerski dla salonu przyciąga nowych klientów bez płacenia za reklamę z góry: płacisz dopiero wtedy, gdy ktoś naprawdę się umówi. Najtrudniejsza zawsze była księgowość. Klientka mówi, że przysłała ją koleżanka, pod koniec miesiąca nikt nie pamięta wszystkich takich osób, a najbardziej zaangażowana osoba polecająca najłatwiej zostaje pominięta w rozliczeniu.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Affiliates who bring customers”. Dodasz partnera, ustawisz mu prowizję, wyślesz własny link lub kod QR i odczytasz wyniki, żeby wiedzieć, ile należy się komu.",
  ],
  sections: [
    {
      id: "czym-jest-marketing-afiliacyjny-dla-salonow-i-kto-moze-byc-p",
      title: "Czym jest marketing afiliacyjny dla salonów i kto może być partnerem",
      blocks: [
        { p: "Marketing afiliacyjny to formalna nazwa czegoś, co robił każdy salon: prosisz znajomych o polecanie salonu i dziękujesz im prowizją. Oprogramowanie po prostu zastępuje zeszyt. Każda osoba polecająca dostaje własny link. Gdy klient rezerwuje przez ten link, system przypisuje rezerwację tej osobie razem z prowizją." },
        { p: "Lekcja wymienia trzy grupy, które mogą przyprowadzać klientów do salonu: pracownicy, znajomi i stali klienci. W praktyce dobra osoba polecająca to ktoś, kto poznaje twoich potencjalnych klientów wcześniej niż ty. Przykłady z tego poradnika: wizażystka ślubna, znajoma z dużym zasięgiem w mediach społecznościowych albo jedna z twoich stylistek, która chce przyciągnąć swoje stałe klientki." },
        { p: "Nie myl tego z [programem poleceń dla klientów](lesson:khach-dan-khach). Oba przyciągają nowych klientów, ale pasują do innych osób polecających:" },
        {
          table: {
            head: ["", "Polecenia klientów", "Marketing afiliacyjny"],
            rows: [
              ["Kto poleca", "Klienci z kartą lojalnościową salonu", "Partnerzy, których dodajesz: personel, znajomi, stali klienci"],
              ["Nagroda", "Punkty na karcie lojalnościowej", "Prowizja procentowa"],
              ["Kto wypłaca nagrodę", "System sam dodaje punkty", "Ty płacisz, a VaraaAi tylko śledzi"],
            ],
          },
        },
      ],
    },
    {
      id: "co-ustalic-zanim-zaczniesz-pozyskiwac-partnerow-polecajacych",
      title: "Co ustalić, zanim zaczniesz pozyskiwać partnerów polecających klientów",
      blocks: [
        { p: "Dodanie partnera zajmuje minutę. Czasu wymaga umowa z osobą polecającą. Zanim utworzysz link, ustal trzy rzeczy, osobiście lub w wiadomości:" },
        {
          ul: [
            "**Procent.** Liczy się go od wartości rezerwacji zrobionych przez link.",
            "**Kiedy płacisz.** Na przykład na koniec każdego miesiąca. W filmie pole „Note” przykładowego partnera mówi dokładnie to.",
            "**Jak płacisz.** VaraaAi nie przelewa pieniędzy za ciebie, więc sposób wypłaty ustalacie we dwoje.",
          ],
        },
        { p: "Potrzebujesz też imienia i nazwiska partnera oraz jego adresu e-mail. Jeśli chcesz mieć łatwy do zapamiętania link, wymyśl dla partnera krótki kod, na przykład jego imię z liczbą." },
        { note: "Sposób księgowania i opodatkowania prowizji różni się w zależności od kraju, a lekcja tego nie omawia. Jeśli salon regularnie wypłaca prowizje, zapytaj księgowego.", kind: "warn", title: "Zapytaj księgowego o prowizję" },
      ],
    },
    {
      id: "prowizja-za-polecenie-od-czego-sie-ja-liczy-i-jaki-procent-u",
      title: "Prowizja za polecenie: od czego się ją liczy i jaki procent ustawić",
      blocks: [
        { p: "W polu „Prowizja (%)” stuknij jedną z gotowych stawek, 5%, 10%, 15% lub 20%, albo wpisz inną wartość. Notatka pod polem tłumaczy sposób liczenia: to część wartości rezerwacji zrobionych przez link. Przykład na ekranie: rezerwacja za 50,00 € przy 10% daje 5,00 € prowizji." },
        { p: "Lekcja nie zaleca żadnej wartości, a film używa 10% tylko jako przykładu. Gdy ustalasz stawkę, warto rozważyć trzy rzeczy:" },
        {
          ul: [
            "**Ile zostaje salonowi po zapłaceniu prowizji.** Prowizję liczy się od wartości rezerwacji, a salon nadal płaci za produkty i czas stylistki.",
            "**Czy nowi klienci wracają.** Polecony klient, który zostaje stałym, jest wart wielokrotność pierwszej wizyty.",
            "**Sprawiedliwość wobec partnerów.** Osoby robiące to samo powinny dostawać tę samą stawkę, żeby nikt nie czuł się porównywany.",
          ],
        },
        { p: "Każdy partner ma własną stawkę, widoczną obok imienia na liście, na przykład „10% commission”. Ikona ołówka obok imienia pozwala edytować dane partnera." },
      ],
    },
    {
      id: "osobisty-link-polecajacy-i-kod-qr-dla-kazdego-partnera",
      title: "Osobisty link polecający i kod QR dla każdego partnera",
      blocks: [
        { p: "Po zapisaniu partner pojawia się w sekcji „Your partners” ze swoim własnym linkiem. Partner go udostępnia, a klienci stukają w niego i rezerwują jak zwykle. Klienci nie muszą wpisywać żadnego kodu ani wymieniać niczyjego imienia, bo link już zawiera tę informację." },
        { p: "Pole „Link code (optional)” zależy od ciebie. Notatka przy nim mówi: wielkie litery i cyfry, 3–20 znaków; zostaw puste, żeby dostać losowy kod. Kod z imieniem osoby polecającej pomaga jej rozpoznać swój link i pewniej go udostępniać." },
        { img: { src: shot("partner-qr-code-for-flyers"), alt: "Okno z kodem QR Camille Laurent: duży kod QR na fioletowej karcie obwiedzionej złotą ramką, nad nim nazwa salonu, a pod nim link (widok angielski)", caption: "Kod QR każdego partnera: wydrukuj go na ulotkach lub wizytówkach albo połóż przy kasie partnera." } },
        { p: "Kod QR przydaje się tam, gdzie nikt nie może stuknąć w link. Pobierz go i wydrukuj na ulotkach lub wizytówkach. Zeskanowanie otwiera stronę rezerwacji, a rezerwacja trafia do właściwego partnera. Partner, który ma własny sklep, może trzymać przy ladzie kartkę z kodem." },
        { note: "To osobisty link partnera, inny niż ogólny link do rezerwacji salonu z poradnika o [udostępnianiu linku do rezerwacji](lesson:chia-se-link). Rezerwacje zrobione przez ogólny link nikomu nie przynoszą prowizji.", kind: "info", title: "Link osobisty i link ogólny" },
      ],
    },
    {
      id: "sledzenie-wynikow-i-wyplacanie-prowizji-osobom-polecajacym",
      title: "Śledzenie wyników i wypłacanie prowizji osobom polecającym",
      blocks: [
        { p: "Na górze strony „Marketing afiliacyjny” widać sumy: partnerzy, kliknięcia w link, polecone rezerwacje, polecony przychód i należna prowizja. Możesz je oglądać z ostatnich 30 dni, 90 dni, 12 miesięcy albo z całego okresu." },
        { img: { src: shot("affiliate-totals-clicks-bookings-commission-owed"), alt: "Podsumowanie Marketingu afiliacyjnego z kafelkami Partners, Link clicks, Bookings referred i Revenue referred obwiedzionymi złotą ramką oraz złotym kafelkiem Commission owed poniżej (widok angielski)", caption: "Złoty kafelek „Commission owed” liczy wizyty, które się odbyły, pomniejszone o to, co już wypłacono." } },
        { p: "Drobny druk w „Commission owed” ma znaczenie: liczy on wizyty, które się odbyły, minus to, co już wypłacono. Niżej każdy partner ma cztery własne liczby. Czytane parami mówią wiele:" },
        {
          table: {
            head: ["Co widzisz", "Co to może znaczyć"],
            rows: [
              ["Dużo kliknięć, mało rezerwacji", "Ludzie są zainteresowani, ale nie rezerwują. Sprawdź swoją stronę rezerwacji: usługi, ceny, wolne terminy"],
              ["Mało kliknięć", "Partner rzadko udostępniał link. Zapytaj, czego potrzebuje, na przykład kodu QR do wydruku"],
              ["Stałe rezerwacje i przychód", "Partner wart zatrzymania. Płać na czas i podziękuj"],
            ],
          },
        },
        { img: { src: shot("still-owed-all-paid"), alt: "Karta partnera z kliknięciami, rezerwacjami, przychodem i prowizją oraz ramką Still owed z napisem All paid, obwiedzioną złotą ramką (widok angielski)", caption: "Ramka „Still owed” każdego partnera. Gdy nic nie jest należne, widnieje w niej „All paid”." } },
        { p: "VaraaAi tylko śledzi. Prowizję wypłacasz partnerowi w sposób, który ustaliliście. Po wypłacie użyj „Record payment”, żeby księgi pozostały czytelne. Zapisuj ją w dniu zapłaty. Jeśli zostawisz to na kilka miesięcy, nawet ty nie będziesz pamiętać, ile już wypłacono." },
        { p: "Te sumy obejmują tylko klientów, którzy przyszli przez partnerów. Obraz całego salonu znajdziesz na [stronie przeglądu](lesson:tong-quan)." },
      ],
    },
    {
      id: "typowe-sytuacje-przy-pracy-z-partnerami",
      title: "Typowe sytuacje przy pracy z partnerami",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Partner chce link, który ładnie wygląda dla klientów", "Przy dodawaniu partnera ustaw „Link code (optional)” z jego imieniem"],
              ["Partner rozdaje ulotki i nie może wysłać linku", "Stuknij ikonę QR obok jego linku, żeby pobrać kod do wydruku"],
              ["Partner pyta, ile zarobił w tym miesiącu", "Sprawdź prowizję i „Still owed” na jego karcie"],
              ["Klientka mówi, że została polecona, ale zarezerwowała przez link ogólny", "Przypisywane są tylko rezerwacje zrobione przez link osobisty. Przypomnij partnerom, żeby zawsze udostępniali własny link"],
            ],
          },
        },
        { p: "Jeśli chcesz, żeby wydruk partnera wyglądał jak plakaty salonu, wklej jego osobisty link do [narzędzia plakatów QR](lesson:poster-qr), bo kod QR na plakacie otwiera dowolny link, który wklejesz. Dla stałych klientów, którzy chętnie cię polecą bez prowizji, lżejszą opcją są program poleceń dla klientów i [karta lojalnościowa](lesson:the-tich-diem)." },
      ],
    },
  ],
  howTo: {
    title: "Jak założyć program partnerski dla salonu w VaraaAi krok po kroku",
    id: "jak-zalozyc-program-partnerski-dla-salonu-w-varaaai-krok-po",
    after: "co-ustalic-zanim-zaczniesz-pozyskiwac-partnerow-polecajacych",
    lead: "Siedem kroków prowadzi od otwarcia „Marketing afiliacyjny” do wypłaty prowizji, w kolejności z filmu lekcji.",
    steps: [
      {
        name: "Otwórz „Marketing”, a potem „Marketing afiliacyjny”",
        text: "W panelu firmy stuknij „Marketing”. Przycisk „Marketing afiliacyjny” jest u góry tej strony. Stuknij go, żeby otworzyć stronę partnerów.",
      },
      {
        name: "Stuknij „Add partner”",
        text: "U góry strony jest krótkie wprowadzenie i złoty przycisk „Add partner”. Stuknij go, żeby otworzyć formularz „Add a new partner”.",
        image: { src: shot("add-partner-button-affiliate-marketing"), alt: "Strona Marketingu afiliacyjnego ze złotym przyciskiem Add partner obwiedzionym złotą ramką oraz przyciskami okresów i kafelkami Partners i Link clicks poniżej (widok angielski)" },
      },
      {
        name: "Wypełnij „Partner name” i e-mail",
        text: "Wpisz „Partner name” oraz jego e-mail. Użyj pełnego imienia i nazwiska, żeby lista pozostała czytelna, gdy partnerów będzie kilku.",
        image: { src: shot("add-a-new-partner-name-and-email"), alt: "Formularz Add a new partner z polami Partner name i Email obwiedzionymi złotą ramką oraz polem Phone i stawkami prowizji poniżej (widok angielski)" },
      },
      {
        name: "Wybierz „Prowizja (%)”",
        text: "Stuknij 5%, 10%, 15% lub 20% albo wpisz inną wartość w polu poniżej. To procent wartości rezerwacji zrobionych przez link, więc wybierz stawkę, którą oboje ustaliliście.",
        image: { src: shot("choose-commission-percentage"), alt: "Pole Commission (%) ze stawkami 5%, 10%, 15% i 20%, zaznaczoną stawką 10% oraz przykładem rezerwacji za 50,00 €, która daje 5,00 € prowizji (widok angielski)" },
      },
      {
        name: "Ustaw kod linku, jeśli chcesz, i stuknij „Zapisz”",
        text: "Możesz wybrać własny, łatwy do zapamiętania kod linku albo zostawić pole puste, żeby dostać losowy. Pole „Note” służy do zapisania waszej umowy, na przykład kiedy wypłacana jest prowizja. Potem stuknij „Zapisz”.",
        image: { src: shot("set-link-code-for-partner"), alt: "Pole Link code (optional) z kodem CAMILLE10 obwiedzionym złotą ramką, jego notatka o wielkich literach i cyfrach oraz pole Note i przycisk Save poniżej (widok angielski)" },
      },
      {
        name: "Skopiuj link lub pobierz kod QR dla partnera",
        text: "W sekcji „Your partners” stuknij ikonę kopiowania, żeby wziąć osobisty link partnera i go wysłać. Stuknij ikonę QR, jeśli potrzebuje kodu do wydrukowania na ulotkach lub wizytówkach.",
        image: { src: shot("copy-partner-link"), alt: "Karta partnera w sekcji Your partners z ikoną kopiowania obok osobistego linku partnera obwiedzoną złotą ramką (widok angielski)" },
      },
      {
        name: "Śledź wyniki i zapisuj wypłaty",
        text: "Za każdym razem, gdy klient rezerwuje przez link, VaraaAi zapisuje dla każdego partnera kliknięcia w link, rezerwacje, przychód i należną prowizję. Płacisz partnerom samodzielnie. Po wypłacie zapisz ją w systemie.",
        image: { src: shot("results-for-each-partner"), alt: "Karta partnera z kafelkami Clicks, Bookings, Revenue i Commission obwiedzionymi złotą ramką oraz ramką Still owed poniżej (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Skąd system wie, który partner polecił klienta?",
      a: "Każdy partner ma własny link i kod QR. Rezerwacja zrobiona przez link jest przypisana do tego partnera razem z jego prowizją.",
    },
    {
      q: "Kto wypłaca prowizję partnerom salonu?",
      a: "Wypłaca właściciel salonu. VaraaAi tylko śledzi i oblicza prowizję. Po wypłacie zapisz ją w systemie, żeby księgi pozostały czytelne.",
    },
    {
      q: "Od czego liczy się prowizję partnera?",
      a: "Od wartości rezerwacji zrobionych przez link partnera. Wybierasz 5%, 10%, 15%, 20% albo własną wartość. Przykład na ekranie: rezerwacja za 50,00 € przy 10% daje 5,00 € prowizji.",
    },
    {
      q: "Kto może być partnerem polecającym salon?",
      a: "Pracownicy, znajomi albo stali klienci. Dodajesz ich jako partnerów w „Marketing afiliacyjny”, a każdy dostaje własny link.",
    },
    {
      q: "Jak umieścić link partnera na ulotce?",
      a: "Użyj kodu QR partnera. W sekcji „Your partners” stuknij ikonę QR, żeby pobrać kod i wydrukować go na ulotkach lub wizytówkach. Po zeskanowaniu otwiera się strona rezerwacji salonu.",
    },
    {
      q: "Czy mogę nadać każdemu partnerowi łatwy do zapamiętania kod linku?",
      a: "Tak. Pole „Link code (optional)” przyjmuje wielkie litery i cyfry, 3–20 znaków. Jeśli zostawisz je puste, kod zostanie utworzony losowo.",
    },
  ],
  related: ["khach-dan-khach", "tong-quan", "chia-se-link", "poster-qr"],
};

export default article;

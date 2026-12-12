import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dat-lich-online/${name}.webp`;
const shot = (name: string) => `/wiki/dat-lich-online/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "rezerwacja-wizyty-w-salonie-online",
  lesson: "dat-lich-online",
  category: "booking",
  title: "Jak zrobić rezerwację wizyty w salonie online: znajdź salon i zarezerwuj w minutę",
  metaTitle: "Rezerwacja wizyty w salonie online: paznokcie, włosy, rzęsy",
  metaDescription:
    "Jak zarezerwować online paznokcie, strzyżenie, rzęsy lub zabieg spa na VaraaAi: znajdź salon w pobliżu, wybierz usługę, osobę i wolną godzinę, a potem potwierdź.",
  keyword: "rezerwacja wizyty w salonie online",
  keywords: ["zapis na paznokcie online", "rezerwacja strzyżenia online", "rezerwacja zabiegu spa online", "salony w pobliżu", "rezerwacja przedłużania rzęs online", "jak rezerwować w VaraaAi"],
  excerpt: "Szukasz salonów według usługi i okolicy, wybierasz, kto ma wykonać zabieg, zajmujesz wolną datę i godzinę, a potem potwierdzasz. Bez telefonu, nawet o północy.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-den-salon-sau-khi-dat-lich-online"),
    alt: "Kobieta w kremowym trenczu jest witana przez recepcjonistkę przy recepcji eleganckiego salonu kosmetycznego",
  },
  takeaways: [
    "Rezerwacja w VaraaAi jest dla klientów **bezpłatna** i zajmuje około minuty.",
    "Widzisz **prawdziwe wolne terminy** salonu, podzielone na rano, popołudnie i wieczór, więc nie musisz dzwonić i pytać.",
    "Nie masz jeszcze konta? Nadal możesz zarezerwować: wpisz imię i nazwisko, numer telefonu, e-mail i hasło, a konto zostanie utworzone przy okazji.",
    "Zwykle wybierasz **„Płatność w salonie”**: płacisz po zabiegu, gotówką lub kartą.",
    "Jeśli coś ci wypadnie, możesz anulować wizytę samodzielnie w „Moich rezerwacjach”, o ile nie minął termin anulowania ustalony przez salon.",
  ],
  intro: [
    "Przy rezerwacji wizyty w salonie online omijasz telefon z pytaniem, czy ktoś ma jutro wolny termin. Otwierasz telefon, widzisz, które salony mają czas, ile kosztuje usługa i kto ją wykona, a potem zajmujesz miejsce w około minutę, nawet gdy salon jest już zamknięty na noc.",
    "Ten poradnik krok po kroku pokazuje, jak zarezerwować paznokcie, strzyżenie, przedłużanie rzęs lub zabieg spa w VaraaAi, na podstawie pierwszej lekcji dla klientów w VaraaAi Academy „Find a salon and book online”. Film poniżej nagrano na prawdziwych ekranach, więc możesz oglądać i jednocześnie powtarzać kroki.",
  ],
  sections: [
    {
      id: "czego-potrzebujesz-przed-rezerwacja",
      title: "Czego potrzebujesz przed rezerwacją",
      blocks: [
        { p: "Prawie niczego. Telefonu lub komputera z dostępem do internetu i pomysłu na usługę. Rezerwacja nic nie kosztuje i nie musisz niczego instalować, choć możesz [zainstalować aplikację VaraaAi](/app), jeśli wolisz otwierać ją prosto z ekranu głównego." },
        { p: "Jeśli masz kod rabatowy lub kartę podarunkową od salonu, miej kod pod ręką, bo wpisujesz go w kroku ze szczegółami." },
      ],
    },
    {
      id: "jak-czytac-strone-salonu-przed-wyborem",
      title: "Jak czytać stronę salonu przed wyborem",
      blocks: [
        { p: "Wyniki wyszukiwania pokazują pasujące salony z ich **oceną** i **najniższą ceną**. Możesz przełączać się między widokami „Lista” i „Mapa”, żeby wybrać miejsce blisko domu lub pracy." },
        { p: "Po otwarciu salonu widzisz jego adres, numer telefonu i trzy zakładki:" },
        {
          ul: [
            "**Usługi:** przy każdej usłudze jest czas trwania i cena.",
            "**Opinie:** komentarze klientów, którzy naprawdę zarezerwowali wizytę i przyszli.",
            "**Godziny otwarcia:** dni i godziny pracy salonu.",
          ],
        },
        { img: { src: shot("salon-page-services-reviews-opening-hours"), alt: "Strona salonu na telefonie z przyciskami Book now i Chat with salon oraz zakładkami Services, Reviews i Opening hours (widok angielski)", caption: "Strona salonu: u góry „Book now”, pod nim trzy zakładki (widok angielski)." } },
        { note: "Zanim wybierzesz godzinę, sprawdź, ile trwa usługa. Przedłużanie rzęs czy koloryzacja mogą trwać dłużej, niż się spodziewasz, więc zostaw sobie zapas przed kolejnym zobowiązaniem.", kind: "tip", title: "Mała wskazówka" },
      ],
    },
    {
      id: "po-rezerwacji-sprawdz-zmien-lub-anuluj",
      title: "Po rezerwacji: sprawdź, zmień lub anuluj",
      blocks: [
        { p: "Gdy ekran potwierdzi rezerwację, w drodze jest też e-mail z potwierdzeniem. Naciśnij „View my bookings”, żeby w każdej chwili zobaczyć datę, godzinę, usługę i adres salonu." },
        { p: "Jeśli coś ci wypadnie, możesz anulować wizytę samodzielnie w „Moich rezerwacjach”, o ile mieścisz się w terminie anulowania salonu. Każdy salon ustala własny termin w polityce anulowania, którą akceptujesz w kroku potwierdzenia. Wczesne anulowanie pozwala salonowi zaproponować ten termin komuś innemu." },
        { p: "Szczegółowo opisuje to następna lekcja Academy: [Zobacz i anuluj rezerwację](lesson:lich-hen-cua-toi). Jeśli chcesz zapytać salon o coś przed wizytą, możesz [napisać do salonu](lesson:chat-voi-salon) prosto w VaraaAi." },
      ],
    },
    {
      id: "typowe-sytuacje-przy-rezerwacji",
      title: "Typowe sytuacje przy rezerwacji",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["W wybranym dniu nie ma żadnych godzin", "Salon ma pełny grafik lub jest tego dnia zamknięty. Wybierz inny dzień albo „Dowolny dostępny pracownik”, żeby zobaczyć wolne terminy wszystkich osób"],
              ["Chcesz dwie usługi podczas jednej wizyty", "Zaznacz każdą usługę na liście, a potem naciśnij „Dalej”"],
              ["Nie zależy ci, kto wykona usługę", "Zostaw wybrane „Dowolny dostępny pracownik”, a salon przydzieli osobę, która jest wolna"],
              ["Masz już konto", "Naciśnij „Zaloguj się” zamiast wpisywać dane od nowa"],
              ["Chcesz coś przekazać salonowi", "Wpisz to w polu „Wiadomość do salonu (opcjonalnie)” w kroku ze szczegółami"],
            ],
          },
        },
      ],
    },
    {
      id: "prowadzisz-salon",
      title: "Prowadzisz salon?",
      blocks: [
        { p: "Wszystko, co klient widzi w tym poradniku, zobaczą też twoi klienci, gdy twój salon będzie miał stronę rezerwacji w VaraaAi: usługi, ceny, prawdziwe wolne terminy i przycisk rezerwacji działający całą dobę. Rejestracja jest dla właścicieli salonów bezpłatna. Zobacz lekcję [Zarejestruj i aktywuj swój salon](lesson:dang-ky-salon) lub otwórz [VaraaAi dla salonów](/business)." },
      ],
    },
  ],
  howTo: {
    title: "Jak zarezerwować wizytę kosmetyczną w VaraaAi",
    id: "jak-zarezerwowac-wizyte-kosmetyczna-w-varaaai",
    after: "jak-czytac-strone-salonu-przed-wyborem",
    lead: "Siedem kroków odpowiada kolejnym ekranom. Nazwy w cudzysłowie to napisy, które zobaczysz na stronie.",
    steps: [
      {
        name: "Wyszukaj według usługi i okolicy",
        text: "Otwórz [varaaai.com](/). W polu „Usługa lub salon” wpisz potrzebną usługę, na przykład paznokcie. W polu „Miejsce” wpisz swoje miasto albo naciśnij „W pobliżu”, żeby szukać wokół swojej lokalizacji, a potem naciśnij „Szukaj”. Możesz też przewinąć w dół i wybrać coś z „Przeglądaj według kategorii”.",
        image: { src: shot("search-salon-by-service-and-area"), alt: "Strona główna VaraaAi na telefonie z polem Service or salon, polem Area, przyciskiem Near me i przyciskiem Search (widok angielski)" },
      },
      {
        name: "Wybierz salon z wyników",
        text: "Wyniki możesz oglądać w widoku „Lista” albo „Mapa”. Przy każdym salonie widać ocenę i najniższą cenę. Stuknij salon, który ci się podoba, żeby otworzyć jego stronę.",
        image: { src: shot("salon-search-results-list-and-map"), alt: "Ekran wyników z czterema salonami w Finlandii, przełącznikiem List i Map oraz kartą salonu z oceną i ceną From (widok angielski)" },
      },
      {
        name: "Wybierz usługę",
        text: "W zakładce „Usługi” naciśnij „Zarezerwuj” przy usłudze, którą chcesz. Przy kilku usługach podczas jednej wizyty zaznacz każdą z nich i naciśnij „Dalej”.",
        image: { src: shot("choose-service-and-press-book"), alt: "Lista usług salonu na telefonie, przy każdej usłudze czas w minutach, cena i przycisk Book (widok angielski)" },
      },
      {
        name: "Wybierz, kto wykona usługę",
        text: "W kroku „Wybierz pracownika” wskaż osobę, którą znasz, albo zostaw „Dowolny dostępny pracownik”, jeśli ci wszystko jedno.",
        image: { src: shot("choose-staff-any-available"), alt: "Ekran Choose staff z opcją Any available staff zaznaczoną obok dwóch pracowników z imienia i kalendarzem Select date poniżej (widok angielski)" },
      },
      {
        name: "Wybierz wolną datę i godzinę",
        text: "W kroku „Wybierz datę” stuknij wybrany dzień. Krok „Wybierz godzinę” pokazuje wolne godziny, podzielone na rano, popołudnie i wieczór. Stuknij tę, która ci odpowiada.",
        image: { src: shot("select-free-time-slot"), alt: "Ekran Select time z wolnymi godzinami porannymi w siatce, jedną zaznaczoną godziną i godzinami popołudniowymi zaczynającymi się niżej (widok angielski)" },
      },
      {
        name: "Wpisz swoje dane i wybierz sposób płatności",
        text: "Nie masz jeszcze konta: wypełnij „Imię i nazwisko”, „Numer telefonu”, „E-mail” i „Hasło”, a konto zostanie utworzone za ciebie. Masz już konto: naciśnij „Zaloguj się”. W kroku „Wybierz metodę płatności” zwykle wybierasz „Płatność w salonie”. Jeśli masz kod rabatowy lub kartę podarunkową, wpisz kod w polu „Discount code” i naciśnij „Apply”.",
        image: { src: shot("pay-at-the-salon-and-discount-code"), alt: "Krok płatności z opcją Pay at the salon, polem Note for the salon i polem Discount code z przyciskiem Apply (widok angielski)" },
      },
      {
        name: "Sprawdź i potwierdź",
        text: "Sprawdź „Your appointment”: właściwą usługę, datę, godzinę i cenę. Zaznacz pole „I accept the Cancellation Policy and VaraaAi Terms of Use”, a potem naciśnij „Potwierdź rezerwację”. Gdy ekran potwierdzi rezerwację, miejsce jest dla ciebie zajęte.",
        image: { src: shot("confirm-booking-summary"), alt: "Podsumowanie Your appointment z datą, godziną, pracownikiem i ceną do zapłaty w salonie, polem akceptacji i przyciskiem Confirm booking (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Czy rezerwacja w VaraaAi coś kosztuje?",
      a: "Nie. Rezerwacja jest dla klientów całkowicie bezpłatna. Płacisz tylko salonowi za usługę, a przy „Płatność w salonie” robisz to po zabiegu, gotówką lub kartą.",
    },
    {
      q: "Czy mogę rezerwować poza godzinami otwarcia salonu?",
      a: "Tak. Strona rezerwacji działa dniem i nocą, więc możesz zarezerwować nawet o północy. Wybrać możesz tylko godziny, które salon ma jeszcze wolne w swoich godzinach pracy.",
    },
    {
      q: "Czy mogę zarezerwować bez konta?",
      a: "Tak. W kroku ze szczegółami wpisujesz imię i nazwisko, numer telefonu, e-mail i hasło. Konto zostaje utworzone podczas rezerwacji, a następnym razem po prostu się logujesz.",
    },
    {
      q: "Skąd wiem, że rezerwacja się udała?",
      a: "Po naciśnięciu „Potwierdź rezerwację” ekran potwierdza rezerwację, a ty dostajesz e-mail z potwierdzeniem. Wizytę zobaczysz też w „Moich rezerwacjach”.",
    },
    {
      q: "Jak anulować rezerwację w salonie?",
      a: "Otwórz „Moje rezerwacje” i anuluj tam wizytę. Możesz to zrobić samodzielnie, o ile mieścisz się w terminie ustalonym w polityce anulowania salonu.",
    },
    {
      q: "Gdzie wpisać kod rabatowy lub kartę podarunkową?",
      a: "W kroku ze szczegółami, tuż pod metodą płatności, jest pole „Discount code”. Przyjmuje zarówno kody rabatowe, jak i kody kart podarunkowych. Wpisz kod i naciśnij „Apply” przed potwierdzeniem rezerwacji.",
    },
  ],
  related: ["lich-hen-cua-toi", "tai-khoan", "cai-app", "the-qua-tang"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tin-nhan-ai/${name}.webp`;
const shot = (name: string) => `/wiki/tin-nhan-ai/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "chatbot-dla-salonu-kosmetycznego",
  lesson: "tin-nhan-ai",
  category: "salon",
  title: "Chatbot dla salonu kosmetycznego: jedna skrzynka na wiadomości od klientów, szybkie odpowiedzi i asystent AI pod twoją nieobecność",
  metaTitle: "Chatbot dla salonu kosmetycznego: skrzynka i odpowiedzi AI",
  metaDescription:
    "Jak używać skrzynki VaraaAi w salonie paznokci, fryzjerskim lub spa: filtry, szybkie odpowiedzi, asystent AI odpowiadający za ciebie i powiadomienia.",
  keyword: "chatbot dla salonu kosmetycznego",
  keywords: [
    "asystent AI w salonie",
    "automatyczne odpowiedzi na wiadomości klientów",
    "szablony szybkich odpowiedzi dla salonu",
    "odpowiadanie na pytania o rezerwację",
    "wiadomości od klientów w jednej skrzynce",
    "odpowiadanie klientom w trakcie pracy",
    "okno czatu na stronie salonu",
  ],
  excerpt: "Skrzynka zbiera wiadomości od klientów w jednym miejscu. Szybkie odpowiedzi działają jednym dotknięciem, a asystent AI odpowiada na podstawie usług i produktów salonu, gdy masz ręce zajęte.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-tiem-va-khach-noi-chuyen-ben-quay"),
    alt: "Jasnowłosy mężczyzna w swetrze uśmiecha się, rozmawiając z kobietą z telefonem przy drewnianej ladzie obok wysokiego okna",
  },
  takeaways: [
    "Strona „Wiadomości” zbiera wszystkie wiadomości od klientów w jednym miejscu, z liczbą **nieprzeczytanych** i tych, które **czekają na ciebie**.",
    "Gotowych jest pięć szybkich odpowiedzi: „Welcome”, „How to book”, „Available”, „Fully booked” i „Thank you”. Możesz je poprawić przed wysłaniem i dodać własne.",
    "Zaznacz **„Enable AI assistant”**, a AI odpowiada klientom pod twoją nieobecność na podstawie **usług i produktów salonu**.",
    "Klienci nadal mogą w każdej chwili dotknąć „Talk to the owner”, żeby dotrzeć do prawdziwej osoby.",
    "Naciśnij „Enable notifications on this device”, żeby nie przegapić żadnej wiadomości.",
  ],
  intro: [
    "Właściciele szukają chatbota dla salonu kosmetycznego z bardzo praktycznego powodu: gdy klient pisze, w rękach masz pędzel albo nożyczki. Wiadomość bez odpowiedzi to utracony klient. Skrzynka VaraaAi zbiera wiadomości od klientów w jednym miejscu, ma gotowe odpowiedzi i asystenta AI, który zastępuje cię, gdy masz ręce zajęte.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Messages and the AI assistant”. Nauczysz się czytać liczby w skrzynce, odpowiadać klientowi samodzielnie albo szybką odpowiedzią, włączać asystenta AI i rozumieć, na czym opiera on swoje odpowiedzi.",
  ],
  sections: [
    {
      id: "dlaczego-wolne-odpowiedzi-kosztuja-salon-klientow",
      title: "Dlaczego wolne odpowiedzi kosztują salon klientów",
      blocks: [
        { p: "Ktoś, kto pyta, czy masz wolny termin w sobotę po południu, zwykle decyduje się w tej chwili. Jeśli salon milczy, pisze do następnego. A w beauty szczególnie trudno odpowiadać szybko: przy stylizacji paznokci czy rzęs nie odłożysz rąk, żeby sięgnąć po telefon." },
        { img: { src: shot("reply-sent-to-customer"), alt: "Rozmowa z klientem Nam, który pyta o wolny termin na manicure żelowy w sobotę po południu, i odpowiedź Yes, we do! You can book 2 pm on Saturday w złotym obrysie", caption: "Typowe pytanie i odpowiedź. Wiersz na górze pokazuje, czy asystent AI jest w salonie wyłączony, czy włączony." } },
        { p: "Są trzy sposoby skrócenia czekania klienta i strona „Wiadomości” ma wszystkie trzy. Wiadomości leżą w jednym miejscu, więc żadna się nie gubi. Szybkie odpowiedzi skracają pisanie do jednego dotknięcia. Asystent AI odpowiada, gdy ty nie możesz." },
        { p: "Żeby zobaczyć, co widzi klient, gdy pisze do salonu, przeczytaj poradnik o [pisaniu do salonu](lesson:chat-voi-salon)." },
      ],
    },
    {
      id: "wiadomosci-od-klientow-w-jednej-skrzynce-salonu",
      title: "Wiadomości od klientów w jednej skrzynce salonu",
      blocks: [
        { p: "Na górze strony „Wiadomości” jest zestaw kafelków z liczbami. Jedno spojrzenie mówi, ile pracy czeka dziś w skrzynce:" },
        {
          table: {
            head: ["Kafelek", "Znaczenie", "Co zrobić"],
            rows: [
              ["„Conversations”", "Liczba rozmów z klientami w skrzynce", "Tylko przegląd"],
              ["„Unread messages”", "Wiadomości, których nie otwarto", "Przeczytaj je najpierw, nawet jeśli nie możesz odpowiedzieć od razu"],
              ["„Waiting for you”", "Wiadomości, w których klient czeka na twoją odpowiedź", "Liczba, którą trzeba sprowadzić do zera w pierwszej kolejności"],
              ["„AI replies (30 days)”", "Ile odpowiedzi wysłał asystent AI w ciągu 30 dni", "Pokazuje, ile pracy asystent zdejmuje z ciebie"],
            ],
          },
        },
        { p: "Niżej są pole wyszukiwania „Search customers…” i lista klientów. Filtry „Unread” i „Waiting” zawężają listę do rozmów, które cię potrzebują. Dobry nawyk to otworzyć „Waiting” w przerwie między dwoma klientami i odpowiedzieć wszystkim naraz." },
      ],
    },
    {
      id: "szablony-szybkich-odpowiedzi-piec-gotowych-i-wlasne",
      title: "Szablony szybkich odpowiedzi: pięć gotowych i własne",
      blocks: [
        { p: "Większość wiadomości od klientów kręci się wokół tych samych kilku pytań. Dlatego wiersz „Quick replies” jest tuż pod polem wiadomości, z pięcioma gotowymi odpowiedziami:" },
        {
          table: {
            head: ["Szybka odpowiedź", "Kiedy jej użyć"],
            rows: [
              ["„Welcome”", "Rozpoczynasz rozmowę z klientem, który właśnie napisał"],
              ["„How to book”", "Klient pyta, jak się zapisać"],
              ["„Available”", "Klient pyta, czy masz miejsce, a masz"],
              ["„Fully booked”", "Termin, o który pyta klient, jest zajęty"],
              ["„Thank you”", "Kończysz rozmowę"],
            ],
          },
        },
        { p: "Dotknij szybkiej odpowiedzi, a tekst wstawi się sam i nadal możesz go poprawić przed wysłaniem. Skorzystaj z tego: dopisz konkretną godzinę albo nazwę usługi, żeby klient poczuł, że odpowiada mu ktoś osobiście. W filmie z lekcji klient dostaje informację, że jest miejsce, i propozycję godziny 14:00 w sobotę." },
        { img: { src: shot("quick-replies-welcome-how-to-book"), alt: "Wiersz Quick replies z Welcome i How to book w złotym obrysie tuż pod polem wiadomości, w którym wpisano odpowiedź o sobocie o 14:00", caption: "Szybkie odpowiedzi są tuż pod polem wiadomości." } },
        { p: "Możesz też tworzyć własne przyciskiem „Add reply”. Zrób taką dla wszystkiego, co wpisujesz w kółko. Typowe przykłady w salonie beauty: dojazd i parking, co zrobić przed wizytą na rzęsy i jak salon przyjmuje płatności." },
        { note: "Dobra szybka odpowiedź odpowiada na pytanie i wskazuje następny krok. Po informacji, że jest miejsce, na przykład zaproś klienta do rezerwacji przez [link do rezerwacji](lesson:chia-se-link) salonu, żeby termin został od razu zajęty.", kind: "tip", title: "Odpowiadaj z następnym krokiem" },
      ],
    },
    {
      id: "na-czym-opiera-odpowiedzi-asystent-ai-salonu",
      title: "Na czym opiera odpowiedzi asystent AI salonu",
      blocks: [
        { p: "W „Message settings” jest sekcja „AI assistant while you're away”. Tekst na ekranie mówi dwie rzeczy. Gdy jest włączony, asystent AI automatycznie odpowiada klientom na podstawie aktualnych usług i produktów salonu. A klienci mogą w każdej chwili dotknąć „Talk to the owner”, żeby poprosić bezpośrednio o ciebie." },
        { img: { src: shot("ai-assistant-while-youre-away"), alt: "Message settings z sekcją AI assistant while you're away w złotym obrysie, jej opisem i polem wyboru Enable AI assistant oraz ustawieniem powiadomień poniżej" } },
        { p: "Pierwszy punkt decyduje o jakości odpowiedzi. Asystent AI powtarza to, co jest na stronie twojego salonu. Zła cena w menu oznacza złą cenę w odpowiedzi. Usługa, której już nie wykonujesz, a która nadal jest na liście, nadal będzie proponowana. Zanim go włączysz, sprawdź więc dwa miejsca:" },
        {
          ul: [
            "**Menu usług**: nazwy, czasy trwania i ceny zgodne z rzeczywistością. Zobacz poradnik o [menu usług salonu](lesson:dich-vu).",
            "**Produkty**, jeśli je sprzedajesz: nazwy, ceny i czy są dostępne. Zobacz poradnik o [sprzedaży produktów i obsłudze zamówień](lesson:san-pham-don-hang).",
          ],
        },
        { p: "Drugi punkt chroni klientów przed utknięciem z maszyną. Na niektóre pytania może odpowiedzieć tylko ktoś z salonu, na przykład na prośbę o specjalną ozdobę paznokci albo reklamację. Gdy klient dotknie „Talk to the owner”, dostajesz powiadomienie i możesz odpowiedzieć osobiście." },
        { note: "Asystent AI zastępuje cię, gdy cię nie ma, ale nie zastępuje cię na stałe. Otwieraj skrzynkę codziennie, czytaj, na co odpowiedziało AI, i przejmuj rozmowę tam, gdzie klient potrzebuje prawdziwej osoby.", kind: "warn", title: "Ktoś nadal musi to czytać" },
      ],
    },
    {
      id: "wlacz-powiadomienia-i-dodaj-okno-czatu-na-stronie-salonu",
      title: "Włącz powiadomienia i dodaj okno czatu na stronie salonu",
      blocks: [
        { p: "Tuż pod sekcją AI jest „Alerts when a customer wants you directly”. Naciśnij „Enable notifications on this device”, a telefon albo tablet w twojej ręce dostanie powiadomienie push, obok e-maila, gdy klient dotknie „Talk to the owner”. Powiadomienia włącza się na każdym urządzeniu osobno, więc naciśnij przycisk na urządzeniu, które nosisz przy sobie." },
        { p: "Ta sama strona ustawień ma sekcję „Embed chat box”. Według jej opisu pozwala ona klientom rozmawiać z tobą prosto z twojej strony internetowej, bez zakładania konta, a rozmowa pojawia się w tej skrzynce. Towarzyszące przyciski to między innymi „Zobacz stronę” i „Kopiuj link” oraz jeden do pobrania kodu osadzania. Jeśli salon nie ma jeszcze własnej strony, zajrzyj do poradnika o [darmowej stronie salonu](lesson:website-salon)." },
      ],
    },
    {
      id: "codzienne-sytuacje-przy-odpowiadaniu-na-wiadomosci-klientow",
      title: "Codzienne sytuacje przy odpowiadaniu na wiadomości klientów",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Klient pyta, czy masz wolny termin, gdy pracujesz", "Dotknij „Available” albo „Fully booked”, dopisz konkretną godzinę i wyślij"],
              ["Wiadomości przychodzą poza godzinami pracy", "Włącz asystenta AI, żeby klienci od razu dostali odpowiedź o usługach i produktach"],
              ["AI podaje złą cenę", "Popraw cenę w menu usług. AI odpowiada na podstawie aktualnych usług i produktów salonu"],
              ["Klient chce porozmawiać z prawdziwą osobą", "Klient dotyka „Talk to the owner”. Dostajesz powiadomienie i odpowiadasz osobiście"],
              ["Ciągle przegapiasz wiadomości", "Naciśnij „Enable notifications on this device” na urządzeniu, którego używasz codziennie"],
            ],
          },
        },
      ],
    },
  ],
  howTo: {
    title: "Jak odpowiadać na wiadomości klientów i włączyć chatbota AI w VaraaAi: kroki",
    id: "jak-odpowiadac-na-wiadomosci-klientow-i-wlaczyc-chatbota-ai",
    after: "wiadomosci-od-klientow-w-jednej-skrzynce-salonu",
    lead: "Siedem kroków prowadzi od skrzynki, przez jedną rozmowę, do ustawień, w kolejności z filmu z lekcji.",
    steps: [
      {
        name: "Otwórz „Wiadomości”",
        text: "W panelu firmy dotknij „Wiadomości”. Na górze widzisz liczbę rozmów, nieprzeczytanych wiadomości i wiadomości, które czekają na ciebie. Spójrz na to najpierw, żeby wiedzieć, czy ktoś czeka.",
        image: { src: shot("inbox-conversations-unread-waiting-for-you"), alt: "Kafelki z liczbami w skrzynce w złotym obrysie: 1 conversation, 2 unread messages, 1 waiting for you i 0 AI replies in 30 days" },
      },
      {
        name: "Filtruj po „Unread” albo „Waiting”",
        text: "Pod polem wyszukiwania dotknij „Unread” albo „Waiting”, żeby lista pokazywała tylko klientów, którzy cię potrzebują. Gdy w skrzynce jest wiele rozmów, filtry chronią przed przeoczeniem kogoś, kto czeka.",
        image: { src: shot("filter-messages-unread-waiting"), alt: "Wiersz filtrów All, Unread, Waiting i AI answering w złotym obrysie nad listą klientów w skrzynce" },
      },
      {
        name: "Dotknij klienta, żeby otworzyć rozmowę",
        text: "Dotknij imienia klienta na liście. Rozmowa otwiera się z imieniem klienta na górze i wiadomościami poniżej. Przeczytaj całe pytanie, zanim odpowiesz.",
        image: { src: shot("tap-customer-to-open-conversation"), alt: "Lista w skrzynce z wierszem klienta Nam w złotym obrysie, pokazującym ostatnią wiadomość o rezerwacji na 14:00 w sobotę" },
      },
      {
        name: "Wpisz odpowiedź i naciśnij wyślij",
        text: "Wpisz odpowiedź w polu wiadomości na dole ekranu, potem naciśnij przycisk wysyłania po prawej. Odpowiedz dokładnie na to, o co pytał klient, i podaj konkretną godzinę, jeśli pytał o wolne terminy.",
        image: { src: shot("type-reply-and-press-send"), alt: "Pole wiadomości z odpowiedzią See you on Saturday at 2 pm i okrągłym przyciskiem wysyłania obok w złotym obrysie" },
      },
      {
        name: "Skorzystaj z szybkiej odpowiedzi, żeby przyspieszyć",
        text: "Tuż pod polem wiadomości są „Welcome”, „How to book”, „Available”, „Fully booked” i „Thank you”. Dotknij jednej, popraw i wyślij. Naciśnij „Add reply”, żeby stworzyć własną dla rzeczy, które wpisujesz najczęściej.",
      },
      {
        name: "Zaznacz „Enable AI assistant”",
        text: "Przewiń do „Message settings” i zaznacz „Enable AI assistant”. Od tej chwili AI odpowiada klientom pod twoją nieobecność na podstawie usług i produktów salonu. Klienci nadal mogą dotknąć „Talk to the owner”, gdy chcą rozmawiać z tobą.",
        image: { src: shot("enable-ai-assistant-checkbox"), alt: "Pole wyboru Enable AI assistant w złotym obrysie pod sekcją AI assistant while you're away w Message settings" },
      },
      {
        name: "Naciśnij „Enable notifications on this device”",
        text: "Tuż poniżej naciśnij „Enable notifications on this device”. Urządzenie ostrzega cię wtedy, gdy klient chce porozmawiać bezpośrednio z tobą, więc nie przegapisz wiadomości, nawet gdy panel jest zamknięty.",
        image: { src: shot("enable-notifications-on-this-device"), alt: "Przycisk Enable notifications on this device w złotym obrysie z sekcją Embed chat box oraz przyciskami View page i Copy link poniżej" },
      },
    ],
  },
  faq: [
    {
      q: "Na czym opiera odpowiedzi asystent AI w VaraaAi?",
      a: "Odpowiada na podstawie aktualnych usług i produktów salonu. Dbaj o poprawne nazwy usług, ceny i produkty, bo AI powtarza dokładnie to, co jest na stronie twojego salonu.",
    },
    {
      q: "Jak klient dociera do prawdziwej osoby, gdy asystent AI jest włączony?",
      a: "Klient dotyka „Talk to the owner” w dowolnej chwili. Dostajesz powiadomienie i możesz odpowiedzieć osobiście.",
    },
    {
      q: "Jak włączyć automatyczne odpowiedzi AI na wiadomości klientów?",
      a: "Otwórz „Wiadomości”, przewiń do „Message settings” i zaznacz „Enable AI assistant”. AI odpowiada wtedy klientom pod twoją nieobecność.",
    },
    {
      q: "Czy mogę poprawić szybką odpowiedź przed wysłaniem?",
      a: "Tak. Szybkie odpowiedzi są tuż pod polem wiadomości i możesz poprawić tekst przed wysłaniem. Możesz też nacisnąć „Add reply”, żeby stworzyć własne.",
    },
    {
      q: "Jak najszybciej odpowiedzieć na pytanie „Czy masz wolny termin?”",
      a: "Dotknij szybkiej odpowiedzi „Available” pod polem wiadomości, w razie potrzeby dopisz konkretną godzinę i wyślij. Jeśli ta godzina jest zajęta, użyj „Fully booked”.",
    },
    {
      q: "Jak mieć pewność, że nie przegapię wiadomości od klienta?",
      a: "W „Message settings” naciśnij „Enable notifications on this device” na urządzeniu, którego używasz codziennie. W skrzynce filtruj po „Unread” albo „Waiting”, żeby od razu zobaczyć, kto czeka.",
    },
  ],
  related: ["khach-hang", "danh-gia-google", "dich-vu", "chat-voi-salon"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-qua-tang/${name}.webp`;
const shot = (name: string) => `/wiki/the-qua-tang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "karta-podarunkowa-do-salonu",
  lesson: "the-qua-tang",
  category: "booking",
  title: "Karta podarunkowa do salonu: jak kupić ją online na stronie salonu i wykorzystać w salonie",
  metaTitle: "Karta podarunkowa do salonu: kup online i użyj w salonie",
  metaDescription:
    "Jak kupić kartę podarunkową do salonu na jego stronie: wybierz kartę, otrzymaj kod i kod QR e-mailem, sprawdź, kiedy karta się aktywuje i jak użyć jej w salonie.",
  keyword: "karta podarunkowa do salonu",
  keywords: [
    "bon podarunkowy do salonu kosmetycznego",
    "kupić kartę podarunkową do spa online",
    "karta podarunkowa do salonu paznokci",
    "jak użyć karty podarunkowej w salonie",
    "kod karty podarunkowej do salonu",
    "prezent zabieg kosmetyczny dla mamy",
  ],
  excerpt: "Wybierz kartę na stronie salonu, kup ją w minutę, odbierz kod i kod QR e-mailem, a potem prześlij je osobie, którą chcesz obdarować.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("nguoi-nhan-the-qua-tang-lam-dep-qua-email"),
    alt: "Młoda kobieta z krótkimi włosami w kremowym swetrze siedzi w salonie i z zachwytem patrzy w telefon pod świecącą złotą ikoną prezentu",
  },
  takeaways: [
    "Karty podarunkowe sprzedaje się w sekcji **„Gift cards”** na stronie salonu. Każda karta pokazuje usługę, rabat, okres ważności i cenę.",
    "Naciśnij „Buy this card”, wpisz imię i nazwisko oraz e-mail, a potem naciśnij „Buy”. Kod karty i kod QR przyjdą do ciebie e-mailem od razu.",
    "Karta działa dopiero **po potwierdzeniu twojej płatności przez salon**.",
    "Żeby podarować kartę, **prześlij dalej e-mail** z kodem osobie, którą chcesz obdarować.",
    "W salonie pokaż kod QR albo podaj kod karty. Obsługa go sprawdza i odnotowuje jedno użycie karty.",
  ],
  intro: [
    "Karta podarunkowa do salonu to prosty prezent na urodziny znajomych lub podziękowanie dla mamy: obdarowana osoba dostaje zabieg w salonie, a ty nie musisz zgadywać rozmiaru sukienki ani odcienia szminki. W salonach korzystających z VaraaAi kupujesz kartę prosto na stronie salonu i po około minucie masz kod w e-mailu.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Buy and use a gift card”. Dowiesz się, gdzie szukać kart, co przeczytać przed zakupem, dlaczego karta może nie działać w chwili, gdy masz już kod, i co robi obdarowana osoba w salonie.",
  ],
  sections: [
    {
      id: "czym-jest-karta-podarunkowa-do-salonu",
      title: "Czym jest karta podarunkowa do salonu",
      blocks: [
        { p: "To karta wystawiana i sprzedawana przez sam salon na jego własnej stronie. Każda karta jest przypisana do jednej z usług salonu i do rabatu na tę usługę. Nikt nie potrzebuje plastikowej karty: właściciel ma kod karty i kod QR w e-mailu." },
        { p: "Ponieważ każda karta należy do jednego salonu, używa się jej w salonie, w którym została kupiona. Zanim kupisz ją w prezencie, wybierz salon wygodny dla obdarowanej osoby i usługę, która naprawdę jej się spodoba." },
        { img: { src: img("khach-thu-gian-o-spa-voi-the-qua-tang-lam-dep"), alt: "Kobieta w białym szlafroku odpoczywa przy oświetlonym świecami basenie spa, a pracownica w czarnym uniformie przynosi tacę z herbatą", caption: "Zabieg w salonie to prezent, z którego obdarowana osoba może skorzystać od razu." } },
      ],
    },
    {
      id: "przeczytaj-karte-uwaznie-przed-zakupem",
      title: "Przeczytaj kartę uważnie przed zakupem",
      blocks: [
        { p: "Rada z lekcji brzmi: zanim naciśniesz kup, sprawdź, jak długo karta jest ważna i ile razy można jej użyć. Każda karta w sekcji „Gift cards” pokazuje poniższe szczegóły." },
        {
          table: {
            head: ["Na karcie", "Co to znaczy"],
            rows: [
              ["Usługa", "Do której usługi salonu jest karta, na przykład manicure hybrydowy"],
              ["Rabat", "Jaki procent zniżki na tę usługę dostaje posiadacz karty"],
              ["Ważność", "Jak długo można używać karty. W filmie z lekcji przykładowa karta jest ważna 90 dni od aktywacji"],
              ["Liczba użyć", "Ile razy można użyć karty. Przykładowa karta z filmu pozwala na 1 użycie"],
              ["Cena", "Ile płacisz salonowi za kartę"],
            ],
          },
        },
        { note: "Ważność to szczegół, który osoby obdarowujące pomijają najczęściej. Jeśli obdarowana osoba jest zajęta albo mieszka daleko, wybierz kartę o odpowiednio długiej ważności i podaj jej datę końcową, gdy przekazujesz prezent.", kind: "tip", title: "Z doświadczenia" },
      ],
    },
    {
      id: "masz-kod-a-karta-jeszcze-nie-dziala-aktywacja",
      title: "Masz kod, a karta jeszcze nie działa: aktywacja",
      blocks: [
        { p: "Po naciśnięciu „Buy” kod karty od razu przychodzi na twój e-mail. Ale posiadanie kodu nie znaczy jeszcze, że karty można użyć. Karta aktywuje się, gdy salon potwierdzi twoją płatność, o czym mówi też ekran z podziękowaniem po zakupie." },
        { p: "Rozsądna kolejność jest więc taka: kup, zapłać salonowi, poczekaj na potwierdzenie salonu i dopiero wtedy przekaż kartę. Jeśli nie wiesz, jak salon przyjmuje płatność, zapytaj go bezpośrednio przez [czat z salonem](lesson:chat-voi-salon) albo zadzwoń pod numer ze strony salonu." },
        { note: "Nie przesyłaj e-maila obdarowanej osobie tuż przed jej wizytą, jeśli salon nie potwierdził jeszcze twojej płatności. Nieaktywnej karty nie można użyć, a obdarowana osoba będzie zdezorientowana przy recepcji.", kind: "warn", title: "Przekaż kartę, gdy jest aktywna" },
      ],
    },
    {
      id: "podarowanie-karty-i-uzycie-jej-w-salonie",
      title: "Podarowanie karty i użycie jej w salonie",
      blocks: [
        { p: "Podarowanie karty to po prostu przesłanie dalej e-maila. E-mail, który dostajesz po zakupie, zawiera kod karty i kod QR. Prześlij całą wiadomość obdarowanej osobie, dopisz od siebie kilka słów, a będzie miała wszystko, co trzeba zabrać do salonu." },
        { p: "W salonie ty lub obdarowana osoba pokazujecie kod QR do zeskanowania albo podajecie kod karty. Obsługa sprawdza kod na ekranie salonu: jaka to karta, czy jest aktywna, ile użyć zostało i kiedy wygasa. Potem odnotowuje użycie i z karty schodzi jedno użycie." },
        { img: { src: shot("staff-record-a-use-on-gift-card"), alt: "Ekran salonu Check and redeem a card z aktywną kartą podarunkową na manicure hybrydowy, z pozostałymi użyciami, datą ważności i przyciskiem Record a use (widok angielski)", caption: "Co widzi obsługa po sprawdzeniu kodu karty (widok angielski)." } },
        { p: "Obdarowana osoba powinna zarezerwować wizytę przed przyjściem. Może [zarezerwować wizytę w salonie online](lesson:dat-lich-online) w tym samym salonie: w kroku ze szczegółami jest pole „Discount code”, które przyjmuje kody rabatowe i kody kart podarunkowych, a potem „Apply”." },
      ],
    },
    {
      id: "typowe-sytuacje-z-karta-podarunkowa-do-salonu",
      title: "Typowe sytuacje z kartą podarunkową do salonu",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Na stronie salonu nie ma sekcji „Gift cards”", "Ten salon nie sprzedaje jeszcze kart podarunkowych na swojej stronie. Zapytaj salon albo wybierz inny"],
              ["Po zakupie nie ma e-maila", "Sprawdź folder ze spamem i wpisany adres e-mail. Kod karty widać też na ekranie z podziękowaniem, więc zapisz go"],
              ["W salonie obsługa mówi, że karta nie jest aktywna", "Salon nie potwierdził jeszcze płatności. Dokończ płatność w salonie, żeby karta mogła się aktywować"],
              ["Obdarowana osoba nie może otworzyć kodu QR", "Podaj kod karty na głos, litery i cyfry, żeby obsługa mogła go wpisać"],
              ["Nie chcesz podawać numeru telefonu", "Pole telefonu jest opcjonalne. Wystarczą imię i nazwisko oraz e-mail"],
              ["Chcesz użyć karty na inną usługę", "Karta podaje, do której usługi jest przypisana. Jeśli chcesz to zmienić, zapytaj salon przed wizytą"],
            ],
          },
        },
        { p: "Jeśli obdarowana osoba chodzi do tego samego salonu regularnie, może też poprosić o [kartę lojalnościową](lesson:the-thanh-vien), żeby zbierać punkty po każdej wizycie. Karta podarunkowa to prezent na jedną okazję; karta lojalnościowa zostaje z klientem na dłużej." },
        { note: "Salony tworzą szablony kart, potwierdzają płatności i sprawdzają kody w swoim panelu. Zobacz lekcję dla właścicieli [Karty podarunkowe](lesson:the-qua-tang-salon).", kind: "info", title: "Prowadzisz salon?" },
      ],
    },
  ],
  howTo: {
    title: "Jak kupić kartę podarunkową do salonu i użyć jej w salonie",
    id: "jak-kupic-karte-podarunkowa-do-salonu-i-uzyc-jej-w-salonie",
    after: "przeczytaj-karte-uwaznie-przed-zakupem",
    lead: "Pierwsze cztery kroki odbywają się na stronie salonu; ostatnie dwa to przekazanie karty i jej użycie.",
    steps: [
      {
        name: "Otwórz stronę salonu i znajdź „Gift cards”",
        text: "Otwórz stronę salonu, w którym chcesz kupić, i przewiń w dół do „Gift cards”. Każda karta pokazuje usługę, rabat, ważność i cenę. Przeczytaj wszystko, a potem wybierz kartę, która ci się podoba.",
        image: { src: shot("choose-gift-card-on-salon-website"), alt: "Sekcja Gift cards na stronie salonu z zaznaczoną kartą podarunkową na manicure hybrydowy: 20% rabatu, ważna 90 dni, 36 €, przycisk Buy this card (widok angielski)" },
      },
      {
        name: "Naciśnij „Buy this card”",
        text: "Przycisk „Buy this card” jest tuż pod ceną karty. Naciśnij go, a pola na twoje dane otworzą się wewnątrz karty.",
        image: { src: shot("press-buy-this-card"), alt: "Karta podarunkowa na manicure hybrydowy na stronie salonu z przyciskiem Buy this card zaznaczonym na złoto pod ceną (widok angielski)" },
      },
      {
        name: "Wypełnij dane i naciśnij „Buy”",
        text: "Wpisz imię i nazwisko oraz e-mail. Numer telefonu zależy od ciebie; to pole jest opcjonalne („Phone (optional)”). Wpisz e-mail starannie, bo właśnie tam trafia kod karty, a potem naciśnij „Buy”.",
        image: { src: shot("fill-in-name-email-and-buy"), alt: "Formularz zakupu karty podarunkowej z polami imienia, e-maila i Phone (optional) zaznaczonymi na złoto nad przyciskiem Buy (widok angielski)" },
      },
      {
        name: "Zanotuj kod karty i otwórz e-mail",
        text: "Ekran pokazuje „Thanks for buying a gift card!” i twój kod karty. Jednocześnie kod i kod QR przychodzą do ciebie e-mailem. Karta aktywuje się, gdy salon potwierdzi płatność.",
        image: { src: shot("thanks-for-buying-a-gift-card-code"), alt: "Podziękowanie za zakup karty podarunkowej z kodem karty i informacją, że karta aktywuje się po potwierdzeniu płatności przez salon (widok angielski)" },
      },
      {
        name: "Prześlij e-mail obdarowanej osobie",
        text: "Jeśli karta jest prezentem, prześlij dalej e-mail z kodem karty osobie, która ją dostaje. Powiedz jej, do jakiej usługi i jakiego salonu jest karta oraz kiedy wygasa.",
      },
      {
        name: "W salonie: pokaż kod QR albo podaj kod karty",
        text: "W salonie posiadacz karty pokazuje obsłudze kod QR albo podaje kod karty. Obsługa sprawdza kod i odnotowuje jedno użycie karty.",
        image: { src: shot("staff-check-gift-card-code"), alt: "Ekran salonu Check and redeem a card z polem kodu karty zaznaczonym na złoto nad przyciskiem Check code (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Gdzie kupić kartę podarunkową do salonu?",
      a: "W sekcji „Gift cards” na stronie salonu. Wybierz kartę, naciśnij „Buy this card”, wpisz imię i nazwisko oraz e-mail i naciśnij „Buy”. Zajmuje to około minuty.",
    },
    {
      q: "Jak użyć karty podarunkowej w salonie?",
      a: "Posiadacz karty pokazuje obsłudze kod QR albo podaje kod karty. Obsługa sprawdza kod i odnotowuje użycie, co zdejmuje z karty jedno użycie.",
    },
    {
      q: "Czy mogę użyć karty zaraz po zakupie?",
      a: "Niekoniecznie. Kod karty i kod QR przychodzą e-mailem tuż po zakupie, ale karta aktywuje się dopiero, gdy salon potwierdzi twoją płatność.",
    },
    {
      q: "Jak podarować kartę podarunkową komuś innemu?",
      a: "Prześlij dalej e-mail z kodem karty i kodem QR osobie, którą chcesz obdarować. W salonie pokaże ona kod QR albo poda kod karty obsłudze, dokładnie tak jak ty.",
    },
    {
      q: "Czy karta podarunkowa do salonu traci ważność?",
      a: "Tak. Każda karta pokazuje, jak długo jest ważna i ile razy można jej użyć, według ustawień salonu. Sprawdź jedno i drugie przed zakupem, zwłaszcza gdy to prezent.",
    },
    {
      q: "Czy muszę podać numer telefonu, żeby kupić kartę podarunkową?",
      a: "Nie. Wpisujesz imię i nazwisko oraz e-mail; numer telefonu jest opcjonalny. Najważniejszy jest e-mail, bo na niego trafia kod karty.",
    },
  ],
  related: ["the-thanh-vien", "theo-doi-salon", "hoa-don", "dat-lich-online"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tong-quan/${name}.webp`;
const shot = (name: string) => `/wiki/tong-quan/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "raport-przychodow-salonu",
  lesson: "tong-quan",
  category: "salon",
  title: "Raport przychodów salonu każdego dnia: jak czytać stronę „Przegląd” i widzieć cały salon jednym rzutem oka",
  metaTitle: "Raport przychodów salonu co rano na stronie Przegląd",
  metaDescription:
    "Jak czytać stronę Przegląd w VaraaAi: przewidywany przychód dziś, cztery liczby miesiąca na tle poprzedniego, sprawy do załatwienia, 7 dni i najlepsze usługi.",
  keyword: "raport przychodów salonu",
  keywords: [
    "codzienne śledzenie przychodów salonu paznokci",
    "panel przeglądowy salonu",
    "przychody salonu miesiąc po miesiącu",
    "najlepiej sprzedające się usługi w salonie",
    "porównanie przychodów z poprzednim miesiącem",
    "co właściciel salonu powinien sprawdzać każdego ranka",
    "wykres przychodów salonu z 6 miesięcy",
  ],
  excerpt: "Przychód, rezerwacje, sprawy do załatwienia i najlepsze usługi na jednej stronie. Jedno przewinięcie co rano mówi, jak radzi sobie cały salon.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-salon-xem-trang-tong-quan-tren-may-tinh-bang"),
    alt: "Kobieta z kręconymi włosami w fioletowej jedwabnej bluzce opiera się o marmurową ladę z tabletem i uśmiecha się, a za nią salon oświetlony żyrandolem",
  },
  takeaways: [
    "„Przegląd” to pierwsza strona panelu: na górze są dzisiejsze wizyty, **„Expected revenue today”** i **„Next up”**.",
    "Cztery liczby miesiąca to przychód, rezerwacje, nowi klienci i średnia ocena, każda **porównana z tym samym okresem poprzedniego miesiąca**.",
    "**„Needs attention”** przypomina o sprawach, które czekają, takich jak nieprzeczytane wiadomości albo zamówienia do obsłużenia.",
    "Przewiń w dół do **„Next 7 days”**, **„Revenue, last 6 months”** i **„Top services this month”**.",
    "Strona liczy też skany kodów QR wydrukowanych na cenniku i plakatach z 30 dni.",
  ],
  intro: [
    "Raport przychodów salonu najbardziej się przydaje, gdy możesz go przeczytać przy pierwszej porannej kawie, zanim wejdzie pierwszy klient. Właściciel nie potrzebuje stosu wykresów. Chce wiedzieć, ilu klientów przyjdzie dziś, jak idą pieniądze i co na niego czeka.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „The overview page”. Przeczytasz każdą część strony od góry do dołu, zrozumiesz, na jakie pytanie odpowiada każda liczba, i będziesz wiedzieć, co robić, gdy jakaś liczba spada.",
  ],
  sections: [
    {
      id: "co-wlasciciel-salonu-powinien-sprawdzac-kazdego-ranka",
      title: "Co właściciel salonu powinien sprawdzać każdego ranka",
      blocks: [
        { p: "Ruchliwy salon nie zawsze jest zdrowy. Zdarzają się tygodnie, gdy każdy fotel jest zajęty, a przychód i tak jest niższy niż w zeszłym miesiącu, bo klienci przeszli na tańsze usługi. Zdarzają się miesiące, gdy przychód wygląda dobrze, ale prawie nie ma nowych klientów. Z recepcji tego nie widać. Pokazuje się dopiero wtedy, gdy liczby leżą obok siebie." },
        { p: "Strona „Przegląd” VaraaAi robi dokładnie to. Gdy co rano otwierasz panel, od razu wiesz trzy rzeczy: ilu klientów masz dziś, jak idzie przychód i co na ciebie czeka. Niczego nie wpisujesz ani nie ustawiasz dla tej strony. Zbiera wszystko z rezerwacji, opinii i wiadomości salonu." },
        { p: "Strona jest ułożona w kolejności, jakiej potrzebuje właściciel. Na górze dzisiaj, potem ten miesiąc, potem sprawy do załatwienia, a na końcu dłuższe trendy. Możesz zatrzymać się na dowolnym poziomie, zależnie od tego, ile masz minut." },
      ],
    },
    {
      id: "cztery-liczby-miesiaca-i-jak-porownac-przychod-z-poprzednim",
      title: "Cztery liczby miesiąca i jak porównać przychód z poprzednim miesiącem",
      blocks: [
        { p: "Tuż pod sekcją dzisiejszą są cztery karty miesiąca. Każda ma wiersz „vs. same period last month”. Liczba z tego miesiąca zawsze ma punkt odniesienia, więc wiesz, czy salon idzie w górę, czy w dół, bez otwierania ksiąg z poprzedniego miesiąca." },
        {
          table: {
            head: ["Karta", "Na jakie pytanie odpowiada", "Jeśli jest niższa niż w zeszłym miesiącu"],
            rows: [
              ["„Revenue this month”", "Ile salon zarobił w tym miesiącu", "Sprawdź „Top services this month”, żeby zobaczyć, która usługa spadła"],
              ["„Bookings this month”", "Ile rezerwacji zrobili klienci", "Sprawdź „Next 7 days”, czy są puste dni do zapełnienia"],
              ["„New customers”", "Czy nowe osoby odkrywają salon", "Przejrzyj kanały, którymi twój link do rezerwacji trafia do nowych osób"],
              ["„Average rating”", "Ile gwiazdek dają ci klienci", "Przeczytaj ostatnie opinie i odpowiedz klientom"],
            ],
          },
        },
        { img: { src: shot("new-customers-and-average-rating"), alt: "Karta New customers z liczbą 4 i karta Average rating z oceną 5.0 z 1 opinii w złotym obrysie, każda z wierszem vs. same period last month", caption: "Pod kartą oceny widzisz też wyświetlenia strony z ostatnich 30 dni." } },
        { p: "Trzecia kolumna tabeli to propozycja tego poradnika, a nie automatyczna podpowiedź programu. Najważniejsze, żeby nie czytać jednej liczby osobno. Przychód w dół przy stabilnych rezerwacjach to kwestia cen i mieszanki usług. Oba w dół to kwestia liczby klientów." },
        { p: "Żeby podzielić przychód na osoby z zespołu, przeczytaj poradnik o [śledzeniu przychodów według pracownika](lesson:doanh-thu-nhan-vien). Żeby przenieść liczby do arkusza dla księgowości, zobacz [eksporty do Excela](lesson:xuat-excel). Przy karcie oceny zatwierdzanie opinii i odpowiadanie na nie opisują [opinie i Google](lesson:danh-gia-google)." },
      ],
    },
    {
      id: "today-s-appointments-i-needs-attention-dwie-czesci-na-dzien",
      title: "„Today's appointments” i „Needs attention”: dwie części na dzień pracy",
      blocks: [
        { p: "„Today's appointments” wymienia klientów według godzin. Każdy wiersz ma godzinę rozpoczęcia i zakończenia, imię klienta, usługę i osobę z zespołu. Przeczytaj to na początku dnia, a będziesz wiedzieć, które godziny są ciasne, które wolne i kto co ma przygotować. Żeby zobaczyć więcej, naciśnij „View all” albo otwórz kalendarz, aby [zobaczyć rezerwacje według pracownika i dodać rezerwacje telefoniczne](lesson:lich-hen)." },
        { img: { src: shot("needs-attention-unread-messages-orders"), alt: "Sekcja Needs attention w złotym obrysie z 2 nieprzeczytanymi wiadomościami, 1 zamówieniem do obsłużenia i 1 kartą podarunkową czekającą na aktywację oraz sekcja Next 7 days poniżej", caption: "„Needs attention” wymienia to, co czeka, każdą rzecz z liczbą." } },
        { p: "„Needs attention” to twoja taca spraw do załatwienia. Przypomina o rzeczach, które czekają, takich jak nieprzeczytane wiadomości albo zamówienia do obsłużenia; w filmie pokazuje też karty podarunkowe czekające na aktywację. Gdy nic nie czeka, mówi, że wszystko jest w porządku. Pytanie o cenę zostawione na noc to często klient, który do rana zarezerwował gdzie indziej, więc zajmij się tą częścią przed wszystkim innym. Jeśli wiadomości się piętrzą, poradnik o [skrzynce i asystencie AI](lesson:tin-nhan-ai) pokazuje, jak pozwolić AI odpowiadać, gdy masz ręce zajęte." },
      ],
    },
    {
      id: "next-7-days-wykres-przychodow-z-6-miesiecy-i-najlepiej-sprze",
      title: "Next 7 days, wykres przychodów z 6 miesięcy i najlepiej sprzedające się usługi salonu",
      blocks: [
        { p: "Dolna część strony odpowiada na pytania wykraczające poza jeden dzień. Każdy wykres jest powiązany z konkretną decyzją." },
        { h3: "„Next 7 days”" },
        { p: "Wykres słupkowy pokazuje, ile rezerwacji ma już każdy dzień nadchodzącego tygodnia. Wysoki słupek to dzień, który wymaga dość osób do pracy. Niski słupek to dzień z wolnym miejscem, a ty masz jeszcze czas, żeby go zapełnić postem albo [e-mailem z ofertą](lesson:email-marketing) do stałych klientów." },
        { h3: "„Revenue, last 6 months”" },
        { img: { src: shot("revenue-last-6-months-chart"), alt: "Wykres słupkowy Revenue, last 6 months od czerwca do listopada, z wartością 295 € tylko w listopadzie, a poniżej Appointment outcomes (90 days)", caption: "Sześć słupków z ostatnich sześciu miesięcy. W filmie przykładowy salon ma liczby tylko za ostatni miesiąc." } },
        { p: "Praca w beauty jest sezonowa: w niektórych miesiącach klienci tłumnie przychodzą w okolicach świąt, w innych jest cicho. Patrząc na sześć miesięcy obok siebie, odróżnisz miesiąc niski z powodu sezonu od spadku, który trwa, a to dwie sytuacje wymagające innej reakcji." },
        { h3: "„Top services this month”" },
        { img: { src: shot("top-services-this-month"), alt: "Ranking Top services this month z Gel manicure 90 € i 2 rezerwacjami, Classic lashes 80 €, Relax massage 70 € i Gel pedicure 55 €, każdy z kolorowym słupkiem", caption: "Każda usługa pokazuje przychód, który przyniosła, i liczbę rezerwacji w tym miesiącu." } },
        { p: "Ranking pokazuje, ile każda usługa przyniosła i ile miała rezerwacji w tym miesiącu. Usługa na szczycie powinna być na górze twojego [menu usług](lesson:dich-vu), bo klienci szukają jej najczęściej. Usługa, która miesiąc po miesiącu jest na dole, zasługuje na świeże spojrzenie na nazwę, cenę lub czas trwania." },
      ],
    },
    {
      id: "liczenie-skanow-kodow-qr-z-cennika-i-plakatow",
      title: "Liczenie skanów kodów QR z cennika i plakatów",
      blocks: [
        { p: "Strona „Przegląd” liczy też skany kodów QR wydrukowanych na cenniku i plakatach z 30 dni. Liczba mówi, czy papier na twoich drzwiach naprawdę działa." },
        { p: "Gdy powiesisz [plakat z kodem QR „Scan to book”](lesson:poster-qr) albo wydrukujesz [cennik z kodem QR](lesson:bang-gia), zapisz datę i sprawdź skany za kilka tygodni. Jeśli skanów jest mało, spróbuj przenieść plakat, zanim uznasz, że klienci nie używają kodu." },
      ],
    },
    {
      id: "sledzenie-przychodow-salonu-dziennie-tygodniowo-i-miesieczni",
      title: "Śledzenie przychodów salonu dziennie, tygodniowo i miesięcznie",
      blocks: [
        { p: "Strona pełna liczb przydaje się tylko wtedy, gdy wiesz, kiedy na którą część patrzeć. Poniższy rytm to propozycja tego poradnika; dostosuj go do swojego salonu:" },
        {
          table: {
            head: ["Kiedy", "Która część", "Po co"],
            rows: [
              ["Każdego ranka", "Sekcja dzisiejsza, „Today's appointments”, „Needs attention”", "Przygotowanie do dnia i odpowiedzi na to, co czeka"],
              ["Początek tygodnia", "„Next 7 days”", "Planowanie zespołu i zapełnianie cichych dni"],
              ["Koniec miesiąca", "Cztery liczby miesiąca, „Revenue, last 6 months”, „Top services this month”", "Podsumowanie miesiąca i poprawianie menu, cen i ofert"],
            ],
          },
        },
        { note: "Nie reaguj na liczby z jednego dnia. Cichy dzień może wynikać z pogody albo dnia wolnego od pracy. Poczekaj, aż porównanie z poprzednim miesiącem i wykres z sześciu miesięcy opowiedzą tę samą historię, zanim zmienisz ceny lub menu.", kind: "tip", title: "Patrz na trend, nie na dzień" },
      ],
    },
  ],
  howTo: {
    title: "Jak czytać raport przychodów salonu na stronie „Przegląd”",
    id: "jak-czytac-raport-przychodow-salonu-na-stronie-przeglad",
    after: "co-wlasciciel-salonu-powinien-sprawdzac-kazdego-ranka",
    lead: "Pięć kroków prowadzi od góry strony do dołu, w kolejności z filmu z lekcji.",
    steps: [
      {
        name: "Otwórz panel i przeczytaj górną sekcję",
        text: "Otwórz panel, a pierwsza jest zakładka „Przegląd”. Na górze są powitanie, dzisiejsza liczba wizyt, „Expected revenue today” i „Next up” z godziną, klientem i usługą. Słowo „expected” przypomina, że to szacunek na dany dzień, a nie pieniądze już przyjęte.",
        image: { src: shot("expected-revenue-today-and-next-up"), alt: "Góra strony Przegląd z kartą Expected revenue today z kwotą 250 € i kartą Next up w złotym obrysie" },
      },
      {
        name: "Użyj „Open calendar”, „View salon page” i „Copy booking link”",
        text: "Te przyciski to skróty do najczęstszych zadań. „Open calendar” prowadzi do rezerwacji. „View salon page” otwiera stronę, którą widzą klienci. „Copy booking link” kopiuje link, który wklejasz na Facebooku, Instagramie albo w wiadomości, żeby klienci mogli rezerwować sami. Obok jest też przycisk „Messages”.",
        image: { src: shot("open-calendar-view-salon-page-copy-booking-link"), alt: "Wieczorne powitanie na stronie Przegląd z przyciskami Open calendar, Messages, View salon page i Copy booking link w złotym obrysie" },
      },
      {
        name: "Sprawdź cztery liczby miesiąca",
        text: "Przewiń trochę w dół, żeby zobaczyć cztery karty: przychód, rezerwacje, nowi klienci i średnia ocena. Przeczytaj też wiersz „vs. same period last month” pod każdą z nich, bo liczba ma sens dopiero wtedy, gdy jest z czymś porównana.",
        image: { src: shot("revenue-and-bookings-this-month"), alt: "Karta Revenue this month z kwotą 295 € i karta Bookings this month z liczbą 5 w złotym obrysie, każda z wierszem vs. same period last month" },
      },
      {
        name: "Przeczytaj „Today's appointments” i „Needs attention”",
        text: "„Today's appointments” wymienia klientów według godzin. „Needs attention” przypomina o tym, co czeka, na przykład o nieprzeczytanych wiadomościach albo zamówieniach do obsłużenia. Załatw tę część przed początkiem dnia pracy, żeby żaden klient nie czekał na odpowiedź.",
        image: { src: shot("todays-appointments-by-time"), alt: "Sekcja Today's appointments w złotym obrysie, z czterema rezerwacjami według godzin, imieniem klienta, usługą i osobą z zespołu" },
      },
      {
        name: "Przewiń do „Next 7 days”, „Revenue, last 6 months” i „Top services this month”",
        text: "Ostatnie trzy części pokazują trend: jak pełny jest już przyszły tydzień, czy przychód w ciągu sześciu miesięcy rósł, czy spadał, i które usługi przynoszą najwięcej. Nie potrzebujesz ich codziennie. Raz w tygodniu wystarczy, żeby zdążyć z korektą.",
        image: { src: shot("next-7-days-bookings-chart"), alt: "Wykres słupkowy Next 7 days w złotym obrysie z 5 umówionymi wizytami i poniedziałkiem jako najwyższym słupkiem, a poniżej nagłówek Revenue, last 6 months" },
      },
    ],
  },
  faq: [
    {
      q: "Co pokazuje strona Przegląd w VaraaAi i jak czytać raport przychodów salonu?",
      a: "Dzisiejszą liczbę wizyt, przewidywany przychód na dziś, następną wizytę, cztery liczby miesiąca, dzisiejsze wizyty i sprawy wymagające uwagi. Niżej są następne 7 dni, wykres przychodów z ostatnich 6 miesięcy i najlepsze usługi tego miesiąca.",
    },
    {
      q: "Z czym porównane są cztery liczby miesiąca?",
      a: "Z tym samym okresem poprzedniego miesiąca. Karty przychodu, rezerwacji, nowych klientów i średniej oceny mają wiersz „vs. same period last month”, więc wiesz, czy salon idzie w górę, czy w dół.",
    },
    {
      q: "O czym przypomina „Needs attention”?",
      a: "O sprawach, które na ciebie czekają, takich jak nieprzeczytane wiadomości albo zamówienia do obsłużenia. Gdy nic nie czeka, mówi, że wszystko jest w porządku.",
    },
    {
      q: "Który przycisk daje link do rezerwacji, który szybko wyślę klientom?",
      a: "Naciśnij „Copy booking link” na górze strony Przegląd. Potem wklej link na Facebooku, Instagramie albo w wiadomości, żeby klienci mogli rezerwować sami.",
    },
    {
      q: "Gdzie zobaczę, które usługi mojego salonu sprzedają się najlepiej?",
      a: "Przewiń na dół strony Przegląd do „Top services this month”. Usługi są ułożone według przychodu z tego miesiąca, z liczbą rezerwacji.",
    },
    {
      q: "Skąd wiem, ile osób zeskanowało kod QR z plakatu i cennika?",
      a: "Strona Przegląd liczy skany kodów QR wydrukowanych na cenniku i plakatach z 30 dni. Użyj tej liczby, żeby sprawdzić, czy twoje materiały drukowane są używane.",
    },
  ],
  related: ["chi-nhanh", "doanh-thu-nhan-vien", "xuat-excel", "lich-hen"],
};

export default article;

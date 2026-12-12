import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/gio-mo-cua/${name}.webp`;
const shot = (name: string) => `/wiki/gio-mo-cua/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "ustawic-godziny-otwarcia-salonu",
  lesson: "gio-mo-cua",
  category: "salon",
  title: "Jak ustawić godziny otwarcia salonu: grafik tygodniowy, przerwa obiadowa i dni wolne na stronie rezerwacji",
  metaTitle: "Ustawić godziny otwarcia salonu: tydzień, przerwa, święta",
  metaDescription:
    "Jak ustawić godziny otwarcia salonu w VaraaAi: wypełnij tydzień gotowym wzorem, popraw dni, dodaj zmianę na przerwę obiadową i zablokuj święta w rezerwacjach.",
  keyword: "ustawić godziny otwarcia salonu",
  keywords: [
    "godziny otwarcia salonu paznokci na stronie rezerwacji",
    "przerwa obiadowa w godzinach pracy salonu",
    "dni wolne w kalendarzu salonu",
    "zablokować dni w rezerwacji online",
    "tygodniowy grafik salonu",
    "rezerwacje poza godzinami otwarcia",
  ],
  excerpt: "Klienci mogą rezerwować tylko w godzinach otwarcia. Gotowy wzór wypełnia tydzień, „Add shift” załatwia przerwę obiadową, a święto blokujesz jednym stuknięciem.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-thu-gian-trong-spa-sang-trong"),
    alt: "Kobieta w białym szlafroku odpoczywa przy oświetlonym świecami basenie spa, a obok przechodzi pracownik w czerni z tacą",
  },
  takeaways: [
    "Klienci **mogą rezerwować tylko w godzinach otwarcia**, więc ustaw je, zanim zaczniesz przyjmować rezerwacje online.",
    "Naciśnij **gotowy wzór**, żeby wypełnić cały tydzień, a potem popraw pojedyncze dni.",
    "Jeśli salon zamyka się na przerwę obiadową, naciśnij **„Add shift”**, żeby dodać drugą zmianę tego dnia. Luka między dwiema zmianami to przerwa.",
    "Dni dodane w **„Holidays & closed days”** są niedostępne do rezerwacji, nawet jeśli normalnie są dniami pracy.",
    "Po zmianie godzin pamiętaj o naciśnięciu „Save opening hours”.",
  ],
  intro: [
    "Ustawienie godzin otwarcia salonu na stronie rezerwacji to najkrótsze zadanie przy uruchamianiu salonu online, zajmuje około minuty, a decyduje o tym, które terminy mogą wybrać klienci. Strona rezerwacji pozwala klientom rezerwować tylko wtedy, gdy salon jest otwarty. Pomyl jeden dzień, a ktoś zarezerwuje wizytę, gdy nikogo nie ma, albo salon będzie czynny, a nikt nie będzie mógł się umówić.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Opening hours and days off”. Wypełnisz tygodniowy grafik, podzielisz dzień wokół przerwy obiadowej i z wyprzedzeniem zablokujesz dni, w które salon jest zamknięty.",
  ],
  sections: [
    {
      id: "dlaczego-godziny-otwarcia-musza-byc-poprawne-zanim-przyjmies",
      title: "Dlaczego godziny otwarcia muszą być poprawne, zanim przyjmiesz rezerwacje online",
      blocks: [
        { p: "Gdy klient dzwoni, osoba odbierająca wie, czy salon jest tego dnia otwarty. Na stronie rezerwacji nie ma nikogo pośrodku. Wyłącznie od wpisanych godzin zależy, które terminy zostaną pokazane." },
        { p: "Linia u góry „Godziny otwarcia” podaje zasadę: „Customers can only book while you're open.” Dodaje też, że rezerwacje online aktualizują się natychmiast, gdy dodasz przerwy obiadowe i święta. Godziny zmieniasz w jednym miejscu, a klienci widzą zmianę wszędzie, gdzie rezerwują." },
        { p: "Wizyta w dniu, w którym salon jest zamknięty, denerwuje wszystkich. Klient zastaje zamknięte drzwi, a ty musisz dzwonić, przepraszać i umawiać od nowa. Minuta poświęcona na poprawne wpisanie godzin kosztuje znacznie mniej niż jeden taki dzień." },
      ],
    },
    {
      id: "zanim-zaczniesz-spisz-prawdziwy-tydzien-pracy-salonu",
      title: "Zanim zaczniesz: spisz prawdziwy tydzień pracy salonu",
      blocks: [
        { p: "Zanim otworzysz panel, odpowiedz na cztery pytania o swój salon:" },
        {
          ul: [
            "W które dni tygodnia salon jest otwarty, a w które zamknięty?",
            "Od której do której godziny jest otwarty każdego dnia? Czy weekendy różnią się od dni powszednich?",
            "Czy salon zamyka się na przerwę obiadową i od której do której?",
            "Czy zbliżają się święta lub inne dni, w które salon będzie zamknięty?",
          ],
        },
        { note: "Pod nagłówkiem „Weekly schedule” jest linia z strefą czasową salonu, na przykład „Time zone: Europe/Paris”. Zerknij na nią. Strefa czasowa wynika z kraju wybranego przy [rejestracji salonu](lesson:dang-ky-salon), a każda wpisana godzina otwarcia jest w niej odczytywana.", kind: "info", title: "Sprawdź strefę czasową" },
      ],
    },
    {
      id: "gotowe-wzory-i-dostosowanie-kazdego-dnia",
      title: "Gotowe wzory i dostosowanie każdego dnia",
      blocks: [
        { p: "Gotowe wzory to popularne grafiki do natychmiastowego użycia. Naciśnij jeden, a każdy dzień tygodnia zostanie wypełniony naraz. Film lekcji pokazuje trzy:" },
        {
          table: {
            head: ["Gotowy wzór", "Znaczy"],
            rows: [
              ["„Mon–Fri · 9:00–18:00”", "Otwarte od poniedziałku do piątku, od 9 do 18"],
              ["„Mon–Sat · 9:00–19:00”", "Otwarte od poniedziałku do soboty, od 9 do 19"],
              ["„Every day · 10:00–20:00”", "Otwarte wszystkie siedem dni, od 10 do 20"],
            ],
          },
        },
        { p: "Niewiele salonów pasuje do wzoru co do godziny. Wybierz najbliższy i zmień dni, które się różnią. Każdy dzień ma przełącznik włączania i wyłączania oraz dwa pola godzin: otwarcia i zamknięcia. Włączony dzień ma pod nazwą napis „Open”." },
        { note: "Jeśli salon w soboty zamyka się wcześniej, naciśnij gotowy wzór i zmień tylko godzinę zamknięcia w sobotę. Nie trzeba wpisywać całego tygodnia od nowa.", kind: "tip", title: "Mała podpowiedź" },
      ],
    },
    {
      id: "przerwa-obiadowa-w-godzinach-otwarcia-salonu-add-shift",
      title: "Przerwa obiadowa w godzinach otwarcia salonu: „Add shift”",
      blocks: [
        { p: "Każdy dzień może mieć dwie zmiany. Czas między pierwszą a drugą zmianą to przerwa, w którą klienci nie mogą rezerwować. W ten sposób blokujesz przerwę obiadową bez wyłączania całego dnia." },
        { p: "Załóżmy, że salon pracuje rano do 12, robi godzinę przerwy, a potem pracuje do wieczora. Ustaw koniec pierwszej zmiany na 12:00, naciśnij „Add shift” i zacznij drugą zmianę o 13:00. Wtedy klienci nie mogą zarezerwować niczego między 12 a 13." },
        { p: "Najbardziej potrzebuje tego jednoosobowy salon. Gdy nie ma nikogo do zastępstwa, niezablokowana godzina obiadu może pozwolić kalendarzowi zapełnić się od rana do wieczora bez chwili na jedzenie." },
      ],
    },
    {
      id: "dodawanie-swiat-i-blokowanie-dni-w-rezerwacji-online",
      title: "Dodawanie świąt i blokowanie dni w rezerwacji online",
      blocks: [
        { p: "Tygodniowy grafik powtarza się co tydzień. Wyjątki trafiają do „Holidays & closed days”, pod grafikiem tygodniowym. W te dni klienci nie mogą rezerwować, nawet jeśli dzień normalnie jest dniem pracy." },
        { img: { src: shot("closed-days-reason-and-add-button"), alt: "Część Holidays & closed days z polami dat From i To (optional), polem powodu obwiedzionym złotą ramką i przyciskiem Add closed days (widok angielski)", caption: "„To (optional)” może zostać puste. Przy jednym dniu wolnym wystarczy wybrać „From”." } },
        { p: "Są dwa sposoby dodawania. Pierwszy to wybranie „From”, a jeśli salon jest zamknięty kilka dni, także „To (optional)”, wpisanie powodu i naciśnięcie „Add closed days”. Pole powodu podpowiada przykłady, takie jak przerwa świąteczna lub remont. Drugi to stuknięcie podpowiedzi w „Upcoming holidays” tuż poniżej; jedno stuknięcie dodaje dzień." },
        { note: "Dodawaj dni zamknięte jak najwcześniej, od razu gdy je poznasz. Klienci często rezerwują z wielodniowym wyprzedzeniem, a zablokowanie dnia, zanim ktokolwiek się umówi, oszczędza telefonów w sprawie przełożenia wizyt.", kind: "tip", title: "Zrób to wcześnie" },
      ],
    },
    {
      id: "godziny-otwarcia-salonu-i-godziny-pracy-kazdej-osoby-z-perso",
      title: "Godziny otwarcia salonu i godziny pracy każdej osoby z personelu",
      blocks: [
        { p: "Godziny otwarcia to ramy dla całego salonu. W tych ramach każda osoba z personelu może mieć własny grafik, na przykład na rano, na popołudnie lub z innymi dniami wolnymi. Ustawiasz to na stronie „Personel” przyciskiem „Schedule” na karcie każdej osoby. Opisuje to poradnik o [dodawaniu personelu i uprawnieniach](lesson:nhan-vien)." },
        { p: "Gdy godziny otwarcia są właściwe, twoja strona rezerwacji ma trzy rzeczy, których potrzebują klienci: [usługi i ceny](lesson:dich-vu), osoby, które je wykonują, i wolne terminy. Zanim zaprosisz klientów, zostaje [ustawić politykę anulowania](lesson:thanh-toan-chinh-sach), a potem [udostępnić link do rezerwacji](lesson:chia-se-link)." },
      ],
    },
  ],
  howTo: {
    title: "Jak ustawić godziny otwarcia salonu w VaraaAi krok po kroku",
    id: "jak-ustawic-godziny-otwarcia-salonu-w-varaaai-krok-po-kroku",
    after: "zanim-zaczniesz-spisz-prawdziwy-tydzien-pracy-salonu",
    lead: "Pierwsze sześć kroków to tygodniowy grafik, a ostatnie dwa to dni wolne. Wszystko znajduje się w „Godziny otwarcia” w panelu.",
    steps: [
      {
        name: "Otwórz „Godziny otwarcia”",
        text: "W panelu stuknij „Godziny otwarcia” w menu. Karta u góry mówi, czy salon jest teraz otwarty, i pokazuje godziny otwarcia na tydzień, dni pracy oraz nadchodzące dni zamknięcia.",
        image: { src: shot("your-salons-opening-hours-card"), alt: "Karta Your salon's opening hours z napisem Closed now, 60 h otwarcia tygodniowo, 6/7 dni pracy i 0 nadchodzących dni zamknięcia (widok angielski)" },
      },
      {
        name: "Naciśnij gotowy wzór",
        text: "W „Weekly schedule” naciśnij jeden z „Quick presets”, na przykład Mon–Sat · 9:00–19:00. Każdy dzień zostanie wypełniony naraz. To najszybszy sposób na godziny dla całego tygodnia.",
        image: { src: shot("quick-presets-fill-whole-week"), alt: "Weekly schedule z trzema gotowymi wzorami i linią strefy czasowej, wzór Mon–Sat 9:00–19:00 obwiedziony złotą ramką (widok angielski)" },
      },
      {
        name: "Włącz lub wyłącz każdy dzień",
        text: "Każdy dzień ma przełącznik po lewej. Wyłącz dni, w które salon jest zamknięty, i włącz dni, w które jest otwarty. Zanim przejdziesz dalej, sprawdź stały dzień wolny salonu.",
        image: { src: shot("switch-day-on-or-off"), alt: "Przełącznik włączania i wyłączania poniedziałku obwiedziony złotą ramką, z napisem Open pod nazwą dnia oraz godzinami otwarcia i zamknięcia (widok angielski)" },
      },
      {
        name: "Popraw godziny otwarcia i zamknięcia",
        text: "Stuknij pola godzin danego dnia, żeby zmienić, kiedy się otwiera i zamyka. Przejdź przez dni, których godziny różnią się od wzoru, na przykład weekend.",
        image: { src: shot("edit-opening-and-closing-times"), alt: "Godzina otwarcia 09:00 i zamknięcia 18:00 w poniedziałek obwiedzione złotą ramką w tygodniowym grafiku salonu" },
      },
      {
        name: "Naciśnij „Add shift”, jeśli salon zamyka się na obiad",
        text: "Jeśli salon zamyka się w porze obiadu, naciśnij „Add shift” przy tym dniu, żeby dodać drugą zmianę. Zakończ pierwszą zmianę, gdy zaczyna się przerwa, a drugą zacznij, gdy otwierasz ponownie. Luka między nimi to przerwa.",
        image: { src: shot("add-shift-for-lunch-break"), alt: "Przycisk Add shift po prawej stronie poniedziałku obwiedziony złotą ramką, służący do dodania drugiej zmiany tego dnia (widok angielski)" },
      },
      {
        name: "Naciśnij „Save opening hours”",
        text: "Gdy coś zmienisz, pasek u dołu ekranu pokazuje „You have unsaved changes”. Naciśnij „Save opening hours”. Dopóki nie zapiszesz, strona rezerwacji korzysta ze starych godzin.",
        image: { src: shot("save-opening-hours-button"), alt: "Pasek You have unsaved changes u dołu ekranu z przyciskiem Undo i przyciskiem Save opening hours obwiedzionym złotą ramką (widok angielski)" },
      },
      {
        name: "Dodaj dni zamknięcia przez „From” i „To”",
        text: "Przewiń do „Holidays & closed days”. Wybierz „From”, a jeśli salon jest zamknięty kilka dni, także „To (optional)”, wpisz powód i naciśnij „Add closed days”. W te dni klienci nie mogą rezerwować.",
        image: { src: shot("holidays-closed-days-from-to"), alt: "Część Holidays & closed days z polami dat From i To (optional) obwiedzionymi złotą ramką oraz polem powodu poniżej (widok angielski)" },
      },
      {
        name: "Albo stuknij podpowiedziane święto",
        text: "Pod „Add closed days” jest lista „Upcoming holidays”. Stuknij podpowiedź, a dzień zostanie dodany od razu, bez ręcznego wybierania daty.",
        image: { src: shot("upcoming-holidays-suggestions"), alt: "Podpowiedzi Upcoming holidays, takie jak Dzień Niepodległości Finlandii 6 grudnia, Wigilia, Boże Narodzenie, drugi dzień świąt i Sylwester, obwiedzione złotą ramką (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Czy klienci mogą rezerwować poza godzinami otwarcia salonu?",
      a: "Nie. Klienci mogą rezerwować tylko terminy w ustawionych godzinach otwarcia i nigdy w dzień zamknięty. Dlatego godziny otwarcia muszą być poprawne, zanim zaczniesz przyjmować rezerwacje online.",
    },
    {
      q: "Jak ustawić przerwę obiadową w godzinach pracy salonu?",
      a: "Naciśnij „Add shift” przy tym dniu, żeby dodać drugą zmianę. Każdy dzień może mieć dwie zmiany, a czas między nimi to przerwa, której klienci nie mogą zarezerwować.",
    },
    {
      q: "Jaki jest najszybszy sposób wypełnienia godzin otwarcia na cały tydzień?",
      a: "Naciśnij jeden z „Quick presets” w „Weekly schedule”, na przykład Mon–Sat · 9:00–19:00. Wzór wypełnia każdy dzień, a pojedyncze dni możesz potem jeszcze poprawić.",
    },
    {
      q: "Gdzie dodać święta dla salonu?",
      a: "W „Godziny otwarcia” przewiń do „Holidays & closed days”. Wybierz „From” i w razie potrzeby „To (optional)”, wpisz powód i naciśnij „Add closed days” albo stuknij jedno z podpowiedzianych świąt.",
    },
    {
      q: "Czy klienci mogą zarezerwować święto, które wypada w zwykły dzień pracy?",
      a: "Nie. Dni dodane w „Holidays & closed days” są niedostępne do rezerwacji, nawet jeśli w tygodniowym grafiku są dniami pracy.",
    },
    {
      q: "Gdzie ustawić inne godziny dla każdej osoby z personelu?",
      a: "Godziny otwarcia to wspólne godziny salonu. Własne godziny pracy każdej osoby ustawiasz na stronie „Personel”, przyciskiem „Schedule” na karcie tej osoby.",
    },
  ],
  related: ["nhan-vien", "dich-vu", "thanh-toan-chinh-sach", "chia-se-link"],
};

export default article;

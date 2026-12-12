import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 1200, h = 750) => ({ src: `/wiki/web-tinh-nang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-z-rezerwacja-online-funkcje",
  lesson: "web-tinh-nang",
  category: "website",
  title: "Strona internetowa z rezerwacją online: co potrafi szablon strony, czyli rezerwacje, cennik usług, sklep, oferty i czat z klientami",
  metaTitle: "Strona internetowa z rezerwacją online: funkcje szablonu",
  metaDescription:
    "Każdy szablon strony VaraaAi ma rezerwację online, cennik usług, sklep, oferty z licznikiem czasu i czat. Zobacz, jak działa każda strona i do czego służy.",
  keyword: "strona internetowa z rezerwacją online",
  keywords: [
    "funkcje szablonu strony internetowej",
    "sklep internetowy dla małej firmy",
    "strona z ofertą i licznikiem czasu",
    "cennik usług na stronie internetowej",
    "strona internetowa salonu kosmetycznego na telefonie",
  ],
  excerpt: "Siedem stron w każdym szablonie: strona główna, usługi, oferty, sklep, rezerwacja, o nas i kontakt. Ten poradnik omawia każdą stronę, to, co widzą klienci, i miejsce, w którym nią zarządzasz.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("trang-chu-website-mau-flutter-lash", 1200, 750),
    alt: "Strona główna szablonu Flutter Lash Studio z dużym nagłówkiem, zdjęciem przedłużonych rzęs i różowym przyciskiem rezerwacji",
  },
  takeaways: [
    "Każdy szablon strony ma **7 stron**: stronę główną, Usługi, „Offers”, Sklep, Rezerwację, O nas i Kontakt.",
    "Klienci **rezerwują 24/7**: wybierają usługę, specjalistę, dzień i wolną godzinę. Nowe rezerwacje od razu pojawiają się w twoim panelu.",
    "**Sklep** ma koszyk i zamówienia, a **strona ofert** ceny promocyjne i licznik czasu.",
    "Strona sama dopasowuje się do telefonów, a przycisk **Zarezerwuj** zawsze pozostaje na dole ekranu.",
    "Każde słowo, zdjęcie i cenę edytujesz samodzielnie. Nie potrzebujesz webdesignera.",
  ],
  intro: [
    "Zanim wybiorą szablon, wielu właścicieli chce wiedzieć, co strona internetowa może dla nich zrobić poza przedstawieniem firmy. Ten poradnik wyjaśnia każdą z funkcji szablonu strony internetowej z rezerwacją online w VaraaAi: co widzą klienci, gdzie dotykają i gdzie trafiają ich zamówienia i rezerwacje, żeby można było się nimi zająć.",
    "Zrzuty ekranu pochodzą z szablonu Flutter Lash Studio, przykładowego studia rzęs w Hanoi. Szablony dla innych branż mają inne kolory, zdjęcia i usługi, ale strony i sposób ich używania są dokładnie takie same.",
  ],
  sections: [
    {
      id: "strona-glowna-pierwsze-wrazenie-i-droga-do-kazdej-strony",
      title: "Strona główna: pierwsze wrażenie i droga do każdej strony",
      blocks: [
        { p: "Na stronę główną klienci trafiają jako pierwszą, z Google, Facebooka albo z linku, który im wyślesz. U góry jest duży nagłówek, jedno zdanie wstępu, zdjęcie twojej firmy i dwa przyciski: **rezerwacja** i **zobacz wszystkie usługi**. Niżej są twoje godziny otwarcia i przyciski do Instagrama, TikToka i Facebooka." },
        { p: "W miarę przewijania klienci widzą wyróżnione grupy usług, zdjęcia wnętrza, zespół, opinie dotychczasowych klientów, bieżące oferty i mapę ze wskazówkami dojazdu. Pasek u góry prowadzi do wszystkich siedmiu stron, więc klienci się nie gubią." },
        { img: { ...img("website-mau-tren-dien-thoai", 540, 1169), alt: "Szablon strony Flutter Lash Studio na telefonie z nagłówkiem, przyciskiem rezerwacji rzęs i stałym przyciskiem Book na dole ekranu", caption: "Na telefonie przycisk Book zawsze jest na dole ekranu." } },
        { note: "Twój nagłówek powinien jasno mówić, co robisz i gdzie, na przykład „Naturalne przedłużanie rzęs w Cau Giay”. Taki wiersz pomaga klientom od razu zrozumieć ofertę, a Google dopasować twoją firmę do właściwych wyszukiwań.", kind: "tip", title: "Napisz nagłówek dla klientów i dla Google" },
      ],
    },
    {
      id: "strona-uslug-przejrzysty-cennik-z-przyciskiem-rezerwacji-prz",
      title: "Strona usług: przejrzysty cennik z przyciskiem rezerwacji przy każdej usłudze",
      blocks: [
        { p: "Strona Usługi porządkuje usługi w grupy, na przykład przedłużanie rzęs, lifting rzęs i brwi. Każda usługa ma zdjęcie, nazwę, jednozdaniowy opis, **czas trwania** i **cenę**. Przycisk **„Zarezerwuj”** obok od razu prowadzi klienta do wyboru godziny, z już wybraną usługą." },
        { img: { ...img("bang-dich-vu-kem-gia-website-mau"), alt: "Strona usług szablonu z grupą przedłużania rzęs, każda usługa ze zdjęciem, opisem, czasem trwania od 90 do 120 minut, ceną i przyciskiem Book", caption: "Każda usługa ma zdjęcie, opis, czas trwania, cenę i własny przycisk rezerwacji." } },
        { p: "Każda usługa może mieć od 2 do 5 zdjęć. Klienci dotykają usługi, żeby zobaczyć duże zdjęcia i przeczytać dłuższy opis. Ceny, czas trwania i zdjęcia zmieniasz, a usługi dodajesz lub usuwasz w zakładce **Usługi** w panelu. Zmiany pojawiają się na stronie zaraz po zapisaniu." },
      ],
    },
    {
      id: "rezerwacja-online-klienci-sami-wybieraja-termin-a-ty-przesta",
      title: "Rezerwacja online: klienci sami wybierają termin, a ty przestajesz odpisywać na wiadomości",
      blocks: [
        { p: "To najważniejsza funkcja. Na stronie **Rezerwacja** klienci przechodzą cztery kroki:" },
        {
          ol: [
            "Wybierają jedną lub kilka usług i w razie chęci dodają do wizyty usługi dodatkowe.",
            "Wybierają specjalistę albo zostawiają dowolną dostępną osobę.",
            "Wybierają dzień i wolną godzinę. Godziny już zajęte lub poza twoimi godzinami otwarcia się nie pojawiają.",
            "Wpisują imię i nazwisko, numer telefonu i notatkę, a potem potwierdzają. W zależności od ustawień klient płaci w salonie, przelewem albo zadatkiem online.",
          ],
        },
        { img: { ...img("dat-lich-online-tren-website-mau"), alt: "Strona rezerwacji szablonu z listą usług rzęs, cenami i czarnym przyciskiem Book przy każdej usłudze", caption: "Pierwszy krok strony rezerwacji: wybór usługi." } },
        { p: "Nowe rezerwacje od razu pojawiają się w twoim panelu i w aplikacji VaraaAi. Klienci dostają wiadomość z potwierdzeniem i przypomnienie przed wizytą, więc mniej osób zapomina. Jeśli chcą zmienić termin lub odwołać wizytę, robią to sami z linku w potwierdzeniu, w terminie, który ustawisz." },
        { note: "Strona pokazuje tylko wolne godziny wynikające z twoich godzin otwarcia i grafiku pracy każdej osoby z personelu. Wpisz poprawne godziny pracy, zanim wyślesz link klientom, bo ktoś może zarezerwować godzinę, gdy masz zamknięte.", kind: "warn", title: "Najpierw wpisz godziny pracy" },
        { p: "Ustawianie godzin pracy, przerw między klientami i zadatków opisuje poradnik o [rezerwacji online dla salonów](lesson:dat-lich-online)." },
      ],
    },
    {
      id: "sklep-z-produktami-sprzedawaj-wiecej-bez-osobnego-sklepu-int",
      title: "Sklep z produktami: sprzedawaj więcej bez osobnego sklepu internetowego",
      blocks: [
        { p: "Strona **Sklep** pokazuje produkty, które sprzedajesz: serum, olejki, zestawy do pielęgnacji w domu. Ma wyszukiwarkę, sortowanie, filtry według grup i etykietę **„On sale”**. Klienci dotykają ikony koszyka, żeby dodać produkt, a potem składają zamówienie i odbierają je osobiście." },
        { img: { ...img("cua-hang-san-pham-website-mau"), alt: "Strona sklepu szablonu z wyszukiwarką produktów, filtrami i trzema produktami do pielęgnacji rzęs z cenami i przyciskami koszyka", caption: "Sklep ma wyszukiwarkę, filtry i koszyk." } },
        { p: "Nowe zamówienia pojawiają się w **„Orders”** w panelu, z imieniem i nazwiskiem klienta, numerem telefonu i sposobem odbioru towaru. Dodawanie produktów i obsługę zamówień opisuje poradnik o [produktach i zamówieniach](lesson:san-pham-don-hang). Na stronie można też sprzedawać karty podarunkowe." },
      ],
    },
    {
      id: "strona-ofert-ceny-ograniczone-w-czasie-i-licznik-czasu",
      title: "Strona ofert: ceny ograniczone w czasie i licznik czasu",
      blocks: [
        { p: "Każda oferta to karta ze zdjęciem, rabatem procentowym, przekreśloną starą ceną, nową ceną i **licznikiem czasu** do końca oferty. Klienci dotykają oferty, żeby przeczytać warunki i od razu zarezerwować po cenie z oferty." },
        { img: { ...img("trang-uu-dai-website-mau"), alt: "Strona ofert szablonu z dwiema kartami: lifting rzęs ze zniżką 15 procent i rzęsy objętościowe ze zniżką 20 procent, ze starą ceną, nową ceną i odliczaniem", caption: "Oferty pokazują starą cenę, nową cenę i pozostały czas." } },
        { p: "Każda oferta ma własny link, który dobrze sprawdza się w reklamach na Facebooku albo przy wysyłaniu dotychczasowym klientom. Gdy oferta się kończy, sama znika ze strony, więc nie musisz pamiętać o jej wyłączeniu." },
      ],
    },
    {
      id: "o-nas-kontakt-opinie-i-czat",
      title: "O nas, kontakt, opinie i czat",
      blocks: [
        {
          ul: [
            "**O nas**: historia twojej firmy, zespół ze zdjęciem i specjalizacją każdej osoby oraz zdjęcia wnętrza.",
            "**Kontakt**: adres, mapa, godziny otwarcia, numer telefonu, który klienci mogą dotknąć, żeby zadzwonić, i twoje media społecznościowe.",
            "**Opinie**: klienci, którzy skorzystali z usługi, są zapraszani do wystawienia opinii, a opinie pokazują się na stronie głównej.",
            "**Przycisk czatu**: okrągły przycisk w prawym dolnym rogu. Klienci wysyłają pytania, a wiadomości trafiają do twojego panelu. Plan Pro dodaje czat z AI, który odpowiada na pytania o ceny i wolne godziny i rezerwuje za klientów, nawet gdy nie masz czasu.",
            "**Trzy języki**: klienci z zagranicy mogą przełączyć na angielski lub fiński.",
          ],
        },
        { p: "Strona jest też przygotowana dla Google: każda podstrona ma własny tytuł i opis, zdjęcia mają podpisy, a dane twojej firmy są zapisane tak, żeby Google mógł je odczytać. Nie musisz niczego dodatkowo instalować." },
      ],
    },
    {
      id: "gdzie-zarzadzasz-wszystkim",
      title: "Gdzie zarządzasz wszystkim",
      blocks: [
        { p: "Po zalogowaniu i otwarciu swojej strony u góry pojawia się pasek właściciela. Stamtąd możesz przejść do:" },
        {
          table: {
            head: ["Co chcesz zrobić", "Dokąd przejść"],
            rows: [
              ["Zmienić tekst i zdjęcia na stronie", "Przycisk „Edit website”, a potem dotknij dowolnego elementu ze złotym obrysem"],
              ["Zmienić układ strony głównej lub zestaw kolorów", "Panel, „Website design”"],
              ["Dodać usługi lub zmienić ceny", "Panel, Usługi"],
              ["Zobaczyć i uporządkować wizyty", "Panel, „Appointments” albo aplikacja VaraaAi"],
              ["Dodać produkty i obsługiwać zamówienia", "Panel, „Products” i „Orders”"],
              ["Utworzyć oferty", "Panel, „Offers”"],
            ],
          },
        },
        { p: "Jeśli nie masz jeszcze strony, poradnik o [darmowych szablonach stron](lesson:web-chon-mau) pokazuje, jak utworzyć ją w 5 minut. Zmianę układu i kolorów opisuje poradnik o [budowie strony salonu](lesson:website-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Sprawdź swoją stronę, zanim wyślesz link klientom",
    lead: "Zrób to raz po utworzeniu strony. Zajmie to około 10 minut.",
    steps: [
      { name: "Otwórz stronę główną w telefonie", text: "Sprawdź, czy nazwa firmy, nagłówek, zdjęcie w nagłówku i numer telefonu są twoje." },
      { name: "Sprawdź stronę Usługi", text: "Upewnij się, że ceny i czas trwania są poprawne, i usuń usługi, których nie oferujesz." },
      { name: "Zrób próbną rezerwację", text: "Zarezerwuj wizytę z innego telefonu, a potem sprawdź, czy pojawiła się w twoim panelu." },
      { name: "Przejrzyj Sklep i oferty", text: "Ukryj produkty i oferty z szablonu, których nie sprzedajesz." },
      { name: "Wyślij link klientom", text: "Wklej link na Facebooku, w Zalo i w Mapach Google oraz wydrukuj kod QR na recepcję." },
    ],
  },
  faq: [
    { q: "Czy klienci muszą pobierać aplikację, żeby zarezerwować?", a: "Nie. Klienci rezerwują bezpośrednio na stronie w przeglądarce telefonu. Wpisują tylko imię i nazwisko oraz numer telefonu." },
    { q: "Czy mogę wyłączyć stronę Sklep albo oferty?", a: "Tak. Jeśli nie sprzedajesz produktów, ukryj je wszystkie, a strona nie pokaże się w menu." },
    { q: "Czy klienci mogą płacić zadatek online?", a: "Tak, zależnie od ustawień płatności. To ty wybierasz, czy klienci płacą w salonie, przelewem, czy zadatkiem z góry." },
    { q: "Czy klienci z zagranicy mogą czytać stronę?", a: "Tak. Strona jest po wietnamsku, angielsku i fińsku, a klienci przełączają język przyciskiem u góry." },
    { q: "Czy dowiem się, gdy przyjdzie nowa rezerwacja?", a: "Tak. Nowe rezerwacje od razu pojawiają się w twoim panelu i w aplikacji VaraaAi, z powiadomieniem na telefonie, jeśli je włączysz." },
  ],
  related: ["web-chon-mau", "dat-lich-online", "san-pham-don-hang"],
};

export default article;

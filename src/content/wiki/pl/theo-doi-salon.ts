import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/theo-doi-salon/${name}.webp`;
const shot = (name: string) => `/wiki/theo-doi-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "obserwowac-salon-kosmetyczny",
  lesson: "theo-doi-salon",
  category: "booking",
  title: "Obserwować salon kosmetyczny w VaraaAi: oferty, nowe stylizacje w aktualnościach i zakup produktów salonu",
  metaTitle: "Obserwować salon: oferty, nowe stylizacje i produkty",
  metaDescription:
    "Jak obserwować salon w VaraaAi, żeby widzieć jego oferty i nowe stylizacje w Aktualnościach, i jak kupić jego produkty: torba, formy płatności i odbiór w salonie.",
  keyword: "obserwować salon kosmetyczny",
  keywords: [
    "oferty od mojego stałego salonu",
    "aktualności salonu beauty",
    "kupić produkty salonu online",
    "kupić oliwkę do skórek w salonie paznokci",
    "przestać obserwować salon",
    "odbiór produktów w salonie",
  ],
  excerpt: "Naciśnij „Obserwuj”, żeby oferty i nowe stylizacje twojego stałego salonu pojawiały się w „Aktualnościach”, i zamów jego kosmetyki do odbioru w salonie.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-xem-bang-tin-salon-tren-dien-thoai"),
    alt: "Młoda kobieta z długimi falowanymi włosami w kremowym swetrze siedzi na kanapie przy oknie i z uśmiechem patrzy w telefon",
  },
  takeaways: [
    "Przycisk **„Obserwuj”** jest na stronie salonu, pod „Book now”. Po naciśnięciu zmienia się na „Obserwujesz”.",
    "Nowe wpisy salonów, które obserwujesz, pojawiają się w twoich **„Aktualnościach”**: stuknij swoje imię u góry, żeby je otworzyć.",
    "Jeśli salon sprzedaje produkty, na jego stronie jest przycisk **„Products”**, który otwiera sklep salonu.",
    "Przy zamówieniu wybierasz jeden z trzech sposobów płatności: w salonie, przelewem bankowym lub po ustaleniu z salonem.",
    "Produkty **odbiera się w salonie**. Salon kontaktuje się z tobą, żeby ustalić termin.",
  ],
  intro: [
    "Gdy masz już ulubiony salon, chcesz wcześnie wiedzieć, że ma ofertę, nową stylizację albo nowość. W VaraaAi wystarczy jedno dotknięcie, żeby obserwować salon kosmetyczny: odtąd nowe wpisy salonu same pojawiają się w twoich aktualnościach.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Follow salons, your feed and the shop”. Dowiesz się, gdzie nacisnąć obserwuj, jak czytać swoje aktualności i jak zamówić kosmetyki pielęgnacyjne sprzedawane przez salon, od torby aż po odbiór w salonie.",
  ],
  sections: [
    {
      id: "po-co-obserwowac-salon",
      title: "Po co obserwować salon",
      blocks: [
        { p: "Obserwowanie do niczego cię nie zobowiązuje. Niczego za ciebie nie rezerwuje i nic nie kosztuje. Zmienia się tylko twoje „Aktualności”: to, co salon publikuje, trafia do ciebie, bez odwiedzania strony każdego salonu." },
        { p: "Pasuje do trzech rodzajów klientów:" },
        {
          ul: [
            "Osób ze **stałym salonem**, które nie chcą przegapić jego promocji.",
            "Osób **porównujących kilka salonów**, które chcą zobaczyć, co każdy publikuje, zanim wybiorą.",
            "Osób, które często **kupują kosmetyki pielęgnacyjne** w salonie i chcą wiedzieć, kiedy pojawi się coś nowego.",
          ],
        },
        { note: "Jeśli [zainstalujesz aplikację VaraaAi](lesson:cai-app) na telefonie, twoje aktualności są od razu w aplikacji. Otwierasz ją i widzisz oferty, nowe stylizacje i nowości z salonów, które obserwujesz.", kind: "tip", title: "Szybszy dostęp do aktualności" },
      ],
    },
    {
      id: "co-znajdziesz-w-aktualnosciach",
      title: "Co znajdziesz w aktualnościach",
      blocks: [
        { p: "Strona aktualności mówi, że pokazuje najnowsze wpisy salonów, które obserwujesz. U góry jest rząd z napisem „Salons you follow” z logo każdego salonu. Poniżej są wpisy, każdy z nazwą salonu i informacją, kiedy został opublikowany." },
        { p: "Wpisy zwykle należą do trzech rodzajów wymienionych w lekcji: oferty, nowe stylizacje i nowości salonu. Wpis z ofertą w filmie z lekcji ma etykietę „Offer”, krótki tekst i zdjęcie, a tuż pod nim przycisk „Book now”." },
        { img: { src: shot("salon-offer-post-in-feed"), alt: "Wpis z ofertą Lumi Beauty Paris w Aktualnościach zaznaczony na złoto, z tekstem o grudniowym rabacie na hybrydę, zdjęciem spa i przyciskiem Book now poniżej (widok angielski)", caption: "Wpis z ofertą salonu w „Aktualnościach” (widok angielski: „Feed”)." } },
        { p: "Ten przycisk „Book now” sprawia, że aktualności są przydatniejsze niż zwykły serwis informacyjny. Oferty salonów często mają ograniczony czas, a ty możesz zarezerwować w chwili, gdy ją przeczytasz, zamiast zostawić ją i zapomnieć. Kroki po jego naciśnięciu są takie same jak w poradniku o [rezerwacji wizyty w salonie online](lesson:dat-lich-online)." },
      ],
    },
    {
      id: "kupowanie-produktow-salonu-platnosc-i-odbior",
      title: "Kupowanie produktów salonu: płatność i odbiór",
      blocks: [
        { p: "Wiele salonów sprzedaje też kosmetyki pielęgnacyjne do użycia w domu między wizytami, na przykład oliwkę do skórek. W VaraaAi znajdziesz je w sklepie salonu, który otwiera przycisk „Products” na jego stronie. Zamawiasz online i odbierasz w salonie; nie ma etapu dostawy." },
        { p: "Przy zamówieniu wybierasz jeden z trzech sposobów płatności:" },
        {
          table: {
            head: ["Płatność", "Jak to działa", "Kiedy to dla ciebie"],
            rows: [
              ["Płatność w salonie", "Gotówką lub kartą przy odbiorze", "Wybierasz się do salonu wkrótce, na przykład w dniu wizyty"],
              ["Przelew bankowy", "Dane do przelewu dostajesz zaraz po zamówieniu", "Chcesz zapłacić z góry albo odbierze ktoś inny"],
              ["Rozmowa z salonem", "Ustalasz płatność z salonem na czacie", "Masz specjalną prośbę, którą trzeba najpierw uzgodnić"],
            ],
          },
        },
        { note: "Pole „Note for the seller” to miejsce, żeby napisać, kiedy planujesz odebrać zamówienie. W filmie z lekcji klientka pisze, że odbierze je w sobotę po południu. Taka notatka pomaga salonowi przygotować zamówienie i oszczędza dodatkowe pytanie.", kind: "tip", title: "Dopisz notatkę przy zamówieniu" },
        { p: "Po złożeniu zamówienia salon kontaktuje się z tobą, żeby je potwierdzić i ustalić odbiór. Zwykle najłatwiej odebrać je przy następnej wizycie kosmetycznej." },
      ],
    },
    {
      id: "typowe-sytuacje-przy-obserwowaniu-salonow-i-zamawianiu-produ",
      title: "Typowe sytuacje przy obserwowaniu salonów i zamawianiu produktów",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Chcesz przestać widzieć wpisy salonu", "Stuknij swoje imię u góry, otwórz „Obserwowane” i naciśnij „Unfollow” przy tym salonie"],
              ["Twoje aktualności są puste", "Nie obserwujesz jeszcze żadnego salonu albo obserwowane salony niczego nie opublikowały. Otwórz stronę salonu i naciśnij „Obserwuj”"],
              ["Nie masz pewności, czy już obserwujesz salon", "Otwórz jego stronę: „Obserwujesz” znaczy, że obserwujesz, „Obserwuj” znaczy, że nie"],
              ["Na stronie salonu nie ma przycisku „Products”", "Salon może nie mieć jeszcze sklepu z produktami w VaraaAi. Zapytaj salon, jeśli chcesz coś kupić"],
              ["Masz pytanie o produkt przed zakupem", "Użyj przycisku „Napisz do salonu” na stronie salonu"],
              ["Zamówienie jest złożone, ale nie wiesz, kiedy odebrać", "Poczekaj, aż salon skontaktuje się z tobą z terminem odbioru"],
            ],
          },
        },
        { p: "W sprawie składu, sposobu użycia produktu lub tego, który pasuje do twoich paznokci czy włosów, [napisz do salonu](lesson:chat-voi-salon) przed zamówieniem. Stylistka, która się tobą zajmuje, najlepiej wie, czego warto używać." },
      ],
    },
    {
      id: "obserwowanie-karta-lojalnosciowa-i-opinie-trzy-nawyki-staleg",
      title: "Obserwowanie, karta lojalnościowa i opinie: trzy nawyki stałego klienta",
      blocks: [
        { p: "Obserwowanie przynosi ci nowości salonu. Pozostałe dwa nawyki przynoszą nagrody i głos. Dzięki [karcie lojalnościowej](lesson:the-thanh-vien) każda wizyta daje punkt, a pełna karta daje rabat. Po każdej wizycie możesz [zostawić opinię](lesson:viet-danh-gia), żeby salon wiedział, co ci się podobało." },
        { note: "Salony otwierają sklep, potwierdzają zamówienia i powiadamiają klientów e-mailem z panelu. Zobacz lekcję [Sprzedaż produktów i obsługa zamówień](lesson:san-pham-don-hang).", kind: "info", title: "Prowadzisz salon?" },
      ],
    },
  ],
  howTo: {
    title: "Jak obserwować salon, czytać aktualności i kupować produkty",
    id: "jak-obserwowac-salon-czytac-aktualnosci-i-kupowac-produkty",
    after: "po-co-obserwowac-salon",
    lead: "Pierwsze cztery kroki to obserwowanie i czytanie aktualności. Ostatnie cztery są potrzebne tylko wtedy, gdy chcesz kupić produkty salonu.",
    steps: [
      {
        name: "Otwórz stronę salonu i naciśnij „Obserwuj”",
        text: "Znajdź salon na [stronie wyszukiwania](/search) i otwórz jego stronę. Przycisk „Obserwuj” z sercem jest tuż pod „Book now”. Wystarczy jedno naciśnięcie.",
        image: { src: shot("press-follow-on-salon-page"), alt: "Strona Lumi Beauty Paris w VaraaAi z przyciskiem Follow w kształcie serca zaznaczonym na złoto pod przyciskiem Book now (widok angielski)" },
      },
      {
        name: "Sprawdź, czy przycisk pokazuje teraz „Obserwujesz”",
        text: "Po naciśnięciu przycisk zmienia się na „Obserwujesz”. Gdy to widzisz, obserwujesz salon, a jego nowe wpisy będą odtąd pojawiać się w twoich aktualnościach.",
        image: { src: shot("button-changes-to-following"), alt: "Strona salonu po rozpoczęciu obserwowania, z przyciskiem Following zaznaczonym na złoto obok przycisku Products i nad Fanpage (widok angielski)" },
      },
      {
        name: "Otwórz swoje „Aktualności”",
        text: "Stuknij swoje imię u góry strony i wybierz „Aktualności”. Ta strona zbiera w jednym miejscu najnowsze wpisy wszystkich obserwowanych salonów.",
        image: { src: shot("open-feed-from-account-menu"), alt: "Strona Feed w VaraaAi z zaznaczonym przyciskiem konta, rzędem Salons you follow i pierwszym wpisem salonu poniżej (widok angielski)" },
      },
      {
        name: "Czytaj wpisy i rezerwuj tuż pod nimi",
        text: "Przewijaj oferty, nowe stylizacje i nowości. Gdy zobaczysz ofertę, która ci odpowiada, naciśnij „Book now” pod wpisem, żeby zarezerwować od razu, bez wracania na stronę salonu.",
        image: { src: shot("book-now-under-feed-post"), alt: "Wpis salonu w Aktualnościach z fioletowym przyciskiem Book now zaznaczonym na złoto nad przyciskami Like, Comment i Share (widok angielski)" },
      },
      {
        name: "Na stronie salonu naciśnij „Products”",
        text: "Żeby kupić kosmetyki pielęgnacyjne, otwórz stronę salonu i naciśnij „Products”. Otworzy się sklep salonu ze zdjęciem, nazwą i ceną każdego produktu.",
        image: { src: shot("press-products-salon-shop"), alt: "Strona Lumi Beauty Paris z przyciskiem Products zaznaczonym na złoto obok przycisku Following (widok angielski)" },
      },
      {
        name: "Stuknij ikonę torby przy tym, co chcesz",
        text: "Każdy produkt ma ikonę torby na zdjęciu. Stuknij ją, żeby dodać produkt do torby. Gdy masz wszystko, stuknij torbę na dole ekranu, żeby ją przejrzeć.",
        image: { src: shot("tap-bag-icon-on-product"), alt: "Sklep salonu z zaznaczoną oliwką do skórek Lumi 15 ml za 18 € i ikoną torby w rogu zdjęcia produktu (widok angielski)" },
      },
      {
        name: "Naciśnij „Continue to checkout” i wybierz sposób płatności",
        text: "W torbie naciśnij „Continue to checkout”. Wybierz jeden z trzech sposobów płatności: zapłata w salonie przy odbiorze, przelew bankowy albo rozmowa z salonem na czacie. W razie potrzeby dopisz „Note for the seller”.",
        image: { src: shot("choose-how-to-pay-for-order"), alt: "Ekran finalizacji zamówienia z trzema sposobami płatności zaznaczonymi na złoto: Pay at the salon, Bank transfer i Talk to the salon (widok angielski)" },
      },
      {
        name: "Naciśnij „Place order”",
        text: "Sprawdź zamówienie i naciśnij „Place order”. Ekran pokazuje „Order placed!” z podsumowaniem i sumą. Salon skontaktuje się z tobą, żeby ustalić odbiór.",
        image: { src: shot("order-placed-collect-at-salon"), alt: "Ekran Order placed zaznaczony na złoto, z informacją, że salon skontaktuje się, żeby potwierdzić i ustalić odbiór, oraz z zamówieniem i sumą (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Co daje obserwowanie salonu w VaraaAi?",
      a: "Nowe wpisy salonu pojawiają się w twoich „Aktualnościach”, w tym oferty, nowe stylizacje i nowości. Wiesz, że twój stały salon ma promocję, od razu, bez odwiedzania jego strony.",
    },
    {
      q: "Gdzie jest przycisk „Obserwuj”?",
      a: "Na stronie salonu, tuż pod „Book now”. Po naciśnięciu przycisk zmienia się na „Obserwujesz”.",
    },
    {
      q: "Jak przestać obserwować salon?",
      a: "Stuknij swoje imię u góry, otwórz „Obserwowane” i naciśnij „Unfollow” przy salonie, którego wpisów nie chcesz już widzieć.",
    },
    {
      q: "Gdzie odebrać produkty kupione w sklepie salonu?",
      a: "W salonie. Zamawiasz online, a salon kontaktuje się z tobą, żeby ustalić termin odbioru.",
    },
    {
      q: "Jak zapłacić za produkty z salonu?",
      a: "Są trzy sposoby: zapłata w salonie przy odbiorze, przelew bankowy albo ustalenie płatności z salonem na czacie. Wybierasz ten, który jest najwygodniejszy przy finalizacji zamówienia.",
    },
    {
      q: "Czy obserwowanie salonu coś kosztuje albo automatycznie rezerwuje wizyty?",
      a: "Nie. VaraaAi jest bezpłatne dla klientów, a obserwowanie tylko dodaje wpisy salonu do twoich aktualności. Wizyta powstaje dopiero wtedy, gdy samodzielnie ją zarezerwujesz i potwierdzisz.",
    },
  ],
  related: ["the-thanh-vien", "the-qua-tang", "hoa-don", "chat-voi-salon"],
};

export default article;

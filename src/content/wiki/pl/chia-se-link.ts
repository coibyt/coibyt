import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chia-se-link/${name}.webp`;
const shot = (name: string) => `/wiki/chia-se-link/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "link-do-rezerwacji-salonu",
  lesson: "chia-se-link",
  category: "marketing",
  title: "Link do rezerwacji salonu: jak znaleźć link, kod QR i kod osadzania, żeby klienci rezerwowali z każdego miejsca",
  metaTitle: "Link do rezerwacji salonu: kod QR i kod osadzania",
  metaDescription:
    "Gdzie w VaraaAi znaleźć link do rezerwacji salonu, jak wkleić go na Facebooku i w Instagramie, pobrać kod QR i osadzić rezerwację na własnej stronie.",
  keyword: "link do rezerwacji",
  keywords: [
    "link do rezerwacji w bio na Instagramie",
    "link do rezerwacji na stronie salonu na Facebooku",
    "link do rezerwacji online do salonu paznokci",
    "kod QR do salonu",
    "jak osadzić rezerwację na własnej stronie",
    "przycisk rezerwacji na stronie salonu",
    "publiczna strona rezerwacji",
  ],
  excerpt: "Jedna strona rezerwacji i trzy sposoby, by dotrzeć do klientów: skopiuj link do mediów społecznościowych i wiadomości, pobierz kod QR do druku, weź kod osadzania na swoją stronę.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-mo-link-dat-lich-tren-dien-thoai"),
    alt: "Blondynka w fioletowym szaliku siedzi przy oknie kawiarni z filiżanką kawy i patrzy w telefon",
  },
  takeaways: [
    "Link do rezerwacji znajdziesz **na górze strony „Ustawienia”**, w polu „Public booking page”.",
    "Dotknij **ikony kopiowania**, żeby skopiować link, a potem wklej go na stronie salonu na Facebooku, w opisie profilu na Instagramie albo w wiadomości do klienta.",
    "Dotknij **ikony QR**, żeby pobrać kod QR salonu na wizytówki, ulotki albo na ladę.",
    "Jeśli masz własną stronę internetową, użyj „Kopiuj link”, żeby umieścić link pod przyciskiem, albo **„Pobierz kod osadzania”**, żeby klienci rezerwowali wprost na twojej stronie.",
    "Zanim cokolwiek udostępnisz, naciśnij „View page”, żeby zobaczyć stronę salonu dokładnie tak, jak widzą ją klienci.",
  ],
  intro: [
    "Link do rezerwacji salonu przydaje się dopiero wtedy, gdy klienci na niego trafią. Możesz mieć wpisane wszystkie usługi, ceny i godziny otwarcia, ale jeśli link siedzi schowany w panelu, klienci dalej piszą z pytaniem, czy jest wolny termin na jutro.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Share your booking link”. Dowiesz się, gdzie jest link, jak pobrać kod QR, jak dodać rezerwację do własnej strony internetowej i gdzie umieścić każdą z tych rzeczy, żeby klienci naprawdę je zobaczyli.",
  ],
  sections: [
    {
      id: "dlaczego-link-do-rezerwacji-powinien-byc-wszedzie-gdzie-zagl",
      title: "Dlaczego link do rezerwacji powinien być wszędzie, gdzie zaglądają klienci",
      blocks: [
        { p: "Klienci nie szukają strony rezerwacji. Przeglądają Instagram i widzą stylizację paznokci, która im się podoba, albo są na stronie salonu na Facebooku i sprawdzają godziny otwarcia. Chęć rezerwacji pojawia się właśnie tam i szybko mija, jeśli trzeba wyjść z tego miejsca i szukać numeru telefonu." },
        { p: "Reguła z lekcji jest więc prosta: im więcej miejsc, w których pojawia się twój link, tym łatwiej klientom rezerwować. Każde miejsce, w którym widać twój salon, od Facebooka i Instagramu przez Google i własną stronę po ladę, powinno prowadzić prosto do strony rezerwacji." },
        { p: "Nic z tego nie kosztuje. VaraaAi jest darmowe dla właścicieli salonów i dla klientów, a wszystko, czego potrzebujesz, jest już na stronie „Ustawienia”." },
      ],
    },
    {
      id: "link-do-rezerwacji-kod-qr-salonu-czy-kod-osadzania-czego-uzy",
      title: "Link do rezerwacji, kod QR salonu czy kod osadzania: czego użyć i gdzie",
      blocks: [
        { p: "Wszystkie cztery poniższe narzędzia prowadzą do tej samej strony rezerwacji. Różnią się tylko tym, gdzie je umieszczasz:" },
        {
          table: {
            head: ["Narzędzie", "Gdzie je znaleźć", "Gdzie go użyć"],
            rows: [
              ["Link do rezerwacji", "Ikona kopiowania pod „Public booking page”", "Strona salonu na Facebooku, opis profilu na Instagramie, wiadomości do klientów"],
              ["Kod QR", "Ikona QR tuż obok", "Wizytówki, ulotki, lada"],
              ["Link na twoją stronę internetową", "„Kopiuj link” w sekcji „Website & booking widget”", "Pod przyciskiem na własnej stronie internetowej"],
              ["Kod osadzania", "„Pobierz kod osadzania” w tej samej sekcji", "Wklejony na twoją stronę, żeby klienci rezerwowali właśnie tam"],
            ],
          },
        },
        { p: "Link jest do miejsc, w których klienci mogą w coś kliknąć. Kod QR jest do wszystkiego, co drukowane, gdzie nikt niczego nie dotknie, a ludzie po prostu kierują na kod aparat telefonu. Dwa ostatnie mają znaczenie dopiero wtedy, gdy masz własną stronę internetową." },
      ],
    },
    {
      id: "najpierw-sprawdz-publiczna-strone-rezerwacji-oczami-klienta",
      title: "Najpierw sprawdź publiczną stronę rezerwacji oczami klienta",
      blocks: [
        { p: "Przycisk „View page” otwiera stronę salonu dokładnie tak, jak widzą ją klienci. Naciśnij go, zanim gdziekolwiek wyślesz link, i spójrz na stronę oczami kogoś, kto nigdy nie był w twoim salonie." },
        { img: { src: shot("salon-page-as-customers-see-it"), alt: "Publiczna strona salonu na tablecie z nazwą, oceną 5,0 gwiazdki, adresem, numerem telefonu, krótkim opisem i przyciskami Book now oraz Chat with salon", caption: "Strona salonu, którą klienci widzą po otwarciu twojego linku: nazwa, adres, opis i przycisk „Zarezerwuj teraz”." } },
        {
          ul: [
            "**Nazwa, adres i numer telefonu** są poprawne. Jeśli nie, popraw je w [profilu salonu](lesson:ho-so-salon).",
            "**Usługi i ceny** są kompletne i prawidłowe. Zobacz poradnik o [dodawaniu usług i cen](lesson:dich-vu).",
            "**Godziny otwarcia** zgadzają się z rzeczywistością, bo klienci mogą rezerwować tylko w twoich [godzinach otwarcia](lesson:gio-mo-cua).",
          ],
        },
        { p: "Udostępnianie na wpół gotowej strony marnuje wysiłek. Klient klika, widzi pustkę i rzadko kliknie ponownie następnym razem." },
      ],
    },
    {
      id: "jak-dodac-link-do-rezerwacji-na-facebooku-w-opisie-profilu-n",
      title: "Jak dodać link do rezerwacji na Facebooku, w opisie profilu na Instagramie i w wiadomościach",
      blocks: [
        { p: "Lekcja wymienia na początek trzy miejsca na link: stronę salonu na Facebooku, opis profilu na Instagramie i wiadomości wysyłane wprost do klientów." },
        {
          ul: [
            "**Strona na Facebooku:** wstaw link w informacjach o stronie i powtarzaj go w postach o nowych stylizacjach albo promocjach.",
            "**Opis profilu na Instagramie:** tu zaglądają klienci, gdy po zobaczeniu zdjęcia, które im się spodobało, otwierają twój profil.",
            "**Wiadomości:** gdy klient pyta, czy jest wolny termin, wyślij link zamiast wymieniać godziny. Sam zobaczy, co jest wolne, i wybierze godzinę.",
          ],
        },
        { img: { src: shot("copy-booking-link-on-overview"), alt: "Strona Przegląd w panelu salonu z przyciskiem Copy booking link obwiedzionym złotą ramką, obok View salon page, Open calendar i Wiadomości", caption: "Na stronie „Przegląd” jest też przycisk „Copy booking link”, który przydaje się, gdy trzeba szybko wysłać link." } },
        { note: "Kiedy odpisujesz klientowi, nie musisz wchodzić w „Ustawienia”. Otwórz „Przegląd”, naciśnij „Copy booking link” i wklej link do rozmowy.", kind: "tip", title: "Wyślij go szybko" },
      ],
    },
    {
      id: "kod-qr-salonu-do-rezerwacji-gdzie-go-wydrukowac",
      title: "Kod QR salonu do rezerwacji: gdzie go wydrukować",
      blocks: [
        { p: "Zeskanowanie kodu QR otwiera od razu twoją stronę rezerwacji. Lekcja podpowiada trzy miejsca do wydruku: wizytówki, ulotki i lada. Klientka lub klient, którzy właśnie skończyli zabieg i stoją przy ladzie, żeby zapłacić, są w najlepszym momencie, żeby zarezerwować kolejną wizytę." },
        { p: "Kod QR pobrany z „Ustawień” dobrze sprawdza się na wizytówkach i ulotkach, do których masz już projekt. Jeśli chcesz mieć gotowy plakat z nagłówkiem „Scan to book” bez projektowania czegokolwiek, zajrzyj do poradnika o [plakacie z kodem QR do rezerwacji](lesson:poster-qr). Narzędzie do [wielojęzycznego cennika](lesson:bang-gia) potrafi też dodać twój kod QR do rezerwacji na cenniku." },
      ],
    },
    {
      id: "osadz-strone-rezerwacji-na-wlasnej-stronie-internetowej-albo",
      title: "Osadź stronę rezerwacji na własnej stronie internetowej albo dodaj przycisk rezerwacji",
      blocks: [
        { p: "Sekcja „Website & booking widget” jest niżej na stronie „Ustawienia”. W jej polu „Osadź stronę rezerwacji” są dwa przyciski, które odpowiadają dwóm różnym podejściom:" },
        { img: { src: shot("website-and-booking-widget-section"), alt: "Sekcja Website and booking widget z polem Osadź stronę rezerwacji obwiedzionym złotą ramką, adresem osadzania i przyciskami Zobacz stronę, Kopiuj link i Pobierz kod osadzania" } },
        {
          ul: [
            "**„Kopiuj link”:** dostajesz adres, który możesz umieścić pod przyciskiem na swojej stronie, na przykład pod przyciskiem „Zarezerwuj”. Klienci, którzy go naciskają, trafiają na twoją stronę rezerwacji.",
            "**„Pobierz kod osadzania”:** dostajesz fragment kodu. Wklej go na swoją stronę, a strona rezerwacji pojawi się dokładnie tam, więc klienci rezerwują bez opuszczania twojej witryny.",
          ],
        },
        { p: "Jeśli twoją stronę zrobił ktoś inny, skopiuj link albo kod i wyślij mu. Jeśli nie masz jeszcze strony internetowej, zajrzyj do poradnika o [własnej stronie internetowej salonu](lesson:website-salon)." },
        { p: "Gdy link jest już w twoich kanałach, [sprawdzenie salonu online](/salon-check) pokaże, jak salon wygląda na twojej stronie, w Google, na Facebooku i na Instagramie." },
      ],
    },
  ],
  howTo: {
    title: "Jak znaleźć i udostępnić link do rezerwacji salonu w VaraaAi",
    id: "jak-znalezc-i-udostepnic-link-do-rezerwacji-salonu-w-varaaai",
    after: "link-do-rezerwacji-kod-qr-salonu-czy-kod-osadzania-czego-uzy",
    lead: "Pierwszych pięć kroków dotyczy każdego salonu. Dwa ostatnie są potrzebne tylko wtedy, gdy masz własną stronę internetową.",
    steps: [
      {
        name: "Otwórz „Ustawienia” i znajdź „Public booking page”",
        text: "W panelu otwórz „Ustawienia”. Na samej górze, pod nazwą salonu, jest pole „Public booking page” z adresem twojego salonu i trzema przyciskami pod spodem.",
        image: { src: shot("public-booking-page-in-settings"), alt: "Góra strony Ustawienia z nazwą salonu i polem Public booking page z adresem rezerwacji salonu obwiedzionym złotą ramką" },
      },
      {
        name: "Dotknij ikony kopiowania, żeby skopiować link",
        text: "Dotknij ikony kopiowania, czyli pierwszego przycisku od lewej. Link do rezerwacji zostanie skopiowany na twój telefon lub komputer i będzie gotowy do wklejenia.",
        image: { src: shot("copy-icon-booking-link"), alt: "Ikona kopiowania pod adresem Public booking page obwiedziona złotą ramką, a obok ikona QR i przycisk View page" },
      },
      {
        name: "Wklej link na Facebooku, w Instagramie albo w wiadomości",
        text: "Otwórz stronę salonu na Facebooku, opis profilu na Instagramie albo rozmowę z klientem i wklej link. Po wklejeniu kliknij w niego raz, żeby się upewnić, że otwiera stronę twojego salonu.",
      },
      {
        name: "Dotknij ikony QR, żeby pobrać kod QR",
        text: "Dotknij ikony QR obok, żeby pobrać kod QR salonu. Użyj pliku do wydruku na wizytówkach i ulotkach albo wydrukuj go na ladę.",
        image: { src: shot("qr-code-icon-download"), alt: "Ikona QR między ikoną kopiowania a przyciskiem View page obwiedziona złotą ramką w polu Public booking page" },
      },
      {
        name: "Naciśnij „View page”",
        text: "Naciśnij „View page”, żeby zobaczyć stronę salonu tak, jak widzą ją klienci. Sprawdź nazwę, adres, usługi i przycisk rezerwacji, zanim zaczniesz szerzej promować link.",
        image: { src: shot("view-page-button"), alt: "Złoty przycisk View page obwiedziony złotą ramką w polu Public booking page na górze strony Ustawienia salonu" },
      },
      {
        name: "Przy własnej stronie internetowej: naciśnij „Kopiuj link”",
        text: "Przewiń w dół do „Website & booking widget”. Naciśnij „Kopiuj link” i umieść ten adres pod przyciskiem na swojej stronie internetowej.",
        image: { src: shot("copy-link-for-website-button"), alt: "Pole Osadź stronę rezerwacji z przyciskiem Kopiuj link obwiedzionym złotą ramką i czarnym przyciskiem Pobierz kod osadzania pod nim" },
      },
      {
        name: "Albo naciśnij „Pobierz kod osadzania”",
        text: "Jeśli chcesz, żeby klienci rezerwowali wprost na twojej stronie internetowej, naciśnij „Pobierz kod osadzania” i wklej kod na swoją stronę. Strona rezerwacji pojawi się dokładnie tam, gdzie go wkleisz.",
        image: { src: shot("get-embed-code-button"), alt: "Czarny przycisk Pobierz kod osadzania obwiedziony złotą ramką w polu Osadź stronę rezerwacji w sekcji Website and booking widget" },
      },
    ],
  },
  faq: [
    {
      q: "Gdzie znajdę publiczny link do rezerwacji mojego salonu?",
      a: "Na górze strony „Ustawienia”, w polu „Public booking page”. W tym polu są ikona kopiowania, ikona QR i przycisk „View page”. Strona „Przegląd” ma też przycisk „Copy booking link”.",
    },
    {
      q: "Gdzie umieścić link do rezerwacji salonu?",
      a: "Zacznij od strony salonu na Facebooku, opisu profilu na Instagramie i wiadomości do klientów. Jeśli masz stronę internetową, dodaj go także pod przyciskiem na niej. Im więcej miejsc, w których pojawia się link, tym łatwiej klientom rezerwować.",
    },
    {
      q: "Do czego służy kod QR salonu?",
      a: "Do wydrukowania na wizytówkach i ulotkach albo do postawienia na ladzie. Klient skanuje go telefonem, a twoja strona rezerwacji otwiera się od razu, bez wpisywania adresu.",
    },
    {
      q: "Jak klienci mogą rezerwować wprost na mojej stronie internetowej?",
      a: "W „Ustawieniach” przewiń w dół do „Website & booking widget” i naciśnij „Pobierz kod osadzania”. Wklej ten kod na swoją stronę, a strona rezerwacji pojawi się dokładnie tam.",
    },
    {
      q: "Czym różni się „Kopiuj link” od „Pobierz kod osadzania”?",
      a: "„Kopiuj link” daje adres, który umieszcza się pod przyciskiem na swojej stronie, a klienci, którzy go naciskają, trafiają na twoją stronę rezerwacji. „Pobierz kod osadzania” daje kod do wklejenia na stronę, dzięki czemu klienci rezerwują na twojej własnej stronie.",
    },
    {
      q: "Jak zobaczyć stronę salonu tak, jak widzą ją klienci?",
      a: "Naciśnij „View page” w polu „Public booking page” na górze „Ustawień”. Strona salonu otworzy się dokładnie tak, jak widzą ją klienci po dotknięciu twojego linku.",
    },
  ],
  related: ["poster-qr", "bang-gia", "website-salon", "kiem-tra-salon"],
};

export default article;

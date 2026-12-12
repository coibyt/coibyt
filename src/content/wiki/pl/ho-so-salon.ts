import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ho-so-salon/${name}.webp`;
const shot = (name: string) => `/wiki/ho-so-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "opis-salonu-kosmetycznego",
  lesson: "ho-so-salon",
  category: "salon",
  title: "Opis salonu kosmetycznego i profil firmy: jak uzupełnić opis, logo i zdjęcie w tle, żeby klienci rezerwowali z zaufaniem",
  metaTitle: "Opis salonu kosmetycznego, logo i zdjęcie w tle: profil 85%",
  metaDescription:
    "Jak uzupełnić profil salonu w VaraaAi: przeczytaj kartę kompletności, napisz opis od 80 znaków, dodaj zdjęcie w tle, logo i linki społecznościowe.",
  keyword: "opis salonu kosmetycznego",
  keywords: [
    "krótki opis salonu kosmetycznego",
    "zdjęcie w tle i logo salonu",
    "kompletność profilu salonu",
    "przykładowy opis salonu paznokci",
    "jak odblokować karty lojalnościowe w VaraaAi",
    "dane kontaktowe salonu na stronie rezerwacji",
  ],
  excerpt: "Karta „Profile completeness” wymienia wszystko, czego brakuje. Napisz opis, dodaj zdjęcie w tle i logo oraz kontakty, a profil przekroczy 85%.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-salon-cam-may-tinh-bang-trong-tiem"),
    alt: "Kobieta z kręconymi włosami w śliwkowej jedwabnej bluzce trzyma tablet i uśmiecha się przy marmurowej ladzie w eleganckim salonie",
  },
  takeaways: [
    "Karta **„Profile completeness”** na górze „Ustawienia” pokazuje twój procent i to, czego jeszcze brakuje.",
    "Profil na poziomie **85%** odblokowuje „Karty lojalnościowe” i „Marketing”.",
    "„Krótki opis” powinien mieć co najmniej **80 znaków**, bo opis salonu liczy się do kompletności.",
    "Zdjęcie w tle to pierwsze, co klienci widzą na twojej stronie rezerwacji, więc użyj prawdziwego, dobrze oświetlonego zdjęcia salonu.",
    "Przycisk „Add” przy każdym brakującym elemencie prowadzi prosto do właściwego pola, więc nie musisz niczego szukać.",
  ],
  intro: [
    "Kompletny profil salonu kosmetycznego, z dobrym opisem, w internecie robi to, co szyld i recepcjonistka. Klient, który nigdy u ciebie nie był, patrzy na zdjęcie w tle, czyta kilka zdań opisu, sprawdza adres i decyduje, czy się umówić. Pusty profil bez zdjęcia i opisu daje mu mało powodów, żeby powierzyć ci swój termin.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Salon profile, logo and cover photo”. Nauczysz się czytać kartę „Profile completeness”, wypełniać każdą część „Ustawienia” i podnosić profil powyżej 85%, żeby odblokować narzędzia, które sprowadzają klientów z powrotem.",
  ],
  sections: [
    {
      id: "co-kompletny-profil-salonu-daje-twojej-firmie",
      title: "Co kompletny profil salonu daje twojej firmie",
      blocks: [
        { p: "Powód VaraaAi podaje na samej karcie: „A complete profile stands out on the search map and makes customers more confident to book.” Jedno łączy się z drugim. Klient szukający salonu paznokci lub fryzjerskiego blisko domu widzi kilka wyników naraz, a salon z wyraźnym zdjęciem w tle i konkretnym opisem dostaje pierwsze stuknięcie." },
        { p: "Jest też powód praktyczny. Gdy profil osiągnie 85%, w panelu odblokowują się „Karty lojalnościowe” i „Marketing”. To narzędzia, które sprowadzają dawnych klientów z powrotem, takie jak [karta lojalnościowa dla stałych klientów](lesson:the-tich-diem). Poniżej tego progu nie możesz ich jeszcze używać." },
        { img: { src: shot("profile-completeness-card-92-percent"), alt: "Karta Profile completeness na poziomie 92 procent z linią Loyalty cards & Marketing unlocked i listą elementów poniżej (widok angielski)", caption: "Karta znajduje się na górze „Ustawienia”. Procent rośnie, gdy wypełniasz kolejne elementy." } },
      ],
    },
    {
      id: "co-liczy-procent-kompletnosci-profilu",
      title: "Co liczy procent kompletności profilu",
      blocks: [
        { p: "Karta ma dwie grupy. U góry, pod linią taką jak „1 items left to complete”, są brakujące elementy, każdy z przyciskiem „Add” po prawej. Pod nimi są elementy już gotowe, każdy z zielonym znaczkiem. W filmie lekcji karta wymienia te elementy:" },
        {
          table: {
            head: ["Element na karcie", "Gdzie go wypełniasz"],
            rows: [
              ["Salon logo, Cover photo", "„Ustawienia”, przyciski „Prześlij logo” i „Prześlij zdjęcie w tle”"],
              ["Description (80+ characters)", "Pole „Krótki opis” w części „Informacje o salonie”"],
              ["Address and map location, Service categories", "Część „Informacje o salonie”"],
              ["Contact phone, Website or social media", "Część „Kontakt i linki społecznościowe”"],
              ["Opening hours", "Sekcja „Godziny otwarcia” w panelu"],
              ["At least 1 service, At least 1 staff member", "Sekcje usług i personelu w panelu"],
              ["Cancellation policy, Bank account, Invoicing details", "„Ustawienia”, w częściach „Booking & policies” i „Payments & invoices”"],
            ],
          },
        },
        { p: "Jak widać w tabeli, profil to coś więcej niż zdjęcia i tekst. Karta liczy też pracę wykonaną gdzie indziej, na przykład [dodawanie usług](lesson:dich-vu), [ustawianie godzin otwarcia](lesson:gio-mo-cua) czy [pisanie polityki anulowania](lesson:thanh-toan-chinh-sach). Jeśli przechodzisz lekcje pierwszego kursu po kolei, procent rośnie sam." },
      ],
    },
    {
      id: "jak-napisac-krotki-opis-salonu-z-ktorego-klienci-chca-rezerw",
      title: "Jak napisać krótki opis salonu, z którego klienci chcą rezerwować",
      blocks: [
        { p: "„Krótki opis” pojawia się pod nazwą salonu na twojej publicznej stronie, więc to pierwszy tekst o tobie, który czyta klient. Lekcja prosi o co najmniej 80 znaków. To minimum, żeby element się liczył, a nie idealna długość." },
        { p: "Dobry opis odpowiada na pytania, które klient już sobie zadaje: w czym salon się specjalizuje, gdzie się znajduje i dlaczego wybrać go zamiast tego obok. Pisz go z prawdziwymi szczegółami własnego salonu." },
        {
          ul: [
            "**Warto napisać:** swoje najmocniejsze usługi, okolicę, języki, którymi mówi zespół, i czy przyjmujesz tylko na wizyty, czy także bez rezerwacji.",
            "**Warto unikać:** zdań, które mógłby napisać każdy salon, jak „najwyższa jakość w uczciwych cenach”. Klient nie dowiaduje się z nich niczego nowego o tobie.",
          ],
        },
        { note: "Na przykład: „Mała pracownia paznokci niedaleko dworca centralnego, specjalizująca się w lakierze hybrydowym i przedłużaniu paznokci na formach. Tylko na wizyty, mówimy po angielsku i hiszpańsku.” Dwa takie zdania przekraczają 80 znaków i dają klientowi powód, żeby zajrzeć na listę usług.", kind: "tip", title: "Wzór do dopasowania do twojego salonu" },
      ],
    },
    {
      id: "wybor-zdjecia-w-tle-i-logo-salonu",
      title: "Wybór zdjęcia w tle i logo salonu",
      blocks: [
        { p: "W „Ustawienia” krótka linia pod każdym elementem mówi, gdzie obraz jest używany. Zdjęcie w tle jest „wyświetlane na górze strony twojej firmy i w wynikach wyszukiwania”. Logo to „kwadratowy obraz używany jako awatar twojej firmy”." },
        { p: "Ponieważ zdjęcie w tle pojawia się też w wynikach wyszukiwania, konkuruje bezpośrednio ze zdjęciami innych salonów. Dobrze oświetlone, uporządkowane zdjęcie twojego prawdziwego salonu przekonuje bardziej niż zdjęcie ze zbiorów, bo klienci po przyjściu widzą to samo wnętrze. Na logo wybierz prosty znak, który nadal da się rozpoznać po zmniejszeniu do małego kwadratu." },
        { note: "Jeśli nie masz jeszcze zdjęcia, które ci się podoba, zrób je zaraz po posprzątaniu salonu, za dnia, i prześlij je najpierw. Możesz je w każdej chwili wymienić tym samym przyciskiem „Prześlij zdjęcie w tle”.", kind: "tip", title: "Nie masz jeszcze dobrego zdjęcia" },
      ],
    },
    {
      id: "dane-kontaktowe-salonu-i-linki-do-mediow-spolecznosciowych",
      title: "Dane kontaktowe salonu i linki do mediów społecznościowych",
      blocks: [
        { p: "Część „Kontakt i linki społecznościowe” jest „widoczna na twojej publicznej stronie, aby klienci mogli się z Tobą bezpośrednio skontaktować”. Lekcja omawia te pola: numer telefonu, e-mail, strona internetowa, Facebook, Instagram i TikTok." },
        { img: { src: shot("facebook-instagram-tiktok-links"), alt: "Pola Facebook, Instagram i TikTok w części Contact & social links w ustawieniach obwiedzione złotą ramką (widok angielski)", caption: "Wklej do każdego pola pełny adres własnej strony salonu. Im więcej wypełnisz, tym łatwiej cię znaleźć." } },
        { p: "Wypełniaj tylko kanały, z których salon naprawdę korzysta. Konto na Instagramie ze świeżymi zdjęciami paznokci lub fryzur pokazuje klientom, co potrafi twój zespół. Link do strony zostawionej pustej na miesiące daje odwrotne wrażenie. Numer telefonu powinien być takim, pod którym ktoś odbiera w godzinach otwarcia." },
      ],
    },
    {
      id: "gdy-profil-przekroczy-85",
      title: "Gdy profil przekroczy 85%",
      blocks: [
        { p: "Wróć na górę „Ustawienia”, żeby zobaczyć nową liczbę na karcie. Jeśli któryś element nadal ma przycisk „Add”, naciśnij go i dokończ także to. Powyżej 85% karta pokazuje „Loyalty cards & Marketing unlocked”." },
        { p: "Strona salonu ma teraz zdjęcia i słowa, których potrzebuje, żeby być pokazywana dalej. Rozsądnym następnym krokiem jest [udostępnienie linku do rezerwacji](lesson:chia-se-link) w kanałach, które właśnie dodano, albo [zrobienie plakatu z kodem QR](lesson:poster-qr) dla salonu." },
      ],
    },
  ],
  howTo: {
    title: "Jak uzupełnić profil salonu w VaraaAi krok po kroku",
    id: "jak-uzupelnic-profil-salonu-w-varaaai-krok-po-kroku",
    after: "co-liczy-procent-kompletnosci-profilu",
    lead: "Wszystko poniżej dzieje się w „Ustawienia” w panelu. Możesz to zrobić na telefonie albo na komputerze.",
    steps: [
      {
        name: "Otwórz „Ustawienia” i przeczytaj kartę kompletności",
        text: "Wejdź w „Ustawienia”. Karta „Profile completeness” na górze pokazuje procent, który osiągnął twój profil, i brakujące elementy. Najpierw przeczytaj listę, żeby wiedzieć, czy potrzebujesz przygotowanych zdjęć czy tekstu.",
      },
      {
        name: "Naciśnij „Add” przy brakującym elemencie",
        text: "Każdy brakujący element ma po prawej przycisk „Add”. Naciśnij go, a strona zaprowadzi cię do dokładnego miejsca, w którym go wypełnisz. To szybsze niż samodzielne przewijanie wszystkich części „Ustawienia”.",
        image: { src: shot("items-left-to-complete-add-button"), alt: "Karta kompletności z brakującym elementem Bank account i jego przyciskiem Add obwiedzionymi złotą ramką nad elementami z zielonym znaczkiem (widok angielski)" },
      },
      {
        name: "Wypełnij „Informacje o salonie”",
        text: "W części „Informacje o salonie” wpisz „Nazwa salonu” i „Krótki opis” na co najmniej 80 znaków. Potem wypełnij „Adres”, „Miasto” i „Kraj”. Sprawdź, czy pinezka na mapie wskazuje twój salon, bo klienci używają jej, żeby trafić.",
        image: { src: shot("short-description-and-address-on-map"), alt: "Pole Short description z przykładowym tekstem, pole Address i mapa z niebieską pinezką w miejscu salonu (widok angielski)" },
      },
      {
        name: "Zaznacz kategorie usług i naciśnij „Zapisz”",
        text: "Zaznacz kategorie salonu w „Kategorie usług”, na przykład „Paznokcie”, „Salon fryzjerski” lub „Brwi i rzęsy”. Klienci szukają według usługi, więc właściwe kategorie ustawiają cię przed ludźmi, którzy szukają tego, co robisz. Potem naciśnij „Zapisz”.",
        image: { src: shot("service-categories-and-save"), alt: "Pola wyboru Service categories z zaznaczoną kategorią Nails, m.in. Spa & massage, Barber i Brows & lashes, oraz przycisk Save obwiedziony złotą ramką (widok angielski)" },
      },
      {
        name: "Prześlij zdjęcie w tle",
        text: "Przewiń do „Zdjęcie w tle”, naciśnij „Prześlij zdjęcie w tle” i wybierz obraz z urządzenia. Pojawia się on na górze strony salonu i w wynikach wyszukiwania, więc to pierwsze, co widzą klienci.",
        image: { src: shot("upload-cover-photo"), alt: "Część Cover photo ze zdjęciem wnętrza salonu i przyciskiem Upload cover photo obwiedzionym złotą ramką, a poniżej część Logo (widok angielski)" },
      },
      {
        name: "Prześlij logo",
        text: "Tuż poniżej jest „Logo”. Naciśnij „Prześlij logo” i wybierz kwadratowy obraz. Dopóki go nie dodasz, w polu widać tylko pierwszą literę nazwy salonu.",
        image: { src: shot("upload-salon-logo"), alt: "Część Logo z kwadratowym fioletowym logo w kształcie litery L i przyciskiem Upload logo obwiedzionym złotą ramką, a poniżej Contact & social links (widok angielski)" },
      },
      {
        name: "Wypełnij „Kontakt i linki społecznościowe”",
        text: "W „Kontakt i linki społecznościowe” wpisz „Numer telefonu” salonu i „E-mail”, a potem stronę internetową, Facebooka, Instagram i TikToka, jeśli je masz. Te dane pojawiają się na twojej publicznej stronie, żeby klienci mogli się z tobą kontaktować bezpośrednio.",
        image: { src: shot("contact-phone-number-and-email"), alt: "Część Contact & social links z polami Phone number i Email obwiedzionymi złotą ramką oraz polami Website i WhatsApp poniżej (widok angielski)" },
      },
    ],
  },
  faq: [
    {
      q: "Ile procent musi mieć profil salonu, żeby odblokować „Karty lojalnościowe” i „Marketing”?",
      a: "85%. Karta „Profile completeness” w „Ustawienia” podaje ten próg i pokazuje, na jakim poziomie jest twój profil.",
    },
    {
      q: "Jak długi powinien być krótki opis salonu?",
      a: "Co najmniej 80 znaków. Element „Description (80+ characters)” liczy się do kompletności profilu, więc krótszy tekst nie jest jeszcze zaliczany. Dwa konkretne zdania o twoich usługach i okolicy wystarczą.",
    },
    {
      q: "Gdzie pojawiają się zdjęcie w tle i logo?",
      a: "Zdjęcie w tle jest wyświetlane na górze strony twojej firmy i w wynikach wyszukiwania. Logo to kwadratowy obraz używany jako awatar salonu.",
    },
    {
      q: "Jak sprawdzić, czego brakuje w profilu salonu?",
      a: "Otwórz „Ustawienia” i spójrz na kartę „Profile completeness”. Wymienia każdy brakujący element z przyciskiem „Add”, który prowadzi do właściwego miejsca wypełnienia.",
    },
    {
      q: "Czy muszę dodać Facebooka, Instagram i TikToka?",
      a: "Dodawaj tylko kanały, z których salon naprawdę korzysta. Karta kompletności ma jeden element, „Website or social media”, a im więcej wypełnisz, tym łatwiej klienci cię znajdą.",
    },
    {
      q: "Czy uzupełnienie profilu salonu coś kosztuje?",
      a: "Nie. VaraaAi jest bezpłatne dla właścicieli salonów, a każdą część profilu, od opisu i zdjęcia w tle po logo i dane kontaktowe, wypełniasz w „Ustawienia” na koncie salonu.",
    },
  ],
  related: ["dang-ky-salon", "dich-vu", "gio-mo-cua", "thanh-toan-chinh-sach"],
};

export default article;

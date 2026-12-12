import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-toc/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-salonu-fryzjerskiego-i-barbera",
  lesson: "web-toc",
  category: "website",
  title: "Strona internetowa salonu fryzjerskiego lub barber shopu: ceny strzyżenia i koloryzacji, pakiety, wybór fryzjera i rezerwacja online",
  metaTitle: "Strona internetowa salonu fryzjerskiego z rezerwacją online",
  metaDescription:
    "Jak zbudować stronę salonu fryzjerskiego lub barber shopu z szablonu: ceny strzyżenia i koloryzacji, pakiety z brodą, zespół i rezerwacja online.",
  keyword: "strona internetowa salonu fryzjerskiego",
  keywords: [
    "strona internetowa barber shopu",
    "cennik salonu fryzjerskiego online",
    "rezerwacja strzyżenia online",
    "szablon strony internetowej dla fryzjera",
    "strona salonu fryzjerskiego z wyborem fryzjera",
    "pakiet strzyżenie i broda",
  ],
  excerpt: "Dwa szablony dla branży fryzjerskiej: Velvet Hair Atelier dla salonów fryzjerskich i Iron & Oak Barbers dla barber shopów. Jak ustawić cennik, wpisać czas koloryzacji, zrobić pakiety i przedstawić fryzjerów, żeby klienci rezerwowali właściwą osobę.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-salon-toc-velvet-hair-atelier", 1200, 675),
    alt: "Strona główna salonu fryzjerskiego Velvet Hair Atelier na laptopie, na ciemnym tle, ze złotym tekstem i fryzjerem przy pracy",
  },
  takeaways: [
    "Są dwa szablony dla branży fryzjerskiej: **Velvet Hair Atelier** (salon fryzjerski, koloryzacja, prostowanie, makijaż) i **Iron & Oak Barbers** (strzyżenie męskie, brody, golenie).",
    "Usługi fryzjerskie bardzo różnią się czasem, od 20-minutowego przycinania grzywki do 180-minutowego balayage. **Wpisz prawdziwy czas**, żeby rezerwacje nie nachodziły na siebie.",
    "Zrób **pakiety**, takie jak strzyżenie z przycięciem brody albo ojciec z synem, żeby klienci rezerwowali cały zestaw naraz.",
    "Klienci fryzjera zwykle zostają przy **jednej osobie**. Strona O nas i zdjęcia fryzjerów pomagają im zarezerwować właściwą.",
    "Ceny koloryzacji i prostowania zależą od długości włosów: pokaż **cenę „od”** i wyjaśnij to w opisie, żeby nikogo nie zaskoczyć.",
  ],
  intro: [
    "Osoby, które szukają salonu fryzjerskiego w internecie, zwykle pytają o trzy rzeczy: czy to miejsce zrobi fryzurę, jakiej chcę, ile to kosztuje i czy dobry fryzjer ma wolny termin, kiedy mogę przyjść. Dobra strona internetowa salonu fryzjerskiego pokazuje twoje umiejętności na zdjęciach, podaje jasne ceny i pozwala klientom wybrać fryzjera i godzinę. Jako właściciel dostajesz znacznie mniej wiadomości z pytaniami o ceny i wolne terminy.",
    "W tym poradniku korzystamy z dwóch szablonów z biblioteki [szablonów stron](/website) VaraaAi: Velvet Hair Atelier w Da Nang dla salonów fryzjerskich i Iron & Oak Barbers w Hanoi dla barber shopów. Jeśli nie masz jeszcze strony, przeczytaj najpierw poradnik o [wyborze darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-salon-fryzjerski-czy-barber-shop",
      title: "Wybierz szablon: salon fryzjerski czy barber shop",
      blocks: [
        { p: "Dwa szablony różnią się klimatem i listą usług. Wybierz ten, który jest najbliższy twoim klientom, a będziesz mieć mniej do zmieniania." },
        {
          table: {
            head: ["", "Velvet Hair Atelier", "Iron & Oak Barbers"],
            rows: [
              ["Najlepszy dla", "Salonów fryzjerskich, salonów, które robią też brwi, rzęsy i makijaż", "Męskich salonów fryzjerskich, barber shopów"],
              ["Kolory", "Ciemne tło, złoty tekst, elegancki", "Ciemne tło, czerwonopomarańczowy, wyrazisty"],
              ["Grupy usług", "Cut & Style; Straightening, Colour & Make-up; Brows & Lashes", "Haircuts; Beard & Shave; Combos"],
              ["Główny przycisk", "Book now", "Book a chair"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-salon-toc"), alt: "Strona główna salonu fryzjerskiego Velvet Hair Atelier na telefonie z nagłówkiem o pięknych włosach jako deklaracji stylu i złotym przyciskiem Book now", caption: "Szablon Velvet Hair Atelier dla salonów fryzjerskich." } },
        { img: { ...img("trang-chu-website-barbershop"), alt: "Strona główna barber shopu Iron and Oak Barbers z nagłówkiem o czystych, ostrych cięciach i czerwonopomarańczowym przyciskiem Book a chair", caption: "Szablon Iron & Oak Barbers dla męskich fryzjerów." } },
        { p: "Kolory i czcionki możesz zmienić później w **„Website design”**, więc nie wybieraj szablonu tylko ze względu na kolory. Wybierz go ze względu na grupy usług." },
      ],
    },
    {
      id: "ceny-strzyzenia-koloryzacji-i-trwalej-ustaw-cene-i-czas",
      title: "Ceny strzyżenia, koloryzacji i trwałej: ustaw cenę i czas",
      blocks: [
        { p: "W szablonie Velvet strzyżenie damskie ze stylizacją kosztuje 250 000 VND na 60 minut, grzywka i szybkie przycięcie 80 000 VND na 20 minut, koloryzacja fantazyjna 750 000 VND na 120 minut, a balayage i pasemka 1 600 000 VND na 180 minut. Zmień te liczby na własne ceny w zakładce **Usługi** w panelu administracyjnym." },
        { img: { ...img("bang-gia-cat-nhuom-toc"), alt: "Cennik salonu fryzjerskiego na stronie: strzyżenie damskie ze stylizacją 250 000 VND, strzyżenie męskie 150 000 VND i grzywka 80 000 VND, z czasem trwania i przyciskiem Book", caption: "Grupa Cut & Style w szablonie Velvet." } },
        {
          ul: [
            "**Czas**: wpisz pełny czas od chwili, gdy klient siada, do chwili, gdy wstaje, łącznie z myciem, czekaniem na wchłonięcie koloru i suszeniem. Strona używa tej liczby, żeby fotel był wolny dla fryzjera.",
            "**Ceny zależne od włosów**: wpisz najniższą cenę i napisz w opisie „Cena dla włosów do ramion, dłuższe włosy wyceniamy w salonie”.",
            "**Krótki opis**: napisz wyraźnie, czy w cenie jest mycie, suszenie lub zabieg odżywczy.",
            "**Zdjęcia przed i po**: przy koloryzacji i prostowaniu zdjęcia przed i po przekonują bardziej niż jakiekolwiek słowa.",
          ],
        },
        { note: "Długie usługi, takie jak balayage lub prostowanie z objętością, zajmują fotel na pół dnia. Możesz włączyć **zadatek** tylko przy tych usługach, żeby klient, który się zarezerwuje i nie przyjdzie, nie kosztował fryzjera całego popołudnia.", kind: "tip", title: "Zadatek przy długich usługach" },
      ],
    },
    {
      id: "pakiety-dla-barber-shopow-strzyzenie-broda-ojciec-z-synem",
      title: "Pakiety dla barber shopów: strzyżenie, broda, ojciec z synem",
      blocks: [
        { p: "Mężczyźni lubią zarezerwować cały zestaw za jednym razem. Szablon Iron & Oak ma własną grupę **Combos**: strzyżenie z brodą za 260 000 VND na 75 minut, pełny pakiet dżentelmena za 350 000 VND na 90 minut oraz ojciec z synem za 240 000 VND na 60 minut." },
        { img: { ...img("combo-cat-toc-cao-rau"), alt: "Grupa usług 03, Combos, na stronie barber shopu ze strzyżeniem z brodą za 260 000 VND na 75 minut i przyciskiem Book", caption: "Grupa Combos pozwala klientom zarezerwować cały zestaw naraz." } },
        { p: "Pakiet to zwykła usługa, której czas jest sumą jej części. Wyceń pakiet nieco niżej niż suma cen osobnych usług, żeby klienci widzieli oszczędność. Poza pakietami klienci nadal mogą wybrać kilka pojedynczych usług w jednej rezerwacji, jak pokazuje poradnik o [stronie salonu paznokci](lesson:web-nail)." },
        { p: "Do barber shopów często wchodzą klienci bez rezerwacji. Strona nie zastępuje takich klientów, ale ci, którzy rezerwują z wyprzedzeniem, nie muszą czekać, a ty wiesz z góry, w których godzinach będzie ruch, i możesz zaplanować pracę fryzjerów." },
      ],
    },
    {
      id: "przedstaw-fryzjerow-zeby-klienci-rezerwowali-wlasciwa-osobe",
      title: "Przedstaw fryzjerów, żeby klienci rezerwowali właściwą osobę",
      blocks: [
        { p: "W branży fryzjerskiej klienci chodzą raczej za fryzjerem niż za salonem. Strona **O nas** w szablonie ma historię salonu, zdjęcia wnętrza i zespół. Każdy fryzjer ma zdjęcie, imię i specjalizację, na przykład „specjalista od balayage” albo „specjalista od fade”." },
        { img: { ...img("doi-ngu-tho-toc-tren-website"), alt: "Strona O nas salonu fryzjerskiego Velvet ze zdjęciem foteli fryzjerskich i historią studia fryzjerskiego, które nie jest linią produkcyjną", caption: "Strona O nas: historia, wnętrze i zespół." } },
        { p: "Podczas rezerwacji klienci wybierają zdjęcie swojego stałego fryzjera albo **„Dowolny dostępny pracownik”**. Przypisz właściwe usługi każdemu fryzjerowi: osoba, która robi tylko strzyżenie męskie, nie pojawi się, gdy klient wybierze balayage. Jak dodawać fryzjerów, przypisywać usługi i wpisywać zmiany, opisuje poradnik o [personelu](lesson:nhan-vien)." },
        { p: "Jeśli starszy fryzjer pobiera więcej niż mniej doświadczony, utwórz dwie osobne usługi, na przykład „Cut and style, senior stylist” i „Cut and style”, i przypisz każdą właściwym osobom." },
      ],
    },
    {
      id: "zachec-klientow-do-powrotu",
      title: "Zachęć klientów do powrotu",
      blocks: [
        { p: "Mężczyźni wracają na strzyżenie co 3–5 tygodni, a klienci koloryzacji co 2–3 miesiące. Strona i panel mają już narzędzia, dzięki którym twój salon pozostaje w ich pamięci:" },
        {
          ul: [
            "**Karty lojalnościowe**: na przykład po 6 strzyżeniach następne jest gratis. Zobacz poradnik o [kartach lojalnościowych](lesson:the-tich-diem).",
            "**Opinie**: klienci, którzy byli na strzyżeniu, są zapraszani do wystawienia opinii, która pokazuje się na stronie głównej. Zobacz poradnik o [opiniach w Google](lesson:danh-gia-google).",
            "**Sklep**: wosk do stylizacji, szampon, olejek do brody. Klienci zamawiają z wyprzedzeniem i odbierają, gdy przychodzą na strzyżenie.",
            "**Oferty**: zniżki na ciche godziny, na przykład wtorkowe poranki.",
          ],
        },
      ],
    },
  ],
  howTo: {
    title: "Zbuduj stronę salonu fryzjerskiego z gotowego szablonu",
    lead: "Zajmie to około 30 minut na telefonie.",
    supplies: ["Twój obecny cennik", "Zdjęcia przed i po od klientów, którzy się zgodzili", "Zdjęcie i specjalizacja każdego fryzjera"],
    steps: [
      { name: "Wybierz szablon", text: "Salony fryzjerskie wybierają Velvet Hair Atelier, barber shopy Iron & Oak Barbers, a potem dotykają „Use this template”." },
      { name: "Zmień cennik", text: "Zmień cenę i czas każdej usługi, usuń usługi, których nie oferujesz, i użyj cen „od” przy koloryzacji i prostowaniu." },
      { name: "Utwórz pakiety", text: "Dodaj najpopularniejsze pakiety z czasem równym sumie ich części." },
      { name: "Dodaj fryzjerów", text: "Dodaj zdjęcie, imię i specjalizację każdego fryzjera oraz przypisz jego usługi i zmiany." },
      { name: "Zmień zdjęcia", text: "Zastąp zdjęcia koloryzacji i prostowania zdjęciami przed i po z twojego salonu." },
      { name: "Zrób próbną rezerwację", text: "Zarezerwuj wizytę u konkretnego fryzjera z innego telefonu i sprawdź, czy pojawi się w panelu administracyjnym." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa salonu fryzjerskiego jest darmowa?", a: "Tak. Strona, rezerwacja online i zarządzanie wizytami są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Jak podać ceny koloryzacji, które zależą od długości włosów?", a: "Wpisz najniższą cenę i napisz w opisie, że dłuższe włosy wycenia się w salonie." },
    { q: "Czy klienci mogą wybrać fryzjera?", a: "Tak. Klienci wybierają swojego stałego fryzjera albo „Dowolny dostępny pracownik”." },
    { q: "Czy barber shop może użyć szablonu salonu fryzjerskiego?", a: "Tak, ale szablon Iron & Oak Barbers ma już grupy z brodą, goleniem i pakietami, więc będziesz mieć mniej do zmieniania." },
    { q: "A jeśli mój salon robi zarówno fryzury, jak i rzęsy oraz brwi?", a: "Szablon Velvet ma już grupę Brows & Lashes. Zostaw ją i zmień ceny na własne." },
    { q: "Czy strona pokazuje godziny otwarcia?", a: "Tak. Godziny otwarcia widać na stronie głównej i na stronie Kontakt, z wyraźną informacją, czy salon jest teraz otwarty, czy zamknięty." },
  ],
  related: ["web-chon-mau", "web-nail", "nhan-vien"],
};

export default article;

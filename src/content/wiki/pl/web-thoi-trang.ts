import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-thoi-trang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "pl",
  slug: "strona-internetowa-sklepu-z-bizuteria-i-salonu-slubnego",
  lesson: "web-thoi-trang",
  category: "website",
  title: "Strona internetowa sklepu z biżuterią, salonu ślubnego lub krawca: sklep online, przymiarki sukien i terminy pomiarów",
  metaTitle: "Strona internetowa sklepu z biżuterią, salonu ślubnego",
  metaDescription:
    "Jak zbudować stronę sklepu z biżuterią, salonu ślubnego lub krawca z szablonu: sklep online z dodatkami, przymiarki sukien ślubnych i terminy pomiarów.",
  keyword: "strona internetowa sklepu z biżuterią",
  keywords: [
    "strona internetowa salonu sukien ślubnych",
    "sklep internetowy z dodatkami",
    "strona internetowa krawca",
    "rezerwacja przymiarki sukni ślubnej online",
    "strona internetowa pracowni krawieckiej",
    "zamówienie online z odbiorem w sklepie",
  ],
  excerpt: "Trzy szablony dla branży modowej: Aurum Accessories (biżuteria i ozdoby do włosów), Maison Blanche Bridal (suknie i garnitury ślubne) i Thread & Needle Tailors (szycie na miarę). Jak ustawić sklep, przyjmować zamówienia i otworzyć terminy przymiarek.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-ao-cuoi-maison-blanche", 1200, 675),
    alt: "Strona główna Maison Blanche Bridal na laptopie z dużym nagłówkiem, zdjęciem przymierzalni z żyrandolem i przyciskiem rezerwacji przymiarki",
  },
  takeaways: [
    "Są szablony dla **sklepów z biżuterią i dodatkami**, **salonów ślubnych** i **krawców**. Wszystkie trzy mają sklep online i rezerwację.",
    "Menu **Sklep** pojawia się dopiero po dodaniu produktów w zakładce **„Products”**.",
    "Klienci zamawiają i odbierają w sklepie. Wybierają **„Pay in person”**, **„Bank transfer”** albo **„Talk to us”**. Strona nie przyjmuje płatności kartą online.",
    "Wypełnij **„Regular price (when on sale)”**, a klienci zobaczą przekreśloną starą cenę z oznaczeniem procentowym.",
    "Przymiarki sukien i pomiary garniturów to zwykłe wizyty: klient wybiera osobę, dzień i godzinę.",
  ],
  intro: [
    "Osoby, które kupują biżuterię, wybierają suknię ślubną albo zamawiają garnitur, chcą się dobrze przyjrzeć, zanim zdecydują. Dobra strona internetowa sklepu z biżuterią lub innej firmy modowej pokazuje wyraźne zdjęcia i ceny, a potem ułatwia kolejny krok: dodanie do koszyka albo rezerwację przymiarki. Zamówienia i terminy dostajesz w telefonie, zamiast odpowiadać na te same pytania o ceny w kolejnych wiadomościach.",
    "W tym poradniku korzystamy z trzech szablonów z biblioteki [szablonów stron](/website) VaraaAi: Aurum Accessories w Da Nang, Maison Blanche Bridal w Hanoi i Thread & Needle Tailors w Hoi An. Ceny w szablonach to przykłady demonstracyjne w VND, więc zastąp je własnymi. Jeśli nie masz jeszcze strony, zacznij od [wyboru darmowego szablonu strony](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "wybierz-szablon-dla-swojego-sposobu-sprzedazy",
      title: "Wybierz szablon dla swojego sposobu sprzedaży",
      blocks: [
        { p: "Szablony różnią się tym, co klient robi najpierw. Sklep z dodatkami głównie sprzedaje produkty, a usług jest niewiele. Salon ślubny lub krawiec to odwrotność: klient musi przyjść na przymiarkę, a produkty są dodatkiem." },
        {
          table: {
            head: ["Szablon", "Najlepszy dla", "W zestawie"],
            rows: [
              ["Aurum Accessories", "Biżuterii, ozdób do włosów, toreb, prezentów", "12 produktów, przekłuwanie uszu, zmiana rozmiaru pierścionków, naprawy"],
              ["Maison Blanche Bridal", "Sukien i garniturów ślubnych", "Przymiarki sukien, konsultacje projektowe, pomiary garniturów, 6 dodatków ślubnych"],
              ["Thread & Needle Tailors", "Krawców i poprawek krawieckich", "Pomiary garniturów, koszule, sukienki i ao dai, poprawki, 6 dodatków"],
            ],
          },
        },
        { img: { ...img("trang-chu-website-phu-kien-trang-suc"), alt: "Strona główna Aurum Accessories na telefonie z nagłówkiem o małych detalach i wielkim stylu, przyciskiem sklepu i przyciskiem rezerwacji przekłuwania uszu", caption: "Aurum Accessories: pierwszy przycisk prowadzi do sklepu." } },
        { p: "Na stronie głównej Aurum główny przycisk prowadzi do sklepu, a drugi rezerwuje przekłuwanie uszu. Zmień tekst na stronie głównej na to, o co klienci pytają najczęściej." },
      ],
    },
    {
      id: "sklepy-z-dodatkami-ustaw-sklep-online",
      title: "Sklepy z dodatkami: ustaw sklep online",
      blocks: [
        { p: "Otwórz **„Products”** w panelu i dotknij **„Add product”**. Każdy produkt ma:" },
        {
          ul: [
            "**„Photos”**: do 8, pierwsze jest okładką. Fotografuj na gładkim tle przy dobrym świetle i dodaj jedno zdjęcie przedmiotu na sobie, żeby było widać rozmiar.",
            "**„Product name”**, **„Brand”** i **„Description”**: materiał, rozmiar i pielęgnacja. Przy biżuterii napisz, czy jest pozłacana, czy z litego złota i czy nie zawiera niklu.",
            "**„Group”**: każda grupa to dział sklepu. Aurum ma biżuterię, ozdoby do włosów oraz torby i prezenty.",
            "**„Price”** i **„Regular price (when on sale)”**. Przy cenie regularnej klienci widzą ją przekreśloną obok oznaczenia zniżki.",
            "**„Featured”**: przypina produkt do sekcji **„Customer favourites”** na górze sklepu.",
            "**„Sold out”** (nadal widoczny, ale nie można go zamówić) i **„Hide from shop”** (widzisz go tylko ty).",
          ],
        },
        { img: { ...img("cua-hang-online-phu-kien-trang-suc"), alt: "Sklep online Aurum Accessories na telefonie z wyszukiwarką, filtrami wszystkich produktów, promocji i biżuterii oraz rzędem wyróżnionych produktów", caption: "Wyszukiwarka, filtry grup i wyróżnione produkty." } },
        { p: "Klienci filtrują według grupy, oglądają promocje albo sortują według ceny. W wersji demonstracyjnej naszyjnik wielowarstwowy kosztuje 750 000 VND zamiast 890 000, a zestaw upominkowy Aurum 990 000 zamiast 1 130 000, więc oba mają na karcie produktu oznaczenie zniżki." },
        { img: { ...img("trang-san-pham-day-chuyen-giam-gia"), alt: "Strona produktu: naszyjnik wielowarstwowy za 750 000 dongów, przekreślona stara cena, oznaczenie oszczędności i przycisk dodania do koszyka", caption: "Strona produktu pokazuje cenę, oszczędność, ilość i przycisk dodania." } },
        { note: "Sprzedaż prezentów rośnie przed Walentynkami, Dniem Kobiet i Bożym Narodzeniem. Zawczasu utwórz grupę z prezentami i około dwa tygodnie wcześniej wyróżnij kilka zestawów upominkowych.", kind: "tip", title: "Sezon prezentów" },
      ],
    },
    {
      id: "jak-klienci-zamawiaja-i-placa",
      title: "Jak klienci zamawiają i płacą",
      blocks: [
        { p: "O to właściciele sklepów pytają najczęściej, więc oto dokładnie, co robi strona:" },
        {
          ol: [
            "Klient dotyka **„Add to bag”** albo **„Buy now”** i otwiera koszyk.",
            "Koszyk informuje, że zamówienie odbiera się w twoim sklepie. Klient dotyka **„Continue to checkout”**. Jeśli nie jest zalogowany, widzi **„Sign in to order”**.",
            "Wybiera sposób płatności: **„Pay in person”** (gotówką lub kartą przy odbiorze), **„Bank transfer”** albo **„Talk to us”** (ustalenia na czacie).",
            "Może dopisać **„Note for the seller”**, na przykład kiedy przyjdzie, i dotyka **„Place order”**.",
          ],
        },
        { img: { ...img("gio-hang-nhan-tai-tiem"), alt: "Koszyk na stronie Aurum Accessories z jednym naszyjnikiem za 750 000 dongów, trzema krokami zamówienia i przyciskiem logowania do zamówienia", caption: "Koszyk ma trzy kroki, a klienci logują się przed zamówieniem." } },
        {
          ul: [
            "Strona **nie pobiera płatności kartą online**. Pieniądze dostajesz, gdy klient zapłaci w sklepie albo przelewem, i sprawdzasz to sam.",
            "Żeby przyjmować przelewy, przejdź do zakładki **Ustawienia** i wypełnij kartę **„Przyjmuj płatności przelewem bankowym”**. Klienci widzą dane twojego konta zaraz po zamówieniu. Bez nich nie można wybrać przelewu.",
            "Domyślnie odbiera się w sklepie i nie ma pola na adres dostawy. Jeśli dostarczasz zamówienia, napisz o tym w opisie produktu i poproś klientów, żeby wpisali adres w notatce, albo uzgodnij go na czacie.",
            "Zamówienia pojawiają się w **„Product orders”**. Zamówienia, w których klient wybrał rozmowę, trafiają do **„To confirm”**, a zamówienia z płatnością w sklepie i przelewem do **„Confirmed”**. Po odbiorze oznacz je jako **„Completed”**.",
          ],
        },
        { note: "Szablony demonstracyjne służą tylko do oglądania i nie przyjmują prawdziwych zamówień. Zamówienie w wersji demonstracyjnej pokazuje komunikat, że to demo. Prawdziwe zamówienia zaczną napływać, gdy użyjesz szablonu dla własnego sklepu.", kind: "warn" },
      ],
    },
    {
      id: "salony-slubne-prywatne-przymiarki-sukien",
      title: "Salony ślubne: prywatne przymiarki sukien",
      blocks: [
        { img: { ...img("trang-chu-website-ao-cuoi"), alt: "Strona główna Maison Blanche Bridal na telefonie z wierszem o sukniach i garniturach ślubnych w Hanoi, dużym nagłówkiem i przyciskiem rezerwacji przymiarki", caption: "Szablon Maison Blanche Bridal." } },
        { p: "Panna młoda zwykle przychodzi z mamą, siostrami lub najlepszą przyjaciółką i chce mieć własny, spokojny termin, więc przycisk przymiarki jest na samej górze. Usługi są podzielone na panią młodą i pana młodego:" },
        {
          table: {
            head: ["Usługa", "Cena", "Czas"],
            rows: [
              ["Wedding gown fitting", "0", "90 min"],
              ["Custom gown design consultation", "1 000 000", "60 min"],
              ["Fitting and alterations", "500 000", "60 min"],
              ["Accessory styling", "300 000", "45 min"],
              ["Suit measurement (groom)", "0", "60 min"],
              ["Suit fitting (groom)", "400 000", "45 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-hen-thu-vay-cuoi"), alt: "Cennik Maison Blanche Bridal z grupami dla pani młodej i pana młodego, przymiarką sukni za 0 dongów na 90 minut i konsultacją projektową za 1 000 000 dongów", caption: "Bezpłatna przymiarka ma cenę 0, napisz w opisie, że jest darmowa." } },
        { p: "Pierwsza przymiarka jest często bezpłatna, więc ustaw cenę na 0 i napisz w opisie, co obejmuje, na przykład prywatny pokój, szampana i do pięciu sukien. Daj jej dość czasu, 90 minut wystarczy, żeby następna para nie musiała czekać." },
        { p: "Panna młoda wybiera usługę, dotyka **„Dalej”**, a w kroku **„Wybierz pracownika”** wskazuje projektanta, stylistkę albo **„Dowolny dostępny pracownik”**. Wybiera dzień i godzinę i dotyka **„Potwierdź rezerwację”**." },
        { img: { ...img("chon-stylist-hen-thu-vay"), alt: "Krok wyboru pracownika przy rezerwacji przymiarki sukni: any available staff, projektant i stylistka, a poniżej kalendarz na grudzień", caption: "Panna młoda wybiera projektanta lub stylistkę, których chce." } },
        { p: "Sprzedawaj w sklepie welony, diademy i buty. W wersji demonstracyjnej jest długi welon za 3 500 000, kryształowy diadem za 2 200 000 i satynowe buty ślubne za 1 600 000. Panny młode przeglądają ofertę w domu i na przymiarkę przychodzą z wiedzą, co im się podoba." },
      ],
    },
    {
      id: "krawcy-terminy-pomiarow-i-przymiarek",
      title: "Krawcy: terminy pomiarów i przymiarek",
      blocks: [
        { img: { ...img("trang-chu-website-tiem-may-do"), alt: "Strona główna Thread & Needle Tailors z dużym tytułem, wierszem o ubraniach szytych dla jednej osoby i przyciskiem rezerwacji pomiaru", caption: "Szablon Thread & Needle Tailors w Hoi An." } },
        { p: "Krawiec potrzebuje, żeby klienci przychodzili punktualnie na pomiar i wracali na przymiarkę. Szablon ma dwie grupy: szycie na miarę i poprawki:" },
        {
          table: {
            head: ["Usługa", "Cena", "Czas"],
            rows: [
              ["Suit consultation and measurement", "0", "60 min"],
              ["Suit fitting", "0", "45 min"],
              ["Made-to-measure shirt", "450 000", "30 min"],
              ["Dress or ao dai", "1 200 000", "60 min"],
              ["Trouser hemming", "80 000", "20 min"],
              ["Jacket alteration", "250 000", "30 min"],
            ],
          },
        },
        { img: { ...img("bang-gia-may-do-sua-do"), alt: "Cennik Thread & Needle Tailors z pomiarem garnituru i przymiarką garnituru za 0 dongów oraz koszulą szytą na miarę za 450 000 dongów", caption: "Ceny szycia i poprawek, każda ze zdjęciem i czasem." } },
        {
          ul: [
            "Ceny garniturów zależą od tkaniny, więc zostaw pomiar za 0 i napisz w opisie „cena zależy od tkaniny”.",
            "Czas to czas, który klient spędza w sklepie, a nie czas szycia. Czas szycia podaj na stronie głównej lub w opisie, na przykład „gotowe w 48 godzin”.",
            "Dodaj krawców w zakładce **Personel**: głównego krawca, krawcową damską i asystenta przymiarek.",
            "Turyści w Hoi An zostają tylko kilka dni. Strona ma na górze przełącznik języka, a angielska nazwa w opisie każdej usługi pomaga im zarezerwować pomiar już pierwszego dnia.",
          ],
        },
        { p: "Drobne poprawki, takie jak skracanie, trwają 20 minut i można je zarezerwować razem z pomiarem. Sprzedaż krawatów i poszetek w sklepie działa tak samo jak w sklepie z dodatkami opisanym wyżej." },
      ],
    },
    {
      id: "zachec-klientow-do-powrotu",
      title: "Zachęć klientów do powrotu",
      blocks: [
        {
          ul: [
            "Karty podarunkowe na usługę, na przykład konsultację projektową albo koszulę szytą na miarę. Kod QR sprawdza się w sklepie.",
            "Kody rabatowe i oferty z licznikiem czasu na sezon ślubny lub sezon prezentów.",
            "Karta lojalnościowa dla stałych klientów poprawek.",
            "E-maile z przypomnieniem 24 godziny i 2 godziny przed przymiarką, żeby nikt nie zapomniał.",
            "Zalogowani klienci mogą dotknąć **„Write a review”** na stronie produktu. Prawdziwe opinie pomagają nowym klientom zaufać sklepowi z biżuterią online.",
          ],
        },
        { p: "Jak je ustawić, opisują [funkcje szablonu strony](lesson:web-tinh-nang). Jeśli robisz też fotografię ślubną albo warsztaty stylizacji, zobacz poradnik o [stronie studia fotograficznego i warsztatów](lesson:web-studio)." },
      ],
    },
  ],
  howTo: {
    title: "Otwórz sklep online i rezerwację przymiarek dla firmy modowej",
    lead: "Około 45 minut, jeśli masz gotowe zdjęcia produktów.",
    supplies: ["Zdjęcia produktów na gładkim tle", "Ceny przymiarek, pomiarów i poprawek", "Dane twojego konta bankowego"],
    steps: [
      { name: "Utwórz stronę z szablonu", text: "Wybierz Aurum, Maison Blanche albo Thread & Needle i dotknij „Use this template”." },
      { name: "Dodaj produkty", text: "W „Products” utwórz grupy i dodaj zdjęcia, ceny i opisy. Wyróżnij kilka sztuk." },
      { name: "Dodaj dane do przelewu", text: "W Ustawieniach wypełnij „Przyjmuj płatności przelewem bankowym”, żeby klienci mogli płacić przelewem." },
      { name: "Zmień usługi", text: "Daj przymiarkom sukien i pomiarom garniturów dość czasu. Ustaw bezpłatne wizyty na 0 i napisz o tym w opisie." },
      { name: "Dodaj personel", text: "Dodaj projektanta, stylistów i krawców ze zdjęciami i zmianami." },
      { name: "Przetestuj", text: "Z innego telefonu złóż próbne zamówienie i zarezerwuj przymiarkę, a potem sprawdź „Product orders” i swój kalendarz." },
    ],
  },
  faq: [
    { q: "Czy strona internetowa sklepu z biżuterią jest darmowa?", a: "Tak. Strona, sklep online i rezerwacja są darmowe. Nowe strony dostają 30-dniowy okres próbny planu Pro." },
    { q: "Czy klienci mogą płacić kartą online?", a: "Nie. Płacą w sklepie przy odbiorze, przelewem na ustawione przez ciebie konto albo uzgadniają płatność z tobą na czacie." },
    { q: "Czy mogę dostarczać zamówienia?", a: "Domyślnie odbiera się w sklepie i nie ma pola na adres. Jeśli dostarczasz zamówienia, klienci wpisują adres w notatce albo uzgadniają go z tobą na czacie." },
    { q: "Co się dzieje, gdy coś się wyprzeda?", a: "Oznacz to jako „Sold out”. Produkt pozostaje widoczny, ale nie można go zamówić, a klienci widzą przycisk kontaktu z tobą." },
    { q: "Jak pokazać bezpłatną przymiarkę?", a: "Ustaw cenę na 0 i napisz w opisie, że jest bezpłatna i co obejmuje." },
    { q: "Zajmuję się tylko krawiectwem i nie sprzedaję produktów. Czy to w porządku?", a: "Tak. Po prostu nie dodawaj produktów. Menu Sklep pojawia się tylko wtedy, gdy masz produkty." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "web-studio"],
};

export default article;

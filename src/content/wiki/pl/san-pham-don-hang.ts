import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/san-pham-don-hang/${name}.webp`;
const shot = (name: string) => `/wiki/san-pham-don-hang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "sprzedaz-kosmetykow-w-salonie",
  lesson: "san-pham-don-hang",
  category: "salon",
  title: "Sprzedaż kosmetyków w salonie online: otwórz sklep przy salonie i obsługuj zamówienia w 8 krokach",
  metaTitle: "Sprzedaż kosmetyków w salonie online: sklep i zamówienia",
  metaDescription:
    "Jak salony sprzedają kosmetyki do pielęgnacji w VaraaAi: zdjęcia i ceny, produkty wyróżnione, link do sklepu i zamówienia odbierane przez klientów w salonie.",
  keyword: "sprzedaż kosmetyków w salonie",
  keywords: [
    "sprzedaż kosmetyków w salonie kosmetycznym",
    "sklep internetowy dla salonu",
    "sprzedaż kosmetyków do pielęgnacji paznokci w salonie",
    "obsługa zamówień na kosmetyki w salonie",
    "zamówienie online, odbiór w salonie",
    "dodawanie produktów na stronie salonu",
    "sprzedaż kosmetyków w salonie fryzjerskim",
  ],
  excerpt: "Dodaj zdjęcia, nazwę, opis i cenę, a produkt trafi do internetowego sklepu twojego salonu. Klienci zamawiają online, odbierają w salonie, a ty oznaczasz zamówienie jako zrealizowane.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("san-pham-cham-soc-tren-ke-da-cua-salon"),
    alt: "Butelka z zakraplaczem z olejkiem i słoiczek kremu na marmurowym blacie obok fioletowego aksamitnego ręcznika i lustra w złoconej ramie",
  },
  takeaways: [
    "Sklep salonu działa tak: **zamówienie online, odbiór w salonie**, więc nie ma pakowania ani wysyłki.",
    "Każdy produkt może mieć **do 8 zdjęć**, a pierwsze jest okładką.",
    "Włącz **„Featured”**, żeby przypiąć produkt na górze sklepu. Włącz **„Sold out”**, a produkt zostaje widoczny, ale nie można go zamówić.",
    "Gdy klient odbierze zamówienie, otwórz „Orders” i naciśnij przycisk, który oznacza zamówienie jako **wydane i zrealizowane**. Zamówienie liczy się wtedy do twoich przychodów.",
    "Zostaw zaznaczone **„Email the customer”**, a klient dostanie e-mail na każdym etapie zamówienia.",
  ],
  intro: [
    "Gdy salony zaczynają myśleć o sprzedaży kosmetyków w salonie przez internet, zwykle chcą wyjść poza półkę przy kasie, którą klienci widzą tylko przez kilka pospiesznych minut przy płaceniu. Tymczasem klient tuż po zabiegu często chce mieć coś do użycia w domu, a osoba, której radzie ufa najbardziej, to fachowiec, który właśnie się nim zajął.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Sell products and manage orders”. Dowiesz się, jak samodzielnie dodać produkt do internetowego sklepu salonu, używać przełączników widoczności, wysyłać klientom link do sklepu i obsłużyć zamówienie od złożenia aż do odbioru w salonie.",
  ],
  sections: [
    {
      id: "dlaczego-salon-powinien-sprzedawac-kosmetyki-do-pielegnacji",
      title: "Dlaczego salon powinien sprzedawać kosmetyki do pielęgnacji",
      blocks: [
        { p: "Stylizacja paznokci czy dobre cięcie trzymają się tylko wtedy, gdy klient dba o nie w domu. Stylistka poleca oliwkę do skórek, krem do rąk albo odpowiedni szampon, a potem klient musi szukać tego gdzie indziej. Gdy salon ma dokładnie ten produkt, który polecił, rada staje się czymś, co klient może zrobić od razu." },
        { p: "Kłopot z półką w salonie jest taki, że klient widzi ją tylko wtedy, gdy tam jest. Po kilku tygodniach, gdy oliwka się skończy, nie pamięta nazwy produktu i niezręcznie jest wpaść i dopytać. Internetowy sklep trzyma tę półkę otwartą przez cały czas: klienci oglądają zdjęcia, czytają opis, zamawiają w telefonie i odbierają przy następnej wizycie." },
        { p: "W VaraaAi salon ma własny sklep na swojej stronie. Wiersz na górze „Products” streszcza, jak to działa: klienci zamawiają online i odbierają w salonie. Nie ma wysyłki, więc nawet mały salon prowadzi to bez dodatkowych osób. Jak to wygląda po stronie klienta, przeczytasz w poradniku o [obserwowaniu salonu i kupowaniu jego produktów](lesson:theo-doi-salon)." },
        { note: "„Products” to towary, które sprzedajesz klientom. Lakiery, płyny i materiały, których zespół używa w pracy, ewidencjonuje się gdzie indziej; zobacz poradnik o [magazynie salonu](lesson:kho-hang).", kind: "info", title: "To nie to samo co zapasy materiałów" },
      ],
    },
    {
      id: "co-przygotowac-zanim-dodasz-produkty-na-stronie-salonu",
      title: "Co przygotować, zanim dodasz produkty na stronie salonu",
      blocks: [
        { p: "Nowa strona produktu jest podzielona na „Photos”, „Details”, „Pricing” i „Visibility”. Miej pod ręką poniższe rzeczy, a każdy produkt zajmie kilka minut:" },
        {
          ul: [
            "**Zdjęcia produktu.** Do 8 zdjęć w formacie JPG, PNG lub WebP, po maksymalnie 5 MB każde. Pierwsze zdjęcie to okładka, którą klienci widzą, zanim klikną.",
            "**Nazwa produktu** z rozmiarem lub pojemnością, żeby klienci odróżnili dwa rozmiary tego samego produktu.",
            "**Marka.** To pole jest opcjonalne.",
            "**Opis.** Podpowiedź w polu sugeruje trzy rzeczy: korzyści, kluczowe składniki i sposób użycia.",
            "**Cena** oraz **cena regularna**, jeśli produkt jest w promocji.",
          ],
        },
        { note: "Zacznij od kilku produktów, które twój zespół i tak poleca po każdej wizycie. Klienci o nich słyszeli i widzieli je na żywo, więc najłatwiej je zamówić.", kind: "tip", title: "Od jakich produktów zacząć" },
      ],
    },
    {
      id: "zdjecia-nazwa-i-opis-ktorym-klienci-ufaja",
      title: "Zdjęcia, nazwa i opis, którym klienci ufają",
      blocks: [
        { p: "Klient zamawiający online nie weźmie słoiczka do ręki. Tę pracę muszą wykonać zdjęcia i opis. Ponieważ pierwsze zdjęcie jest okładką, wybierz wyraźne ujęcie całego produktu na czystym tle. Kolejne zdjęcia przeznacz na etykietę ze składem, konsystencję kremu albo prawdziwy rozmiar obok dłoni." },
        {
          table: {
            head: ["Pole", "Co wpisać"],
            rows: [
              ["„Product name”", "Nazwa, której używają klienci, z rozmiarem. Przykład z filmu: Lumi cuticle oil 15 ml"],
              ["„Brand”", "Nazwa producenta, jeśli klienci pytają o markę. Można zostawić puste"],
              ["„Description”", "Do czego służy, kluczowe składniki, jak i kiedy używać"],
              ["„Price”", "Cena, którą klient płaci w salonie"],
              ["„Regular price (when on sale)”", "Wypełnij tylko wtedy, gdy produkt jest przeceniony"],
            ],
          },
        },
        { p: "Napisz opis tak, jak wyjaśnia się go klientowi na fotelu: kiedy nakładać, ile i czego unikać. Opisuj tylko korzyści, które producent podaje na opakowaniu, i nie obiecuj efektów leczniczych." },
        { p: "Na dole strony jest „Customers will see”, czyli podgląd karty produktu z okładką i nazwą dokładnie tak, jak pojawią się w sklepie. Sprawdź go przed zapisaniem, żeby wyłapać literówkę albo źle przycięte zdjęcie okładkowe." },
      ],
    },
    {
      id: "featured-sold-out-hide-from-shop-ktorego-przelacznika-uzyc-k",
      title: "„Featured”, „Sold out”, „Hide from shop”: którego przełącznika użyć kiedy",
      blocks: [
        { p: "Sekcja „Visibility” ma trzy przełączniki. Decydują, czy klienci widzą produkt, gdzie go widzą i czy mogą go zamówić." },
        {
          table: {
            head: ["Przełącznik", "Gdy jest włączony", "Do czego"],
            rows: [
              ["„Featured”", "Produkt jest przypięty do „Customer favourites” na górze sklepu", "Bestsellery, nowości, produkty w promocji"],
              ["„Sold out”", "Produkt nadal jest widoczny, ale nie można go zamówić", "Chwilowy brak towaru, który wróci"],
              ["„Hide from shop”", "Widzisz go tylko ty, w panelu", "Produkt nie jest jeszcze gotowy do sprzedaży albo opis jest w trakcie pisania"],
            ],
          },
        },
        { p: "Znajomość różnicy między „Sold out” a „Hide from shop” oszczędza niezręcznej chwili: klient zamawia, umawia dzień odbioru i dopiero potem dowiaduje się, że produktu zabrakło. Gdy coś naprawdę się skończy, włącz „Sold out” tego samego dnia. Stali klienci nadal widzą produkt w sklepie i wiedzą, że wróci." },
        { img: { src: shot("salon-product-list"), alt: "Lista produktów salonu z kremem do rąk Peony 50 ml za 14,00 € i oliwką do skórek Lumi 15 ml za 18,00 € oznaczonymi jako Featured, każdy z uchwytem do przeciągania po lewej", caption: "Zapisane produkty pojawiają się na twojej liście. Przeciągnij uchwyt po lewej, żeby zmienić kolejność; klienci widzą sklep w tej kolejności." } },
        { p: "Nie przypinaj zbyt wielu produktów. Jeśli wszystko jest wyróżnione, klienci przestają wiedzieć, co polecasz. Pozostałe produkty układają się w kolejności, którą ustawisz przeciąganiem na liście." },
        { img: { src: shot("customer-favourites-in-shop"), alt: "Sklep salonu widziany oczami klienta, z sekcją Customer favourites zatytułowaną Our specialists' picks i kartą oliwki do skórek Lumi 15 ml za 18,00 € z oznaczeniem New" } },
      ],
    },
    {
      id: "obsluga-zamowien-na-kosmetyki-w-salonie-od-zamowienia-do-odb",
      title: "Obsługa zamówień na kosmetyki w salonie: od zamówienia do odbioru",
      blocks: [
        { p: "Gdy klient złoży zamówienie, pojawia się ono w „Orders”, które otwiera się przyciskiem o tej samej nazwie na górze „Products”. Każde zamówienie to karta z czterema informacjami: kto zamówił, co zamówił, jak zapłaci i jaka jest notatka klienta. W filmie przykładowe zamówienie jest płatne gotówką w salonie, a klient napisał w notatce, że odbierze je w sobotę po południu." },
        { p: "Karta ma trzy powiązane etapy: „Ordered”, „Confirmed” i „Completed”. Podświetlony etap pokazuje, na jakim etapie jest zamówienie. Na górze strony zamówienia są też pogrupowane według statusu, na przykład „To confirm” i „Confirmed”, z polem wyszukiwania po kliencie, produkcie lub numerze zamówienia." },
        { img: { src: shot("email-the-customer-checkbox-orders"), alt: "Strona Orders z zaznaczonym polem Email the customer, przyciskiem Export to Excel (CSV) pod nim i potwierdzonym zamówieniem na 18,00 € płatnym gotówką w salonie", caption: "„Email the customer” jest tuż pod polem wyszukiwania. Zostaw je zaznaczone." } },
        { p: "Przeczytaj uważnie notatkę klienta. Jeśli podał dzień i godzinę, przygotuj produkt przy ladzie z jego imieniem. Gdy klient przyjdzie, wydaj produkt, przyjmij płatność tak, jak jest w zamówieniu, i naciśnij złoty przycisk, który oznacza zamówienie jako wydane i zrealizowane. Zamówienie przechodzi do zrealizowanych i liczy się do twoich przychodów. Jeśli potrzebujesz dokumentu, naciśnij „Print slip”." },
        { p: "Przy zaznaczonym „Email the customer” klient dostaje e-mail na każdym etapie zamówienia. Wie, że salon je widział i produkt czeka, więc oszczędzasz sobie dopytujących wiadomości." },
      ],
    },
    {
      id: "codzienne-sytuacje-i-jak-pokazac-sklep-klientom",
      title: "Codzienne sytuacje i jak pokazać sklep klientom",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Produkt chwilowo się skończył", "Włącz „Sold out”. Produkt zostaje widoczny, ale nie można go zamówić"],
              ["Produkt jest w promocji", "Wpisz nową cenę w „Price”, a starą w „Regular price (when on sale)”"],
              ["Chcesz zobaczyć sklep tak, jak widzą go klienci", "Naciśnij „View shop” na górze „Products”"],
              ["Klient nie odbierze zamówienia i je anuluje", "Otwórz zamówienie w „Orders” i naciśnij „Cancel order”"],
              ["Potrzebujesz zestawienia zamówień", "Strona „Orders” ma przycisk „Export to Excel (CSV)”"],
            ],
          },
        },
        { p: "Sklep z produktami wciąż potrzebuje ludzi, którzy o nim wiedzą. „Copy link” daje adres sklepu do wysłania klientom. Trzy dobre miejsca, żeby go wkleić: twoja odpowiedź, gdy klient pyta, czy może coś kupić, [post na Fanpage](lesson:fanpage) o nowości i [e-mail promocyjny](lesson:email-marketing) do stałych klientów z przyciskiem prowadzącym do sklepu." },
        { p: "W salonie najnaturalniejsze wciąż jest słowo od stylistki przy pożegnaniu: używaj tego w domu, a gdy się skończy, zamów na stronie salonu i odbierz. Jeśli salon ma [własną stronę internetową](lesson:website-salon), stali klienci łatwiej odnajdą sklep." },
      ],
    },
  ],
  howTo: {
    title: "Jak sprzedawać kosmetyki w salonie przez sklep VaraaAi: kroki",
    id: "jak-sprzedawac-kosmetyki-w-salonie-przez-sklep-varaaai-kroki",
    after: "co-przygotowac-zanim-dodasz-produkty-na-stronie-salonu",
    lead: "Pierwsze sześć kroków dodaje jeden produkt, ostatnie dwa udostępniają sklep i obsługują zamówienie. Kolejność jest taka jak w filmie z lekcji.",
    steps: [
      {
        name: "Otwórz „Products” i naciśnij „Add product”",
        text: "W panelu firmy dotknij „Products”. Na górze są „View shop”, „Copy link”, „Orders” i „Add product”, a niżej kilka liczb, na przykład produkty w promocji i wyświetlenia. Naciśnij „Add product”, żeby otworzyć formularz.",
        image: { src: shot("add-product-view-shop-copy-link"), alt: "Strona Products w panelu z przyciskiem Add product w złotym obrysie obok View shop, Copy link i Orders oraz kafelkami On sale i Views poniżej" },
      },
      {
        name: "Dodaj zdjęcia",
        text: "W „Photos” upuść zdjęcia w polu albo kliknij, żeby wybrać je z urządzenia. Możesz dodać do 8, a pierwsze jest okładką. Najwyraźniejsze zdjęcie daj na początek, bo klienci widzą je, zanim przeczytają choć słowo.",
        image: { src: shot("add-product-photos-up-to-8"), alt: "Puste pole Photos w złotym obrysie z napisem Drop photos here or click to choose i uwagą, że pierwsze zdjęcie to okładka, do 8 zdjęć" },
      },
      {
        name: "Wypełnij „Product name”, „Brand” i „Description”",
        text: "W „Details” wpisz „Product name” i „Brand”. W „Description” napisz korzyści, kluczowe składniki i sposób użycia. Klienci nie mogą nikogo zapytać, gdy zamawiają online, więc opis powinien odpowiadać na pytania, które zwykle zadają w salonie.",
        image: { src: shot("product-name-brand-description"), alt: "Sekcja Details z polami Product name i opcjonalnym Brand w złotym obrysie oraz polami Group i Description poniżej" },
      },
      {
        name: "Wpisz cenę i cenę regularną",
        text: "Przewiń do „Pricing”, wybierz walutę i wpisz cenę. Jeśli produkt jest w promocji, wpisz też starą cenę w „Regular price (when on sale)”. Gdy nie ma rabatu, zostaw to pole puste.",
        image: { src: shot("product-price-and-regular-price"), alt: "Sekcja Pricing z walutą ustawioną na EUR i polem Price (EUR) z wpisanym 18 w złotym obrysie oraz polem Regular price (when on sale) poniżej" },
      },
      {
        name: "W razie potrzeby włącz „Featured” lub „Sold out”",
        text: "W „Visibility” włącz „Featured”, żeby przypiąć produkt na górze sklepu. Gdy się skończy, włącz „Sold out”: produkt zostaje widoczny, ale nie można go zamówić. Oba przełączniki możesz zmieniać w każdej chwili.",
        image: { src: shot("featured-and-sold-out-switches"), alt: "Sekcja Visibility z przełącznikiem Featured w złotym obrysie oraz przełącznikami Sold out i Hide from shop poniżej" },
      },
      {
        name: "Naciśnij „Save product”",
        text: "Sprawdź podgląd „Customers will see” na dole strony, potem naciśnij „Save product”. Produkt pojawi się na twojej liście i w sklepie salonu.",
        image: { src: shot("customers-will-see-save-product"), alt: "Dół formularza produktu z przełącznikami widoczności, polem Video i przyciskiem Save product w złotym obrysie obok Cancel" },
      },
      {
        name: "Naciśnij „View shop” albo „Copy link”",
        text: "Wróć na górę „Products”. Naciśnij „View shop”, żeby zobaczyć sklep tak jak klienci, albo „Copy link”, żeby wysłać go klientom wiadomością lub w mediach społecznościowych. Zanim roześlesz link, otwórz sklep raz na własnym telefonie.",
      },
      {
        name: "Otwórz „Orders” i oznacz zamówienie jako wydane",
        text: "Gdy przyjdzie zamówienie, otwórz „Orders”, żeby zobaczyć, kto zamówił, co, jak zapłaci i jaka jest notatka. Gdy klient odbierze, naciśnij złoty przycisk oznaczający zamówienie jako wydane i zrealizowane, a w razie potrzeby „Print slip”. Zamówienie zrealizuj dopiero wtedy, gdy produkt naprawdę jest w rękach klienta, bo zrealizowane zamówienia liczą się do przychodów.",
        image: { src: shot("order-handed-over-print-slip"), alt: "Potwierdzone zamówienie płatne gotówką w salonie z imieniem klienta, oliwką do skórek, notatką klienta i złotym przyciskiem wydania i zrealizowania w złotym obrysie obok Print slip" },
      },
    ],
  },
  faq: [
    {
      q: "Gdzie klienci odbierają produkty kupione w salonie przez VaraaAi?",
      a: "W salonie. Sklep salonu działa tak: zamówienie online, odbiór w salonie, więc nic nie trzeba wysyłać. Klient zamawia online i odbiera produkt w salonie.",
    },
    {
      q: "Ile zdjęć może mieć produkt?",
      a: "Do 8 zdjęć na produkt. Pierwsze zdjęcie jest okładką, więc na początek daj najwyraźniejsze i najlepsze.",
    },
    {
      q: "Co robi włączenie „Featured”?",
      a: "Produkt zostaje przypięty na górze sklepu, więc klienci widzą go jako pierwszy. Użyj tego dla kilku produktów, które chcesz pokazać najbardziej, na przykład bestsellerów albo nowości.",
    },
    {
      q: "Czy mam usunąć produkt, którego chwilowo brakuje?",
      a: "Nie. Włącz „Sold out”: produkt zostaje widoczny w sklepie, ale nie można go zamówić. Gdy towar dotrze, wyłącz przełącznik i klienci znów mogą zamawiać.",
    },
    {
      q: "Klient odebrał zamówienie. Co nacisnąć w Orders?",
      a: "Naciśnij złoty przycisk przy tym zamówieniu, który oznacza je jako wydane i zrealizowane. Zamówienie przechodzi do zrealizowanych i liczy się do twoich przychodów. Jeśli potrzebujesz dokumentu, naciśnij też „Print slip”.",
    },
    {
      q: "Czy klienci dowiadują się, gdy zmienia się ich zamówienie?",
      a: "Tak, jeśli na stronie „Orders” zaznaczone jest pole „Email the customer”. Klient dostaje wtedy e-mail na każdym etapie zamówienia.",
    },
  ],
  related: ["email-marketing", "the-qua-tang-salon", "kho-hang", "fanpage"],
};

export default article;

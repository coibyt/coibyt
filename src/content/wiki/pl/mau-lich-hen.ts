import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-lich-hen/${name}.webp`;
const shot = (name: string) => `/wiki/mau-lich-hen/en/${name}.webp`;

const article: WikiArticle = {
  locale: "pl",
  slug: "kolory-wizyt-w-kalendarzu-salonu",
  lesson: "mau-lich-hen",
  category: "salon",
  title: "Kolory wizyt w kalendarzu salonu: odróżnij rezerwacje online od tych dodanych przez salon na pierwszy rzut oka",
  metaTitle: "Kolory wizyt w kalendarzu salonu: online i dodane ręcznie",
  metaDescription:
    "Jak zmienić kolory rezerwacji w Ustawieniach VaraaAi, żeby rezerwacje online różniły się od dodanych przez salon, i jak sprawdzić, kiedy je zrobiono.",
  keyword: "kolory wizyt w kalendarzu salonu",
  keywords: [
    "kolory rezerwacji w VaraaAi",
    "jak odróżnić rezerwacje online od ręcznych",
    "kalendarz salonu z kolorami",
    "kiedy klient zarezerwował wizytę",
    "zmiana kolorów rezerwacji w kalendarzu",
    "co znaczy zarezerwowano online",
  ],
  excerpt: "Otwórz „Ustawienia”, znajdź kartę „Booking colours” i wybierz kolor dla każdego rodzaju rezerwacji. Dotknij rezerwacji, żeby zobaczyć, kiedy ją zrobiono.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-cat-toc-nam-cho-khach-trong-tiem-sang-trong"),
    alt: "Brodaty fryzjer w kamizelce strzyże nożyczkami i grzebieniem uśmiechniętego mężczyznę w skórzanym fotelu obok okna w mosiężnej ramie",
  },
  takeaways: [
    "W kalendarzu rezerwacje **„Booked online by customers”** i rezerwacje **„Added by the salon”** mają różne kolory, a kolor każdego z nich wybierasz sam.",
    "Gdzie to zmienisz: **„Ustawienia”**, część „Look & colours”, karta **„Booking colours”**.",
    "Każdy rodzaj ma własny kolor tła i tekstu. Dotknij gotowego koloru albo użyj „Background” i „Text”, żeby wybrać własny.",
    "Jeśli oba rodzaje dostaną ten sam kolor, system przypomni, żeby zmienić jeden z nich.",
    "Dotknij rezerwacji, żeby przeczytać wiersz „Booked online at …” albo „Added by the salon at …”.",
  ],
  intro: [
    "Właścicielki i właściciele salonów szukają sposobu na zmianę kolorów wizyt w kalendarzu salonu z bardzo zwykłego powodu: kalendarz jest pełen bloków i nie widać, które klienci zarezerwowali online, a które ktoś w salonie wpisał po telefonie. Oba rodzaje powinny wyglądać inaczej, bo pokazują, jak klienci do ciebie trafiają.",
    "Ten poradnik opiera się na lekcji VaraaAi Academy „Own colours for online bookings”. Wybierzesz kolor dla każdego rodzaju rezerwacji, sprawdzisz efekt, zanim wrócisz do kalendarza, i dowiesz się, jak zobaczyć, kiedy dokładnie zrobiono rezerwację.",
  ],
  sections: [
    {
      id: "rezerwacja-online-i-dodana-przez-salon-dwa-rodzaje-wizyt-na",
      title: "Rezerwacja online i dodana przez salon: dwa rodzaje wizyt na jednej stronie",
      blocks: [
        { p: "Każda rezerwacja w VaraaAi pochodzi z jednego z dwóch źródeł. Karta „Booking colours” opisuje każde z nich w krótkim wierszu:" },
        {
          table: {
            head: ["Rodzaj rezerwacji", "Co to jest", "Ikona na bloku"],
            rows: [
              ["„Booked online by customers”", "Rezerwacje zrobione na stronie rezerwacji lub na stronie internetowej", "Kula ziemska"],
              ["„Added by the salon”", "Rezerwacje dodane przez właściciela lub zespół", "Osoba z piórem"],
            ],
          },
        },
        { img: { src: shot("two-kinds-of-bookings-two-colours"), alt: "Kalendarz dnia z trzema osobami z zespołu, fioletowymi blokami rezerwacji i jednym zielonym blokiem z ikoną kuli ziemskiej w złotym obrysie", caption: "W filmie z lekcji rezerwacje zrobione online są zielone, a dodane przez salon fioletowe." } },
        { p: "Rezerwacje dodane przez salon to zwykle klienci dzwoniący albo wchodzący bez umówienia, wpisani przez przytrzymanie wolnego terminu w kalendarzu. Jak je dodawać, opisuje poradnik o [kalendarzu wizyt w salonie](lesson:lich-hen)." },
      ],
    },
    {
      id: "dlaczego-kolory-wizyt-w-kalendarzu-salonu-sie-przydaja",
      title: "Dlaczego kolory wizyt w kalendarzu salonu się przydają",
      blocks: [
        { p: "Ikona kuli ziemskiej już pokazuje, skąd pochodzi rezerwacja, ale ikony są małe. Na ekranie telefonu w środku pracowitego dnia oko łapie przede wszystkim kolor. Dwa wyraźnie różne kolory pozwalają odczytać trzy rzeczy bez dotykania żadnego bloku:" },
        {
          ul: [
            "**Jak działa twoja rezerwacja online.** Kalendarz w całości w kolorze „Added by the salon” oznacza, że klienci nadal muszą dzwonić, a twój link do rezerwacji do nich nie dociera.",
            "**Które rezerwacje wpisał ktoś z salonu.** Jeśli coś w takiej rezerwacji jest niejasne, zapytaj najpierw swój zespół. W rezerwacji online usługę i godzinę wybrał sam klient.",
            "**Kto z zespołu dostaje najwięcej rezerwacji online.** W widoku dnia każda osoba ma swoją kolumnę, więc kolory w kolumnie to pokazują.",
          ],
        },
        { p: "Jeśli większość rezerwacji nadal ma kolor „Added by the salon”, następny krok to umieszczenie [linku do rezerwacji online](lesson:chia-se-link) w kilku dodatkowych miejscach albo wydrukowanie [plakatu z kodem QR do rezerwacji](lesson:poster-qr) na ladę." },
      ],
    },
    {
      id: "jak-wybrac-czytelne-kolory-rezerwacji",
      title: "Jak wybrać czytelne kolory rezerwacji",
      blocks: [
        { p: "Każdy wiersz karty „Booking colours” ma zestaw gotowych kolorów, oznaczonych „Aa”, żeby było widać, jak razem wyglądają tło i tekst. W filmie z lekcji każdy rodzaj rezerwacji ma ich osiem. Pod nimi są „Background” i „Text” dla tych, którzy chcą wymieszać zupełnie inny kolor." },
        { img: { src: shot("ready-made-colours-booked-online"), alt: "Wiersz Booked online by customers z ośmioma gotowymi kolorami oznaczonymi Aa w złotym obrysie i przyciskami Background oraz Text poniżej", caption: "Każdy gotowy kolor to dopasowana para: kolor tła i kolor tekstu." } },
        { p: "Kilka zasad, które wynikają z codziennej pracy z kalendarzem:" },
        {
          ul: [
            "**Zadbaj, żeby oba rodzaje wyraźnie się różniły.** Zimny i ciepły kolor łatwiej odróżnić niż dwa odcienie tego samego. Jeśli wybierzesz takie same kolory dla obu, system ostrzeże, że trzeba zmienić jeden.",
            "**Tekst musi być czytelny na tle.** Gdy wybierasz własne „Background” i „Text”, sprawdź „Preview”, czy imiona klientów i godziny nadal są dobrze widoczne.",
            "**Cały zespół używa tego samego kodu.** Kolory pomagają tylko wtedy, gdy wszyscy wiedzą, co który znaczy. Po zmianie powiedz o tym zespołowi.",
          ],
        },
        { note: "Rezerwacje zrealizowane i te, na które klient nie przyszedł, zachowują własne kolory statusu. Kolory wybrane tutaj pokazują, skąd pochodzi rezerwacja, i nie zastępują kolorów statusu.", kind: "info", title: "Kolory statusu się nie zmieniają" },
      ],
    },
    {
      id: "kiedy-klient-zrobil-rezerwacje-sprawdz-w-szczegolach-wizyty",
      title: "Kiedy klient zrobił rezerwację: sprawdź w szczegółach wizyty",
      blocks: [
        { p: "Kolor mówi, skąd pochodzi rezerwacja. Żeby dowiedzieć się, kiedy ją zrobiono, dotknij rezerwacji w kalendarzu. W szczegółach, tuż pod datą i godziną wizyty, jest mały wiersz:" },
        {
          table: {
            head: ["Rodzaj rezerwacji", "Wiersz w szczegółach", "Przykład z filmu z lekcji"],
            rows: [
              ["Rezerwacja online", "„Booked online at …”", "Booked online at 09:47, 16/11/2026"],
              ["Dodana przez salon", "„Added by the salon at …”", "Added by the salon at 09:53, 16/11/2026"],
            ],
          },
        },
        { img: { src: shot("booked-online-at-in-booking-details"), alt: "Szczegóły rezerwacji Gel pedicure za 55,00 € z wierszem Booked online at 09:47, 16/11/2026 i ikoną kuli ziemskiej w złotym obrysie" } },
        { p: "Wiersz podaje i godzinę, i datę, więc wiesz dokładnie, kiedy rezerwację utworzono. To pomaga w kilku konkretnych sytuacjach:" },
        {
          ul: [
            "Gdy klient mówi, że rezerwował dawno temu, a nikt w salonie tego nie pamięta, otwierasz rezerwację i czytasz dokładną chwilę.",
            "Gdy musisz porównać z terminem z [polityki anulowania salonu](lesson:thanh-toan-chinh-sach), masz jasny znacznik czasu zamiast domysłów.",
            "Gdy chcesz wiedzieć, o której porze dnia klienci zwykle rezerwują, patrzysz na ten wiersz w kilku ostatnich rezerwacjach online.",
          ],
        },
        { img: { src: shot("added-by-the-salon-at-in-booking-details"), alt: "Szczegóły rezerwacji masażu Relax za 70,00 € z wierszem Added by the salon at 09:53, 16/11/2026 i ikoną osoby w złotym obrysie", caption: "Przy rezerwacji wpisanej przez salon wiersz brzmi „Added by the salon at …”." } },
      ],
    },
    {
      id: "typowe-sytuacje-przy-zmianie-kolorow-rezerwacji",
      title: "Typowe sytuacje przy zmianie kolorów rezerwacji",
      blocks: [
        {
          table: {
            head: ["Sytuacja", "Co zrobić"],
            rows: [
              ["Nie możesz znaleźć miejsca, gdzie zmienia się kolory", "Otwórz „Ustawienia”, przewiń do „Look & colours” i znajdź kartę „Booking colours”"],
              ["System każe zmienić kolor", "Oba rodzaje mają te same kolory. Wybierz inny kolor w jednym z dwóch wierszy"],
              ["Żaden gotowy kolor ci nie odpowiada", "Użyj „Background” i „Text”, żeby wybrać własny"],
              ["Zrealizowane rezerwacje nie przyjęły nowego koloru", "Tak ma być: rezerwacje zrealizowane i te, na które klient nie przyszedł, zachowują własne kolory statusu"],
              ["Chcesz wiedzieć, kto utworzył rezerwację i kiedy", "Dotknij rezerwacji i przeczytaj „Booked online at …” albo „Added by the salon at …”"],
            ],
          },
        },
        { p: "Wybór kolorów to praca na jeden raz. Potem za każdym otwarciem kalendarza odczytasz, skąd pochodzi każda rezerwacja, gdy ręce są jeszcze zajęte klientem." },
      ],
    },
  ],
  howTo: {
    title: "Jak zmienić kolory rezerwacji w Ustawieniach VaraaAi krok po kroku",
    id: "jak-zmienic-kolory-rezerwacji-w-ustawieniach-varaaai-krok-po",
    after: "dlaczego-kolory-wizyt-w-kalendarzu-salonu-sie-przydaja",
    lead: "Pięć kroków idzie za filmem z lekcji, od „Ustawień” do sprawdzenia efektu w kalendarzu.",
    steps: [
      {
        name: "Otwórz „Ustawienia” i znajdź kartę „Booking colours”",
        text: "W panelu otwórz „Ustawienia” i przewiń do „Look & colours”. Znajdź kartę „Booking colours”. Ma dwa wiersze: u góry „Booked online by customers”, niżej „Added by the salon”.",
        image: { src: shot("booking-colours-card-in-settings"), alt: "Karta Booking colours w Ustawieniach z wierszem Booked online by customers w złotym obrysie, wyborem kolorów poniżej i wierszem Added by the salon" },
      },
      {
        name: "Wybierz kolor dla „Booked online by customers”",
        text: "W wierszu „Booked online by customers” dotknij jednego z gotowych kolorów. Jeśli chcesz czegoś zupełnie innego, użyj „Background” i „Text”, żeby wybrać własny. Do tego rodzaju pasuje jaskrawy kolor, bo to rezerwacje, które wpłynęły bez żadnego wpisywania po stronie salonu.",
        image: { src: shot("background-and-text-colour-buttons"), alt: "Przyciski Background i Text pod wyborem kolorów w wierszu Booked online by customers w złotym obrysie, a poniżej wiersz Added by the salon" },
      },
      {
        name: "Wybierz kolor dla „Added by the salon”",
        text: "Zrób to samo w wierszu „Added by the salon”: dotknij gotowego koloru albo użyj „Background” i „Text”. Wybierz inny ton niż w wierszu wyżej. Jeśli oba rodzaje dostaną ten sam kolor, system przypomni, żeby zmienić jeden z nich.",
        image: { src: shot("colours-for-added-by-the-salon"), alt: "Wiersz Added by the salon z gotowymi kolorami i przyciskami Background oraz Text w złotym obrysie, a poniżej Preview" },
      },
      {
        name: "Sprawdź efekt w „Preview”",
        text: "„Preview” tuż poniżej pokazuje dwa przykładowe bloki, jeden dla rezerwacji zrobionej online, drugi dodanej przez salon, w kolorach, które przed chwilą wybrano. Sprawdź, czy wyraźnie się różnią i czy tekst łatwo przeczytać.",
        image: { src: shot("preview-of-both-booking-colours"), alt: "Preview w złotym obrysie z zielonym blokiem przykładowym oznaczonym jako zarezerwowany online przez klientów i jasnofioletowym oznaczonym jako dodany przez salon" },
      },
      {
        name: "Otwórz rezerwację, żeby zobaczyć, kiedy ją zrobiono",
        text: "Wróć na stronę „Rezerwacje” i dotknij dowolnej rezerwacji. W szczegółach zobaczysz wiersz „Booked online at …” albo „Added by the salon at …” z godziną i datą utworzenia rezerwacji.",
      },
    ],
  },
  faq: [
    {
      q: "Gdzie zmienię kolory wizyt w kalendarzu salonu w VaraaAi?",
      a: "Otwórz „Ustawienia”, przewiń do „Look & colours” i znajdź kartę „Booking colours”. Tam każdy rodzaj rezerwacji ma własny kolor tła i tekstu do wyboru.",
    },
    {
      q: "Które dwa rodzaje rezerwacji dostają różne kolory?",
      a: "„Booked online by customers”, czyli rezerwacje zrobione na stronie rezerwacji lub na stronie internetowej, oraz „Added by the salon”, czyli rezerwacje dodane przez właściciela lub zespół. Kolor mówi, skąd pochodzi rezerwacja.",
    },
    {
      q: "Jak sprawdzić, kiedy zrobiono rezerwację?",
      a: "Dotknij rezerwacji w kalendarzu i przeczytaj wiersz „Booked online at …”. Przy rezerwacji dodanej przez salon wiersz brzmi „Added by the salon at …”. Oba podają godzinę i datę utworzenia rezerwacji.",
    },
    {
      q: "Co się stanie, jeśli wybiorę ten sam kolor dla obu rodzajów rezerwacji?",
      a: "System przypomni, żeby zmienić jeden z nich. Wybierz inny gotowy kolor w jednym z dwóch wierszy i sprawdź efekt w „Preview”.",
    },
    {
      q: "Czy zrealizowane rezerwacje i te, na które klient nie przyszedł, zmienią się na nowy kolor?",
      a: "Nie. Rezerwacje zrealizowane i te, na które klient nie przyszedł, zachowują własne kolory statusu. Kolory z karty „Booking colours” tylko odróżniają rezerwacje online od dodanych przez salon.",
    },
    {
      q: "Czy mogę użyć koloru, którego nie ma wśród gotowych?",
      a: "Tak. W każdym wierszu użyj „Background” i „Text”, żeby wybrać kolory, które chcesz, a potem sprawdź efekt w „Preview”.",
    },
  ],
  related: ["lich-hen", "thanh-toan-hoa-don", "chia-se-link", "khach-hang"],
};

export default article;

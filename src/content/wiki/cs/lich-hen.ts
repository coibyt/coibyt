import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lich-hen/${name}.webp`;
const shot = (name: string) => `/wiki/lich-hen/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "objednavkovy-kalendar-pro-salon",
  lesson: "lich-hen",
  category: "salon",
  title: "Objednávkový kalendář pro salon: zobrazení podle stylistek, telefonické rezervace a přesouvání termínů",
  metaTitle: "Objednávkový kalendář pro salon: rezervace a přesuny",
  metaDescription:
    "Jak používat stránku Rezervace ve VaraaAi v salonu: sloupec pro každou stylistku, zobrazení den, týden a měsíc, telefonní rezervace a přesouvání termínů.",
  keyword: "objednávkový kalendář pro salon",
  keywords: [
    "software pro objednávání v salonu",
    "online objednávkový kalendář pro nehtové studio",
    "přidat rezervaci pro klienta z telefonu",
    "zobrazení rezervací podle zaměstnance",
    "přesunout termín klienta",
    "označit klienta jako nedostavení se",
    "kalendář salonu v telefonu",
  ],
  excerpt: "Jeden sloupec pro každého zaměstnance, jeden blok pro každou rezervaci. Podržte prázdný čas a přidáte rezervaci, klepnutím na rezervaci ji upravíte a přetažením přesunete.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("salon-toc-co-dien-tho-dang-lam-toc-cho-khach"),
    alt: "V klasickém salonu se zlacenými zrcadly a lustrem češe kadeřnice blonďatou klientku, která sedí ve fialovém sametovém křesle",
  },
  takeaways: [
    "Stránka **„Rezervace“** dává každému zaměstnanci sloupec a každé rezervaci blok, takže jediným pohledem uvidíte celý den.",
    "Blok s **ikonou zeměkoule** si zákazník rezervoval online. Ostatní přidal salon.",
    "Rezervaci pro klienta, který volá nebo přišel bez objednání, přidáte tak, že **asi vteřinu podržíte prázdný čas** ve správném sloupci zaměstnance.",
    "Klepnutím na rezervaci ji upravíte: „Pay at the counter“, „Complete“, „No-show“ nebo „Cancel“.",
    "Rezervaci přesunete **přetažením jejího bloku** na nový čas. Před přesunem vás systém požádá o potvrzení.",
  ],
  intro: [
    "Objednávkový kalendář pro salon je užitečný, jen když ve chvíli, kdy zazvoní telefon, odpoví na tři otázky: kdo dnes koho obsluhuje, které časy jsou volné a kam má volající přijít. Papírový diář to zvládne s jednou stylistkou. Přidejte druhou a třetí a k tomu klienty, kteří se objednávají online o půlnoci, a diář se zaplní škrty a dvojitými rezervacemi.",
    "Tento návod vychází z lekce VaraaAi Academy „Bookings: view, add and update“. Naučíte se číst stránku Rezervace, přidat v telefonu rezervaci pro klienta, který volá, aktualizovat stav po každém klientovi a přesunout termín na jiný čas.",
  ],
  sections: [
    {
      id: "zobrazeni-rezervaci-podle-zamestnancu-co-ukazuje-stranka-rez",
      title: "Zobrazení rezervací podle zaměstnanců: co ukazuje stránka „Rezervace“",
      blocks: [
        { p: "Stránka „Rezervace“ je místo, kde majitel i tým pracují každý den. Sloupce jsou zaměstnanci, řádky hodiny a každá rezervace je blok tam, kde se obojí potkává. Blok ukazuje čas začátku a konce, jméno klienta a službu." },
        { img: { src: shot("bookings-calendar-one-column-per-staff"), alt: "Stránka Bookings v telefonu se sloupci Emma, Sofia a Léa, bloky rezervací s časy, jmény a službami a počítadly 4 appts, 4 done a 250,00 € ve zlatém rámečku (anglické zobrazení)", caption: "Tři počítadla nahoře: dnešní rezervace, kolik jich je hotových a očekávané tržby." } },
        {
          table: {
            head: ["Prvek", "Význam"],
            rows: [
              ["Tři počítadla nahoře", "Dnešní rezervace, kolik jich je hotových a očekávané tržby"],
              ["Blok s ikonou zeměkoule", "Zákazník rezervoval online"],
              ["Blok bez zeměkoule", "Přidal salon"],
              ["Jména zaměstnanců nahoře", "Klepnutím skryjete nebo zobrazíte sloupec dané osoby; „Skrýt vše“ skryje všechny sloupce"],
              ["Lišta dole", "Šipky pro změnu dne, datum pro výběr libovolného dne a tři zobrazení „Den“, „Týden“ a „Měsíc“"],
            ],
          },
        },
        { img: { src: shot("tap-staff-name-to-hide-column"), alt: "Řada tlačítek nad kalendářem, Hide all, Emma, Sofia a Léa, ve zlatém rámečku nad počítadly a třemi sloupci dne (anglické zobrazení)", caption: "Klepnutím na jméno zaměstnance skryjete nebo zobrazíte jeho sloupec." } },
        { p: "Nad kalendářem je malý řádek „Calendar shown in the salon's time“ s časovým pásmem a vaším aktuálním místním časem. Časové pásmo vychází ze země, kterou jste vybrali při [registraci salonu](lesson:dang-ky-salon), takže majitel na cestách vidí kalendář v čase salonu." },
        { p: "Oba druhy rezervací mají také dvě různé barvy, takže na první pohled poznáte, které si klienti rezervovali sami. Barvu každého druhu si můžete zvolit; viz návod na [barvy rezervací](lesson:mau-lich-hen)." },
      ],
    },
    {
      id: "denni-tydenni-nebo-mesicni-zobrazeni-ktere-kdy-pouzit",
      title: "Denní, týdenní nebo měsíční zobrazení: které kdy použít",
      blocks: [
        { p: "Tři zobrazení na spodní liště odpovídají na tři různé otázky. Takto zapadají do běžného pracovního týdne:" },
        {
          table: {
            head: ["Zobrazení", "Co vidíte", "K čemu se hodí"],
            rows: [
              ["„Den“", "Jeden sloupec pro každého zaměstnance, každá rezervace podle hodin", "Řízení dne a zařazování telefonních klientů do volných časů"],
              ["„Týden“", "Jeden sloupec pro každý den s rezervacemi celého týdne", "Zjistit, které dny jsou rušné a které klidné, při plánování personálu"],
              ["„Měsíc“", "Celý měsíc s počtem rezervací v každém dni", "Plánování dopředu a hledání volného dne pro klienta, který rezervuje s velkým předstihem"],
            ],
          },
        },
        { img: { src: shot("bookings-week-view"), alt: "Stránka Bookings v týdenním zobrazení se sloupci pondělí, úterý a středa, fialovými bloky rezervací a zeleným blokem s ikonou zeměkoule online rezervace (anglické zobrazení)" } },
        { img: { src: shot("bookings-month-view"), alt: "Stránka Bookings v měsíčním zobrazení se dny listopadu, vybraným 16. a malými značkami pod dny, které mají rezervace (anglické zobrazení)", caption: "V zobrazení „Měsíc“ každý den ukazuje, kolik má rezervací." } },
        { note: "U většího týmu je denní zobrazení v telefonu přeplněné. Klepnutím na jména lidí, kteří dnes nepracují, jejich sloupce skryjete a obrazovka ukáže jen ty, kdo mají klienty.", kind: "tip", title: "Skryjte sloupce, abyste viděli víc" },
      ],
    },
    {
      id: "jak-pridat-rezervaci-pro-klienty-z-telefonu-nebo-bez-objedna",
      title: "Jak přidat rezervaci pro klienty z telefonu nebo bez objednání",
      blocks: [
        { p: "Online rezervace se na stránce objeví samy. Ale každý salon má i klienty, kteří volají, a klienty, kteří přijdou z ulice. Pro ně rezervaci přidáte sami, aby si stejný čas nemohl rezervovat nikdo jiný." },
        { p: "Asi vteřinu podržte prázdný čas v kalendáři. Otevře se formulář „Book for a customer“ v čase a ve sloupci zaměstnance, na který jste klepli, takže nemusíte znovu vybírat datum a čas. Formulář má tato pole:" },
        {
          table: {
            head: ["Pole", "Poznámky"],
            rows: [
              ["„Service“", "Vybírá se z nabídky služeb salonu. Cena služby se zobrazí hned pod tím"],
              ["„Customer name“", "Jméno, které stylistka řekne, když klient přijde"],
              ["„Phone number“", "Aby salon mohl klienta zastihnout, kdyby se něco změnilo"],
              ["Email", "Nepovinné. Potřebné, pokud chcete poslat potvrzovací e-mail"],
              ["Note", "Nepovinné"],
            ],
          },
        },
        { img: { src: shot("book-for-a-customer-form"), alt: "Formulář Book for a customer s poli Service a Service price, polem Customer name ve zlatém rámečku a pod ním Phone number, Email (optional) a Note (optional) (anglické zobrazení)" } },
        { p: "Pokud chcete, aby klient dostal potvrzení a připomenutí, zadejte jeho e-mail a zaškrtněte „Send the customer a confirmation and reminder emails“. Klient, který se objednal telefonicky, nemá nic, k čemu by se vrátil, a potvrzovací e-mail tuto mezeru zaplní." },
        { img: { src: shot("send-confirmation-and-reminder-emails"), alt: "Spodní část formuláře Book for a customer s políčkem Send the customer a confirmation and reminder emails ve zlatém rámečku a pod ním tlačítky Book a Cancel (anglické zobrazení)" } },
      ],
    },
    {
      id: "aktualizace-stavu-dokoncit-nedostaveni-se-zrusit",
      title: "Aktualizace stavu: dokončit, nedostavení se, zrušit",
      blocks: [
        { p: "Klepnutím na rezervaci otevřete její detail: službu, čas, zaměstnance a celkovou částku k výběru. Malý řádek říká, kdy byla rezervace vytvořena, buď „Booked online at …“, nebo „Added by the salon at …“." },
        { img: { src: shot("added-by-the-salon-at"), alt: "Detail rezervace masáže Relax za 70,00 € s řádkem Added by the salon at 09:53, 16/11/2026 ve zlatém rámečku a pod ním celkovou částkou k výběru a tlačítky stavu (anglické zobrazení)", caption: "Řádek „Added by the salon at …“ říká, že rezervaci zadal salon, a kdy." } },
        { p: "Níže jsou čtyři tlačítka. Po každém klientovi stiskněte to správné a počítadlo hotových nahoře na stránce bude na konci dne správně:" },
        {
          table: {
            head: ["Tlačítko", "Kdy ho stisknout"],
            rows: [
              ["„Pay at the counter“", "Klient byl obsloužen a přichází zaplatit k pultu"],
              ["„Complete“", "Klient přišel a byl obsloužen a vy rezervaci označíte jako hotovou"],
              ["„No-show“", "Klient nepřišel. Zaznamená se to, takže uvidíte, kdo má sklon rezervace zameškávat"],
              ["„Cancel“", "Termín už nebude"],
            ],
          },
        },
        { p: "Rezervaci, ke které klient nepřišel, nemažte ani neignorujte. Stiskněte „No-show“, aby byla zaznamenána. Po několika takových případech máte s daným klientem o čem konkrétně mluvit a důvod zvážit [storno podmínky salonu](lesson:thanh-toan-chinh-sach)." },
        { p: "„Pay at the counter“ otevře pokladnu a fakturaci, o nichž pojednává návod na [přijímání plateb a faktury u pultu](lesson:thanh-toan-hoa-don). V detailu je také tlačítko „Report income“, kam zaměstnanci zadávají, co vybrali; viz návod na [hlášení tržeb zaměstnanců](lesson:doanh-thu-nhan-vien)." },
      ],
    },
    {
      id: "presunuti-terminu-klienta-a-dalsi-kazdodenni-situace",
      title: "Přesunutí termínu klienta a další každodenní situace",
      blocks: [
        { p: "Klienti žádají o změnu času každý den. Nemusíte rezervaci rušit a vytvářet znovu. Přetáhněte blok rezervace na nový čas, systém se zeptá „Move this booking?“ a vy potvrdíte. Tato otázka vás chrání před prstem, který na telefonu blok omylem přetáhne." },
        { img: { src: shot("drag-booking-to-new-time"), alt: "Denní kalendář s blokem Classic lashes Anny Müller v 13:15–14:45 v prostředním sloupci ve zlatém rámečku, připravený k přetažení na jiný čas" } },
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Klient volá s rezervací, zatímco máte zaneprázdněné ruce", "Asi vteřinu podržte prázdný čas u správného zaměstnance, vyplňte jméno a telefonní číslo a stiskněte „Book“"],
              ["Klient chce přijít o hodinu později", "Přetáhněte blok rezervace na nový čas a potvrďte, až se systém zeptá"],
              ["Čas uplynul a klient nepřišel", "Otevřete rezervaci a stiskněte „No-show“"],
              ["Chcete vědět, zda rezervaci vytvořil klient, nebo salon", "Hledejte na bloku ikonu zeměkoule, nebo otevřete detail a přečtěte „Booked online at …“ či „Added by the salon at …“"],
              ["Potřebujete vidět jiný den", "Použijte šipky na spodní liště, nebo klepněte na datum a vyberte libovolný den"],
            ],
          },
        },
        { p: "Stránka Rezervace se plní, jen když mají klienti jak rezervovat. Pokud většinu rezervací stále přidává salon, umístěte [odkaz na online rezervaci](lesson:chia-se-link) na více míst, aby si klienti rezervovali sami a vy jste méně telefonovali." },
      ],
    },
  ],
  howTo: {
    title: "Jak používat stránku Rezervace jako objednávkový kalendář pro salon",
    id: "jak-pouzivat-stranku-rezervace-jako-objednavkovy-kalendar-pr",
    after: "zobrazeni-rezervaci-podle-zamestnancu-co-ukazuje-stranka-rez",
    lead: "Šest kroků následuje video k lekci, od zobrazení kalendáře po přidávání, aktualizaci a přesouvání rezervací. Všechny fungují v telefonu.",
    steps: [
      {
        name: "Otevřete „Rezervace“",
        text: "Na nástěnce klepněte na „Rezervace“. Každý zaměstnanec má sloupec a každá rezervace je blok. Nahoře vidíte dnešní rezervace, kolik jich je hotových a očekávané tržby.",
      },
      {
        name: "Rozlište online rezervace a rezervace salonu",
        text: "Blok s ikonou zeměkoule si zákazník rezervoval online; ostatní přidal salon. Klepnutím na jméno zaměstnance nahoře skryjete nebo zobrazíte jeho sloupec, když chcete přehlednější pohled.",
        image: { src: shot("booked-online-globe-icon"), alt: "Denní kalendář se zeleným blokem v 15:00–16:15 s ikonou zeměkoule ve zlatém rámečku, zatímco fialové bloky přidal salon (anglické zobrazení)" },
      },
      {
        name: "Změňte den a zobrazení na spodní liště",
        text: "Na spodní liště klepněte na šipky a přejdete na jiný den, nebo klepněte na datum a vyberte libovolný den. Vpravo jsou tři zobrazení: „Den“, „Týden“ a „Měsíc“.",
        image: { src: shot("bottom-bar-day-week-month"), alt: "Spodní lišta stránky Bookings s šipkami dnů, datem Mon, 11/16 a tlačítky Day, Week a Month ve zlatém rámečku (anglické zobrazení)" },
      },
      {
        name: "Podržte prázdný čas a přidejte rezervaci",
        text: "Asi vteřinu podržte prázdný čas ve správném čase a správném sloupci zaměstnance. V „Book for a customer“ vyberte „Service“ a zadejte „Customer name“ a „Phone number“. Chcete-li poslat potvrzení, přidejte e-mail a zaškrtněte políčko pod ním, pak stiskněte „Book“.",
        image: { src: shot("hold-empty-slot-to-add-booking"), alt: "Denní kalendář s prázdným časem kolem 16:00 ve druhém sloupci zaměstnance ve zlatém rámečku, místo, které je třeba podržet pro vytvoření rezervace" },
      },
      {
        name: "Klepněte na rezervaci a upravte její stav",
        text: "Klepnutím na rezervaci uvidíte službu, čas a celkovou částku k výběru. Když je klient obsloužen, stiskněte „Pay at the counter“ nebo „Complete“. Když nepřijde, stiskněte „No-show“, a když chcete rezervaci zrušit, stiskněte „Cancel“.",
        image: { src: shot("pay-at-the-counter-complete-no-show-cancel"), alt: "Detail rezervace s tlačítkem Pay at the counter ve zlatém rámečku vedle Complete, No-show a Cancel a pod nimi lištou Report income (anglické zobrazení)" },
      },
      {
        name: "Přetažením rezervaci přesuňte",
        text: "Chcete-li rezervaci přesunout, přetáhněte její blok na nový čas a pusťte. Před přesunem vás systém požádá o potvrzení. Nový čas klientovi řekněte hned, abyste si oba pamatovali stejný.",
      },
    ],
  },
  faq: [
    {
      q: "Jak v objednávkovém kalendáři pro salon přidám v telefonu rezervaci pro klienta, který volá?",
      a: "Na stránce „Rezervace“ asi vteřinu podržte prázdný čas. Otevře se „Book for a customer“ v čase a sloupci zaměstnance, na který jste klepli. Vyberte službu, zadejte jméno zákazníka a telefonní číslo a stiskněte „Book“.",
    },
    {
      q: "Co znamená ikona zeměkoule u rezervace?",
      a: "Znamená, že si zákazník rezervoval online. Rezervace přidané salonem mají jinou ikonu a barvu, takže je v kalendáři od sebe poznáte.",
    },
    {
      q: "Které tlačítko stisknout, když klient nepřijde?",
      a: "Otevřete rezervaci klienta a stiskněte „No-show“. Zaznamená se to, takže uvidíte, kteří klienti mají sklon termíny zameškávat.",
    },
    {
      q: "Jak přesunu termín klienta na jiný čas?",
      a: "Přetáhněte blok rezervace v kalendáři na nový čas. Před přesunem vás systém požádá o potvrzení a po potvrzení se rezervace přesune.",
    },
    {
      q: "Dostane klient potvrzovací e-mail, když rezervaci přidám sám?",
      a: "Ano, pokud zadáte e-mail klienta a v „Book for a customer“ zaškrtnete „Send the customer a confirmation and reminder emails“. E-mail je nepovinný a rezervace se vytvoří, i když ho necháte prázdný.",
    },
    {
      q: "Jak zjistím, kdy byla rezervace vytvořena?",
      a: "Klepnutím na rezervaci otevřete její detail. Malý řádek říká „Booked online at …“ u rezervací, které si klienti vytvořili sami, nebo „Added by the salon at …“ u rezervací, které zadal salon.",
    },
  ],
  related: ["mau-lich-hen", "thanh-toan-hoa-don", "doanh-thu-nhan-vien", "khach-hang"],
};

export default article;

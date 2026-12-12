import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-lich-hen/${name}.webp`;
const shot = (name: string) => `/wiki/mau-lich-hen/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "barvy-rezervaci-v-kalendari",
  lesson: "mau-lich-hen",
  category: "salon",
  title: "Barvy rezervací v kalendáři VaraaAi: rozlište online rezervace od těch, které přidal salon, na první pohled",
  metaTitle: "Barvy rezervací v kalendáři: online a přidané salonem",
  metaDescription:
    "Jak v Nastavení VaraaAi změnit barvy rezervací v kalendáři, aby se online rezervace odlišily od těch, které přidal salon, a jak zjistit, kdy která vznikla.",
  keyword: "barvy rezervací v kalendáři",
  keywords: [
    "rozlišit online rezervace od rezervací salonu",
    "barevný kalendář salonu",
    "zjistit, kdy si klient rezervoval termín",
    "nastavení vzhledu a barev kalendáře",
    "co znamená rezervováno online",
    "změna barev v rezervačním systému",
  ],
  excerpt: "Otevřete „Nastavení“, najděte kartu „Booking colours“ a vyberte barvu pro každý druh rezervace. Klepnutím na rezervaci zjistíte, kdy vznikla.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-cat-toc-nam-cho-khach-trong-tiem-sang-trong"),
    alt: "Vousatý holič ve vestě stříhá nůžkami a hřebenem usmívajícího se muže v kožené židli u okna s mosazným rámem",
  },
  takeaways: [
    "V kalendáři mají rezervace **„Booked online by customers“** a rezervace **„Added by the salon“** každá jinou barvu a barvu pro každou z nich si zvolíte sami.",
    "Kde je změníte: **„Nastavení“**, část „Look & colours“, karta **„Booking colours“**.",
    "Každý druh má vlastní barvu pozadí a písma. Klepněte na hotovou barvu, nebo si přes „Background“ a „Text“ vyberte vlastní.",
    "Pokud obě skupiny skončí se stejnou barvou, systém vám připomene, že jednu z nich máte změnit.",
    "Klepněte na rezervaci a přečtěte si řádek „Booked online at …“ nebo „Added by the salon at …“.",
  ],
  intro: [
    "Majitelé salonů hledají, jak změnit barvy rezervací v kalendáři, z docela obyčejného důvodu: kalendář je plný bloků a na první pohled nepoznáte, které si zákazníci zarezervovali online a které někdo ze salonu zapsal po telefonátu. Oba druhy si zaslouží vypadat jinak, protože vám říkají, jak se k vám zákazníci dostávají.",
    "Tento návod vychází z lekce VaraaAi Academy „Own colours for online bookings“. Vyberete barvu pro každý druh rezervace, před návratem do kalendáře zkontrolujete výsledek a dozvíte se, jak zjistit, kdy přesně rezervace vznikla.",
  ],
  sections: [
    {
      id: "rezervace-online-a-pridane-salonem-dva-druhy-rezervaci-na-je",
      title: "Rezervace online a přidané salonem: dva druhy rezervací na jedné stránce",
      blocks: [
        { p: "Každá rezervace ve VaraaAi pochází z jednoho ze dvou zdrojů. Karta „Booking colours“ popisuje každý z nich jedním krátkým řádkem:" },
        {
          table: {
            head: ["Druh rezervace", "Co to je", "Ikona na bloku"],
            rows: [
              ["„Booked online by customers“", "Rezervace vytvořené na rezervační stránce nebo na webu", "Zeměkoule"],
              ["„Added by the salon“", "Rezervace, které přidal majitel salonu nebo personál", "Postava s perem"],
            ],
          },
        },
        { img: { src: shot("two-kinds-of-bookings-two-colours"), alt: "Denní kalendář tří zaměstnanců s fialovými bloky rezervací a jedním zeleným blokem s ikonou zeměkoule, orámovaným zlatě", caption: "Ve videu k lekci jsou rezervace vytvořené online zelené a rezervace přidané salonem fialové." } },
        { p: "Rezervace přidané salonem jsou obvykle telefonní zákazníci nebo ti, kdo přišli bez objednání. Zadáváte je podržením prázdného místa v kalendáři. Jak na to, najdete v návodu ke [kalendáři rezervací salonu](lesson:lich-hen)." },
      ],
    },
    {
      id: "proc-pomaha-barevne-odliseny-kalendar-salonu",
      title: "Proč pomáhá barevně odlišený kalendář salonu",
      blocks: [
        { p: "Ikona zeměkoule už ukazuje, odkud rezervace přišla, jenže ikony jsou malé. Na displeji telefonu uprostřed rušného dne si oko všimne nejdřív barvy. Dvě zřetelně odlišné barvy vám umožní přečíst tři věci, aniž byste klepli na jediný blok:" },
        {
          ul: [
            "**Jak si vede váš kanál pro online rezervace.** Kalendář, kde je všechno „Added by the salon“, znamená, že zákazníci ještě musí volat a váš odkaz pro rezervace k nim nedorazil.",
            "**Které rezervace zadal někdo ze salonu.** Pokud je u takové rezervace něco nejasné, zeptejte se nejdřív svého týmu. U online rezervací si službu i čas vybral sám zákazník.",
            "**Kdo z týmu dostává nejvíc online rezervací.** V denním zobrazení má každý zaměstnanec vlastní sloupec, takže barvy v každém sloupci vám to prozradí.",
          ],
        },
        { p: "Pokud je většina vašich rezervací stále v barvě „Added by the salon“, je dalším krokem dát [odkaz pro online rezervaci](lesson:chia-se-link) na víc míst nebo vytisknout [plakát s QR kódem pro rezervaci](lesson:poster-qr) a umístit ho k pultu." },
      ],
    },
    {
      id: "jak-zvolit-barvy-rezervaci-ktere-se-dobre-ctou",
      title: "Jak zvolit barvy rezervací, které se dobře čtou",
      blocks: [
        { p: "Každý řádek karty „Booking colours“ nabízí sadu hotových barev, každou označenou „Aa“, abyste viděli, jak spolu barva pozadí a písma vypadají. Ve videu k lekci jich má každý druh rezervace osm. Pod nimi jsou „Background“ a „Text“ pro ty, kdo chtějí namíchat úplně jinou barvu." },
        { img: { src: shot("ready-made-colours-booked-online"), alt: "Řádek Booked online by customers s osmi hotovými barvami označenými Aa, orámovanými zlatě, a pod nimi tlačítka Background a Text", caption: "Každá hotová barva je sladěná dvojice barvy pozadí a barvy písma." } },
        { p: "Několik pravidel, která vycházejí z každodenní práce s kalendářem:" },
        {
          ul: [
            "**Oba druhy udělejte zřetelně odlišné.** Studenou a teplou barvu od sebe rozeznáte snáz než dva odstíny téže barvy. Pokud pro oba druhy zvolíte stejné barvy, systém vás upozorní, abyste jednu změnili.",
            "**Text musí být na pozadí čitelný.** Když si vybíráte vlastní „Background“ a „Text“, zkontrolujte v „Preview“, jestli jsou jména zákazníků a časy pořád dobře vidět.",
            "**Celý tým používá stejné značení.** Barvy pomáhají jen tehdy, když každý ví, co která znamená. Po každé změně to řekněte svému týmu.",
          ],
        },
        { note: "Dokončené rezervace a rezervace, na které zákazník nepřišel, si ponechávají vlastní barvy stavu. Barvy, které si tady zvolíte, ukazují, odkud rezervace přišla, a barvy stavů nenahrazují.", kind: "info", title: "Barvy stavů zůstávají stejné" },
      ],
    },
    {
      id: "jak-v-detailu-rezervace-zjistit-kdy-si-zakaznik-termin-zarez",
      title: "Jak v detailu rezervace zjistit, kdy si zákazník termín zarezervoval",
      blocks: [
        { p: "Barva vám říká, odkud rezervace přišla. Abyste zjistili, kdy vznikla, klepněte na rezervaci v kalendáři. V detailu je těsně pod datem a časem termínu malý řádek:" },
        {
          table: {
            head: ["Druh rezervace", "Řádek v detailu", "Příklad z videa k lekci"],
            rows: [
              ["Rezervace online", "„Booked online at …“", "Booked online at 09:47, 16/11/2026"],
              ["Přidáno salonem", "„Added by the salon at …“", "Added by the salon at 09:53, 16/11/2026"],
            ],
          },
        },
        { img: { src: shot("booked-online-at-in-booking-details"), alt: "Detail rezervace gelové pedikúry za 55,00 € s řádkem Booked online at 09:47, 16/11/2026 a ikonou zeměkoule orámovanou zlatě" } },
        { p: "Řádek udává čas i datum, takže víte přesně, kdy rezervace vznikla. To se hodí v několika konkrétních případech:" },
        {
          ul: [
            "Když zákazník tvrdí, že se objednal už dávno, a nikdo v salonu si to nepamatuje, otevřete rezervaci a přečtěte si přesný okamžik.",
            "Když potřebujete porovnat termín s lhůtou v [storno podmínkách salonu](lesson:thanh-toan-chinh-sach), máte jasné časové razítko místo odhadu.",
            "Když chcete vědět, v kolik hodin si zákazníci nejčastěji rezervují, podíváte se na tento řádek u několika posledních online rezervací.",
          ],
        },
        { img: { src: shot("added-by-the-salon-at-in-booking-details"), alt: "Detail rezervace relaxační masáže za 70,00 € s řádkem Added by the salon at 09:53, 16/11/2026 a ikonou postavy orámovanou zlatě", caption: "U rezervace, kterou zadal salon, je na řádku „Added by the salon at …“." } },
      ],
    },
    {
      id: "caste-situace-pri-zmene-barev-rezervaci",
      title: "Časté situace při změně barev rezervací",
      blocks: [
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Nemůžete najít, kde se barvy mění", "Otevřete „Nastavení“, sjeďte dolů do části „Look & colours“ a najděte kartu „Booking colours“"],
              ["Systém vám říká, abyste změnili barvu", "Oba druhy mají stejné barvy. Na jednom ze dvou řádků zvolte jinou barvu"],
              ["Žádná z hotových barev vám nevyhovuje", "Přes „Background“ a „Text“ si vyberte vlastní"],
              ["Dokončené rezervace novou barvu nepřevzaly", "Tak to má být: dokončené rezervace a ty, na které zákazník nepřišel, si ponechávají vlastní barvy stavu"],
              ["Chcete vědět, kdo rezervaci vytvořil a kdy", "Klepněte na rezervaci a přečtěte si „Booked online at …“ nebo „Added by the salon at …“"],
            ],
          },
        },
        { p: "Volba barev je jednorázová práce. Od té chvíle při každém otevření kalendáře poznáte, odkud která rezervace přišla, zatímco máte ještě ruce plné práce se zákazníkem." },
      ],
    },
  ],
  howTo: {
    title: "Jak změnit barvy rezervací v Nastavení VaraaAi krok za krokem",
    id: "jak-zmenit-barvy-rezervaci-v-nastaveni-varaaai-krok-za-kroke",
    after: "proc-pomaha-barevne-odliseny-kalendar-salonu",
    lead: "Pět kroků sleduje video k lekci, od „Nastavení“ až po kontrolu výsledku v kalendáři.",
    steps: [
      {
        name: "Otevřete „Nastavení“ a najděte kartu „Booking colours“",
        text: "Na nástěnce otevřete „Nastavení“ a sjeďte dolů do části „Look & colours“. Najděte kartu „Booking colours“. Má dva řádky: nahoře „Booked online by customers“ a pod ním „Added by the salon“.",
        image: { src: shot("booking-colours-card-in-settings"), alt: "Karta Booking colours v Nastavení s řádkem Booked online by customers orámovaným zlatě, pod ním nabídka barev a řádek Added by the salon" },
      },
      {
        name: "Vyberte barvu pro „Booked online by customers“",
        text: "Na řádku „Booked online by customers“ klepněte na jednu z hotových barev. Chcete-li něco úplně jiného, vyberte si vlastní přes „Background“ a „Text“. Pro tento druh se hodí výrazná barva, protože jde o rezervace, které dorazily, aniž salon cokoli zadával.",
        image: { src: shot("background-and-text-colour-buttons"), alt: "Tlačítka Background a Text pod nabídkou barev na řádku Booked online by customers, orámovaná zlatě, a pod nimi řádek Added by the salon" },
      },
      {
        name: "Vyberte barvu pro „Added by the salon“",
        text: "Na řádku „Added by the salon“ postupujte stejně: klepněte na hotovou barvu, nebo použijte „Background“ a „Text“. Zvolte jiný tón než na řádku výše. Pokud oba druhy skončí se stejnou barvou, systém vám připomene, že jednu máte změnit.",
        image: { src: shot("colours-for-added-by-the-salon"), alt: "Řádek Added by the salon s hotovými barvami a tlačítky Background a Text orámovanými zlatě, pod nimi Preview" },
      },
      {
        name: "Zkontrolujte výsledek v „Preview“",
        text: "„Preview“ těsně pod tím ukazuje dva vzorové bloky, jeden pro rezervaci vytvořenou online a jeden pro rezervaci přidanou salonem, ve vámi zvolených barvách. Zkontrolujte, že se zřetelně liší a že se text dobře čte.",
        image: { src: shot("preview-of-both-booking-colours"), alt: "Preview orámované zlatě se zeleným vzorovým blokem označeným jako zarezervované online zákazníkem a světle fialovým blokem označeným jako přidané salonem" },
      },
      {
        name: "Otevřete rezervaci a zjistěte, kdy vznikla",
        text: "Vraťte se na stránku „Rezervace“ a klepněte na libovolnou rezervaci. V detailu uvidíte řádek „Booked online at …“ nebo „Added by the salon at …“ s časem a datem vytvoření rezervace.",
      },
    ],
  },
  faq: [
    {
      q: "Kde ve VaraaAi změním barvy rezervací v kalendáři?",
      a: "Otevřete „Nastavení“, sjeďte dolů do části „Look & colours“ a najděte kartu „Booking colours“. Tam si pro každý druh rezervace vyberete barvu pozadí a písma.",
    },
    {
      q: "Které dva druhy rezervací dostanou různé barvy?",
      a: "„Booked online by customers“, tedy rezervace vytvořené na rezervační stránce nebo na webu, a „Added by the salon“, tedy rezervace, které přidal majitel salonu nebo personál. Barva vám říká, odkud rezervace přišla.",
    },
    {
      q: "Jak zjistím, kdy byla rezervace vytvořena?",
      a: "Klepněte na rezervaci v kalendáři a přečtěte si řádek „Booked online at …“. U rezervace přidané salonem je na řádku „Added by the salon at …“. Oba uvádějí čas a datum vytvoření rezervace.",
    },
    {
      q: "Co když pro oba druhy rezervací zvolím stejnou barvu?",
      a: "Systém vám připomene, že jednu z nich máte změnit. Na jednom ze dvou řádků zvolte jinou hotovou barvu a výsledek zkontrolujte v „Preview“.",
    },
    {
      q: "Mění se dokončené rezervace a rezervace bez příchodu zákazníka na novou barvu?",
      a: "Ne. Dokončené rezervace a ty, na které zákazník nepřišel, si ponechávají vlastní barvy stavu. Barvy na kartě „Booking colours“ odlišují jen online rezervace od těch, které přidal salon.",
    },
    {
      q: "Mohu použít barvu, která není mezi hotovými?",
      a: "Ano. Na každém řádku si přes „Background“ a „Text“ vyberete barvy, které chcete, a výsledek pak zkontrolujete v „Preview“.",
    },
  ],
  related: ["lich-hen", "thanh-toan-hoa-don", "chia-se-link", "khach-hang"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/bang-gia/${name}.webp`;
const shot = (name: string) => `/wiki/bang-gia/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "vzor-ceniku-pro-salon",
  lesson: "bang-gia",
  category: "marketing",
  title: "Vzor ceníku pro salon: 9 kroků k vícejazyčnému ceníku zdarma s QR kódem pro rezervaci",
  metaTitle: "Vzor ceníku pro salon: udělejte si vlastní zdarma za 9 kroků",
  metaDescription:
    "Ceník pro nehtové studio, kadeřnictví nebo salon krásy zdarma ve VaraaAi: přidejte služby, přeložte je, vložte QR kód pro rezervaci a stáhněte PDF nebo PNG.",
  keyword: "vzor ceníku pro salon",
  keywords: [
    "ceník kadeřnictví vzor",
    "ceník nehtového studia",
    "tvorba ceníku zdarma",
    "ceník kosmetiky",
    "vícejazyčný ceník salonu",
    "ceník s QR kódem pro rezervaci",
    "ceník k tisku A4, A5 nebo A3",
  ],
  excerpt: "Zadejte služby a ceny, vyberte jazyky, vložte odkaz na rezervaci, zvolte styl a velikost papíru a stáhněte PDF nebo PNG. Zdarma a bez grafických dovedností.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-noi-mi-cho-khach-trong-spa"),
    alt: "Kosmetička v krémové uniformě nanáší pinzetou prodloužené řasy klientce ležící na lehátku, vedle stojí kruhové světlo a zlatý podnos s nástroji",
  },
  takeaways: [
    "Tvorba ceníku ve VaraaAi je **zdarma** a nepotřebujete žádné grafické dovednosti. Přihlásit se musíte jen tehdy, když chcete ceník uložit a později upravit.",
    "Ceník může zobrazit **1–3 jazyky vedle sebe**. První je hlavní jazyk a tlačítko **„Přeložit automaticky“** za vás přeloží názvy služeb.",
    "Je-li cena jen výchozí, zaškrtněte políčko **Cena „od“** a ceník před částkou zobrazí „od …“.",
    "Vložte odkaz na svou rezervační stránku do části „QR kód pro rezervaci“, aby si klienti mohli ceník naskenovat a rovnou se objednat.",
    "**„Stáhnout PDF“** je určeno k tisku pro recepci, **„Stáhnout PNG“** na sociální sítě.",
  ],
  intro: [
    "Kdo hledá vzor ceníku pro salon, potřebuje obvykle něco docela konkrétního: přehledný list, který se dá číst od pultu, uvádí všechny služby i ceny a je hotový za jeden večer. Stáhnout šablonu a upravovat ji v grafickém programu zabere čas a při každé změně cen byste zase museli někoho prosit o pomoc. Rychlejší je nástroj s hotovým rozvržením, do kterého jen napíšete služby a ceny.",
    "Tento návod vychází z lekce VaraaAi Academy „Vytvořte si vícejazyčný ceník“. Sestavíte kompletní ceník pro nehtové studio, kadeřnictví nebo spa, ve více jazycích a s QR kódem pro rezervaci, a stáhnete ho k tisku nebo k zveřejnění.",
  ],
  sections: [
    {
      id: "proc-salon-potrebuje-prehledny-a-pekny-cenik",
      title: "Proč salon potřebuje přehledný a pěkný ceník",
      blocks: [
        { p: "Přehledný ceník klientům usnadní rozhodování. Když vidí na papíře službu, cenu i délku ošetření, vybírají si sami a nemusejí se u každé položky stydlivě ptát. Ani váš tým pak nemusí pořád odpovídat na stejné otázky, zatímco má ruce plné práce s jinou klientkou." },
        { p: "Pro salon s klienty různých jazyků ceník zčásti i překládá. Příklad z lekce je ceník najednou ve finštině, angličtině a vietnamštině. Každý čte svůj jazyk a klient s kosmetičkou mohou ukázat na stejný řádek." },
        { p: "Ceník v tomto návodu je list k vytištění nebo obrázek k zveřejnění. Nejde o totéž co nabídka služeb na vaší rezervační stránce, která řídí kalendář a zadává se v administraci. K ní patří vlastní návod, [nabídka služeb salonu](lesson:dich-vu)." },
      ],
    },
    {
      id: "co-pripravit-nez-zacnete-vytvaret-cenik-salonu",
      title: "Co připravit, než začnete vytvářet ceník salonu",
      blocks: [
        { p: "Nástroj prochází jednotlivé části shora dolů. Když budete mít připraveno následující, vyplníte ho na jeden zátah:" },
        {
          ul: [
            "**Název salonu, adresu a telefon**, přesně tak, jak je máte na vývěsním štítu.",
            "**Soubor s logem**, pokud ho máte. Políčko pro logo ve videu přijímá soubory PNG, JPG nebo SVG do 2 MB.",
            "**Seznam služeb**, rozdělený do kategorií, u každé s cenou a počtem minut.",
            "**Jazyky, kterými vaši klienti čtou,** a měnu, ve které účtujete.",
            "**Odkaz na rezervační stránku**, pokud chcete na ceníku QR kód. Kde ho najdete, ukazuje návod [odkaz na rezervaci salonu](lesson:chia-se-link).",
          ],
        },
        { note: "Část „QR kód pro rezervaci“ nabízí i volbu „Bez QR kódu“, takže ceník můžete vytvořit, i když zatím online rezervace nepřijímáte. Odkaz získáte podle návodu [registrace a aktivace salonu](lesson:dang-ky-salon), také zdarma.", kind: "info", title: "Zatím nemáte odkaz na rezervaci" },
      ],
    },
    {
      id: "vicejazycny-cenik-salonu-pro-zahranicni-klientelu",
      title: "Vícejazyčný ceník salonu pro zahraniční klientelu",
      blocks: [
        { p: "V části „Jazyky a měna“ můžete zvolit jeden až tři jazyky, které se na ceníku zobrazí vedle sebe. První zvolený jazyk je hlavní, proto stojí za to promyslet pořadí: na první místo dejte jazyk, kterým čte většina vašich klientů." },
        { img: { src: shot("languages-and-currency-on-price-list"), alt: "Část Jazyky a měna se seznamem jazyků ve zlatém rámečku, angličtinou označenou jako hlavní jazyk, tlačítkem Přidat jazyk a měnou EUR", caption: "Nápověda v nástroji: vyberte 1–3 jazyky zobrazené vedle sebe, první je hlavní jazyk." } },
        { p: "Pokud nechcete psát každý název služby v každém jazyce, stiskněte „Přeložit automaticky“ a nástroj názvy služeb přeloží za vás. Před tiskem si překlady jednou přečtěte, především u názvů, které jsou pro váš salon typické, protože přesně tato slova klienti uvidí." },
        { p: "Měnu zvolíte hned pod tím v poli „Měna“. Ukázkový ceník ve videu používá EUR. Zvolte měnu, ve které účtujete, aby částka na ceníku odpovídala částce u pokladny." },
      ],
    },
    {
      id: "jak-uvadet-ceny-pevne-ceny-ceny-od-a-popisy",
      title: "Jak uvádět ceny: pevné ceny, ceny „od“ a popisy",
      blocks: [
        { p: "Každý řádek služby má tři hlavní pole, název služby, cenu a „Minuty“, a pod nimi dvě drobné volby. Správně zvolená volba znamená, že klienta u pokladny nic nepřekvapí." },
        {
          table: {
            head: ["Volba", "Kdy ji použít", "Co klienti uvidí"],
            rows: [
              ["Pouze cena", "Služba má jednu pevnou cenu", "Zadanou částku s měnou"],
              ["Zaškrtnutá Cena „od“", "Cena je jen výchozí a liší se podle délky vlasů nebo složitosti zdobení", "Před částkou „od …“"],
              ["„Přidat popis“", "Potřebujete stručně vysvětlit, co služba zahrnuje", "Krátký řádek pod názvem služby"],
            ],
          },
        },
        { p: "Pole „Minuty“ říká klientům, kolik času si mají vyhradit. Ve videu k lekci mají ukázkové služby v kategorii „Nehty“ gelovou manikúru na 60 minut, gelovou pedikúru na 75 minut a zdobení nehtů na 30 minut. Jsou to jen příklady, zadejte skutečné časy ve svém salonu." },
        { note: "Služba, na jejíž cenu se klienti často ptají, si popis zaslouží. Jedna věta, která například uvádí, zda cena zahrnuje odstranění starého produktu, vám u pultu ušetří nepříjemný rozhovor.", kind: "tip", title: "Krátké popisy na správném místě" },
      ],
    },
    {
      id: "zvolte-vzhled-ceniku-a-velikost-papiru-podle-mista-pouziti",
      title: "Zvolte vzhled ceníku a velikost papíru podle místa použití",
      blocks: [
        { p: "Část „Vzhled“ nabízí tři styly: „Minimalistický“, „Luxusní“ a „Barevný“. Pod nimi je paleta „Hlavní barva“, aby ceník ladil k vašemu salonu, a potom „Formát“. Ve videu jsou čtyři formáty, u každého návrh, kde se hodí:" },
        {
          table: {
            head: ["Formát", "Doporučené použití"],
            rows: [
              ["„A4 na výšku“", "Vytištěný pro recepci nebo vložený do desek s nabídkou"],
              ["„A5 na výšku“", "Na pracovním místě, blízko křesla klienta"],
              ["„Plakát A3“", "Na zdi nebo na skleněných dveřích, čitelný z dálky"],
              ["Instagram 1080×1080", "Čtvercový obrázek na sociální sítě"],
            ],
          },
        },
        { img: { src: shot("main-color-and-paper-format"), alt: "Část Vzhled s paletou Hlavní barva ve zlatém rámečku a pod ní volby Formát: A4 na výšku, A5 na výšku, Plakát A3 a Instagram" } },
        { p: "Uvedené návrhy vycházejí z běžné praxe salonů, nejde o pravidla nástroje. Stejný ceník si můžete stáhnout v několika formátech: kopii A4 pro recepci a čtvercovou verzi na stránky salonu na sociálních sítích." },
        { p: "Hned pod formáty je políčko pro drobný řádek, že ceník vznikl zdarma na VaraaAi.com. Podle nápovědy na obrazovce ho mohou skrýt salony registrované na VaraaAi." },
      ],
    },
    {
      id: "po-stazeni-ceniku-vytisknete-ho-zverejnete-a-pri-zmene-cen-u",
      title: "Po stažení ceníku: vytiskněte ho, zveřejněte a při změně cen upravte",
      blocks: [
        { p: "Než vytisknete větší počet kopií, přečtěte si znovu všechny řádky s cenami a naskenujte QR kód telefonem. Překlep na listu, který už leží u pultu, se změní ve vysvětlování každému klientovi." },
        { p: "Ceny se budou měnit. Abyste příště nemuseli psát všechno znovu, přihlaste se a stiskněte „Uložit do účtu“. Ceník zůstane uložený a kdykoli ho můžete otevřít a upravit." },
        { img: { src: shot("save-price-list-to-my-account"), alt: "Řádek Přihlaste se, abyste mohli ceníky uložit a později upravit, s odkazem Uložit do účtu ve zlatém rámečku nad tlačítky Upravit a Náhled", caption: "„Uložit do účtu“ je nad tlačítky „Upravit“ a „Náhled“." } },
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Cena se u každého klienta liší", "Zaškrtněte Cena „od“, ceník pak zobrazí „od …“"],
              ["Nechcete psát názvy služeb v několika jazycích", "Stiskněte „Přeložit automaticky“ v části „Jazyky a měna“ a pak překlady zkontrolujte"],
              ["Salon zatím nemá rezervační stránku", "Zvolte „Bez QR kódu“ nebo si rezervační stránku vytvořte a vraťte se vložit odkaz"],
              ["Chcete ceník později upravit", "Přihlaste se a stiskněte „Uložit do účtu“"],
            ],
          },
        },
        { p: "Pokud chcete i cedulku, která klienty jen vyzve k naskenování a rezervaci, přečtěte si návod [plakát s QR kódem pro rezervace v salonu](lesson:poster-qr). Oba nástroje mají styly Minimalistický a Luxusní a paletu „Hlavní barva“. Zvolíte-li stejný styl a barvu, budou ceník a plakát vedle sebe působit jako sada." },
      ],
    },
  ],
  howTo: {
    title: "Jak vytvořit ceník salonu zdarma ve VaraaAi",
    id: "jak-vytvorit-cenik-salonu-zdarma-ve-varaaai",
    after: "co-pripravit-nez-zacnete-vytvaret-cenik-salonu",
    lead: "Těchto devět kroků sleduje pořadí částí v nástroji, shora dolů, stejně jako ve videu k lekci.",
    steps: [
      {
        name: "Otevřete nástroj pro tvorbu ceníku",
        text: "Otevřete varaaai.com, sjeďte dolů na konec stránky a klepněte na „Ceník zdarma“ ve skupině „Pro firmy“, nebo přejděte přímo na [nástroj pro tvorbu ceníku](/tools/price-list). Můžete začít psát hned.",
        image: { src: shot("free-price-list-maker-link-in-footer"), alt: "Spodní část úvodní stránky VaraaAi v telefonu s odkazem Free price list maker ve zlatém rámečku ve skupině Business" },
      },
      {
        name: "Vyplňte „Údaje o salonu“",
        text: "V části „Údaje o salonu“ zadejte název salonu, adresu a telefon. Máte-li logo, nahrajte ho v poli „Logo“ hned pod tím. Název salonu je nahoře na ceníku, napište ho tedy tak, jak ho máte na štítu.",
        image: { src: shot("salon-details-name-address-phone"), alt: "Část Údaje o salonu s názvem Lumi Beauty Paris v poli Název salonu ve zlatém rámečku a pod ním pole Adresa, Telefon a Logo" },
      },
      {
        name: "Zvolte jazyky a měnu",
        text: "V části „Jazyky a měna“ stiskněte „Přidat jazyk“ a vyberte jazyky ceníku, například finštinu, angličtinu a vietnamštinu, pak zvolte měnu. Nechcete-li psát každý jazyk sami, stiskněte „Přeložit automaticky“ a názvy služeb se přeloží.",
      },
      {
        name: "Vyberte kategorii a stiskněte „Přidat službu“",
        text: "V části „Služby a ceny“ klepněte na hotovou kategorii, například „Nehty“, „Kadeřnictví“ nebo „Spa a masáže“. Potom pro každý řádek stiskněte „Přidat službu“. Rozdělení do kategorií pomáhá klientům najít svou část, aniž by četli celý list.",
        image: { src: shot("add-a-category-nails-hair-spa"), alt: "Pole Přidat kategorii ve zlatém rámečku s tlačítky Nehty, Kadeřnictví, Holičství, Obočí a řasy, Spa a masáže, Péče o pleť a obličej, Make-up, Wellness a Jiná kategorie" },
      },
      {
        name: "Zadejte název služby, cenu a „Minuty“",
        text: "U každé služby napište název, cenu a počet minut. Používejte názvy, které klienti skutečně používají. Minuty by měly odpovídat skutečné délce ošetření, aby si klienti mohli návštěvu naplánovat.",
        image: { src: shot("service-name-price-and-minutes"), alt: "Kategorie Nehty s řádkem Gelová manikúra ve zlatém rámečku, polem pro cenu s číslem 45 a polem pro minuty s číslem 60, pod ním Gelová pedikúra" },
      },
      {
        name: "Zaškrtněte Cena „od“ a podle potřeby přidejte popis",
        text: "Je-li cena jen výchozí, zaškrtněte pod danou službou políčko Cena „od“. Chcete-li toho vysvětlit víc, stiskněte „Přidat popis“ a napište krátký řádek. Obě volby se nastavují u každé služby zvlášť.",
        image: { src: shot("from-price-and-add-description"), alt: "Políčko Cena od pod službou Gelová manikúra ve zlatém rámečku, pod ním odkaz Přidat popis a níže Gelová pedikúra" },
      },
      {
        name: "Vložte odkaz do části „QR kód pro rezervaci“",
        text: "V části „QR kód pro rezervaci“ vložte do pole pro odkaz adresu rezervační stránky svého salonu. QR kód na ceníku pak klienty zavede přímo na tuto stránku a k rezervaci stačí ho naskenovat. Pokud online rezervace zatím nepřijímáte, zvolte „Bez QR kódu“.",
        image: { src: shot("booking-qr-code-link-for-price-list"), alt: "Část QR kód pro rezervaci s volbami Vlastní odkaz a Bez QR kódu a polem s adresou rezervační stránky salonu ve zlatém rámečku" },
      },
      {
        name: "Zvolte styl, „Hlavní barvu“ a formát",
        text: "V části „Vzhled“ vyberte jeden ze tří stylů: „Minimalistický“, „Luxusní“ nebo „Barevný“. Potom zvolte „Hlavní barvu“ a formát. Styl a barvu přizpůsobte interiéru a logu salonu, aby ceník vypadal jako součást recepce.",
        image: { src: shot("price-list-style-minimal-luxury-colorful"), alt: "Část Vzhled se třemi styly Minimalistický, Luxusní a Barevný ve zlatém rámečku, vybraný je Luxusní, níže paleta Hlavní barva" },
      },
      {
        name: "Stiskněte „Náhled“ a stáhněte",
        text: "Stiskem „Náhled“ uvidíte hotový ceník s názvem salonu, jednotlivými kategoriemi služeb, cenami, minutami a QR kódem dole. Jste-li spokojeni, stiskněte „Stáhnout PDF“ pro tisk k pultu, nebo „Stáhnout PNG“ pro zveřejnění na sociálních sítích.",
        image: { src: shot("price-list-preview-with-qr-code"), alt: "Náhled černého ceníku A4 na výšku pro Lumi Beauty Paris s nehtovými službami a cenami a QR kódem Scan to book dole" },
      },
    ],
  },
  faq: [
    {
      q: "Je tvorba ceníku pro nehtové studio ve VaraaAi zdarma?",
      a: "Ano. Nástroj na tvorbu ceníku je zcela zdarma a nepotřebujete žádné grafické dovednosti. Po přihlášení si můžete ceník také uložit do účtu a později upravit.",
    },
    {
      q: "Kolik jazyků může ceník zobrazit najednou?",
      a: "Můžete zvolit jeden až tři jazyky zobrazené vedle sebe na jednom ceníku, například finštinu, angličtinu a vietnamštinu. První zvolený jazyk je hlavní.",
    },
    {
      q: "Co dělá v nástroji na tvorbu ceníku „Přeložit automaticky“?",
      a: "Najdete ho v části „Jazyky a měna“ a přeloží názvy služeb do jazyků, které jste zvolili. Nemusíte sami psát každý název služby v každém jazyce.",
    },
    {
      q: "Kdy mám zaškrtnout políčko Cena „od“?",
      a: "Když je cena jen výchozí a podle klienta může být vyšší. Ceník pak před částkou zobrazí „od …“, takže klienti vědí, že nejde o konečnou cenu.",
    },
    {
      q: "Proč dát na ceník QR kód pro rezervaci?",
      a: "QR kód zavede klienty přímo na rezervační stránku vašeho salonu. Klientovi, který se dívá na ceník, stačí kód naskenovat telefonem a rezervovat se, bez volání a bez hledání salonu na internetu.",
    },
    {
      q: "Mám ceník stáhnout jako PDF, nebo PNG?",
      a: "Stiskněte „Stáhnout PDF“, chcete-li ceník vytisknout pro recepci. Stiskněte „Stáhnout PNG“, chcete-li ho zveřejnit na sociálních sítích.",
    },
  ],
  related: ["poster-qr", "chia-se-link", "website-salon", "dich-vu"],
};

export default article;

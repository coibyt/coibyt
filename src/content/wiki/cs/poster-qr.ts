import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/poster-qr/${name}.webp`;
const shot = (name: string) => `/wiki/poster-qr/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "plakat-s-qr-kodem-pro-salon",
  lesson: "poster-qr",
  category: "marketing",
  title: "Plakát s QR kódem pro rezervace v salonu: vytvořte si zdarma plakát „Naskenujte a rezervujte“ za pár minut",
  metaTitle: "Plakát s QR kódem pro salon: vytvořte si ho zdarma",
  metaDescription:
    "Jak zdarma vytvořit plakát s QR kódem pro rezervace v salonu: vložte odkaz, zvolte nadpis, styl a velikost a stáhněte si PDF k tisku nebo PNG na sociální sítě.",
  keyword: "plakát s qr kódem pro salon",
  keywords: [
    "plakát naskenujte a rezervujte",
    "QR kód pro rezervaci v nehtovém studiu",
    "tvorba plakátu s QR kódem zdarma",
    "cedulka s QR kódem na dveře salonu",
    "tisk QR kódu A4, A5 nebo A6",
    "kam dát QR kód v salonu",
    "stojánek s QR kódem na stůl v salonu",
  ],
  excerpt: "Zadejte odkaz, vyberte nadpis, styl a velikost a stáhněte PDF nebo PNG. Nástroj je zdarma, bez přihlášení a bez grafických dovedností.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-va-chu-tiem-ben-the-dung-tai-quay-salon"),
    alt: "Muž a žena se spolu smějí u mramorového pultu salonu a oba se dívají do telefonu vedle stolní cedulky ve zlatém rámečku",
  },
  takeaways: [
    "Nástroj VaraaAi na QR plakáty je **zdarma a bez přihlášení**. Účet salonu jen vyplní odkaz za vás.",
    "QR kód otevře přesně ten odkaz, který vložíte: rezervační stránku, web, Facebook nebo Instagram.",
    "**„Stáhnout PDF“** je určeno k tisku, **„Stáhnout PNG“** na sociální sítě.",
    "**Naskenujte kód vlastním telefonem**, než vytisknete celý balík kopií.",
    "Čtyři místa, která fungují: skleněné dveře, pokladna, manikúrní stůl a zrcadlo před klientským křeslem.",
  ],
  intro: [
    "Plakát s QR kódem pro rezervace v salonu funguje ve dvou chvílích, kam online odkaz nedosáhne: když někdo prochází kolem dveří a když klient čeká u pultu. Jednou přiloží telefon a otevře se vaše rezervační stránka, aniž by se musel kohokoli ptát nebo si pamatovat název salonu, aby ho později vyhledal.",
    "Tento návod vychází z lekce VaraaAi Academy o tvorbě QR plakátu „Naskenujte a rezervujte“. Za pár minut vytvoříte hotový plakát, zvolíte správnou velikost pro každé místo v salonu a zkontrolujete kód, než půjde do tisku.",
  ],
  sections: [
    {
      id: "proc-salon-potrebuje-plakat-naskenujte-a-rezervujte",
      title: "Proč salon potřebuje plakát „Naskenujte a rezervujte“",
      blocks: [
        { p: "Klient, kterému se právě povedla krásná sada nehtů, je ten, kdo si nejspíš objedná další návštěvu. Jenže v tu chvíli stojí u pultu s peněženkou v ruce a nebude otevírat prohlížeč a psát webovou adresu. QR kód přímo před ním změní ten úmysl v rezervaci dřív, než odejde." },
        { p: "Plakát funguje i tehdy, když je salon zavřený. Kdo jde kolem pozdě večer, uvidí plakát na skleněných dveřích, naskenuje kód a objedná se na jiný den." },
        { p: "Takový plakát dřív znamenal najímat grafika. Nástroj v této lekci navrhne vzhled za vás: zadáte údaje a zvolíte styl. Je zdarma a funguje hned, bez přihlášení." },
      ],
    },
    {
      id: "co-pripravit-nez-vytvorite-qr-kod-pro-svuj-salon",
      title: "Co připravit, než vytvoříte QR kód pro svůj salon",
      blocks: [
        {
          ul: [
            "**Odkaz, který klienti po naskenování otevřou.** Nejlepší volbou je rezervační stránka salonu; kde ji najdete, ukazuje návod [sdílení odkazu na rezervaci](lesson:chia-se-link). Můžete použít i vlastní odkaz, například na svůj web, Facebook nebo Instagram.",
            "**Název salonu**, napsaný přesně jako na štítu.",
            "**Soubor s logem**, pokud ho máte.",
            "**Kam plakát půjde.** Dveře, stůl nebo Instagram rozhodují o tom, jakou velikost zvolíte.",
          ],
        },
        { note: "Pokud ještě nemáte online rezervační stránku, můžete si ji během pár minut vytvořit zdarma. Viz návod [registrace a aktivace salonu](lesson:dang-ky-salon). Když jste přihlášeni s účtem salonu, nástroj na plakáty může odkaz vyplnit za vás.", kind: "info", title: "Zatím nemáte odkaz na rezervaci" },
      ],
    },
    {
      id: "co-dat-na-plakat-jazyky-nadpis-a-dalsi-radky",
      title: "Co dát na plakát: jazyky, nadpis a další řádky",
      blocks: [
        { p: "Část „Texty na plakátu“ nabízí tři volby. Každou rozhodněte podle svých klientů, ne podle osobního vkusu." },
        { h3: "Jazyky" },
        { p: "Plakát může zobrazit až tři jazyky vedle sebe a první, který zvolíte, je hlavní. To se hodí pro salony, jejichž klienti pocházejí z mnoha zemí: dejte na první místo místní jazyk a pak přidejte jazyky, kterými mluví vaše běžné skupiny klientů." },
        { h3: "Nadpis" },
        { p: "Vyberte hotový „Nadpis“, například „Naskenujte a rezervujte“ nebo „Rezervujte zde“. Nadpis klienti čtou z dálky, takže má říkat jen jedno: co udělá naskenování tohoto kódu." },
        { h3: "Další řádky" },
        { p: "Pod nadpisem můžete přidat „Další řádky (nepovinné)“: „Nabídka“, „Otevírací doba“, „Telefon“ a „Wi-Fi“. Žádný z nich není povinný. Řádek s Wi-Fi má užitečný vedlejší účinek: čekající klienti často hledají heslo k Wi-Fi a když ho najdou na plakátu, uvidí i QR kód." },
        { note: "Nevyplňujte každý řádek jen proto, že tam pole je. Čím méně textu na plakátu, tím víc vynikne QR kód a nadpis. Vyberte jeden nebo dva další řádky, které budou na místě, kde plakát visí, nejužitečnější.", kind: "tip", title: "Méně textu, snazší skenování" },
      ],
    },
    {
      id: "qr-kod-v-tisku-jako-a4-a5-a6-nebo-samolepka-vyberte-podle-mi",
      title: "QR kód v tisku jako A4, A5, A6 nebo samolepka: vyberte podle místa",
      blocks: [
        { p: "Část „Vzhled“ má čtyři styly, „Minimalistický“, „Luxusní“, „Pastelový“ a „Sezónní“, a paletu „Hlavní barva“, aby plakát ladil k vašemu salonu. Potom následuje „Formát“. Takové velikosti jsou k dispozici a tady se hodí:" },
        {
          table: {
            head: ["Formát", "Kde ho použít"],
            rows: [
              ["„A4 na výšku“ nebo „A5 na výšku“", "Na dveře"],
              ["„A6 (na stůl)“", "Na stůl"],
              ["„Skládací stojánek na stůl“", "Stojí na pultu nebo na stole"],
              ["„Kulatá samolepka 10 cm“", "Na malé plochy"],
              ["„Instagram 1080×1080“ a „Story 1080×1920“", "Zveřejnění na Instagramu"],
            ],
          },
        },
        { p: "Nemusíte volit jen jedno. Jakmile je hotový plakát A4 na skleněné dveře, přepněte formát na A6 a stáhněte si další kopii pro manikúrní stůl. Text i styl zůstanou stejné, takže všechno vytištěné v salonu vypadá jako jedna sada." },
        { img: { src: shot("download-pdf-or-png"), alt: "Pod hotovým plakátem fialové tlačítko Download PDF a tlačítko Download PNG, pod nimi tři krátké kroky nástroje", caption: "„Stáhnout PDF“ dává soubor k tisku, „Stáhnout PNG“ obrázek na sociální sítě." } },
      ],
    },
    {
      id: "kam-dat-qr-kod-v-salonu",
      title: "Kam dát QR kód v salonu",
      blocks: [
        { p: "Lekce jmenuje čtyři místa: skleněné dveře, pokladnu, manikúrní stůl a zrcadlo před klientským křeslem. Každé zachytí klienty v jiné chvíli:" },
        {
          table: {
            head: ["Místo", "Kdy ho klienti uvidí"],
            rows: [
              ["Skleněné dveře", "Když jdou kolem, i po zavírací době"],
              ["Pokladna", "Když právě skončili a platí, což je nejsnazší chvíle, kdy se objednat znovu"],
              ["Manikúrní stůl", "Po celou dobu ošetření, s kódem na dosah"],
              ["Zrcadlo před křeslem", "Při kadeřnické návštěvě, kdy se klient dívá do zrcadla"],
            ],
          },
        },
        { p: "Pokud QR kód vede na vaši rezervační stránku VaraaAi, stránka [Přehled](lesson:tong-quan) počítá skeny za posledních 30 dní. Podle toho čísla poznáte, zda se plakát používá a zda ho nemáte přesunout jinam." },
      ],
    },
    {
      id: "zkontrolujte-pred-tiskem-a-nekolik-beznych-situaci",
      title: "Zkontrolujte před tiskem a několik běžných situací",
      blocks: [
        { p: "Než vytisknete větší počet kopií, naskenujte kód jednou telefonem a ověřte, že otevře správnou rezervační stránku. Jeden chybný znak v odkazu a celý balík papíru skončí v koši." },
        { img: { src: shot("edit-and-preview-buttons"), alt: "Nástroj na QR plakáty v telefonu s tlačítky Edit a Preview ve zlatém rámečku a pod nimi část Salon details s názvem salonu", caption: "V telefonu má nástroj dvě tlačítka: „Upravit“ pro zadání údajů a „Náhled“ pro zobrazení plakátu." } },
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Kód otevře špatnou stránku", "Zkontrolujte odkaz v části „QR kód a odkaz na rezervaci“, opravte ho a stáhněte plakát znovu"],
              ["V telefonu plakát nevidíte", "Stiskněte nahoře tlačítko „Náhled“"],
              ["Chcete plakát zveřejnit na sociálních sítích", "Zvolte čtvercový formát nebo formát story a stiskněte „Stáhnout PNG“"],
              ["Jste přihlášeni s účtem salonu", "Zvolte „Moje rezervační stránka VaraaAi“ a odkaz se vyplní za vás"],
            ],
          },
        },
        { p: "Pokud salon potřebuje další tištěné materiály s QR kódem, přečtěte si návod [vícejazyčný ceník](lesson:bang-gia), kde můžete QR kód pro rezervaci přidat i na ceník." },
      ],
    },
  ],
  howTo: {
    title: "Jak vytvořit plakát s QR kódem pro svůj salon",
    id: "jak-vytvorit-plakat-s-qr-kodem-pro-svuj-salon",
    after: "co-pripravit-nez-vytvorite-qr-kod-pro-svuj-salon",
    lead: "Těchto osm kroků sleduje pořadí částí v nástroji. Fungují v telefonu i v počítači.",
    steps: [
      {
        name: "Otevřete nástroj na plakáty",
        text: "Otevřete varaaai.com, sjeďte dolů a klepněte na „QR plakát pro rezervace“, nebo přejděte přímo na [nástroj na QR plakáty](/tools/qr-poster). Můžete ho použít hned, bez přihlášení. V telefonu uvidíte dvě tlačítka, „Upravit“ a „Náhled“.",
        image: { src: shot("qr-booking-poster-maker-link-in-footer"), alt: "Spodní část úvodní stránky VaraaAi v telefonu s odkazem QR booking poster maker ve zlatém rámečku ve skupině Business" },
      },
      {
        name: "Zadejte „Název salonu“ a nahrajte logo",
        text: "V části „Údaje o salonu“ zadejte „Název salonu“ a nahrajte logo, pokud ho máte. Název salonu se zobrazí nad nadpisem plakátu, napište ho tedy tak, jak ho máte na štítu, aby ho klienti poznali.",
        image: { src: shot("salon-name-and-logo-on-qr-poster"), alt: "Část Salon details v nástroji na plakáty s Lumi Beauty Paris v poli Salon name a boxem pro nahrání loga ve zlatém rámečku" },
      },
      {
        name: "Vložte odkaz do části „QR kód a odkaz na rezervaci“",
        text: "Vložte odkaz, který klienti po naskenování otevřou. Může to být váš vlastní odkaz, například na web, Facebook nebo Instagram. Jste-li přihlášeni s účtem salonu VaraaAi, zvolte „Moje rezervační stránka VaraaAi“ a odkaz se vyplní za vás.",
        image: { src: shot("paste-booking-link-for-qr-code"), alt: "Část QR code and booking link s vybranou volbou My own link a polem s adresou rezervační stránky salonu ve zlatém rámečku" },
      },
      {
        name: "Zvolte jazyky a nadpis",
        text: "V části „Texty na plakátu“ zvolte jeden až tři jazyky. Potom vyberte hotový „Nadpis“, například „Naskenujte a rezervujte“ nebo „Rezervujte zde“.",
        image: { src: shot("headline-scan-to-book"), alt: "Box Headline s návrhy Scan to book, Book your next visit a Book here, vybraný a ve zlatém rámečku je Scan to book" },
      },
      {
        name: "Podle potřeby přidejte další řádky",
        text: "Vyplňte další řádky, které chcete mít na plakátu: „Nabídka“, „Otevírací doba“, „Telefon“, „Wi-Fi“. Jsou nepovinné, vyplňte tedy jen ty, které opravdu pomáhají na místě, kde plakát bude viset.",
        image: { src: shot("extra-lines-offer-opening-hours-wifi"), alt: "Nepovinné další řádky Offer, Opening hours, Phone a Wi-Fi ve zlatém rámečku a pod nimi část Design" },
      },
      {
        name: "Zvolte styl a „Hlavní barvu“",
        text: "V části „Vzhled“ vyberte jeden ze čtyř stylů: „Minimalistický“, „Luxusní“, „Pastelový“ nebo „Sezónní“. Potom zvolte „Hlavní barvu“, která ladí se zdmi, křesly nebo logem vašeho salonu.",
        image: { src: shot("poster-style-and-main-color"), alt: "Čtyři styly plakátu Minimal, Luxury, Pastel a Seasonal ve zlatém rámečku a pod nimi paleta Main color" },
      },
      {
        name: "Zvolte formát",
        text: "Zvolte formát podle místa, kde bude plakát sloužit: A4 nebo A5 na dveře, A6 na stůl, skládací stojánek, kulatou samolepku, nebo čtvercový formát a formát story pro Instagram.",
        image: { src: shot("poster-format-a4-a5-a6-sticker-instagram"), alt: "Volby Format A4 portrait, A5 portrait, A6 (table), Folded table tent, Round sticker 10 cm, Instagram a Story ve zlatém rámečku" },
      },
      {
        name: "Stiskněte „Náhled“ a stáhněte",
        text: "Stiskem „Náhled“ uvidíte hotový plakát. Jste-li spokojeni, stiskněte „Stáhnout PDF“ pro tisk, nebo „Stáhnout PNG“ pro zveřejnění na sociálních sítích. Před tiskem většího počtu kopií naskenujte kód jednou telefonem.",
        image: { src: shot("scan-to-book-poster-preview"), alt: "Náhled černého plakátu s názvem salonu, nadpisem Scan to book, řádkem Book online 24/7 a velkým QR kódem ve zlatém rámečku" },
      },
    ],
  },
  faq: [
    {
      q: "Je nástroj VaraaAi na QR plakáty zdarma a musím se přihlásit?",
      a: "Je zdarma a přihlašovat se nemusíte. Nástroj je otevřený všem a funguje hned. Účet salonu jen vyplní odkaz na rezervaci, když zvolíte „Moje rezervační stránka VaraaAi“.",
    },
    {
      q: "Kam vede QR kód na plakátu?",
      a: "Přesně na odkaz, který vložíte do části „QR kód a odkaz na rezervaci“. Může to být rezervační stránka vašeho salonu nebo váš vlastní odkaz, například na web, Facebook nebo Instagram.",
    },
    {
      q: "Mám plakát stáhnout jako PDF, nebo PNG?",
      a: "Pro tisk stiskněte „Stáhnout PDF“, pro sociální sítě „Stáhnout PNG“. Z téhož plakátu si můžete stáhnout obojí.",
    },
    {
      q: "Kam mám v salonu dát plakát s QR kódem?",
      a: "Dobře fungují čtyři místa: skleněné dveře, pokladna, manikúrní stůl a zrcadlo před klientským křeslem. Jsou to místa, kde klienti plakát uvidí při průchodu kolem, při placení a během ošetření.",
    },
    {
      q: "Může QR plakát zobrazit víc než jeden jazyk?",
      a: "Ano. Můžete zvolit jeden až tři jazyky a na plakátu se všechny zobrazí vedle sebe. Hodí se to pro salony, jejichž klienti mluví různými jazyky.",
    },
    {
      q: "Jak zjistím, kolik lidí můj QR kód naskenovalo?",
      a: "Pokud QR kód vede na vaši rezervační stránku VaraaAi, stránka Přehled v administraci počítá skeny za posledních 30 dní.",
    },
    {
      q: "Co mám udělat před tiskem většího počtu kopií?",
      a: "Naskenujte kód jednou telefonem a ověřte, že otevře správnou rezervační stránku. Pokud otevře špatnou, opravte odkaz v nástroji a stáhněte plakát znovu.",
    },
  ],
  related: ["chia-se-link", "bang-gia", "website-salon", "tong-quan"],
};

export default article;

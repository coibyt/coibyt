import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chia-se-link/${name}.webp`;
const shot = (name: string) => `/wiki/chia-se-link/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "odkaz-na-rezervaci-salonu",
  lesson: "chia-se-link",
  category: "marketing",
  title: "Odkaz na rezervaci salonu: kde ho najít, jak získat QR kód a vkládací kód, aby se klienti mohli objednat odkudkoli",
  metaTitle: "Odkaz na rezervaci salonu: odkaz, QR kód a vkládací kód",
  metaDescription:
    "Kde ve VaraaAi najdete odkaz na rezervaci salonu, jak ho sdílet na Facebooku, Instagramu a ve zprávách, stáhnout QR kód a vložit rezervaci na svůj web.",
  keyword: "odkaz na rezervaci salonu",
  keywords: [
    "odkaz na rezervaci do bia na Instagramu",
    "odkaz na rezervaci na Facebook stránce",
    "online rezervace pro nehtové studio",
    "QR kód pro rezervace v salonu",
    "vložení rezervace na web",
    "rezervační tlačítko na web salonu",
    "veřejná rezervační stránka",
  ],
  excerpt: "Jedna rezervační stránka a tři cesty ke klientům: zkopírujte odkaz pro sociální sítě a zprávy, stáhněte QR kód k tisku a získejte vkládací kód pro svůj web.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-mo-link-dat-lich-tren-dien-thoai"),
    alt: "Blondýna ve fialovém šátku sedí u okna kavárny s šálkem kávy a dívá se do telefonu",
  },
  takeaways: [
    "Odkaz na rezervaci najdete **nahoře v „Nastavení“**, v části „Public booking page“.",
    "Klepnutím na **ikonu kopírování** odkaz zkopírujete a vložíte na svou stránku na Facebooku, do bia na Instagramu nebo do zprávy klientovi.",
    "Klepnutím na **ikonu QR** stáhnete QR kód svého salonu pro vizitky, letáky nebo recepci.",
    "Máte-li vlastní web, použijte „Kopírovat odkaz“ a umístěte odkaz za tlačítko, nebo **„Získat vkládací kód“**, aby se klienti rezervovali přímo na vašem webu.",
    "Než cokoli sdílíte, stiskněte „Zobrazit stránku“ a prohlédněte si stránku salonu přesně tak, jak ji vidí klienti.",
  ],
  intro: [
    "Odkaz na rezervaci salonu se vyplatí, jen když na něj klienti narazí. Můžete mít zadané všechny služby, ceny i otevírací dobu, ale když zůstane odkaz schovaný v administraci, klienti vám dál budou psát, jestli nemáte zítra volný termín.",
    "Tento návod vychází z lekce VaraaAi Academy „Sdílejte odkaz na rezervaci“. Dozvíte se, kde odkaz najdete, jak stáhnout QR kód, jak přidat rezervaci na vlastní web a kam co umístit, aby to klienti skutečně viděli.",
  ],
  sections: [
    {
      id: "proc-patri-odkaz-na-rezervaci-vsude-kam-klienti-koukaji",
      title: "Proč patří odkaz na rezervaci všude, kam klienti koukají",
      blocks: [
        { p: "Klienti si vaši rezervační stránku nehledají. Listují Instagramem a vidí nehty, které se jim líbí, nebo jsou na vaší stránce na Facebooku a zjišťují otevírací dobu. Chuť se objednat se objeví právě tam a rychle mizí, když kvůli tomu musejí z toho místa odejít a shánět telefonní číslo." },
        { p: "Pravidlo z lekce je proto jednoduché: čím na více místech se váš odkaz objeví, tím snáz se klienti objednají. Každé místo, kde se salon zobrazuje, od Facebooku a Instagramu po Google, vlastní web a recepci, by mělo vést přímo na vaši rezervační stránku." },
        { p: "Nic z toho nic nestojí. VaraaAi je pro majitele salonů i pro klienty zdarma a vše potřebné je už na stránce „Nastavení“." },
      ],
    },
    {
      id: "odkaz-na-rezervaci-qr-kod-salonu-nebo-vkladaci-kod-co-kam-pa",
      title: "Odkaz na rezervaci, QR kód salonu, nebo vkládací kód: co kam patří",
      blocks: [
        { p: "Všechny čtyři níže uvedené nástroje vedou na stejnou rezervační stránku. Liší se jen tím, kam je umístíte:" },
        {
          table: {
            head: ["Nástroj", "Kde ho najdete", "Kde ho použít"],
            rows: [
              ["Odkaz na rezervaci", "Ikona kopírování pod „Public booking page“", "Stránka na Facebooku, bio na Instagramu, zprávy klientům"],
              ["QR kód", "Ikona QR hned vedle", "Vizitky, letáky, recepce"],
              ["Odkaz pro váš web", "„Kopírovat odkaz“ v části „Website & booking widget“", "Za tlačítkem na vašem vlastním webu"],
              ["Vkládací kód", "„Získat vkládací kód“ ve stejné části", "Vložený do webu, aby se klienti rezervovali přímo tam"],
            ],
          },
        },
        { p: "Odkaz je pro místa, kde klienti mohou klepnout. QR kód je pro všechno vytištěné, kde se nedá klepnout a lidé prostě přiloží telefon a naskenují ho. Poslední dva nástroje mají smysl, až když máte vlastní web." },
      ],
    },
    {
      id: "nejdriv-si-verejnou-rezervacni-stranku-projdete-ocima-klient",
      title: "Nejdřív si veřejnou rezervační stránku projděte očima klienta",
      blocks: [
        { p: "Tlačítko „Zobrazit stránku“ otevře stránku vašeho salonu přesně tak, jak ji vidí klienti. Stiskněte ho dřív, než odkaz někam pošlete, a podívejte se na stránku jako člověk, který ve vašem salonu nikdy nebyl." },
        { img: { src: shot("salon-page-as-customers-see-it"), alt: "Veřejná stránka salonu na tabletu s názvem, hodnocením 5,0 hvězdičky, adresou, telefonním číslem, krátkým popisem a tlačítky Book now a Chat with salon", caption: "Stránka salonu, kterou klienti uvidí po otevření odkazu: název, adresa, popis a tlačítko „Rezervovat nyní“." } },
        {
          ul: [
            "**Název, adresa a telefon** jsou správně. Pokud ne, opravte je v [profilu salonu](lesson:ho-so-salon).",
            "**Služby a ceny** jsou úplné a správné. Viz návod [přidání služeb a cen](lesson:dich-vu).",
            "**Otevírací doba** odpovídá skutečnosti, protože klienti se mohou objednat jen v rámci vaší [otevírací doby](lesson:gio-mo-cua).",
          ],
        },
        { p: "Sdílet rozpracovanou stránku je zbytečná námaha. Klient klepne, najde prázdnou stránku a příště už klepne jen málokdy." },
      ],
    },
    {
      id: "pridejte-odkaz-na-rezervaci-na-facebook-do-bia-na-instagramu",
      title: "Přidejte odkaz na rezervaci na Facebook, do bia na Instagramu a do zpráv",
      blocks: [
        { p: "Lekce jmenuje tři místa, kam odkaz vložit jako první: stránku salonu na Facebooku, bio na Instagramu a zprávy posílané přímo klientům." },
        {
          ul: [
            "**Stránka na Facebooku:** vložte odkaz do informací o stránce a opakujte ho v příspěvcích o nových stylech nebo nabídkách.",
            "**Bio na Instagramu:** tam se klienti dívají, když otevřou váš profil po fotce, která se jim líbí.",
            "**Zprávy:** když se klient zeptá, jestli máte volný termín, pošlete mu odkaz místo výčtu časů. Uvidí, co je volné, a čas si vybere sám.",
          ],
        },
        { img: { src: shot("copy-booking-link-on-overview"), alt: "Stránka Overview v administraci salonu s tlačítkem Copy booking link ve zlatém rámečku vedle tlačítek View salon page, Open calendar a Messages", caption: "Na stránce „Přehled“ je také tlačítko „Copy booking link“, praktické, když ho potřebujete poslat rychle." } },
        { note: "Když odpovídáte klientovi, nemusíte chodit do „Nastavení“. Otevřete „Přehled“, stiskněte „Copy booking link“ a vložte odkaz do konverzace.", kind: "tip", title: "Rychlé odeslání" },
      ],
    },
    {
      id: "qr-kod-salonu-pro-rezervace-kam-ho-vytisknout",
      title: "QR kód salonu pro rezervace: kam ho vytisknout",
      blocks: [
        { p: "Naskenováním QR kódu se otevře přímo vaše rezervační stránka. Lekce navrhuje tři místa, kam ho vytisknout: vizitky, letáky a recepci. Klient, který právě skončil a stojí u pultu s peněženkou, je v nejlepší pozici, aby si rovnou objednal další návštěvu." },
        { p: "QR kód stažený z „Nastavení“ se hodí do vizitek nebo letáků, na které už máte grafiku. Chcete-li hotový plakát s nadpisem „Scan to book“ bez jakéhokoli navrhování, přečtěte si návod [jak vytvořit plakát s QR kódem pro rezervace](lesson:poster-qr). QR kód pro rezervaci může na ceník přidat i nástroj [vícejazyčný ceník](lesson:bang-gia)." },
      ],
    },
    {
      id: "vlozte-rezervacni-stranku-na-svuj-web-nebo-pridejte-rezervac",
      title: "Vložte rezervační stránku na svůj web nebo přidejte rezervační tlačítko",
      blocks: [
        { p: "Část „Website & booking widget“ je na stránce „Nastavení“ níže. Její box „Vložit rezervační stránku“ má dvě tlačítka pro dva různé postupy:" },
        { img: { src: shot("website-and-booking-widget-section"), alt: "Část Website and booking widget s boxem Embed booking page ve zlatém rámečku, adresou pro vložení a tlačítky View page, Copy link a Get embed code" } },
        {
          ul: [
            "**„Kopírovat odkaz“:** dostanete adresu, kterou umístíte za tlačítko na svém webu, například za tlačítko „Rezervovat“. Klienti, kteří na něj klepnou, se dostanou na vaši rezervační stránku.",
            "**„Získat vkládací kód“:** dostanete kus kódu. Vložíte ho do webu a rezervační stránka se zobrazí přímo tam, takže se klienti objednají, aniž by váš web opustili.",
          ],
        },
        { p: "Pokud vám web dělal někdo jiný, odkaz nebo kód zkopírujte a pošlete mu. Pokud web ještě nemáte, přečtěte si návod [vlastní web salonu](lesson:website-salon)." },
        { p: "Jakmile je odkaz na vašich kanálech, [online kontrola salonu](/salon-check) ukáže, jak váš salon vypadá na webu, v Google, na Facebooku a na Instagramu." },
      ],
    },
  ],
  howTo: {
    title: "Jak získat a sdílet odkaz na rezervaci salonu ve VaraaAi",
    id: "jak-ziskat-a-sdilet-odkaz-na-rezervaci-salonu-ve-varaaai",
    after: "odkaz-na-rezervaci-qr-kod-salonu-nebo-vkladaci-kod-co-kam-pa",
    lead: "Prvních pět kroků je pro každý salon. Poslední dva jsou potřeba, jen když máte vlastní web.",
    steps: [
      {
        name: "Otevřete „Nastavení“ a najděte „Public booking page“",
        text: "V administraci otevřete „Nastavení“. Hned nahoře pod názvem salonu je box „Public booking page“ s adresou vašeho salonu a třemi tlačítky pod ní.",
        image: { src: shot("public-booking-page-in-settings"), alt: "Horní část stránky Settings s názvem salonu a boxem Public booking page s adresou salonu ve zlatém rámečku" },
      },
      {
        name: "Klepnutím na ikonu kopírování zkopírujte odkaz",
        text: "Klepněte na ikonu kopírování, první tlačítko zleva. Odkaz na rezervaci se zkopíruje do telefonu nebo počítače a je připraven k vložení.",
        image: { src: shot("copy-icon-booking-link"), alt: "Ikona kopírování pod adresou Public booking page ve zlatém rámečku a vedle ní ikona QR a tlačítko View page" },
      },
      {
        name: "Vložte odkaz na Facebook, Instagram nebo do zprávy",
        text: "Otevřete stránku salonu na Facebooku, bio na Instagramu nebo konverzaci s klientem a odkaz vložte. Po vložení na něj sami jednou klepněte a ověřte, že se otevře stránka vašeho salonu.",
      },
      {
        name: "Klepnutím na ikonu QR stáhněte QR kód",
        text: "Klepněte na ikonu QR vedle ní a stáhněte QR kód svého salonu. Soubor použijte pro tisk na vizitky a letáky, nebo si ho vytiskněte na recepci.",
        image: { src: shot("qr-code-icon-download"), alt: "Ikona QR mezi ikonou kopírování a tlačítkem View page ve zlatém rámečku v boxu Public booking page" },
      },
      {
        name: "Stiskněte „Zobrazit stránku“",
        text: "Stiskem „Zobrazit stránku“ uvidíte stránku salonu tak, jak ji vidí klienti. Zkontrolujte název, adresu, služby a rezervační tlačítko, než odkaz začnete víc šířit.",
        image: { src: shot("view-page-button"), alt: "Zlaté tlačítko View page ve zlatém rámečku v boxu Public booking page nahoře na stránce Settings salonu" },
      },
      {
        name: "S vlastním webem: stiskněte „Kopírovat odkaz“",
        text: "Sjeďte dolů do části „Website & booking widget“. Stiskněte „Kopírovat odkaz“ a tuto adresu umístěte za tlačítko na svém webu.",
        image: { src: shot("copy-link-for-website-button"), alt: "Box Embed booking page s tlačítkem Copy link ve zlatém rámečku a pod ním černým tlačítkem Get embed code" },
      },
      {
        name: "Nebo stiskněte „Získat vkládací kód“",
        text: "Chcete-li, aby se klienti rezervovali přímo na vašem webu, stiskněte „Získat vkládací kód“ a kód vložte do své webové stránky. Rezervační stránka se pak zobrazí přesně tam, kam jste kód vložili.",
        image: { src: shot("get-embed-code-button"), alt: "Černé tlačítko Get embed code ve zlatém rámečku v boxu Embed booking page v části Website and booking widget" },
      },
    ],
  },
  faq: [
    {
      q: "Kde najdu veřejný odkaz na rezervaci svého salonu?",
      a: "Nahoře na stránce „Nastavení“, v části „Public booking page“. Tento box má ikonu kopírování, ikonu QR a tlačítko „Zobrazit stránku“. Na stránce „Přehled“ je také tlačítko „Copy booking link“.",
    },
    {
      q: "Kam mám dát odkaz na rezervaci salonu?",
      a: "Začněte stránkou salonu na Facebooku, bio na Instagramu a zprávami klientům. Máte-li web, přidejte ho i tam za tlačítko. Čím na víc místech se odkaz objeví, tím snáz se klienti objednají.",
    },
    {
      q: "K čemu je QR kód salonu?",
      a: "Je určený k tisku na vizitky a letáky nebo k umístění na recepci. Klient ho naskenuje telefonem a přímo se mu otevře vaše rezervační stránka, aniž by psal adresu.",
    },
    {
      q: "Jak se mohou klienti objednat přímo na mém webu?",
      a: "V „Nastavení“ sjeďte dolů do části „Website & booking widget“ a stiskněte „Získat vkládací kód“. Kód vložte do svého webu a rezervační stránka se zobrazí přímo tam.",
    },
    {
      q: "Jaký je rozdíl mezi „Kopírovat odkaz“ a „Získat vkládací kód“?",
      a: "„Kopírovat odkaz“ vám dá adresu, kterou umístíte za tlačítko na webu, a klienti po stisknutí přejdou na vaši rezervační stránku. „Získat vkládací kód“ vám dá kód, který vložíte do webu, takže se klienti objednávají na vaší vlastní stránce.",
    },
    {
      q: "Jak vidím stránku svého salonu tak, jak ji vidí klienti?",
      a: "Stiskněte „Zobrazit stránku“ v boxu „Public booking page“ nahoře v „Nastavení“. Otevře se stránka salonu přesně tak, jak ji klienti vidí po klepnutí na váš odkaz.",
    },
  ],
  related: ["poster-qr", "bang-gia", "website-salon", "kiem-tra-salon"],
};

export default article;

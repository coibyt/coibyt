import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 1200, h = 750) => ({ src: `/wiki/web-tinh-nang/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "sablona-webu-pro-salon-rezervace-eshop-akce",
  lesson: "web-tinh-nang",
  category: "website",
  title: "Šablona webu pro salon: co umí online rezervace, nabídka služeb s cenami, obchod, akční nabídky a chat s klienty",
  metaTitle: "Šablona webu: rezervace, obchod a akční nabídky",
  metaDescription:
    "Každá šablona webu VaraaAi má online rezervace, ceník služeb, obchod, stránky akcí s odpočítáváním a chat. Prohlédněte si každou stránku a k čemu slouží.",
  keyword: "šablona webu",
  keywords: [
    "web s online rezervací",
    "internetový obchod pro malou firmu",
    "stránka akční nabídky s odpočítáváním",
    "ceník služeb na webu",
    "web kosmetického salonu v telefonu",
  ],
  excerpt: "Sedm stránek je součástí každé šablony: úvod, služby, akce, obchod, rezervace, o nás a kontakt. Tento návod projde každou stránku, co vidí klienti a kde ji spravujete.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("trang-chu-website-mau-flutter-lash", 1200, 750),
    alt: "Úvodní stránka šablony webu Flutter Lash Studio s velkým nadpisem, fotografií prodloužených řas a růžovým tlačítkem pro rezervaci",
  },
  takeaways: [
    "Každá šablona webu má **7 stránek**: úvod, služby, akce, obchod, rezervace, o nás a kontakt.",
    "Klienti **rezervují 24 hodin denně, 7 dní v týdnu**: vyberou službu, specialistu, den a volný čas. Nové rezervace se hned zobrazí ve vaší nástěnce.",
    "**Obchod** má košík a objednávky a **stránka akcí** má akční ceny a odpočítávání času.",
    "Web se sám přizpůsobí, aby vypadal dobře na telefonech, a tlačítko **Book** zůstává vždy dole na obrazovce.",
    "Každé slovo, fotografii i cenu upravujete sami. Webdesignér není potřeba.",
  ],
  intro: [
    "Než si vyberou šablonu webu, chce mnoho majitelů vědět, co jim web může nabídnout kromě představení podniku. Tento návod vysvětluje každou z funkcí šablony webu, které VaraaAi obsahuje: co vidí klienti, kam klepou a kde končí jejich objednávky a rezervace, abyste je mohli vyřídit.",
    "Snímky obrazovky pocházejí ze šablony Flutter Lash Studio, ukázkového studia řas v Hanoji. Šablony pro jiné obory mají jiné barvy, fotografie a služby, ale stránky i způsob jejich používání jsou úplně stejné.",
  ],
  sections: [
    {
      id: "uvodni-stranka-prvni-dojem-a-cesta-na-vsechny-stranky",
      title: "Úvodní stránka: první dojem a cesta na všechny stránky",
      blocks: [
        { p: "Na úvodní stránce klienti přistanou jako první, z Googlu, Facebooku nebo z odkazu, který jste jim poslali. Nahoře je velký nadpis, jedna věta úvodu, fotografie vašeho podniku a dvě tlačítka: **rezervovat** a **zobrazit všechny služby**. Pod tím jsou vaše otevírací doba a tlačítka na Instagram, TikTok a Facebook." },
        { p: "Při procházení dolů klienti uvidí vaše vybrané skupiny služeb, fotografie prostoru, tým, recenze dřívějších klientů, aktuální akce a mapu s navigací. Lišta nahoře odkazuje na všech sedm stránek, takže se klienti nikdy neztratí." },
        { img: { ...img("website-mau-tren-dien-thoai", 540, 1169), alt: "Šablona webu Flutter Lash Studio na telefonu s nadpisem, tlačítkem pro rezervaci řas a pevným tlačítkem Book dole na obrazovce", caption: "V telefonu je tlačítko Book vždy dole na obrazovce." } },
        { note: "Nadpis má jasně říkat, co děláte a kde, například „Přirozené prodloužení řas v Cau Giay“. Taková věta pomůže klientům hned pochopit a pomůže Googlu zařadit váš podnik do správných vyhledávání.", kind: "tip", title: "Napište nadpis pro klienty i pro Google" },
      ],
    },
    {
      id: "stranka-sluzeb-prehledny-cenik-s-tlacitkem-pro-rezervaci-u-k",
      title: "Stránka služeb: přehledný ceník s tlačítkem pro rezervaci u každé služby",
      blocks: [
        { p: "Stránka služeb třídí vaše služby do skupin, například prodloužení řas, lash lifting a obočí. Každá služba má fotografii, název, popis na jeden řádek, **dobu trvání** a **cenu**. Tlačítko **„Book“** vedle ní odvede klienta rovnou k výběru času s už vybranou službou." },
        { img: { ...img("bang-dich-vu-kem-gia-website-mau"), alt: "Stránka služeb šablony webu se skupinou prodloužení řas, u každé služby fotografie, popis, doba trvání 90 až 120 minut, cena a tlačítko Book", caption: "Každá služba má fotografii, popis, dobu trvání, cenu a vlastní tlačítko pro rezervaci." } },
        { p: "Každá služba může mít 2 až 5 fotografií. Klienti na službu klepnou, uvidí fotografie velké a přečtou si delší popis. Ceny, doby trvání a fotografie měníte a služby přidáváte nebo mažete v části **„Služby“** ve své nástěnce. Změny se na webu zobrazí, jakmile je uložíte." },
      ],
    },
    {
      id: "online-rezervace-klienti-si-vyberou-cas-sami-vy-prestanete-o",
      title: "Online rezervace: klienti si vyberou čas sami, vy přestanete odpovídat na zprávy",
      blocks: [
        { p: "Je to nejdůležitější funkce. Na stránce **Booking** projdou klienti čtyřmi kroky:" },
        {
          ol: [
            "Vyberou jednu nebo více služeb a mohou k téže schůzce přidat doplňkové služby.",
            "Vyberou specialistu, nebo to nechají na kterémkoli dostupném.",
            "Vyberou den a volný čas. Časy, které jsou už obsazené nebo mimo vaši otevírací dobu, se nezobrazí.",
            "Zadají jméno, telefonní číslo a poznámku a potvrdí. Podle vašeho nastavení klient platí v salonu, bankovním převodem, nebo zálohou online.",
          ],
        },
        { img: { ...img("dat-lich-online-tren-website-mau"), alt: "Rezervační stránka šablony webu se seznamem služeb pro řasy, cenami a černým tlačítkem Book u každé služby", caption: "První krok rezervační stránky: výběr služby." } },
        { p: "Nové rezervace se hned zobrazí ve vaší nástěnce a v aplikaci VaraaAi. Klienti dostanou potvrzovací zprávu a před návštěvou připomenutí, takže méně lidí zapomene. Pokud chtějí termín změnit nebo zrušit, udělají to sami z odkazu v potvrzení, v časovém limitu, který nastavíte." },
        { note: "Web zobrazuje jen volné časy podle vaší otevírací doby a pracovního rozvrhu jednotlivých členů personálu. Zadejte správnou pracovní dobu dřív, než klientům pošlete odkaz, jinak si někdo může rezervovat čas, kdy máte zavřeno.", kind: "warn", title: "Nejdřív zadejte pracovní dobu" },
        { p: "Nastavení pracovní doby, přestávek mezi klienty a záloh je v návodu k [online rezervaci pro salony](lesson:dat-lich-online)." },
      ],
    },
    {
      id: "obchod-s-produkty-prodavejte-vic-bez-samostatneho-internetov",
      title: "Obchod s produkty: prodávejte víc bez samostatného internetového obchodu",
      blocks: [
        { p: "Stránka **„Shop“** ukazuje produkty, které prodáváte: séra, oleje, sady pro domácí péči. Má vyhledávací pole, řazení, filtry podle skupin a štítek **„On sale“**. Klienti klepnutím na ikonu košíku přidají produkt, potom odešlou objednávku a vyzvednou si ji osobně." },
        { img: { ...img("cua-hang-san-pham-website-mau"), alt: "Stránka obchodu šablony webu s vyhledávacím polem produktů, filtry a třemi produkty pro péči o řasy s cenami a tlačítky košíku", caption: "Obchod má vyhledávání, filtry a košík." } },
        { p: "Nové objednávky se zobrazují v části **„Orders“** ve vaší nástěnce se jménem klienta, telefonním číslem a tím, jak chce zboží převzít. Přidávání produktů a vyřizování objednávek je v návodu [Produkty a objednávky](lesson:san-pham-don-hang). Na webu lze prodávat i dárkové poukazy." },
      ],
    },
    {
      id: "stranka-akci-casove-omezene-ceny-a-odpocitavani-casu",
      title: "Stránka akcí: časově omezené ceny a odpočítávání času",
      blocks: [
        { p: "Každá akce je karta s fotografií, procentuální slevou, přeškrtnutou původní cenou, novou cenou a **odpočítáváním času** do konce. Klienti na akci klepnou, přečtou si podmínky a hned si rezervují za akční cenu." },
        { img: { ...img("trang-uu-dai-website-mau"), alt: "Stránka akcí šablony webu se dvěma kartami, lash lifting se slevou 15 procent a objemové řasy se slevou 20 procent, s původní cenou, novou cenou a odpočítáváním", caption: "Akce ukazují původní cenu, novou cenu a zbývající čas." } },
        { p: "Každá akce má vlastní odkaz, který se hodí do reklam na Facebooku nebo k odeslání dřívějším klientům. Po skončení akce se sama skryje z webu, takže nemusíte myslet na její vypnutí." },
      ],
    },
    {
      id: "o-nas-kontakt-recenze-a-chat",
      title: "O nás, kontakt, recenze a chat",
      blocks: [
        {
          ul: [
            "**About**: příběh vašeho podniku, tým s fotografií a specializací každého člověka a fotografie prostoru.",
            "**Contact**: adresa, mapa, otevírací doba, telefonní číslo, na které klienti klepnou a zavolají, a vaše sociální sítě.",
            "**Reviews**: klienti, kteří službu využili, jsou vyzváni k recenzi a recenze se zobrazují na úvodní stránce.",
            "**Tlačítko chatu**: kulaté tlačítko v pravém dolním rohu. Klienti posílají dotazy a zprávy chodí do vaší nástěnky. Tarif Pro přidává AI chat, který odpovídá na dotazy o cenách a volných časech a rezervuje klientům, i když máte práci.",
            "**Tři jazyky**: zahraniční klienti mohou přepnout na angličtinu nebo finštinu.",
          ],
        },
        { p: "Web je také připravený pro Google: každá stránka má vlastní titulek a popis, fotografie mají popisky a údaje o vašem podniku jsou zapsané tak, aby jim Google rozuměl. Nemusíte nic dalšího instalovat." },
      ],
    },
    {
      id: "kde-vsechno-spravujete",
      title: "Kde všechno spravujete",
      blocks: [
        { p: "Když jste přihlášení a otevřete svůj web, nahoře se zobrazí lišta majitele. Odtud můžete přejít na:" },
        {
          table: {
            head: ["Co chcete udělat", "Kam jít"],
            rows: [
              ["Změnit texty a fotografie na webu", "Tlačítko „Edit website“, potom klepněte na cokoli se zlatým obrysem"],
              ["Změnit rozložení úvodní stránky nebo sadu barev", "Nástěnka, „Website design“"],
              ["Přidat služby nebo změnit ceny", "Nástěnka, „Služby“"],
              ["Zobrazit a uspořádat schůzky", "Nástěnka, „Appointments“, nebo aplikace VaraaAi"],
              ["Přidat produkty a vyřizovat objednávky", "Nástěnka, „Products“ a „Orders“"],
              ["Vytvořit akce", "Nástěnka, „Offers“"],
            ],
          },
        },
        { p: "Pokud ještě nemáte web, návod k [bezplatným šablonám webu](lesson:web-chon-mau) ukazuje, jak ho vytvořit za 5 minut. Změna rozložení a barev je v návodu [Vytvoření webu salonu](lesson:website-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Zkontrolujte web, než klientům pošlete odkaz",
    lead: "Udělejte to jednou po vytvoření webu. Zabere to asi 10 minut.",
    steps: [
      { name: "Otevřete úvodní stránku v telefonu", text: "Zkontrolujte, že název podniku, nadpis, úvodní fotografie a telefonní číslo jsou vaše." },
      { name: "Zkontrolujte stránku služeb", text: "Ověřte, že ceny a doby trvání jsou správné, a smažte služby, které nenabízíte." },
      { name: "Vyzkoušejte testovací rezervaci", text: "Zarezervujte termín z jiného telefonu a zkontrolujte, že se objeví ve vaší nástěnce." },
      { name: "Prohlédněte si Shop a Offers", text: "Skryjte produkty a akce ze šablony, které neprodáváte." },
      { name: "Pošlete odkaz klientům", text: "Vložte odkaz na Facebook, Zalo a Mapy Google a vytiskněte QR kód pro recepci." },
    ],
  },
  faq: [
    { q: "Musí si klienti stáhnout aplikaci, aby se mohli rezervovat?", a: "Ne. Klienti rezervují přímo na webu v prohlížeči telefonu. Zadají jen jméno a telefonní číslo." },
    { q: "Mohu vypnout stránku Shop nebo Offers?", a: "Ano. Pokud neprodáváte produkty, skryjte všechny a stránka se v menu nezobrazí." },
    { q: "Mohou klienti platit zálohu online?", a: "Ano, podle vašeho nastavení plateb. Vy určíte, zda klienti platí v salonu, bankovním převodem, nebo zálohou předem." },
    { q: "Může web číst i zahraniční klient?", a: "Ano. Web je ve vietnamštině, angličtině a finštině a klienti přepínají jazyk tlačítkem nahoře." },
    { q: "Dozvím se, když přijde nová rezervace?", a: "Ano. Nové rezervace se hned zobrazí ve vaší nástěnce a v aplikaci VaraaAi a v telefonu vám přijde oznámení, pokud je zapnete." },
  ],
  related: ["web-chon-mau", "dat-lich-online", "san-pham-don-hang"],
};

export default article;

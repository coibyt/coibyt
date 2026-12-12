import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/website-salon/${name}.webp`;
const shot = (name: string) => `/wiki/website-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "webove-stranky-pro-salon-zdarma",
  lesson: "website-salon",
  category: "marketing",
  title: "Webové stránky pro salon zdarma: 8 kroků k vlastnímu webu nehtového, kadeřnického nebo kosmetického salonu s rezervačním tlačítkem",
  metaTitle: "Webové stránky pro salon zdarma: hotové za 8 kroků",
  metaDescription:
    "Jak si majitelé salonů vytvoří ve VaraaAi vlastní web s rezervačním tlačítkem: vyberte barvy, napište úvod, zapněte sekce, prohlédněte si náhled a zveřejněte.",
  keyword: "webové stránky pro salon zdarma",
  keywords: [
    "tvorba webu pro salon",
    "web nehtového studia",
    "web kosmetického salonu bez grafika",
    "web kadeřnictví s online rezervací",
    "vstupní stránka salonu",
    "jak zveřejnit web salonu",
    "co napsat na úvodní stránku salonu",
  ],
  excerpt: "Vyberte barevnou sadu, napište pár řádků do úvodní sekce, zapněte sekce, které chcete, a zapněte „Publish“. Služby, tým a recenze se berou z údajů, které už máte.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-toc-tao-kieu-cho-khach-trong-salon-co-dien"),
    alt: "Stylistka v bílém saku česá blond klientku sedící u vysokého okna v salonu se zlacenými zrcadly a lustrem",
  },
  takeaways: [
    "Web vašeho salonu najdete pod **„Vstupní stránka“** v administraci. Můžete si ho vytvořit sami, bez najímání grafika.",
    "Vyberte styl v části **„Website colours“** a celý web změní barvu najednou.",
    "Sekce označené **„Automatic“** (služby, tým, recenze) používají údaje, které salon už má, takže nic nepíšete dvakrát.",
    "Dokud je web **koncept**, klienti ho nevidí. Teprve po zapnutí **„Publish“** ho může otevřít kdokoli.",
    "Stiskem „Kopírovat odkaz“ pošlete adresu webu klientům nebo ji přidejte na Facebook, Instagram a Mapy Google.",
  ],
  intro: [
    "Mnoho majitelů salonů chce webové stránky pro salon zdarma, ale zastaví se u první otázky: kdo je vytvoří a kdo je bude upravovat při každé změně cen. Pro salon, který už je na VaraaAi, je odpověď v administraci. Služby, personál a recenze, které už máte, se spojí do webu s rezervačním tlačítkem a vám zbývá jen vybrat barvy a napsat krátký úvod.",
    "Tento návod vychází z lekce VaraaAi Academy „Vlastní web vašeho salonu“. Vyberete barevnou sadu, napíšete úvodní sekci, rozhodnete, které sekce se na úvodní stránce zobrazí, a pak web zveřejníte a pošlete odkaz klientům.",
  ],
  sections: [
    {
      id: "proc-nehtovy-kadernicky-nebo-kosmeticky-salon-potrebuje-vlas",
      title: "Proč nehtový, kadeřnický nebo kosmetický salon potřebuje vlastní web",
      blocks: [
        { p: "Noví klienti si salon obvykle před příchodem vyhledají na internetu. Chtějí vědět, jak vypadá, co nabízí, kolik to stojí a co o něm říkají jiní. Stránka na sociálních sítích odpoví na část toho, ale informace jsou rozptýlené ve starých příspěvcích. Web je shromáždí na jedné adrese." },
        { p: "Web z této lekce ukazuje název salonu, úvod, nabídku s cenami, tým, recenze a tlačítko „Rezervovat nyní“, které zůstává na očích. Klienti si ho mohou přečíst a rovnou se objednat, bez přechodu k telefonátu nebo zprávě." },
        { img: { src: shot("salon-website-on-a-phone"), alt: "Web salonu Lumi Beauty Paris v telefonu s velkým nadpisem Refined beauty in the heart of Paris ve zlatém rámečku nad krátkým úvodem", caption: "Web, který klienti vidí: nahoře název salonu, nadpis, úvod a rezervační tlačítko." } },
        { p: "Nemusíte nikoho najímat. Všechno probíhá na jedné stránce administrace a VaraaAi je pro majitele salonů zdarma." },
      ],
    },
    {
      id: "co-pripravit-nez-zacnete-vytvaret-web-salonu",
      title: "Co připravit, než začnete vytvářet web salonu",
      blocks: [
        { p: "Většina obsahu webu pochází z toho, co salon už má. Než otevřete „Vstupní stránku“, zkontrolujte tři věci, které už existují, a připravte tři věci, které napíšete:" },
        {
          table: {
            head: ["Co potřebujete", "Odkud to pochází"],
            rows: [
              ["Služby s cenami", "Zadané v části „Služby“. Web si je převezme"],
              ["Tým: fotka, jméno a pozice", "Ze seznamu zaměstnanců salonu"],
              ["Recenze klientů", "Schválené recenze s průměrným hodnocením"],
              ["Nadpis a pár řádků úvodu", "Napíšete je v úvodní sekci"],
              ["Obrázky prezentace, až 5", "Fotky salonu nebo vaší nejlepší práce, které nahrajete"],
              ["Text na tlačítku", "Nastavíte ho v „Text tlačítka“, například Rezervovat nyní"],
            ],
          },
        },
        { p: "Pokud je nabídka služeb stále prázdná nebo zaměstnanci nemají fotky, udělejte to nejdřív. Viz návody [nabídka služeb salonu](lesson:dich-vu) a [správa zaměstnanců salonu](lesson:nhan-vien). Záleží i na pořadí služeb, protože „Signature services“ ukazuje prvních 6 služeb v pořadí, do kterého jste je přetáhli." },
      ],
    },
    {
      id: "vyberte-barvy-webu-ktere-ladi-s-vasim-salonem",
      title: "Vyberte barvy webu, které ladí s vaším salonem",
      blocks: [
        { p: "„Website colours“ má pět stylů. Klepněte na jeden a celý web změní barvu najednou, vyzkoušejte tedy všechny a podívejte se, který nejvíc připomíná váš salon. Každá barevná sada má na obrazovce krátký popis:" },
        {
          table: {
            head: ["Barevná sada", "Popis na obrazovce"],
            rows: [
              ["Rose", "„Soft and feminine“ (jemný a ženský)"],
              ["Champagne", "„Elegant and warm“ (elegantní a teplý)"],
              ["Black & Gold", "„Luxurious and bold“ (luxusní a výrazný)"],
              ["Emerald", "„Natural and refined“ (přírodní a vytříbený)"],
              ["Lavender", "„Modern and subtle“ (moderní a nenápadný)"],
            ],
          },
        },
        { img: { src: shot("five-website-colour-sets"), alt: "Barevné sady webu s Rose a Champagne nahoře a Black and Gold, Emerald a Lavender ve zlatém rámečku níže" } },
        { note: "Vyberte barevnou sadu, která je nejblíž skutečným barvám vašeho salonu: stěnám, křeslům, logu. Klient, který se podívá na web a pak vejde dovnitř, pozná místo, které právě viděl v telefonu.", kind: "tip", title: "Vybírejte pro salon, ne podle svého vkusu" },
      ],
    },
    {
      id: "co-napsat-do-uvodni-sekce-na-hlavni-strance-salonu",
      title: "Co napsat do úvodní sekce na hlavní stránce salonu",
      blocks: [
        { p: "Úvodní sekce je první dojem klienta. Má rozvržení, tři textová pole, obrázky prezentace a tlačítko. Tři textová pole mají tři různé úkoly:" },
        {
          table: {
            head: ["Pole", "Co napsat", "Příklad z videa k lekci"],
            rows: [
              ["„Small line above the title“", "Druh salonu a kde je", "Nail & Lash Studio · Paris"],
              ["„Nadpis“", "Krátký řádek o tom, co salon nabízí", "Refined beauty in the heart of Paris"],
              ["„Text“", "Dvě věty: co děláte, jaký je prostor, jak se objednat", "Nails, lashes and skincare in a calm, luxurious setting. Book online in under a minute."],
            ],
          },
        },
        { p: "„Rozvržení“ má čtyři možnosti: „Full-screen photo“, „Obrázek vpravo“, „Obrázek vlevo“ a „Pouze text“. Máte-li dobré fotky salonu, nechte prostor fotce. Pokud zatím žádnou, která by se vám líbila, nemáte, začněte s „Pouze text“ a později to změňte." },
        { p: "„Obrázky prezentace (až 5)“ přijímají až pět fotek, které se na úvodní stránce automaticky střídají. Podle nápovědy na obrazovce se při nenahrání žádné zobrazí výchozí snímek. Skutečné fotky vašeho salonu jsou přesvědčivější, takže ho nahraďte, jakmile to půjde." },
        { p: "Na konci sekce jsou „Text tlačítka“, tedy text na tlačítku, a „Tlačítko odkazuje na“, kam vede. Ve videu je na tlačítku „Book now“ a vede na rezervační stránku. Nezapomeňte stisknout „Uložit“, než sjedete k dalším sekcím." },
      ],
    },
    {
      id: "sekce-uvodni-stranky-ktere-se-vyplni-samy-a-ktere-pisete-vy",
      title: "Sekce úvodní stránky: které se vyplní samy a které píšete vy",
      blocks: [
        { p: "Pod úvodní sekcí je seznam dalších sekcí úvodní stránky. Každá má vpravo přepínač pro zobrazení nebo skrytí. Sekce označené „Automatic“ berou existující údaje vašeho salonu." },
        {
          table: {
            head: ["Sekce", "Co zobrazuje", "Údaje"],
            rows: [
              ["About", "Váš příběh a čím se salon liší", "Napíšete vy"],
              ["Signature services", "Vašich prvních 6 služeb v pořadí, do kterého jste je přetáhli", "Automatic"],
              ["Highlights", "Nabídky, balíčky nebo důvody, proč si vybrat váš salon", "Napíšete vy"],
              ["Gallery", "Až 8 fotek vašeho prostoru a nejlepší práce", "Nahrajete fotky"],
              ["Team", "Fotka, jméno a pozice ze seznamu zaměstnanců", "Automatic"],
              ["Customer reviews", "Schválené recenze s průměrným hodnocením", "Automatic"],
            ],
          },
        },
        { img: { src: shot("team-and-reviews-marked-automatic"), alt: "Sekce Highlights, Gallery, Team a Customer reviews, každá s přepínačem vpravo, u Team a Customer reviews je štítek Automatic", caption: "„Team“ a „Customer reviews“ jsou označeny „Automatic“ a ukazují, kolik položek obsahují." } },
        { p: "Přepínače pomáhají vyhnout se častému omylu domácích webů: prázdným sekcím. Nový salon bez recenzí může „Customer reviews“ vypnout a znovu zapnout, až recenze přibudou. Pracujete-li sami, můžete „Team“ vypnout, pokud ho nepovažujete za potřebný." },
        { img: { src: shot("customer-reviews-on-salon-website"), alt: "Sekce recenzí na webu salonu s průměrem 5,0 hvězdičky ze 2 recenzí a komentářem klienta chválícím pečlivou práci a přátelský personál" } },
      ],
    },
    {
      id: "koncept-zverejneni-a-odeslani-odkazu-na-web-klientum",
      title: "Koncept, zveřejnění a odeslání odkazu na web klientům",
      blocks: [
        { p: "Nový web začíná jako koncept. Stav říká, že ho klienti zatím nevidí, a prohlédnout si ho můžete jen vy tlačítkem „Preview“. Můžete tak upravovat, jak dlouho chcete, a nikdo neuvidí rozpracovanou stránku." },
        { p: "Až budete spokojeni, zapněte „Publish“. Stav se změní na „Live“ a tlačítko náhledu se změní na „View website“. Od té chvíle může web otevřít každý, kdo má odkaz." },
        { img: { src: shot("publish-switch-website-live"), alt: "Karta Salon website se stavem Live, tlačítkem View website a zapnutým přepínačem Publish ve zlatém rámečku" } },
        { p: "Stiskem „Kopírovat odkaz“ získáte adresu webu. Pošlete ji klientům nebo ji přidejte na Facebook, Instagram a Mapy Google svého salonu, aby se lidé, ať vás najdou kdekoli, dostali na stejnou stránku. Další způsoby, jak dostat odkaz ke klientům, popisují návody [odkaz na rezervaci salonu](lesson:chia-se-link) a [plakát s QR kódem pro rezervace v salonu](lesson:poster-qr)." },
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Poslali jste odkaz, ale klient ho nemůže otevřít", "Zkontrolujte, zda je zapnuté „Publish“. Dokud je web koncept, klienti ho nevidí"],
              ["Služby se na webu zobrazují ve špatném pořadí", "Přetáhněte je do nového pořadí v části „Služby“. Web ukazuje prvních 6"],
              ["Sekce na úvodní stránce je prázdná", "Sekci vypněte a znovu zapněte, až budete mít obsah"],
              ["Chcete změnit barvu celého webu", "Vyberte jinou sadu v části „Website colours“"],
            ],
          },
        },
      ],
    },
  ],
  howTo: {
    title: "Jak vytvořit webové stránky salonu zdarma ve VaraaAi",
    id: "jak-vytvorit-webove-stranky-salonu-zdarma-ve-varaaai",
    after: "co-pripravit-nez-zacnete-vytvaret-web-salonu",
    lead: "Těchto osm kroků vede od horní části „Vstupní stránky“ dolů, v pořadí videa k lekci.",
    steps: [
      {
        name: "Otevřete „Vstupní stránku“",
        text: "V administraci klepněte na „Vstupní stránka“. Karta nahoře je „Salon website“ a dokud web nezveřejníte, její stav ukazuje, že ho klienti zatím nevidí. Každá změna až do zveřejnění je viditelná jen pro vás.",
      },
      {
        name: "Vyberte „Website colours“",
        text: "V části „Website colours“ klepněte na styl: Rose, Champagne, Black & Gold, Emerald nebo Lavender. Celý web změní barvu najednou. Ve videu k lekci je vybraná „Champagne“.",
        image: { src: shot("choose-website-colours-champagne"), alt: "Část Website colours s barevnými sadami Rose, Champagne vybranou zatržítkem, Black and Gold a Emerald" },
      },
      {
        name: "Zvolte rozvržení úvodní sekce",
        text: "Sjeďte k úvodní sekci a zvolte rozvržení: fotka přes celou obrazovku, obrázek vpravo, obrázek vlevo nebo pouze text. To je první, co klienti po otevření webu uvidí, proto vyberte rozvržení, které se hodí k fotkám, které máte.",
        image: { src: shot("hero-layout-and-title-for-salon-website"), alt: "Čtyři volby rozvržení Full-screen photo, Image on the right, Image on the left a Text only ve zlatém rámečku a pod nimi pole pro malý řádek a nadpis" },
      },
      {
        name: "Vyplňte malý řádek, „Nadpis“ a „Text“",
        text: "Napište malý řádek nad nadpisem, potom „Nadpis“ a úvod do „Text“. Buďte struční a jasně řekněte, co salon dělá a kde. Klienti to přečtou během několika sekund a rozhodnou se, zda budou listovat dál.",
      },
      {
        name: "Přidejte obrázky prezentace, nastavte „Text tlačítka“ a stiskněte „Uložit“",
        text: "Nahrajte až pět obrázků prezentace. Text na tlačítku nastavte v „Text tlačítka“, například Rezervovat nyní, a stiskněte „Uložit“, aby se úvodní sekce zachovala, než pojedete dál.",
        image: { src: shot("slider-images-and-button-label"), alt: "Pole pro nahrání Slider images (up to 5) ve zlatém rámečku s jednou přidanou fotkou salonu a pod nimi pole Button label s textem Book now" },
      },
      {
        name: "Zapněte nebo vypněte sekce úvodní stránky",
        text: "V sekcích úvodní stránky použijte přepínač vpravo u každé z nich: About, Signature services, Highlights, Gallery, Team, Customer reviews. Sekce označené „Automatic“ berou údaje vašeho salonu, takže nic nepíšete znovu.",
        image: { src: shot("switch-home-page-sections-on-or-off"), alt: "Seznam sekcí úvodní stránky se Signature services označenými Automatic ve zlatém rámečku, každá sekce má vpravo přepínač" },
      },
      {
        name: "Zkontrolujte web tlačítkem „Preview“",
        text: "Vraťte se nahoru ke kartě „Salon website“ a otevřete web tlačítkem „Preview“, nebo „View website“, jakmile je zveřejněn. Znovu si přečtěte nadpis, prohlédněte fotky a sjeďte až na konec, abyste se přesvědčili, že žádná sekce není prázdná.",
        image: { src: shot("view-website-button-and-publish-switch"), alt: "Karta Salon website s tlačítkem View website ve zlatém rámečku vedle přepínače Publish" },
      },
      {
        name: "Zapněte „Publish“ a stiskněte „Kopírovat odkaz“",
        text: "Až budete spokojeni, zapněte „Publish“. Web salonu je zveřejněn a může ho otevřít kdokoli. Stiskem „Kopírovat odkaz“ pošlete adresu klientům nebo ji přidejte na Facebook, Instagram a Mapy Google.",
        image: { src: shot("copy-link-salon-website-address"), alt: "Karta Salon website se stavem Live a tlačítkem Copy link vedle adresy webu ve zlatém rámečku" },
      },
    ],
  },
  faq: [
    {
      q: "Musím pro vytvoření webu salonu ve VaraaAi najímat grafika?",
      a: "Ne. Vytvoříte si ho sami v části „Vstupní stránka“ v administraci: vyberete barvy, napíšete úvodní sekci, zapnete sekce, které chcete, a zveřejníte. Služby, tým a recenze se berou z údajů, které salon už má.",
    },
    {
      q: "Kdy mohou klienti web mého salonu vidět?",
      a: "Až po zapnutí „Publish“. Předtím je web koncept, který klienti nevidí, a můžete si ho prohlédnout jen vy tlačítkem „Preview“.",
    },
    {
      q: "Co znamená štítek „Automatic“ u sekce úvodní stránky?",
      a: "Sekce označená „Automatic“ používá údaje, které salon už má. Služby, tým a recenze se berou z administrace, takže je nepíšete znovu.",
    },
    {
      q: "Kde změním barvy celého webu salonu?",
      a: "V části „Website colours“ ve „Vstupní stránce“. Klepněte na styl, například „Champagne“, a celý web změní barvu najednou.",
    },
    {
      q: "Kolik obrázků prezentace může web salonu mít?",
      a: "Úvodní sekce přijímá až 5 obrázků prezentace, které se na úvodní stránce automaticky střídají. Pokud žádné nenahrajete, zobrazí se výchozí snímek.",
    },
    {
      q: "Jak pošlu adresu webu salonu klientům?",
      a: "Po zveřejnění stiskněte „Kopírovat odkaz“ na kartě „Salon website“. Pošlete odkaz klientům nebo ho přidejte na Facebook, Instagram a Mapy Google svého salonu.",
    },
  ],
  related: ["chia-se-link", "fanpage", "bang-gia", "ho-so-salon"],
};

export default article;

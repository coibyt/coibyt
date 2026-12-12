import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/theo-doi-salon/${name}.webp`;
const shot = (name: string) => `/wiki/theo-doi-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "sledovat-salon-akcni-nabidky",
  lesson: "theo-doi-salon",
  category: "booking",
  title: "Sledujte salon kvůli akcím na VaraaAi: novinky v kadeřnictví a nehtovém studiu a nákup produktů salonu",
  metaTitle: "Sledovat salon a akční nabídky, novinky a produkty | VaraaAi",
  metaDescription:
    "Jak na VaraaAi sledovat salon, abyste v Novinkách viděli jeho akce a novinky, a jak koupit jeho produkty: košík, způsoby platby a vyzvednutí v salonu.",
  keyword: "sledovat salon a akční nabídky",
  keywords: [
    "akce od oblíbeného salonu",
    "novinky kosmetického salonu",
    "koupit produkty salonu online",
    "koupit olejíček na nehtovou kůžičku v nehtovém studiu",
    "přestat sledovat salon",
    "vyzvednutí produktů v salonu",
  ],
  excerpt: "Stiskněte „Follow“, aby se akce a novinky vašeho oblíbeného salonu objevovaly v „Novinky“, a objednejte si jeho péči o domov k vyzvednutí v salonu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-xem-bang-tin-salon-tren-dien-thoai"),
    alt: "Mladá žena s dlouhými vlnitými vlasy v krémovém svetru sedí na pohovce u okna a s úsměvem se dívá do telefonu",
  },
  takeaways: [
    "Tlačítko **„Follow“** je na stránce salonu pod „Book now“. Po stisknutí se změní na „Following“.",
    "Nové příspěvky od salonů, které sledujete, se objevují ve vašich **„Novinky“**: otevřete je klepnutím na své jméno nahoře.",
    "Pokud salon prodává produkty, jeho stránka má tlačítko **„Products“**, které otevře obchod salonu.",
    "Při objednávce si zvolíte jeden ze tří způsobů platby: v salonu, bankovním převodem, nebo domluvou se salonem.",
    "Produkty se **vyzvedávají v salonu**. Salon vás kontaktuje a domluví čas.",
  ],
  intro: [
    "Jakmile máte oblíbený salon, chcete se včas dozvědět, že má akci, nový účes nebo novinku. Na VaraaAi můžete sledovat salon kvůli akčním nabídkám jedním klepnutím: od té chvíle se nové příspěvky salonu objevují ve vašich novinkách samy.",
    "Tento návod vychází z lekce VaraaAi Academy „Follow salons, your feed and the shop“. Dozvíte se, kde stisknout sledovat, jak číst své novinky a jak objednat péči o domov, kterou salon prodává, od košíku po vyzvednutí v salonu.",
  ],
  sections: [
    {
      id: "proc-salon-sledovat",
      title: "Proč salon sledovat",
      blocks: [
        { p: "Sledování vás k ničemu nezavazuje. Nic za vás nerezervuje a nic nestojí. Mění se jen vaše „Novinky“: to, co salon zveřejní, přijde k vám, aniž byste museli procházet stránku každého salonu." },
        { p: "Hodí se třem typům zákazníků:" },
        {
          ul: [
            "Lidem s **oblíbeným salonem**, kteří nechtějí přijít o jeho slevy.",
            "Lidem, kteří **porovnávají několik salonů** a chtějí před výběrem vidět, co který zveřejňuje.",
            "Lidem, kteří v salonu často **kupují péči o domov** a chtějí vědět, kdy dorazí něco nového.",
          ],
        },
        { note: "Pokud si do telefonu [nainstalujete aplikaci VaraaAi](lesson:cai-app), máte své novinky přímo v aplikaci. Otevřete ji a uvidíte akce, nové účesy a novinky od salonů, které sledujete.", kind: "tip", title: "K novinkám rychleji" },
      ],
    },
    {
      id: "co-najdete-ve-svych-novinkach",
      title: "Co najdete ve svých novinkách",
      blocks: [
        { p: "Stránka „Novinky“ říká, že ukazuje nejnovější příspěvky od salonů, které sledujete. Nahoře je řada s nadpisem „Salons you follow“ s logem každého salonu. Pod ní jsou příspěvky, každý s názvem salonu a údajem, kdy byl zveřejněn." },
        { p: "Příspěvky obvykle spadají do tří druhů, které lekce uvádí: akce, nové účesy a novinky salonu. Příspěvek s akcí ve videu k lekci nese štítek „Offer“, krátký text a fotku a přímo pod ním je tlačítko „Book now“." },
        { img: { src: shot("salon-offer-post-in-feed"), alt: "Příspěvek s akcí salonu Lumi Beauty Paris v Novinkách zvýrazněný zlatou barvou, s textem o prosincové slevě na gel, fotkou ze spa a tlačítkem Book now pod ním", caption: "Příspěvek s akcí salonu v „Novinky“." } },
        { p: "Právě tlačítko „Book now“ dělá z novinek víc než obyčejnou stránku zpráv. Akce salonů bývají časově omezené a rezervovat můžete ve chvíli, kdy ji přečtete, místo abyste ji nechali být a zapomněli. Kroky po jeho stisknutí jsou stejné jako při [online rezervaci do salonu](lesson:dat-lich-online)." },
      ],
    },
    {
      id: "nakup-produktu-salonu-platba-a-vyzvednuti",
      title: "Nákup produktů salonu: platba a vyzvednutí",
      blocks: [
        { p: "Mnoho salonů prodává také péči o domov mezi návštěvami, například olejíček na nehtovou kůžičku. Na VaraaAi jsou v obchodě salonu, který otevřete tlačítkem „Products“ na jeho stránce. Objednáte online a vyzvednete v salonu; doručení se nenabízí." },
        { p: "Při objednávce si vyberete jeden ze tří způsobů platby:" },
        {
          table: {
            head: ["Platba", "Jak to funguje", "Hodí se, když"],
            rows: [
              ["Platba v salonu", "Hotově nebo kartou při vyzvednutí", "Do salonu půjdete brzy, například v den termínu"],
              ["Bankovní převod", "Údaje o účtu dostanete hned po objednávce", "Chcete platit předem, nebo bude vyzvedávat někdo jiný"],
              ["Domluva se salonem", "Platbu se salonem domluvíte přes chat", "Máte zvláštní přání, které je třeba nejdřív vyřešit"],
            ],
          },
        },
        { note: "Pole pro poznámku je místo, kam napsat, kdy si chcete produkt vyzvednout. Ve videu k lekci zákaznice píše, že si ho vyzvedne v sobotu odpoledne. Taková poznámka pomůže salonu mít objednávku připravenou a ušetří doplňující dotaz.", kind: "tip", title: "Při objednávce přidejte poznámku" },
        { p: "Po odeslání objednávky vás salon kontaktuje, aby ji potvrdil a domluvil vyzvednutí. Nejjednodušší je obvykle vyzvednout ji při příští návštěvě." },
      ],
    },
    {
      id: "bezne-situace-pri-sledovani-salonu-a-objednavani-produktu",
      title: "Běžné situace při sledování salonů a objednávání produktů",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Chcete přestat vidět příspěvky salonu", "Klepněte nahoře na své jméno, otevřete „Sledované“ a stiskněte „Unfollow“ u daného salonu"],
              ["Vaše novinky jsou prázdné", "Zatím nesledujete žádný salon, nebo salony, které sledujete, nic nezveřejnily. Otevřete stránku salonu a stiskněte „Follow“"],
              ["Nevíte jistě, zda salon už sledujete", "Otevřete jeho stránku: „Following“ znamená, že ano, „Follow“ znamená, že ne"],
              ["Na stránce salonu chybí tlačítko „Products“", "Salon možná na VaraaAi neotevřel obchod s produkty. Pokud chcete něco koupit, zeptejte se salonu"],
              ["Máte před nákupem otázku k produktu", "Použijte tlačítko „Chat with salon“ na stránce salonu"],
              ["Objednali jste, ale nevíte, kdy vyzvednout", "Počkejte, až vás salon kontaktuje s časem vyzvednutí"],
            ],
          },
        },
        { p: "Při otázkách na složení, použití produktu nebo na to, který se hodí na vaše nehty či vlasy, [napište salonu](lesson:chat-voi-salon) ještě před objednávkou. Stylistka, která se o vás stará, ví nejlépe, co byste měli používat." },
      ],
    },
    {
      id: "sledovani-clenska-karta-a-recenze-tri-navyky-staleho-zakazni",
      title: "Sledování, členská karta a recenze: tři návyky stálého zákazníka",
      blocks: [
        { p: "Sledování vám přináší novinky salonu. Další dva návyky přinášejí odměny a možnost vyjádřit se. S [členskou kartou](lesson:the-thanh-vien) přináší každá návštěva bod a plná karta slevu. Po každém termínu můžete [napsat recenzi](lesson:viet-danh-gia), aby salon věděl, co se vám líbilo." },
        { note: "Salony otevírají svůj obchod, potvrzují objednávky a informují zákazníky e-mailem ze své nástěnky. Viz lekce [Prodej produktů a správa objednávek](lesson:san-pham-don-hang).", kind: "info", title: "Vlastníte salon?" },
      ],
    },
  ],
  howTo: {
    title: "Postup, jak sledovat salon, číst novinky a koupit produkty",
    id: "postup-jak-sledovat-salon-cist-novinky-a-koupit-produkty",
    after: "proc-salon-sledovat",
    lead: "První čtyři kroky se týkají sledování a čtení novinek. Poslední čtyři potřebujete jen tehdy, když chcete koupit produkty salonu.",
    steps: [
      {
        name: "Otevřete stránku salonu a stiskněte „Follow“",
        text: "Najděte salon na [stránce vyhledávání](/search) a otevřete jeho stránku. Tlačítko „Follow“ se srdíčkem je hned pod „Book now“. Stačí jedno stisknutí.",
        image: { src: shot("press-follow-on-salon-page"), alt: "Stránka salonu Lumi Beauty Paris na VaraaAi s tlačítkem Follow ve tvaru srdce zvýrazněným zlatou barvou pod tlačítkem Book now" },
      },
      {
        name: "Zkontrolujte, že tlačítko nyní říká „Following“",
        text: "Po stisknutí se tlačítko změní na „Following“. Když to vidíte, salon sledujete a jeho nové příspěvky se budou od teď objevovat ve vašich novinkách.",
        image: { src: shot("button-changes-to-following"), alt: "Stránka salonu po sledování s tlačítkem Following zvýrazněným zlatou barvou vedle tlačítka Products a nad Fanpage" },
      },
      {
        name: "Otevřete své „Novinky“",
        text: "Klepněte nahoře na stránce na své jméno a zvolte „Novinky“. Tato stránka shromažďuje nejnovější příspěvky od všech salonů, které sledujete, na jednom místě.",
        image: { src: shot("open-feed-from-account-menu"), alt: "Stránka Feed na VaraaAi se zvýrazněným tlačítkem účtu, řadou Salons you follow a prvním příspěvkem salonu pod ní (anglické zobrazení)" },
      },
      {
        name: "Čtěte příspěvky a rezervujte hned pod nimi",
        text: "Procházejte akce, nové účesy a novinky. Když uvidíte akci, která vám vyhovuje, stiskněte pod příspěvkem „Book now“ a rezervujte hned, aniž byste se vraceli na stránku salonu.",
        image: { src: shot("book-now-under-feed-post"), alt: "Příspěvek salonu v Novinkách s fialovým tlačítkem Book now zvýrazněným zlatou barvou nad tlačítky Like, Comment a Share" },
      },
      {
        name: "Na stránce salonu stiskněte „Products“",
        text: "Chcete-li koupit péči o domov, otevřete stránku salonu a stiskněte „Products“. Otevře se obchod salonu s fotkou, názvem a cenou každé položky.",
        image: { src: shot("press-products-salon-shop"), alt: "Stránka salonu Lumi Beauty Paris s tlačítkem Products zvýrazněným zlatou barvou vedle tlačítka Following" },
      },
      {
        name: "Klepněte na ikonu tašky u toho, co chcete",
        text: "Každý produkt má na fotce ikonu tašky. Klepnutím na ni přidáte položku do tašky. Když máte všechno, klepněte dole na obrazovce na tašku a zkontrolujte ji.",
        image: { src: shot("tap-bag-icon-on-product"), alt: "Obchod salonu se zvýrazněným olejíčkem Lumi na nehtovou kůžičku 15 ml za 18 eur, s ikonou tašky v rohu fotky produktu" },
      },
      {
        name: "Stiskněte „Continue to checkout“ a zvolte způsob platby",
        text: "V tašce stiskněte „Continue to checkout“. Vyberte jeden ze tří způsobů platby: platba v salonu při vyzvednutí, bankovní převod, nebo domluva se salonem přes chat. Podle potřeby doplňte poznámku pro salon.",
        image: { src: shot("choose-how-to-pay-for-order"), alt: "Obrazovka dokončení objednávky se třemi zvýrazněnými způsoby platby: platba v salonu, bankovní převod a domluva se salonem" },
      },
      {
        name: "Stiskněte „Place order“",
        text: "Zkontrolujte objednávku a stiskněte „Place order“. Na obrazovce se zobrazí „Order placed!“ s rekapitulací a celkovou částkou. Salon vás kontaktuje a domluví vyzvednutí.",
        image: { src: shot("order-placed-collect-at-salon"), alt: "Obrazovka Order placed zvýrazněná zlatou barvou s textem, že vás salon kontaktuje, aby objednávku potvrdil a domluvil vyzvednutí, s objednávkou a celkovou částkou" },
      },
    ],
  },
  faq: [
    {
      q: "Co mám z toho, když na VaraaAi sleduji salon?",
      a: "Nové příspěvky salonu se objevují ve vašich „Novinky“, včetně akcí, nových účesů a novinek. O propagaci oblíbeného salonu se dozvíte hned, aniž byste museli otevírat jeho stránku.",
    },
    {
      q: "Kde je tlačítko „Follow“?",
      a: "Na stránce salonu, hned pod „Book now“. Po stisknutí se tlačítko změní na „Following“.",
    },
    {
      q: "Jak přestanu sledovat salon?",
      a: "Klepněte nahoře na své jméno, otevřete „Sledované“ a stiskněte „Unfollow“ u salonu, jehož příspěvky už vidět nechcete.",
    },
    {
      q: "Kde vyzvednu produkty koupené v obchodě salonu?",
      a: "V salonu. Objednáte online a salon vás potom kontaktuje, aby domluvil čas vyzvednutí.",
    },
    {
      q: "Jak mohu produkty salonu zaplatit?",
      a: "Třemi způsoby: v salonu při vyzvednutí, bankovním převodem, nebo domluvou platby se salonem přes chat. Při dokončení objednávky si vyberete, co je nejsnazší.",
    },
    {
      q: "Stojí sledování salonu něco a rezervuje se tím termín automaticky?",
      a: "Ne. VaraaAi je pro zákazníky zdarma a sledování jen přináší příspěvky salonu do vašich novinek. Termín vznikne, až když si ho sami rezervujete a potvrdíte.",
    },
  ],
  related: ["the-thanh-vien", "the-qua-tang", "hoa-don", "chat-voi-salon"],
};

export default article;

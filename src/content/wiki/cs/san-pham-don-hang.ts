import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/san-pham-don-hang/${name}.webp`;
const shot = (name: string) => `/wiki/san-pham-don-hang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "e-shop-pro-salon",
  lesson: "san-pham-don-hang",
  category: "salon",
  title: "E-shop pro salon: prodávejte kosmetiku online a zpracovávejte objednávky v 8 krocích",
  metaTitle: "E-shop pro salon: prodej kosmetiky online a objednávky",
  metaDescription:
    "Jak salony prodávají produkty pro domácí péči přes VaraaAi: přidejte fotky a ceny, připněte vybrané zboží, sdílejte odkaz na obchod a vyřizujte osobní odběr.",
  keyword: "e-shop pro salon",
  keywords: [
    "prodej kosmetiky v salonu",
    "online obchod pro salon",
    "prodej produktů pro domácí péči v nehtovém studiu",
    "správa objednávek produktů v salonu",
    "objednat online, vyzvednout v salonu",
    "přidat produkty na stránku salonu",
    "maloobchodní prodej v kosmetickém salonu",
  ],
  excerpt: "Přidejte fotky, název, popis a cenu a produkt je v online obchodě vašeho salonu. Zákazníci objednají online, vyzvednou v salonu a vy objednávku označíte jako dokončenou.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("san-pham-cham-soc-tren-ke-da-cua-salon"),
    alt: "Kapátková lahvička s olejem a nádobka s krémem na mramorové desce vedle fialového sametového ručníku a zrcadla ve zlaceném rámu",
  },
  takeaways: [
    "Obchod salonu funguje na principu **objednat online, vyzvednout v salonu**, takže se nic nebalí ani neposílá poštou.",
    "Každý produkt může mít **až 8 fotek** a první z nich je titulní.",
    "Zapněte **„Featured“** a produkt se připne na začátek obchodu. Zapněte **„Sold out“** a produkt zůstane vidět, ale nepůjde objednat.",
    "Když si zákazník zboží vyzvedne, otevřete „Orders“ a stiskněte tlačítko, kterým objednávku označíte jako **předanou a dokončenou**. Objednávka se pak započítá do vašich příjmů.",
    "Nechte zaškrtnuté **„Email the customer“** a zákazník dostane e-mail při každém kroku objednávky.",
  ],
  intro: [
    "Majitelé salonů, kteří hledají e-shop pro salon, většinou chtějí víc než polici vedle pokladny, kterou zákazníci při placení vidí jen pár spěchavých minut. Přitom zákazník, který právě absolvoval ošetření, často chce něco k domácímu používání a nejvíc důvěřuje radě odborníka, který se o něj právě staral.",
    "Tento návod vychází z lekce VaraaAi Academy „Sell products and manage orders“. Naučíte se sami vložit produkt do online obchodu salonu, používat přepínače viditelnosti, poslat zákazníkům odkaz na obchod a vyřídit objednávku od okamžiku, kdy přijde, až do vyzvednutí v salonu.",
  ],
  sections: [
    {
      id: "proc-by-mel-salon-prodavat-produkty-pro-domaci-peci",
      title: "Proč by měl salon prodávat produkty pro domácí péči",
      blocks: [
        { p: "Sada nehtů nebo dobrý střih vydrží jen tehdy, když se o ně zákazník doma správně stará. Nehtová designérka doporučí olejíček na nehtovou kůžičku, krém na ruce nebo vhodný šampon a zákazník ho pak musí jít hledat jinam. Když má salon přesně ten produkt, který doporučil, stane se z rady něco, podle čeho může zákazník hned jednat." },
        { p: "Potíž s policí v salonu je, že ji zákazníci vidí jen tehdy, když tam jsou. Za pár týdnů, když olejíček dojde, si nepamatují název produktu a nechce se jim zaskočit a ptát se. Online obchod drží tu polici otevřenou pořád: zákazníci si prohlédnou fotky, přečtou popis, objednají v telefonu a vyzvednou při další návštěvě." },
        { p: "Se VaraaAi má salon vlastní obchod přímo na své stránce. Řádek nahoře v „Products“ shrnuje, jak to funguje: zákazníci objednají online a vyzvednou v salonu. Nic se neposílá, takže to zvládne i malý salon bez dalších lidí. Jak to vypadá z pohledu zákazníka, si přečtěte v návodu, jak [sledovat salon a nakupovat jeho produkty](lesson:theo-doi-salon)." },
        { note: "„Products“ slouží pro zboží, které prodáváte zákazníkům. Laky, tekutiny a spotřební materiál, které tým používá při práci, se evidují jinde, viz návod ke [skladu salonu](lesson:kho-hang).", kind: "info", title: "Není to totéž co vaše zásoby materiálu" },
      ],
    },
    {
      id: "co-si-pripravit-nez-do-e-shopu-pro-salon-pridate-produkty",
      title: "Co si připravit, než do e-shopu pro salon přidáte produkty",
      blocks: [
        { p: "Stránka nového produktu se dělí na „Photos“, „Details“, „Pricing“ a „Visibility“. Mějte připraveno následující a každý produkt zabere jen pár minut:" },
        {
          ul: [
            "**Fotky produktu.** Až 8 fotek ve formátu JPG, PNG nebo WebP, každá nejvýše 5 MB. První fotka je titulní, tu zákazníci uvidí dřív, než na produkt klepnou.",
            "**Název produktu** s velikostí nebo objemem, aby zákazníci rozlišili dvě velikosti téhož produktu.",
            "**Značka.** Toto pole je nepovinné.",
            "**Popis.** Nápověda v poli radí uvést tři věci: přínosy, hlavní složky a způsob použití.",
            "**Cena** a **běžná cena**, pokud je zboží ve slevě.",
          ],
        },
        { note: "Začněte několika produkty, které váš tým doporučuje po každé návštěvě. Zákazníci o nich už slyšeli a viděli je naživo, takže se objednávají nejsnáz.", kind: "tip", title: "Které produkty přidat jako první" },
      ],
    },
    {
      id: "fotky-nazev-a-popis-kterym-zakaznici-veri",
      title: "Fotky, název a popis, kterým zákazníci věří",
      blocks: [
        { p: "Zákazník, který objednává online, si nemůže kelímek vzít do ruky a prohlédnout. Tuto práci musí odvést fotky a popis. Protože první fotka je titulní, vyberte čistý snímek celého produktu na jednoduchém pozadí. Další fotky použijte na štítek se složením, strukturu krému nebo skutečnou velikost vedle ruky." },
        {
          table: {
            head: ["Pole", "Co napsat"],
            rows: [
              ["„Product name“", "Název, který zákazníci používají, s velikostí. Příklad z videa: Lumi cuticle oil 15 ml"],
              ["„Brand“", "Jméno výrobce, pokud se zákazníci ptají podle značky. Může zůstat prázdné"],
              ["„Description“", "K čemu produkt slouží, hlavní složky, jak a kdy ho používat"],
              ["„Price“", "Cena, kterou zákazník zaplatí v salonu"],
              ["„Regular price (when on sale)“", "Vyplňte jen tehdy, když je produkt zlevněný"],
            ],
          },
        },
        { p: "Popis pište tak, jak byste to vysvětlili zákazníkovi na křesle: kdy produkt použít, kolik a čemu se vyhnout. Popisujte jen přínosy, které uvádí výrobce na obalu, a neslibujte výsledky léčby." },
        { p: "Dole na stránce je „Customers will see“, náhled karty produktu s titulní fotkou a názvem přesně tak, jak se zobrazí v obchodě. Před uložením ho zkontrolujte, abyste odhalili překlep nebo špatně oříznutou titulní fotku." },
      ],
    },
    {
      id: "featured-sold-out-hide-from-shop-ktery-prepinac-kdy-pouzit",
      title: "„Featured“, „Sold out“, „Hide from shop“: který přepínač kdy použít",
      blocks: [
        { p: "Část „Visibility“ má tři přepínače. Rozhodují o tom, jestli zákazníci produkt vidí, kde ho vidí a jestli ho mohou objednat." },
        {
          table: {
            head: ["Přepínač", "Když je zapnutý", "K čemu ho použít"],
            rows: [
              ["„Featured“", "Produkt je připnutý v „Customer favourites“ na začátku obchodu", "Bestsellery, novinky, zboží ve slevě"],
              ["„Sold out“", "Produkt je dál vidět, ale nejde objednat", "Dočasně není skladem a vrátí se"],
              ["„Hide from shop“", "Vidíte ho jen vy, na nástěnce", "Zatím není připravený k prodeji nebo se ještě píše"],
            ],
          },
        },
        { p: "Když znáte rozdíl mezi „Sold out“ a „Hide from shop“, ušetříte si nepříjemnou chvíli: zákazník objedná, domluví si den vyzvednutí a teprve pak zjistí, že zboží došlo. Když něco opravdu dojde, zapněte „Sold out“ ještě ten den. Stálí zákazníci uvidí produkt dál v obchodě a budou vědět, že se vrátí." },
        { img: { src: shot("salon-product-list"), alt: "Seznam produktů salonu s krémem na ruce Peony 50 ml za 14,00 € a olejíčkem Lumi cuticle oil 15 ml za 18,00 €, oba označené Featured, každý s úchytem pro přetažení vlevo", caption: "Uložené produkty se objeví ve vašem seznamu. Přetažením úchytu vlevo změníte pořadí, zákazníci vidí obchod v tomto pořadí." } },
        { p: "Nepřipínejte příliš mnoho zboží. Když je zvýrazněno všechno, zákazníci už nepoznají, co doporučujete. Zbytek se řadí podle pořadí, které nastavíte přetahováním v seznamu." },
        { img: { src: shot("customer-favourites-in-shop"), alt: "Obchod salonu tak, jak ho vidí zákazníci, s částí Customer favourites nadepsanou Our specialists' picks a kartou Lumi cuticle oil 15 ml za 18,00 € označenou New" } },
      ],
    },
    {
      id: "sprava-objednavek-produktu-v-salonu-od-objednani-po-vyzvednu",
      title: "Správa objednávek produktů v salonu od objednání po vyzvednutí",
      blocks: [
        { p: "Když zákazník objedná, objednávka se objeví v „Orders“, které otevřete stejnojmenným tlačítkem nahoře v „Products“. Každá objednávka je karta se čtyřmi údaji: kdo objednal, co objednal, jak bude platit a poznámka zákazníka. V ukázce z videa se platí hotově v salonu a zákazník v poznámce píše, že si zboží vyzvedne v sobotu odpoledne." },
        { p: "Karta má tři navazující fáze: „Ordered“, „Confirmed“ a „Completed“. Zvýrazněná fáze říká, v jakém stavu objednávka je. Nahoře na stránce jsou objednávky také seskupené podle stavu, například „To confirm“ a „Confirmed“, a je tam vyhledávací pole pro zákazníka, produkt nebo číslo objednávky." },
        { img: { src: shot("email-the-customer-checkbox-orders"), alt: "Stránka Orders se zaškrtnutým polem Email the customer, pod ním tlačítko Export to Excel (CSV) a potvrzená objednávka za 18,00 € placená hotově v salonu", caption: "„Email the customer“ je hned pod vyhledávacím polem. Nechte ho zaškrtnuté." } },
        { p: "Poznámku zákazníka si pečlivě přečtěte. Pokud uvádí den a čas, připravte zboží u pultu s jeho jménem. Když zákazník přijde, předejte mu ho, vezměte platbu podle údajů v objednávce a stiskněte zlaté tlačítko, kterým objednávku označíte jako předanou a dokončenou. Objednávka přejde do dokončených a započítá se do vašich příjmů. Potřebujete-li doklad, stiskněte „Print slip“." },
        { p: "Když je „Email the customer“ zaškrtnuté, zákazník dostává e-mail při každém kroku objednávky. Ví, že salon objednávku vidí a že na něj zboží čeká, a vy tak ušetříte dodatečné zprávy." },
      ],
    },
    {
      id: "bezne-situace-a-jak-dostat-obchod-pred-zakazniky",
      title: "Běžné situace a jak dostat obchod před zákazníky",
      blocks: [
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Zboží dočasně není skladem", "Zapněte „Sold out“. Produkt zůstane vidět, ale nepůjde objednat"],
              ["Zboží je ve slevě", "Novou cenu zadejte do „Price“ a původní do „Regular price (when on sale)“"],
              ["Chcete vidět obchod očima zákazníků", "Stiskněte „View shop“ nahoře v „Products“"],
              ["Zákazník si zboží nevyzvedne a objednávku zruší", "Otevřete objednávku v „Orders“ a stiskněte „Cancel order“"],
              ["Potřebujete evidenci objednávek", "Na stránce „Orders“ je tlačítko „Export to Excel (CSV)“"],
            ],
          },
        },
        { p: "Obchod s produkty potřebuje, aby o něm lidé věděli. „Copy link“ vám dá adresu obchodu, kterou pošlete zákazníkům. Tři dobrá místa, kam ji vložit: vaše odpověď, když se někdo ptá, jestli si může něco koupit, [příspěvek na Facebooku](lesson:fanpage) o novince a [reklamní e-mail](lesson:email-marketing) stálým zákazníkům s tlačítkem, které vede do obchodu." },
        { p: "V salonu je nejpřirozenější pořád slovo od stylistky, když zákazník odchází: tohle používejte doma a až dojde, objednejte si to na stránce salonu a vyzvedněte. Pokud má salon [vlastní web](lesson:website-salon), stálí zákazníci obchod najdou snáz." },
      ],
    },
  ],
  howTo: {
    title: "Jak prodávat produkty salonu online přes obchod ve VaraaAi krok za krokem",
    id: "jak-prodavat-produkty-salonu-online-pres-obchod-ve-varaaai-k",
    after: "co-si-pripravit-nez-do-e-shopu-pro-salon-pridate-produkty",
    lead: "Prvních šest kroků přidá jeden produkt, poslední dva sdílejí obchod a vyřídí objednávku. Pořadí odpovídá videu k lekci.",
    steps: [
      {
        name: "Otevřete „Products“ a stiskněte „Add product“",
        text: "Na nástěnce podniku klepněte na „Products“. Nahoře jsou „View shop“, „Copy link“, „Orders“ a „Add product“ a pod nimi pár čísel, například zboží ve slevě a zobrazení. Stisknutím „Add product“ otevřete formulář.",
        image: { src: shot("add-product-view-shop-copy-link"), alt: "Stránka Products na nástěnce s tlačítkem Add product orámovaným zlatě vedle tlačítek View shop, Copy link a Orders a pod nimi dlaždice On sale a Views" },
      },
      {
        name: "Přidejte fotky",
        text: "V části „Photos“ přetáhněte obrázky do pole nebo na ně klikněte a vyberte je ve svém zařízení. Přidat můžete až 8 a první je titulní. Nejnázornější fotku dejte na začátek, protože ji zákazníci uvidí dřív, než si přečtou jediné slovo.",
        image: { src: shot("add-product-photos-up-to-8"), alt: "Prázdné pole Photos orámované zlatě s textem Drop photos here or click to choose a poznámkou, že první fotka je titulní, nejvýše 8 fotek" },
      },
      {
        name: "Vyplňte „Product name“, „Brand“ a „Description“",
        text: "V části „Details“ napište „Product name“ a „Brand“. Do „Description“ napište přínosy, hlavní složky a způsob použití. Zákazníci se při online objednávání nemají koho zeptat, takže popis by měl odpovědět na otázky, které obvykle kladou v salonu.",
        image: { src: shot("product-name-brand-description"), alt: "Část Details s poli Product name a nepovinným Brand orámovanými zlatě a pod nimi pole Group a Description" },
      },
      {
        name: "Zadejte cenu a běžnou cenu",
        text: "Sjeďte dolů do části „Pricing“, vyberte měnu a zadejte cenu. Pokud je produkt ve slevě, zadejte starou cenu také do „Regular price (when on sale)“. Když sleva není, nechte toto pole prázdné.",
        image: { src: shot("product-price-and-regular-price"), alt: "Část Pricing s měnou EUR a polem Price (EUR) s hodnotou 18 orámovaným zlatě a pod ním pole Regular price (when on sale)" },
      },
      {
        name: "Podle potřeby zapněte „Featured“ nebo „Sold out“",
        text: "V části „Visibility“ zapněte „Featured“, aby se produkt připnul na začátek obchodu. Když dojde, zapněte „Sold out“: produkt zůstane vidět, ale nepůjde objednat. Oba přepínače můžete kdykoli změnit.",
        image: { src: shot("featured-and-sold-out-switches"), alt: "Část Visibility s přepínačem Featured orámovaným zlatě a pod ním přepínače Sold out a Hide from shop" },
      },
      {
        name: "Stiskněte „Save product“",
        text: "Zkontrolujte náhled „Customers will see“ dole na stránce a stiskněte „Save product“. Produkt se objeví ve vašem seznamu a v obchodě salonu.",
        image: { src: shot("customers-will-see-save-product"), alt: "Dolní část formuláře produktu s přepínači viditelnosti, polem Video a tlačítkem Save product orámovaným zlatě vedle Cancel" },
      },
      {
        name: "Stiskněte „View shop“ nebo „Copy link“",
        text: "Vraťte se nahoru v „Products“. „View shop“ vám ukáže obchod očima zákazníků, „Copy link“ zkopíruje odkaz, který zákazníkům pošlete zprávou nebo přes sociální sítě. Než odkaz rozešlete, otevřete obchod jednou na vlastním telefonu.",
      },
      {
        name: "Otevřete „Orders“ a označte objednávku jako předanou",
        text: "Když přijde objednávka, otevřete „Orders“ a uvidíte, kdo objednal, co, jak bude platit a jeho poznámku. Když si zákazník zboží vyzvedne, stiskněte zlaté tlačítko, kterým objednávku označíte jako předanou a dokončenou, a podle potřeby „Print slip“. Objednávku dokončete teprve tehdy, když je zboží opravdu v rukou zákazníka, protože dokončené objednávky se počítají do příjmů.",
        image: { src: shot("order-handed-over-print-slip"), alt: "Potvrzená objednávka placená hotově v salonu se jménem zákazníka, olejíčkem na kůžičku, poznámkou zákazníka a zlatým tlačítkem pro předání a dokončení orámovaným vedle Print slip" },
      },
    ],
  },
  faq: [
    {
      q: "Kde si zákazníci vyzvednou zboží z e-shopu salonu na VaraaAi?",
      a: "V salonu. Obchod salonu funguje na principu objednat online, vyzvednout v salonu, takže se nic neposílá poštou. Zákazník objedná online a produkt si vyzvedne v salonu.",
    },
    {
      q: "Kolik fotek může mít jeden produkt?",
      a: "Až 8 fotek na produkt. První fotka je titulní, takže na začátek dejte tu nejnázornější a nejlepší.",
    },
    {
      q: "Co udělá zapnutí „Featured“?",
      a: "Produkt se připne na začátek obchodu, takže ho zákazníci uvidí jako první. Použijte to pro těch pár kousků, které chcete ukázat nejvíc, například bestsellery nebo novinky.",
    },
    {
      q: "Mám produkt, který dočasně není skladem, smazat?",
      a: "Ne. Zapněte „Sold out“: produkt zůstane v obchodě vidět, ale nepůjde objednat. Až zboží dorazí, přepínač vypněte a zákazníci mohou zase objednávat.",
    },
    {
      q: "Zákazník si objednávku vyzvedl. Co mám stisknout v Orders?",
      a: "Stiskněte u té objednávky zlaté tlačítko, kterým ji označíte jako předanou a dokončenou. Objednávka přejde do dokončených a započítá se do vašich příjmů. Potřebujete-li doklad, stiskněte také „Print slip“.",
    },
    {
      q: "Dozvědí se zákazníci, když se jejich objednávka změní?",
      a: "Ano, pokud je na stránce „Orders“ zaškrtnuté pole „Email the customer“. Zákazník pak dostane e-mail při každém kroku objednávky.",
    },
  ],
  related: ["email-marketing", "the-qua-tang-salon", "kho-hang", "fanpage"],
};

export default article;

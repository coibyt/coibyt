import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ve-sinh-tiem/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "uklid-salonu",
  lesson: "ve-sinh-tiem",
  category: "safety",
  title: "Úklid salonu: denní úklidový plán, seznamy pro otevření a zavření a vnitřní kontrolní plán",
  metaTitle: "Úklid salonu: denní úklidový plán a kontrolní plán",
  metaDescription:
    "Úklid salonu podle pokynů města Helsinky: vnitřní kontrolní plán, nejdřív čistit a pak dezinfikovat, ručníky, větrání, odpad a seznamy pro otevření a zavření.",
  keyword: "úklid salonu",
  keywords: [
    "úklidový plán salonu",
    "kontrolní seznam úklidu",
    "vnitřní kontrolní plán salonu",
    "na kolik stupňů prát ručníky v salonu",
    "větrání nehtového studia",
    "otevření kosmetického salonu ve Finsku",
    "nejdřív čistit, pak dezinfikovat",
  ],
  excerpt: "Čistý salon vzniká z drobných úkolů dělaných každý den a zapsaných do plánu: co se uklízí, kdy, čím a kdo. S příklady z pokynů města Helsinky.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chu-tiem-lam-dep-trong-salon-sach-buoi-sang"),
    alt: "Blonďatá majitelka salonu v krémovém topu drží složku a stojí v jasném salonu s řadou bílých kamenných manikúrních stolků",
  },
  takeaways: [
    "Napište **úklidový plán**: co se uklízí, jak často, jakým vybavením a přípravky a kdo to dělá.",
    "**Nejdřív čistit, pak dezinfikovat**, protože špína činí dezinfekci neúčinnou. Cokoli, co je od krve, se vždy dezinfikuje.",
    "Úklidové hadry se perou po každém použití na nejméně 60 °C, nejlépe na 90 °C. Čisté a špinavé ručníky se skladují odděleně.",
    "V Helsinkách musí většina kosmetických provozoven oznámit zahájení městu nejméně 30 dní předem a musí mít vnitřní kontrolní plán.",
    "Z plánu udělejte dva krátké seznamy, jeden pro otevření a jeden pro zavření; kdo práci udělá, odškrtne a podepíše, a majitelka nebo majitel je jednou týdně zkontroluje.",
  ],
  intro: [
    "Úklid salonu je ta část hygieny, kterou klienti pocítí ještě dřív, než usednou. Skutečná čistota ale není příjemná vůně ani lichotivé osvětlení. Spočívá v drobných úkolech pravidelně dělaných každý den a zapsaných jako plán, aby každý v salonu znal svou část.",
    "Tento článek vychází z lekce „Denní úklid salonu a vnitřní kontrolní plán“ z kurzu Hygiena a bezpečnost ve VaraaAi Academy. Jako příklad používá pokyny města Helsinky (Finsko, verze 5/2025), uvedené na konci jako zdroj. Jiné země a města mají jiná pravidla, ale způsob uvažování je velmi podobný. Na konci budete umět sestavit úklidový plán a dva kontrolní seznamy pro vlastní salon.",
  ],
  sections: [
    {
      id: "otevreni-salonu-v-helsinkach-oznameni-30-dni-predem-a-vnitrn",
      title: "Otevření salonu v Helsinkách: oznámení 30 dní předem a vnitřní kontrolní plán",
      blocks: [
        { p: "V Helsinkách musí většina kosmetických provozoven oznámit městu zahájení provozu nejméně 30 dní předem. Holičství a kadeřnictví musí oznamovat jen tehdy, když nabízejí i ošetření kůže. Pravidlo platí i pro práci z domova a na volné noze. Podstatné změny, změna provozovatele nebo ukončení provozu se musí také nahlásit. Poté město provádí pravidelné kontroly a vybírá poplatek." },
        { p: "Důležitější než samotné oznámení je **vnitřní kontrolní plán** (finsky omavalvontasuunnitelma). Vnitřní kontrola znamená, že provozovatel sám určí zdravotní rizika ve svém salonu a umí doložit, co udělal pro jejich prevenci. Provozovny musí tento plán mít a dodržovat ho; město doporučuje ho sepsat. Kadeřnictví musí vnitřní kontrolu provádět i tehdy, když nemusí oznamovat." },
        { img: { src: img("viet-ke-hoach-tu-kiem-soat-cua-tiem"), alt: "Majitelka salonu v krémovém saku sedí u stolu a píše do otevřené složky, vedle ní stojí notebook" } },
        { h3: "Co patří do vnitřního kontrolního plánu" },
        {
          table: {
            head: ["Část", "Obsah"],
            rows: [
              ["Popis provozovny", "Služby, otevírací doba, počet osob, místa s vodou, toalety, vybavení"],
              ["Nástroje", "Jak se nástroje čistí, dezinfikují a sterilizují"],
              ["Rizika", "Citliví klienti, hmyz a hlodavci, potřebné opravy, epidemie"],
              ["Prevence", "Zaškolení zaměstnanců, úklidový plán, údržba větrání, sterilizační indikátory"],
            ],
          },
        },
        { p: "Plán se aktualizuje, když se salon změní. Nástroje, ruce a incidenty není nutné popisovat dlouze: stačí uvést, jakým postupem se salon řídí a kdo za něj odpovídá. Tyto tři postupy mají vlastní lekce: [Nástroje po každé zákaznici](lesson:ve-sinh-dung-cu), [Hygiena rukou, rukavice a ochranné pomůcky](lesson:rua-tay-gang-tay) a [Incidenty: krvácení, alergické reakce, popáleniny](lesson:xu-ly-su-co). Tento článek je o samotné místnosti: plochách, podlahách, ručnících, vodě, vzduchu a odpadu." },
      ],
    },
    {
      id: "nejdriv-cistit-pak-dezinfikovat-uklidovy-plan-nehtoveho-stud",
      title: "Nejdřív čistit, pak dezinfikovat: úklidový plán nehtového studia",
      blocks: [
        { p: "První zásadou úklidu je pořadí. Nejdřív se čistí a pak dezinfikuje, protože špína činí dezinfekci neúčinnou. Stříkat dezinfekci rovnou na stůl, který je ještě pokrytý nehtovým prachem a šmouhami krému, je jen plýtvání přípravkem." },
        {
          table: {
            head: ["Plocha", "Co potřebuje"],
            rows: [
              ["Nedotýká se ošetřované kůže", "Stačí čištění"],
              ["Dotýká se kůže klienta", "Vyčistit, pak vydezinfikovat"],
              ["Je na ní krev, ať se dotýkala klienta, nebo ne", "Vždy se dezinfikuje"],
            ],
          },
        },
        { img: { src: img("lau-sach-mat-ban-lam-mong-bang-khan-am"), alt: "Terapeutka v krémovém topu a černých rukavicích otírá bílý kamenný stůl složenou vlhkou utěrkou, druhou rukou hází hadřík do ocelového kbelíku", caption: "První krok: odstraňte viditelnou špínu." } },
        { img: { src: img("khu-khuan-goi-ke-tay-sau-khi-lau-sach"), alt: "Ruka v rukavici stříká dezinfekci z bílé rozprašovací lahve na čerstvě otřenou krémovou koženou opěrku na ruce", caption: "Druhý krok: vydezinfikujte plochy, které se dotýkají kůže klienta, například opěrku na ruce." } },
        { h3: "Plán, který se často vidí v dobře vedených salonech" },
        {
          table: {
            head: ["Kdy", "Co se uklízí"],
            rows: [
              ["Po každé klientce", "Stůl, opěrka na ruce, židle, lampa a vše, čeho se dotýkaly vaše ruce"],
              ["Na konci každého dne", "Vytřít podlahu, vynést koše, otřít kliky, kohoutky a recepci, umýt umyvadlo na nástroje"],
              ["Každý týden", "Skříně, police, nohy stolů, zásuvky, skleněné dveře"],
            ],
          },
        },
        { note: "Tento plán je běžná dobrá praxe, ne předpis. Jak často budete uklízet, je vaše rozhodnutí; zapište to do úklidového plánu spolu s vybavením, přípravky a jménem toho, kdo to dělá. Úklidový plán patří do vnitřního kontrolního plánu.", kind: "info", title: "Četnost určujete vy" },
        { h3: "Čisté musí být i úklidové vybavení" },
        {
          ul: [
            "Úklidové hadry se perou po každém použití na nejméně 60 °C, nejlépe na 90 °C. Nebo se používají jednorázové hadříky.",
            "Mopy a koště se nenechávají na podlaze a nikdy se neukládají na toaletě. Mají mít vlastní skříň s dveřmi.",
            "Toaleta má vlastní úklidové vybavení, které se snadno rozezná, například podle barvy.",
          ],
        },
        { img: { src: img("tu-rieng-cat-dung-cu-lau-don-khan-theo-mau"), alt: "Krémová skříň s oběma dvířky otevřenými, uvnitř na háčcích visí mop a koště a na polici vedle rozprašovačů leží hromádky hadrů několika barev" } },
      ],
    },
    {
      id: "rucniky-a-textil-ciste-a-spinave-nikdy-nestoji-vedle-sebe",
      title: "Ručníky a textil: čisté a špinavé nikdy nestojí vedle sebe",
      blocks: [
        { p: "Ručníky a textil používané při práci se perou a suší strojově. Pračka nesmí stát na toaletě. Čisté a špinavé věci se skladují odděleně: čisté ručníky v zavřené skříni, použité v nádobě s víkem." },
        { img: { src: img("khan-sach-trong-tu-khan-ban-trong-thung-co-nap"), alt: "Krémová skříň s jedněmi otevřenými dvířky, uvnitř úhledné hromádky bílých ručníků, a v určité vzdálenosti koš s víkem na použité ručníky" } },
        { note: "Hromada čistých ručníků na otevřené polici hned vedle koše se špinavými. Čisté ručníky takto ponechané na očích už nelze považovat za čisté v okamžiku, kdy se dostanou ke klientovi.", kind: "warn", title: "Častá chyba" },
      ],
    },
    {
      id: "mista-s-vodou-vetrani-rostliny-a-odpad",
      title: "Místa s vodou, větrání, rostliny a odpad",
      blocks: [
        { h3: "Místo s vodou u pracovního stanoviště" },
        { p: "Každé pracovní stanoviště potřebuje vlastní místo s vodou přímo vedle sebe nebo velmi blízko, pro mytí rukou a nástrojů, snadno dosažitelné bez průchodu zavřenými dveřmi. Pokud má salon jen jedno, mělo by mít dvě umyvadla. Po mytí nástrojů umyvadlo vyčistěte a vydezinfikujte, než se zase použije pro klienty. Toaleta má vlastní umyvadlo na ruce s tekutým mýdlem a papírovými utěrkami." },
        { img: { src: img("bon-rua-tay-ngay-canh-ban-lam-mong"), alt: "Bílý kamenný manikúrní stůl s opěrkou na ruce a hned vedle umyvadlo na ruce s mosazným kohoutkem, mýdlem a papírovými utěrkami" } },
        { h3: "Větrání nehtového studia" },
        { p: "Podle pokynů města Helsinky musí větrání zajistit nejméně 6 litrů vzduchu za sekundu na osobu. Salon, kde je najednou víc než dvě klientky, nebo salon používající silně zapáchající chemikálie by měl mít mechanické přívodní a odvodní větrání. Stanoviště pro akrylové nehty potřebuje místní odsávání. Do plánu zapište harmonogram výměny filtrů, čištění větracích otvorů a telefon na správce budovy. Proč je čistý vzduch pro pracující tak důležitý, vysvětluje lekce [Alergie a chemie](lesson:di-ung-hoa-chat)." },
        { img: { src: img("mieng-gio-thong-gio-tren-tran-tiem-nail"), alt: "Krémový strop salonu s kulatým bílým větracím otvorem, pod ním řada kamenných manikúrních stolků a na konci místnosti lustr" } },
        { h3: "Pokojové rostliny" },
        { p: "Mnoho majitelů salonů to překvapí: pokyny nedoporučují držet v salonu květiny v květináčích. Zemina obsahuje spoustu mikroorganismů a proudění vzduchu je může roznášet po místnosti." },
        { img: { src: img("chau-cay-trong-tiem-lam-dep-khong-nen-de"), alt: "Velká rostlina v květináči hned vedle manikúrní židle, na kamenné podlaze rozházené suché listy a zemina, zatímco stylistka pracuje na nehtech klientky", caption: "Příklad, jak to dělat nemáte: rostlina v zemině hned vedle místa, kde se klienti ošetřují." } },
        { h3: "Odpad a ostré předměty" },
        {
          ul: [
            "Koše jsou celé, mají víka a vynášejí se dost často, aby se víko vždy zavřelo. Tak není cítit zápach a nepřitahují se hmyz ani hlodavci.",
            "Jehly, čepele a jiné ostré předměty patří do továrně vyrobené nádoby na ostré předměty a pak do schváleného sběrného místa. V Helsinkách jsou to stanice Sortti.",
            "Pokud vidíte stopy hmyzu nebo hlodavců, řešte je okamžitě; nečekejte.",
          ],
        },
      ],
    },
    {
      id: "kontrolni-seznam-uklidu-salonu-pro-otevreni-a-zavreni",
      title: "Kontrolní seznam úklidu salonu pro otevření a zavření",
      blocks: [
        { p: "Plán, který leží v šuplíku, nikomu nepomůže. Nejsnazší způsob, jak ho udržet naživu, je zredukovat ho na dva velmi krátké seznamy. Dva níže jsou běžná dobrá praxe; upravte je podle svého salonu." },
        {
          table: {
            head: ["Ranní otevření", "Večerní zavření"],
            rows: [
              ["Zapnout větrání", "Otřít stoly"],
              ["Vyzkoušet teplou a studenou vodu", "Vytřít podlahu"],
              ["Dost mýdla a papírových utěrek", "Vyprat ručníky"],
              ["Sterilní sáčky v době platnosti", "Vynést koše"],
              ["Koše vynesené", "Umýt umyvadlo na nástroje"],
              ["", "Poznamenat cokoli neobvyklého"],
            ],
          },
        },
        { img: { src: img("danh-sach-kiem-tra-ve-sinh-luc-mo-cua"), alt: "Terapeutka v krémovém topu stojí u recepce s podložkou a perem odškrtává položky na kontrolním seznamu" } },
        { p: "Kdo práci udělá, odškrtne políčko a podepíše se. Na konci týdne majitelka nebo majitel seznamy zkontroluje, aby zjistil, které úkoly se často vynechávají." },
        { note: "Ve VaraaAi využijte oznámení v [týmovém centru](lesson:tien-ich-nhom), abyste celý tým upozornili na seznamy pro otevření a zavření, a jeho sekci školení, aby si noví zaměstnanci přečetli vnitřní kontrolní plán hned první den.", kind: "tip", title: "Připomínejte týmu pomocí VaraaAi" },
      ],
    },
    {
      id: "kdyz-prijde-inspektor-a-pravidla-tam-kde-pracujete",
      title: "Když přijde inspektor, a pravidla tam, kde pracujete",
      blocks: [
        { p: "Inspektor se dívá na víc než na čistý stůl. Může se ptát, která rizika salon určil a co pro ně udělal. Nejlepší odpovědí je jasně napsaný plán a salon, který pracuje přesně tak, jak plán říká." },
        { p: "Hygiena v salonu proto není jeden velký generální úklid. Jsou to drobné úkoly každý den, přičemž každý zná svou část." },
        { note: "Pravidla se liší podle země a města. Požadavky v tomto článku jsou příklady z pokynů města Helsinky. Přesné požadavky pro svůj salon zjistěte u zdravotního úřadu tam, kde pracujete.", kind: "warn", title: "Zeptejte se místního zdravotního úřadu" },
      ],
    },
  ],
  faq: [
    {
      q: "Musí se stůl v nehtovém studiu po vyčištění dezinfikovat?",
      a: "Záleží na ploše. Plocha, která se nedotýká ošetřované kůže, potřebuje jen vyčistit. Plochy, které se dotýkají kůže klienta, například deska stolu a opěrka na ruce, se čistí a pak dezinfikují. Cokoli, co je od krve, se dezinfikuje vždy. Čištění je vždy na prvním místě, protože špína činí dezinfekci neúčinnou.",
    },
    {
      q: "Na kolik stupňů prát ručníky a úklidové hadry v salonu?",
      a: "Podle pokynů města Helsinky se úklidové hadry perou po každém použití na nejméně 60 °C, nejlépe na 90 °C, nebo se používají jednorázové hadříky. Pracovní ručníky a textil se perou a suší strojově, čisté se skladují v zavřené skříni a použité v nádobě s víkem.",
    },
    {
      q: "Co je vnitřní kontrolní plán salonu?",
      a: "Je to plán, do kterého provozovatel zapíše zdravotní rizika ve svém salonu a jak se jim předchází, a pak se jím každý den řídí. V Helsinkách ho musí kosmetické provozovny mít a město doporučuje ho sepsat. Zahrnuje popis provozovny, způsob zpracování nástrojů, rizika a jejich prevenci.",
    },
    {
      q: "Musí se před otevřením nehtového studia ve Finsku oznámit zahájení městu?",
      a: "Podle pokynů města Helsinky musí většina kosmetických provozoven oznámit zahájení městu nejméně 30 dní předem, včetně práce z domova a na volné noze. Kadeřnictví musí oznamovat jen tehdy, když nabízejí ošetření kůže. Jiné obce mohou mít jiné požadavky, zeptejte se proto zdravotního úřadu tam, kde otevíráte.",
    },
    {
      q: "Mohou být v nehtovém studiu nebo spa pokojové rostliny?",
      a: "Pokyny města Helsinky nedoporučují držet v salonu květiny v květináčích, protože zemina obsahuje spoustu mikroorganismů a proudění vzduchu je může roznášet po místnosti.",
    },
    {
      q: "Co patří na denní kontrolní seznam úklidu salonu?",
      a: "Při otevření: zapnout větrání, vyzkoušet teplou a studenou vodu, zkontrolovat mýdlo a papírové utěrky, zkontrolovat, že sterilní sáčky jsou v době platnosti a že jsou koše vynesené. Při zavření: otřít stoly, vytřít podlahu, vyprat ručníky, vynést koše, umýt umyvadlo na nástroje a poznamenat cokoli neobvyklého. Kdo práci udělá, odškrtne a podepíše a majitelka nebo majitel seznam jednou týdně zkontroluje.",
    },
  ],
  related: ["ve-sinh-dung-cu", "rua-tay-gang-tay", "xu-ly-su-co", "di-ung-hoa-chat"],
};

export default article;

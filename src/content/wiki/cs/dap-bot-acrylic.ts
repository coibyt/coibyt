import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dap-bot-acrylic/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "akrylove-nehty-postup-na-formach",
  lesson: "dap-bot-acrylic",
  category: "nail",
  title: "Akrylové nehty: postup na formách ve 12 krocích, metoda tří kuliček",
  metaTitle: "Akrylové nehty: postup ve 12 krocích, metoda tří kuliček",
  metaDescription:
    "Akrylové nehty na formách krok za krokem: primer, nasazení formy, nabrání kuličky, metoda tří kuliček, sundání formy, pilování a péče o štětec.",
  keyword: "akrylové nehty postup",
  keywords: ["jak udělat akrylové nehty", "akrylové nehty krok za krokem", "akrylové nehty metoda tří kuliček", "jak nabrat akrylovou kuličku", "jak vyčistit akrylový štětec", "akrylové nehty pro začátečníky", "jak dlouho tvrdne akryl"],
  excerpt: "Postup pro akrylové prodloužení na formách: dvanáct kroků popořadě, jak nabrat kuličku, kam patří tři kuličky, kdy sundat formu a jak udržet štětec v kondici.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-dap-bot-noi-mong-tai-ban-co-may-hut"),
    alt: "Nehtová designérka v černých rukavicích pracuje na nehtech klientky u bílého kamenného stolu s kulatým odsáváním, dózou růžového prášku a miskou s tekutinou vedle sebe",
  },
  takeaways: [
    "Tři věci platí při celé návštěvě: **kulička se správnou vlhkostí**, žádný akryl na kůži a apex na správném místě.",
    "Zapněte odsávání u stolu **dřív, než otevřete tekutinu**. Nalijte trochu tekutiny do malé zakryté misky, daleko od plamenů.",
    "První kulička jde na špičku na formě, druhá na zátěžovou oblast, aby vznikl apex, třetí malá a tenká u kůžičky.",
    "Nechte akryl zatuhnout, než formu sundáte: poklepejte násadou štětce a poslouchejte **suché cvaknutí**.",
    "Štětec čistěte v tekutině stejné značky, nikdy acetonem. Doplnění objednejte za 2–3 týdny.",
  ],
  intro: [
    "Jak udělat akrylové nehty? Postup se od gelových technik liší v jedné věci: produkt začne tuhnout ve chvíli, kdy se štětec dotkne prášku, a na každou kuličku máte jen pár minut. Proto akrylové designérky neopravují pořád dokola. Každou kuličku položí napoprvé správně a ve stálém pořadí po třech.",
    "Článek vychází z lekce VaraaAi Academy „Akrylové prodloužení: praktický postup krok za krokem“ z kurzu Nehty, která se věnuje akrylovému prodloužení stavěnému na formách. Na konci budete vědět, jak připravit stůl, nabrat dobrou kuličku, stavět třemi kuličkami, sundat formu ve správnou chvíli, dokončit pilování a pak se postarat o štětec.",
  ],
  sections: [
    {
      id: "tri-pravidla-a-co-patri-na-stul",
      title: "Tři pravidla a co patří na stůl",
      blocks: [
        {
          ol: [
            "**Kulička se správnou vlhkostí.** Vlhká, lesklá, kulatá, nekape a není suchá a drobivá. Rozhoduje o tom množství tekutiny ve štětci.",
            "**Žádný akryl na kůži.** To platí i pro primer. Pokud se akryl dotkne kůže, hned ho zvedněte, dokud je měkký.",
            "**Apex na správném místě.** Druhá kulička jde na zátěžovou oblast, tedy tam, kde nehet opouští nehtové lůžko.",
          ],
        },
        { img: { src: img("dung-cu-dap-bot-acrylic-can-chuan-bi"), alt: "Akrylové pomůcky rozložené na krémovém ručníku: zakrytá skleněná miska, lahvička s tekutinou, dóza růžového prášku, štětec, primer, formy, pilníky, leštička, štěteček na prach a rukavice", caption: "Akrylový stůl: malá zakrytá miska na tekutinu, prášek, štětec, primer, formy, pilníky, leštička a štěteček na prach." } },
        { note: "Zapněte místní odsávání u stolu dřív, než otevřete tekutinu, a držte tekutinu daleko od plamenů. Poměr, doba schnutí primeru i doba tuhnutí akrylu se vždy řídí pokyny výrobce. Pravidla pro odsávání a chemické látky se liší stát od státu a město od města.", kind: "warn", title: "Než otevřete tekutinu" },
        { p: "Proč příliš mokrá kulička vede k alergii, proč příliš suchá způsobí odlupování akrylu a jak vybrat tekutinu, vysvětluje teoretický článek [co jsou akrylové nehty](lesson:dap-bot-hieu-dung)." },
      ],
    },
    {
      id: "metoda-tri-kulicek-u-akrylovych-nehtu-kazda-kulicka-ma-jeden",
      title: "Metoda tří kuliček u akrylových nehtů: každá kulička má jeden úkol",
      blocks: [
        { p: "Nehet rozdělte na tři zóny a každé zóně dejte její vlastní kuličku. Tak nikdy nemusíte táhnout akryl daleko, což je ve chvíli, kdy začne tuhnout, velmi těžké." },
        {
          table: {
            head: ["Kulička", "Kam jde", "Její úkol"],
            rows: [
              ["První kulička", "Na formu, těsně před přírodní volný okraj", "Určí délku, tvar špičky a rovné boční stěny"],
              ["Druhá kulička", "Doprostřed nehtu, na zátěžovou oblast", "Vytvoří apex a splyne se špičkou"],
              ["Třetí kulička", "U kůžičky, menší kulička", "Velmi tence přitlačená směrem ke kůži, s mezerou tenkou jako vlas"],
            ],
          },
        },
        {
          ul: [
            "Tlačte a roztírejte **bříškem štětce**, držte ho téměř naplocho.",
            "Mezi kuličkami štětec otřete o papírový ubrousek a znovu ho namočte do tekutiny.",
            "Po třetí kuličce lehce přejeďte po celém povrchu od kůžičky ke špičce, aby byl bez přechodů a hladký.",
          ],
        },
        { note: "Při učení se malé kuličky ovládají snáz než velké. Nabírání kuliček cvičte na cvičných nehtech, dokud nejsou kuličky pokaždé stejné.", kind: "tip", title: "Pro začátečníky" },
      ],
    },
    {
      id: "caste-chyby-u-akrylu-a-jak-je-napravit",
      title: "Časté chyby u akrylu a jak je napravit",
      blocks: [
        {
          table: {
            head: ["Co vidíte", "Příčina", "Co dělat"],
            rows: [
              ["Akryl teče pod volný okraj", "Mezi formou a volným okrajem je mezera", "Formu upravte tak, aby těsně sedla, ještě před první kuličkou"],
              ["Kulička kape a stéká do bočních stěn", "Příliš mnoho tekutiny ve štětci", "Štětec důkladněji otřete o okraj misky, než se dotknete prášku"],
              ["Kulička suchá a drobivá, zrnitý povrch", "Příliš málo tekutiny ve štětci", "Nechte štětec rovnoměrně nasáknout a nevytírejte ho příliš silně"],
              ["Špička se po sundání formy zdeformuje", "Forma byla sundána, dokud byl akryl ještě měkký", "Vyčkejte dobu podle výrobce, poklepejte a poslouchejte suché cvaknutí, pak sundejte"],
              ["Klientka při pilování cítí pálení", "Silný tlak způsobí, že se nehet zahřívá", "Pilujte lehkou rukou a nikdy ne do přírodního nehtu u kůžičky"],
            ],
          },
        },
      ],
    },
    {
      id: "co-klientce-rict-po-akrylovych-nehtech",
      title: "Co klientce říct po akrylových nehtech",
      blocks: [
        { img: { src: img("bo-mong-dap-bot-acrylic-hoan-thien"), alt: "Ruce klientky položené jedna přes druhou na krémovém polštářku, deset přirozeně růžových akrylových nehtů, lesklých a rovnoměrných" } },
        {
          ul: [
            "Nehty nedloubejte a nepoužívejte je jako nástroje.",
            "Na mytí nádobí a úklid noste rukavice.",
            "Každý den si na kůži kolem nehtů naneste olejíček na nehtovou kůžičku.",
            "Když se něco odlepuje, vraťte se do salonu. Nelepte to ani neodtrhávejte sama.",
            "Doplnění objednejte zhruba za 2–3 týdny.",
          ],
        },
      ],
    },
    {
      id: "jak-vycistit-akrylovy-stetec-a-uklidit-stul",
      title: "Jak vyčistit akrylový štětec a uklidit stůl",
      blocks: [
        { p: "Akrylový štětec se při špatném čištění velmi rychle opotřebuje. Čistěte ho v tekutině stejné značky. Nepoužívejte aceton, který štětinu vysušuje a poškozuje. Potom štětec otřete, vytvarujte zpět do špičky a uložte naplocho, nebo jak výrobce doporučuje." },
        { img: { src: img("co-dap-bot-da-rua-sach-dat-nam-ngang"), alt: "Vyčištěný akrylový štětec s krémovými štětinami leží naplocho na papírovém ubrousku vedle zakryté skleněné misky a dózy s práškem" } },
        {
          ul: [
            "Misku i lahvičku s tekutinou pevně zavřete.",
            "Zbytek tekutiny nikdy nelijte do dřezu. Zlikvidujte ho podle bezpečnostního listu produktu.",
            "Věci na jedno použití patří do koše s víkem.",
            "Kovové nástroje dejte ke sterilizaci podle lekce [nástroje po každé klientce](lesson:ve-sinh-dung-cu).",
          ],
        },
      ],
    },
    {
      id: "akrylove-nehty-v-kalendari-a-ceniku-vaseho-salonu",
      title: "Akrylové nehty v kalendáři a ceníku vašeho salonu",
      blocks: [
        { p: "Doplnění akrylu přichází rychle, proto se další termín má objednat předem. Ve VaraaAi [přidáte služby](lesson:dich-vu) pro novou akrylovou sadu a akrylové doplnění se skutečnou délkou, doplnění zapíšete 2–3 týdny dopředu do [kalendáře rezervací](lesson:lich-hen), jakmile klientka zaplatí, a obě ceny zobrazíte v [ceníku](lesson:bang-gia) svého salonu." },
      ],
    },
  ],
  howTo: {
    title: "Akrylové nehty: postup na formách krok za krokem",
    id: "akrylove-nehty-postup-na-formach-krok-za-krokem",
    after: "tri-pravidla-a-co-patri-na-stul",
    lead: "Dvanáct kroků odpovídá pořadí v lekčním videu. Od kroku 6 akryl tuhne minutu po minutě, takže vše musí být připravené předem.",
    supplies: [
      "Akrylová tekutina a prášek od stejné značky, malá miska (dappen) s víčkem",
      "Akrylový štětec, papírové ubrousky, dřevěné tyčinky",
      "Dehydrátor a primer podle pokynů značky akrylu",
      "Formy na nehty (nebo tipy)",
      "Sterilizovaný zatlačovač kůžičky, pilníky, jemná leštička, štěteček na prach",
      "Místní odsávání u stolu, rouška, rukavice",
      "Lesklý top coat nebo barva, olejíček na nehtovou kůžičku",
    ],
    steps: [
      {
        name: "Konzultace, kontrola a zapnutí odsávání",
        text: "Umyjte a vydezinfikujte ruce sobě i klientce a pozorně si prohlédněte nehty i kůži kolem nich. Nehet odlepující se od lůžka, změna barvy, oteklá zarudlá kůže, hnis nebo otevřená rána znamenají, že službu nedělejte, a klientce doporučte lékaře. Zeptejte se, jestli nějaká nehtová služba někdy způsobila svědění, zarudnutí nebo puchýře, jak dlouhé nehty a jaký tvar chce, a hned na začátku zmiňte doplnění každé 2–3 týdny. Než začnete, zapněte odsávání u stolu.",
      },
      {
        name: "Suchá příprava nehtů",
        text: "Pracujte jako u [gel laku](lesson:son-gel): žádné odmáčení, kůžičku jemně zatlačte zpět a odstraňte tenkou vrstvu kůže, která ještě lpí na nehtové plotýnce. Volný okraj zapilujte nakrátko a úhledně, lehce přeleštěte, aby zmizel lesk, smeťte prach a nehty odmastěte. Od této chvíle se nehtové plotýnky nedotýkejte prsty.",
      },
      {
        name: "Naneste dehydrátor a primer",
        text: "Použijte správný typ a naneste ho tak, jak značka předepisuje. Jen jednu velmi tenkou vrstvu, jen na nehtovou plotýnku, daleko od kůže a bočních stěn, protože primer může kůži popálit. Nechte ho schnout tak dlouho, jak výrobce uvádí.",
      },
      {
        name: "Nasaďte formu",
        text: "Forma sedí přímo pod volným okrajem, těsně, bez mezery. Shora lícuje s prstem; z boku pokračuje v linii nehtu, neklesá ani se nezvedá. Při mezeře akryl teče pod ni a nehet je ošklivý i slabý. Pokud používáte tipy, přilepte tip, který přesně odpovídá šířce nehtu, zkraťte ho a před nanesením akrylu zapilujte spoj do tenka. Úpravu a kontrolu forem popisuje článek [jak udělat gelové prodloužení na formách](lesson:noi-mong-form).",
      },
      {
        name: "Nalijte tekutinu a navlhčete štětec",
        text: "Do malé zakryté misky nalijte trochu tekutiny, jen tolik, kolik stačí pro jednu klientku, a otevřete prášek. Štětec namočte do tekutiny, aby se rovnoměrně nasákl, a lehce ho otřete o okraj misky, aby se odstranil přebytek. Právě to, kolik tekutiny ve štětci zůstane, rozhoduje o tom, jestli je kulička mokrá, nebo suchá.",
        image: { src: img("gat-co-vao-thanh-chen-liquid"), alt: "Ruka v černé rukavici otírá špičku akrylového štětce o okraj malé skleněné misky s čirou tekutinou, víčko misky leží vedle" },
      },
      {
        name: "Nabrání kuličky",
        text: "Špičkou štětce se dotkněte povrchu prášku a na chvilku ho podržte, aby tekutina prášek nasákla a vznikla kulatá kulička, pak štětec zvedněte. Před položením se na kuličku podívejte: vlhká, lesklá, kulatá, nekape a není drobivá. Pokud není, štětec otřete a nabeřte jinou, místo abyste ji dávali na nehet klientky.",
      },
      {
        name: "První kulička: špička",
        text: "První kuličku položte na formu těsně před okraj přírodního nehtu. Chvilku počkejte, až se rozlije, pak lehce přitlačte bříškem štětce a roztáhněte ji do prodloužené špičky. Boční stěny držte rovné, jako pokračování stran přírodního nehtu. Touto kuličkou vzniká délka a tvar špičky.",
        image: { src: img("hat-bot-thu-nhat-tren-form-o-dau-mong"), alt: "Kulatá kulička růžového akrylu právě položená na kovové formě těsně před okrajem přírodního nehtu, nad ní štětec", caption: "První kulička leží na formě, těsně u přírodního volného okraje." },
      },
      {
        name: "Druhá kulička: zátěžová oblast",
        text: "Druhou kuličku položte doprostřed nehtu, na zátěžovou oblast, tedy tam, kde nehet opouští nehtové lůžko. Je to kulička, která vytváří apex. Lehce přitlačte, roztáhněte ji tak, aby hladce navázala na špičku, a rovnoměrně ji rozetřete na obě strany.",
        image: { src: img("hat-bot-thu-hai-o-vung-chiu-luc"), alt: "Růžová akrylová špička už přitlačená naplocho na formě, druhá kulička leží uprostřed nehtu a štětec se dotýká části špičky", caption: "Druhá kulička jde doprostřed nehtu, aby vytvořila apex." },
      },
      {
        name: "Třetí kulička: u kůžičky",
        text: "Třetí kulička je menší a jde ke kůžičce. Roztáhněte ji velmi tence, směrem ke kůži čím dál tenčeji, a nechte mezeru tenkou jako vlas. Akryl se nikdy nesmí dotknout kůže; pokud se dotkne, ihned ho zvedněte špičkou štětce nebo dřevěnou tyčinkou, dokud je měkký. Nakonec lehce přejeďte po celém povrchu od kůžičky ke špičce.",
        image: { src: img("hat-bot-thu-ba-mong-gan-chan-mong"), alt: "Špička malého štětce roztírá velmi tenkou vrstvu růžového akrylu u kůžičky, mezi akrylem a kůží zůstává jemná mezera" },
      },
      {
        name: "Nechte zatuhnout, sundejte formu a zkontrolujte",
        text: "Doba tuhnutí závisí na značce, obvykle jen několik minut. Násadou štětce lehce poklepejte na nehet: suché, čisté cvaknutí znamená, že akryl zatuhl. Formu sundejte jemně, táhněte ji dolů, neohýbejte ji zpět nahoru. Před pilováním se podívejte z boku (tenký u kůžičky, nejvyšší nad zátěžovou oblastí, k špičce zase tenčí), zepředu (rovnoměrná C-křivka) a shora (rovné boční stěny, vyvážená špička).",
        image: { src: img("mong-bot-da-cung-sau-khi-thao-form"), alt: "Přirozeně růžové akrylové prodloužení s jemně hranatou špičkou, povrch ještě matný a nezapilovaný, boční stěny rovné a rovnoběžné", caption: "Po sundání formy: matný povrch, rovné boční stěny a žádný akryl na kůži." },
      },
      {
        name: "Závěrečné pilování",
        text: "S odsáváním a v roušce pilujte lehkou rukou. Vytvarujte špičku, vyrovnejte boční stěny, pak povrch rovnoměrně vyhlaďte a zachovejte apex. U kůžičky ho zapilujte opravdu do tenka, aby splynul s přírodním nehtem, ale nezasahujte do přírodního nehtu. Jemnou leštičkou přejeďte po povrchu, prach smeťte místo odfukování a nehty odmastěte.",
        image: { src: img("dua-canh-ben-mong-bot-cho-thang"), alt: "Šedý pilník vedený podél boční stěny čtvercového růžového akrylového nehtu, černé rukavice designérky jsou pokryté prachem z pilování" },
      },
      {
        name: "Top coat nebo barva, pak olejíček",
        text: "Pro přirozený vzhled stačí jeden lesklý top coat. Pro barvu ji naneste navrch, tence a rovnoměrně, stejně jako u gel laku. Pak kápněte kapku olejíčku kolem každého nehtu, jemně ho vmasírujte, dejte klientce rady po zákroku a objednejte doplnění.",
      },
    ],
  },
  faq: [
    {
      q: "Jaký je postup u akrylových nehtů a kam jdou tři kuličky?",
      a: "První kulička jde na formu těsně před přírodní volný okraj a vytvoří délku a tvar špičky. Druhá kulička jde doprostřed nehtu na zátěžovou oblast a vytvoří apex. Třetí kulička je menší, jde ke kůžičce a je velmi tence přitlačená, aniž by se dotýkala kůže.",
    },
    {
      q: "Jak správně nabrat akrylovou kuličku?",
      a: "Štětec namočte do tekutiny, aby se rovnoměrně nasákl, lehce ho otřete o okraj misky, pak se špičkou dotkněte prášku a chvilku ji podržte, dokud nevznikne kulatá kulička. Dobrá kulička je vlhká, lesklá a kulatá, nekape a není drobivá. Začátečníci by měli nabírat malé kuličky, které se snáz ovládají.",
    },
    {
      q: "Jak poznat, že akryl zatuhl natolik, že se dá sundat forma?",
      a: "Vyčkejte dobu podle výrobce, obvykle několik minut, pak násadou štětce lehce poklepejte na nehet. Suché, čisté cvaknutí znamená, že akryl zatuhl. Sundání formy, dokud je akryl ještě měkký, způsobí zdeformování špičky.",
    },
    {
      q: "Čím se čistí akrylový štětec?",
      a: "Tekutinou stejné značky. Nepoužívejte aceton, protože štětinu vysušuje a poškozuje. Potom štětec otřete, vytvarujte zpět do špičky a uložte naplocho, nebo jak výrobce doporučuje.",
    },
    {
      q: "Dá se akryl nanášet na tipy místo na formy?",
      a: "Lekce pracuje na formách: forma sedí těsně pod volným okrajem a akryl se staví na ní. U tipů přilepte tip, který přesně odpovídá šířce nehtu, zkraťte ho a před nanesením akrylu zapilujte spoj do tenka. Další kroky jsou stejné.",
    },
    {
      q: "Co dělat, když se akryl dostane na kůži?",
      a: "Ihned ho zvedněte špičkou štětce nebo dřevěnou tyčinkou, dokud je měkký. Tekutina a nezatuhlý akryl nesmějí na kůži zůstat, protože jsou příčinou alergie a také místem, kde se akryl odlepí jako první.",
    },
  ],
  related: ["dap-bot-hieu-dung", "noi-mong-form", "fill-mong", "builder-gel"],
};

export default article;

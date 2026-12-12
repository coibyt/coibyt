import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dam-mi-mong-dung-hen/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "doplneni-ras-nebo-nova-sada",
  lesson: "dam-mi-mong-dung-hen",
  category: "tips",
  title: "Doplnění řas, nebo nová sada? Proč se vyplatí doplňovat řasy a gelové nehty včas, a ne čekat, až se rozpadnou",
  metaTitle: "Doplnění řas, nebo nová sada? Proč jít na doplnění včas",
  metaDescription:
    "Doplnění řas, nebo nová sada? Proč řasy po 2–3 týdnech řídnou, gelové nehty po 3–4 týdnech přerostou a proč včasné doplnění udrží vzhled s menší námahou.",
  keyword: "doplnění řas nebo nová sada",
  keywords: ["co když s doplněním řas počkám moc dlouho", "jak často doplňovat gelové nehty", "přerostlé gelové nehty", "proč se přerostlé gelové nehty lámou", "musí se při doplnění nehtů sundat všechno", "odlupující se gelové nehty před termínem"],
  excerpt: "Čekat, až vám řasy vypadají a gelové nehty se odlupují, zní šetrně, ale nakonec je to víc práce. Tady je, proč je lepší doplňovat řasy a nehty včas.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("doi-tay-khach-voi-bo-mong-gel-moi-dam-tren-ban-da"),
    alt: "Ruce klientky spočívají jedna na druhé na krémovém polštářku pod ruce, krátké nehty v bledě růžové, vedle sklenice vína a fialové pivoňky",
  },
  takeaways: [
    "Po **2–3 týdnech** část umělých řas vypadne spolu s přírodními a linie řas vypadá řídce a nerovnoměrně. Doplnění zaplní mezery a vymění přerostlé řasy.",
    "Po **3–4 týdnech** přírodní nehet povyroste a gel se posune ke špičce: nehet je shora těžký, snadno se zlomí nebo odlepí.",
    "**Doplnění nehtů** znovu vyváží tvar a překryje novou část, aniž by se začínalo od nuly.",
    "Když to necháte příliš dlouho, je doplnění téměř nová sada: trvá déle a někdy se musí sundat všechno.",
    "Rezervovat si další doplnění hned po dokončení je nejjednodušší způsob, jak termín nezmeškat.",
  ],
  intro: [
    "Doplnění řas, nebo nová sada, až vám všechno vypadne, a stejná otázka u odlupujících se gelových nehtů? Hodně lidí čeká v domnění, že tím ušetří. Není to lepší cesta: během těch týdnů čekání má linie řas mezery, nehty jsou shora těžké a snadno se lámou, a když se nakonec vrátíte, práce trvá mnohem déle.",
    "Tento článek vychází z lekce „Proč doplňovat řasy a nehty včas?“ z kurzu Moja Beauty v VaraaAi Academy, což jsou krátká videa pro zákaznice ze salonu Moja Beauty v Helsinkách. Na konci pochopíte, co se s prodlouženými řasami a gelovými nehty děje po několika týdnech a proč pravidelné doplňování udrží vzhled s menší námahou.",
  ],
  sections: [
    {
      id: "co-se-deje-s-prodlouzenymi-rasami-po-2-3-tydnech",
      title: "Co se děje s prodlouženými řasami po 2–3 týdnech",
      blocks: [
        { p: "Přírodní řasy v rámci svého cyklu vypadávají po několika denně a umělé řasy na nich odcházejí s nimi. Po dvou až třech týdnech je část sady pryč. Linie řas začne vypadat řídce a nerovnoměrně, s viditelnými mezerami. Zbylé umělé řasy mezitím vyrostly spolu s přírodními, spoj se vzdálil od víčka a některé umělé řasy se začnou kroutit do strany nebo trčet." },
        { p: "To neznamená, že jsou řasy poškozené. Je to normální rytmus přírodních řas, jak vysvětluje článek [proč je normální ztratit 2–5 řas denně](lesson:chu-ky-rung-mi)." },
      ],
    },
    {
      id: "doplneni-ras-nebo-nova-sada-doplneni-je-rychlejsi-a-rasy-zus",
      title: "Doplnění řas, nebo nová sada: doplnění je rychlejší a řasy zůstanou rovnoměrné",
      blocks: [
        { p: "Doplnění řas přidá umělé řasy tam, kde chybějí, a vymění ty, které přerostly. Umělé řasy, které ještě vypadají dobře a sedí blízko víčka, zůstanou. Protože se nedělá celá sada znovu, je doplnění rychlejší než nová sada a řasy vždy vypadají rovnoměrně a plně." },
        { img: { src: img("go-soi-mi-noi-da-moc-dai-khi-dam-mi"), alt: "Dvě pinzety v rukou stylistky v černých rukavicích odstraňují při doplnění přerostlou umělou řasu z oka klientky ležící se zavřenýma očima", caption: "Při doplnění stylistka odstraní umělé řasy, které se vzdálily od víčka." } },
        { img: { src: img("gan-soi-mi-noi-moi-vao-cho-mi-thua"), alt: "Stylistka v černých rukavicích dvěma pinzetami nalepuje novou umělou řasu tam, kde se linie řas klientky ležící se zavřenýma očima ztenčila", caption: "Nové umělé řasy přijdou tam, kde řasy vypadly." } },
        { p: "Co když to necháte moc dlouho? Jakmile většina umělých řas vypadne a zbytek přeroste, je doplnění téměř nová sada. Každý salon má vlastní pravidlo, jak dlouho po poslední návštěvě se ještě počítá jako doplnění, proto se zeptejte u svého. Nejjednodušší je rezervovat si doplnění hned po dokončení." },
        { img: { src: img("kiem-tra-dinh-chum-sau-khi-dam-mi"), alt: "Stylistka v černých rukavicích vede pinzetu rovně skrz umělé řasy na zavřeném oku klientky, aby zkontrolovala, že nejsou žádné řasy slepené" } },
        { note: "Při doplnění stylistka také čte vaši sadu: ztráta víc na jedné straně, prázdné místo ve vnějším koutku nebo vypadávání všude má každé svou příčinu. Řekněte stylistce, jak spíte a jak se odličujete. Odbornou stránku věci najdete v článku [jak často je potřeba řasy doplňovat](lesson:mi-dam-thao-hieu-dung).", kind: "tip", title: "K čemu ještě doplnění slouží" },
      ],
    },
    {
      id: "prerostle-gelove-nehty-po-3-4-tydnech-proc-se-lamou",
      title: "Přerostlé gelové nehty po 3–4 týdnech: proč se lámou",
      blocks: [
        { p: "Přírodní nehet roste pořád a nese gel s sebou. Po třech až čtyřech týdnech je u kořene vidět pruh nového nepokrytého přírodního nehtu a schůdek tam, kde starý gel končí." },
        { img: { src: img("mong-gel-sau-mot-thang-lo-khoang-mong-that-o-chan"), alt: "Detail prstu s průsvitně růžovým gelem přerostlým asi o měsíc, u nehtové kůžičky je vidět pruh holého přírodního nehtu", caption: "Asi po měsíci: pruh nového nehtu u kořene." } },
        { p: "Důležitější než mezera je rovnováha. Nejsilnější část gelu, která byla položená přesně tam, kde nehet podpírá, se posunula ke špičce. Nehet je delší a shora těžký jako páka: každý úder přenáší sílu do místa, kde nehet vychází z prstu. Nehet se tam snadno zlomí napříč nebo se odlepí u kořene." },
        { img: { src: img("loi-mong-noi-de-qua-lau-nut-o-vung-chiu-luc"), alt: "Příklad dlouhého gelového prodloužení při pohledu ze strany, prasklého v zátěžové oblasti přesně tam, kde přírodní nehet vychází z prstu", caption: "Příklad: nehet ponechaný příliš dlouho, shora těžký a prasklý v zátěžové oblasti." } },
      ],
    },
    {
      id: "doplneni-nehtu-nehet-znovu-vyvazi-nezacina-se-od-nuly",
      title: "Doplnění nehtů nehet znovu vyváží, nezačíná se od nuly",
      blocks: [
        { p: "Doplnění vyváží celou sadu, není to jen přidaný gel přes mezeru. Nehtová designérka zbrousí starý produkt, zejména silnou část, která se posunula dopředu, v případě potřeby nehet zkrátí, překryje novou část a znovu postaví nejsilnější bod na správném místě. Výsledkem jsou pevné, rovnoměrné nehty a nemusíte nechat všechno sundat a udělat znovu." },
        { img: { src: img("phu-gel-moi-len-phan-mong-moi-moc-khi-dam"), alt: "Malý gelový štětec nanáší hladkou vrstvu průsvitně růžového stavebního gelu na celý nehet klientky, okraj je úhledný u kůžičky a nedotýká se kůže" } },
        {
          table: {
            head: ["Stav při příchodu", "Obvyklý postup"],
            rows: [
              ["Nový růst, starý produkt stále pevně drží", "Doplnění"],
              ["Malé odlepení na okraji", "Odlepenou část zbrousit, pak doplnění"],
              ["Velké odlepené plochy, vzduchové kapsy", "Úplné sundání a nová sada"],
              ["Zelené skvrny, změna barvy, bolest, zarudnutí", "Žádná úprava, navštivte lékaře"],
            ],
          },
        },
        { p: "Nehtová designérka nikdy nestaví přes odlepenou část. Pod ní se zachytí voda, olej a špína, v teple a vlhku vzniká prostředí pro bakterie a houby a nová vrstva navrch se znovu velmi rychle odlepí. Proto doplnění usnadní, když přijdete včas, dokud starý produkt ještě pevně drží." },
        { img: { src: img("thoi-quen-sai-tu-boc-son-gel-dang-bong"), alt: "Příklad špatného zlozvyku: dvě ženské ruce, jeden prst podebírá a odlupuje odlepující se červený gel lak na nehtu druhé ruky", caption: "Špatný zlozvyk: odloupnutím odlepeného gelu se přírodní nehet ztenčí." } },
        { note: "Pokud se nehet mezi návštěvami odlepuje, láme nebo loupe, neodlupujte ho ani na něm neškrábejte. Vraťte se do salonu dřív. Pokud pod odlepenou částí vidíte zelenou skvrnu nebo změnu barvy, nebo cítíte bolest, otok či zarudnutí, navštivte lékaře.", kind: "warn", title: "Když má nehet problém před termínem" },
        { p: "Víc o vyvážení nehtu a o nejsilnějším bodě si přečtěte v článku [proč gelové a akrylové nehty potřebují včasné doplnění](lesson:fill-mong-hieu-dung). Zlozvyky, kvůli kterým se gel odlepuje předčasně, jsou popsány v článku [5 zlozvyků, kvůli kterým se gelové nehty odlepují](lesson:5-thoi-quen-gel-bong)." },
      ],
    },
    {
      id: "rozvrh-doplnovani-ras-a-nehtu-ktery-si-zapamatovat",
      title: "Rozvrh doplňování řas a nehtů, který si zapamatovat",
      blocks: [
        {
          table: {
            head: ["Úprava", "Obvyklé doplnění po", "Znamení, že je čas"],
            rows: [
              ["Prodloužení řas", "2–3 týdny", "Řídké, nerovnoměrné řasy s mezerami"],
              ["Gelové nehty", "3–4 týdny", "Nový růst u kořene, nehty shora těžké"],
            ],
          },
        },
        { p: "Jsou to obvyklá rozmezí. Pokud vám řasy vypadávají rychleji, nehty rostou rychleji nebo hodně pracujete rukama, možná budete muset přijít dřív." },
        { p: "Mezi doplněními udrží sadu v kondici péče o řasy podle článku [péče o řasy po prodloužení nebo liftingu](lesson:cham-soc-sau-lam-mi), dokud nenastane čas na doplnění. Je čas na doplnění? Ve VaraaAi se můžete [rezervovat v salonu Moja Beauty](/b/moja-beauty): vyberete službu, vyberete čas a máte hotovo. Rezervace můžete zkontrolovat nebo zrušit způsobem popsaným v článku [jak zrušit rezervaci na kosmetickou službu](lesson:lich-hen-cua-toi)." },
      ],
    },
  ],
  faq: [
    {
      q: "Mám jít na doplnění řas, nebo počkat na novou sadu?",
      a: "Jděte na doplnění. Po dvou až třech týdnech je přidání umělých řas tam, kde chybějí, a výměna přerostlých rychlejší než nová sada a řasy vypadají stále rovnoměrně. Když počkáte, až všechny vypadnou, strávíte týdny s řídkými, nerovnoměrnými řasami a další návštěva je téměř celá sada.",
    },
    {
      q: "Jak často je potřeba prodloužené řasy doplňovat?",
      a: "Obvykle každé dva až tři týdny. To už část umělých řas vypadla spolu s přírodními a objevují se mezery.",
    },
    {
      q: "Jak často se mají doplňovat gelové nehty?",
      a: "Obvykle každé tři až čtyři týdny, jakmile přírodní nehet povyroste. Pokud vám nehty rostou rychle nebo jste na ruce hrubí, objednejte se dřív.",
    },
    {
      q: "Proč se přerostlé gelové nehty lámou?",
      a: "Jak nehet roste, nejsilnější část gelu se posouvá ke špičce a nehet je dlouhý a shora těžký. Síla každého úderu míří do místa, kde nehet vychází z prstu, takže se tam zlomí napříč nebo odlepí u kořene.",
    },
    {
      q: "Znamená doplnění nehtů sundat všechen starý gel?",
      a: "Ne, pokud starý produkt ještě pevně drží. Nehtová designérka starou vrstvu zbrousí, překryje novou část a znovu vyváží tvar. Jen velké odlepené plochy nebo vzduchové kapsy znamenají, že se musí sundat všechno.",
    },
    {
      q: "Co dělat, když se mi gelové nehty odlepují před termínem?",
      a: "Neodlupujte je ani na nich neškrábejte a vraťte se do salonu dřív. Designérka odlepenou část zbrousí místo toho, aby stavěla přes ni. Pokud vidíte zelenou skvrnu, změnu barvy, bolest, otok či zarudnutí, navštivte lékaře.",
    },
  ],
  related: ["chu-ky-rung-mi", "cham-soc-sau-lam-mi", "mi-dam-thao-hieu-dung", "fill-mong-hieu-dung"],
};

export default article;

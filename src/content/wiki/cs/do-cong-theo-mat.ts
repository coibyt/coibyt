import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/do-cong-theo-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "zakriveni-ras-c-cc-d-l",
  lesson: "do-cong-theo-mat",
  category: "tips",
  title: "Zakřivení řas C, CC, D a L u prodloužení: které sluší vašemu tvaru očí",
  metaTitle: "Zakřivení řas C, CC, D, L: výběr podle tvaru očí",
  metaDescription:
    "Čím se liší zakřivení řas C, CC, D a L, proč kulaté oči sluší C, malé CC, schovaná víčka D a jednoduchá víčka L a kdy stylistka zvolí jinak.",
  keyword: "zakřivení řas",
  keywords: ["zakřivení C nebo D u řas", "co je zakřivení CC", "nejlepší zakřivení řas pro schovaná víčka", "prodloužení řas na jednoduchá víčka", "řasy zakřivení L", "prodloužení řas a brýle"],
  excerpt: "C, CC, D nebo L: každé zakřivení prodloužených řas sluší jinému tvaru očí. Co které dělá, proč se vybírá a proč se stylistka dívá také na vaše přírodní řasy.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-mi-soi-dang-mat-khach-truoc-khi-chon-do-cong"),
    alt: "Řasová stylistka s vlasy v drdolu si prohlíží oči blond klientky přes lupu, klientka sedí pod kruhovým světlem v mramorovém studiu",
  },
  takeaways: [
    "**C** je lehké zakřivení, jako čerstvě natočené přírodní řasy, a u velkých kulatých očí stačí.",
    "**CC** zakřivuje o něco víc než C a malé oči opticky zvětšuje a rozjasňuje; je to nejoblíbenější zakřivení.",
    "**D** je silné zakřivení, které zvedá konečky nad záhyb víčka, což se hodí ke schovaným víčkům.",
    "**L** je u báze rovné a ohýbá se nahoru až blízko špičky, pro jednoduchá víčka nebo přírodní řasy, které rostou rovně nebo míří dolů.",
    "Jde o vodítka podle tvaru očí; stylistka před konečnou volbou písmene zkontroluje také, kterým směrem vaše přírodní řasy rostou.",
  ],
  intro: [
    "Zakřivení řas při prodloužení určuje, jak řasy sedí na očích, a často je to na první pohled znatelnější než délka. Při stejné sadě stačí přejít z C na D a oči vypadají výrazně otevřeněji; špatná volba nechá řasy schované pod záhybem víčka, nebo trčet, jako by byly zlomené. Velké kulaté oči, malé oči, schovaná víčka i jednoduchá víčka mají každé své zakřivení, které jim sluší.",
    "Tento článek vychází z lekce „Zakřivení řas C, CC, D a L: které sluší tvaru vašich očí?“ z kurzu Moja Beauty v VaraaAi Academy, krátkých videí pro zákaznice salonu Moja Beauty v Helsinkách. Na konci poznáte svůj tvar očí, pochopíte, proč vám stylistka navrhuje jedno písmeno místo jiného, a budete vědět, co zmínit při konzultaci.",
  ],
  sections: [
    {
      id: "co-je-zakriveni-prodlouzenych-ras-a-proc-maji-pismena",
      title: "Co je zakřivení prodloužených řas a proč mají písmena",
      blocks: [
        { p: "Každé prodloužení je předem vytvarované do oblouku a oblouk se označuje písmenem. Princip je jednoduchý: písmena jdou od téměř rovných po velmi zakřivené. J a B jsou téměř rovné a vypadají velmi přirozeně. C je běžné zakřivení. CC a pak D řasy zakřivují víc, pro výraznější řasy a otevřenější oči. L je jiné: u báze rovné, pak ohnuté nahoru." },
        { img: { src: img("sau-soi-mi-noi-tu-gan-thang-den-cong-l"), alt: "Šest černých prodloužení stejné délky na růžové kamenné misce, stále víc zakřivených od téměř rovného po silně zakřivené, dole rovné L u báze", caption: "Od téměř rovného po silně zakřivené; úplně dole to s rovnou bází je L." } },
        { note: "Každá značka řas tvaruje svá prodloužení trochu jinak, takže C od dvou značek nemusí být úplně stejné. Proto se stylistka dívá na skutečná prodloužení na pásku, ne jen na písmeno.", kind: "info", title: "Stejné písmeno, jiná značka" },
      ],
    },
    {
      id: "jak-poznat-svuj-tvar-oci",
      title: "Jak poznat svůj tvar očí",
      blocks: [
        { p: "Tvar očí se posuzuje vsedě s otevřenýma očima, když se díváte přímo před sebe. Jakmile si lehnete se zavřenýma očima, všechny oči vypadají velmi podobně, a proto se pečlivá stylistka podívá na vaše oči dřív, než vás pozve na lehátko. Lekce zmiňuje čtyři tvary:" },
        {
          ul: [
            "**Velké kulaté oči:** široce otevřené, je vidět hodně duhovky.",
            "**Malé oči:** užší otevření, při otevřených očích je vidět méně duhovky.",
            "**Schovaná víčka:** záhyb kůže od oboční kosti spadá přes víčko a někdy i přes kořínky řas.",
            "**Jednoduchá víčka:** hladké víčko bez záhybu a přírodní řasy, které často rostou rovně.",
          ],
        },
        { img: { src: img("bon-dang-mat-hanh-nhan-tron-sup-mi-mot-mi"), alt: "Čtyři detaily očí čtyř evropských žen: mandlové, kulaté, schované a jednoduché víčko, všechny otevřené a dívající se přímo před sebe", caption: "Zleva doprava, shora dolů: mandlové, kulaté, schované, jednoduché víčko." } },
      ],
    },
    {
      id: "jak-vybrat-zakriveni-ras-podle-tvaru-oci",
      title: "Jak vybrat zakřivení řas podle tvaru očí",
      blocks: [
        {
          table: {
            head: ["Tvar očí", "Zakřivení", "Proč"],
            rows: [
              ["Velké kulaté oči", "C", "Stačí lehké zakřivení a oko se příliš nezakulatí"],
              ["Malé oči", "CC", "Trochu víc zakřivení udělá oči větší a jasnější"],
              ["Schovaná víčka", "D", "Konečky přečnívají záhyb a nejsou schované"],
              ["Jednoduchá víčka, řasy mířící dolů", "L", "Rovná báze sleduje řasu, špička se ohýbá nahoru"],
            ],
          },
        },
        { h3: "C: lehké zakřivení jako čerstvě natočené řasy" },
        { p: "Zakřivení C vypadá jako přírodní řasy, které byly právě natočeny. U očí, které jsou už velké a kulaté, C stačí. Silnější zakřivení na kulatých očích je může udělat příliš kulaté a vzít jim jemnost." },
        { img: { src: img("mi-noi-do-cong-c-nhe-tren-mat-mo-to"), alt: "Blondýnka dívající se přímo před sebe s přirozenou, lehce zakřivenou sadou C, krátkou u vnitřního koutku a delší směrem k vnějšímu", caption: "Měkké zakřivení C, jako přírodní řasy po kulmě na řasy." } },
        { h3: "CC: nejoblíbenější zakřivení" },
        { p: "CC zakřivuje o něco víc než C. Ten kousek navíc stačí k tomu, aby se řasy zvedly od linie oka, takže malé oči vypadají větší a jasnější. Lekce ho označuje za nejoblíbenější zakřivení, protože vypadá přirozeně a přitom je u většiny očí dobře viditelné." },
        { img: { src: img("mi-noi-cong-nhieu-giup-mat-to-va-sang"), alt: "Blondýnka dívající se přímo před sebe s výrazně zvednutými prodlouženími, nejdelšími uprostřed oka, díky nimž její oči vypadají větší a jasnější" } },
        { h3: "D: pro schovaná víčka" },
        { p: "D je silné zakřivení: konečky se zvedají nad záhyb víčka. U schovaných víček se jemné zakřivení ztratí pod záhybem a veškerá práce zůstane neviditelná. Zakřivení D konečky vynese ven, řasy jsou vidět a oči působí otevřeněji." },
        { img: { src: img("mat-sup-mi-voi-mi-noi-cong-manh-vuot-nep-da"), alt: "Žena kolem čtyřiceti let s výrazně schovanými víčky a silně zakřivenými prodlouženími, která se zvedají nad záhyb a jsou vidět při otevřených očích", caption: "Schovaná víčka: silné zakřivení, aby konečky přečnívaly záhyb." } },
        { h3: "L: rovná báze, zakřivená špička" },
        { p: "Zakřivení L má rovnou bázi a ohýbá se nahoru až blízko špičky. Dobře sluší jednoduchým víčkům a také každé, jejíž přírodní řasy rostou rovně nebo míří dolů, bez ohledu na tvar oka." },
      ],
    },
    {
      id: "proc-o-konecnem-pismenu-rozhoduji-vase-prirodni-rasy",
      title: "Proč o konečném písmenu rozhodují vaše přírodní řasy",
      blocks: [
        { p: "Tabulka výše je obecná tendence z praxe oboru, ne přísné pravidlo. Důvod je v lepení: báze prodloužení musí ležet podél přírodní řasy, aby lepidlo dobře drželo." },
        {
          ul: [
            "Rovné nebo dolů rostoucí řasy s příliš zakřiveným prodloužením: dotýká se jen malý bod, spoj je slabý, řasa brzy vypadne a vypadá ohnutě. Proto některé stylistky volí L, aby se rovná báze přiložila k řase a teprve potom se zakřivila nahoru.",
            "Přirozeně kudrnaté řasy s příliš rovným prodloužením: prodloužení trčí a nesleduje linii řas.",
            "Hluboko posazené oči: příliš dlouhé a příliš zakřivené prodloužení se při otevření očí může dotýkat horního víčka nebo obočí.",
            "Brýle: příliš dlouhé a příliš zakřivené řasy se dotýkají skel. Pokud brýle nosíte každý den, řekněte to stylistce.",
          ],
        },
        { img: { src: img("mi-that-moc-thang-truoc-khi-noi"), alt: "Detail zavřeného oka klientky s jemnými přírodními řasami, které rostou poměrně rovně, ještě bez prodloužení, na bílé podložce", caption: "Stylistka se před volbou zakřivení podívá, jak vaše přírodní řasy rostou." } },
        { p: "Ani vaše dvě oči nejsou téměř nikdy stejné. Řasy na jedné straně mohou být delší nebo řidší než na druhé, a proto stylistka někdy jednu stranu mírně upraví, aby výsledek působil vyváženě. Technické plánování délky a zakřivení po zónách najdete v článku [co je mapování řas](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "pri-konzultaci-co-rict-stylistce",
      title: "Při konzultaci: co říct stylistce",
      blocks: [
        { p: "Nemusíte znát všechna písmena. Stylistce stačí pár údajů:" },
        {
          ol: [
            "Zda chcete přirozený, nebo výrazný vzhled a k jaké příležitosti.",
            "Zda nosíte brýle nebo kontaktní čočky.",
            "Pokud už máte prodloužení řas za sebou, zda řasy zmizely pod víčkem, trčely, nebo předčasně vypadly.",
          ],
        },
        { p: "Zakřivení jde ruku v ruce se stylem. Pokud se ještě rozhodujete mezi klasikou, hybridem, volume a mega, přečtěte si nejdřív [druhy prodloužení řas](lesson:4-kieu-noi-mi). Zakřivení, které sluší vašim očím, také pomáhá lepší přilnavosti sady, a dobré přilepení méně tahá za vaše přírodní řasy; víc o tom v článku [škodí prodloužení řas přírodním řasám](lesson:noi-mi-co-hai-mi-that)." },
        { note: "Pokud vaše přírodní řasy rostou rovně a chcete víc zakřivení, ale ne víc délky, je další možností lash lifting. Lekce [prodloužení řas nebo lash lifting](lesson:noi-mi-vs-uon-mi) obě možnosti porovnává.", kind: "tip" },
        { p: "Nevíte si rady s tvarem očí? V Moja Beauty se stylistka na vaše oči podívá a zakřivení vybere za vás; můžete se zeptat předem nebo se [rezervovat v salonu Moja Beauty](/b/moja-beauty) na VaraaAi." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaký je rozdíl mezi zakřivením C a D u řas?",
      a: "C je lehké zakřivení, jako přírodní řasy, které byly právě natočeny, a sluší velkým kulatým očím. D zakřivuje mnohem silněji, takže se konečky zvedají nad záhyb víčka, a proto se často volí pro schovaná víčka.",
    },
    {
      q: "Co je zakřivení CC?",
      a: "CC je mezi C a D a zakřivuje o něco víc než C. Malé oči opticky zvětšuje a rozjasňuje a přitom zůstává přirozené a je to nejoblíbenější zakřivení.",
    },
    {
      q: "Jaké zakřivení řas je nejlepší pro schovaná víčka?",
      a: "Schovaným víčkům obvykle sluší zakřivení D. Záhyb kůže snadno řasy schová, takže prodloužení potřebuje silné zakřivení, aby se konečky zvedly nad něj a byly vidět při otevřených očích.",
    },
    {
      q: "Jaké prodloužení řas sluší jednoduchým víčkům?",
      a: "Jednoduchým víčkům často sluší zakřivení L: prodloužení je u báze rovné a ohýbá se nahoru až blízko špičky. Rovná báze sleduje přírodní řasy, které rostou rovně, a zakřivená špička řasy zviditelní.",
    },
    {
      q: "Které zakřivení je nejlepší pro řasy mířící dolů?",
      a: "Stylistky často volí zakřivení s rovnou bází, například L. Silně zakřivené prodloužení na řase mířící dolů se jí dotýká jen v jednom malém bodě, spoj je slabý a řasa brzy vypadne.",
    },
    {
      q: "Mohu mít zakřivená prodloužení řas, když nosím brýle?",
      a: "Ano, ale řekněte to nejdřív stylistce. Příliš dlouhé nebo příliš zakřivené řasy se mohou dotýkat skel, proto stylistka délku i zakřivení vyváží.",
    },
  ],
  related: ["4-kieu-noi-mi", "noi-mi-vs-uon-mi", "noi-mi-co-hai-mi-that", "mi-mapping-hieu-dung"],
};

export default article;

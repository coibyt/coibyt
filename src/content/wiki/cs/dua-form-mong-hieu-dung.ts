import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dua-form-mong-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "tvary-nehtu-7-nejcastejsich-a-jak-vybrat",
  lesson: "dua-form-mong-hieu-dung",
  category: "nail",
  title: "Tvary nehtů: 7 nejběžnějších, které vydrží nejdéle a jak vybrat tvar pro každou ruku",
  metaTitle: "Tvary nehtů: 7 nejběžnějších a jak vybrat ten správný",
  metaDescription:
    "Sedm nejběžnějších tvarů nehtů: čtverec, jemný čtverec, kulatý, oval, mandle, balerína a stiletto. Které jsou pevné, které se lámou a jak vybrat.",
  keyword: "tvary nehtů",
  keywords: ["tvary nehtů pro krátké prsty", "nejpevnější tvar nehtů", "co je squoval nehet", "balerína nebo coffin nehty", "tvar nehtů mandle", "nejlepší tvar nehtů pro slabé nehty", "jak vybrat tvar nehtů"],
  excerpt: "Sedm nejběžnějších tvarů nehtů, které z nich vydrží na přírodních nehtech, které patří na prodloužení, a čtyři věci, na které se podívat, než klientce tvar vyberete.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("bay-dang-mong-tay-pho-bien"),
    alt: "Sedm vzorníkových nehtových tipů v tělové růžové vedle sebe na bílém mramoru, od čtverce, kulatého tvaru a oválu až po špičaté tvary",
  },
  takeaways: [
    "Nejběžnějších tvarů je sedm: čtverec, jemný čtverec (squoval), kulatý, oval, mandle, balerína (coffin) a špičaté stiletto.",
    "Každodenní nárazy dopadají na špičku. **Kulatý, oval a jemný čtverec** jsou nejpraktičtější a nejpevnější tvary pro přírodní nehty.",
    "Tvary, které se zužují do špičky, jako dlouhá mandle nebo stiletto, se obvykle hodí na pevné přírodní nehty nebo na **prodloužení**; balerína potřebuje délku, takže se obvykle dělá také na prodloužení.",
    "Vybírejte podle čtyř věcí: ruka, oblouk u spodiny nehtu, práce klientky a pevnost přírodního nehtu.",
    "Nikdy nepilujte hluboko do bočních stěn přírodního nehtu: nehet to oslabí a hrana může zarůst do kůže.",
  ],
  intro: [
    "Tvary nehtů na sociálních sítích se zdají nekonečné, ale u nehtového stolu se designérka pořád setkává s týmiž sedmi: čtverec, jemný čtverec, kulatý, oval, mandle, balerína a stiletto. Pilník udrží každý. Dovednost spočívá v tom, vědět, který tvar se hodí ke které ruce, který přežije klientčin každodenní život a který se má dělat až po prodloužení nehtu.",
    "Článek vychází z lekce VaraaAi Academy „Tvary nehtů: pochopte je, abyste pro každou klientku vybrali správný tvar“ z kurzu Nehty. Na konci dokážete správně pojmenovat každý tvar, vysvětlit, proč některé tvary vydrží a jiné se lámou, a poradit klientce, která přinese fotku, jež se k jejím přírodním nehtům nehodí.",
  ],
  sections: [
    {
      id: "sedm-nejbeznejsich-tvaru-nehtu-a-jak-je-poznat",
      title: "Sedm nejběžnějších tvarů nehtů a jak je poznat",
      blocks: [
        { p: "Každý tvar určují dvě věci: jestli boční stěny jdou rovně, nebo se zužují, a jestli špička končí rovnou linií, obloukem, nebo špicí. Když se na nehet podíváte s těmito dvěma otázkami, jeden tvar s druhým nesplete." },
        {
          table: {
            head: ["Tvar", "Jak vypadá", "Obvykle se hodí"],
            rows: [
              ["Čtverec", "Špička zapilovaná rovně, rovné strany, dva ostré rohy", "Krátké až střední nehty; široká pevná špička, ale rohy se zachytávají a ulamují"],
              ["Jemný čtverec (squoval)", "Rovný přes špičku jako čtverec, oba rohy jemně zakulacené", "Přírodní nehty; jeden z nejpraktičtějších a nejpevnějších tvarů"],
              ["Kulatý", "Krátký nehet, jehož špička sleduje oblouk konečku prstu", "Krátké přírodní nehty, lidé, kteří hodně pracují rukama"],
              ["Oval", "Trochu delší, obě strany se rovnoměrně zakulacují do zaoblené špičky ve tvaru vejce", "Přírodní nehty; prsty vypadají delší a štíhlejší"],
              ["Mandle", "Obě strany se zužují ke středu do měkké zaoblené špičky", "Pevné přírodní nehty nebo gelová a akrylová prodloužení"],
              ["Balerína (coffin)", "Zúžené strany jako u mandle, špička zapilovaná rovně jako špička baletní piškoty", "Potřebuje délku, proto se obvykle dělá na prodloužení"],
              ["Stiletto", "Obě strany se strmě zužují do ostré špičky přesně uprostřed", "Prodloužení, nebo velmi pevné přírodní nehty"],
            ],
          },
        },
        { img: { src: img("dang-mong-vuong-bo-goc-squoval"), alt: "Dvě ruce položené na krémovém polštářku, deset mléčně růžových nehtů zapilovaných do stejného tvaru jemného čtverce a stejné délky", caption: "Jemný čtverec: rovná špička a jemně zakulacené rohy, tvar, který si pro přírodní nehty vybírá velmi mnoho klientek." } },
        { p: "Squoval je prostě oborový název pro čtverec s jemnými rohy a coffin a balerína jsou dva názvy téhož tvaru. Když klientka použije název, který neznáte, nejrychlejší je ukázat jí obrázky tvarů a nechat ji ukázat." },
      ],
    },
    {
      id: "ktery-tvar-nehtu-je-nejpevnejsi-a-ktery-se-snadno-lame",
      title: "Který tvar nehtů je nejpevnější a který se snadno láme",
      blocks: [
        { p: "Představte si, kam jde síla. Psaní na klávesnici, otevírání dveří auta, hrabání v kabelce: každý úder dne dopadá na špičku nehtu. Čím víc materiálu je na špičce, tím lépe síla snese." },
        { p: "Tvary, které se zužují do špičky, mandle a stiletto, nechávají na špičce velmi málo materiálu. Proto se obvykle hodí na pevné přírodní nehty nebo na nehty s gelem či akrylem. Čtverec je opak: špičku má širokou a pevnou. Jeho slabé místo jsou dva ostré rohy, které se zachytávají o svetry a vlasy a pak se ulamují. Klientka, která své čtvercové nehty miluje a za pár dní se vrátí s ulomeným rohem, je něco, co zná každá designérka." },
        { img: { src: img("mong-vuong-bi-me-goc"), alt: "Detail čtvercového přírodního nehtu na prstu klientky, jeden roh špičky je ulomený do malého zářezu", caption: "Slabé místo čtvercového tvaru: ostrý roh se o něco zachytí a kus se ulomí." } },
        { p: "Kulatý, oval a jemný čtverec nemají ostré rohy, které by se zachytávaly, a nezužují se tak daleko, aby špička ztratila materiál. Proto se tyto tři tvary považují za nejpraktičtější a nejpevnější pro přírodní nehty. Balerína potřebuje délku, aby vypadala správně, takže se obvykle dělá na prodloužení." },
        { img: { src: img("dang-mong-nhon-stiletto-tren-mong-dap"), alt: "Dvě ruce s dlouhými prsty položené na bílém ručníku, deset dlouhých nehtů ve tvaru stiletta v mléčně růžové, všechny stejně dlouhé", caption: "Stiletto se strmě zužuje do špičky. Na špičce zůstává málo materiálu, proto patří na prodloužení nebo na velmi pevné přírodní nehty." } },
        { note: "Jak je který tvar pevný, popisuje obecnou tendenci. Každá klientka má jiné nehty, tlusté nebo tenké, tvrdé nebo měkké. Než rozhodnete, který tvar vydrží, pozorně se podívejte na nehty před sebou.", kind: "info", title: "Tendence, ne pravidlo" },
      ],
    },
    {
      id: "jak-vybrat-tvar-nehtu-podle-ruky-a-zivota-klientky",
      title: "Jak vybrat tvar nehtů podle ruky a života klientky",
      blocks: [
        { p: "Než vezme pilník do ruky, dobrá designérka se dívá a ptá se na čtyři věci. Každá z nich vyloučí několik tvarů a to, co zůstane, je obvykle správná volba." },
        { h3: "1. Ruka" },
        { p: "Dlouhé štíhlé prsty vypadají dobře téměř s jakýmkoli tvarem, i se čtvercem. Krátké prsty se širokými nehty obvykle vypadají delší a štíhlejší s ovalem nebo mandlí. Čtverec na širokých nehtech má tendenci prsty zkracovat." },
        { img: { src: img("ban-tay-ngon-ngan-mong-rong"), alt: "Dvě ženské ruce s krátkými prsty a širokými dlaněmi rozložené na krémovém ručníku, přírodní nehty krátké a široké", caption: "Krátké prsty, široké nehty: oval nebo mandle obvykle ruku zeštíhlí víc než čtverec." } },
        { h3: "2. Oblouk u spodiny nehtu" },
        { p: "Mnoho designérek používá jednoduchý trik: špička vypadá nejharmoničtěji, když opakuje oblouk u spodiny nehtu. Kulatá spodina se hodí ke kulatému tvaru nebo ovalu. Hranatější spodina jde dobře s jemným čtvercem. Berte to jako dobrý výchozí bod pro návrh, ne jako zákon." },
        { h3: "3. Práce a každodenní život" },
        { p: "Lidé, kteří hodně píšou na klávesnici, pracují rukama, vaří nebo se starají o malé děti, se obvykle cítí nejlépe s krátkými nehty v kulatém nebo jemně čtvercovém tvaru. Mnoho pracovišť, mimo jiné nemocnice a kuchyně, má také vlastní pravidla pro nehty. Když klientka zmíní své povolání, zeptejte se ještě na jednu věc, než navrhnete délku." },
        { img: { src: img("mong-ngan-vuong-bo-goc-khi-go-phim"), alt: "Ženská ruka píše na klávesnici notebooku na kamenném stole, krátké nehty zapilované do jemného čtverce a nalakované mléčně růžově" } },
        { h3: "4. Pevnost přírodního nehtu" },
        { p: "Pokud jsou nehty tenké, měkké nebo se na špičce štěpí do vrstev, nepilujte je do špičky a nenechávejte je dlouhé. Kulatý tvar nebo krátký oval vydrží déle. Pokud klientka přesto chce dlouhé mandle nebo stiletto, udělejte je na prodloužení, jak popisuje lekce [gelové prodloužení na formách](lesson:noi-mong-form)." },
        { img: { src: img("mong-that-mong-tach-lop-o-dau"), alt: "Detail tenkého přírodního nehtu na prstu klientky, špička je rozštěpená do několika jemných vrstev a lehce ulomená", caption: "Tenký nehet, který se na špičce odlupuje: nechte ho krátký a zapilujte ho do kulata nebo do oválu." } },
      ],
    },
    {
      id: "deset-stejnych-nehtu-a-rovne-bocni-steny-tady-je-videt-doved",
      title: "Deset stejných nehtů a rovné boční stěny: tady je vidět dovednost",
      blocks: [
        { p: "Vybrat správný tvar je polovina práce. Druhá polovina je udělat všech deset nehtů stejně dlouhých a stejně tvarovaných. Klientka se na své ruce dívá celý den, takže jediný nehet, který nesedí, si hned všimne." },
        {
          ul: [
            "**Shora:** špička leží přesně uprostřed a obě strany jsou souměrné.",
            "**Otočte prst a podívejte se od špičky:** obě boční stěny jsou vyvážené a oblouk je rovnoměrný.",
          ],
        },
        { p: "Na každé straně nehtu je bod, kde nehet začíná opouštět nehtové lůžko. V oboru se mu říká **zátěžový bod**. Odtud musí boční stěny jít rovně dopředu, než vytvarujete špičku. Jinými slovy, tvar vzniká jen na špičce, nikdy zařezáváním do boků." },
        { img: { src: img("loi-dua-sau-vao-khoe-mong"), alt: "Detail přírodního nehtu zapilovaného hluboko do obou stran do úzké špičky, kůže v bočních koutcích je lehce zarudlá", caption: "Příklad chyby: hluboké pilování do bočních stěn přírodního nehtu. Vypadá štíhleji, ale přišel o boční oporu." } },
        { note: "Nikdy nepilujte hluboko do bočních koutků přírodního nehtu. Nehet pak ztratí oporu na obou stranách, je slabý a snadno se láme. Při dorůstání se také jeho hrana může zařezávat do kůže v koutku a způsobit bolestivý otok.", kind: "warn", title: "Velmi častá chyba" },
      ],
    },
    {
      id: "vyber-pilniku-cim-vyssi-zrnitost-tim-jemnejsi-pilnik",
      title: "Výběr pilníku: čím vyšší zrnitost, tím jemnější pilník",
      blocks: [
        { p: "Číslo vytištěné na pilníku je jeho zrnitost. Čím vyšší číslo, tím je pilník jemnější." },
        {
          table: {
            head: ["Nehet", "Jaký pilník", "Jak pilovat"],
            rows: [
              ["Přírodní nehet", "Jemný pilník, obvykle se zrnitostí 180 nebo vyšší", "Jedním směrem, lehkou rukou"],
              ["Tvrdý gel nebo akryl", "Hrubší pilník, podle práce", "Jemně v blízkosti přírodního nehtu"],
            ],
          },
        },
        { img: { src: img("cac-loai-dua-mong-theo-do-min"), alt: "Čtyři pilníky od jemného krémového po hrubý černý, vedle bílé leštičky a štětečku na prach, položené na ručníku", caption: "Jemné pilníky jsou pro přírodní nehty, hrubší pro prodloužení." } },
        { p: "Na přírodním nehtu pilování sem a tam nehet zahřívá a způsobí, že se špička štěpí do vrstev. Pilování jedním směrem je také první návyk při postupu u [gel laku](lesson:son-gel). Cesta pilníku pro každý tvar od čtverce po stiletto je v praktickém článku [jak pilovat nehty do tvaru](lesson:dua-form-mong)." },
      ],
    },
    {
      id: "kdyz-tvar-ktery-klientka-chce-nesedi-k-jejim-nehtum",
      title: "Když tvar, který klientka chce, nesedí k jejím nehtům",
      blocks: [
        { p: "Známá situace: klientka přinese fotku velmi dlouhých špičatých nehtů, ale její přírodní nehty jsou tenké. Přikývnout je snadné, ale za pár dní se vrátí s ulomeným nehtem a bude vám o něco méně věřit." },
        { img: { src: img("tho-nail-tu-van-dang-mong-cho-khach"), alt: "Nehtová designérka v krémovém topu a černých rukavicích drží klientce ruku a přívětivě jí něco vysvětluje u mramorového stolu v elegantním salonu" } },
        { p: "Jemně jí vysvětlete, že na jejích přírodních nehtech se tento tvar velmi snadno zlomí, a pak jí nabídněte na výběr:" },
        {
          ol: [
            "Kratší mandle na přírodních nehtech.",
            "Prodloužení, aby mohla mít špičatý tvar, který se jí líbí.",
          ],
        },
        { p: "Klientka, která chápe důvod, se rozhodne sama a obvykle vám pak víc důvěřuje. Ať je tvar jakýkoli, nejdřív se podívejte na nehty a kůži kolem nich: nehty s příznaky nemoci nebo zarudlá oteklá kůže znamenají, že službu neprovádějte, jak vysvětluje lekce [Kdy službu neprovádět](lesson:khi-nao-khong-lam). Pravidla pro práci s nehty se také liší stát od státu, proto si ověřte ta, která platí tam, kde pracujete." },
      ],
    },
    {
      id: "zapiste-si-tvar-a-delku-ktere-klientka-zvolila",
      title: "Zapište si tvar a délku, které klientka zvolila",
      blocks: [
        { p: "Stálá klientka chce své vlastní nehty pokaždé, i když je dělá jiná designérka. Ve VaraaAi zapíšete tvar a délku do [poznámek ke klientce](lesson:khach-hang), takže ten, kdo dělá příští návštěvu, je udělá stejně. Pokud váš salon nabízí tvarování jako samostatnou službu nebo jako součást manikúry, [přidejte službu](lesson:dich-vu) se skutečnou délkou trvání, aby si ji klientky mohly rezervovat samy. Software je pro majitele salonů zdarma: [VaraaAi pro salony](/business)." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaké jsou nejběžnější tvary nehtů?",
      a: "Nejčastěji uvidíte těchto sedm: čtverec, jemný čtverec (squoval), kulatý, oval, mandle, balerína (coffin) a stiletto. Liší se tím, jestli boční stěny jdou rovně, nebo se zužují, a jestli je špička rovná, zakulacená, nebo špičatá.",
    },
    {
      q: "Jaký je nejpevnější tvar nehtů pro přírodní nehty?",
      a: "Kulatý, oval a jemný čtverec jsou nejpraktičtější a nejpevnější tvary pro přírodní nehty, protože špička si zachová hodně materiálu a nejsou tam ostré rohy, které by se zachytávaly. Je to obecná tendence a vždy záleží na nehtech konkrétní klientky.",
    },
    {
      q: "Jaké tvary nehtů se hodí na krátké prsty?",
      a: "Oval nebo mandle obvykle způsobí, že krátké prsty se širokými nehty vypadají delší a štíhlejší. Čtvercový tvar na širokých nehtech má tendenci prsty zkracovat.",
    },
    {
      q: "Jsou nehty coffin a balerína totéž?",
      a: "Ano, jsou to dva názvy pro jeden tvar. Strany se zužují jako u mandle a pak je špička zapilovaná rovně jako špička baletní piškoty. Tvar potřebuje délku, takže se obvykle dělá na prodloužení.",
    },
    {
      q: "Dají se tenké slabé nehty zapilovat do stiletta?",
      a: "Není to dobrý nápad. Špičaté a dlouhé tvary soustřeďují sílu na špičku, takže slabé nehty se velmi snadno lámou. Tenké, měkké nebo odlupující se nehty vydrží déle krátké a kulaté nebo oválné. Pro dlouhé mandle nebo stiletto použijte prodloužení.",
    },
    {
      q: "Proč se nemá pilovat do boků nehtu?",
      a: "Boční stěny nehet podpírají. Hluboké pilování do koutků nehet oslabí, takže se snadno láme, a při dorůstání se může hrana zařezávat do kůže a způsobit bolestivý otok. Boky mají jít rovně od zátěžových bodů a tvar se vytváří jen na špičce.",
    },
  ],
  related: ["dua-form-mong", "noi-mong-form-hieu-dung", "cham-soc-mong-co-ban-hieu-dung", "gel-hieu-dung"],
};

export default article;

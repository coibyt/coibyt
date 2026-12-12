import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cham-soc-mong-co-ban/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-udelat-manikuru-a-pedikuru-krok-za-krokem",
  lesson: "cham-soc-mong-co-ban",
  category: "nail",
  title: "Jak udělat manikúru a pedikúru s klasickým lakem: 14 kroků od konzultace po úklid vaničky",
  metaTitle: "Jak udělat manikúru a pedikúru: 14 kroků s lakem",
  metaDescription:
    "Jak udělat manikúru a pedikúru s klasickým lakem: odlakování, tvarování, kůžička, báze a dvě vrstvy laku, koupel nohou, nehty na nohou, hygiena.",
  keyword: "jak udělat manikúru",
  keywords: ["jak udělat pedikúru", "postup manikúry krok za krokem", "postup pedikúry", "jak správně odlakovat nehty", "jak zatlačit nehtovou kůžičku", "jak lakovat nehty klasickým lakem", "jak stříhat nehty na nohou"],
  excerpt: "Manikúra a pak pedikúra s klasickým lakem krok za krokem: odlakování, pilování, péče o kůžičku, lakování, koupel nohou, stříhání rovně, vyhlazení ztvrdlé kůže a hygiena po klientce.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-cham-soc-mong-chan-cho-khach-tai-salon"),
    alt: "Nehtová designérka v krémovém topu a černých rukavicích sedí na nízké stoličce a dělá pedikúru klientce v křesle v salonu v pařížském stylu",
  },
  takeaways: [
    "Tři věci platí vždy: **žádné řezání živé kůže**, **nehty na nohou stříhat rovně** a všechno, co se klientky dotýká, je čisté.",
    "Starý lak sundejte tak, že na nehet na pár vteřin přitisknete vatový tampon namočený v odlakovači a pak setřete jedním směrem od kůžičky ke špičce, nikdy sem a tam.",
    "Klasický lak: tenká podkladová báze, dvě tenké vrstvy barvy a top coat. Každou vrstvu nechte zaschnout, než nanesete další.",
    "Pedikúra: vydezinfikovaná vanička, nová jednorázová fólie, krátká koupel, malé rovné střihy a nikdy do koutků.",
    "Ztvrdlou kůži vyhlaďte jen několika lehkými tahy jemným pilníkem na chodidla: žádné čepele ani struhadla.",
  ],
  intro: [
    "Jak udělat manikúru a pedikúru s klasickým lakem, to je první postup, který si musí zpaměti osvojit každý, kdo se nehtový obor učí, a zároveň služba, kterou klientky objednávají nejpravidelněji. Nepoužívá se lampa ani gel, takže všechno stojí na čistých rukou, tenkých vrstvách laku a trpělivosti nechat každou vrstvu zaschnout.",
    "Článek vychází z lekce VaraaAi Academy „Manikúra a pedikúra: krok za krokem“ z kurzu Nehty. Prvních sedm kroků tvoří manikúra, dalších sedm pedikúra, a končí se úklidem vaničky po odchodu klientky. Nejdřív se podívejte na video k lekci a pak článek používejte při cvičení jako kontrolní seznam.",
  ],
  sections: [
    {
      id: "tri-pravidla-nez-zacnete-manikuru-nebo-pedikuru",
      title: "Tři pravidla, než začnete manikúru nebo pedikúru",
      blocks: [
        {
          ol: [
            "**Žádné řezání živé kůže.** Kleštičky odstraňují jen odumřelé a odlepené kožní šupinky, i když klientka žádá hlubší střih.",
            "**Nehty na nohou stříhat rovně.** Nikdy hluboko do koutků a nikdy se do nich nezařezávat.",
            "**Všechno, co se klientky dotýká, je čisté.** Umyté a dezinfikované ruce, kovové nástroje ze sterilizačního sáčku, nová fólie ve vaničce.",
          ],
        },
        { p: "Důvody těchto tří pravidel a jak pracovat s klientkami s diabetem nebo se ztvrdlou kůží vysvětluje teoretický článek [co je manikúra a pedikúra](lesson:cham-soc-mong-co-ban-hieu-dung). Tento je o samotné práci rukama." },
        { note: "U klasického laku je v pořádku krátké namočení konečků prstů v teplé vodě, aby kůže změkla. U gelu je to jinak: nehty se připravují nasucho, bez namáčení, jak vysvětluje článek [jak nanášet gel lak](lesson:son-gel).", kind: "info", title: "Klasický lak a gel se připravují jinak" },
      ],
    },
    {
      id: "jak-lakovat-nehty-klasickym-lakem-aby-lak-lezel-rovnomerne",
      title: "Jak lakovat nehty klasickým lakem, aby lak ležel rovnoměrně",
      blocks: [
        { p: "Klasický lak schne na vzduchu, takže o všem skoro rozhoduje tloušťka každé vrstvy. Tlustý lak schne dlouho, snadno se promáčkne a snadno se rozmaže." },
        {
          table: {
            head: ["Co vidíte", "Obvyklá příčina", "Řešení"],
            rows: [
              ["Lak nedrží, brzy se odlupuje", "Na nehtu zůstal po masáži krém a olej", "Každý nehet otřete ubrouskem nepouštějícím vlákna a cleanerem, z obou stran i špičku"],
              ["Pomalu schne, snadno se promáčkne", "Příliš tlusté vrstvy", "Dvě tenké vrstvy barvy, každou nechte zaschnout, než nanesete další"],
              ["Lak na kůži", "Štětec se dostal příliš blízko ke kůži", "U kůžičky nechte malou mezeru; okraj vyčistěte dřevěnou tyčinkou s vatou namočenou v odlakovači"],
              ["Starý lak rozmazaný do koutků", "Tampon se tře sem a tam", "Tampon přidržte pár vteřin, pak stírejte jedním směrem; koutky vyčistěte tyčinkou s vatou"],
              ["Promáčknutí po odchodu klientky", "Povrch je suchý, ale pod ním lak ještě několik hodin zůstává měkký", "Klientku upozorněte, než odejde od pultu"],
            ],
          },
        },
        { note: "Aby lak rychleji zaschl, můžete každému nehtu kápnout kapku přípravku na rychlé zasychání, zatímco klientka odpočívá s rukama v klidu.", kind: "tip", title: "Zatímco lak schne" },
      ],
    },
    {
      id: "priznaky-kdy-pred-koupeli-nohou-skoncit",
      title: "Příznaky, kdy před koupelí nohou skončit",
      blocks: [
        { p: "Než klientka vloží nohy do vaničky, pozorně si je prohlédněte. Není to formalita: některé věci jsou vidět jen na suché kůži." },
        {
          ul: [
            "Kůže mezi prsty popraskaná, zarudlá, nebo bílá a rozmáčená.",
            "Rány nebo vředy.",
            "Nehty, které jsou ztluštělé, změněné na barvě nebo vrůstají do kůže.",
          ],
        },
        { p: "Pokud tyto příznaky vidíte, na dané oblasti nepracujte a klientce doporučte lékaře nebo odborníka na péči o nohy. Totéž platí pro velmi silnou ztvrdlou kůži nebo hluboké praskliny. Úplný seznam je v lekci [Kdy službu neprovádět](lesson:khi-nao-khong-lam)." },
        { note: "Na diabetes se zeptejte už při konzultaci. U klientek s diabetem koupel zkraťte a voda ať je jen vlažná. Doba koupele i použití přípravků se vždy řídí pokyny výrobce přípravku.", kind: "warn", title: "Klientky s diabetem" },
      ],
    },
    {
      id: "hygiena-po-kazde-klientce-vanicka-nastroje-a-veci-na-jedno-p",
      title: "Hygiena po každé klientce: vanička, nástroje a věci na jedno použití",
      blocks: [
        {
          table: {
            head: ["Položka", "Co udělat po odchodu klientky"],
            rows: [
              ["Fólie do vaničky", "Vyndat a vyhodit"],
              ["Vanička na nohy", "Vyčistit, pak vydezinfikovat po celou dobu působení přípravku"],
              ["Pilníky, vata, separátory prstů a další věci na jedno použití", "Vyhodit"],
              ["Kleštičky a zatlačovače", "Umýt, pak sterilizovat"],
            ],
          },
        },
        { img: { src: img("bo-tui-lot-bon-ngam-chan-sau-khach"), alt: "Dvě ruce v černých rukavicích zvedají použitou fólii z bílé vaničky na nohy, vedle stojí sprej s dezinfekcí a tácek s kleštičkami", caption: "Fólie slouží jen jedné klientce. Vanička se i tak po použití čistí a dezinfikuje." } },
        { p: "Jak umýt, vydezinfikovat a sterilizovat kovové nástroje, popisuje lekce [nástroje po každé klientce](lesson:ve-sinh-dung-cu)." },
        { note: "Hygienická pravidla se v jednotlivých zemích liší. Lekce vychází z pokynů města Helsinky; ověřte si pravidla, která platí tam, kde pracujete. Tento článek je pomůcka pro výuku, ne povolení k činnosti.", kind: "warn", title: "Pravidla se místo od místa liší" },
      ],
    },
    {
      id: "objednani-dalsiho-terminu-a-poznamenani-odstinu-klientky",
      title: "Objednání dalšího termínu a poznamenání odstínu klientky",
      blocks: [
        { p: "Základní manikúra a pedikúra je opakovaná služba, takže poslední část návštěvy probíhá u pultu. Ve VaraaAi objednejte klientce další [termín](lesson:lich-hen) zhruba za čtyři týdny a odstín laku si poznamenejte do [karty klientky](lesson:khach-hang), aby si ho nemusela pamatovat. Klientkám, které chodí každý měsíc, může salon nabídnout i [věrnostní kartu](lesson:the-khach-quen)." },
      ],
    },
  ],
  howTo: {
    title: "Jak udělat manikúru a pedikúru s klasickým lakem krok za krokem",
    id: "jak-udelat-manikuru-a-pedikuru-s-klasickym-lakem-krok-za-kro",
    after: "tri-pravidla-nez-zacnete-manikuru-nebo-pedikuru",
    lead: "Kroky 1 až 7 jsou manikúra a kroky 8 až 14 pedikúra, ve stejném pořadí jako ve videu k lekci.",
    supplies: [
      "Kovové kleštičky a zatlačovač kůžičky ve sterilizačním sáčku",
      "Pilník, jemná leštička, dřevěné tyčinky, separátory prstů: nová sada pro každou klientku",
      "Vatové tampony, ubrousky nepouštějící vlákna, odlakovač a cleaner na nehty",
      "Změkčovač nehtové kůžičky, nebo miska s teplou vodou",
      "Krém a solný nebo cukrový peeling",
      "Podkladová báze, barevný lak, top coat",
      "Vydezinfikovaná vanička na nohy, jednorázové fólie a jemný pilník na chodidla",
    ],
    steps: [
      {
        name: "Konzultace a kontrola nehtů a kůže",
        text: "Umyjte a vydezinfikujte ruce sobě i klientce. Zeptejte se, jaký tvar a barvu si přeje, a na její zdraví: na alergie, na diabetes. Pozorně si prohlédněte nehty a kůži; pokud uvidíte cokoli neobvyklého, službu neprovádějte.",
      },
      {
        name: "Sundání starého laku",
        text: "Vatový tampon namočený v odlakovači přidržte na nehtu pár vteřin, aby lak změkl, a pak stírejte jedním směrem od kůžičky ke špičce. Netřete sem a tam, jinak se lak rozmaže na kůži a do koutků. Zbytky v koutcích vyčistěte dřevěnou tyčinkou s trochou vaty.",
        image: { src: img("tay-son-mong-tay-cu-bang-bong"), alt: "Nehtová designérka v černých rukavicích přitiskne bílý vatový tampon namočený v odlakovači na oprýskaný růžový lak klientky", caption: "Tampon přidržte pár vteřin, aby lak změkl, a pak stírejte jedním směrem ke špičce." },
      },
      {
        name: "Podle potřeby zkraťte, pak vytvarujte",
        text: "Pilujte jedním směrem, od strany ke středu, do tvaru, který si klientka vybrala. Jak vybrat tvar a jakým směrem pro každý pilovat, je v článku [jak pilovat nehty do tvaru](lesson:dua-form-mong).",
      },
      {
        name: "Změkčení kůžičky",
        text: "Jsou dva způsoby. Konečky prstů na chvilku namočte do teplé vody a pak je důkladně osušte. Nebo naneste změkčovač nehtové kůžičky na spodinu nehtu, nechte působit přesně tak dlouho, jak je uvedeno na přípravku, a setřete. Odumřelou kůži změkčí velmi rychle, proto ho nikdy nenechávejte déle, než je předepsáno.",
        image: { src: img("thoa-chat-lam-mem-da-o-chan-mong"), alt: "Nehtová designérka vymačkává z tenké tuby proužek čirého změkčovače kůžičky na spodinu přírodního nehtu klientky" },
      },
      {
        name: "Zatlačte kůžičku a odstraňte jen odumřelou tkáň",
        text: "Zatlačovač držte v malém úhlu a kůži u spodiny nehtu velmi jemně zatlačte zpět, pak odstraňte tenkou vrstvu odumřelé tkáně, která ještě lpí na nehtové plotýnce. Kleštičky slouží jen k odstranění odumřelých odlepených šupinek. Nikdy nezařezávejte do živé kožní řasy, ani když o to klientka žádá.",
        image: { src: img("day-da-mong-tay-nhe-nhang"), alt: "Kovový zatlačovač kůžičky držený jako tužka leží v malém úhlu u spodiny přírodního nehtu klientky a jemně zatlačuje kůži zpět", caption: "Zatlačovač zůstává nízko a pohybuje se velmi jemně." },
      },
      {
        name: "Lehce přeleštěte, vmasírujte krém a odmastěte plotýnku",
        text: "Jemnou leštičkou velmi lehce přejeďte po nehtu, aby byl povrch rovný a hladký a nehet se neztenčil. Naneste trochu krému a pomalu a rovnoměrně vmasírujte hřbet ruky, každý prst i dlaň. Pak každý nehet důkladně otřete ubrouskem nepouštějícím vlákna a cleanerem, včetně stran a špičky, protože zbytky krému a oleje brání přilnutí laku.",
        image: { src: img("mat-xa-tay-voi-kem-duong"), alt: "Dvě ruce nehtové designérky v černých rukavicích drží ruku klientky a vmasírovávají do hřbetu trochu bílého krému" },
      },
      {
        name: "Báze, dvě vrstvy barvy, top coat, pak zasychání",
        text: "Tenká podkladová báze nehet chrání a pomáhá barvě přilnout. Pak dvě tenké vrstvy barvy, každou třemi tahy: střed, vlevo, vpravo; u kůžičky nechte malou mezeru a přes volný okraj přejeďte lehce. Každou vrstvu nechte zaschnout, než nanesete další, a dokončete top coatem. Klientka ať odpočívá s rukama v klidu a připomeňte jí, že lak zůstane několik hodin pod povrchem měkký.",
      },
      {
        name: "Příprava vaničky a pozorná kontrola nohou",
        text: "Vanička byla po předchozí klientce vyčištěna a vydezinfikována. Vložte novou jednorázovou fólii, napusťte teplou vodu a vyzkoušejte ji zápěstím: příjemně teplá, ne horká. Pedikúrní nástroje vytáhněte ze sterilizačního sáčku otevřeného před klientkou. Před koupelí zkontrolujte kůži mezi prsty, kůži chodidel i nehty na nohou, jestli není něco neobvyklého.",
      },
      {
        name: "Několik minut namáčejte nohy",
        text: "Na změkčení kůže stačí několik minut. Dlouhá koupel nechá kůži svraštělou a příliš měkkou, takže se velmi snadno poškrábe. U klientek s diabetem koupel zkraťte a voda ať je jen vlažná.",
        image: { src: img("ngam-chan-trong-bon-co-tui-lot"), alt: "Dvě nohy klientky namáčené v teplé vodě ve vaničce vyložené čirou plastovou fólií, na hladině plave několik okvětních lístků růže", caption: "Fólie je přehnutá přes okraj vaničky. Krátká koupel v příjemně teplé vodě." },
      },
      {
        name: "Nehty na nohou stříhejte rovně",
        text: "Kleštičky přiložte rovně přes okraj nehtu a stříhejte malými střihy, ne celý nehet najednou: nehet se nerozštěpí a udržíte rovnou linii. Nestříhejte hluboko do koutků a nezařezávejte do nich. Okraj nehtu v úrovni špičky prstu je tak akorát.",
        image: { src: img("cat-mong-chan-thang-ngang-bang-kem"), alt: "Nehtová designérka v černých rukavicích drží klientce palec nohy a přikládá nehtové kleštičky rovně přes okraj nehtu, noha leží na krémovém ručníku" },
      },
      {
        name: "Nehty na nohou pilujte rovně",
        text: "Pilujte rovně podél okraje nehtu a pak koutky zakulaťte jen velmi nepatrně, aby nebyly ostré. Nepilujte dolů do koutků.",
        image: { src: img("dua-mong-chan-thang-ngang"), alt: "Nehtová designérka v černých rukavicích drží šedý pilník rovně přes okraj nehtu na palci nohy klientky, druhou rukou podpírá prst" },
      },
      {
        name: "Kůžička, ztvrdlá kůže, peeling a masáž",
        text: "Kůžičku zatlačte jemně jako na rukou a odstraňte jen odumřelou tkáň. Jemným pilníkem na chodidla lehce přejeďte po patě a místech se silnou kůží; stačí několik rovnoměrných tahů, žádné čepele ani struhadla. Solným nebo cukrovým peelingem jemně potřete chodidla a kotníky, opláchněte a důkladně osušte, hlavně mezi prsty. Pak nohy namasírujte krémem, pomalu a rovnoměrně podél chodidla.",
      },
      {
        name: "Separátory prstů a lak",
        text: "Z nehtových plotýnek setřete krém a olej a vložte separátory prstů. Naneste podkladovou bázi, dvě tenké vrstvy barvy a top coat, stejně jako na rukou. Počkejte, až lak zaschne, než si klientka obuje sandály.",
        image: { src: img("tach-ngon-va-son-mong-chan"), alt: "Bílé separátory mezi prsty klientky, zatímco technička v černých rukavicích lakuje nehet na palci červeným lakem", caption: "Separátory prstů jsou na jedno použití: nová sada pro každou klientku." },
      },
      {
        name: "Úklid vaničky a ošetření nástrojů",
        text: "Až klientka odejde, vyndejte fólii a vyhoďte ji. Vaničku vyčistěte a pak vydezinfikujte po celou dobu působení přípravku. Pilníky, vata a další věci na jedno použití patří do koše; kleštičky a zatlačovače se umyjí a pak sterilizují.",
      },
    ],
  },
  faq: [
    {
      q: "Jak udělat základní manikúru: jaké jsou kroky?",
      a: "Konzultace a kontrola nehtů, sundání starého laku, tvarování, změkčení kůžičky, zatlačení a odstranění odumřelé tkáně, lehké přeleštění, masáž rukou, odmaštění nehtové plotýnky, pak podkladová báze, dvě tenké vrstvy barvy a top coat. Nakonec lak zaschne a klientce se řekne, že pod povrchem zůstane několik hodin měkký.",
    },
    {
      q: "Jak sundat lak, aby se nerozmazal po kůži?",
      a: "Vatový tampon namočený v odlakovači přidržte na nehtu pár vteřin, aby lak změkl, a pak stírejte jedním směrem od kůžičky ke špičce. Tření sem a tam rozmazává lak po kůži a do koutků. Koutky vyčistěte dřevěnou tyčinkou s trochou vaty.",
    },
    {
      q: "Kolik vrstev klasického laku na nehty nanést?",
      a: "Tenkou podkladovou bázi, dvě tenké vrstvy barvy a top coat. Každá vrstva barvy se nanáší třemi tahy a každou vrstvu nechte zaschnout, než nanesete další. Tlustý lak schne pomalu, snadno se promáčkne a snadno se rozmaže.",
    },
    {
      q: "Jak dlouho namáčet nohy před pedikúrou?",
      a: "Na změkčení kůže stačí několik minut. Dlouhá koupel způsobí, že je kůže svraštělá, příliš měkká a velmi snadno se poškrábe. U klientek s diabetem koupel zkraťte a voda ať je jen vlažná.",
    },
    {
      q: "Proč stříhat nehty na nohou malými střihy?",
      a: "Malé střihy zabrání tomu, aby se nehet rozštěpil, a umožní udržet rovnou linii přes nehet. Při stříhání celého nehtu najednou se nehet spíš rozštěpí a těžší je zůstat v rovné linii.",
    },
    {
      q: "Smí se při pedikúře odstraňovat ztvrdlá kůže čepelí?",
      a: "V základní pedikúře ne: žádné čepele ani struhadla. Jemný pilník na chodidla se lehce vede po kůži několikrát, aby byla hladší. Velmi silná ztvrdlá kůže nebo kůže s hlubokými prasklinami je práce pro odborníka na péči o nohy.",
    },
  ],
  related: ["cham-soc-mong-co-ban-hieu-dung", "dua-form-mong", "son-gel", "ve-sinh-dung-cu"],
};

export default article;

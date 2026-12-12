import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-tay-chan-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "spa-pedikura-co-to-je",
  lesson: "spa-tay-chan-hieu-dung",
  category: "spa",
  title: "Spa pedikúra: co to je? Koupel, peeling, paty, parafín a hygiena pedikúrní vaničky",
  metaTitle: "Spa pedikúra: co to je? Koupel, paty, parafín a hygiena",
  metaDescription:
    "Spa pedikúra a manikúra co obsahují: koupel, peeling, paty, masáž a parafín, hygiena vaničky na nohy, kdy neošetřovat a péče o klientky s cukrovkou.",
  keyword: "spa pedikúra co to je",
  keywords: [
    "co je spa manikúra",
    "parafínový zábal rukou a nohou",
    "jak dlouho namáčet nohy při pedikúře",
    "odstraňovat zrohovatělou kůži na patách",
    "pedikúra při cukrovce",
    "hygiena pedikúrní vaničky",
    "peeling na ruce a nohy",
  ],
  excerpt: "Spa ošetření rukou a nohou je koupel, peeling, péče o nehtovou kůžičku, hladší paty, masáž a parafín, bez laku. Klientka přichází odpočívat; úkolem terapeutky je chránit její nohy.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-ngam-chan-trong-buoi-cham-soc-tay-chan-tai-spa"),
    alt: "Klientka v bílém županu sedí v křesle a namáčí obě nohy v porcelánové vaničce s vložkou, vedle ní si na nízké stoličce povídá terapeutka v černých rukavicích",
  },
  takeaways: [
    "Spa ošetření rukou a nohou znamená koupel, peeling, péči o nehtovou kůžičku, vyhlazení pat, masáž a masku nebo parafín. **Žádná nehtová dekorace, žádný gel lak.**",
    "Vložka do vaničky nenahrazuje čištění: po každé klientce vložku sundejte, vaničku vydrhněte mýdlem a kartáčem, opláchněte a pak dezinfikujte po celou dobu expozice.",
    "Před koupelí si pozorně prohlédněte nohy, ruce a prostory mezi prsty. Pokud něco vypadá neobvykle, tu oblast nechte být a doporučte lékaře.",
    "Klientky s **cukrovkou** nebo špatným krevním oběhem: jen vlažná voda, krátká koupel, žádné čepelky, žádné řezání, žádný horký parafín.",
    "Zrohovatělá kůže na patách má být jen hladká, ne pryč. Parafín patří do samostatné nádoby; ruce ani nohy klientky se nikdy nenamáčejí do společného ohřívače.",
  ],
  intro: [
    "Spa pedikúra není nehtová služba. Nemá žádnou nehtovou dekoraci ani gel lak. Ošetření znamená koupel, peeling, péči o nehtovou kůžičku, vyhlazení pat a masáž, pak masku nebo parafín; spa manikúra dělá totéž pro ruce. Klientka přichází odpočívat. Nohy jsou ale také místem, kde se plísně a infekce šíří nejsnáze, když hygiena selže, takže to, co klientka nikdy nevidí, je to nejdůležitější.",
    "Tento článek vychází z lekce VaraaAi Academy „Spa ošetření rukou a nohou: pochopte je, abyste pracovali čistě a bezpečně“ v kurzu Spa a péče o pleť, tedy z teoretické poloviny tématu. Na konci pochopíte, proč se vanička na nohy musí vydrhnout po každé klientce, kdy neošetřovat, jak daleko jít u pat a jak hygienicky používat parafín. Praktický postup najdete v článku [Postup spa pedikúry](lesson:spa-tay-chan).",
  ],
  sections: [
    {
      id: "co-je-spa-osetreni-rukou-a-nohou-a-cim-se-lisi-od-nehtove-sl",
      title: "Co je spa ošetření rukou a nohou a čím se liší od nehtové služby",
      blocks: [
        { p: "Nehtová služba končí krásnou sadou nalakovaných nehtů. Spa ošetření rukou a nohou končí čistýma, měkkýma rukama a nohama a klientkou, která si odpočinula. Tempo je proto docela jiné: pomalé, teplé a tiché. Teplé ručníky, teplá voda, tichá hudba a málo rozhovoru, pokud si klientka chce odpočinout." },
        {
          table: {
            head: ["Část", "K čemu slouží"],
            rows: [
              ["Koupel", "Čistí a změkčuje kůži"],
              ["Peeling", "Odstraňuje suchou kůži jemným peelingem"],
              ["Péče o nehtovou kůžičku", "Čisté, upravené a vyživené, bez laku"],
              ["Vyhlazení pat", "Hladší paty, které si zachovají ochranný ztvrdlý povrch"],
              ["Masáž", "Pomáhá klientce uvolnit se"],
              ["Maska nebo parafín", "Doplněk podle ošetření; teplý parafín změkčuje kůži a zadržuje vlhkost"],
            ],
          },
        },
        { p: "Pomalá práce nikdy neznamená vynechání hygienického kroku. Pokud klientka chce nehtovou kůžičku zastřihnout, nehty upravit a nalakovat, je to jiná služba: viz [Jak provést manikúru a pedikúru](lesson:cham-soc-mong-co-ban)." },
      ],
    },
    {
      id: "hygiena-pedikurni-vanicky-vlozka-nenahrazuje-cisteni",
      title: "Hygiena pedikúrní vaničky: vložka nenahrazuje čištění",
      blocks: [
        { p: "Stává se to pořád: salon je plný, vanička na nohy se jen vypustí, opláchne a napustí pro další klientku. Vypadá čistě. Jenže na stěnách vaničky a uvnitř potrubí vířivé vaničky ulpívají zbytky kůže a mýdla, kde se daří bakteriím a plísním. Stačí malý škrábanec na noze další klientky." },
        { p: "Lekce vychází z příkladu [hygienických pokynů města Helsinky](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf) ve Finsku: vaničky na nohy musí mít vložky a pedikúrní nástroje se vždy sterilizují, například v autoklávu, a ukládají se odděleně od ostatních nástrojů." },
        { img: { src: img("lot-tui-moi-vao-bon-ngam-chan"), alt: "Terapeutka v černých rukavicích kleká a zakládá novou průhlednou vložku do bílé porcelánové vaničky na nohy stojící na ručníku", caption: "Nová vložka pro každou klientku." } },
        { p: "Vložka je jen první vrstva. Po každé klientce se s vaničkou stále postupuje v tomto pořadí:" },
        {
          ol: [
            "Sundat vložku.",
            "Vyčistit vaničku mýdlem a kartáčem.",
            "Opláchnout.",
            "Dezinfikovat, nechat působit po celou dobu expozice uvedenou na etiketě.",
          ],
        },
        { img: { src: img("co-rua-bon-ngam-chan-sau-moi-khach"), alt: "Terapeutka v černých rukavicích kleká u vaničky na nohy bez vložky a kartáčem drhne její vnitřek, vedle ní bílá rozprašovací lahev", caption: "Nejdřív vydrhnout mýdlem a kartáčem, pak dezinfikovat." } },
        { p: "Čištění musí přijít první, protože nečistoty oslabují dezinfekci. Vířivá vanička s potrubím potřebuje další kroky podle výrobce a na konci dne důkladnější čištění. Jak sterilizovat kovové nástroje, je v lekci [Nástroje po každé klientce](lesson:ve-sinh-dung-cu)." },
        { note: "Hygienická pravidla zde vycházejí jako příklad z pokynů města Helsinky. Pravidla se v jednotlivých zemích liší, proto si zjistěte ta, která platí v místě, kde pracujete. Tento článek je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "Pravidla se podle místa liší" },
      ],
    },
    {
      id: "pred-koupeli-si-pozorne-prohlednete-nohy-a-ruce",
      title: "Před koupelí si pozorně prohlédněte nohy a ruce",
      blocks: [
        { p: "Než se nohy klientky dotknou vody, pozorně si prohlédněte nohy a ruce, i mezi prsty. Tyto příznaky jsou důvodem tu oblast nechat být, někdy klientku přeobjednat a doporučit jí lékaře:" },
        {
          ul: [
            "Bílá, olupující se, popraskaná nebo svědivá kůže mezi prsty.",
            "Silné, zbarvené nebo drolící se nehty.",
            "Bradavice.",
            "Otevřené rány; zarudlý, horký, bolestivý otok.",
          ],
        },
        { img: { src: img("kiem-tra-ke-ngon-chan-truoc-khi-ngam"), alt: "Ruka v černé rukavici jemně roztahuje dva prsty na noze klientky položené na bílém ručníku, aby si prohlédla kůži mezi nimi", caption: "Kůže mezi prsty se při prohlídce snadno přehlédne." } },
        { p: "Terapeutka nestanovuje diagnózu; jen říká, co vidí. Je tu ještě jeden důvod neošetřovat: nástroje a vanička použité na takové kůži by mohly potíže přenést na jinou klientku. Jak to klientce říct, je v lekci [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "pedikura-pri-cukrovce-nebo-spatnem-krevnim-obehu-mnohem-vic",
      title: "Pedikúra při cukrovce nebo špatném krevním oběhu: mnohem víc opatrnosti",
      blocks: [
        { p: "U klientek s cukrovkou nebo špatným krevním oběhem v nohou mohou mít nohy menší cit. Nemusí si všimnout příliš horké vody nebo odřeniny kůže. A malý řez se může hojit velmi dlouho. Proto se postup mění:" },
        {
          ul: [
            "Voda je jen vlažná a vy ji sami nejdřív vyzkoušíte.",
            "Krátká koupel.",
            "Žádné čepelky, žádné řezání.",
            "Žádný horký parafín.",
            "Velmi jemná masáž.",
          ],
        },
        { note: "Noha s vředem nebo ránou: neošetřujte ji a klientce doporučte lékaře nebo podologa. K péči o nohy u lidí s cukrovkou lekce odkazuje na [doporučení organizace Diabetes UK](https://www.diabetes.org.uk/about-diabetes/complications/feet/taking-care-of-your-feet).", kind: "warn", title: "Kdy neošetřovat" },
      ],
    },
    {
      id: "jak-dlouho-namacet-jak-delat-peeling-a-jak-daleko-jit-u-neht",
      title: "Jak dlouho namáčet, jak dělat peeling a jak daleko jít u nehtové kůžičky",
      blocks: [
        {
          table: {
            head: ["Krok", "Jak", "Hranice"],
            rows: [
              ["Koupel", "Teplá, ne horká, nejdřív vyzkoušená na vlastním zápěstí. Obvykle asi pět až deset minut, podle ošetření", "Při příliš dlouhé koupeli kůže změkne jako houba a snadno se přebrousí"],
              ["Soli, oleje", "Přípravky určené pro nohy", "V dávce podle výrobce"],
              ["Peeling", "Jemný peeling, například cukrový nebo z jemné soli, jemnými kruhy. Větší pozornost patám, na rukou mnohem lehčeji, protože kůže je tam tenčí", "Nikdy přes škrábance, praskliny nebo podrážděnou kůži"],
              ["Nehtová kůžička", "Změkčovač, pak jemně odsunout", "Živá kůže kolem nehtu je ochranná bariéra: nikdy ji neřežte"],
            ],
          },
        },
        { img: { src: img("thu-nuoc-ngam-chan-bang-co-tay"), alt: "Terapeutka klečí u vaničky na nohy s vložkou a namáčí si vnitřní stranu zápěstí, aby vyzkoušela teplotu vody, nohy klientky čekají vedle na ručníku", caption: "Vodu vyzkoušejte vlastním zápěstím, než do ní klientka vloží nohy." } },
        { p: "Uvolněné suché kousky kůže kolem nehtu se zastřihují jen s odborným školením a sterilizovanými kleštičkami. Při spa ošetření rukou a nohou se nehty jen čistí, upraví a vyživí, nelakují se." },
        { img: { src: img("tay-da-chet-mu-ban-tay-nhe-nhang"), alt: "Terapeutka jemně vmasírovává peeling do hřbetu ruky ležící klientky, ruka spočívá na úhledně složeném krémovém ručníku", caption: "Kůže rukou je mnohem tenčí než na nohou, proto je dotek mnohem lehčí." } },
      ],
    },
    {
      id: "odstranovat-zrohovatelou-kuzi-na-patach-vyhladit-ji-ne-sunda",
      title: "Odstraňovat zrohovatělou kůži na patách? Vyhladit ji, ne sundat celou",
      blocks: [
        { p: "U zrohovatělé kůže na patách je cílem ošetření hladká, ne pryč. Ztvrdlý povrch chrání nohu a sundáte-li ho celý, tuto ochranu odstraníte." },
        {
          ul: [
            "Používejte struhadlo na paty, lehce a rovnoměrně.",
            "Čepelky a skalpely na mozoly: nepoužívejte je, pokud to pravidla v místě, kde pracujete, a vaše školení nedovolují. Na mnoha místech je to práce podologa.",
            "Hluboké, krvácející nebo bolestivé praskliny: doporučte klientce lékaře.",
          ],
        },
      ],
    },
    {
      id: "masaz-rukou-a-nohou-a-parafinovy-zabal-uvolneni-ale-porad-ci",
      title: "Masáž rukou a nohou a parafínový zábal: uvolnění, ale pořád čistě",
      blocks: [
        { p: "Masáž je část ošetření, kterou si klientka pamatuje nejvíc. Používejte středně silný tlak a ptejte se jí. Dlouhé tahy vedou od prstů na nohou a na rukou směrem k zápěstí a kotníku a nahoru po lýtku, směrem k srdci. Nikdy netlačte na křečové žíly. Tlak na chodidlo k uvolnění je v pořádku, ale neslibujte, že cokoli vyléčí." },
        { h3: "Jak hygienicky používat parafín" },
        { p: "Masky a parafín jsou doplňky podle ošetření. Teplý parafín změkčuje kůži a zadržuje vlhkost. Teplota se řídí výrobcem, vždy ji nejdřív vyzkoušíte na vlastním zápěstí a používá se jen na neporušenou kůži." },
        {
          ul: [
            "Nikdy nenamáčejte ruce ani nohy klientky přímo do společného ohřívače.",
            "Parafín odeberte do samostatné nádoby a nanášejte štětcem, nebo použijte balení pro jednu klientku.",
            "Použitý parafín se vyhazuje, nikdy se nelije zpět do ohřívače.",
          ],
        },
        { img: { src: img("quet-paraffin-len-tay-bang-co-tu-bat-rieng"), alt: "Terapeutka nanáší štětcem parafín na ruku klientky na kamenném stolku, vedle malá porcelánová miska s odděleně nalitým parafínem a za ní ohřívač", caption: "Parafín nalitý do samostatné nádoby a nanášený štětcem; ruka klientky nikdy nejde do ohřívače." } },
        { p: "Důvod je jednoduchý: teplý parafín není dost horký, aby zabíjel bakterie. Jeden ohřívač sdílený všemi rukama přenáší bakterie od jedné klientky k další." },
        { h3: "Rady a poznámky" },
        { p: "Zakončete hydratačním krémem a doporučte klientce, aby si ruce a nohy každý den hydratovala. Paty s mnoha prasklinami nebo zarostlé nehty je lepší nechat vidět podologa. Ve VaraaAi si do interních poznámek u klientky v [seznamu klientů](lesson:khach-hang) zapíšete, jak pleť vypadala, co jste dělali a jaký tlak má ráda. Až se příště vrátí, pohled do poznámek vám řekne, zda se její paty zlepšily." },
      ],
    },
  ],
  faq: [
    {
      q: "Co obsahuje spa pedikúra nebo spa manikúra?",
      a: "Ošetření zahrnuje koupel, peeling, péči o nehtovou kůžičku, vyhlazení pat a masáž a podle ošetření může přidat masku nebo parafín. Na rozdíl od nehtové služby tu není žádná nehtová dekorace ani gel lak; nehty se jen čistí, upraví a vyživí.",
    },
    {
      q: "Jak dlouho namáčet nohy při pedikúře?",
      a: "Obvykle asi pět až deset minut, podle ošetření v salonu, v teplé, ne horké vodě. Příliš dlouhé namáčení kůži rozmočí a v dalším kroku se snadno přebrousí.",
    },
    {
      q: "Má se zrohovatělá kůže na patách odstraňovat čepelkou?",
      a: "Cílem u pat je hladká, ne pryč, protože ztvrdlý povrch chrání nohu. Při spa ošetření se paty lehce brousí struhadlem. Čepelky na mozoly jsou jen pro ty, kdo mají školení a smějí je v místě své práce používat. Hluboké, krvácející nebo bolestivé praskliny má vidět lékař.",
    },
    {
      q: "Mohou lidé s cukrovkou na spa pedikúru?",
      a: "Jen s velkou opatrností, protože nohy mohou mít menší cit a malé řezy se hojí pomalu. Voda je vlažná a nejdřív vyzkoušená, koupel krátká, bez čepelek, bez řezání a bez horkého parafínu a masáž velmi jemná. S vředem nebo ránou na noze se neošetřuje a klientka má navštívit lékaře nebo podologa.",
    },
    {
      q: "K čemu je parafínový zábal rukou a nohou?",
      a: "Teplý parafín změkčuje kůži a zadržuje vlhkost. Používá se jen na neporušenou kůži, při teplotě, kterou uvádí výrobce, po vyzkoušení na vlastním zápěstí terapeutky. Parafín se odebírá do samostatné nádoby a nanáší štětcem, nebo se používají balení pro jednu klientku, a poté se vyhazuje.",
    },
    {
      q: "Pokud má vanička na nohy vložku, musí se po každé klientce stejně čistit?",
      a: "Ano. Vložka čištění nenahrazuje. Po každé klientce terapeutka sundá vložku, vaničku vydrhne mýdlem a kartáčem, opláchne ji a dezinfikuje po celou dobu expozice uvedenou na etiketě. Čištění je na prvním místě, protože nečistoty oslabují dezinfekci.",
    },
  ],
  related: ["spa-tay-chan", "cham-soc-mong-co-ban-hieu-dung", "ve-sinh-dung-cu", "khi-nao-khong-lam"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-facial-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "kosmetika-obliceje-co-to-je",
  lesson: "spa-facial-hieu-dung",
  category: "spa",
  title: "Kosmetika obličeje: co to je, v jakém pořadí ošetření probíhá a proč má každý krok smysl",
  metaTitle: "Kosmetika obličeje: co to je, kroky a proč na nich záleží",
  metaDescription:
    "Kosmetika obličeje a základní ošetření pleti: proč se čistí dvakrát, jak přehnaný peeling poškozuje pleť, kdy vynechat páru a kdy je vytlačování bezpečné.",
  keyword: "kosmetika obličeje",
  keywords: [
    "co obsahuje kosmetické ošetření pleti",
    "kroky ošetření pleti popořadě",
    "dvojité čištění pleti",
    "podrážděná pleť po peelingu",
    "pára na citlivou pleť",
    "je vytlačování černých teček bezpečné",
    "základní kosmetické ošetření",
  ],
  excerpt: "Kosmetické ošetření postupuje od čištění přes zbavení pleti nečistot až k výživě a ochraně. Když víte, proč tam každý krok je, víte i kdy ho provést, kdy vynechat a jak jemně pracovat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-spa-tu-van-cham-soc-da-mat-cho-khach"),
    alt: "Kosmetička v krémové tunice ukazuje na podnos se třemi přípravky péče o pleť, zatímco klientka v bílém županu sedí na lehátku a pozorně poslouchá",
  },
  takeaways: [
    "Základní ošetření má pevné pořadí: **očištění**, peeling, prohřátí, případné vytlačení zanešených pórů, maska a masáž, tonikum, hydratační krém a přes den opalovací krém.",
    "Pokud klientka nosí make-up, čistěte dvakrát: nejdřív odličovačem, pak čisticím přípravkem pro její typ pleti.",
    "Peeling vybírejte podle typu pleti a dodržujte dobu působení, kterou uvádí výrobce. **Přehnaný peeling** poškozuje kožní bariéru a ta se pak může obnovovat týdny.",
    "Velmi citlivá nebo začervenalá pleť, nebo pleť s viditelnými žilkami: páru vynechte, nebo použijte jen studený vlhký ručník.",
    "Vytlačování jen pokud máte odborné školení a místní pravidla to dovolují; nástroje na vytlačování je nutné po každé klientce **sterilizovat**.",
  ],
  intro: [
    "Co je kosmetika obličeje? Většina lidí hned odpoví: vyčistit, maska, krém. Úplnější odpověď zní, že jde o salonní ošetření pleti s pevným pořadím, od čištění přes zbavení pleti nečistot až po výživu a ochranu. Každý krok má svůj důvod a pořadí má také svůj důvod.",
    "Tento článek vychází z lekce VaraaAi Academy „Základní kosmetické ošetření: pochopte ho pro čistou a zdravou pleť“ v kurzu Spa a péče o pleť, tedy z teoretické poloviny tématu. Neučí pohyby rukou. Vysvětluje, proč každý krok stojí tam, kde stojí, abyste věděli, kdy ho provést, kdy vynechat a jak jemně pracovat. Praktický postup najdete v článku [Kosmetické ošetření pleti postup krok za krokem](lesson:spa-facial).",
  ],
  sections: [
    {
      id: "kroky-zakladniho-osetreni-obliceje-poporade",
      title: "Kroky základního ošetření obličeje popořadě",
      blocks: [
        { p: "Základní ošetření nepotřebuje mnoho přípravků. Potřebuje správné pořadí: nejdřív čisto, pak zbavit nečistot a teprve potom vyživit a chránit. Změníte-li pořadí, další krok ztratí smysl. Hydratační krém nanesený na neočištěnou pleť jen leží na vrstvě zbytků." },
        {
          table: {
            head: ["Krok", "K čemu slouží", "Pamatujte"],
            rows: [
              ["Čištění", "Odstranit make-up a opalovací krém, pak vyčistit samotnou pleť", "Dvakrát, pokud klientka nosí make-up"],
              ["Peeling", "Odstranit odumřelé buňky pro světlejší a hladší pleť", "Vybrat podle typu pleti, dodržet dobu výrobce"],
              ["Prohřátí pleti", "Pohodlí, měkčí pleť, snazší čištění", "Teplý ručník nebo pára; u začervenalé pleti vynechat"],
              ["Vytlačení zanešených pórů, je-li třeba", "Odstranit několik drobných černých teček", "Jen s odborným školením a pokud to místní pravidla dovolují"],
              ["Maska a masáž", "Péče o daný typ pleti, pomoc klientce se uvolnit", "Některé salony masírují před maskou, jiné po ní"],
              ["Tonikum, hydratační krém", "Udržet vodu v pleti, chránit kožní bariéru", "Krém vhodný pro daný typ pleti"],
              ["Opalovací krém", "Chránit pleť, až klientka vyjde ven", "Poslední krok ráno nebo přes den"],
            ],
          },
        },
        { p: "Před tím vším přichází analýza pleti. Typ pleti a její stav v daný den rozhodují o tom, které přípravky použijete a které kroky vynecháte. Jak ji provést, najdete v článku [Jak provést analýzu pleti](lesson:spa-soi-da)." },
      ],
    },
    {
      id: "dvojite-cisteni-proc-cistit-i-po-odliceni",
      title: "Dvojité čištění: proč čistit i po odlíčení",
      blocks: [
        { p: "Čištění je základ všech dalších kroků. U klientky s make-upem kosmetička čistí dvakrát a každé čištění má svůj úkol." },
        {
          ul: [
            "**První čištění, odlíčení.** Sundá make-up a opalovací krém, které leží na povrchu.",
            "**Druhé čištění, čisticí přípravek pro daný typ pleti.** Teprve teď se čistí samotná pleť.",
          ],
        },
        { p: "Pokud druhé čištění vynecháte, všechno, co nanesete potom, od peelingu až po hydratační krém, leží na vrstvě zbytků." },
        { h3: "Oči a rty" },
        { p: "Kůže kolem očí a rtů je velmi tenká, takže se tam nikdy netře. Na zavřené oko přiložte nasáklý vatový polštářek, nechte ho tam několik vteřin, aby řasenka změkla, a pak jemně stírejte. Do očí nesmí vtéct žádný přípravek." },
        { img: { src: img("tay-trang-mat-bang-bong-truoc-khi-facial"), alt: "Ruka kosmetičky přikládá kulatý vatový polštářek na zavřené oko klientky v bílé čelence, která leží na lehátku", caption: "Polštářek držte na oku několik vteřin, aby řasenka změkla, a pak stírejte bez tření." } },
      ],
    },
    {
      id: "peeling-podle-typu-pleti-a-jak-vypada-plet-po-prehnanem-peel",
      title: "Peeling podle typu pleti a jak vypadá pleť po přehnaném peelingu",
      blocks: [
        { p: "Peeling odstraňuje vrstvu odumřelých buněk na povrchu, takže pleť vypadá světleji a hladčeji. V salonech se běžně používají tři druhy a který zvolíte, záleží na pleti, kterou máte před sebou." },
        {
          table: {
            head: ["Typ peelingu", "Pro jakou pleť a jak"],
            rows: [
              ["Enzymatický", "Jemný; obvykle vhodný pro citlivou nebo tenkou pleť"],
              ["Jemná kyselina", "Silnější, mastnější pleť ji obvykle snese"],
              ["Zrnka (mechanický peeling)", "Zrnka musí být velmi jemná a vmasírovat se musí velmi jemně"],
            ],
          },
        },
        { p: "Ať je to kterýkoli typ, nechte ho působit tak dlouho, jak uvádí výrobce. Delší doba „pro jistotu“ pleť nevyčistí o nic lépe." },
        { img: { src: img("thoa-tay-da-chet-bang-co-va-dong-ho-cat"), alt: "Kosmetička štětcem nanáší tenkou vrstvu průhledného přípravku na tvář klientky, oči má zakryté dvěma vatovými polštářky, na vozíku stojí přesýpací hodiny", caption: "Tenká vrstva nanesená štětcem, oči zakryté a doba výrobce dodržená přesně." } },
        { h3: "Přehnaný peeling: dnes hladká pleť, za pár dní červená a bolavá" },
        { p: "Stává se to často. Pleť vypadá hrubě, a tak ji kosmetička důkladně vyloupne, několikrát, navíc na kyseliny nebo retinoidy, které klientka už doma používá. Ten den je pleť hladká a zářivá. Za pár dní je červená a bolavá, štípe při nanesení krému a občas se loupe po skvrnách. To je poškozená kožní bariéra a pleť potřebuje čas, někdy několik týdnů, aby se zotavila." },
        { note: "Před volbou peelingu se vždy zeptejte, co klientka používá doma. Pokud používá kyseliny nebo retinoidy, salonní peeling se přidává navíc, takže peelingujte jen tolik, kolik je nutné, a jemně.", kind: "warn", title: "Zeptejte se, než začnete s peelingem" },
      ],
    },
    {
      id: "teple-rucniky-a-para-na-oblicej-k-cemu-jsou-a-kdy-je-vynecha",
      title: "Teplé ručníky a pára na obličej: k čemu jsou a kdy je vynechat",
      blocks: [
        { p: "Po peelingu se pleť prohřeje teplým ručníkem nebo párou. Cíl je jednoduchý: klientce je pohodlně, pleť je měkčí a lépe se čistí. Protože slouží jen k tomu, nemusí být tento krok ani horký, ani dlouhý." },
        {
          ul: [
            "**Teplý ručník:** teplý, ne horký. Než ho položíte klientce na obličej, vyzkoušejte ho na vlastním zápěstí.",
            "**Napařovač:** dostatečně daleko od obličeje a ne na dlouho.",
          ],
        },
        { img: { src: img("xong-hoi-da-mat-may-dat-cach-xa"), alt: "Bílý obličejový napařovač stojí asi na délku paže od obličeje klientky, tenká pára se k ní line, zatímco leží s vatovými polštářky na očích a kosmetička stojí vedle ní", caption: "Napařovač je dost daleko, takže pára obličeje sotva dosáhne, a oči jsou zakryté." } },
        { p: "Teplo zvýrazňuje zarudnutí u citlivé a červené pleti. U velmi citlivé pleti, červené pleti nebo pleti s viditelnými žilkami páru vynechte, nebo použijte jen studený vlhký ručník." },
        { img: { src: img("da-nhay-cam-do-ma-khong-nen-xong-hoi"), alt: "Detail ženy v bílé čelence se zavřenýma očima, tváře a boky nosu má zarudlé a je na nich vidět několik drobných žilek", caption: "Červená pleť s viditelnými žilkami: žádná pára, jen studený vlhký ručník." } },
      ],
    },
    {
      id: "je-vytlacovani-cernych-tecek-bezpecne-krok-ktery-nejspis-nap",
      title: "Je vytlačování černých teček bezpečné? Krok, který nejspíš napáchá škody",
      blocks: [
        { p: "Ze všech kroků ošetření nejčastěji zanechává poškození právě vytlačování. Proto platí podmínky dřív než technika: dělejte ho jen tehdy, když máte odborné školení a když to dovolují pravidla v místě, kde pracujete, i váš salon. A i tehdy je postup opatrný:" },
        {
          ul: [
            "Vždy mějte rukavice.",
            "Špičky prstů obalte jemným papírovým kapesníkem a velmi jemně zatlačte po obou stranách černé tečky.",
            "Žádné nehty, žádné silné mačkání, žádné vytlačování za každou cenu. Pokud nevyjde, nechte ji.",
            "Stačí pár malých, v krátkém čase.",
          ],
        },
        { h3: "Nástroje na vytlačování komedonů se musí sterilizovat" },
        { p: "Kovové nástroje na vytlačování komedonů i všechno ostatní, co může porušit kůži, se musí po každé klientce vyčistit a sterilizovat a pak uložit do uzavřeného sáčku. Otření alkoholem nestačí. [Hygienické pokyny města Helsinky](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf) výslovně uvádějí, že nástroje na vytlačování černých teček se musí sterilizovat. Lancety jsou na jedno použití a jen tam, kde to pravidla v místě vaší práce dovolují. Kroky sterilizace jsou v lekci [Nástroje po každé klientce](lesson:ve-sinh-dung-cu)." },
        { img: { src: img("dung-cu-lay-nhan-mun-trong-tui-tiet-trung"), alt: "Mramorová deska vozíku s ocelovým nástrojem na vytlačování komedonů v uzavřeném sterilizačním sáčku, třemi jednotlivě zabalenými lancetami, vatovými polštářky, kapesníky a černými rukavicemi", caption: "Nástroj zůstává v uzavřeném sterilizačním sáčku; lancety jsou zabalené zvlášť a používají se jednou." } },
        { note: "Jak daleko smíte při vytlačování zajít a zda se lancety smějí používat vůbec, určují pravidla v místě, kde pracujete, a ta se v jednotlivých zemích liší. Tento článek je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "Pravidla se v zemích liší" },
      ],
    },
    {
      id: "maska-tonikum-hydratacni-krem-a-opalovaci-krem",
      title: "Maska, tonikum, hydratační krém a opalovací krém",
      blocks: [
        { p: "Když je pleť čistá a zbavená nečistot, je čas ji vyživit. Maska se také vybírá podle typu pleti:" },
        {
          table: {
            head: ["Typ masky", "Vhodná pro"],
            rows: [
              ["Jílová", "Mastnou a ucpanou pleť"],
              ["Krémová nebo gelová", "Suchou, dehydratovanou a citlivou pleť"],
            ],
          },
        },
        { p: "Masku naneste štětcem rovnoměrně, vynechte oči, nosní dírky a rty a nechte ji působit tak dlouho, jak uvádí výrobce. U jílové masky ji na suché pleti nenechte příliš dlouho zaschnout a popraskat." },
        { img: { src: img("dap-mat-na-dat-set-bang-co"), alt: "Kosmetička štětcem nanáší světle zelenou jílovou masku na obličej klientky, oči zakryté vatou, nosní dírky a rty zůstávají volné" } },
        { p: "Masáž obličeje pomáhá klientce uvolnit se; některé salony ji dělají před maskou, jiné po ní. Má svůj vlastní článek: [masáž obličeje vysvětlená před začátkem](lesson:spa-massage-mat-hieu-dung)." },
        { p: "Ošetření končí tonikem, které se jemně otře nebo poklepe, a pak hydratačním krémem vhodným pro daný typ pleti, který udrží vodu a chrání kožní bariéru. Ráno nebo přes den je opalovací krém úplně posledním krokem. Je to také nejužitečnější rada pro klientku: opalovací krém každé ráno je velmi důležitý návyk doma, zvlášť po peelingu." },
      ],
    },
    {
      id: "hygiena-test-snasenlivosti-a-co-delat-kdyz-plet-zareaguje",
      title: "Hygiena, test snášenlivosti a co dělat, když pleť zareaguje",
      blocks: [
        { p: "Hygienu v kosmetice lze snadno podcenit: nejsou tu pilníky, kleštičky ani prach, které by byly vidět. U každé klientky jsou pevné čtyři věci:" },
        {
          ul: [
            "Před každou klientkou si umyjte ruce.",
            "Krém vyjímejte z kelímku čistou špachtlí, nikdy prsty.",
            "Štětce, misky a nástroje: jednorázové, nebo po každé klientce očištěné a vydezinfikované.",
            "Ručníky, čelenka a lůžkoviny: pro každou klientku čerstvé.",
          ],
        },
        { img: { src: img("lay-kem-duong-bang-que-sach"), alt: "Kosmetička malou dřevěnou špachtlí nabírá krém z bílého kelímku na mramorovém vozíku, za ní leží klientka na lehátku" } },
        { note: "Kelímek, ze kterého bere mnoho klientek, je jediným prstem kontaminovaný pro všechny další. Na vozíku mějte vždy připravené čisté špachtle.", kind: "tip", title: "Z praxe" },
        { h3: "Nové přípravky vyzkoušejte na malé ploše kůže" },
        { p: "Když na klientce používáte nový přípravek, zvlášť u citlivé pleti nebo s alergiemi v minulosti, vyzkoušejte ho nejdřív na malé ploše kůže podle pokynů výrobce. Test není absolutní záruka, ale předejde mnoha reakcím. Podrobněji se tomu věnuje lekce [Alergie a chemické látky](lesson:di-ung-hoa-chat)." },
        { img: { src: img("thu-san-pham-tren-vung-da-nho-o-canh-tay"), alt: "Kosmetička vatovou tyčinkou nanáší trochu krému na vnitřní stranu předloktí klientky v bílém županu, aby přípravek vyzkoušela" } },
        { h3: "Pleť během ošetření zčervená, pálí nebo svědí" },
        { p: "Příznaky, kdy je třeba přestat, jsou zarudnutí, pálení, silné svědění nebo štípání, které neustupuje. Pak postupujte v tomto pořadí:" },
        {
          ol: [
            "Okamžitě přestaňte tento přípravek používat.",
            "Jemně opláchněte studenou vodou a pak přiložte studený obklad.",
            "Nenanášejte další přípravek, abyste to napravili.",
            "Zapište si název přípravku, číslo šarže a co se stalo.",
          ],
        },
        { img: { src: img("dap-bong-mat-khi-da-mat-bi-do-rat"), alt: "Kosmetička přikládá studený vlhký vatový polštářek na zarudlou lícní kost klientky ležící na lehátku, druhou rukou jemně podpírá tvář" } },
        { note: "Oteklý obličej nebo rty či potíže s dýcháním jsou těžká reakce: ihned volejte 112 nebo tísňové číslo v místě, kde se nacházíte. Jak zvládnout jednotlivé situace, najdete v lekci [Mimořádné situace v salonu](lesson:xu-ly-su-co).", kind: "warn", title: "Kdy volat záchranku" },
        { p: "Poznámky jsou to, co činí další návštěvu bezpečnější. Ve VaraaAi zapisujete do interních poznámek v [seznamu klientů](lesson:khach-hang), jaké přípravky jste použili, jakou reakci jste zaznamenali a číslo šarže, aby se jim příště šlo vyhnout." },
      ],
    },
  ],
  faq: [
    {
      q: "Co je kosmetika obličeje a co obsahuje?",
      a: "Kosmetika obličeje je ošetření pleti v salonu nebo ve spa. Základní pořadí je očištění, peeling, prohřátí pleti ručníkem nebo párou, případné vytlačení zanešených pórů, maska a masáž, tonikum, hydratační krém a přes den opalovací krém. Postupuje od očištění přes zbavení pleti nečistot až k výživě a ochraně pleti.",
    },
    {
      q: "Proč se při ošetření pleti čistí dvakrát?",
      a: "První čištění odstraní make-up a opalovací krém. Druhé čisticím přípravkem vhodným pro daný typ pleti vyčistí samotnou pleť. Bez druhého čištění přípravky, které se nanášejí potom, jen leží na vrstvě zbytků.",
    },
    {
      q: "Co se stane, když pleť příliš peelingujete?",
      a: "Příliš silný peeling, příliš častý, nebo navíc k domácím kyselinám či retinoidům může poškodit kožní bariéru. Za pár dní je pleť červená a bolavá, štípe při nanesení krému a občas se loupe po skvrnách. Potřebuje čas, někdy několik týdnů, aby se zotavila.",
    },
    {
      q: "Je pára na obličej vhodná pro citlivou pleť?",
      a: "Ne. Teplo zvýrazňuje zarudnutí u citlivé a červené pleti. U velmi citlivé pleti, červené pleti nebo pleti s viditelnými žilkami se pára vynechá nebo se nahradí studeným vlhkým ručníkem.",
    },
    {
      q: "Je vytlačování černých teček při kosmetice bezpečné?",
      a: "Vytlačování je krok, který při špatném provedení nejspíš způsobí škodu. Kosmetička musí mít školení a podle místních pravidel to smí dělat, nasadit si rukavice, špičky prstů obalit kapesníkem, velmi jemně tlačit a černou tečku, která nevyjde, nechat být. Nástroje na vytlačování se musí po každé klientce očistit a sterilizovat a pravidla se v jednotlivých zemích liší.",
    },
    {
      q: "Co dělat, když pleť během ošetření zčervená a pálí?",
      a: "Okamžitě přestaňte přípravek používat, jemně opláchněte studenou vodou a přiložte studený obklad. Nenanášejte další přípravek, abyste to napravili, a zapište si název přípravku a číslo šarže. Pokud obličej nebo rty oteknou nebo se zhorší dýchání, volejte 112 nebo tísňové číslo v místě, kde se nacházíte.",
    },
  ],
  related: ["spa-facial", "spa-soi-da-hieu-dung", "spa-massage-mat-hieu-dung", "di-ung-hoa-chat"],
};

export default article;

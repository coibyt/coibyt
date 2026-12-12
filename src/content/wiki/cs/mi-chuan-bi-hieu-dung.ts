import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-chuan-bi-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "test-snasenlivosti-pred-prodlouzenim-ras",
  lesson: "mi-chuan-bi-hieu-dung",
  category: "lash",
  title: "Test snášenlivosti před prodloužením řas a konzultace: na co se ptát, kdy neošetřovat a co test nezaručí",
  metaTitle: "Test snášenlivosti před prodloužením řas a konzultace",
  metaDescription:
    "Test snášenlivosti před prodloužením řas a konzultace: otázky na alergie a oči, kdy neošetřovat, výpary kyanoakrylátu, test 24–48 hodin předem a jeho meze.",
  keyword: "test snášenlivosti před prodloužením řas",
  keywords: ["otázky při konzultaci před prodloužením řas", "jak dlouho před prodloužením řas udělat test", "alergie na lepidlo na řasy", "kontraindikace prodloužení řas", "prodloužení řas v těhotenství", "výpary z lepidla na řasy", "prodloužení řas s kontaktními čočkami"],
  excerpt: "Prvních deset minut návštěvy rozhoduje o tom, jak dlouho prodloužení vydrží a jak bezpečné je: na co se ptát, kdy termín přesunout a co test snášenlivosti skutečně říká.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-chuan-bi-khay-dung-cu-truoc-buoi-lam"),
    alt: "Řasová stylistka s tmavými vlasy v drdolu a ve smetanovém topu skládá na mramorový stůl tácky s řasami, nefritový kámen a pinzety před návštěvou",
  },
  takeaways: [
    "Každá návštěva u řasové stylistky začíná **konzultací**, i u stálých klientek. Nejdřív otázky na bezpečnost, potom vzhled.",
    "Zarudlé nebo slzící oči, ječné zrno, oteklé nebo zasychající okraje víček nebo nedávná operace oka: dnes ne.",
    "Lepidlo na řasy je kyanoakrylát a při tuhnutí uvolňuje výpary, proto má klientka po celou dobu zavřené oči. Alergie na lepidlo se může **vyvinout časem**, i po mnoha bezproblémových prodlouženích.",
    "Test snášenlivosti před prvním prodloužením, obvykle 24 až 48 hodin předem, přesně podle popisu výrobce lepidla. **Test nic nezaručuje.**",
    "Zarudnutí, svědění nebo otok po testu znamená žádné prodloužení, žádné přecházení na jiné lepidlo a doporučení navštívit lékaře.",
  ],
  intro: [
    "Test snášenlivosti před prodloužením řas je část návštěvy, o které většina klientek slyšela, ale je jen jedním dílem prvních deseti minut: zeptat se, prohlédnout, otestovat, očistit a zapsat. Těch deset minut nikdo nefotí a nikdo je nechválí, a přesto rozhodují o tom, jak dlouho prodloužení vydrží a hlavně jestli je klientka v bezpečí.",
    "Tento článek vychází z lekce VaraaAi Academy „Příprava řas: pochopte ji, abyste byli v bezpečí od první minuty“ z kurzu Řasy. Na konci budete vědět, na co se ptát při konzultaci, poznáte dny, kdy se má termín přesunout, pochopíte, proč lepidlo na řasy vyžaduje tolik péče, a budete umět klientce vysvětlit, co test snášenlivosti může a nemůže říct.",
  ],
  sections: [
    {
      id: "proc-kazda-navsteva-u-rasove-stylistky-zacina-konzultaci",
      title: "Proč každá návštěva u řasové stylistky začíná konzultací",
      blocks: [
        { p: "Tohle se stává často. V salonu je plno, stylistka má zpoždění, pozdraví a hned uloží klientku na lehátko. Žádné otázky, žádný pohled na oči. Za pár dní klientka napíše: má oteklá, svědivá a zarudlá víčka. Teprve na dotaz se dozvíte, že už jednou reagovala na lepidlo na řasy v jiném salonu." },
        { p: "Jedna otázka na začátku by tomu zabránila. Proto konzultace není jen pro nové klientky. Ptáte se znovu i stálých klientek, protože zdravotní stav, léky i reakce na lepidlo se mohou mezi dvěma návštěvami změnit." },
        { img: { src: img("tu-van-khach-truoc-khi-noi-mi-bang-may-tinh-bang"), alt: "Řasová stylistka ve smetanovém topu sedí na gauči vedle klientky, obě se dívají na konzultační formulář na tabletu v elegantním řasovém studiu", caption: "Konzultace probíhá, dokud klientka ještě sedí s otevřenýma očima, než si lehne." } },
      ],
    },
    {
      id: "otazky-pri-konzultaci-pred-prodlouzenim-ras",
      title: "Otázky při konzultaci před prodloužením řas",
      blocks: [
        { p: "Záleží na pořadí: nejdřív bezpečnost, potom vzhled. Pokud odpovědi na bezpečnostní otázky už ukážou, že dnes není ten správný den, nemá smysl probírat styly." },
        {
          table: {
            head: ["Zeptejte se na", "Otázka", "Proč to potřebujete vědět"],
            rows: [
              ["Alergie", "Jakákoli dřívější reakce na lepidlo na řasy, barvu na řasy nebo obočí či kosmetiku v okolí očí", "Klientka, která už reagovala: stop, a nepokračujte, dokud to není jasné"],
              ["Oční potíže", "Suché oči, zarudlé oči, zanícená linie řas; nedávná operace oka nebo oční léčba", "Oči s dnešním problémem: dnes ne"],
              ["Kontaktní čočky", "Nosí je", "Čočky se vyndavají před návštěvou"],
              ["Léky", "Bere něco", "Některé léky, například některé léky na alergii nebo akné, mohou oči vysušovat"],
              ["Těhotenství", "Je těhotná", "Důvod ptát se pečlivěji a řídit se návodem výrobce lepidla"],
            ],
          },
        },
        { note: "U těhotné klientky se ptejte pečlivěji a řiďte se návodem výrobce lepidla a doporučeními platnými tam, kde pracujete. Řasové stylistky nejsou lékaři: nikdy nedávejte lékařské rady. Pokud má klientka zdravotní otázku, doporučte jí zeptat se lékaře.", kind: "warn", title: "Nejste lékař" },
        { p: "Teprve potom přijde na řadu vzhled. Chce přírodní řasy, nebo něco plnějšího? Jaké dělá povolání? Plave nebo chodí často do sauny, tře si oči, spí obličejem v polštáři? Pak jí upřímně řekněte, kolik její přírodní řasy unesou. Výběr stylu podle tvaru očí je v článku [mapování řas](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "kontraindikace-prodlouzeni-ras-kdy-dnes-neosetrovat",
      title: "Kontraindikace prodloužení řas: kdy dnes neošetřovat",
      blocks: [
        { p: "Po otázkách se podívejte. Zkontrolujte oči klientky při dobrém světle, dokud ještě sedí s otevřenýma očima." },
        { img: { src: img("kiem-tra-mat-khach-duoi-anh-sang-tot"), alt: "Řasová stylistka v černých rukavicích drží lupu a prohlíží si oči sedící klientky pod rovnoměrně svítící kruhovou lampou", caption: "Oči si prohlédněte při dobrém světle, než si klientka lehne." } },
        { p: "Kterákoli z těchto věcí znamená dnes žádné řasy:" },
        {
          ul: [
            "Zarudlé nebo slzící oči.",
            "Ječné zrno.",
            "Oteklé nebo zasychající okraje víček.",
            "Nedávná operace oka.",
          ],
        },
        { img: { src: img("mat-do-chay-nuoc-chua-nen-noi-mi"), alt: "Detail ženy ležící na smetanovém lehátku, jedno oko má kolem víčka zarudlé a lehce slzí", caption: "Ilustrace: zarudlé, slzící oko. V takovém případě klientku objednejte na jiný den." } },
        { p: "Úplnější seznam a to, jak odmítnout laskavě, najdete v lekci [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "kyanoakrylatove-lepidlo-na-rasy-a-alergie-na-lepidlo",
      title: "Kyanoakrylátové lepidlo na řasy a alergie na lepidlo",
      blocks: [
        { p: "Lepidlo je hlavním důvodem veškeré té péče. Lepidlo na řasy je kyanoakrylát, který tuhne vlhkostí ve vzduchu. Při tuhnutí uvolňuje výpary. Výpary štípou a dráždí oči, proto má klientka po celou návštěvu oči pevně zavřené." },
        { img: { src: img("giot-keo-noi-mi-cyanoacrylate-tren-da-ngoc"), alt: "Ruka v černé rukavici drží zakřivenou pinzetu s jednou řasou nad malou kapkou černého lepidla na nefritovém kameni", caption: "Malá kapka lepidla na nefritovém kameni. Lepidlo při tuhnutí uvolňuje výpary, proto kapka nikdy nesmí být přímo pod nosem klientky." } },
        { p: "Nejdůležitější je pochopit tohle: alergie na lepidlo se může rozvinout postupně. Některé klientky mají deset prodloužení bez potíží a na jedenácté zareagují. Totéž platí pro stylistky, které výpary dýchají každý pracovní den. Lekce [Alergie a chemické látky](lesson:di-ung-hoa-chat) se tomu věnuje podrobně." },
        { img: { src: img("mi-mat-do-sung-do-di-ung-keo-noi-mi"), alt: "Detail ženy bez make-upu s lehce oteklými a zarudlými horními víčky, což je znak reakce v okolí očí", caption: "Ilustrace reakce v okolí očí: oteklá, zarudlá víčka. Klientka s takovými příznaky by měla navštívit lékaře." } },
      ],
    },
    {
      id: "test-snasenlivosti-pred-prodlouzenim-ras-jak-dlouho-predem-a",
      title: "Test snášenlivosti před prodloužením řas: jak dlouho předem a proč nic nezaručuje",
      blocks: [
        { p: "Protože se alergie může vyvinout takto, mnozí výrobci lepidel a salony doporučují test snášenlivosti před prvním prodloužením, obvykle 24 až 48 hodin před termínem. Řiďte se metodou samotného výrobce lepidla. Obvykle se nalepí několik řas ve vnějším koutku, nebo se dá drobná tečka lepidla k linii řas, a klientka jde domů. Sleduje zarudnutí, svědění nebo otok a dá salonu vědět." },
        { img: { src: img("thu-keo-noi-mi-vai-soi-o-duoi-mat"), alt: "Detail zavřeného oka klientky s bílou podložkou pod ním a několika delšími řasami nalepenými ve vnějším koutku jako test snášenlivosti", caption: "Běžný způsob testu: několik řas ve vnějším koutku." } },
        { h3: "Jak správně číst výsledek" },
        { p: "Žádná reakce na test neznamená, že později nikdy žádná nenastane. Test pomáhá jen odhalit klientky, které jsou citlivé už teď. Proto se při každé návštěvě ptejte na jednu věc: „Byly vaše oči po minulé návštěvě v pořádku?“ Pokud řekne, že ne, stop, a nepokračujte, dokud to není jasné." },
        { h3: "Když klientka ohlásí reakci" },
        {
          ol: [
            "Ten den žádné řasy. Řekněte jí to citlivě.",
            "Doporučte jí, ať se zeptá lékaře.",
            "Zapište výsledek, aby nikdo v salonu zákrok omylem neudělal.",
          ],
        },
        { note: "Nepřecházejte na jiné lepidlo jen proto, že nechcete přijít o klientku. Nevíte, na kterou složku reaguje, a další reakce může být horší.", kind: "warn", title: "Žádné střídání lepidla, jen aby se pokračovalo" },
        { note: "Jak a kdy testovat, se vždy řídí popisem výrobce lepidla. Pravidla pro kosmetické služby a přípravky se v jednotlivých zemích liší, proto si zjistěte ta, která platí tam, kde pracujete. Tento článek je studijní pomůcka, ne osvědčení.", kind: "info", title: "Návod výrobce lepidla a místní pravidla" },
      ],
    },
    {
      id: "mistnost-vlhkost-teplota-a-hygiena",
      title: "Místnost: vlhkost, teplota a hygiena",
      blocks: [
        { p: "I místnost je součástí přípravy. Každý výrobce lepidla uvádí rozmezí vlhkosti a teploty a vy držíte místnost v něm. Místnost je dobře větraná a lahvička s lepidlem se zavírá hned po odebrání kapky." },
        { img: { src: img("phong-noi-mi-giu-do-am-va-nhiet-do"), alt: "Prázdný kout řasového studia, kde malý zvlhčovač vypouští páru na kamenné římse u okna vedle vázy s bílými květy" } },
        {
          table: {
            head: ["Předmět", "Jak se s ním zachází"],
            rows: [
              ["Lehátko", "Otírá se po každé klientce"],
              ["Potah a podložka pod hlavu", "Mění se pro každou klientku"],
              ["Kartáčky na řasy, mikroaplikátory, podložky pod oči", "Jednorázové"],
              ["Pinzety", "Čistí se a dezinfikují po každé klientce"],
            ],
          },
        },
        { img: { src: img("khu-khuan-nhip-va-bo-do-dung-mot-lan"), alt: "Ruka v černé rukavici vkládá dva páry pinzet do nádoby s dezinfekcí, vedle je koš s víkem s použitými kartáčky na řasy", caption: "Po každé klientce: jednorázové věci se vyhazují, pinzety se čistí a dezinfikují." } },
        { p: "Klientka leží u vašeho obličeje dvě hodiny. Čisté pracoviště vidí na první pohled a uklidní ji. Jak zacházet s pinzetami, je v lekci [Nástroje po každé klientce](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "zaznamy-o-klientce-jen-se-souhlasem-a-duverne",
      title: "Záznamy o klientce: jen se souhlasem a důvěrně",
      blocks: [
        { p: "Posledním úkolem prvních deseti minut je zapsat to: odpovědi klientky, datum a výsledek testu snášenlivosti, použité lepidlo, délky a zakroucení. Mnoho salonů také nechává klientku před prvním prodloužením text přečíst a písemně odsouhlasit." },
        { img: { src: img("ghi-ho-so-khach-va-ngay-thu-keo"), alt: "Řasová stylistka ve smetanovém topu sedí u kamenného stolu u okna a píše poznámky o klientce do tabletu, vedle ní šálek čaje" } },
        { p: "Ve VaraaAi to zapisujete do interních poznámek v [profilu klientky](lesson:khach-hang), které vidí jen salon. Příště si ten, kdo bude dělat řasy, profil otevře a hned to ví. Jsou to zdravotní údaje a soukromá informace, proto je zapisujte jen se souhlasem klientky a udržujte je v naprosté důvěrnosti." },
        { p: "U klientky na prvním prodloužení můžete do [kalendáře](lesson:lich-hen) zadat dva záznamy: test snášenlivosti a samotné prodloužení, s odstupem, který doporučuje výrobce lepidla. Praktická část u lehátka, od čištění řas po nasazení podložek, je v praktickém článku [příprava na prodloužení řas](lesson:mi-chuan-bi)." },
      ],
    },
  ],
  faq: [
    {
      q: "Je před prodloužením řas potřeba test snášenlivosti?",
      a: "Mnozí výrobci lepidel a salony test snášenlivosti před prvním prodloužením doporučují, obvykle 24 až 48 hodin před termínem, provedený přesně podle popisu výrobce lepidla. Klientka sleduje zarudnutí, svědění nebo otok a dá salonu vědět.",
    },
    {
      q: "Když byl test v pořádku, můžu být na lepidlo na řasy přesto alergická?",
      a: "Ano. Test nic nezaručuje, protože alergie na lepidlo se může vyvinout po opakovaném kontaktu. Test jen pomáhá odhalit lidi, kteří jsou citliví už teď, proto se stylistka při každé návštěvě ptá, jestli byly oči po minulé návštěvě v pořádku.",
    },
    {
      q: "Kdy si nenechat prodloužit řasy?",
      a: "Ne v den, kdy jsou oči zarudlé nebo slzí, je tam ječné zrno, okraje víček jsou oteklé nebo zasychají, nebo po nedávné operaci oka. Prodloužení by neměla dostat ani klientka, která na test snášenlivosti zareagovala, a měla by se zeptat lékaře.",
    },
    {
      q: "Dá se v těhotenství nechat prodloužit řasy?",
      a: "Řasová stylistka k tomu nedává lékařské rady. U těhotné klientky se ptá pečlivěji a řídí se návodem výrobce lepidla a doporučeními platnými tam, kde pracuje. Klientka, která má zdravotní obavy, by se měla nejdřív zeptat lékaře.",
    },
    {
      q: "Proč musím mít při prodlužování řas zavřené oči?",
      a: "Lepidlo na řasy je kyanoakrylát, který tuhne vlhkostí a při tuhnutí uvolňuje výpary. Výpary štípou a dráždí oči, proto jsou oči po celou návštěvu zavřené. Otevřené oči by výpary zasáhly přímo.",
    },
    {
      q: "Může stylistka použít jiné lepidlo, když byla reakce na test?",
      a: "Ne. Stylistka neví, která složka reakci způsobila, a další může být horší. Ten den žádné řasy, klientce se doporučí navštívit lékaře a výsledek se zapíše, aby o něm věděl celý salon.",
    },
  ],
  related: ["mi-chuan-bi", "mi-classic-hieu-dung", "di-ung-hoa-chat", "khi-nao-khong-lam"],
};

export default article;

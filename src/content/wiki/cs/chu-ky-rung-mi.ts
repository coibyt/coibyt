import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chu-ky-rung-mi/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "vypadavani-ras",
  lesson: "chu-ky-rung-mi",
  category: "tips",
  title: "Vypadávání řas: kolik řas denně vypadne, tři fáze života řasy a proč s nimi vypadávají i prodloužení",
  metaTitle: "Vypadávání řas: kolik řas denně vypadne a co je normální",
  metaDescription:
    "Ztráta 2–5 řas denně je normální. Tři fáze života řasy (růst, přechod, odpočinek a vypadnutí), proč s nimi vypadávají prodloužení a proč řasy netrhat.",
  keyword: "vypadávání řas",
  keywords: ["kolik řas denně vypadne", "vypadávání řas příčina", "cyklus růstu řas", "proč mi vypadávají prodloužené řasy", "dorostou vytrhané řasy", "jak dlouho rostou řasy"],
  excerpt: "Najít každé ráno pár řas je normální. Každá řasa prochází třemi fázemi a prodloužení vypadávají spolu s přírodními řasami, ne proto, že by bylo něco špatně.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("co-gai-nhin-len-voi-hang-mi-noi-day"),
    alt: "Blondýnka natočená do tří čtvrtin s otevřenýma očima, dívá se vzhůru do dálky, v měkkém světle jsou dobře vidět její husté černé prodloužené řasy",
  },
  takeaways: [
    "Ztráta **2–5 řas denně** je normální, protože každá řasa je v jiné fázi.",
    "Každá řasa prochází třemi fázemi: **růst** (asi 4–6 týdnů), **přechod** (2–3 týdny) a **odpočinek** (několik měsíců), potom vypadne.",
    "Prodloužení sedí na přírodních řasách, takže když přírodní řasa vypadne, odejde s ní i prodloužení; neznamená to, že je něco špatně.",
    "Řasy netrhejte ani nevytrhávejte: nová řasa potom dorůstá pomaleji.",
    "Doplnění po 2–3 týdnech zaplní mezery po přirozeném vypadávání.",
  ],
  intro: [
    "Vypadávání řas zaskočí každého. Je normální ztrácet řasy každý den? Ano. Najít ráno pár řas na polštáři nebo na tváři se stává každému, s prodloužením i bez něj. Každá řasa má svůj vlastní životní cyklus o třech fázích, a když ho dokončí, vypadne, aby na jejím místě mohla vyrůst nová.",
    "Tento článek vychází z lekce „Proč je normální ztrácet 2–5 řas denně“ z kurzu Moja Beauty v VaraaAi Academy, krátkých videí pro zákaznice salonu Moja Beauty v Helsinkách. Na konci budete rozumět třem fázím života řasy, proč prodloužení vypadávají postupně a proč má smysl doplnění každé dva až tři týdny.",
  ],
  sections: [
    {
      id: "cyklus-rustu-ras-tri-faze-kazde-rasy",
      title: "Cyklus růstu řas: tři fáze každé řasy",
      blocks: [
        { p: "Řasa neroste věčně. Každá prochází třemi fázemi: růstem, přechodem a pak odpočinkem a vypadnutím. Uvedené hodnoty jsou obvyklá rozmezí z lekce; každý je trochu jiný." },
        {
          table: {
            head: ["Fáze", "Trvá", "Řasa v tomto období"],
            rows: [
              ["Růst", "Asi 4–6 týdnů", "Každý den je delší; stále krátká a jemná"],
              ["Přechod", "2–3 týdny", "Přestává se prodlužovat"],
              ["Odpočinek", "Několik měsíců", "Zůstává na místě, pak vypadne a uvolní místo nové řase"],
            ],
          },
        },
        { h3: "Fáze růstu" },
        { p: "Asi čtyři až šest týdnů se řasa každý den prodlužuje. Rostoucí řasa je ještě krátká a jemná. Proto řasová stylistka pro takové řasy volí lehká prodloužení: mladá řasa ještě nezvládne nést dlouhé a těžké prodloužení." },
        { img: { src: img("mi-that-co-soi-dai-khoe-va-soi-ngan-non"), alt: "Detail zavřeného oka klientky s přírodními řasami, ve kterých se mísí dlouhé silné řasy s krátkými jemnými, které ještě rostou", caption: "Na každém víčku jsou vždy dlouhé silné řasy i krátké mladé." } },
        { h3: "Fáze přechodu" },
        { p: "Tato fáze trvá jen dva až tři týdny a řasa přestává růst. Teď řasy netrhejte ani nevytrhávejte: řasa vytažená předčasně způsobí, že nová dorůstá pomaleji." },
        { h3: "Fáze odpočinku" },
        { p: "Fáze odpočinku trvá několik měsíců. Řasa už neroste a na konci fáze sama vypadne, aby ji mohla nahradit nová." },
      ],
    },
    {
      id: "kolik-ras-denne-vypadne-a-proc-je-2-5-normalni",
      title: "Kolik řas denně vypadne a proč je 2–5 normální",
      blocks: [
        { p: "Řasy na jednom víčku nejsou ve stejné fázi. V každém okamžiku některé rostou, některé jsou v přechodu, některé odpočívají a některé se chystají vypadnout. Proto linka řas nikdy nevypadne najednou, ale obnovuje se řasu po řase. Každý den dosáhne konce cyklu několik řas a ztráta dvou až pěti denně je normální." },
        { p: "Řasa, která vypadla přirozeně, má u kořínku často malou světlou bulvičku. Pokud má i řasa, kterou najdete, tu malou bulvičku, byl prostě její čas odejít." },
        { note: "Pokud řasy vypadávají na plochách, mnohem víc než obvykle, nebo s červeností, svěděním či otokem na okraji víčka, už nejde o normální cyklus. Navštivte lékaře.", kind: "warn", title: "Kdy to normální není" },
      ],
    },
    {
      id: "proc-prodlouzene-rasy-vypadavaji-odchazeji-s-vasimi-prirodni",
      title: "Proč prodloužené řasy vypadávají: odcházejí s vašimi přírodními řasami",
      blocks: [
        { p: "Každé prodloužení je přilepené na jednu přírodní řasu. Když tato přírodní řasa dosáhne konce cyklu a vypadne, odejde s ní i prodloužení. Najdete prodloužení, podél kterého vede menší přírodní řasa, u jejíhož kořínku je světlá bulvička." },
        { img: { src: img("soi-mi-that-rung-tu-nhien-con-mang-soi-noi"), alt: "Na špičce prstu v černé rukavici leží vypadlá přírodní řasa s malou světlou bulvičkou u kořínku, která stále nese černé prodloužení", caption: "Přírodní řasa, která vypadla sama, stále s prodloužením." } },
        { p: "Neznamená to, že prodloužení nebo lepidlo jsou špatné. Je to životní cyklus vašich přírodních řas. Po dvou až třech týdnech už dost řas vypadlo na to, aby linka řas vypadala řídce a nerovnoměrně, a zbývající dorostly a nesou spoj dál od víčka. To je čas na doplnění." },
        { img: { src: img("tho-kiem-tra-tung-soi-mi-noi-khi-dam"), alt: "Pinzety v ruce stylistky v černé rukavici kontrolují každé prodloužení na zavřeném oku klientky při doplnění" } },
        { p: "Pokud ztrácíte víc, příčina je obvykle jinde: olej v okolí očí, tření, spaní na obličeji nebo prodloužení příliš těžká pro vaše přírodní řasy. Věnuje se tomu článek [škodí prodloužení řas přírodním řasám](lesson:noi-mi-co-hai-mi-that)." },
      ],
    },
    {
      id: "jak-vyuzit-cyklus-rustu-aby-prodlouzeni-vydrzela",
      title: "Jak využít cyklus růstu, aby prodloužení vydržela",
      blocks: [
        { p: "Dobrá stylistka pracuje s životním cyklem vašich přírodních řas. Při pročesávání se dívá, které řasy jsou dlouhé a silné a které ještě krátké a mladé, a pro každou zvolí délku a tloušťku. Příliš slabá mladá řasa může zůstat do dalšího doplnění bez prodloužení." },
        { img: { src: img("tho-do-do-dai-mi-that-bang-mot-soi-noi"), alt: "Pinzety v ruce stylistky v černé rukavici drží prodloužení vedle přírodní řasy ve vnějším koutku oka klientky pro porovnání délky", caption: "Stylistka před volbou prodloužení porovná délku přírodní řasy." } },
        {
          ul: [
            "**Netrhejte ani nevytrhávejte řasy**, ani prodloužení, které se o něco zachytí. Když ho vytrhnete, vezmete s sebou i přírodní řasu a nová dorůstá pomaleji.",
            "**Vyhýbejte se oleji v okolí očí**, aby lepidlo neoslablo dřív, než přijde čas přírodní řasy vypadnout.",
            "**Každý den řasy jemně myjte a pročesávejte**, jak je popsáno v článku [jak doma umývat prodloužené řasy](lesson:rua-mi-noi-tai-nha).",
            "**Nechte řasy doplnit po 2–3 týdnech**, aby se zaplnily mezery po vypadlých řasách a odstranila se vyrostlá prodloužení.",
          ],
        },
        { img: { src: img("bo-mi-noi-hoan-thien-tren-mat-nham"), alt: "Zavřené oko klientky s plnou, rovnoměrnou sadou černých prodloužení, pod okem bílá podložka" } },
      ],
    },
    {
      id: "jak-vybrat-styl-ktery-vydrzi",
      title: "Jak vybrat styl, který vydrží",
      blocks: [
        { p: "Protože na každém víčku jsou silné i mladé řasy, nejdéle vydrží styl, který vaše vlastní řasy unesou. Silné husté řasy snesou objemové vějířky; jemné řasy s mnoha mladými se obvykle lépe hodí ke klasice nebo lehkému hybridu. Čtyři styly srovnává článek [druhy prodloužení řas](lesson:4-kieu-noi-mi) a načasování doplnění vysvětluje článek [proč doplňovat řasy a nehty včas](lesson:dam-mi-mong-dung-hen)." },
        { img: { src: img("tho-mi-ghi-ho-so-khach-tren-may-tinh-bang"), alt: "Řasová stylistka s vlasy v drdolu sedí u mramorového stolu u okna a dělá si poznámky na tabletu vedle šálku čaje a vázy s bílými květinami" } },
        { p: "Salon, který používá VaraaAi, může styl, délku a zakřivení zapsat do interních poznámek v profilu klienta, takže ten, kdo vám bude dělat další doplnění, se bude řídit stejnou mapou. Pokud chcete zjistit, který styl vám na řasách vydrží nejlépe, zeptejte se v Moja Beauty nebo se [rezervujte v salonu Moja Beauty](/b/moja-beauty) na VaraaAi." },
      ],
    },
  ],
  faq: [
    {
      q: "Kolik řas denně je normální ztratit?",
      a: "Ztráta asi dvou až pěti řas denně je normální. Každá řasa je v jiné fázi životního cyklu, takže vždy je několik takových, kterým se blíží čas vypadnout.",
    },
    {
      q: "Jaké jsou fáze cyklu růstu řas?",
      a: "Jsou tři: růst (asi čtyři až šest týdnů, řasa se každý den prodlužuje), přechod (dva až tři týdny, řasa přestává růst) a odpočinek (několik měsíců), po kterém řasa vypadne a nahradí ji nová.",
    },
    {
      q: "Proč mi prodloužené řasy pořád vypadávají?",
      a: "Prodloužení jsou přilepená na přírodních řasách, takže když přírodní řasa dosáhne konce cyklu a vypadne, odejde s ní i prodloužení. Není nic špatně; stačí doplnění po dvou až třech týdnech.",
    },
    {
      q: "Dorostou řasy, když je vytrhnu?",
      a: "Řasa vytažená předčasně obvykle dorůstá, ale pomaleji. Proto řasy netrhejte ani nevytrhávejte, ani když se prodloužení o něco zachytí.",
    },
    {
      q: "Co dělat, když mi vypadává hodně řas?",
      a: "Pokud řasy vypadávají na plochách, mnohem víc než obvykle, nebo s červeností, svěděním či otokem na okraji víčka, navštivte lékaře. To už není normální životní cyklus řasy.",
    },
    {
      q: "Proč stylistka nedává dlouhá prodloužení na každou řasu?",
      a: "Rostoucí řasy jsou ještě krátké a jemné a dlouhé těžké prodloužení zatím neunesou. Stylistka pro ně volí lehká prodloužení, aby se přírodní řasy netáhly dolů.",
    },
  ],
  related: ["noi-mi-co-hai-mi-that", "dam-mi-mong-dung-hen", "rua-mi-noi-tai-nha", "mi-classic-hieu-dung"],
};

export default article;

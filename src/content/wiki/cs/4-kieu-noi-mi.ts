import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/4-kieu-noi-mi/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "druhy-prodlouzeni-ras",
  lesson: "4-kieu-noi-mi",
  category: "tips",
  title: "Druhy prodloužení řas: čím se liší klasika, hybrid, volume a mega a jak si vybrat",
  metaTitle: "Druhy prodloužení řas: klasika, hybrid, volume, mega",
  metaDescription:
    "Čtyři druhy prodloužení řas na jedné tváři: jak husté jsou klasika, hybrid, volume a mega, kolik řas je ve vějířku, komu se hodí a proč rozhodují vaše řasy.",
  keyword: "druhy prodloužení řas",
  keywords: ["klasické řasy nebo volume", "jaké prodloužení řas si vybrat", "prodloužení řas poprvé", "nejpřirozenější prodloužení řas", "hybridní řasy pro koho jsou", "mega volume řasy na svatbu"],
  excerpt: "Klasika, hybrid, volume nebo mega: čtyři druhy prodloužení řas vedle sebe na stejné tváři, abyste viděli, jak je který hustý a který se hodí vám.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tu-van-chon-kieu-noi-mi-voi-anh-mau"),
    alt: "Usměvavá blondýnka v krémovém křesle ukazuje na fotografii očí na tabletu, který drží řasová stylistka při konzultaci",
  },
  takeaways: [
    "**Klasika** přilepí jedno prodloužení na jednu přírodní řasu: vypadá přirozeně jako vrstva řasenky, hodí se do práce i na první sadu.",
    "**Hybrid** míchá klasické jednotlivé řasy s malými objemovými vějířky: střední hustota s hloubkou a poznají to jen ti, kdo se dívají zblízka.",
    "**Volume** dává každé přírodní řase vějířek ze 3–6 ultra jemných řas; **mega** používá vějířky z 8–16 řas pro hluboce černou linku.",
    "Každý styl vypadá dobře a drží, jen když odpovídá vašim přírodním řasám. Jemné nebo řídké řasy by měly začít lehčí variantou.",
    "Nevíte si rady? Nechte stylistku prohlédnout vaše přírodní řasy dřív, než se rozhodnete, a nevybírejte jen podle fotky z internetu.",
  ],
  intro: [
    "Druhy prodloužení řas, které najdete v nabídce salonu, mají obvykle čtyři názvy: klasika, hybrid, volume a mega volume. Na stejné tváři dávají čtyři velmi odlišné vzhledy, od řas, které vypadají jako s pečlivě nanesenou řasenkou, až po hustou černou linku na večírek. Hlavní rozdíl je v tom, zda každá přírodní řasa nese jedno prodloužení, nebo vějířek z několika ultra jemných řas.",
    "Tento článek vychází z lekce „4 styly řas: klasika, hybrid, volume a mega na stejné tváři“ z kurzu Moja Beauty v VaraaAi Academy, krátkých videí pro zákaznice salonu Moja Beauty v Helsinkách. Na konci budete vědět, jak hustý je který styl, k jaké příležitosti se hodí a jak stylistce říct, co chcete, ještě než si lehnete na lehátko.",
  ],
  sections: [
    {
      id: "ctyri-druhy-prodlouzeni-ras-vedle-sebe",
      title: "Čtyři druhy prodloužení řas vedle sebe",
      blocks: [
        { p: "Rozdíl je nejlépe vidět na jedné osobě se čtyřmi sadami. Obličej, světlo i make-up zůstávají stejné, mění se jen řasy. Tabulka shrnuje, co si zapamatovat." },
        {
          table: {
            head: ["Styl", "Každá přírodní řasa nese", "Jak vypadá"],
            rows: [
              ["Klasika", "Jedno prodloužení", "Přirozeně, každá řasa zvlášť"],
              ["Hybrid", "Jednu řasu nebo malý vějířek, střídavě", "Střední hustota s hloubkou"],
              ["Volume", "Vějířek ze 3–6 ultra jemných řas", "Plné, tmavé a měkké"],
              ["Mega volume", "Vějířek z 8–16 ultra jemných řas", "Hluboce černé, velmi výrazné"],
            ],
          },
        },
        { p: "Ať je ve vějířku kolik řas chce, je vždy přilepený na **právě jednu přírodní řasu**. Žádný styl neobaluje jedním vějířkem dvě nebo tři přírodní řasy najednou. Pokud se to stane, řasy se slepí a při růstu se navzájem tahají." },
      ],
    },
    {
      id: "klasika-prirozene-jako-vrstva-rasenky",
      title: "Klasika: přirozeně jako vrstva řasenky",
      blocks: [
        { p: "Klasické prodloužení řas připevní právě jedno prodloužení na jednu přírodní řasu. Řasy jsou delší a tmavší, každá zvlášť, podobně jako po pečlivě nanesené řasence. Je to styl pro každodenní práci a bezpečná volba pro první sadu." },
        { img: { src: img("kieu-noi-mi-classic-tu-nhien-nhu-chuot-mascara"), alt: "Detail blondýnky, která se dívá lehce dolů, s jemnou klasickou sadou oddělených řas, jako by měla čerstvě nanesenou řasenku", caption: "Klasika: jedno prodloužení na jednu přírodní řasu, jako řasenka." } },
        { p: "Protože každá přírodní řasa nese jen jedno prodloužení, hustota klasické sady závisí na tom, kolik přírodních řas máte. Z řídkých přírodních řas vznikne řídká klasika, a právě tehdy mnoho lidí přechází na hybrid. Jak se na styl dívá stylistka, najdete v článku [co jsou klasické řasy](lesson:mi-classic-hieu-dung)." },
      ],
    },
    {
      id: "hybrid-stredni-hustota-ktera-vypada-jako-prodlouzeni-az-zbli",
      title: "Hybrid: střední hustota, která vypadá jako prodloužení až zblízka",
      blocks: [
        { p: "Hybrid kombinuje klasické jednotlivé řasy s malými objemovými vějířky, které se vkládají mezi ně. Jednotlivé řasy dávají kresbu a malé vějířky vyplňují mezery, takže linka řas je hustší než u klasiky, ale zůstává měkká a plastická. Kdo před vámi stojí, musí se podívat zblízka, aby poznal, že jde o prodloužení." },
        { img: { src: img("kieu-noi-mi-hybrid-day-vua-co-chieu-sau"), alt: "Stejná blondýnka s perlovými náušnicemi, otočená lehce bokem, se středně hustou, mírně strukturovanou hybridní sadou", caption: "Hybrid: hustší než klasika, a přesto přirozený." } },
        { p: "Tento styl se často hodí lidem, jejichž přírodní řasy jsou řídké nebo rostou nerovnoměrně, a těm, kdo jsou zvyklí na klasiku a chtějí o trochu víc bez přechodu na volume. Stylistka vybírá pro každou přírodní řasu jednu řasu nebo malý vějířek podle její síly: silné řasy unesou vějířek, jemné jednu řasu." },
        { img: { src: img("mi-hybrid-nhin-nghieng-soi-don-va-chum-nho"), alt: "Zavřené oko klientky z boku, hybridní linka řas, ve které jsou vidět ostré jednotlivé řasy mezi jemnými malými vějířky", caption: "Z boku je vidět, jak se střídají jednotlivé řasy a malé vějířky." } },
      ],
    },
    {
      id: "volume-a-mega-volume-huste-tmave-a-vyrazne",
      title: "Volume a mega volume: husté, tmavé a výrazné",
      blocks: [
        { h3: "Volume" },
        { p: "U volume nese každá přírodní řasa vějířek ze tří až šesti ultra jemných řas. Výsledek je plný, tmavý a měkký a oči vypadají tak zvýrazněné, že mnoho lidí přestane používat oční linky. Objemové řasy jsou mnohem jemnější než klasické, takže vějířek z několika řas může vážit přibližně stejně jako jedno silné klasické prodloužení." },
        { img: { src: img("kieu-noi-mi-volume-day-mem"), alt: "Blondýnka s plnou, tmavou a měkkou sadou volume, s očima mírně sklopenýma, ve studiu s fialovými závěsy", caption: "Volume: plné a měkké, zvýrazněné oči bez linky." } },
        { img: { src: img("lop-mi-volume-day-deu-nhin-gan"), alt: "Detail zavřeného oka klientky na bílé podložce, linka objemových řas stejnoměrně hustá a tmavá od vnitřního po vnější koutek" } },
        { h3: "Mega volume" },
        { p: "Mega volume jde o krok dál: každý vějířek má osm až šestnáct ultra jemných řas. Linka řas je hluboce černá a velmi výrazná, vhodná na večírky a focení. Čím více řas ve vějířku, tím jemnější musí být a tím užší je jeho základna, proto tento styl vyžaduje velmi zkušenou stylistku a silné přírodní řasy." },
        { img: { src: img("kieu-noi-mi-mega-volume-dam-noi-bat"), alt: "Blondýnka dívající se přímo před sebe s hluboce černou sadou mega volume, která dává velmi výraznou linku řas", caption: "Mega volume: hluboce černá linka na večírky a fotky." } },
        { img: { src: img("bo-mi-mega-volume-nhin-gan-tren-mat-nham"), alt: "Detail husté černé linky řas mega volume na zavřeném oku klientky, spodní řasy zakryté bílou podložkou" } },
      ],
    },
    {
      id: "jake-prodlouzeni-ras-si-vybrat-podle-prilezitosti-a-podle-va",
      title: "Jaké prodloužení řas si vybrat? Podle příležitosti a podle vašich přírodních řas",
      blocks: [
        { p: "Lekce to shrnuje jednou větou: klasika pro přirozený vzhled, hybrid pro lehce hustší řasy, volume pro dramatický efekt a mega na večírky. To je výběr podle příležitosti. Je tu ještě druhá věc, na kterou se stylistka dívá vždy: kolik unesou vaše přírodní řasy." },
        {
          table: {
            head: ["Chcete", "Obvyklý styl"],
            rows: [
              ["Do práce, jako byste žádné neměli", "Klasika"],
              ["První sadu", "Klasika, nebo hybrid, pokud jsou řasy řídké"],
              ["Trochu hustší, a přesto měkké", "Hybrid"],
              ["Zvýrazněné oči bez očních linek", "Volume"],
              ["Večírek, svatbu, focení", "Mega volume"],
            ],
          },
        },
        { p: "To, kolik unese přírodní řasa, se nemění. Dlouhé a silné řasy snesou vějířky s větším počtem řas. Jemné, krátké nebo řídké řasy, nebo řasy, mezi nimiž je mnoho mladých, potřebují vějířky s menším počtem jemnějších a kratších řas. Příliš těžká sada táhne přírodní řasu dolů, kořínek je namáhaný a řasa může předčasně vypadnout. Podrobně to vysvětluje článek [škodí prodloužení řas přírodním řasám](lesson:noi-mi-co-hai-mi-that)." },
        { note: "Přinést do salonu fotku, podle které se chcete řídit, je dobrý nápad, ale nechte stylistku upřímně říct, zda se hodí k vašim očím a přírodním řasám. Pečlivá stylistka vám u slabších řas na první sadu navrhne něco lehčího a při dalších návštěvách bude hustotu přidávat, až si řasy zvyknou.", kind: "tip", title: "Když přinesete fotku, podle které se chcete řídit" },
        { p: "Styl je jen polovina věci. Zakřivení (C, CC, D nebo L) určuje, jak řasy sedí na tvaru vašeho oka; navazuje na to lekce o [zakřivení řas podle tvaru oka](lesson:do-cong-theo-mat)." },
      ],
    },
    {
      id: "kazdy-styl-potrebuje-stejne-doplneni-a-peci",
      title: "Každý styl potřebuje stejné doplnění a péči",
      blocks: [
        { p: "Prodloužení sedí na přírodních řasách, takže když přírodní řasa na konci svého cyklu vypadne, odejde s ní i prodloužení. U všech čtyř stylů se doplnění obvykle vyplatí po dvou až třech týdnech. U mega stylistky při konzultaci zpravidla zdůrazňují, že sada potřebuje pravidelné doplňování: jak přírodní řasy vyrůstají, těžké vějířky se snadno překroutí a vyrostlé se při doplnění odstraňují." },
        { p: "Doma je péče u všech stylů stejná: netřete si oči, netrhejte si řasy, vyhýbejte se mastným přípravkům v okolí očí a každý den řasy jemně pročesávejte kartáčkem. Podrobnosti najdete v článku [péče o řasy po prodloužení nebo lash liftingu](lesson:cham-soc-sau-lam-mi)." },
        { p: "Pokud jste v Helsinkách a chcete, aby se vám na řasy někdo podíval osobně, obraťte se na Moja Beauty; termíny se rezervují na VaraaAi přes [rezervační stránku salonu Moja Beauty](/b/moja-beauty). Vyberete službu, vyberete čas a máte hotovo." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaký je rozdíl mezi klasickými a volume řasami?",
      a: "Klasika připevní jedno prodloužení na jednu přírodní řasu, takže vypadá přirozeně jako vrstva řasenky. Volume připevní na každou přírodní řasu vějířek ze tří až šesti ultra jemných řas, takže výsledek je mnohem hustší, tmavší a měkčí.",
    },
    {
      q: "Jaké prodloužení řas si vybrat na první sadu?",
      a: "Klasika je bezpečná volba pro první sadu, protože vypadá přirozeně a je lehká. Pokud jsou vaše přírodní řasy řídké nebo nerovnoměrné, může stylistka doporučit hybrid, aby linka řas vypadala hustší a zůstala měkká.",
    },
    {
      q: "Co jsou hybridní řasy?",
      a: "Hybrid míchá na jednom oku klasické jednotlivé řasy s malými objemovými vějířky. Každá přírodní řasa nese pořád jen jednu věc, buď jedno prodloužení, nebo jeden malý vějířek, a linka řas má střední hustotu s hloubkou.",
    },
    {
      q: "Jsou mega volume řasy těžké a škodí řasám?",
      a: "Mega používá vějířky z osmi až šestnácti velmi jemných řas, takže se hodí jen na dlouhé a silné přírodní řasy. Na jemných nebo řídkých řasách může příliš těžký vějířek táhnout přírodní řasu dolů a způsobit její předčasný výpadek, proto stylistky často dělají lehčí verzi.",
    },
    {
      q: "Které prodloužení řas vypadá nejpřirozeněji?",
      a: "Nejpřirozeněji vypadá klasika, protože každá přírodní řasa nese jen jedno prodloužení a řasy zůstávají oddělené. Hned za ní je hybrid: o něco hustší, ale musí se člověk podívat zblízka, aby poznal, že jde o prodloužení.",
    },
    {
      q: "Jak často je potřeba prodloužení řas doplňovat?",
      a: "Obvykle každé dva až tři týdny, ať nosíte kterýkoli ze čtyř stylů. Do té doby část prodloužení vypadne spolu s přírodními řasami a začnou se objevovat mezery.",
    },
  ],
  related: ["do-cong-theo-mat", "noi-mi-vs-uon-mi", "noi-mi-co-hai-mi-that", "mi-volume-hieu-dung"],
};

export default article;

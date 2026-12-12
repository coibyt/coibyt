import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-hybrid-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-jsou-hybridni-rasy",
  lesson: "mi-hybrid-hieu-dung",
  category: "lash",
  title: "Co jsou hybridní řasy? Jak se liší od klasiky a objemu, komu sedí a kolik vějířků míchat",
  metaTitle: "Co jsou hybridní řasy? Klasika, objem a hybrid",
  metaDescription:
    "Hybridní řasy kombinují na jednom oku klasické singly a objemové vějířky. Spiky vzhled, komu sedí, podíl vějířků 30–50 % jako výchozí bod, mezery a doplnění.",
  keyword: "co jsou hybridní řasy",
  keywords: [
    "hybridní řasy",
    "hybridní řasy pro koho",
    "poměr singlů a vějířků u hybridních řas",
    "spiky hybridní řasy",
    "prodloužení řas na řídké řasy",
    "jak dlouho vydrží hybridní řasy",
    "hybridní řasy nebo objemové",
  ],
  excerpt: "Hybrid míchá na jednom oku singly s vějířky pro načechranou, plastickou linii řas. Článek vysvětluje, komu sedí, jak míchat podle přírodních řas a kterým chybám se vyhnout.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-mi-chuan-bi-hai-vi-mi-classic-va-volume-cho-bo-hybrid"),
    alt: "Stylistka řas s vlasy v drdolu a v černých rukavicích sedí u bílého kamenného stolu s pinzetou v ruce, před ní dvě světle růžové paletky s řasami vedle sebe",
  },
  takeaways: [
    "Hybridní řasy kombinují **klasické singly a objemové vějířky na jednom oku**; každá přírodní řasa přitom nese jen jedno z toho.",
    "Vzhled je plastický a lehce načechraný, odborně se mu často říká spiky: plnější než klasika, měkčí a přirozenější než plný objem.",
    "Singl nebo vějířek volte podle **síly každé přírodní řasy**: silné řasy unesou lehký vějířek, jemné singl a příliš slabé baby řasy zůstanou bez řasy.",
    "Půl na půl, nebo vějířky přibližně v **30–50 %**, je výchozí bod, ne pravidlo.",
    "Rozložte vějířky i singly rovnoměrně po celé linii řas; vějířky nahromaděné na jednom místě vypadají kusově.",
  ],
  intro: [
    "Co jsou hybridní řasy? Je to smíšená technika: na stejném oku nese část přírodních řas singl jako u klasiky a jiná část vějířek jako u objemu. Výsledná linie je plnější než klasika, ale ne tak hustá jako objem, zřetelné řasy vynikají mezi měkkými vějířky. Mnoho klientek volí hybrid jako přechodný krok, když jim klasika začíná připadat řídká.",
    "Článek vychází z lekce VaraaAi Academy „Hybridní řasy: pochopte je pro přirozeně plastický vzhled“ z kurzu Řasy. Zjistíte, komu hybrid sedí, jak rozhodnout, která přírodní řasa dostane vějířek a která singl, a proč dokonale pravidelný rytmus míchání může klientce řasy ještě prořídnout.",
  ],
  sections: [
    {
      id: "co-jsou-hybridni-rasy",
      title: "Co jsou hybridní řasy",
      blocks: [
        { p: "Hybrid znamená mix. Stylistka využije obě věci, které už umí: singl z [klasiky](lesson:mi-classic-hieu-dung) a malý vějířek z několika velmi jemných řas z [objemu](lesson:mi-volume-hieu-dung). Tady singl, tam vějířek." },
        { img: { src: img("soi-don-classic-va-fan-volume-trong-noi-mi-hybrid"), alt: "Na světle růžové paletce leží vlevo tlustý černý singl a vpravo vějířek z pěti velmi jemných řas se společným spodkem", caption: "Dvě věci, které se u hybridu míchají: klasický singl a objemový vějířek." } },
        { note: "Každá přírodní řasa nese právě jednu věc: buď singl, nebo vějířek. Nikdy obojí a nikdy jeden vějířek obtočený kolem dvou sousedních přírodních řas.", kind: "warn", title: "Co se nikdy nemění" },
        { img: { src: img("bo-mi-hybrid-hoan-thien-soi-don-xen-fan"), alt: "Detailní záběr zavřeného oka s hotovou hybridní sadou, zřetelné černé singly vystupují jako špičky mezi měkkými vějířky", caption: "Hotová hybridní sada: zřetelné singly mezi měkkými vějířky." } },
      ],
    },
    {
      id: "hybridni-klasicke-a-objemove-rasy",
      title: "Hybridní, klasické a objemové řasy",
      blocks: [
        { p: "V hybridní sadě jsou singly silnější a lesklé černé, vynikají jako jednotlivé řasy jako malé špičky. Jemné vějířky vyplňují prostory mezi nimi a dávají linii řas plnost a měkkost. V oboru se tomuto vzhledu často říká spiky." },
        {
          table: {
            head: ["Technika", "Každá přírodní řasa nese", "Vzhled"],
            rows: [
              ["Klasika", "Jednu řasu", "Přirozený a oddělený vzhled jako po řasence"],
              ["Hybrid", "Jeden singl, nebo jeden vějířek podle síly řasy", "Plastický, lehce načechraný; plnější než klasika, měkčí a přirozenější než plný objem"],
              ["Objem", "Jeden vějířek z několika velmi jemných řas", "Plná, měkká, hustá tmavá linie řas"],
            ],
          },
        },
        { img: { src: img("khach-voi-bo-mi-hybrid-toi-tu-nhien"), alt: "Detailní portrét blond klientky s otevřenýma očima a hybridní sadou, linie řas plnější než po řasence, několik zřetelných řas vyniká mezi měkčími", caption: "Hybrid s otevřenýma očima: plný, ale stále lehký, ne souvislý." } },
      ],
    },
    {
      id: "pro-koho-jsou-hybridni-rasy",
      title: "Pro koho jsou hybridní řasy",
      blocks: [
        { p: "Hybrid se často doporučuje dvěma skupinám klientek." },
        { p: "První skupinou jsou klientky s řídkými přírodními řasami, s mezerami nebo s nerovnoměrnými řasami, které jsou na některých místech husté a jinde řídké. Jemné vějířky na silných řasách kolem mezery udělají linii řas plnou, aniž by slabé řasy musely nést zátěž." },
        { img: { src: img("mi-that-thua-khong-deu-co-khoang-trong"), alt: "Detailní záběr zavřeného oka před prodloužením, nerovnoměrná linie přírodních řas s několika dlouhými silnými řasami, mnoha krátkými baby řasami a mezerami", caption: "Nerovnoměrné přírodní řasy s mezerami: případ, který hybrid zvládne dobře." } },
        { p: "Druhou skupinou jsou klientky zvyklé na klasiku, které chtějí o něco víc plnosti, ale na objem ještě nejsou připravené. Mnoho klientek přejde z klasiky na hybrid a teprve později na objem." },
      ],
    },
    {
      id: "singl-nebo-vejirek-rozhoduje-sila-prirodni-rasy",
      title: "Singl, nebo vějířek: rozhoduje síla přírodní řasy",
      blocks: [
        { p: "To je nejdůležitější bod hybridu. Singly a vějířky se nevolí podle pevného vzoru, ale řasu po řase." },
        {
          table: {
            head: ["Přírodní řasa", "Co na ni patří"],
            rows: [
              ["Silná, dlouhá a tlustá", "Unese lehký vějířek"],
              ["Jemná, krátká nebo nová baby řasa", "Velmi jemný a velmi krátký singl"],
              ["Příliš slabá baby řasa", "Zůstane bez řasy do dalšího doplnění"],
            ],
          },
        },
        { h3: "Poměr singlů a vějířků u hybridních řas: výchozí bod, ne pravidlo" },
        { p: "Často se říká zhruba půl singlů a půl vějířků. Někdo uvádí, že vějířky tvoří přibližně 30–50 %. Berte to jako výchozí bod. Klientka s mnoha silnými řasami může unést víc vějířků. Klientka se slabými řasami potřebuje víc lehkých singlů. Nejlepší číslo je to, které její přírodní řasy unesou." },
        { h3: "Chyba začátečníků: strnulý rytmus" },
        { p: "Singl, vějířek, singl, vějířek, dokonale pravidelně. Vypadá to úhledně, ale rytmus se na přírodní řasy nedívá. Slabá baby řasa nakonec nese vějířek, zatímco silná řasa vedle ní jen singl. Po několika týdnech tyto slabé řasy předčasně vypadnou a linie řas prořídne přesně tam, kde už klientka řídké řasy měla." },
        { note: "Pravidelný rytmus je dobrý, ale musí se řídit přírodními řasami. Mezera se zakrývá vějířky na silných řasách kolem ní, ne vějířkem na baby řase přímo v mezeře.", kind: "tip", title: "Správný způsob uvažování" },
      ],
    },
    {
      id: "plasticky-vzhled-hybridu-a-rovnomerne-rozlozeni",
      title: "Plastický vzhled hybridu a rovnoměrné rozložení",
      blocks: [
        { p: "Část plasticity vychází z toho, jak se mísí délky singlů a vějířků. Existují dva způsoby a oba jsou správné:" },
        {
          table: {
            head: ["Mix délek", "Jak linie řas vypadá"],
            rows: [
              ["Singly o něco delší než vějířky", "Singly vyčnívají nad vějířky jako zřetelné špičky; ostřejší a odvážnější vzhled"],
              ["Singly stejně dlouhé jako vějířky nebo kratší", "Vějířky jsou nahoře, linie řas je měkčí a načechranější; singly pod nimi dodávají hloubku"],
            ],
          },
        },
        { img: { src: img("mi-hybrid-nhin-nghieng-soi-don-dai-hon-fan"), alt: "Zavřené oko klientky z boku od spánku, špičky singlů vystupují nad měkkými vějířky a dávají obrysu lehce špičatý tvar", caption: "Pohled z boku: singly o něco delší než vějířky dávají ostřejší okraj." } },
        { p: "Co zvolíte, závisí na vzhledu domluveném s klientkou. Rozdíl nechte malý. Při příliš velkém rozdílu vypadá linie řas neupraveně a nedbale." },
        { p: "Vějířky a singly se musí rozložit rovnoměrně po celé linii řas. Pokud jsou všechny vějířky nahromaděné na jednom místě a jinde je jen pár singlů, vypadá linie řas kusově: na jednom místě tmavá a těžká, na jiném řídká. Abyste tomu předešli, pracujte zónu po zóně, po každé zóně ustupte a podívejte se na celek a porovnejte obě oči." },
        { img: { src: img("loi-fan-don-vao-giua-mat-hang-mi-loang-lo"), alt: "Detailní záběr zavřeného oka s hustou tmavou skvrnou vějířků nahromaděných uprostřed linie řas, v obou koutcích jen krátké řídké přírodní řasy", caption: "Ilustrace chyby: vějířky nahromaděné uprostřed oka, řídké koutky. Linie řas vypadá kusově." } },
      ],
    },
    {
      id: "bezpecnost-a-doplneni-hybridu",
      title: "Bezpečnost a doplnění hybridu",
      blocks: [
        { p: "Bezpečnostní pravidla jsou úplně stejná jako u klasiky a objemu:" },
        {
          ul: [
            "Každý singl nebo vějířek patří na právě jednu čistě oddělenou přírodní řasu.",
            "Žádné slepené řasy.",
            "Asi 0,5–1 mm od kůže víčka, nikdy se jí nedotýkat.",
            "Velmi malá kapka lepidla.",
          ],
        },
        { p: "U hybridu se ruce neustále střídají mezi singly a vějířky, takže je snadné začít spěchat. Držte ruce pomalé a stabilní." },
        { p: "Přírodní řasy vypadávají podle svého životního cyklu, proto klientky chodí na doplnění, obvykle po 2–3 týdnech. Při doplnění neopakujte prostě to, co jste udělali minule: přečtěte přírodní řasy znovu. Baby řasa, kterou jste nechali bez řasy nebo jí dali jemný singl, může být nyní dost silná na vějířek. Připomeňte klientce péči o řasy doma jako po klasické sadě. Doplnění má vlastní lekci: [doplnění a odstranění řas](lesson:mi-dam-thao-hieu-dung)." },
      ],
    },
    {
      id: "konzultace-u-hybridu-ukazte-fotografie-a-budte-uprimni",
      title: "Konzultace u hybridu: ukažte fotografie a buďte upřímní",
      blocks: [
        { p: "Před začátkem ukažte klientce fotografie hybridu a vysvětlete, že jde o načechraný, plastický vzhled, ne o souvislou tmavou linii řas jako u objemu. Pokud má řídké řasy, jemně jí řekněte, že tentokrát použijete víc singlů, aby její přírodní řasy zůstaly zdravé. Klientka, která to ví předem, není překvapená, když otevře oči." },
        { p: "Ve VaraaAi zapište zvolený vzhled do [profilu klientky](lesson:khach-hang): singly delší nebo kratší než vějířky a zhruba kolik vějířků. Při příštím doplnění si sada zachová stejný styl, i když ji bude dělat jiná stylistka. Hybridní sada a doplnění hybridu také nejlépe fungují jako dvě samostatné [služby](lesson:dich-vu), aby klientky rezervovaly přesně to, co potřebují." },
        { p: "Praktická práce, od posouzení přírodních řas po zónách až po porovnání obou očí, je v praktickém článku [jak na hybridní řasy](lesson:mi-hybrid)." },
        { note: "Mix, délky a počty řas ve vějířku v tomto článku jsou obecné odborné rady, ne přesné údaje: vždy se rozhodujte podle přírodních řas klientky a zkontrolujte tabulku výrobce řas a pokyny výrobce lepidla. Pravidla pro kosmetické služby a produkty se v jednotlivých zemích liší. Tento článek je školicí pomůcka, ne povolení.", kind: "info", title: "Poznámka" },
      ],
    },
  ],
  faq: [
    {
      q: "Jaký je rozdíl mezi hybridními, klasickými a objemovými řasami?",
      a: "Klasika dává na každou přírodní řasu jednu řasu, objem vějířek z několika velmi jemných řas. Hybrid míchá obojí na jednom oku, takže je linie řas plnější než u klasiky, ale měkčí a přirozenější než u plného objemu. Každá přírodní řasa přitom stále nese jen jednu věc.",
    },
    {
      q: "Pro koho jsou hybridní řasy?",
      a: "Hodí se klientkám s řídkými, mezerovitými nebo nerovnoměrnými přírodními řasami, protože vějířky na silných řasách kolem mezery udělají linii řas plnější. Hodí se také klientkám zvyklým na klasiku, které chtějí o něco víc plnosti, ale na objem ještě nejsou připravené.",
    },
    {
      q: "Jaký je poměr singlů a vějířků u hybridních řas?",
      a: "Obvykle se uvádí zhruba půl na půl, nebo vějířky přibližně v 30–50 %. To je jen výchozí bod. Silné přírodní řasy unesou víc vějířků, slabé potřebují víc jemných singlů.",
    },
    {
      q: "Může mít jedna přírodní řasa singl i vějířek současně?",
      a: "Ne. Každá přírodní řasa nese jen jednu věc, buď singl, nebo vějířek, a před lepením se odděluje. Hybrid míchá oba styly jen napříč jedním okem.",
    },
    {
      q: "Co jsou spiky hybridní řasy?",
      a: "Je to plastický vzhled hybridu: zřetelné černé singly stojí jako malé špičky mezi měkkými vějířky. Když jsou singly zvoleny o něco delší než vějířky, špičky jsou výraznější a linie řas vypadá ostřeji.",
    },
    {
      q: "Jak dlouho vydrží hybridní řasy do doplnění?",
      a: "Klientky se obvykle vracejí po 2–3 týdnech, protože přírodní řasy vypadávají podle svého cyklu a prodloužení s nimi. Při doplnění stylistka přečte přírodní řasy znovu: baby řasa, kterou minule nechala bez řasy, může být nyní dost silná na singl nebo vějířek.",
    },
  ],
  related: ["mi-hybrid", "mi-volume-hieu-dung", "mi-classic-hieu-dung", "mi-mapping-hieu-dung"],
};

export default article;

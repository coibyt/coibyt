import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-mapping/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-udelat-lash-mapping",
  lesson: "mi-mapping",
  category: "lash",
  title: "Jak udělat lash mapping: 11 kroků od měření přírodních řas po kotevní řasy",
  metaTitle: "Jak udělat lash mapping: mapa řas v 11 krocích",
  metaDescription:
    "Lash mapping krok za krokem: změřte přírodní řasy, nakreslete pět zón na podložku, zapište délku a zatočení, zrcadlete oko, nalepte kotevní řasy.",
  keyword: "jak udělat lash mapping",
  keywords: [
    "mapa řas",
    "lash mapping pro začátečníky",
    "lash mapping cat eye",
    "lash mapping zóny",
    "co jsou kotevní řasy",
    "jak změřit přírodní řasy",
    "lash mapping samolepky",
  ],
  excerpt: "Nakreslete mapu řas a pak se jí držte: změřte přírodní řasy, rozdělte podložku na pět zón, zapište délku a zatočení, nalepte kotevní řasy, doplňte zbytek a porovnejte obě oči.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-mi-lam-theo-ban-do-mi-cho-khach-trong-studio"),
    alt: "Stylistka řas sedí u hlavy lehátka v elegantním studiu a sklání se nad ležící klientkou, za ní stojí zrcadlo ve zlatém rámu a obloukovitá lampa",
  },
  takeaways: [
    "Mapa řas se kreslí **na podložku pod oko**: pár krátkých čar rozdělí linii řas na pět zón a pod každou čáru se napíše délka a zatočení.",
    "Přírodní řasy měřte **při pohledu přímo shora**, nikdy ne z boku. Jejich délka a síla jsou hranicí mapy.",
    "Druhé oko dostane zrcadlový obraz mapy a jeho přírodní řasy **změříte znovu**, místo abyste opisovali čísla.",
    "Nejdřív nalepte **kotevní řasy**, několik v každé zóně, abyste viděli tvar stylu, dokud se dá snadno opravit.",
    "Délky mezi zónami plynule přecházejí, ne po schodech. Na konci mapu zapište pro další doplnění.",
  ],
  intro: [
    "Jak udělat lash mapping? Práce má dvě poloviny: nejdřív myslet na podložce pod okem a potom nalepit přesně to, co jste si zapsali. Mapa rozdělí linii řas na zóny a předem určí délku a zatočení každé z nich. Díky ní vyjdou obě oči vyrovnané a styl odpovídá tomu, co jste s klientkou domluvili.",
    "Článek vychází z lekce VaraaAi Academy „Lash mapping: kreslení mapy řas krok za krokem“ z kurzu Řasy. Příklad je jemný cat eye pro klientku s mandlovýma očima. Délky jsou jen příklad pro jednu klientku: skutečná mapa vždy závisí na očích a přírodních řasách člověka, který před vámi leží.",
  ],
  sections: [
    {
      id: "k-cemu-je-mapa-ras",
      title: "K čemu je mapa řas",
      blocks: [
        { p: "Mapa je připomínka přímo vedle linie řas. Při práci si nemusíte pamatovat, kolik milimetrů zabírá která zóna, ani hádat, co jste udělali na druhém oku. Všechno je napsáno na podložce." },
        { p: "Tento článek je o přemýšlení před lepením. Lepení jednotlivých řas, od oddělení po vzdálenost od víčka, zůstává přesně jako v praktickém článku [jak na klasické prodloužení řas](lesson:mi-classic). Který styl sedí ke kterému tvaru očí a jak se liší zatočení J, B, C, CC, D a L, vysvětluje teoretický článek [Co je lash mapping](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "priklad-mapy-ras-pro-jemny-cat-eye",
      title: "Příklad mapy řas pro jemný cat eye",
      blocks: [
        { p: "Toto je mapa z videa k lekci, pro klientku s mandlovýma očima." },
        {
          table: {
            head: ["Zóna", "Délka (příklad)", "Zatočení (příklad)"],
            rows: [
              ["1, vnitřní koutek", "8 mm", "C"],
              ["2", "9 mm", "C"],
              ["3", "10 mm", "C"],
              ["4", "11 mm", "C"],
              ["5, vnější koutek", "12 mm", "C"],
            ],
          },
        },
        { img: { src: img("bo-mi-kieu-mat-meo-nhe-dai-dan-ve-duoi-mat"), alt: "Detailní záběr zavřeného oka s hotovou klasickou sadou jemný cat eye, řasy jsou krátké ve vnitřním koutku a směrem k vnějšímu rovnoměrně delší", caption: "Výsledek ukázkové mapy: délka roste od vnitřního k vnějšímu koutku, bez schodů." } },
        { note: "Tato čísla jsou jen příklad pro jednu klientku. Délka v žádné zóně nesmí přesáhnout to, co unesou přírodní řasy, které jste změřili: kde jsou řasy slabé, bude ta zóna kratší a lehčí, jakkoli dobře mapa vypadá.", kind: "warn", title: "Čísla neopisujte" },
        { p: "Dvě časté varianty: u stylu doll je nejdelší bod přesně na čáře označující zornici. U stylu fox eye můžete pro vnější zónu zapsat i silnější zatočení, například přechod z C na D, aby byl vnější koutek zvednutý." },
      ],
    },
    {
      id: "dva-orientacni-body-k-zapamatovani-a-uhel-mereni",
      title: "Dva orientační body k zapamatování a úhel měření",
      blocks: [
        { p: "Dokud klientka ještě sedí s otevřenýma očima a dívá se přímo před sebe, zapamatujte si dva orientační body: **polohu zornice** a **nejvyšší bod obočí**. Až bude ležet se zavřenýma očima, už je neuvidíte, a přitom je potřebujete k umístění nejdelšího bodu stylu." },
        { p: "Při měření i kreslení se dívejte na oko přímo shora. Pohled z boku zkreslí délky i polohu zón, mapa je od začátku špatně a obě oči se nebudou shodovat." },
        { note: "Použijte jemné, netoxické pero bezpečné pro kůži. Hrot se dotýká jen podložky, nikdy řas a nikdy oka. Podložka musí být opravdu rovná a úhledná, protože je to papír, na který kreslíte.", kind: "warn", title: "Pero se dotýká jen podložky" },
      ],
    },
    {
      id: "co-jsou-kotevni-rasy-a-proc-se-lepi-prvni",
      title: "Co jsou kotevní řasy a proč se lepí první",
      blocks: [
        { p: "Kotevní řasy jsou několik prodloužení, která se nalepí jako první v každé zóně přesně v délce podle mapy. Jsou kostrou celé sady. Když se na ně podíváte, hned uvidíte křivku stylu: stoupá plynule k vnějšímu koutku, nebo je někde zlom?" },
        { p: "Je to také nejsnazší chvíle něco opravit, protože je nalepeno jen pár řas. Některé salony nechají klientku po kotvách na chvilku se posadit a podívat se do zrcadla, až lepidlo zaschne a oči ji nepálí. Pokud to váš salon nedělá, stoupněte si k hlavě lehátka, podívejte se shora a porovnejte obě oči, než začnete doplňovat." },
      ],
    },
    {
      id: "tri-caste-chyby-pri-praci-podle-mapy-ras",
      title: "Tři časté chyby při práci podle mapy řas",
      blocks: [
        {
          table: {
            head: ["Chyba", "Důsledek", "Jak se jí vyhnout"],
            rows: [
              ["Měření a kreslení z boku", "Mapa je od začátku vychýlená a oči se neshodují", "Při měření a kreslení se dívejte přímo shora"],
              ["Beze změny opsaná mapa na druhé oko", "Ignoruje se, že se přírodní řasy na každé straně liší", "Zrcadlete mapu, změřte znovu přírodní řasy na té straně a podle potřeby upravte délky"],
              ["Příliš velký skok v délce mezi zónami", "Linie řas vypadá schodovitě", "Nechte délky plynule přejít tam, kde se dvě zóny setkávají"],
            ],
          },
        },
        { p: "Všem třem chybám předejdete tak, že pracujete pomalu a v každém kroku se pozorně díváte." },
      ],
    },
    {
      id: "zapiste-mapu-pro-dalsi-doplneni",
      title: "Zapište mapu pro další doplnění",
      blocks: [
        { p: "Podložka se na konci návštěvy sundá, takže se mapa musí opsat, než klientka odejde: styl a délka i zatočení každé zóny. Při dalším [doplnění](lesson:mi-dam-thao) ji můžete zopakovat přesně, nebo upravit podle jejích přání." },
        { p: "Ve VaraaAi je pro to určené místo interní poznámky v [profilu klientky](lesson:khach-hang), které vidí jen salon. Ať bude klientku příště obsluhovat kterákoli stylistka, může se řídit stejnou mapou. [Termín](lesson:lich-hen) doplnění objednejte, dokud je ještě v salonu." },
        { note: "Délky v tomto článku (8–12 mm, zatočení C) jsou jen příklad pro jednu klientku; skutečná mapa vždy závisí na očích každé klientky a síle jejích přírodních řas, na tabulce výrobce řas a na pokynech výrobce lepidla. Pravidla pro kosmetické služby a produkty se v jednotlivých zemích liší. Tento článek je školicí pomůcka, ne povolení.", kind: "info", title: "Poznámka" },
      ],
    },
  ],
  howTo: {
    title: "Jak udělat lash mapping a řídit se mapou krok za krokem",
    id: "jak-udelat-lash-mapping-a-ridit-se-mapou-krok-za-krokem",
    after: "k-cemu-je-mapa-ras",
    lead: "Jedenáct kroků v pořadí z videa k lekci. Prvních šest mapu kreslí, posledních pět se jí drží.",
    supplies: [
      "Podložky pod oči, nalepené opravdu rovně a úhledně",
      "Jemné netoxické pero bezpečné pro kůži, nebo tištěné samolepky pro lash mapping",
      "Prodloužená řasa známé délky na porovnání, nebo malé pravítko na řasy",
      "Paletky s řasami v délkách podle mapy a navíc kratší pásek pro baby řasy",
      "Lepidlo, pinzety a jednorázové pomůcky jako v lekci klasiky",
    ],
    steps: [
      {
        name: "Konzultace a domluva na jednom stylu",
        text: "Klientka sedí s otevřenýma očima a dívá se přímo před sebe. Prohlédněte si tvar očí a přírodní řasy, zeptejte se, co si přeje, ukažte jí ukázkové fotografie několika stylů a vysvětlete, který se jí hodí a proč. Zapamatujte si, kde je zornice a nejvyšší bod obočí. Nezačínejte, dokud se ještě nerozhodla.",
        image: { src: img("tu-van-xem-anh-mau-kieu-mi-tren-may-tinh-bang"), alt: "Stylistka řas a klientka sedí na krémové pohovce ve studiu a dívají se na ukázkový styl řas na tabletu, klientka se usmívá a ukazuje na displej" },
      },
      {
        name: "Příprava jako v lekci klasiky",
        text: "Zajistěte klientce pohodlí, očistěte řasy, nalepte podložky pod oči a pročešte řasy. Podložky musí být dokonale rovné a úhledné, protože na ně budete kreslit.",
      },
      {
        name: "Změřte přírodní řasy",
        text: "Podívejte se na oko přímo shora. Ve vnitřním koutku, uprostřed a ve vnějším koutku držte prodloužení známé délky rovnoběžně s přírodní řasou a porovnávejte; někteří stylisté používají malé pravítko na řasy. Zapište si, jak jsou řasy v každé zóně dlouhé a silné: to je hranice vaší mapy.",
        image: { src: img("do-mi-that-bang-mot-soi-mi-noi-da-biet-do-dai"), alt: "Pinzeta v ruce v černé rukavici drží prodloužení rovnoběžně s jednou z přírodních řas klientky, oko je zavřené, aby se porovnala délka" },
      },
      {
        name: "Rozdělte podložku na pět zón",
        text: "Jemným perem nakreslete na podložku pár krátkých čar, které rozdělí linii řas od vnitřního k vnějšímu koutku na pět zón. Fungují i tištěné samolepky pro mapping. Označte také polohu zornice, kterou jste si zapamatovali, když klientka seděla.",
        image: { src: img("ve-vach-chia-nam-vung-tren-mieng-lot-mat"), alt: "Ruka v černé rukavici s jemným švestkově zbarveným perem kreslí krátké čáry na bílou podložku pod zavřeným okem klientky a označuje zóny", caption: "Pero se dotýká jen podložky, daleko od řas i od oka." },
      },
      {
        name: "Zapište délku a zatočení pro každou zónu",
        text: "Napište je těsně pod každou čáru. U jemného cat eye z příkladu: 8, 9, 10, 11 a 12 mm od vnitřního po vnější koutek, všechno se zatočením C. Tam, kde jsou přírodní řasy slabé, napište kratší a lehčí řasu.",
      },
      {
        name: "Zrcadlete mapu na druhé oko",
        text: "Vnitřní koutek je stále zóna jedna a vnější koutek zóna pět. Přírodní řasy na té straně změřte znovu, protože dvě oči jsou málokdy stejné, a podle potřeby upravte délky, aby výsledek vypadal vyrovnaně.",
      },
      {
        name: "Seřaďte pásky v pořadí podle mapy",
        text: "Uspořádejte pásky s řasami v pořadí podle mapy, nejkratší pro vnitřní koutek a pak delší. Připravte si navíc kratší pásek pro baby řasy ve vnitřním koutku. Ruce nemusejí hledat a menší je riziko, že si pletete délky.",
        image: { src: img("xep-vi-mi-theo-thu-tu-ban-do"), alt: "Bílý kamenný tác se zlatým lemem shora, na něm světle růžová paletka s pásky seřazenými od krátkých po dlouhé, jadeitový kámen s kapkou lepidla, dvě pinzety a lahvička lepidla" },
      },
      {
        name: "Nalepte kotevní řasy",
        text: "V každé zóně nejdřív nalepte několik řas přesně v délce podle mapy. Technika je klasická: oddělte jednu přírodní řasu, spodek držte mimo víčko a nikdy ho nepokládejte na kůži. Podle kotev zkontrolujte křivku stylu.",
        image: { src: img("gan-mi-neo-o-tung-vung-theo-so-do"), alt: "Detailní záběr zavřeného oka s několika černými prodlouženími nalepenými v pravidelných rozestupech podél linie přírodních řas, oko spočívá na bílé podložce", caption: "Kotevní řasy: několik rozmístěných v zónách, tolik, aby bylo vidět tvar stylu." },
      },
      {
        name: "Zkontrolujte tvar",
        text: "Pokud váš salon nechá klientku po kotvách se posadit a podívat se do zrcadla, udělejte to, až lepidlo zaschne a oči ji nepálí. Jinak se postavte k hlavě lehátka, podívejte se shora a porovnejte oči. Opravte věci teď, dokud je nalepeno jen pár řas.",
      },
      {
        name: "Doplňte zónu po zóně",
        text: "Zbývající řasy lepte zónu po zóně. Tam, kde se dvě zóny setkávají, nechte délky měnit se postupně, aby linie zůstala měkká a bez schodů. Střídejte zóny jako v lekci klasiky, aby lepidlo mělo čas zatuhnout a nic se nelepilo k sobě.",
      },
      {
        name: "Zkontrolujte symetrii, dokončete a zapište mapu",
        text: "Stoupněte si k hlavě lehátka a podívejte se shora na obě oči najednou: shoduje se vnější délka, nejdelší bod i zatočení na obou stranách? Kde něco chybí, přidejte pár řas a pročešte. Sundejte podložky, dokud má klientka ještě zavřené oči, podejte pokyny k péči jako v lekci klasiky a zapište mapu do jejího profilu.",
        image: { src: img("kiem-tra-can-doi-hai-mat-tu-dau-giuong"), alt: "Klientka ležící na lehátku z pohledu od hlavy lehátka, obě oči zavřené s bílými podložkami, obě hotové linie řas vypadají stejně" },
      },
    ],
  },
  faq: [
    {
      q: "Kolik zón má mapa řas?",
      a: "V této lekci se linie řas dělí na pět zón od vnitřního po vnější koutek několika krátkými čarami nakreslenými na podložku pod oko. Místo toho lze použít tištěné samolepky pro mapping. Délka a zatočení každé zóny se zapíšou pod její čáru.",
    },
    {
      q: "Jakým perem se kreslí mapa řas?",
      a: "Jemným perem, které je netoxické a bezpečné pro kůži. Hrot se dotýká jen podložky pod oko, nikdy řas a nikdy oka.",
    },
    {
      q: "Jaké délky patří do mapy řas pro cat eye?",
      a: "Příklad v lekci je jemný cat eye: 8, 9, 10, 11 a 12 mm od vnitřního po vnější koutek, všechno se zatočením C. Je to jen příklad pro jednu klientku. Délka v žádné zóně nesmí přesáhnout to, co tamní přírodní řasy unesou.",
    },
    {
      q: "Co jsou kotevní řasy?",
      a: "Kotevní řasy jsou několik prodloužení nalepených jako první v každé zóně přesně v délce podle mapy, jako kostra sady. Ukážou, zda je křivka stylu správná, a je to nejsnazší chvíle něco opravit, protože je nalepeno jen pár řas.",
    },
    {
      q: "Můžu mapu řas z jednoho oka opsat na druhé?",
      a: "Ne beze změny. Druhé oko dostane zrcadlový obraz, vnitřní koutek je dál zóna jedna a vnější koutek zóna pět, ale přírodní řasy na té straně změříte znovu a podle potřeby upravíte délky. Cílem je vyrovnaně vypadající výsledek, ne dvě stejné mapy.",
    },
    {
      q: "Proč se přírodní řasy měří shora?",
      a: "Pohled z boku zkreslí délky i polohu zón. Pokud je mapa od začátku špatně, obě oči se nebudou shodovat, ať jsou další kroky provedeny sebepečlivěji.",
    },
  ],
  related: ["mi-mapping-hieu-dung", "mi-classic", "mi-hybrid", "mi-dam-thao"],
};

export default article;

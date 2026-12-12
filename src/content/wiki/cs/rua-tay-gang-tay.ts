import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/rua-tay-gang-tay/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "rukavice-na-manikuru",
  lesson: "rua-tay-gang-tay",
  category: "safety",
  title: "Rukavice na manikúru: nitril, vinyl, nebo latex, kdy je měnit a jak si správně umýt ruce",
  metaTitle: "Rukavice na manikúru: nitril, vinyl, nebo latex?",
  metaDescription:
    "Rukavice na manikúru: nitril, vinyl, nebo latex, kdy je měnit, jak je sundat, jak si umýt a vydezinfikovat ruce a kdy nasadit roušku nebo ochranné brýle.",
  keyword: "rukavice na manikúru",
  keywords: [
    "nitrilové nebo vinylové rukavice",
    "alergie na latexové rukavice",
    "jak si správně umýt ruce",
    "jak správně sundat rukavice",
    "jak dlouho dezinfikovat ruce",
    "respirátor na nehtový prach",
    "ekzém rukou u manikérek",
  ],
  excerpt: "Rukavice nenahrazují mytí rukou. Jak si ruce umýt a vydezinfikovat, jak vybrat a měnit rukavice, jak je bezpečně sundat a jak chránit vlastní kůži.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-dep-deo-gang-tay-nitrile-ben-bon-rua-tay"),
    alt: "Kosmetička v krémovém topu s krátkým rukávem stojí u bílého kamenného umyvadla a natahuje si na ruku černou nitrilovou rukavici",
  },
  takeaways: [
    "**Rukavice nenahrazují mytí rukou.** Rukavice je jen další vrstva přes ruce, které jsou už umyté a vydezinfikované.",
    "Myjte se mýdlem asi 40–60 sekund, důkladně osušte jednorázovou papírovou utěrkou a ruce vydezinfikujte před každou klientkou a před nasazením rukavic.",
    "Ze tří běžných druhů rukavic je **nitril** obvykle nejlepší volba: pevnější než vinyl, odolnější vůči chemikáliím a bez přírodního latexu.",
    "Nový pár pro každou klientku. Měňte ihned, když se rukavice roztrhne, přijde do styku s gelem nebo acetonem nebo se dotkne telefonu, kliky, lampy či vašich vlasů.",
    "Suché popraskané ruce jsou místem, kde alergie začínají: vlažná voda, ruce před nasazením rukavic úplně suché, krém na ruce bez parfemace.",
  ],
  intro: [
    "Rukavice na manikúru se často považují za znamení čistého salonu. Pár nasazený ráno a nošený od klientky ke klientce, při zvedání telefonu, otevírání dveří a braní hotovosti, je ale stejně špinavý jako neumytá ruka. Rukavice pomáhají jen tehdy, když jsou ruce uvnitř čisté a když se vymění ve správnou chvíli.",
    "Tento článek vychází z lekce „Hygiena rukou, rukavice a ochranné pomůcky“ z kurzu Hygiena a bezpečnost ve VaraaAi Academy. Na konci budete vědět, kdy a jak si mýt ruce, jaké rukavice koupit, kdy je měnit a jak je sundat, kdy je potřeba rouška a ochranné brýle a jak udržet kůži vlastních rukou zdravou po mnoho let v oboru.",
  ],
  sections: [
    {
      id: "proc-si-i-v-rukavicich-myjete-ruce",
      title: "Proč si i v rukavicích myjete ruce",
      blocks: [
        { p: "Ruce jsou nástroj, který v této práci používáte nejvíc, a zároveň jedna z hlavních cest, kterými se choroboplodné zárodky přenášejí od jedné klientky ke druhé. Rukavice tuto cestu nepřeruší, pokud ruka uvnitř není čistá nebo pokud se vnější strana rukavice dotkla všeho možného po místnosti." },
        { p: "Je tu ještě jeden důvod, na který myslí málokdo. V rukavici jsou ruce teplé a vlhké, takže se bakterie množí velmi rychle. Ruce musí být čisté dřív, než rukavice nasadíte, a po jejich sundání je znovu umýt nebo vydezinfikovat." },
        { h3: "Kdy si mýt ruce" },
        {
          ul: [
            "Před každou klientkou a po ní.",
            "Před nasazením rukavic a po jejich sundání.",
            "Po použití toalety a po jídle.",
            "Po dotyku s odpadky nebo špinavými nástroji.",
          ],
        },
        { p: "Hygienické pokyny města Helsinky ve Finsku, které lekce používá jako příklad, to říkají jasně: před každým ošetřením a před nasazením rukavic si umyjte ruce mýdlem a pak je vydezinfikujte." },
        { img: { src: img("thao-nhan-dong-ho-truoc-khi-rua-tay"), alt: "Ženská ruka u umyvadla snímá zlatý prsten, hodinky a náramek už leží v malé porcelánové misce na kamenné desce", caption: "Prsteny, hodinky a náramky se odkládají před začátkem práce, ne před každým mytím." } },
        { note: "Před prací odložte prsteny, hodinky a náramky. Pod nimi se skrývají bakterie tam, kam mýdlo a voda nedosáhnou, a prsteny snadno trhají rukavice. Vlastní nehty mějte krátké a čisté. Pokud je nosíte dlouhé nebo zdobené, při každém mytí je pod nimi důkladně vykartáčujte.", kind: "info", title: "Prohlédněte si ruce, než si je umyjete" },
      ],
    },
    {
      id: "nitrilove-vinylove-nebo-latexove-rukavice-ktere-vybrat-do-sa",
      title: "Nitrilové, vinylové, nebo latexové rukavice: které vybrat do salonu",
      blocks: [
        { p: "Tři druhy jednorázových rukavic, na které v salonech narazíte, se liší materiálem a materiál rozhoduje o dvou věcech: jak pravděpodobně vyvolá alergii a jak dobře zadrží chemikálie." },
        { img: { src: img("gang-tay-latex-vinyl-nitrile"), alt: "Tři páry jednorázových rukavic vedle sebe na bílém kameni: krémový latex, průhledný vinyl a černý nitril", caption: "Zleva: latexové, vinylové a nitrilové rukavice." } },
        {
          table: {
            head: ["Druh rukavic", "Silná stránka", "Slabina"],
            rows: [
              ["Latex (přírodní kaučuk)", "Přiléhá těsně", "Může vyvolat alergii u stylistky i klientky, proto ho mnoho salonů přestalo používat"],
              ["Vinyl", "Levný", "Volný, snadno se trhá, špatně chrání před chemikáliemi"],
              ["Nitril", "Pevnější, lepší odolnost vůči chemikáliím, bez přírodního latexu", "Chrání pořád jen krátce"],
            ],
          },
        },
        { p: "Pro nehty, řasy a každou službu, při které se pracuje s chemikáliemi, je nitril obvykle nejlepší volba. I tak ale žádná jednorázová rukavice chemikálie nezadrží navždy. Gel, akrylová tekutina a lepidlo pronikají tenkou rukavicí během několika minut až několika desítek minut, i když není vůbec roztržená. Aceton prochází ještě rychleji." },
        { note: "Rukavice s gelem nebo mokrá od acetonu se vymění hned, nepřetírá se a nenechává na ruce. To, co prosáklo dovnitř, leží na kůži po zbytek návštěvy a takový opakovaný kontakt je cesta k alergii. Jak k ní dochází, vysvětluje lekce [Alergie a chemie](lesson:di-ung-hoa-chat).", kind: "warn", title: "I celá rukavice už může přestat chránit" },
      ],
    },
    {
      id: "kdy-menit-rukavice-a-jak-je-bezpecne-sundat",
      title: "Kdy měnit rukavice a jak je bezpečně sundat",
      blocks: [
        { p: "Základní pravidlo je nový pár pro každou klientku. Navíc se rukavice během služby mění vždy, když:" },
        {
          ul: [
            "se rukavice roztrhne nebo se v ní objeví díra;",
            "se na ni dostane gel, lepidlo nebo akrylová tekutina, nebo zmokne od acetonu;",
            "se ruka v rukavici dotkla čehokoli mimo pracovní plochu: telefonu, kliky, lampy, vlastních vlasů.",
          ],
        },
        { img: { src: img("deo-gang-tay-cam-dien-thoai-la-sai"), alt: "Ruka v černé nitrilové rukavici drží telefon, zatímco druhá ruka stále spočívá na ruce klientky na opěrce", caption: "Příklad, jak to dělat nemáte: rukavice, která se dotkla telefonu, se počítá jako špinavá a před pokračováním se vymění." } },
        { p: "Pokyny z Helsinek uvádějí velmi běžný příklad: když se během ošetření natáhnete a posunete lampu, rukavice vyměníte. Jednorázové rukavice se nikdy neperou ani nestříkají alkoholem, aby se daly použít znovu." },
        { h3: "Jak sundat rukavice, aniž se dotknete špinavé strany" },
        { p: "Vnější strana použité rukavice je špinavá. Cílem je, aby se holá kůže dotkla jen vnitřní strany." },
        {
          ol: [
            "Uchopte vnější stranu jedné rukavice na zápěstí a stáhněte ji tak, aby se obrátila naruby.",
            "Staženou rukavici držte v ruce, která je ještě v rukavici.",
            "Zasuňte holý prst pod manžetu druhé rukavice, dotýkejte se jen vnitřní strany, a stáhněte ji tak, aby obalila první.",
            "Obě vyhoďte do koše, pak si umyjte nebo vydezinfikujte ruce.",
          ],
        },
        { img: { src: img("cach-thao-gang-tay-nhum-mat-ngoai"), alt: "Dvě ruce v černých nitrilových rukavicích, jedna uchopuje vnější stranu druhé rukavice přímo na zápěstí, aby ji stáhla", caption: "První krok: uchopte vnější stranu na zápěstí a rukavici stáhněte naruby." } },
        { img: { src: img("cach-thao-gang-tay-luon-ngon-vao-mat-trong"), alt: "Holá ruka zasouvá dva prsty pod manžetu zbývající černé rukavice, zatímco ruka v rukavici drží sbalenou první rukavici", caption: "Třetí krok: holé prsty se dotýkají jen vnitřní strany rukavice." } },
      ],
    },
    {
      id: "rousky-ochranne-bryle-a-pracovni-obleceni",
      title: "Roušky, ochranné brýle a pracovní oblečení",
      blocks: [
        { p: "Při pilování a broušení stoupá prach přímo před obličej. Nejdůležitější je tady **odsávání u stolu**, které prach odstraňuje v místě vzniku, než stihne vystoupit. Rouška je až druhá linie obrany a každý druh zastaví něco jiného." },
        {
          table: {
            head: ["Co je třeba zastavit", "Jak se chránit"],
            rows: [
              ["Cákance a hrubý prach", "Běžná chirurgická rouška"],
              ["Jemný prach z pilování a broušení", "Odsávání u stolu a dobře padnoucí filtrační respirátor (například FFP2)"],
              ["Chemické výpary", "Větrání. Rouška výpary nezastaví"],
              ["Odstřižky nehtů, aceton nebo dezinfekce stříkající do očí", "Ochranné brýle při broušení, stříhání nehtů, nalévání acetonu nebo míchání dezinfekce"],
            ],
          },
        },
        { img: { src: img("kinh-bao-ho-khau-trang-loc-bui-khi-mai-mong"), alt: "Nehtová designérka v ochranných brýlích a filtračním respirátoru brousí klientce nehet bruskou nad odsávačkou prachu" } },
        { p: "I pracovní oblečení je ochranná pomůcka. Pokyny z Helsinek požadují hladkou, snadno omyvatelnou látku, žádné silné nebo porézní pleteniny a časté převlékání. U služeb, při kterých může dojít k porušení kůže, se pracovní oblečení mění podle potřeby a nejméně jednou denně. Vlasy sepnuté, rukávy krátké." },
        { p: "Prach a výpary se týkají celé místnosti, ne jednoho stolu. Větrání a úklid jsou v lekci [Denní úklid salonu a vnitřní kontrolní plán](lesson:ve-sinh-tiem)." },
      ],
    },
    {
      id: "pece-o-kuzi-vlastnich-rukou",
      title: "Péče o kůži vlastních rukou",
      blocks: [
        { p: "Časté mytí a dlouhé hodiny v rukavicích nechávají kůži suchou, zarudlou a pak popraskanou. Lékaři tomu říkají iritační dermatitida. Není to jen kosmetický problém: do popraskané kůže pronikají chemikálie mnohem snáz a právě tady alergie často začínají." },
        {
          ul: [
            "Myjte se vlažnou vodou, nikdy horkou.",
            "Před nasazením rukavic ruce úplně osušte.",
            "O přestávkách a po práci používejte krém na ruce bez parfemace.",
            "Když ruce nejsou viditelně špinavé, je dezinfekce na ruce obvykle k pokožce šetrnější než opakované mytí mýdlem.",
          ],
        },
        { note: "Pokud kůže na rukou zůstává zarudlá, svědí nebo je popraskaná a nehojí se, navštivte včas lékaře. Zdravé ruce jsou to, co vám umožní zůstat v této práci dlouho.", kind: "warn", title: "Nesmiřujte se s tím" },
      ],
    },
    {
      id: "pravidla-se-lisi-podle-mista-rutinu-potrebujete-vsude",
      title: "Pravidla se liší podle místa, rutinu potřebujete všude",
      blocks: [
        { p: "Příklady v tomto článku pocházejí z pokynů města Helsinky, uvedených na konci jako zdroj. Každá země a každé město má vlastní požadavky, zeptejte se proto zdravotního úřadu tam, kde pracujete, na přesná pravidla, která platí pro váš salon." },
        { p: "Mytí rukou a výměna rukavic se stanou návykem teprve tehdy, když je celý salon dělá stejně. Pokud salon vedete s VaraaAi, můžete v [týmovém centru](lesson:tien-ich-nhom) zveřejňovat oznámení a školit zaměstnance podle společných pravidel a ve [skladu](lesson:kho-hang) sledovat rukavice, papírové utěrky a dezinfekci na ruce, aby nikdo nepoužil pár znovu jen proto, že došla krabice. Druhá polovina hygieny po každé klientce, nástroje, je v lekci [Nástroje po každé zákaznici](lesson:ve-sinh-dung-cu)." },
      ],
    },
  ],
  howTo: {
    title: "Jak si správně umýt ruce a vydezinfikovat je před každou klientkou",
    id: "jak-si-spravne-umyt-ruce-a-vydezinfikovat-je-pred-kazdou-kli",
    after: "proc-si-i-v-rukavicich-myjete-ruce",
    lead: "Mytí trvá zhruba 40 sekund až minutu. Pořadí níže vede od snadných částí k místům, která lidé nejčastěji vynechávají.",
    supplies: [
      "Umyvadlo s tekoucí vodou a mýdlem",
      "Jednorázové papírové utěrky",
      "Dezinfekce na ruce",
    ],
    steps: [
      {
        name: "Navlhčete ruce a vezměte mýdlo",
        text: "Navlhčete obě ruce a vezměte trochu mýdla. Třete dlaň o dlaň, až se vytvoří pěna, pak třete hřbet každé ruky.",
      },
      {
        name: "Umyjte mezi prsty",
        text: "Propleťte prsty a třete je sem a tam, aby se mýdlo dostalo mezi ně. Samotná tekoucí voda tyto mezery nevyčistí.",
      },
      {
        name: "Obejměte a otáčejte každý palec",
        text: "Obejměte jeden palec druhou rukou a otáčejte, pak ruce vyměňte. Palec je místo, na které se zapomíná nejčastěji, ačkoli se dotýká nástrojů a klientů stejně jako každý jiný prst.",
        image: { src: img("rua-tay-dung-cach-xoay-ngon-cai"), alt: "Dvě namydlené ruce nad umyvadlem, jedna ruka obepíná palec druhé a otáčí s ním, aby ho umyla", caption: "Obejměte palec druhou dlaní a otáčejte." },
      },
      {
        name: "Vyčistěte konečky prstů a prostor pod nehty",
        text: "Seskupte konečky prstů a krouživě je třete v dlani druhé ruky, aby se vyčistily špičky i prostor pod nehty. Stylistky s dlouhými nebo zdobenými nehty musí tomuto kroku věnovat větší péči.",
      },
      {
        name: "Umyjte zápěstí a opláchněte",
        text: "Promněte okolí každého zápěstí. Pak důkladně opláchněte pod kohoutkem, až po mýdle nezůstane nic.",
      },
      {
        name: "Důkladně osušte a kohoutek zavřete utěrkou",
        text: "Osušte jednorázovou papírovou utěrkou, protože mokré ruce přenášejí víc bakterií než suché. Stejnou utěrkou zavřete kohoutek, aby se ho čisté ruce znovu nedotkly. Nikdy si ruce nesušte látkovým ručníkem, který sdílí celý salon.",
        image: { src: img("khoa-voi-nuoc-bang-giay-lau-tay"), alt: "Ruka bílou papírovou utěrkou zavírá mosazný kohoutek, vedle umyvadla leží stoh jednorázových papírových utěrek" },
      },
      {
        name: "Vtírejte dezinfekci, dokud nevyschne",
        text: "Vezměte tolik, aby byly obě ruce zcela vlhké, a vtírejte stejnými pohyby jako při mytí, dokud nejsou ruce úplně suché. Obvykle to trvá asi 30 sekund, ale řiďte se dobou uvedenou na etiketě přípravku. Viditelně špinavé ruce se nejprve umyjí, protože dezinfekce špínu neodstraní.",
        image: { src: img("sat-khuan-tay-xoa-den-khi-kho"), alt: "Dvě holé ruce nad kamennou deskou vtírají dezinfekci na ruce, vedle stojí průhledná lahvička s pumpičkou bez etikety" },
      },
    ],
  },
  faq: [
    {
      q: "Musím si mýt ruce, když nosím rukavice?",
      a: "Ano. Rukavice nenahrazují mytí rukou; jsou jen další vrstvou přes čisté ruce. Před nasazením rukavic ruce umyjte mýdlem a vydezinfikujte a po sundání je znovu umyjte nebo vydezinfikujte, protože ruce uvnitř rukavic jsou teplé a vlhké a bakterie se tam rychle množí.",
    },
    {
      q: "Jaké rukavice by měla používat nehtová designérka: nitrilové, vinylové, nebo latexové?",
      a: "Nitril je obvykle nejlepší volba: je pevnější, lépe odolává chemikáliím a neobsahuje přírodní latex. Latexové rukavice mohou vyvolat alergii u stylistky i u klientky. Vinylové rukavice jsou levné, ale volné, snadno se trhají a před chemikáliemi chrání špatně.",
    },
    {
      q: "Dají se jednorázové rukavice postříkat alkoholem a použít znovu?",
      a: "Ne. Jednorázové rukavice se nikdy neperou ani nestříkají, aby se daly použít znovu. Pro každou klientku použijte nový pár a měňte ihned, když se rukavice roztrhne, přijde do styku s gelem nebo acetonem nebo se dotkne telefonu, kliky, lampy či vašich vlasů.",
    },
    {
      q: "Proč měnit rukavici s gelem nebo acetonem, když není roztržená?",
      a: "Protože jednorázové rukavice chrání jen krátce. Gel, akrylová tekutina, lepidlo a především aceton pronikají tenkou rukavicí ke kůži, i když je celá. Otření rukavice to, co už prosáklo, neodstraní.",
    },
    {
      q: "Jak dlouho se mají ruce mýt a dezinfikovat?",
      a: "Mytí mýdlem trvá asi 40–60 sekund, aby se prošly dlaně, hřbety, prostory mezi prsty, palce, konečky prstů a zápěstí. Dezinfekce na ruce se vtírá, dokud nejsou ruce úplně suché, obvykle asi 30 sekund, a vždy po dobu uvedenou na etiketě přípravku.",
    },
    {
      q: "Chrání chirurgická rouška před nehtovým prachem a chemickými výpary?",
      a: "Běžná chirurgická rouška zastaví jen cákance a hrubý prach. Jemný prach vyžaduje odsávání u stolu a dobře padnoucí filtrační respirátor, například FFP2. Chemické výpary rouška nezastaví vůbec; k tomu je potřeba větrání.",
    },
  ],
  related: ["ve-sinh-dung-cu", "di-ung-hoa-chat", "ve-sinh-tiem", "xu-ly-su-co"],
};

export default article;

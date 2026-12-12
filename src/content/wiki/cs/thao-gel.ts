import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thao-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-sundat-gel-lak",
  lesson: "thao-gel",
  category: "nail",
  title: "Jak sundat gel lak správně: 8 kroků, při kterých zůstane přirozený nehet nepoškozený",
  metaTitle: "Jak sundat gel lak: 8 kroků bez ztenčení nehtů",
  metaDescription:
    "Jak sundat gel lak krok za krokem: prolomit top coat, ochránit kůži, odmáčet v acetonu 10–15 minut, jemně odsunout dřevěnou tyčinkou, péče a tvrdý gel.",
  keyword: "jak sundat gel lak",
  keywords: [
    "jak sundat gelové nehty",
    "jak sundat gel lak doma",
    "jak dlouho namáčet gel lak v acetonu",
    "jak sundat gel lak přes alobal",
    "jak sundat tvrdý gel",
    "jak sundat gel z nehtu bez poškození",
  ],
  excerpt: "Osm kroků, jak sundat gel lak tak, aby šel dolů celý a přirozený nehet zůstal nepoškozený: prolomit top coat, chránit kůži, odmáčet, jemně odsunout, vyčistit a pečovat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-thao-gel-cho-khach-tai-salon"),
    alt: "Hnědovlasá nehtová designérka v černých rukavicích rozbaluje alobal z konečků prstů blond klientky u kamenného stolu",
  },
  takeaways: [
    "Jediná zásada: **gel musí odejít sám**. Žádné odlupování, žádné páčení, žádné škrábání.",
    "Před odmáčením zapilujte top coat, dokud nezmizí všechen lesk, jinak aceton nemůže dovnitř.",
    "Polštářek s acetonem je přesně velký jako nehet; alobal obtočte pevně a odmáčejte, obvykle **10–15 minut**, podle pokynů přípravku.",
    "Pokud jde gel dolů jen tlakem, ještě není měkký: přestaňte, znovu zabalte a odmáčejte asi 5 minut navíc.",
    "Aceton je vysoce hořlavý: žádné svíčky, žádný plamen, zapnuté větrání a lahev zavřete hned po použití.",
  ],
  intro: [
    "Jak sundat gel lak správně? Vše se dá shrnout do jedné zásady: gel se musí od nehtu oddělit sám. Manikérka neodlupuje, nepáčí ani neškrábe. Vaše ruce nehet připraví, aby mohla chemie udělat svou část, a pak počkáte dost dlouho.",
    "Tento článek prochází osm kroků lekce „Bezpečné sundání gelu: praktický postup krok za krokem“ z kurzu Nehty ve VaraaAi Academy, od první otázky na klientku po poslední kapku olejíčku, včetně toho, jak zacházet s tvrdým gelem, a chyb, které přirozený nehet ztenčují. Pokud chcete pochopit, proč strhávání gelu tolik škodí, přečtěte si teoretický článek [Poškozuje sundávání gel laku nehty?](lesson:thao-gel-hieu-dung).",
  ],
  sections: [
    {
      id: "nez-zacnete-pocitejte-s-dostatkem-casu-a-vezte-co-sundavate",
      title: "Než začnete: počítejte s dostatkem času a vězte, co sundáváte",
      blocks: [
        { p: "Správné sundání trvá, u jedné sady obvykle asi půl hodiny. Chvíle, kdy je manikérka nejvíc v pokušení škrábat zatlačovačem, je ta, kdy spěchá. Při přijetí rezervace s tímto časem počítejte, abyste nikdy nemuseli polevovat." },
        { p: "Druhým úkolem je zjistit, co je na nehtech. Běžný gel lak se dá odmočit v acetonu. Tvrdý gel se nerozpustí, jak dlouho ho namáčíte, a musí se odpilovat, jak je popsáno na konci tohoto článku. Zeptejte se klientky na dvě věci: je to gel lak, nebo stavební gel, a kde a jak dávno se dělal?" },
        { note: "Doba odmáčení v tomto článku je obvyklá. Správný údaj pro váš aceton nebo odlakovač na gel najdete v pokynech výrobce.", kind: "info", title: "Vždy dodržujte pokyny přípravku" },
      ],
    },
    {
      id: "jak-dlouho-namacet-gel-lak-v-acetonu-a-jak-ho-zmekcit-rovnom",
      title: "Jak dlouho namáčet gel lak v acetonu a jak ho změkčit rovnoměrně",
      blocks: [
        { p: "Odmáčení obvykle trvá 10 až 15 minut. Několik drobností během té doby rozhoduje o tom, zda gel změkne rovnoměrně." },
        {
          ul: [
            "**Neotvírejte alobal pořád, abyste se podívali.** Alobal je obtočený pevně, aby se chemie neodpařovala, a každé nakouknutí kousek pustí ven.",
            "**Studené ruce měkčí gel pomaleji.** Na ruce klientky můžete položit ručník, aby se zahřály.",
            "**Zabalujte a rozbalujte ve stejném pořadí.** Dokončete první ruku, než začnete balit druhou, a rozbalujte je ve stejném pořadí, aby každá ruka měla dost času.",
            "**Na každém prstu pracujte hned po rozbalení.** Když rozbalíte všech pět najednou, gel na prstech, které čekají, má čas znovu ztvrdnout.",
          ],
        },
        { img: { src: img("quan-giay-bac-u-thao-gel"), alt: "Nehtová designérka v černých rukavicích obtáčí kousek alobalu těsně kolem konečku ukazováčku klientky, dva prsty vedle jsou už zabalené", caption: "Alobal pevně stiskněte kolem konečku prstu, aby se aceton neodpařoval." } },
        { img: { src: img("gel-phong-nut-tu-bong-sau-khi-u-acetone"), alt: "Detail nehtu po odmáčení v acetonu, červený gel nafouknutý, popraskaný na několik kousků a odlepující se od nehtu", caption: "Gel, který se odmáčel dost dlouho, vypadá takto: nafouklý, popraskaný a odchází sám." } },
        { p: "Pokud místo alobalu používáte klipy na odmáčení, jejich úkolem je držet polštářek přitisknutý k nehtu. Tak či tak, lahev zavřete hned po nalití." },
      ],
    },
    {
      id: "caste-chyby-pri-sundavani-gelu-a-jak-je-opravit",
      title: "Časté chyby při sundávání gelu a jak je opravit",
      blocks: [
        {
          table: {
            head: ["Co se děje", "Obvyklá příčina", "Oprava"],
            rows: [
              ["Gel je po celé době odmáčení nedotčený", "Top coat nebyl úplně prolomen, zejména u nehtové kůžičky a po stranách", "Zapilujte znovu, dokud nezmizí všechen lesk, a pak odmáčejte znovu"],
              ["Gel měkne nerovnoměrně, po skvrnách", "Mastnota na nehtové plotýnce zablokovala chemii, nebo alobal nebyl dobře uzavřený", "Olej jen na kůži; alobal stiskněte pevně"],
              ["Bílá, suchá kůže kolem nehtu", "Polštářek byl příliš velký a aceton vsákl do kůže", "Polštářky ostříhejte na velikost nehtu; před odmáčením naneste na kůži olej nebo krém"],
              ["Gel jde dolů jen tlakem", "Gel ještě není měkký", "Přestaňte, vyměňte polštářek, znovu zabalte a odmáčejte asi 5 minut navíc"],
              ["Bílé, drsné skvrny na nehtu", "Gel byl odtržen silou a strhl se sebou přirozený nehet", "Rychlá oprava neexistuje. Olejujte a počkejte, až nehet doroste"],
            ],
          },
        },
        { note: "Pokud držíte tyčinku kolmo a tlačíte dolů, škrábete, ne odsouváte. Dřevěná tyčinka nebo zatlačovač vždy leží velmi naplocho, téměř podél nehtu.", kind: "tip", title: "Dávejte pozor na úhel tyčinky" },
      ],
    },
    {
      id: "jak-sundat-tvrdy-gel-ktery-se-v-acetonu-nerozpousti",
      title: "Jak sundat tvrdý gel, který se v acetonu nerozpouští",
      blocks: [
        { p: "Tvrdý gel se neodmáčí. Postupně ho ručně odpilovávejte, dokud nezbyde jen velmi tenká vrstva báze, a pak přestaňte. Nepilujte do přirozeného nehtu. Tato vrstva báze s nehtem dorůstá." },
        { p: "Bruska to zvládne rychleji, ale jen pro vyškolené osoby. Při pilování a broušení vzniká hodně gelového prachu, proto noste rukavice a roušku a pokud máte odsávání prachu, použijte ho. Proč je gelový prach problém, vysvětluje článek [Alergie a chemické látky](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "bezpecna-prace-s-acetonem",
      title: "Bezpečná práce s acetonem",
      blocks: [
        {
          ul: [
            "Aceton je vysoce hořlavý. Na stole žádné svíčky ani plamen.",
            "V místnosti musí být větráno.",
            "Lahev zavřete hned po každém nalití.",
            "Před začátkem si nasaďte rukavice. Vyměňte je, jakmile jsou od chemie mokré.",
            "Prach z pilování smeťte štětcem; nikdy ho nefoukejte.",
          ],
        },
        { note: "Pokud je kůže kolem nehtů oteklá, zarudlá, s hnisem nebo otevřenou ranou, přestaňte, nepokračujte a doporučte klientce lékaře.", kind: "warn", title: "Kdy nepokračovat" },
      ],
    },
    {
      id: "po-sundani-gelu-pece-o-nehty-rady-klientce-a-uklid",
      title: "Po sundání gelu: péče o nehty, rady klientce a úklid",
      blocks: [
        { p: "Čerstvě odkrytý nehet vypadá trochu bílý a suchý z odvodnění a pomáhá olej. Co bude dál, závisí na stavu přirozeného nehtu:" },
        {
          table: {
            head: ["Stav nehtu", "Co dělat"],
            rows: [
              ["Zdravý", "Dá se hned udělat znovu; olejíček na nehtovou kůžičku si v takovém případě nechte na konec"],
              ["Tenký, měkký nebo bolestivý na dotek", "Doporučte pauzu od gelu, olej každý den a rukavice při mytí nádobí a úklidu"],
              ["Odlučuje se od lůžka, změněná barva nebo příznaky infekce", "Žádný lak a doporučte lékaře"],
            ],
          },
        },
        { img: { src: img("nho-dau-duong-len-mong-sau-khi-thao-gel"), alt: "Nehtová designérka v černých rukavicích kapátkem nanáší kapku zlatého olejíčku na kůži u kořene holého přirozeného nehtu klientky" } },
        { p: "Nejdůležitější rada, než klientka odejde: až se gel příště odlepí, neodlupujte ho doma; přijďte do salonu." },
        { p: "Až klientka odejde, použitý alobal, vata, dřevěné tyčinky a pilníky patří do koše s víkem. Klipy na odmáčení se vyčistí a vydezinfikují. Kovové zatlačovače se umyjí a vysterilizují podle lekce [Nástroje po každé klientce](lesson:ve-sinh-dung-cu). Lahve s chemií pevně zavřete a otřete stůl." },
      ],
    },
    {
      id: "nechte-klientky-rezervovat-sundani-gelu-s-dostatkem-casu",
      title: "Nechte klientky rezervovat sundání gelu s dostatkem času",
      blocks: [
        { p: "Protože správné sundání trvá asi půl hodiny, nejjistější způsob, jak nikdy nespěchat, je nechat v kalendáři tento čas volný. Ve VaraaAi [přidáte sundání gelu jako samostatnou službu](lesson:dich-vu) s přesně takovým časem, jaký potřebujete, dáte ji do [ceníku](lesson:bang-gia) a rezervace sledujete v [kalendáři](lesson:lich-hen). Každá rezervace na sundání gelu pak má dost času na odmáčení, dokud gel nepovolí sám. Jak zařídit, aby nová sada vydržela, najdete v článku [Postup na gel lak](lesson:son-gel)." },
      ],
    },
  ],
  howTo: {
    title: "Jak sundat gel lak krok za krokem",
    id: "jak-sundat-gel-lak-krok-za-krokem",
    after: "nez-zacnete-pocitejte-s-dostatkem-casu-a-vezte-co-sundavate",
    lead: "Těchto osm kroků platí pro gel lak, který se rozpouští v acetonu, v pořadí videa lekce.",
    supplies: [
      "Pilník 180 a jemný buffer, nové pro každou klientku",
      "Bezprašné polštářky ostříhané na velikost nehtu",
      "Předstříhaný alobal nebo klipy na odmáčení",
      "Aceton nebo odlakovač na gel od výrobce",
      "Dřevěné tyčinky a sterilizovaný zatlačovač",
      "Olejíček na nehtovou kůžičku, rukavice a štětec na prach",
    ],
    steps: [
      {
        name: "Umyjte ruce, prohlédněte a zeptejte se",
        text: "Umyjte a vydezinfikujte ruce sobě i klientce. Zeptejte se, zda jde o gel lak, nebo stavební gel, a kde a jak dávno se dělal. Prohlédněte také kůži kolem nehtů: pokud je oteklá, zarudlá, s hnisem nebo otevřenou ranou, přestaňte a doporučte klientce lékaře.",
      },
      {
        name: "Připravte nástroje a pracovní místo",
        text: "Dejte vše na stůl, než začnete. Zapněte větrání, zkontrolujte, že na stole nejsou žádné svíčky ani plamen, a pak si nasaďte rukavice. Když máte vše připravené, nemusíte od stolu odcházet, zatímco má klientka prsty v alobalu.",
        image: { src: img("dung-cu-thao-gel-can-chuan-bi"), alt: "Pomůcky na sundání gelu: pilník, buffer, vatové polštářky, alobal, klipy na odmáčení, pumpička, dřevěné tyčinky, zatlačovač ve sterilizačním sáčku, olejíček na nehtovou kůžičku a rukavice" },
      },
      {
        name: "Prolomte top coat",
        text: "Jednou rukou pevně držte prst klientky, položte pilník naplocho na nehet a lehce a rovnoměrně pilujte po celé ploše, dokud nezmizí lesk. Když se prach zbarví do barvy laku, jste přes top coat. Nezapomeňte na oblast u nehtové kůžičky a oba boky, ale nepilujte kůži ani až do přirozeného nehtu. Nehet, kterému se gel už v rohu odlepil, není místem, kde začít páčit. Až skončíte, prach smeťte štětcem.",
        image: { src: img("dua-pha-lop-top-truoc-khi-thao-gel"), alt: "Nehtová designérka v černých rukavicích pokládá šedý pilník naplocho na červený gelový nehet klientky, polovina nehtu je už zapilovaná do matu", caption: "Pilník leží na nehtu naplocho. Zapilovaná část ztratila lesk, zbytek je pořád lesklý." },
      },
      {
        name: "Naolejujte kůži kolem nehtu",
        text: "Na kůži kolem nehtu naneste trochu olejíčku na nehtovou kůžičku nebo krému, aby ji chránil před acetonem. Jen na kůži: olej na nehtové plotýnce blokuje chemii a gel pak měkne nerovnoměrně.",
      },
      {
        name: "Přiložte polštářek, zabalte a odmáčejte",
        text: "Namočte malý polštářek v acetonu tak, aby byl promočený, ale nekapal, a přiložte ho přesně na nehet. Obtočte alobal kolem konečku prstu a pevně ho stiskněte, nebo použijte klip, a projděte všech pět prstů jedné ruky. Lahev okamžitě zavřete. Odmáčejte obvykle 10–15 minut, podle pokynů přípravku.",
        image: { src: img("dat-bong-tham-acetone-len-mat-mong"), alt: "Nehtová designérka v černých rukavicích pokládá malý bílý polštářek přesně na červený gelový nehet klientky, pod ním je list alobalu", caption: "Polštářek je přesně velký jako nehet a nekryje kůži." },
      },
      {
        name: "Rozbalte jeden prst po druhém a velmi jemně odsuňte",
        text: "Až čas vyprší, otevírejte prst po prstu, ve stejném pořadí, v jakém jste je balili. Gel je připravený, když se nafoukl, popraskal a odchází sám. Dřevěnou tyčinku držte velmi naplocho, téměř podél nehtu, a jemně odsouvejte od nehtové kůžičky ke špičce. Pokud musíte tlačit silou, ihned přestaňte, vyměňte polštářek, znovu zabalte a odmáčejte asi 5 minut navíc.",
        image: { src: img("day-gel-bang-que-go-tu-chan-mong-ra-dau-mong"), alt: "Dřevěná tyčinka držená pod nízkým úhlem na nehtu odsouvá změklé kousky červeného gelu ke špičce, oblast u nehtové kůžičky je už čistá", caption: "Tyčinka leží podél nehtu naplocho a změklý gel téměř sám sjíždí." },
      },
      {
        name: "Vyčistěte zbytky",
        text: "Pokud zůstane tenký film báze, setřete ho polštářkem s acetonem, nebo ho velmi lehce přejeďte jemným bufferem. Přejíždějte jen kvůli vyhlazení povrchu; nenabrušujte nehet do tenka. Takto projděte obě ruce a pak ať si klientka umyje ruce mýdlem, aby se odstranila chemie a prach.",
      },
      {
        name: "Posuďte přirozený nehet a pečujte o něj",
        text: "Za dobrého světla si pozorně prohlédněte přirozené nehty klientky. Zdravé nehty se mohou dělat znovu a olejíček na nehtovou kůžičku pak počká až na konec. Tenký, měkký nehet, který bolí při tlaku, vyžaduje pauzu od gelu a denní olej. Nehet odlučující se od lůžka, změněný barvou nebo s příznaky infekce se nelakuje a klientce se doporučí lékař.",
        image: { src: img("kiem-tra-mong-that-sau-khi-thao-gel"), alt: "Nehtová designérka v černých rukavicích zvedá konečky prstů klientky na polštářku pod paží, aby si zblízka prohlédla holé přirozené nehty" },
      },
    ],
  },
  faq: [
    {
      q: "Jak dlouho se gelové nehty namáčejí v acetonu?",
      a: "Obvykle 10 až 15 minut, ale značky se liší, takže se řiďte pokyny přípravku. Pokud se gel po uplynutí času nenafoukl a nepopraskal, znovu zabalte a odmáčejte asi 5 minut navíc, místo abyste ho silou škrábali.",
    },
    {
      q: "Proč se před sundáním gel laku zapiluje top coat?",
      a: "Top coat uzavírá jako pláštěnka; je vyroben tak, aby odolával chemii a škrábancům. Dokud ho nepropilujete, aceton dovnitř nemůže a gel nezměkne, jak dlouho ho namáčíte. Pilujte jen do chvíle, kdy zmizí lesk, a přestaňte, když se prach zbarví do barvy laku.",
    },
    {
      q: "Jak velký má být polštářek s acetonem?",
      a: "Přesně velký jako nehet. Aceton vysušuje kůži, takže čím těsněji polštářek na nehet sedí, tím méně je kůže vystavena. Před odmáčením můžete na kůži kolem nehtu nanést olej nebo krém, aby ji chránil, ale ne na nehet samotný.",
    },
    {
      q: "Dá se hned po sundání naložit nový gel?",
      a: "Ano, pokud je přirozený nehet zdravý. Čerstvě odkrytý nehet vypadá trochu bílý a suchý z dočasného odvodnění. Pokud je nehet tenký, měkký nebo bolestivý na dotek, měl by mít od gelu pauzu s denním olejem. Nehet odlučující se od lůžka, změněný barvou nebo s příznaky infekce se nelakuje a klientka má navštívit lékaře.",
    },
    {
      q: "Jak sundat tvrdý gel, který se v acetonu nerozpouští?",
      a: "Tvrdý gel se odmočit nedá; ručně se odpiluje, až zbyde jen velmi tenká vrstva báze, bez pilování do přirozeného nehtu. Bruska je jen pro vyškolené manikérky. Při pilování noste rukavice a roušku a pokud máte odsávání prachu, použijte ho.",
    },
    {
      q: "Na co si dát pozor při sundávání gel laku doma?",
      a: "Kroky jsou stejné jako v salonu: prolomit top coat, odmáčet polštářkem velikosti nehtu a alobalem a velmi jemně odsouvat, až když gel povolil sám. Nikdy neodlupujte ani nepáčte. Aceton je vysoce hořlavý, proto pracujte ve větraném místě, bez svíček a plamene poblíž, a lahev zavřete hned po použití.",
    },
  ],
  related: ["thao-gel-hieu-dung", "son-gel", "gel-hieu-dung", "cham-soc-mong-co-ban"],
};

export default article;

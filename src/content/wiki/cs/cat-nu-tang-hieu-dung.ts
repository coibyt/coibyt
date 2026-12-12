import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nu-tang-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "vrstveny-strih",
  lesson: "cat-nu-tang-hieu-dung",
  category: "hair",
  title: "Vrstvený střih: co to je, úhly zvedání 0°, 45°, 90° a 180° a jak zachovat délku",
  metaTitle: "Vrstvený střih: co to je, úhly zvedání a zachování délky",
  metaDescription:
    "Co je vrstvený střih, co vrstvy ubírají z konečků, zda vrstvit jemné vlasy, úhly zvedání 0°, 45°, 90° a 180°, vodicí linie a čtyři nejčastější chyby.",
  keyword: "vrstvený střih",
  keywords: [
    "vrstvený střih nebo střih do jedné délky",
    "vrstvený střih na jemné vlasy",
    "úhly zvedání při stříhání",
    "vrstvy bez ztráty délky",
    "pohyblivá a pevná vodicí linie",
    "rámující prameny",
    "chyby při vrstveném střihu",
  ],
  excerpt: "Vrstvy dělají vlasy lehčí a plnější, ale ubírají váhu z konečků. Úhel zvedání a směr, kterým vlasy táhnete, rozhodují, kde vrstvy padnou a kolik délky zůstane.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("toc-tang-dai-co-tang-om-mat-sau-khi-cat"),
    alt: "Žena s medově blond vlasy pod ramena, čerstvě prostříhanými do vrstev, se dvěma rámujícími prameny začínajícími u brady, sedí v salonu v pařížském stylu",
  },
  takeaways: [
    "Vrstvení zkracuje horní vlasy oproti spodním. Vlasy jsou lehčí a plnější, ale **konečky ztrácejí část váhy**.",
    "Husté, těžké vlasy vrstvy snesou. Jemné a řídké vlasy potřebují **málo dlouhých vrstev**, jinak konečky prosvítají.",
    "Pro vrstvy, které zachovají délku, se vrch zvedá na **180°**, přímo nahoru. Zvedání 90° po celé hlavě ubírá délku dlouhým vlasům.",
    "Čím dál jsou vlasy od pevné vodicí linie, tím delší zůstanou. Přední vlasy táhněte dozadu, aby vpředu zůstala délka; táhněte je dopředu, abyste rámovali obličej.",
    "Začít déle, než plánujete, stát přímo před stříhanou partií a často kontrolovat křížem zabrání všem čtyřem častým chybám.",
  ],
  intro: [
    "Co je vrstvený střih a proč skoro každá klientka s dlouhými vlasy žádá o jeden stejnými slovy: lehčí, víc objemu, víc pohybu, ale prosím nestříhat nakrátko? Jednoduše řečeno, vrstvený střih zkrátí vlasy nahoře oproti těm pod nimi, takže se délky překrývají jako tašky na střeše. Přání klientky je naprosto splnitelné, pokud kadeřnice velmi jasně chápe jednu věc: úhel zvedání.",
    "Článek vychází z lekce VaraaAi Academy „Vrstvené střihy: porozumět jim pro lehkost a pohyb bez ztráty délky“ z kurzu Kadeřnictví, tedy z teoretické poloviny tématu. Na konci víte, co vrstvy dělají a co ubírají, kolik vrstvení určité vlasy snesou, co vám dávají čtyři úhly zvedání a proč směr, kterým vlasy táhnete, rozhoduje o délce vpředu. Praktický postup je v článku [jak ostříhat dlouhé vlasy do vrstev](lesson:cat-nu-tang).",
  ],
  sections: [
    {
      id: "co-je-vrstveny-strih-a-cim-se-lisi-od-strihu-do-jedne-delky",
      title: "Co je vrstvený střih a čím se liší od střihu do jedné délky",
      blocks: [
        { p: "Při střihu do jedné délky končí každý pramen na stejné linii. Celá váha je v konečcích, takže linie vypadá hustě a těžce, jako u bobu." },
        { img: { src: img("toc-cat-bang-duong-vien-thang-goc-0-do"), alt: "Medově blond bob pohledem zezadu, konečky tvoří jednu hustou, rovnou linii napříč uprostřed zátylku", caption: "Do jedné délky: každý vlas končí na jedné linii a veškerá váha je v konečcích." } },
        { p: "Při vrstveném střihu jsou vlasy nahoře kratší než ty pod nimi. Vrstvy se překrývají, konečky se odlehčí a vlasy získají objem a pohyb. Dlouhé vlasy jsou méně těžké, méně přilnou k hlavě a při foukání se lépe tvarují." },
        { p: "Cenou za vrstvení je **váha v konečcích**. Každá další vrstva jsou vlasy, které už nedosáhnou obvodové linie. U hustých vlasů to klientka chce. U jemných, řídkých vlasů příliš mnoho vrstev nechá konečky řídké a prosvítající, vypadají rozcuchaně. První otázka kadeřnice proto zní, kolik vrstvení tyto vlasy unesou, a teprve potom, jaký střih ostříhat." },
      ],
    },
    {
      id: "jemne-huste-nebo-kudrnate-maji-se-vlasy-vrstvit",
      title: "Jemné, husté nebo kudrnaté: mají se vlasy vrstvit",
      blocks: [
        { p: "Než vezmete nůžky, přečtěte si vlasy tak, jak je popsáno v článku o [konzultaci před střihem](lesson:toc-tu-van-chia-vung-hieu-dung): husté nebo jemné, rovné nebo kudrnaté a kde jsou víry. Stejný vrstvený střih dá na čtyřech různých vlasech čtyři různé výsledky." },
        { img: { src: img("doc-mai-toc-truoc-khi-cat-tang"), alt: "Kadeřnice oběma rukama rozděluje klientce suché blond vlasy podél rovné linie na temeni, aby zjistila jejich hustotu" } },
        {
          table: {
            head: ["Vlasy", "Co vrstvy dělají", "Jak stříhat"],
            rows: [
              ["Husté, těžké", "Lehčí, méně objemu v konečcích", "Vrstvy sluší, mohou být výrazně vidět"],
              ["Jemné, řídké", "Konečky snadno zřídnou a rozcuchají se", "Málo dlouhých vrstev, aby konečky zůstaly husté"],
              ["Kudrnaté", "Dávají kudrnám tvar", "Stříhat delší, než chcete, nebo v suchu technikou, kterou ovládáte"],
              ["Vír na temeni", "Krátké vrstvy tam stojí rovně nahoru", "Vrstvy u víru nechat dostatečně dlouhé"],
            ],
          },
        },
        { img: { src: img("toc-xoan-co-len-khi-kho"), alt: "Žena se suchými kaštanovými kudrnami, kadeřnice jednu kudrnu lehce zvedá špičkou prstu a ta vyskočí zpět", caption: "Kudrnaté vlasy se při schnutí hodně zkrátí. Délka v mokru není délka, se kterou klientka odejde domů." } },
        { img: { src: img("xoay-toc-o-dinh-dau"), alt: "Detail temene muže s tmavě hnědými vlasy, vlasy rostou ve spirále po směru hodinových ručiček z jednoho bodu", caption: "Vír na temeni. Příliš krátké vrstvy tady nezůstanou ležet." } },
        { note: "Klientka s jemnými vlasy, která žádá „hodně vrstev, aby byly vlasy hustší“, je velmi častá situace. Vrstvy vlasy nezhustí; ubírají vlasy z konečků. Řekněte jí to před střihem a navrhněte málo dlouhých vrstev.", kind: "tip", title: "S jemnými vlasy buďte upřímní" },
      ],
    },
    {
      id: "uhly-zvedani-pri-strihani-0-45-90-a-180",
      title: "Úhly zvedání při stříhání: 0°, 45°, 90° a 180°",
      blocks: [
        { p: "Úhel zvedání je úhel, ve kterém partii při stříhání držíte od hlavy. Čím výš vlasy při stříhání zvednete, tím víc se délky liší, když vlasy spadnou. Čtyři čísla níže jsou běžné názvy v oboru." },
        {
          table: {
            head: ["Úhel zvedání", "Jak vlasy držíte", "Výsledek"],
            rows: [
              ["0°", "Vlasy padají přímo dolů", "Linie do jedné délky, jako u bobu"],
              ["45°", "Zvednuté šikmo ve spodní části", "Vlasy se dole nakupí a zachovají váhu; říká se tomu stupňování nebo nízké vrstvy"],
              ["90°", "V pravém úhlu k pokožce hlavy, přesně tam, kde stříháte", "Rovnoměrné vrstvy sledující tvar hlavy; sluší krátkým a středně dlouhým vlasům, dlouhé vlasy ztrácejí délku"],
              ["180°", "Zvednuté přímo nahoru k temeni", "Nahoře nejkratší, níž delší; dlouhé vrstvy, které zachovají délku"],
            ],
          },
        },
        { img: { src: img("goc-nang-45-do-tang-thap"), alt: "Kadeřnice za klientkou zvedá partii mokrých vlasů šikmo ve spodní části zátylku a přikládá nůžky, horní vlasy jsou odsepnuté", caption: "Zvednuté šikmo nízko: vlasy se nakupí a zachovají si váhu." } },
        { img: { src: img("goc-nang-90-do-vuong-goc-da-dau"), alt: "Kadeřnice táhne svislou partii za temenem přímo dozadu v pravém úhlu k pokožce hlavy a drží ji mezi dvěma prsty s hřebenem", caption: "90°: partie v pravém úhlu k pokožce hlavy přesně tam, kde se stříhá." } },
        { img: { src: img("goc-nang-180-do-tang-dai-o-dinh"), alt: "Kadeřnice rozčesává klientce vlasy na temeni přímo nahoru ke stropu, drží je mezi dvěma prsty a stříhá rovně nad nimi", caption: "180°: vrchní vlasy zvednuté přímo nahoru. To je úhel pro dlouhé vrstvy." } },
        { p: "Pro klientku s dlouhými vlasy, která chce vrstvy bez ztráty délky, je odpovědí nahoře 180°. Vlasy nahoře jsou nejblíž místu střihu, takže skončí nejkratší. Čím níž vlasy rostou, tím dál musí k místu střihu dojít, takže jsou po spadnutí delší. Když stříháte po celé hlavě při 90°, každá partie je od pokožky hlavy stejně dlouhá, takže dlouhé vlasy přijdou o konečky." },
        { note: "0°, 45°, 90° a 180° jsou běžné názvy. Každá škola je měří a pojmenovává trochu jinak a výuka se v jednotlivých zemích liší, ale myšlenka je stejná. Tento článek je pomůcka pro výuku a nenahrazuje odbornou kvalifikaci.", kind: "info", title: "K názvům úhlů" },
      ],
    },
    {
      id: "pohybliva-a-pevna-vodici-linie-a-presmerovani",
      title: "Pohyblivá a pevná vodicí linie a přesměrování",
      blocks: [
        { p: "Vodicí linie je ostříhaná partie, kterou používáte jako vodítko pro partie, které následují. Existují dva druhy a dávají velmi odlišné výsledky." },
        {
          ul: [
            "**Pohyblivá vodicí linie.** Každá nová partie zahrne kousek právě ostříhané a stříhá se na ni. Vodicí linie se pohybuje s vámi kolem hlavy a výsledkem jsou rovnoměrné vrstvy.",
            "**Pevná vodicí linie.** Vodicí linie zůstává na jednom místě a každá partie se k ní přivádí a stříhá přesně na toto místo. Čím dál je partie od vodicí linie, tím delší zůstane.",
          ],
        },
        { p: "Střih často používá obojí, pohyblivou linii v jedné oblasti a pevnou v jiné. Když používáte pevnou vodicí linii, **přesměrováváte** vlasy: přesouváte je z místa, kam přirozeně padají, abyste je mohli ostříhat. Směr, kterým táhnete, rozhoduje, co skončí dlouhé a co krátké." },
        {
          table: {
            head: ["Chcete", "Vlasy táhněte", "Výsledek"],
            rows: [
              ["Zachovat délku vpředu", "Přední vlasy dozadu, k vodicí linii vzadu", "Přední vlasy zůstanou delší"],
              ["Vrstvy, které rámují obličej", "Dopředu", "Kolem obličeje krátké, směrem dozadu postupně delší"],
            ],
          },
        },
        { note: "Mnoho začínajících kadeřnic ztratí délku vpředu jen proto, že si nevšimnou, kterým směrem vlasy táhnou. Před každým střihem se ptejte: posouvám tuto partii z místa, kam padá, dopředu, nebo dozadu?", kind: "tip", title: "Vždy vědět, kterým směrem táhnete" },
      ],
    },
    {
      id: "nejdriv-obvodova-linie-potom-vrstvy-nakonec-ramujici-vrstvy",
      title: "Nejdřív obvodová linie, potom vrstvy, nakonec rámující vrstvy",
      blocks: [
        { p: "Obvyklé pořadí je ostříhat nejdřív vnější obvodovou linii při 0° přesně na délku dohodnutou s klientkou. Obvodová linie je délka celého účesu. Vrstvy uvnitř se stříhají potom a musí na ni měkce navazovat, nikdy do ní nezasáhnout. Vrstvy ostříhané příliš krátce vzhledem k obvodové linii nechají konečky řídké, s viditelným zlomem mezi oběma částmi." },
        { h3: "Rámující vrstvy: co klientka vidí v zrcadle každý den" },
        { p: "Vrstvy kolem obličeje jsou část, které si klientka všimne nejvíc. Domluvte, kde má nejkratší vrstva začínat: u lícní kosti, u brady nebo u klíčních kostí. Pak začněte o něco déle, než zamýšlíte, protože zkrátit můžete vždycky." },
        { p: "Zeptejte se také, jak nosí vlasy doma, protože odpověď mění střih:" },
        {
          ul: [
            "**Často si je svazuje.** Příliš krátké boční vrstvy z culíku čouhají.",
            "**Nechává je uschnout na vzduchu.** U rovných jemných vlasů mnoho krátkých vrstev snadno vypadá rozstříhaně. Méně delších vrstev se lépe udržuje.",
            "**Každé ráno si je fouká.** Vrstvené vlasy se fénem tvarují snadněji, takže jí ukažte, jak sušit rámující prameny. Viz také [jak foukat vlasy bez poškození](lesson:say-tao-kieu-hieu-dung).",
          ],
        },
        { p: "Konečky vrstev ostříhané rovně vypadají ostře. Efilace konečků vrstev je zjemní, takže do sebe přirozeněji splývají." },
        { note: "Při stříhání vlasů kolem obličeje špičky nůžek vždy míří od obličeje klientky a požádejte ji, aby zavřela oči, aby jí ostříhané vlasy nepadaly do očí.", kind: "warn", title: "Bezpečnost kolem obličeje" },
      ],
    },
    {
      id: "jak-udrzet-vrstvy-rovnomerne-a-ctyri-caste-chyby-vrstveneho",
      title: "Jak udržet vrstvy rovnoměrné a čtyři časté chyby vrstveného střihu",
      blocks: [
        { p: "Úhel zvedání, který je v teorii správný, se může na hlavě klientky přesto pokazit, protože ho tři drobnosti posunou, aniž byste si toho všimli." },
        {
          ul: [
            "**Tah.** Držte ho lehký a stejnoměrný, jako při [stříhání bobu](lesson:cat-nu-bang-hieu-dung). Vrstvy ostříhané se silným tahem se po vyschnutí zkrátí, budou kratší a nerovné.",
            "**Vlhkost.** Vlasy udržujte rozprašovačem stejnoměrně vlhké. Kde jsou některé části suché a jiné mokré, vlasy se natahují a zkracují jinak.",
            "**Kde stojíte.** Tělo držte přímo před stříhanou partií. Když stojíte stranou, ruce se táhnou na tu stranu a úhel zvedání se změní, aniž o tom víte.",
          ],
        },
        { img: { src: img("xit-am-deu-toc-khi-cat-tang"), alt: "Kadeřnice stojící za klientkou kropí kovovým rozprašovačem vodou blond vlasy, které jsou rozdělené a úhledně sepnuté", caption: "Znovu pokropte části, které oschly, než budete pokračovat, aby celá hlava byla stejně vlhká." } },
        { h3: "Křížová kontrola a vyvážení" },
        { p: "Kde jste stříhali svislými partiemi, zkontrolujte vodorovnými a naopak. Zastřihněte, co vyčnívá. Pak oba nejkratší prameny po stranách obličeje stáhněte dolů a podívejte se, zda jsou ve stejné výšce. Po vyfoukání se podívejte ještě jednou: je objem na obou stranách stejný a není někde díra?" },
        { h3: "Čtyři chyby a na co se dívat" },
        {
          table: {
            head: ["Chyba", "Proč vzniká", "Jak se jí vyhnout"],
            rows: [
              ["Vrchní vrstvy tak krátké, že stojí jako čepice", "Příliš mnoho ubráno nahoře, zvlášť u víru", "Trochu ostříhat, nechat vlasy spadnout, podívat se a pak ubrat víc"],
              ["Řídké, prosvítající konečky", "Příliš mnoho vrstev na hustotu vlasů, nebo vrstvy příliš krátké vzhledem k obvodové linii", "U jemných vlasů málo dlouhých vrstev; nikdy nestříhat vrstvy do obvodové linie"],
              ["Obě strany obličeje nevyvážené", "Stání stranou, na každé straně jiný tah, žádné porovnání", "Stejná vodicí linie a tah; dva nejkratší prameny porovnat v zrcadle"],
              ["Ztráta délky vpředu", "Přesměrování špatným směrem", "Aby vpředu zůstala délka, táhnout přední vlasy dozadu"],
            ],
          },
        },
        { p: "Všechny čtyři se vracejí ke třem návykům: začínat déle, držet vlasy ve správném úhlu a často kontrolovat." },
      ],
    },
    {
      id: "po-strihu-nastroje-a-poznamky-pro-priste",
      title: "Po střihu: nástroje a poznámky pro příště",
      blocks: [
        { p: "Nůžky, hřebeny a skřipce se po každé klientce čistí a dezinfikují podle návodu k přípravku, jak je popsáno v článku o [dezinfekci nástrojů](lesson:ve-sinh-dung-cu). Hygienická pravidla a pravidla pro výkon povolání se v jednotlivých zemích liší, proto si zjistěte pravidla tam, kde pracujete." },
        { p: "Vrstvený střih lze přesně zopakovat jen tehdy, když si pamatujete dvě věci: délku a místo, kde začínají rámující prameny. Ve VaraaAi si obojí zapište do poznámek u klientky v sekci [Zákazníci](lesson:khach-hang) a znovu si je přečtěte, když přijde na další [termín](lesson:lich-hen), abyste střih mohli ostříhat stejně. Pokud rezervační stránka salonu vrstvený střih zatím neuvádí, [přidejte službu](lesson:dich-vu) s dobou dost dlouhou na konzultaci a foukání." },
      ],
    },
  ],
  faq: [
    {
      q: "Co je vrstvený střih a čím se liší od střihu do jedné délky?",
      a: "Při střihu do jedné délky končí každý pramen na stejné linii, takže konečky jsou husté a těžké. Při vrstveném střihu jsou vlasy nahoře kratší než ty pod nimi a překrývají je jako tašky na střeše. Vlasy jsou lehčí, s objemem a pohybem, ale konečky ztrácejí část váhy.",
    },
    {
      q: "Mají se jemné vlasy vrstvit?",
      a: "Mohou, ale s málo dlouhými vrstvami. Vrstvy ubírají váhu z konečků, takže hodně vrstvení na jemných, řídkých vlasech nechá konečky řídké a prosvítající. Vrstvy vlasy nezhustí.",
    },
    {
      q: "Zkrátí vrstvený střih vlasy?",
      a: "Nemusí. U dlouhých vlasů kadeřnice ostříhá obvodovou linii na dohodnutou délku a pro dlouhé vrstvy zvedne vrch přímo nahoru k 180°: nahoře nejkratší, níž delší. Délku ztratíte jen tehdy, když se celá hlava stříhá při 90° nebo když vrstvy zasáhnou do obvodové linie.",
    },
    {
      q: "Jaký je rozdíl mezi zvedáním 90° a 180°?",
      a: "Při 90° se partie drží v pravém úhlu k pokožce hlavy tam, kde se stříhá, což dává rovnoměrné vrstvy sledující tvar hlavy a sluší krátkým a středně dlouhým vlasům. Při 180° se vlasy zvedají přímo nahoru k temeni, což dává dlouhé vrstvy, které zachovají délku. Jsou to běžné názvy a školy je měří trochu jinak.",
    },
    {
      q: "Proč mi vrchní vrstvy stojí?",
      a: "Protože vrchní vrstvy byly ostříhané příliš krátce, obvykle přímo u víru. Krátké vlasy u víru nejsou dost těžké, aby ležely. Abyste tomu zabránili, nejdřív ostříhejte kousek, nechte vlasy spadnout, podívejte se a vlasy u víru nechte dostatečně dlouhé.",
    },
    {
      q: "Na co si dát pozor při vrstvení kudrnatých vlasů?",
      a: "Vrstvy dávají kudrnám tvar, ale kudrnaté vlasy se při schnutí hodně zkrátí. Kadeřnice je proto stříhá delší, než chce, nebo je stříhá v suchu technikou, kterou se naučila, aby suchá délka odpovídala přání klientky.",
    },
  ],
  related: ["cat-nu-tang", "toc-tu-van-chia-vung-hieu-dung", "cat-nu-bang-hieu-dung", "cat-mai-hieu-dung"],
};

export default article;

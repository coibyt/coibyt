import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nu-bang-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "bob-uces",
  lesson: "cat-nu-bang-hieu-dung",
  category: "hair",
  title: "Bob účes: co to je, tři tvary bobu a proč linie vyjde nerovná",
  metaTitle: "Bob účes: do jedné délky, A-line a stupňovitý bob",
  metaDescription:
    "Co je bob účes a střih do jedné délky, tři časté tvary bobu, výběr délky podle krku, zátylku a ramen, nulové zvedání a proč bob vyjde nerovný nebo se vyhýbá.",
  keyword: "bob účes",
  keywords: [
    "bob účesy",
    "co je střih do jedné délky",
    "co je a-line bob",
    "stupňovitý bob",
    "vlasy po ramena odstávají",
    "bob účes na kudrnaté vlasy",
    "proč je můj bob nerovný",
  ],
  excerpt: "Bob má jen jednu linii, a proto je vidět každá drobná chyba. Co je střih do jedné délky, tři tvary bobu a drobnosti, které drží linii rovnou a vyváženou.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("toc-bob-bang-ngang-cam-duong-cat-thang"),
    alt: "Žena s medově blond vlasy sedí u oválného zrcadla ve zlatém rámu a má bob se střední pěšinkou do jedné délky, konečky rovně ostříhané těsně pod bradou",
  },
  takeaways: [
    "Do jedné délky znamená, že všechny vlasy, které přirozeně padají, končí na **stejné linii**. Když je ostříhaná zhruba po bradu, říká se tomu obvykle bob.",
    "Délku se klientkou domluvte **orientačním bodem** na jejím těle, třeba u brady, nikdy slovy jako „krátce“ nebo „trochu“.",
    "Střih do jedné délky sleduje přirozený pád vlasů při **nulovém zvedání** a s lehkým, stejnoměrným tahem. Když vlasy byť jen trochu zvednete, vzniknou vrstvy.",
    "Vlasy končící přímo na ramenou o ně narážejí a vyhýbají se ven. Zvolte délku nad rameny, nebo zřetelně pod nimi.",
    "Nikdy nenapínejte vlasy nad uchem a vždy napřimte hlavu klientky, než porovnáte obě strany.",
  ],
  intro: [
    "Co je bob účes? Je to krátký střih do jedné délky, zhruba po bradu: všechny vlasy padají na stejnou linii a nejsou vrstvené. Zní to jako nejjednodušší střih, jaký existuje. A právě proto, že je tu jen jedna linie, klientka v zrcadle okamžitě vidí, když je byť jen trochu mimo.",
    "Článek vychází z lekce VaraaAi Academy „Střihy do jedné délky a bob: porozumět jim pro rovnou a vyváženou linii“ z kurzu Kadeřnictví, tedy z teoretické poloviny tématu. Na konci poznáte tři tvary bobu, poradíte s délkou podle krku, zátylku a ramen klientky a pochopíte drobnosti, které o linii rozhodují: úhel zvedání, tah, vodicí linii a polohu hlavy. Samotný střih krok za krokem je v článku [jak ostříhat bob](lesson:cat-nu-bang).",
  ],
  sections: [
    {
      id: "co-je-strih-do-jedne-delky-a-kdy-jde-o-bob",
      title: "Co je střih do jedné délky a kdy jde o bob",
      blocks: [
        { p: "Při střihu do jedné délky končí každý pramen, když přirozeně padá, na stejné linii. Ta může být u ramen, u klíčních kostí nebo i krátká, zhruba po bradu. Když je ostříhaná zhruba po bradu, říká se tomu obvykle bob." },
        { p: "Správnou linii do jedné délky poznáte ve třech věcech. Zezadu vede rovně napříč. Z boku je rovnoběžná s podlahou. A konečky působí husté, těžké a lesklé, protože každý vlas končí na stejném místě." },
        { img: { src: img("toc-bob-bang-nhin-tu-phia-sau-duong-cat-ngang"), alt: "Medově blond bob pohledem přímo zezadu, konečky tvoří jednu rovnou linii napříč uprostřed krku nad límcem černé pláštěnky", caption: "Zezadu: jedna rovná linie napříč s hustými, stejnoměrnými konečky." } },
      ],
    },
    {
      id: "druhy-bobu-do-jedne-delky-a-line-a-stupnovity",
      title: "Druhy bobu: do jedné délky, A-line a stupňovitý",
      blocks: [
        { p: "V salonu se pořád vracejí tři tvary bobu. Bob do jedné délky je základem zbylých dvou, a proto výuka obvykle začíná jím." },
        {
          table: {
            head: ["Tvar bobu", "Linie střihu", "Jak vypadá"],
            rows: [
              ["Bob do jedné délky", "Jedna vodorovná linie kolem celé hlavy", "Úhledný a výrazný, s těžkými konečky"],
              ["A-line bob", "Šikmá linie: vzadu kratší, směrem k obličeji delší", "Z profilu konečky klesají k bradě"],
              ["Stupňovitý (stacked) bob", "Zátylek se stříhá s mírným zvedáním, aby se vlasy nakupily", "Zaoblený objem vzadu na hlavě"],
            ],
          },
        },
        { img: { src: img("toc-bob-chu-a-sau-ngan-truoc-dai"), alt: "Žena s tmavě hnědými vlasy a rovnou ofinou z profilu s A-line bobem, který je v zátylku krátký a směrem k bradě se prodlužuje", caption: "A-line bob: šikmá linie, vzadu krátká, vpředu delší." } },
        { img: { src: img("toc-bob-xep-tang-phong-o-gay"), alt: "Blond žena z profilu se stupňovitým bobem, vlasy v zátylku jsou ostříhané nakrátko a nakupené, takže vzadu na hlavě vzniká zaoblený objem", caption: "Stupňovitý bob: nakupený v zátylku, vzadu zaoblený." } },
        { note: "Názvy tvarů bobu a způsob výuky se mezi školami a zeměmi liší. Když klientka žádá účes podle názvu, prohlédněte si spolu referenční fotografii a nespoléhejte jen na název. Tento článek je pomůcka pro výuku a nenahrazuje odbornou kvalifikaci.", kind: "info", title: "Názvy se liší" },
      ],
    },
    {
      id: "vyber-delky-bobu-orientacni-bod-krk-viry-v-zatylku-a-ramena",
      title: "Výběr délky bobu: orientační bod, krk, víry v zátylku a ramena",
      blocks: [
        { p: "Přechod z dlouhých vlasů na bob je velká změna, takže délka musí být domluvená zcela jasně. Vezměte pramen, přiložte ho přesně na místo a zeptejte se: stříháme sem, k bradě, je to tak? Dohodě pomocí orientačního bodu se podrobně věnuje článek o [konzultaci před střihem](lesson:toc-tu-van-chia-vung-hieu-dung)." },
        { img: { src: img("thong-nhat-do-dai-toc-bob-bang-diem-cham-ngang-cam"), alt: "Kadeřnice drží plochou dlaň těsně pod bradou usmívající se klientky s dlouhými vlasy a ukazuje délku, na kterou se bude stříhat", caption: "Orientační bod u brady: ukažte ho na klientce, místo abyste říkali „krátce“ nebo „trochu“." } },
        { p: "Zeptejte se také, zda si klientka často vlasy svazuje nebo zastrkuje za uši. Bob po bradu se už téměř nedá sepnout a klientka to musí vědět dřív, než začnete stříhat. Pak si prohlédněte její postavu:" },
        {
          ul: [
            "**Dlouhý nebo krátký krk.** Kde linie bobu na krku končí, tam se zastaví i oko.",
            "**Vír v zátylku.** Rostou-li vlasy v zátylku nahoru, příliš krátká linie bobu se tam snadno vyhne ven. Nechte linii pod vírem, nebo o trochu delší.",
            "**Ramena.** Vlasy končící přímo na ramenou o ně při každém pohybu narážejí a vyhýbají se ven. Zvolte délku nad rameny, nebo zřetelně za nimi.",
          ],
        },
        { img: { src: img("xoay-o-chan-toc-gay-truoc-khi-cat-bob"), alt: "Kadeřnice jednou rukou zvedá klientce všechny blond vlasy vysoko a odkrývá zátylek a linii vlasů v zadní části krku", caption: "Vlasy zvedněte a prohlédněte si linii vlasů v zátylku, než rozhodnete, kam linie bobu dosáhne." } },
      ],
    },
    {
      id: "nulove-zvedani-a-tah-proc-se-strih-do-jedne-delky-rozcesava",
      title: "Nulové zvedání a tah: proč se střih do jedné délky rozčesává přímo dolů",
      blocks: [
        { p: "Střih do jedné délky sleduje přirozený pád vlasů. Vlasy rozčešete přímo dolů, přesně tam, kam padají, při zvedání 0°, tedy je vůbec nezvedáte. Když je zvednete byť jen trochu, vrstvy po spadnutí skončí v různých délkách a z linie se stanou vrstvy. Jak zvedání vrstvy vytváří, vysvětluje článek [vrstvený střih](lesson:cat-nu-tang-hieu-dung)." },
        { p: "Lehký a stejnoměrný musí být i tah. Když vlasy příliš napnete, zvlášť mokré, po vyschnutí se zkrátí, budou kratší, než jste chtěli, a nerovné." },
        { h3: "Mokré, suché a kudrnaté vlasy" },
        { p: "I rovné vlasy se při schnutí trochu zkrátí. Vlnité a kudrnaté se zkrátí mnohem víc. U kudrnatých vlasů je proto kadeřnice nechá delší, než chtěla, nebo je stříhá v suchu technikou, na kterou je vyškolená." },
        { img: { src: img("toc-xoan-khi-uot-keo-thang-dai-qua-vai"), alt: "Žena s mokrými kaštanovými kudrnami, kadeřnice vytahuje jednu kudrnu přímo dolů a natažená kudrna sahá za rameno", caption: "Kudrnaté vlasy v mokru: natažené do rovna sahají za ramena." } },
        { img: { src: img("toc-xoan-khi-kho-co-len-ngan-hon"), alt: "Táž žena se suchými vlasy, hnědé kudrny poskakují kolem brady a ramen, zatímco kadeřnice jednu kudrnu lehce nadzvedává špičkou prstu", caption: "Tytéž vlasy v suchu: kudrny vyskočí a jsou mnohem kratší než v mokru." } },
      ],
    },
    {
      id: "pevna-vodici-linie-v-zatylku-a-poloha-hlavy-klientky",
      title: "Pevná vodicí linie v zátylku a poloha hlavy klientky",
      blocks: [
        { p: "Jakmile jsou vlasy čistě a rovně rozdělené, kadeřnice začne v zátylku velmi tenkým vodorovným pramenem. To je **vodicí linie**. Každá další vrstva se rozčeše přímo dolů a ostříhá přesně na ni. Vodicí linie zůstává na jednom místě a ostatní vrstvy se k ní přivádějí, proto se jí říká pevná vodicí linie." },
        { img: { src: img("lop-toc-chai-thang-xuong-phu-len-duong-chuan-o-gay"), alt: "Zezadu: vlasy klientky jsou vysoko sepnuté, zatímco kadeřnice černým hřebenem drží tenkou vrstvu rozčesanou přímo dolů na zátylek, konečky jsou stříhané do roviny", caption: "Tenká vrstva rozčesaná přímo dolů v zátylku. U tenkého pramene je vodicí linie pod ním stále vidět." } },
        { p: "Prameny musí být tenké, protože vodicí linii potřebujete vidět skrz vlasy. U silných pramenů jen hádáte." },
        { h3: "Brada dolů při stříhání zátylku, hlava vzpřímeně při stříhání boků" },
        { p: "U zátylku klientka mírně skloní hlavu dopředu, bradu trochu dolů. Zátylek se zploští, vlasy leží těsně na krku a linie je dobře vidět. Ať se ale nakloní jakkoli, jakmile hlavu zase zvedne, linie se změní. Proto se skloní jen mírně a v téže poloze zůstane, dokud nejsou záda hotová." },
        { p: "Než přejdete na boky, požádejte klientku, aby hlavu zase zvedla do rovna, napřímila se a rozkřížila nohy. Nestejná ramena nebo nakloněná hlava znamenají nerovnou linii." },
        { h3: "Uši" },
        { p: "Ucho vyčnívá a vlasy odtlačuje ven. Když vlasy nad uchem napnete a stříháte, po uvolnění je ucho nadzvedne a těsně nad uchem zůstane mezera. Kolem ucha vlasy rozčešte tak, aby padaly přirozeně, a držte je velmi lehce, bez tahu. Někteří kadeřníci vlasy před stříháním podepřou hřebenem přiloženým ke kůži." },
      ],
    },
    {
      id: "proc-je-muj-bob-nerovny-nebo-se-vyhyba-a-jak-to-zkontrolovat",
      title: "Proč je můj bob nerovný nebo se vyhýbá a jak to zkontrolovat",
      blocks: [
        {
          table: {
            head: ["Co vidíte", "Příčina", "Jak se tomu vyhnout"],
            rows: [
              ["Z linie jsou vrstvy, řídké konečky", "Při stříhání se vlasy trochu zvedly", "Rozčesávat přímo dolů, zvedání 0°"],
              ["V suchu kratší a nerovný", "Mokré vlasy příliš napnuté", "Lehký, stejnoměrný tah; kudrny nechat delší"],
              ["Mezera těsně nad uchem", "Vlasy nad uchem příliš napnuté", "U ucha nechat vlasy přirozeně spadnout a držet je lehce"],
              ["Jedna strana je delší než druhá", "Nakloněná hlava, nestejná ramena, překřížené nohy", "Klientka sedí rovně, před boky má hlavu vzpřímeně"],
              ["Konečky v zátylku vyskakují nahoru", "Vír v zátylku a příliš krátká linie bobu", "Linii vést pod vírem"],
              ["Konečky se vyhýbají ven", "Vlasy končí přímo na ramenou", "Nad rameny, nebo zřetelně pod nimi"],
            ],
          },
        },
        { p: "Kontrola se dělá po celou dobu služby, ne jen na konci. Po každé straně porovnejte obě strany v zrcadle: oba přední konce přidržte před obličejem ve stejné výšce. Pak se podívejte zezadu a z boku, z každé strany. Linie musí být plynulá, bez rohů a bez stupínků." },
        { img: { src: img("so-hai-duoi-toc-bob-truoc-mat-khach"), alt: "Kadeřnice stojí za klientkou, která se dívá přímo před sebe, a drží oba konce jejího bobu po stranách brady, aby porovnala jejich délku", caption: "Hlava rovně, pohled dopředu, oba konce porovnané ve stejné výšce." } },
        { note: "Trochu nakloňte hlavu a strany vypadají nerovně, i když jste je ostříhali správně. Než strany porovnáte, vždy hlavu klientky napřimte.", kind: "tip", title: "Z praxe" },
        { p: "Po vyfoukání ještě jednou zkontrolujte, protože vlasy teď leží přesně tak, jak je klientka uvidí doma. Občasný odstávající pramen lehce ukrojte špičkami nůžek. Pokud má klientka ráda měkčí konečky, naefilujte je: nůžky otočte nahoru a do konečků zastřihněte drobné zářezy, aby linie nebyla tak tvrdá, ale držela tvar. Pokud má ráda ostrý, výrazný bob, nechte linii rovnou a neefilujte." },
      ],
    },
    {
      id: "bezpecnost-hygiena-a-zapis-delky-pro-priste",
      title: "Bezpečnost, hygiena a zápis délky pro příště",
      blocks: [
        { note: "Když stříháte těsně u krku, prsty držte vždy mezi čepelí a kůží klientky a špičky nůžek nikdy nemiřte k jejímu obličeji. Nůžky, hřebeny a skřipce se po každé klientce čistí a dezinfikují podle návodu k přípravku a krční pásky jsou jednorázové. Pravidla se v jednotlivých zemích liší; viz také [jak dezinfikovat nástroje](lesson:ve-sinh-dung-cu).", kind: "warn", title: "Bezpečnost u krku" },
        { p: "Krásná linie bobu nevzniká z drahých nůžek. Vzniká z tenkých pramenů, lehkého tahu, správné polohy hlavy a častých kontrol. Ve VaraaAi si délku, na kterou jste stříhali, a orientační bod zapište do poznámek u klientky v sekci [Zákazníci](lesson:khach-hang), aby příště nikdo nemusel hádat. Pokud salon nabízí nový bob i zastřižení bobu, uveďte je jako dvě služby s vlastní délkou v nabídce [Služby](lesson:dich-vu) a další zastřižení zapište do [kalendáře rezervací](lesson:lich-hen) salonu, dokud klientka ještě stojí u pultu." },
      ],
    },
  ],
  faq: [
    {
      q: "Co je bob účes?",
      a: "Bob je krátký střih do jedné délky, zhruba po bradu. Do jedné délky znamená, že všechny vlasy, které přirozeně padají, končí na stejné linii, bez vrstev. Zezadu vede linie rovně napříč, z boku je rovnoběžná s podlahou.",
    },
    {
      q: "Jaký je rozdíl mezi bobem do jedné délky, A-line bobem a stupňovitým bobem?",
      a: "Bob do jedné délky má vodorovnou linii kolem celé hlavy. A-line bob má šikmou linii, vzadu kratší a směrem k obličeji delší. U stupňovitého bobu se zátylek stříhá s mírným zvedáním, takže se vlasy nakupí a vzadu vznikne zaoblený objem. Názvy se mohou místo od místa lišit.",
    },
    {
      q: "Proč vlasy po ramena odstávají?",
      a: "Protože konečky končí přímo na ramenou. Při každém pohybu do nich narážejí a vyhýbají se ven. Pro střih do jedné délky je lepší zvolit délku nad rameny, nebo zřetelně pod nimi.",
    },
    {
      q: "Dá se bob ostříhat i na kudrnatých vlasech?",
      a: "Ano, ale je třeba počítat se zkrácením. Vlnité a kudrnaté vlasy při schnutí vyskočí mnohem víc než rovné, a proto je kadeřnice nechá delší, než chtěla, nebo je stříhá v suchu technikou, na kterou je vyškolená. Klientka by to měla slyšet už při konzultaci.",
    },
    {
      q: "Dají se po střihu na bob vlasy ještě svázat?",
      a: "Bob po bradu se už téměř nedá sepnout. Proto by se kadeřnice před stříháním měla zeptat, zda si klientka vlasy často svazuje nebo zastrkuje za uši, a teprve potom domluvit délku.",
    },
    {
      q: "Proč je střih do jedné délky na obou stranách nerovný?",
      a: "Obvyklou příčinou je držení těla: nakloněná hlava, nestejná ramena nebo překřížené nohy při stříhání boků. Napnutí mokrých vlasů nebo vlasů nad uchem způsobí, že po uvolnění vlasy skončí kratší. Posaďte klientku rovně, tah držte lehký a oba přední konce porovnávejte, když má hlavu rovně.",
    },
  ],
  related: ["cat-nu-bang", "toc-tu-van-chia-vung-hieu-dung", "cat-nu-tang-hieu-dung", "cat-mai-hieu-dung"],
};

export default article;

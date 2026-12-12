import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-body-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "svedska-masaz-co-to-je",
  lesson: "spa-massage-body-hieu-dung",
  category: "spa",
  title: "Švédská masáž: co to je, kdy nemasírovat a které oblasti vynechat",
  metaTitle: "Švédská masáž: co to je, kdy nemasírovat a co vynechat",
  metaDescription:
    "Švédská masáž co to je a jaké používá tahy, kdy nemasírovat, varovné příznaky krevní sraženiny v noze, zakrývání ručníkem, tlak a oblasti, kterým se vyhnout.",
  keyword: "švédská masáž co to je",
  keywords: [
    "klasická masáž těla",
    "kdy nechodit na masáž",
    "musí masáž bolet",
    "vyplavuje masáž toxiny",
    "masáž při křečových žilách",
    "svléká se při masáži donaha",
    "kontraindikace masáže",
  ],
  excerpt: "Klasická masáž těla je dlouhé tahy, hnětení, kruhy a lehké poklepávání, které pomáhají klientce uvolnit se. Dobrý masér klientku chrání, nechá ji zakrytou a zvolí správný tlak.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-massage-lung-cho-khach-tai-spa"),
    alt: "Masérka v krémové tunice položila obě ruce na záda klientky ležící na břiše, od pasu ji zakrývá bílý ručník, v místnosti s obloukovými okny",
  },
  takeaways: [
    "Klasická (švédská) masáž těla používá dlouhé tahy, hnětení, malé kruhy a lehké poklepávání. Jejím účelem je **relaxace**, ne léčba zranění.",
    "Jedno lýtko nebo stehno oteklé, bolestivé, teplé a zarudlé: **nikdy ho nemasírujte** a klientce doporučte, aby ještě týž den vyhledala lékaře.",
    "Zakrytí ručníkem odkrývá jen oblast, na které se pracuje, a jakmile skončíte, zase ji zakryje. Prsa, genitálie a hýždě se nikdy neodkrývají ani nedotýkají.",
    "Na pažích a nohou jdou dlouhé tahy směrem k srdci. Na páteř nikdy netlačte; vyhněte se podkolenní jamce, podpaží, přední straně krku a třísla.",
    "Tlak má být příjemný, maximálně s trochou napětí, nikdy bolest. „Bez bolesti není pokrok“ tu neplatí.",
  ],
  intro: [
    "Švédská masáž, co to je? Ve spa se masáží těla obvykle myslí klasická masáž, často nazývaná švédská: dlouhé tahy, hnětení, kruhy a lehké poklepávání po zádech, ramenou, nohou a pažích, které pomáhají klientce uvolnit se. Zručné ruce jsou jen polovina. Druhou polovinou je chránit klientku, dbát na její soukromí a zvolit přesně správný tlak.",
    "Tento článek vychází z lekce VaraaAi Academy „Základy masáže těla: pochopte ji, aby se klientky cítily bezpečně“ v kurzu Spa a péče o pleť, tedy z teoretické poloviny tématu. Na konci budete vědět, kdy říct ne, jak zakrýt klientku, kde se který tah používá a na které oblasti se nikdy netlačí. Celou masáž krok za krokem najdete v článku [Postup masáže celého těla](lesson:spa-massage-body).",
  ],
  sections: [
    {
      id: "co-je-klasicka-svedska-masaz-tela",
      title: "Co je klasická (švédská) masáž těla",
      blocks: [
        { p: "Klasická masáž používá čtyři skupiny tahů: dlouhé tahy, hnětení, malé kruhy a lehké poklepávání. Podle ošetření trvá od půl hodiny do hodiny a půl. Tento článek je o relaxační masáži ve spa. Neučí léčbu zranění a masér ve spa nestanovuje diagnózu." },
        { note: "Pravidla a názvy povolání v masážích se v jednotlivých zemích liší. Někde je označení masér chráněné zákonem a smějí ho používat a nabízet léčebné masáže jen kvalifikované osoby. Zjistěte si pravidla v místě, kde pracujete. Tento článek je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "Pravidla se v zemích liší" },
        { p: "Protože je účelem relaxace, měřítkem masáže je, zda se klientka dokáže uvolnit. To závisí na třech věcech, kterým se věnuje zbytek článku: je v bezpečí, cítí se zakrytá a respektovaná a je tlak správný." },
      ],
    },
    {
      id: "jedno-lytko-otekle-bolestive-a-teple-nikdy-ho-nemasirujte",
      title: "Jedno lýtko oteklé, bolestivé a teplé: nikdy ho nemasírujte",
      blocks: [
        { p: "Existuje jedna situace, kterou musí rozpoznat každý masér. Klientka si stěžuje na bolavé lýtko a žádá, abyste ho silně promnuli, aby ulevilo. Při bližším pohledu je oteklé a zarudlé jen jedno lýtko a je teplé na dotek. To může být příznak krevní sraženiny v žíle." },
        {
          ul: [
            "Jedno lýtko nebo stehno oteklé, bolestivé, teplé, zarudlé nebo ztmavlé: žádná masáž, ani lehká.",
            "Klientce doporučte, aby ještě týž den vyhledala lékaře.",
            "Dušnost nebo bolest na hrudi: ihned volejte 112 nebo tísňové číslo v místě, kde se nacházíte.",
          ],
        },
        { p: "Nemusíte a nesmíte určovat, co klientce je. Vaším úkolem je popsat, co vidíte, a doporučit jí lékaře. Příznaky krevní sraženiny v noze jsou popsány na [stránce britské NHS o hluboké žilní trombóze](https://www.nhs.uk/conditions/deep-vein-thrombosis-dvt/), tedy ve zdroji, na který lekce odkazuje." },
      ],
    },
    {
      id: "kdy-nemasirovat-kontraindikace-masaze-tela",
      title: "Kdy nemasírovat: kontraindikace masáže těla",
      blocks: [
        { p: "Kromě této situace vám konzultační formulář a několik otázek na začátku pomůžou zařadit klientku do jedné z těchto skupin." },
        {
          table: {
            head: ["Klientka má", "Co dělat"],
            rows: [
              ["Horečku, rýmu, necítí se dobře nebo pila alkohol", "Přeobjednat na jindy"],
              ["Nakažlivé kožní onemocnění, infekci, otevřenou ránu, spáleninu od slunce", "Na této oblasti nepracovat"],
              ["Čerstvé zranění: výron, modřinu, otok", "Oblasti se zcela vyhnout"],
              ["Nedávnou operaci", "Počkat na souhlas lékaře"],
              ["Křečové žíly na nohou", "Nikdy na ně netlačit"],
              ["Nezvládnuté onemocnění: vysoký krevní tlak, srdeční onemocnění, cukrovku s necitlivostí, léčbu rakoviny", "Doporučit, aby se nejdřív zeptala lékaře"],
              ["Léky na ředění krve", "Velmi snadno se jí dělají modřiny: velmi lehký tlak a zeptat se lékaře"],
              ["Těhotenství", "Potřebuje speciálně vyškoleného maséra a zvláštní polohu. Ne na základní úrovni"],
            ],
          },
        },
        { img: { src: img("tinh-mach-gian-o-bap-chan-khong-an-len"), alt: "Detail zadní strany lýtka ženy ležící na břiše na lehátku, pod kůží jsou jasně vidět modrofialové křečové žíly", caption: "Křečové žíly na nohou: nikdy na ně netlačte." } },
        { img: { src: img("lung-chay-nang-khong-massage-body"), alt: "Klientka leží na břiše na lehátku, záda a ramena má růžová od spálení sluncem a s pruhy po ramínkách, masérka stojí vedle ní a nedotýká se jí", caption: "Kůže spálená sluncem: na této oblasti žádná masáž." } },
        { p: "Konzultační formulář se ptá také na olej. Mnoho masážních olejů pochází z ořechů, například mandlový, proto se zeptejte, zda klientka nemá alergii na ořechy, a zeptejte se také na vůně a esenciální oleje. Jak poznat případy, kdy je třeba odmítnout jakoukoli službu, najdete v lekci [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "svleka-se-pri-masazi-donaha-zakryti-rucnikem-a-soukromi-klie",
      title: "Svléká se při masáži donaha? Zakrytí ručníkem a soukromí klientky",
      blocks: [
        { p: "Mnoho lidí váhá s objednáním masáže těla, protože nevědí, jak moc se budou muset svléknout nebo jak budou zakryti. Správné zakrytí tuto obavu rozptyluje a lekce ho označuje za nejdůležitější část." },
        {
          ul: [
            "Klientka se svléká sama. Vy odejdete z místnosti a před návratem zaklepete.",
            "Klientka si může ponechat spodní prádlo.",
            "Leží pod velkým ručníkem nebo prostěradlem. Odkrytá je jen oblast, na které se pracuje, a jakmile skončíte, zase ji zakryjete.",
            "Okraje se úhledně přeloží a pevně zastrčí, aby se cítila jistě.",
            "Prsa, genitálie a hýždě se nikdy neodkrývají ani se jich nedotýkáte.",
            "Když se otáčí, prostěradlo ji udržuje zakrytou.",
          ],
        },
        { img: { src: img("gap-khan-phu-ngang-eo-khi-massage-lung"), alt: "Masérka přeložila okraj velkého bílého ručníku dolů k pasu klientky ležící na břiše, odkrytá zůstala jen záda, obličej odpočívá v otvoru lůžka", caption: "Při práci na zádech jsou odkrytá jen záda: ručník je přeložený v pase a po stranách zastrčený." } },
        { p: "Konzultační formulář se ptá i na oblasti, které klientka nechce masírovat. Může odmítnout kteroukoli oblast a masáž kdykoli ukončit." },
        { note: "Než přejdete na novou oblast, řekněte krátkou větu, například „Teď se pustím do nohou“. Klientka tak nikdy není překvapená a vždy se cítí respektovaná.", kind: "tip", title: "Z praxe" },
        { img: { src: img("giu-khan-che-khi-khach-tro-minh"), alt: "Masérka stojí vedle lůžka a zvedá okraj velkého bílého ručníku, aby se klientka mohla pod ním otočit a zůstat přitom úplně zakrytá", caption: "Otočení: ručník se zvedne jen tolik, aby to šlo, a klientka se pod ním otočí." } },
      ],
    },
    {
      id: "hlavni-tahy-jejich-smer-a-oblasti-kterym-se-vyhnout",
      title: "Hlavní tahy, jejich směr a oblasti, kterým se vyhnout",
      blocks: [
        {
          table: {
            head: ["Tah", "Jak", "Kde a kdy"],
            rows: [
              ["Dlouhé tahy (efleurage)", "Celá dlaň klouže dlouze", "Na začátku, k prohřátí svalů a ke spojení pohybů"],
              ["Hnětení", "Sval se jemně zvedá mezi palcem a prsty, jako když se hněte těsto", "Silné svaly, například ramena a lýtka"],
              ["Malé kruhy", "Malé kruhy palcem", "Napnutá místa"],
              ["Lehké poklepávání", "Rychlé, hranou ruky nebo prohnutou dlaní", "K ukončení oblasti"],
            ],
          },
        },
        { img: { src: img("vuot-dai-doc-lung-bang-long-ban-tay"), alt: "Masérka se natahuje dopředu, obě dlaně jí kloužou po zádech klientky ležící na břiše, od pasu dolů ji zakrývá bílý ručník", caption: "Dlouhé tahy celou dlaní otevírají masáž a prohřívají svaly." } },
        { h3: "Směr a kam netlačit" },
        {
          ul: [
            "**Paže a nohy:** dlouhé tahy jdou směrem k srdci, od kotníku ke kolenu a od zápěstí k lokti.",
            "**Páteř:** nikdy na ni netlačte, pracujte jen vedle ní.",
            "**Bedra nad ledvinami:** pracujte lehce.",
            "**Podkolenní jamka, podpaží, přední strana krku, třísla:** vyhněte se jim, protože tam jsou cévy a nervy blízko povrchu.",
          ],
        },
      ],
    },
    {
      id: "musi-masaz-bolet-tlak-a-drzeni-tela-masera",
      title: "Musí masáž bolet? Tlak a držení těla maséra",
      blocks: [
        { p: "Masáž má být příjemná. Klientka může cítit trochu napětí, ale ne bolest, a neexistuje, že by to muselo bolet, aby to fungovalo. Ptejte se jí na začátku, po několika minutách a při změně oblasti. Zároveň ji sledujte: napnutí, zadržený dech nebo přitažené nohy znamenají, že je tlak příliš silný." },
        { p: "U napnutého svalu je reflex začínajícího maséra tlačit silněji. Správný postup je opačný: čím je sval napnutější, tím pomaleji postupujete." },
        { h3: "Vaše držení těla rozhoduje o tom, jak dlouho můžete tuto práci dělat" },
        {
          ul: [
            "Výšku lůžka nastavte tak, abyste se nemuseli předklánět.",
            "Stůjte s jednou nohou vpředu a jednou vzadu, s pokrčenými koleny a rovnými zády.",
            "Tlak vychází z váhy vašeho těla, vedené z nohou, ne z napínání ramen a zápěstí.",
            "Chcete-li dosáhnout dál, přistupte blíž, místo abyste se natahovali.",
          ],
        },
        { img: { src: img("tu-the-dung-mot-chan-truoc-khi-massage-body"), alt: "Masérka stojí s jednou nohou vpředu a jednou vzadu, má rovná záda a obě ruce na zádech klientky ležící na břiše na masážním lůžku", caption: "Jedna noha vpředu, jedna vzadu, rovná záda: tlak vychází z nohou." } },
      ],
    },
    {
      id: "poradi-masaze-hygiena-a-rady-po-masazi",
      title: "Pořadí masáže, hygiena a rady po masáži",
      blocks: [
        { p: "Běžné pořadí: klientka leží na břiše pro záda, ramena, krk a zadní stranu nohou. Pak se otočí na záda pro přední stranu nohou, paže, potom ramena a krk. Každý salon má své pořadí podle svého ošetření." },
        { p: "Hygiena znamená mýt si ruce před každou klientkou i po ní, pro každou klientku čerstvé prádlo, ručníky a potah na opěrku obličeje a lůžko otřít a vydezinfikovat. Viz také lekce [Mytí rukou a rukavice](lesson:rua-tay-gang-tay)." },
        { h3: "Po masáži k ní buďte upřímní" },
        { p: "Když masáž skončí, pomozte klientce pomalu se posadit, protože rychlé vstání po dlouhém ležení může způsobit závrať. Nabídněte jí sklenici vody. Neříkejte jí, že masáž vyplavuje toxiny. Řekněte jí pravdu: masáž uvolňuje a je příjemná a po silnějším tlaku může být druhý den mírně pobolívat." },
        { img: { src: img("moi-khach-ly-nuoc-sau-khi-massage-body"), alt: "Klientka v bílém županu sedí na kraji lehátka a přebírá sklenici vody od usmívající se masérky" } },
        { p: "Ve VaraaAi si do interních poznámek u klientky v [seznamu klientů](lesson:khach-hang) zapíšete tlak, který má ráda, oblasti, kterým se vyhnout, a olej, který jste použili. Až [přidáte masáž jako službu](lesson:dich-vu) na rezervační stránku, nastavte délku podle ošetření ve vašem salonu." },
      ],
    },
  ],
  faq: [
    {
      q: "Co je švédská masáž?",
      a: "Ve spa se masáží těla obvykle myslí klasická masáž, zvaná také švédská: dlouhé tahy, hnětení, malé kruhy a lehké poklepávání po zádech, ramenou, nohou a pažích, které pomáhají klientce uvolnit se. Podle ošetření trvá od půl hodiny do hodiny a půl. Je to relaxační masáž, ne léčba zranění.",
    },
    {
      q: "Musí masáž bolet, aby účinkovala?",
      a: "Ne. Masáž má být příjemná, snad s trochou napětí, ale nikdy bolest. Pokud se klientka napíná, zadržuje dech nebo přitahuje nohy, je tlak příliš silný. U napnutého svalu masér zpomalí, místo aby tlačil silněji.",
    },
    {
      q: "Kdy na masáž nechodit?",
      a: "Přeobjednejte se, pokud máte horečku, rýmu, necítíte se dobře nebo jste pili alkohol. Oblasti s nakažlivým kožním onemocněním, infekcí, otevřenou ránou, spáleninou od slunce nebo čerstvým zraněním se nemasírují a na křečové žíly se nikdy netlačí. Po nedávné operaci počkejte na souhlas lékaře; při nezvládnutém onemocnění nebo užívání léků na ředění krve se nejdřív zeptejte lékaře.",
    },
    {
      q: "Smí se masírovat lýtko, které je na jedné straně oteklé, bolestivé a teplé?",
      a: "Nikdy. Jedno lýtko nebo stehno oteklé, bolestivé, teplé, zarudlé nebo ztmavlé může být příznakem krevní sraženiny v žíle. Dotyčný má ještě týž den navštívit lékaře. Při dušnosti nebo bolesti na hrudi volejte 112 nebo tísňové číslo v místě, kde se nacházíte.",
    },
    {
      q: "Musím se při masáži těla úplně svléknout?",
      a: "Klientka se svléká sama a může si ponechat spodní prádlo. Po celou masáž leží pod velkým ručníkem nebo prostěradlem; masér odkrývá jen masírovanou oblast a hned ji zase zakryje. Prsa, genitálie a hýždě se nikdy neodkrývají ani se jich nedotýká a klientka může odmítnout kteroukoli oblast.",
    },
    {
      q: "Vyplavuje masáž toxiny? Je normální, že druhý den bolí svaly?",
      a: "Masér ve spa by neměl tvrdit, že masáž vyplavuje toxiny. Masáž uvolňuje a je příjemná. Po silnějším tlaku může být druhý den mírná bolestivost. Silnou bolest nebo modřiny je třeba nahlásit salonu.",
    },
  ],
  related: ["spa-massage-body", "spa-massage-mat-hieu-dung", "khi-nao-khong-lam", "xu-ly-su-co"],
};

export default article;

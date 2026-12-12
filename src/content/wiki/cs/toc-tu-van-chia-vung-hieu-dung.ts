import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/toc-tu-van-chia-vung-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "konzultace-u-kadernice",
  lesson: "toc-tu-van-chia-vung-hieu-dung",
  category: "hair",
  title: "Konzultace u kadeřnice před střihem: orientační body, čtení vlasů a 5 pojmů při stříhání",
  metaTitle: "Konzultace u kadeřnice před střihem: co se kontroluje",
  metaDescription:
    "Konzultace u kadeřnice pro kadeřnice: domluva délky orientačními body, tvar obličeje, hustota, struktura a víry, mokré a suché vlasy a pojmy zvedání a tahu.",
  keyword: "konzultace u kadeřnice",
  keywords: [
    "otázky při konzultaci u kadeřnice",
    "co říct kadeřnici",
    "stříhat kudrnaté vlasy za mokra nebo za sucha",
    "vír ve vlasech",
    "co je vodicí linie při stříhání",
    "co je zvedání vlasů při stříhání",
    "křížová kontrola střihu",
  ],
  excerpt: "Mnoho střihů se pokazí v prvních pěti minutách, ještě než se vezmou nůžky. Jak domluvit délku, přečíst vlasy, dokud jsou suché, a naučit se slova, která používá každý střih.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-toc-tu-van-cho-khach-truoc-guong-salon"),
    alt: "Kadeřnice s hnědým bobem stojí za klientkou s dlouhými blond vlasy u oválného zrcadla ve zlatém rámu v salonu v pařížském stylu, obě se usmívají",
  },
  takeaways: [
    "Délku nedomlouvejte slovy jako trochu, hodně, krátce nebo dlouze. Použijte číslo nebo **orientační bod** na klientce: bradu, rameno, klíční kost.",
    "Vlasy čtěte **dokud jsou suché**: tvar obličeje, tvar hlavy, hustotu, strukturu, kudrnatost a směr růstu.",
    "Vlnité a kudrnaté vlasy se **při schnutí zkrátí**. Stříhejte delší, než chcete, nebo je stříhejte v suchu technikou, kterou ovládáte.",
    "Kde je vír, nechte vlasy o trochu delší nebo stříhejte po směru růstu.",
    "Pět slov, která používá každý střih: **vodicí linie, úhel zvedání, přesměrování, tah, křížová kontrola**.",
  ],
  intro: [
    "Konzultace u kadeřnice je část návštěvy, která probíhá dřív, než kadeřnice vezme nůžky, a právě tady se spousta střihů pokazí. Nůžky za to nemohou. Chyba vzniká v prvních pěti minutách, kdy kadeřnice a klientka použijí stejné slovo a představují si dvě různé délky.",
    "Článek vychází z lekce VaraaAi Academy „Konzultace a rozdělení vlasů: porozumět jim pro přesný střih“ z kurzu Kadeřnictví. Na konci budete vědět, na co se ptát, jak domluvit délku, kterou nelze špatně pochopit, jak přečíst vlasy dřív, než se namočí, a co znamená pět pojmů, které se vracejí v každé další lekci o stříhání.",
  ],
  sections: [
    {
      id: "proc-se-tolik-strihu-pokazi-uz-pri-konzultaci",
      title: "Proč se tolik střihů pokazí už při konzultaci",
      blocks: [
        { p: "Stává se to pořád. Klientka řekne „jen trochu ubrat“. Pro klientku trochu znamená jeden centimetr. Pro kadeřnici může trochu znamenat pět. Po střihu je klientka nespokojená a kadeřnice netuší, co se stalo." },
        { p: "Lekce z toho vyvozuje jedno jednoduché pravidlo: nemluvte slovy jako trochu, hodně, krátce nebo dlouze. Každý je slyší jinak. Číslo nebo konkrétní bod na těle klientky znamená pro obě totéž." },
      ],
    },
    {
      id: "otazky-pri-konzultaci-u-kadernice-a-jak-domluvit-delku",
      title: "Otázky při konzultaci u kadeřnice a jak domluvit délku",
      blocks: [
        { p: "Úplná konzultace zahrnuje tři věci." },
        {
          ol: [
            "Zeptejte se, co se klientce na jejích vlasech teď líbí a nelíbí, a požádejte o referenční fotografii.",
            "Délku domluvte číslem nebo **orientačním bodem** na klientce: po bradu, na ramena, do výšky klíční kosti.",
            "Zvedněte pramen vlasů, přidržte ho přesně v tom bodě a zeptejte se znovu.",
          ],
        },
        { img: { src: img("thong-nhat-do-dai-toc-bang-diem-cham-ngang-vai"), alt: "Kadeřnice drží pramen dlouhých blond vlasů klientky mezi dvěma prsty v úrovni ramen, zatímco se klientka dívá do oválného zrcadla ve zlatém rámu", caption: "Pramen přidržte na orientačním bodě a zeptejte se znovu: nová délka končí tady." } },
        { note: "Vždy zopakujte, na čem jste se domluvili, vlastními slovy: „Takže stříháme po rameno, že?“ Jedna otázka zachrání celou nešťastnou návštěvu.", kind: "tip", title: "Jedna otázka zpět" },
        { h3: "Zeptejte se na každodenní život klientky" },
        { p: "Fouká si vlasy doma, kolik času jim ráno věnuje, často si je svazuje, sportuje? Účes, který v salonu vypadá skvěle, ale klientka ho doma nezvládne zopakovat, je účes, který ji za pár dní přestane bavit." },
      ],
    },
    {
      id: "cteni-vlasu-dokud-jsou-suche-tvar-obliceje-hustota-struktura",
      title: "Čtení vlasů, dokud jsou suché: tvar obličeje, hustota, struktura a víry",
      blocks: [
        { p: "Stáhněte všechny vlasy dozadu a podívejte se na obličej: kulatý, dlouhý, hranatý nebo oválný. Linie střihu, objem a místo, kde vlasy končí, mohou obličej prodloužit nebo zakulatit. Stejně se podívejte na tvar hlavy. Někdo je vzadu na hlavě docela plochý; nechte tam víc váhy a hlava bude vypadat kulatější a hezčí." },
        {
          table: {
            head: ["Co číst", "Jak to zjistit", "Co to znamená pro střih"],
            rows: [
              ["Hustota", "Udělejte pěšinku a podívejte se, kolik pokožky hlavy je vidět", "Ukáže, zda jsou vlasy husté, nebo řídké"],
              ["Jemná struktura", "Prohlédněte a ohmatejte pramen", "Je vidět každá linie nůžek; malá chyba je hned vidět"],
              ["Hrubá struktura", "Prohlédněte a ohmatejte pramen", "Tuhé a snadno stojí"],
              ["Kudrnatost", "Rovné, vlnité nebo kudrnaté", "Každé potřebuje jiný způsob stříhání"],
            ],
          },
        },
        { img: { src: img("re-ngoi-xem-mat-do-toc-va-da-dau"), alt: "Kadeřnice oběma rukama dělá rovnou pěšinku na temeni blond klientky a ukazuje čistou linii pokožky hlavy a hustotu vlasů na každé straně", caption: "Pěšinka ukazuje hustotu vlasů a stav pokožky hlavy." } },
        { h3: "Víry a směr růstu vlasů" },
        { p: "Začínající kadeřnice často přehlédnou směr, kterým vlasy rostou. Skoro každý má vír na temeni. Mnoho lidí má vír i v zátylku nebo na linii vlasů vpředu. Na těchto místech vlasy neleží tak, jak byste chtěli, a když je ostříháte příliš krátce, stojí rovně nahoru." },
        { img: { src: img("xoay-toc-o-dinh-dau-khach-nam"), alt: "Pohled shora zezadu na temeno muže s tmavě hnědými vlasy, vlasy se vějířovitě rozbíhají ve spirále z jednoho bodu", caption: "Vír na temeni: vlasy se rozbíhají z jednoho bodu a neleží tak, jak kadeřnice chce." } },
        { p: "Než začnete stříhat, rozčešte vlasy několika směry a sledujte, jak přirozeně padají. Nad vírem se vlasy obvykle nechávají o trochu delší, nebo se stříhají po směru růstu." },
      ],
    },
    {
      id: "mokre-a-suche-vlasy-jak-strihat-kudrnate-vlasy",
      title: "Mokré a suché vlasy: jak stříhat kudrnaté vlasy",
      blocks: [
        { p: "Mokré vlasy jsou těžké, natahují se do rovna a vypadají delší. Vlnité a kudrnaté vlasy se při schnutí zkrátí, někdy hodně. Kudrna natažená pod ramena může po vyschnutí skončit u brady." },
        { img: { src: img("toc-xoan-khi-uot-keo-thang-dai-qua-vai"), alt: "Žena s kaštanovými kudrnatými vlasy těsně po mytí, mokré vlasy jsou tmavé, zatímco kadeřnice jeden mokrý pramen vytahuje přímo dolů za rameno", caption: "Kudrnaté vlasy v mokru: natažené do rovna sahají za rameno." } },
        { img: { src: img("toc-xoan-khi-kho-co-len-ngang-cam"), alt: "Tytéž kaštanové kudrnaté vlasy po vyschnutí, kudrny vyskakují mezi bradou a ramenem a kadeřnice jednu kudrnu podpírá na konečcích prstů", caption: "Tytéž vlasy v suchu: kudrny vyskočí a sedí mnohem výš." } },
        { p: "U kudrnatých vlasů proto máte dvě možnosti: stříhat delší, než chcete, nebo je stříhat v suchu technikou, kterou ovládáte. Vždycky můžete ubrat víc, ale ostříhané vlasy se vrátit nedají." },
      ],
    },
    {
      id: "zkontrolujte-pokozku-hlavy-pred-mytim-a-myjte-jemne",
      title: "Zkontrolujte pokožku hlavy před mytím a myjte jemně",
      blocks: [
        { p: "Před mytím si prohlédněte pokožku hlavy. Otevřená rána, zánět, zarudlá a oteklá kůže, hnis nebo vši znamenají, že se služba neprovádí. Mluvte s klientkou potichu a v soukromí a doporučte jí návštěvu lékaře; nenechte ji stydět se před ostatními. Jak říct ne, je v lekci [Kdy službu neprovádět](lesson:khi-nao-khong-lam)." },
        { p: "Pro klientku je mytí nejpříjemnější chvíle návštěvy. Pro kadeřnici je to chvíle, kdy klientka rozhoduje, zda jste pečliví, nebo ne. Několik věcí, kterých si klientka všimne hned:" },
        {
          ul: [
            "Vodu vyzkoušíte na vlastním zápěstí, než se dotkne klientky, a pak se zeptáte, zda je teplota správná. Teplota z vodovodu se může náhle změnit a každý vnímá teplo jinak.",
            "Ručník chrání límec před vlhkostí a krk pohodlně leží v umyvadle, nic do něj netlačí.",
            "Pokožka hlavy se masíruje bříšky prstů, nikdy nehty.",
            "Při oplachování jedna ruka chrání linii vlasů, aby voda netekla do obličeje a uší.",
            "Vlasy se osušují ručníkem jemným přitlačením, nikdy třením. Tření vlasy zamotává a zdrsňuje kutikulu každého vlasu.",
          ],
        },
        { p: "Pořadí každého kroku u umyvadla, jak rozčesat vlasy a jak udělat každou pěšinku je v praktickém článku [jak rozdělit vlasy před stříháním](lesson:toc-tu-van-chia-vung)." },
      ],
    },
    {
      id: "proc-se-vlasy-pred-strihanim-deli-na-partie",
      title: "Proč se vlasy před stříháním dělí na partie",
      blocks: [
        { p: "Přesně můžete stříhat jen vlasy, které vidíte a které máte pod kontrolou. S rovnými pěšinkami a ne příliš velkými partiemi vždy znovu najdete předchozí střihovou linii." },
        { p: "Nejčastější metoda používá **sedm partií**: vrchní, dvě boční partie nad ušima, dvě horní partie vzadu na temeni a dvě partie v zátylku. Každá partie se úhledně stočí, plocho sepne k hlavě a rozprašovačem se udržuje rovnoměrně vlhká." },
      ],
    },
    {
      id: "vodici-linie-uhel-zvedani-a-dalsi-tri-pojmy-pri-strihani",
      title: "Vodicí linie, úhel zvedání a další tři pojmy při stříhání",
      blocks: [
        { h3: "Vodicí linie" },
        { p: "Vodicí linie je první střih. Každý další střih ji následuje, takže když je vodicí linie špatně, je špatně celý střih." },
        { img: { src: img("duong-chuan-dau-tien-o-gay-khi-cat-toc"), alt: "Detail zátylku klientky: horní partie jsou odsepnuté a kadeřnice drží mezi dvěma prsty tenkou vrstvu vlasů a stříhá rovně napříč", caption: "První střih v zátylku se stává vodicí linií pro každou vrstvu, která se po něm uvolní." } },
        { h3: "Úhel zvedání" },
        { p: "Úhel zvedání je úhel, ve kterém vlasy držíte od hlavy." },
        {
          table: {
            head: ["Úhel zvedání", "Jak se vlasy drží", "Výsledek"],
            rows: [
              ["0°", "Padají přímo dolů", "Linie do jedné délky, váha dole"],
              ["45°", "Zvednuté do poloviny pravého úhlu", "Nízké vrstvy, které si drží váhu"],
              ["90°", "V pravém úhlu k pokožce hlavy", "Rovnoměrné vrstvy sledující tvar hlavy"],
              ["180°", "Zvednuté přímo nahoru", "Vlasy pod tím jsou delší: dlouhé vrstvy"],
            ],
          },
        },
        { img: { src: img("goc-nang-90-do-toc-vuong-goc-voi-da-dau"), alt: "Pohled z boku: kadeřnice táhne mezi dvěma prsty vlhkou partii zpoza temene klientky přímo ven, v pravém úhlu k hlavě", caption: "Zvedání 90°: partie se drží v pravém úhlu k pokožce hlavy." } },
        { p: "Úhel zvedání je nejdůležitější u vrstvených střihů; viz [vrstvený střih](lesson:cat-nu-tang-hieu-dung)." },
        { h3: "Přesměrování, tah a křížová kontrola" },
        {
          ul: [
            "**Přesměrování** znamená táhnout vlasy pryč z místa, kam přirozeně padají, směrem k vodicí linii. Kterým směrem vlasy přesměrujete, v opačném směru postupně přibývá délka.",
            "**Tah** je to, jak pevně partii držíte: rovnoměrně a středně. Když příliš napnete, zvlášť u mokrých nebo kudrnatých vlasů nebo kolem uší, po vyschnutí vlasy vyskočí kratší, než bylo zamýšleno.",
            "**Křížová kontrola** znamená, že když jste střihli v jednom směru, vlasy rozdělíte opačným směrem, abyste střih zkontrolovali, a pak porovnáte levou a pravou stranu.",
          ],
        },
        { img: { src: img("so-hai-ben-toc-de-kiem-tra-sau-khi-cat"), alt: "Kadeřnice stojí za klientkou a drží dva prameny z obou stran jejího obličeje ve stejné výšce před hrudníkem a v zrcadle porovnává délku", caption: "Porovnání levé a pravé strany v zrcadle je poslední část křížové kontroly." } },
        { note: "Ve VaraaAi zapište domluvenou délku, případné víry a typ vlasů do poznámek v [kartě klientky](lesson:khach-hang), aby příště věděl každý, kdo bude s klientkou pracovat. Když střih nastavujete jako [službu](lesson:dich-vu), zahrňte do jeho doby mytí a rozdělení vlasů.", kind: "tip", title: "Zapište si to pro příště" },
        { note: "Kondicionér nechte působit po dobu podle návodu k přípravku. Hygienická pravidla se v jednotlivých zemích liší. Tento článek je pomůcka pro výuku, ne licence k výkonu povolání.", kind: "info", title: "Pozor" },
      ],
    },
  ],
  faq: [
    {
      q: "Jaké otázky položit při konzultaci u kadeřnice?",
      a: "Zeptejte se, co se klientce na jejích současných vlasech líbí a nelíbí, požádejte o referenční fotografii a pak se zeptejte na její rutinu doma: fouká si vlasy, kolik času jim ráno věnuje, svazuje si je, sportuje? Pak domluvte délku číslem nebo orientačním bodem na klientce a zopakujte jí ji.",
    },
    {
      q: "Klientka řekne „jen trochu ubrat“. Kolik ostříhat?",
      a: "Nehádejte. Trochu může znamenat pro klientku jeden centimetr a pro kadeřnici pět. Pramen přidržte na konkrétním bodě, například na rameni nebo v úrovni klíční kosti, a před střihem se klientky znovu zeptejte.",
    },
    {
      q: "Mají se kudrnaté vlasy stříhat za mokra, nebo za sucha?",
      a: "Kudrnaté a vlnité vlasy se při schnutí zkrátí, někdy mnohem víc, než vypadaly v mokru. Pokud je stříháte za mokra, nechte je delší, než chcete, a nenapínejte je. Druhou možností je stříhat je v suchu technikou, na kterou je kadeřnice vyškolená.",
    },
    {
      q: "Jak ostříhat vlasy s vírem?",
      a: "Před stříháním vlasy rozčešte několika směry a podívejte se, jak přirozeně padají. Nad vírem se vlasy obvykle nechávají o trochu delší nebo se stříhají po směru růstu, protože příliš krátké stojí rovně nahoru.",
    },
    {
      q: "Co je vodicí linie při stříhání vlasů?",
      a: "Vodicí linie je první střih. Každý další střih se podle ní měří a navazuje na ni, takže vodicí linie musí být přesně na délce, kterou jste s klientkou domluvily.",
    },
    {
      q: "Jaký je rozdíl mezi zvedáním 0°, 45°, 90° a 180°?",
      a: "Při 0° vlasy padají přímo dolů a dávají linii do jedné délky s váhou dole. 45° dává nízké vrstvy, které si drží váhu. Při 90° se vlasy drží v pravém úhlu k pokožce hlavy, což dává rovnoměrné vrstvy sledující tvar hlavy. Při 180° se zvedají přímo nahoru a vlasy pod tím postupně přibývají na délce, což dává dlouhé vrstvy.",
    },
  ],
  related: ["toc-tu-van-chia-vung", "cat-nu-bang-hieu-dung", "cat-nu-tang-hieu-dung", "cat-nam-co-ban-hieu-dung"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-body/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "masaz-celeho-tela-postup",
  lesson: "spa-massage-body",
  category: "spa",
  title: "Masáž celého těla: postup ve 13 krocích pro relaxační masáž zad, ramen, nohou a paží",
  metaTitle: "Masáž celého těla: postup ve 13 krocích od zad po nohy",
  metaDescription:
    "Masáž celého těla postup ve spa: konzultace, zakrytí ručníkem, hlazení zad, hnětení ramen, lopatky, nohy, otočení klientky, paže a úklid, krok za krokem.",
  keyword: "masáž celého těla postup",
  keywords: [
    "jak správně masírovat záda",
    "jak masírovat záda postup",
    "celková masáž těla",
    "relaxační masáž",
    "masáž nohou směrem k srdci",
    "masáž pro začátečníky",
  ],
  excerpt: "Základní relaxační masáž zad, ramen, nohou a paží krok za krokem: jak zakrýt jednotlivé oblasti, směr tahů, místa, na která se nikdy netlačí, a šest chyb, které si klienti pamatují.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("massage-body-thu-gian-vuot-lung-cho-khach"),
    alt: "Masérka se sklání a obě ruce klouzají po zádech klientky, která leží na břiše pod bílým ručníkem, vedle obloukových oken s výhledem na cypřiše",
  },
  takeaways: [
    "Tři věci platí po celou masáž: **zeptejte se, než začnete pracovat**, odkrývejte jen oblast, na které pracujete, a tlak držte příjemný, nikdy bolestivý.",
    "Olej načerpejte do dlaní a ohřejte ho; nikdy ho nelijte přímo na záda klientky. Od prvního dotyku mějte vždy jednu ruku na klientce.",
    "Záda hlaďte od beder nahoru **po obou stranách páteře**, zhruba třikrát až pětkrát, a tlak postupně zvyšujte. Na samotnou páteř nikdy netlačte.",
    "Nohy a paže: hlaďte směrem k srdci a odkrývejte vždy jednu nohu nebo jednu paži. Vyhněte se podkolenní jamce, viditelným žilám a podpaží.",
    "Na napnutém svalu zpomalte a zůstaňte o něco déle; netlačte silněji, než je klientce příjemné.",
  ],
  intro: [
    "Masáž celého těla a její postup ve spa se dají shrnout do několika kroků: tahy po zádech, hnětení ramen, kruhy kolem lopatek, nohy a paže. To, co si klientka po masáži zapamatuje, se skrývá v detailech kolem těch pohybů: zda jste měli teplé ruce, zda byl ručník pevně zastrčený a zda jste se zeptali na tlak.",
    "Tento článek vychází z lekce VaraaAi Academy „Základy masáže těla krok za krokem“ v kurzu Spa a péče o pleť, tedy relaxační masáže zaměřené na záda, ramena a nohy. Na konci zvládnete provést celou masáž ve třinácti krocích, zakrýt každou oblast a budete znát místa, na která se nesmí tlačit. Přesná délka a pořadí se řídí ošetřením ve vašem salonu.",
  ],
  sections: [
    {
      id: "tri-pravidla-pro-kazdou-masaz-tela",
      title: "Tři pravidla pro každou masáž těla",
      blocks: [
        {
          ol: [
            "**Zeptejte se, než začnete.** Na zdraví, léky, alergie, oblasti, které klientka nechce masírovat, a pak při práci na tlak.",
            "**Odkrývejte jen oblast, na které pracujete.** Zbytek těla zůstává vždy pod ručníkem.",
            "**Příjemný tlak, nikdy bolest.**",
          ],
        },
        { p: "Součástí masáže je i místnost. Musí být teplá a tichá, protože studené svaly se těžko uvolňují. Lůžko, opěrka obličeje a ručníky jsou připravené ještě před příchodem klientky." },
        { img: { src: img("phong-massage-chuan-bi-giuong-khan-va-dau"), alt: "Masážní místnost s krémovými kamennými stěnami a lůžkem povlečeným bíle s otvorem pro obličej, vedle něj malý stolek se stohem bílých ručníků a skleněnou lahvičkou s pumpičkou na olej", caption: "Čisté prostěradlo, čerstvý potah na opěrku obličeje, velký ručník, podložka a olej v lahvičce s pumpičkou." } },
        { p: "Tento článek je praktická část. Důvody každého pravidla, případy, kdy masáž odmítnete, a varovné příznaky krevní sraženiny v noze vysvětluje článek [Co je švédská masáž a kdy masírovat nesmíte](lesson:spa-massage-body-hieu-dung). Přečtěte si ho před první klientkou." },
      ],
    },
    {
      id: "zakryti-rucnikem-pri-masazi-jednotlivych-oblasti",
      title: "Zakrytí ručníkem při masáži jednotlivých oblastí",
      blocks: [
        { p: "Zakrytí se mění podle oblasti, na které pracujete, ale zásada zůstává stejná: odkryjte jen tolik, kolik je nutné, pevně zastrčte a po dokončení zase zakryjte, než odkryjete cokoli dalšího." },
        {
          table: {
            head: ["Oblast", "Jak odkrýt"],
            rows: [
              ["Záda", "Ručník přeložte dolů k pasu, odkryjte jen záda, na obou stranách pevně zastrčte"],
              ["Zadní strana nohou", "Jen jedna noha, od kotníku těsně nad koleno. Druhá noha zůstává zakrytá"],
              ["Otočení", "Ručník zvedněte jen natolik, aby to šlo, jednu stranu přidržte u lůžka, klientka se otočí pod ním"],
              ["Přední strana nohou", "Stejně jako zadní: vždy jedna noha"],
              ["Paže", "Odkryjte jednu paži a položte ji na ručník. Zakryjte ji, než se pustíte do druhé"],
            ],
          },
        },
        { img: { src: img("chi-mo-khan-mot-chan-khi-massage"), alt: "Klientka leží na břiše úplně zakrytá bílým ručníkem, jen jedna noha je odkrytá od kotníku těsně nad koleno, ruce masérky spočívají na lýtku", caption: "Odkrytá je jen jedna noha; druhá noha a tělo zůstávají pod ručníkem." } },
      ],
    },
    {
      id: "kam-nikdy-netlacit-a-kde-pracovat-jemne",
      title: "Kam nikdy netlačit a kde pracovat jemně",
      blocks: [
        {
          table: {
            head: ["Oblast", "Jak pracovat"],
            rows: [
              ["Páteř", "Nikdy na ni netlačte. Pracujte jen po obou stranách"],
              ["Bedra nad ledvinami", "Jen lehké tahy, žádné bušení ani silné klepání"],
              ["Zadní strana krku", "Vždy lehčeji než na zádech. Žádný tlak na přední stranu krku, žádné kroucení ani lupání"],
              ["Podkolenní jamka", "Vyhněte se jí"],
              ["Viditelné žíly na nohou", "Netlačte na ně"],
              ["Holenní kost", "Netlačte na ni"],
              ["Vnitřní strana stehna, podpaží", "Vyhněte se jim"],
            ],
          },
        },
        { note: "Pokud je jedno lýtko oteklé, zarudlé a teplé, nemasírujte a klientce doporučte, aby ihned vyhledala lékaře. Kroucení krku nebo luskání krční páteře do relaxační masáže nepatří. Pravidla a názvy povolání v masážích se v jednotlivých zemích liší; tento článek je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "Hranice relaxační masáže" },
      ],
    },
    {
      id: "sest-chyb-ktere-si-klienti-pamatuji-dlouho",
      title: "Šest chyb, které si klienti pamatují dlouho",
      blocks: [
        {
          table: {
            head: ["Chyba", "Co dělat místo toho"],
            rows: [
              ["Lití studeného oleje přímo na záda", "Olej načerpejte do dlaní a ohřejte ho, než se dotknete"],
              ["Zvednutí obou rukou a jejich náhlé položení zpět", "Při střídání pohybů mějte vždy jednu ruku na klientce"],
              ["Odkrývání většího místa, než na jakém se pracuje", "Odkryjte jen tolik, kolik je nutné, a okraje pevně zastrčte"],
              ["Tlačení na páteř", "Pracujte jen po obou jejích stranách"],
              ["Neustálé povídání, když si klientka chce odpočinout", "Zeptejte se jen na to, co potřebujete vědět, a pak ji nechte být"],
              ["Zapomenutí zeptat se na tlak", "Zeptejte se po prvních tazích po zádech a znovu při hnětení ramen"],
            ],
          },
        },
        { p: "Vyhněte se těmto šesti chybám a klientka vás už vidí jako opravdového profesionála." },
      ],
    },
    {
      id: "po-masazi-rady-a-poznamky-pro-priste",
      title: "Po masáži: rady a poznámky pro příště",
      blocks: [
        { p: "Rada po masáži je krátká a upřímná: druhý den může být mírná bolestivost, zvlášť po silnějším tlaku. Skutečnou bolest nebo modřiny má klientka salonu nahlásit." },
        { p: "Než místnost uklidíte, poznamenejte si tři věci: tlak, který klientka má ráda, oblasti, kterým se vyhnout, a olej, který jste použili. Ve VaraaAi je zapíšete do interních poznámek u klientky v [seznamu klientů](lesson:khach-hang). Další návštěvu lze domluvit, dokud je klientka u recepce, rovnou v [kalendáři rezervací](lesson:lich-hen) salonu." },
      ],
    },
  ],
  howTo: {
    title: "Kroky masáže těla popořadě",
    id: "kroky-masaze-tela-poporade",
    after: "tri-pravidla-pro-kazdou-masaz-tela",
    lead: "Třináct kroků odpovídá pořadí videa v lekci: klientka nejdřív leží na břiše pro záda, ramena a nohy, pak se otočí na záda pro paže a ramena.",
    supplies: [
      "Masážní lůžko s nastavitelnou výškou a otvorem pro obličej",
      "Čisté prostěradlo, čerstvý potah na opěrku obličeje, velký ručník a podložka",
      "Masážní olej v lahvičce s pumpičkou",
      "Konzultační formulář",
      "Pitná voda pro klientku po masáži",
      "Prádelní koš s víkem a dezinfekce povrchů",
    ],
    steps: [
      {
        name: "Připravte místnost",
        text: "Místnost udělejte teplou a tichou. Lůžko i opěrku obličeje otřete a vydezinfikujte, položte čisté prostěradlo a čerstvý potah na opěrku a připravte velký ručník a podložku. Výšku lůžka nastavte podle sebe, abyste mohli pracovat bez předklánění.",
        image: { src: img("lau-khu-khuan-giuong-massage"), alt: "Masérka v černých rukavicích otírá masážní lůžko papírovým ubrouskem a lahvičkou s rozprašovačem, zatímco kolegyně za ní vytahuje novou roli papírového podkladu" },
      },
      {
        name: "Proveďte konzultaci před začátkem",
        text: "Zeptejte se na zdraví, léky, alergii na olej a ořechy, nedávná zranění či operace a oblasti, které klientka nechce masírovat. Na křečové žíly se nikdy netlačí; pokud je jedno lýtko oteklé, zarudlé a teplé, nemasírujte a doporučte jí, aby ihned vyhledala lékaře. Pak vysvětlete, jak bude zakrytá, jaký bude tlak a že vás může kdykoli požádat, abyste přestali.",
      },
      {
        name: "Nechte klientku svléknout se o samotě",
        text: "Odejděte z místnosti. Požádejte klientku, aby si lehla na břicho s obličejem v otvoru a s velkým ručníkem až k ramenům; spodní prádlo si může nechat. Zaklepejte a počkejte na odpověď, než vstoupíte. Umyjte si ruce mýdlem, osušte je a promněte je do tepla.",
      },
      {
        name: "Zakryjte ručníkem a odkryjte jen záda",
        text: "Ručník přeložte dolů k pasu a na obou stranách ho pevně zastrčte. Pokud si klientka přeje, podložte jí kotníky malou podložkou, aby jí bylo pohodlněji. Zeptejte se, zda jí je dost teplo, protože svaly se těžko uvolňují, když je tělu zima.",
      },
      {
        name: "Naberte olej a proveďte první dotek",
        text: "Do dlaní načerpejte trochu oleje a ohřejte ho; nikdy ho nelijte přímo na záda klientky. Obě ruce velmi lehce položte na záda a na chvíli se nehýbejte. Od této chvíle, kdykoli měníte pohyb, držte na klientce jednu ruku.",
        image: { src: img("dat-hai-tay-len-lung-khach-truoc-khi-vuot"), alt: "Masérka lehce položila obě ruce doprostřed zad klientky, která leží na břiše s obličejem v otvoru, od pasu ji zakrývá bílý ručník", caption: "První dotek: obě ruce lehce spočinou a chvíli zůstanou v klidu." },
      },
      {
        name: "Hlaďte záda",
        text: "Obě dlaně putují od beder nahoru po obou stranách páteře k ramenům, kolem po stranách a lehce zpět dolů. Pracujte pomalu, zhruba třikrát až pětkrát, a tlak postupně zvyšujte, aby se svaly prohřály, než půjdete hlouběji. Stůjte s jednou nohou vpředu a jednou vzadu, využívejte váhu těla a mějte rovná záda. Pak se zeptejte, zda je tlak správný.",
      },
      {
        name: "Hněťte ramena a hlaďte zadní stranu krku",
        text: "Sval na horní straně ramen, mezi krkem a ramenem, bývá nejnapnutější. Jemně ho uchopte mezi palec a prsty a hněťte pomalu a rovnoměrně, bez silného tlačení nebo štípání, a znovu se zeptejte na tlak. Na zadní straně krku hlaďte lehce konečky prstů od linie vlasů dolů k ramenům po obou stranách krční páteře, lehčeji než na zádech. Žádný tlak na přední stranu krku a krk klientky nikdy nekruťte ani nelupejte.",
        image: { src: img("nhao-co-vai-khi-massage-body"), alt: "Ruce masérky jemně uchopují sval mezi krkem a ramenem klientky ležící na břiše, záda má odkrytá a od pasu ji zakrývá ručník", caption: "Hnětení horní části ramen: zvedat jemně a pomalu, bez stlačování nebo štípání." },
      },
      {
        name: "Kruhy palci kolem lopatek a vedle páteře",
        text: "Palci dělejte malé kruhy kolem lopatek a po obou stranách páteře, nikdy na samotné páteři. Nad oblastí ledvin v bedrech používejte jen lehké tahy. Na napnutém místě zpomalte a zůstaňte o něco déle, aniž byste tlačili silněji, než je klientce příjemné. Zakončete lehkým poklepáváním, pokud to klientka má ráda, a několika dlouhými tahy, pak záda zase zakryjte.",
        image: { src: img("xoa-vong-quanh-xuong-ba-vai"), alt: "Pohled shora: dvě ruce masérky spočívají kolem lopatek na zádech klientky ležící na břiše, po obou stranách páteře" },
      },
      {
        name: "Masírujte zadní stranu nohou",
        text: "Odkryjte jen jednu nohu, od kotníku těsně nad koleno, a ručník pevně zastrčte. Hlaďte od kotníku nahoru ke kolenu, tedy směrem k srdci, pak lýtko jemně hněťte, obě ruce se střídají ve zvedání svalu a jeho pouštění. Vyhněte se podkolenní jamce a netlačte na viditelné žíly. Nohu znovu zakryjte, než odkryjete druhou.",
        image: { src: img("vuot-bap-chan-tu-co-chan-len-goi"), alt: "Detail dvou rukou masérky kolem lýtka klientky ležící na břiše, hladí od kotníku ke kolenu, nad kolenem je pevně omotaný bílý ručník", caption: "Hladit od kotníku ke kolenu, směrem k srdci." },
      },
      {
        name: "Pomozte klientce otočit se",
        text: "Ručník zvedněte jen natolik, aby to šlo, jednu stranu pevně přidržte u lůžka a dívejte se směrem k obličeji klientky. Požádejte ji, aby se pod ručníkem otočila na záda, takže je po celou dobu zakrytá. Pokud si přeje, podložte jí kolena podložkou. Pokud ošetření zahrnuje přední stranu nohou, pracujte stejně jako vzadu: vždy jedna noha, od kotníku ke kolenu, žádný tlak na holenní kost a vyhněte se vnitřní straně stehna.",
      },
      {
        name: "Masírujte paže a ramena",
        text: "Odkryjte jednu paži klientky a položte ji na ručník. Jednou rukou lehce přidržte zápěstí a druhou hlaďte od zápěstí nahoru k lokti, směrem k srdci, a vyhněte se podpaží. Paži znovu zakryjte a udělejte druhou. Potom přejděte k hlavě lůžka, položte obě ruce na ramena klientky a na několik nádechů jemně zatlačte dolů.",
        image: { src: img("vuot-canh-tay-tu-co-tay-len-khuyu"), alt: "Klientka leží na zádech zakrytá bílým ručníkem až po klíční kosti, jedna paže je venku nahoře, masérka podpírá její zápěstí a hladí předloktí" },
      },
      {
        name: "Dokončete masáž",
        text: "Nechte ruce na chvíli v klidu na ramenou klientky a pak jí tiše řekněte, že jste skončili. Odejděte, aby se mohla pomalu posadit a obléknout. Nabídněte sklenici vody, zeptejte se, jak se cítí, a zmiňte, že druhý den je možná mírná bolestivost, zatímco skutečnou bolest nebo modřiny je třeba salonu nahlásit. Poznamenejte si tlak, který má ráda, oblasti, kterým se vyhnout, a olej, který jste použili.",
      },
      {
        name: "Uklidťte",
        text: "Prostěradla, ručníky a potah na opěrku obličeje dejte do prádelního koše s víkem. Lůžko a opěrku obličeje otřete a vydezinfikujte, otřete lahvičku s olejem a pak [si umyjte ruce](lesson:rua-tay-gang-tay).",
      },
    ],
  },
  faq: [
    {
      q: "Jak probíhá relaxační masáž celého těla, jaké má kroky?",
      a: "Připravte místnost a lůžko, proveďte konzultaci, nechte klientku svléknout se a lehnout si na břicho, zakryjte ji tak, aby byla odkrytá jen záda, naberte olej, hlaďte záda, hněťte ramena a hlaďte krk, dělejte kruhy palci kolem lopatek, masírujte zadní stranu nohou, pomozte jí otočit se, masírujte paže a ramena a nakonec masáž dokončete a uklidťte. Přesná délka a pořadí se řídí ošetřením v daném salonu.",
    },
    {
      q: "Jakým směrem se hladí záda při masáži?",
      a: "Obě dlaně se pohybují od beder nahoru po obou stranách páteře k ramenům, kolem po stranách a lehce zpět dolů. Pracujte pomalu, zhruba třikrát až pětkrát, a tlak postupně zvyšujte, aby se svaly prohřály. Na samotnou páteř nikdy netlačte a nad oblastí ledvin v bedrech používejte jen lehké tahy.",
    },
    {
      q: "Masírují se nohy a paže nahoru, nebo dolů?",
      a: "Směrem k srdci: na nohou od kotníku ke kolenu, na pažích od zápěstí k lokti. Na nohou se vyhněte podkolenní jamce a netlačte na viditelné žíly ani na holenní kost. Na pažích se vyhněte podpaží.",
    },
    {
      q: "Má se na napnutý, ztuhlý sval tlačit silněji?",
      a: "Ne. Na napnutém místě masér zpomalí a zůstane o něco déle, ale netlačí silněji, než je klientce příjemné. U relaxační masáže je tlak příjemný, nikdy bolestivý.",
    },
    {
      q: "Jak správně zakrýt klientku ručníkem při masáži těla?",
      a: "Klientka leží pod velkým ručníkem a odkrytá je jen oblast, na které se pracuje. Při masáži zad je ručník přeložený k pasu a na obou stranách pevně zastrčený; u nohou se odkrývá vždy jedna noha od kotníku těsně nad koleno. Když se klientka otáčí, ručník se zvedne jen tolik, aby se pod ním mohla otočit a zůstala přitom zakrytá.",
    },
    {
      q: "Je normální, že po masáži těla bolí svaly?",
      a: "Druhý den se může objevit mírná bolestivost, zvlášť po silnějším tlaku. Skutečnou bolest nebo modřiny je třeba nahlásit salonu, který masáž prováděl.",
    },
  ],
  related: ["spa-massage-body-hieu-dung", "spa-massage-mat", "spa-tay-chan", "rua-tay-gang-tay"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-waxing-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-je-depilace-voskem",
  lesson: "spa-waxing-hieu-dung",
  category: "spa",
  title: "Co je depilace voskem: tvrdý nebo měkký vosk, kdo se nesmí depilovat a péče o pokožku po depilaci",
  metaTitle: "Co je depilace voskem: tvrdý a měkký vosk, bezpečnost",
  metaDescription:
    "Co je depilace voskem: tvrdý a měkký vosk, jak dlouhé musí být chloupky, teplota vosku, kdo se nesmí depilovat, proč netrhat přímo nahoru a péče po depilaci.",
  keyword: "co je depilace voskem",
  keywords: [
    "tvrdý a měkký vosk rozdíl",
    "jak dlouhé musí být chloupky na depilaci voskem",
    "kdo se nesmí depilovat voskem",
    "depilace voskem při užívání isotretinoinu",
    "co nedělat po depilaci voskem",
    "zarostlé chloupky po depilaci",
    "popálení voskem co dělat",
  ],
  excerpt: "Depilace voskem udělaná ve spěchu pálí, odírá a zarudne kůži; udělaná správně bolí méně a kůže zůstane hladká. Tento článek vysvětluje drobné návyky, které dělají rozdíl.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-thoa-sap-wax-long-chan-cho-khach"),
    alt: "Terapeutka v černých rukavicích dřevěnou špachtlí nanáší vosk na holeň klientky ležící pod bílým ručníkem, vedle ohřívač vosku na mramorovém vozíku",
  },
  takeaways: [
    "Měkký vosk se používá s pásky a hodí se na velké plochy, například nohy a paže. **Tvrdý vosk** pásek nepotřebuje, méně lpí na kůži a hodí se na podpaží, obočí a horní ret.",
    "Před každou klientkou vyzkoušejte vosk na vnitřní straně vlastního zápěstí a pak na malém místě na kůži klientky. Příliš horký pálí, příliš studený táhne kůži.",
    "Klientka, která užívá **isotretinoin**, se nedepiluje. Nedávný peeling nebo laser, spálení sluncem, porušená kůže, opar, vyrážka, křečové žíly: tu oblast nedepilujte.",
    "Měkký vosk se nanáší po směru růstu chloupků a strhává se proti němu, nízko a téměř rovnoběžně s kůží. Nikdy netrhejte přímo nahoru.",
    "Žádné dvojité namáčení: špachtle, která se dotkla klientky, se nikdy nevrací do kelímku.",
  ],
  intro: [
    "Co je depilace voskem, a tedy volba mezi tvrdým a měkkým voskem, je první rozhodnutí u každé depilační služby. Samotná depilace je jednoduchá: teplý vosk se nanese na kůži, přilne k chloupkům a strhne se. V salonu je to ale služba, která při spěchu nejspíš popálí, odře nebo zarudne kůži klientky. Správně provedená bolí méně, kůže je hladká a klientka se vrací.",
    "Tento článek vychází z lekce VaraaAi Academy „Depilace voskem: pochopte ji pro méně bolesti a bezpečnou pokožku“ v kurzu Spa a péče o pleť, tedy z teoretické poloviny tématu. Na konci budete vědět, jaký vosk použít na kterou oblast, které klientky se nesmějí depilovat, proč záleží na směru tahu a co klientce po depilaci říct. Postup krok za krokem pro holeň, podpaží a obočí najdete v článku [Postup depilace voskem](lesson:spa-waxing). Intimní depilace se tu neprobírá.",
  ],
  sections: [
    {
      id: "mekky-a-tvrdy-vosk-v-cem-se-lisi",
      title: "Měkký a tvrdý vosk: v čem se liší",
      blocks: [
        { p: "Salony používají dva hlavní druhy vosku. Liší se tím, jak se nanášejí a sundávají, a tedy oblastmi, na které se hodí." },
        {
          table: {
            head: ["Porovnání", "Měkký vosk (na pásky)", "Tvrdý vosk"],
            rows: [
              ["Jak se nanáší", "Velmi tenká vrstva", "Silnější"],
              ["Jak se sundává", "Přitlačí se pásek a strhne se", "Bez pásku: ztuhne a zvedne se za okraj"],
              ["Vlastnost", "Rychlý", "Přilne k chloupku, na kůži lpí méně"],
              ["Hodí se", "Na velké plochy, například nohy a paže", "Na malé oblasti s tenkou kůží: podpaží, obočí, horní ret"],
            ],
          },
        },
        { img: { src: img("sap-mem-va-sap-cung-wax-long"), alt: "Dva kelímky s voskem vedle sebe na kamenné ploše: vlevo medově zbarvený měkký vosk se stohem voskových pásků, vpravo růžový tvrdý vosk s kouskem ztuhlého vosku", caption: "Vlevo měkký vosk, který se používá s pásky. Vpravo tvrdý vosk, který ztuhne v kousek, jejž se zvedne." } },
        { p: "Každá značka vosku je jiná, proto se teplota, časování a použití vždy řídí pokyny výrobce." },
      ],
    },
    {
      id: "teplota-vosku-bezpecnostni-pravidlo-cislo-jedna",
      title: "Teplota vosku: bezpečnostní pravidlo číslo jedna",
      blocks: [
        { p: "Velmi časté jsou dva úrazy a oba začínají u kelímku s voskem. Salon je plný, vosk je příliš horký, kosmetička ho nevyzkouší a nanese ho rovnou na nohu klientky: klientka sebou trhne a zůstane jí červený pálivý pruh. Nebo naopak: vosk vychladl, kosmetička strhává pomalu a přímo nahoru, kůže se táhne s ním a druhý den je pohmožděná a odřená." },
        { p: "Každý vosk má svou pracovní teplotu, uvedenou v pokynech výrobce. Nespoléhejte jen na oči. Před každou klientkou:" },
        {
          ol: [
            "Naberte trochu vosku novou špachtlí a vyzkoušejte ho na vnitřní straně vlastního zápěstí.",
            "Vyzkoušejte malé místo na kůži klientky.",
            "Zeptejte se klientky, zda jí nepřipadá příliš horký.",
          ],
        },
        { img: { src: img("thu-nhiet-do-sap-wax-tren-co-tay"), alt: "Ruka v černé rukavici drží dřevěnou špachtli se žlutým voskem a nanáší trochu na vnitřní stranu zápěstí druhé ruky, vedle stojí teplý kelímek s voskem", caption: "Nejdřív vyzkoušejte na vnitřní straně vlastního zápěstí, pak na kůži klientky." } },
        { p: "Vosk se správnou teplotou je teplý a rovnoměrně teče jako med. Příliš horký pálí. Příliš studený táhne kůži a bolí." },
      ],
    },
    {
      id: "jak-dlouhe-musi-byt-chloupky-na-depilaci-voskem-a-jak-pripra",
      title: "Jak dlouhé musí být chloupky na depilaci voskem a jak připravit kůži",
      blocks: [
        { p: "Chloupky musí být dost dlouhé, aby se vosk mohl zachytit, obvykle asi půl centimetru, zhruba jako rýžové zrnko." },
        {
          ul: [
            "**Příliš krátké** a vosk chloupek neudrží. Pokud se klientka právě holila, přeobjednejte ji za několik týdnů.",
            "**Příliš dlouhé** se nejdřív zkrátí, aby to méně bolelo.",
            "**Kůže musí být čistá a suchá:** žádný krém, olej ani pot. Otřete ji čisticím přípravkem před depilací podle pokynů výrobce.",
          ],
        },
      ],
    },
    {
      id: "kdo-se-nesmi-depilovat-voskem-leky-kozni-potize-a-zdravi",
      title: "Kdo se nesmí depilovat voskem: léky, kožní potíže a zdraví",
      blocks: [
        { p: "Před depilací se vždy ptejte na léky, i u stálých klientek. Některé léky způsobují, že je kůže tak tenká a křehká, že ji depilace voskem může strhnout." },
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Užívá lék na akné isotretinoin", "Žádná depilace"],
              ["S isotretinoinem nedávno přestala", "Čekací doba bývá zhruba šest měsíců. Klientka se zeptá lékaře, kdy je depilace zase bezpečná"],
              ["Používá krémy s retinoidy nebo exfoliační kyseliny", "Ošetřenou oblast nedepilujte; řiďte se radou výrobce vosku a lékaře, který přípravek předepsal"],
              ["Nedávný peeling nebo laser, spálení sluncem, porušená kůže, opar, vyrážka", "Tu oblast nedepilujte"],
              ["Křečové žíly", "Přes ně nedepilujte"],
              ["Cukrovka, špatný krevní oběh, tenká kůže, na které snadno vznikají modřiny, léky na ředění krve", "Kůže se hojí pomaleji: postupujte velmi opatrně a doporučte, aby se nejdřív zeptala lékaře"],
            ],
          },
        },
        { p: "U isotretinoinu lekce cituje [doporučení britské NHS](https://www.nhs.uk/medicines/isotretinoin-capsules/common-questions-about-isotretinoin-capsules/): během léčby žádná depilace voskem. Kosmetička nestanovuje diagnózu. V pochybnostech nedepilujte. Jak říct ne, podrobněji probírá lekce [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)." },
        { img: { src: img("tu-van-khach-truoc-khi-wax-long"), alt: "Blonďatá klientka v krémovém županu sedí na kraji lehátka a podává tubu krému terapeutce, která sedí naproti ní", caption: "Než zapnete ohřívač vosku, zeptejte se, jaké léky klientka užívá a co si dává na kůži." } },
        { h3: "U nových klientek nejdřív test snášenlivosti" },
        { p: "U nové klientky, citlivé pleti nebo alergií v minulosti nejdřív udělejte test snášenlivosti. Mnoho vosků obsahuje kalafunu (pryskyřici), na kterou jsou někteří lidé alergičtí. Vyzkoušejte malý kousek na nenápadném místě, obvykle den předem nebo podle pokynů výrobce. Test bez zarudnutí stále není záruka. Viz také lekce [Alergie a chemické látky](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "nanaset-po-smeru-rustu-strhavat-proti-nemu",
      title: "Nanášet po směru růstu, strhávat proti němu",
      blocks: [
        { p: "U techniky depilace voskem záleží na směru nejvíc. Měkký vosk se nanáší po směru růstu chloupků. Strhává se proti směru růstu: rychle a rozhodně, nízko u kůže a téměř rovnoběžně s ní." },
        { img: { src: img("loi-giat-giay-wax-thang-len"), alt: "Terapeutka strhává voskový pásek z holeně klientky přímo nahoru, druhou ruku má zvednutou a kůži nedrží, což je ukázka chyby v technice", caption: "Chyba, které se vyhnout: strhnout přímo nahoru a nedržet kůži napnutou. Kůže se táhne s sebou, snadno vznikají modřiny a odřeniny a chloupky se lámou." } },
        {
          ul: [
            "**Nikdy netrhejte přímo nahoru.** Kůže se táhne s sebou, snadno vznikají modřiny a odřeniny a chloupky se lámou v půli.",
            "**Druhá ruka vždy drží kůži napnutou,** hned vedle vosku. Napnutá kůže méně bolí a netáhne se s sebou.",
            "**Hned po strhnutí přitiskněte dlaň** na depilované místo na několik vteřin. Štípání znatelně zmizí.",
            "**Nejvýš dva tahy měkkého vosku na jednom místě.** Několik zbylých chloupků raději vytrhněte pinzetou, než abyste vosk nanášeli znovu.",
            "**V podpaží** rostou chloupky několika směry, proto pracujte po malých úsecích, každý podle jeho růstu.",
          ],
        },
      ],
    },
    {
      id: "hygiena-pri-depilaci-zadne-dvojite-namaceni",
      title: "Hygiena při depilaci: žádné dvojité namáčení",
      blocks: [
        { p: "Špachtle, která se dotkla kůže klientky, se do kelímku s voskem nikdy nevrací. Každé namočení je čerstvá špachtle. Jinak se kelímek stane místem, kudy se bakterie šíří od jedné klientky ke druhé." },
        { img: { src: img("bo-que-da-dung-lay-que-moi-khi-wax"), alt: "Terapeutka v černých rukavicích hází voskem pokrytou dřevěnou špachtli do koše s víkem, zatímco druhou rukou bere čerstvou ze skleněné nádoby vedle kelímku s voskem", caption: "Použitá špachtle jde do koše s víkem; další namočení je čerstvá špachtle." } },
        {
          ul: [
            "Vosk, který byl vyndán, se do kelímku nikdy nevrací.",
            "Rukavice, čerstvá role papírového podkladu, jednorázové pásky.",
            "Klientka zůstává zakrytá, odkrytá je jen depilovaná oblast.",
            "Obličej a obočí: tvrdý vosk, nepatrné množství, pracovat opatrně a daleko od oka.",
          ],
        },
        { p: "Mytí rukou a používání rukavic je v lekci [Mytí rukou a rukavice](lesson:rua-tay-gang-tay). Intimní depilace je samostatná technika, která vyžaduje vlastní školení, a není součástí tohoto článku." },
        { note: "Pravidla pro kosmetické služby se v jednotlivých zemích liší. Tento článek je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "Pravidla se v zemích liší" },
      ],
    },
    {
      id: "co-nedelat-po-depilaci-zarostle-chloupky-a-popaleni-voskem",
      title: "Co nedělat po depilaci, zarostlé chloupky a popálení voskem",
      blocks: [
        { p: "Po depilaci je mírné zarudnutí a několik malých hrbolků u folikulů normální a obvykle do několika hodin zmizí." },
        { img: { src: img("da-do-nhe-cham-nho-sau-khi-wax-long"), alt: "Detail čerstvě depilované holeně ženy na lehátku, kůže je lehce narůžovělá a u folikulů jsou malé červené tečky", caption: "Mírné zarudnutí a malé tečky u folikulů hned po depilaci jsou normální reakce." } },
        { h3: "Zhruba první den" },
        { p: "Klientce doporučte vyhýbat se opalování, sauně, velmi horkým koupelím a parfemovaným přípravkům, včetně deodorantu po depilaci podpaží. Pokud výrobce vosku dává vlastní rady k péči po depilaci, řiďte se jimi." },
        { h3: "Zarostlé chloupky" },
        { p: "Klientky se na ně ptají často. Po několika dnech velmi jemně udělejte peeling a pravidelně hydratujte. Žádné vymačkávání, žádné trhání. Pokud je místo oteklé, bolestivé nebo hnisá, doporučte jí lékaře." },
        { h3: "Pokud vosk popálí nebo strhne kůži" },
        { p: "Popálení voskem: ihned chlaďte pod studenou tekoucí vodou asi dvacet minut. To je také [doporučení NHS k léčbě popálenin](https://www.nhs.uk/conditions/burns-and-scalds/treatment/) a probírá se v lekci [Mimořádné situace v salonu](lesson:xu-ly-su-co). Kůže, která se strhla: přestaňte, to místo už znovu nedepilujte a poznamenejte si to." },
        { img: { src: img("lam-mat-vet-bong-sap-duoi-voi-nuoc"), alt: "Ruka v černé rukavici podpírá předloktí klientky pod studenou tekoucí vodou nad kamenným umyvadlem, na vnitřní straně zápěstí klientky je červená skvrna", caption: "Popálení: chladit pod studenou tekoucí vodou asi dvacet minut." } },
        { p: "Ve VaraaAi si do interních poznámek u klientky v [seznamu klientů](lesson:khach-hang) zapíšete použitý vosk, depilované oblasti a reakci kůže, aby věděl ten, kdo bude klientku obsluhovat příště." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaký je rozdíl mezi tvrdým a měkkým voskem?",
      a: "Měkký vosk se nanáší v tenké vrstvě, přitlačí se pásek a strhne se; je rychlý a hodí se na velké plochy, například nohy a paže. Tvrdý vosk se nanáší silněji, pásek nepotřebuje, ztuhne a zvedne se za okraj. Přilne k chloupku a na kůži lpí méně, takže se hodí na malé oblasti s tenkou kůží, například podpaží, obočí a horní ret.",
    },
    {
      q: "Co je depilace voskem?",
      a: "Depilace voskem je odstraňování chloupků voskem: teplý vosk se nanese na kůži po směru růstu chloupků a strhne se proti němu. Salony používají dva hlavní druhy, měkký vosk s pásky a tvrdý vosk bez nich. Správně provedená bolí méně a kůže je hladká.",
    },
    {
      q: "Jak dlouhé musí být chloupky na depilaci voskem?",
      a: "Obvykle asi půl centimetru, zhruba jako rýžové zrnko, aby se vosk mohl zachytit. Po holení počkejte několik týdnů, až chloupky dorostou. Velmi dlouhé chloupky se před depilací zkrátí, aby to méně bolelo.",
    },
    {
      q: "Smí se depilovat voskem při užívání isotretinoinu na akné?",
      a: "Ne. Lék činí kůži tenkou a křehkou, depilace ji může strhnout a britská NHS během léčby depilaci voskem nedoporučuje. Po vysazení je čekací doba obvykle asi šest měsíců; zeptejte se lékaře, kdy je depilace zase bezpečná.",
    },
    {
      q: "Co nedělat po depilaci voskem?",
      a: "Zhruba první den se vyhýbejte opalování, sauně, velmi horkým koupelím a parfemovaným přípravkům, včetně deodorantu po depilaci podpaží. Mírné zarudnutí a malé hrbolky u folikulů jsou normální a obvykle do několika hodin zmizí. Pokud výrobce vosku dává vlastní rady, řiďte se jimi.",
    },
    {
      q: "Co dělat se zarostlými chloupky po depilaci?",
      a: "Po několika dnech velmi jemně udělejte peeling a pravidelně hydratujte. Nevymačkávejte je ani netrhejte. Pokud je místo oteklé, bolestivé nebo hnisá, navštivte lékaře.",
    },
  ],
  related: ["spa-waxing", "khi-nao-khong-lam", "di-ung-hoa-chat", "xu-ly-su-co"],
};

export default article;

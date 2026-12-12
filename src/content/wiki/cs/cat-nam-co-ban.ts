import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-co-ban/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-ostrihat-muze",
  lesson: "cat-nam-co-ban",
  category: "hair",
  title: "Jak ostříhat muže: 12 kroků od strojku na bocích až po čistý obrys",
  metaTitle: "Jak ostříhat muže: 12 kroků strojkem a nůžkami",
  metaDescription:
    "Jak ostříhat muže krok za krokem: krční pásek, konzultace, strojek s nástavcem na bocích a zátylku, nůžky přes hřeben, vodicí pramen nahoře, obrys, kotlety.",
  keyword: "jak ostříhat muže",
  keywords: [
    "pánský střih krok za krokem",
    "jak ostříhat muže strojkem",
    "jak ostříhat muže nůžkami",
    "jak ostříhat muže doma",
    "klasický krátký pánský střih",
    "jak ostříhat vlasy strojkem",
    "jak ostříhat muže do ztracena",
  ],
  excerpt: "Klasický krátký pánský střih ve správném pořadí: boky a zátylek strojkem, nahoru zapracované nůžkami přes hřeben, vršek ostříhaný podle vodicího pramene a nakonec obrys.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-cat-toc-nam-trong-tiem-barber-sang-trong"),
    alt: "Barber ve fialové vestě drží hřeben za mužským klientem v černé pláštěnce v tmavě dřevem obloženém barbershopu se zrcadly v mosazných rámech",
  },
  takeaways: [
    "Před střihem se domluvte na čtyřech věcech: jak krátké boky, kolik nechat nahoře, jestli hranatý, nebo zakulacený zátylek a kde mají končit kotlety.",
    "Stříhejte s domluveným nástavcem **nebo delším**, nástavec naplocho, pohyb nahoru proti směru růstu a na temenním hrbolu vytočte zápěstí ven.",
    "První pramen vpředu nahoře je **vodicí pramen**: každý další pramen vezme trochu z předchozího a drží stejný zdvih.",
    "Kratší délku nebo stříhání bez nástavce úplně dole na hraně použijte jen tehdy, když to klient předem odsouhlasil.",
    "Než klient odejde, zapište nástavec, délky a tvar zátylku do karty a objednejte ho na další návštěvu asi za 3–5 týdnů.",
  ],
  intro: [
    "Učit se, jak ostříhat muže, začíná střihem, který musí barber znát nazpaměť: klasickým krátkým střihem s krátkými boky a zátylkem, které měkce přecházejí do delšího vršku a upraveného obrysu. Nepotřebuje žádné zvláštní nástroje. Potřebuje správné pořadí a ruku, která nespěchá.",
    "Článek vychází z postupu lekce VaraaAi Academy „Základy pánského střihu: praktický postup krok za krokem“ z kurzu Kadeřnictví, od omotání krčního pásku až po zametení podlahy pod křeslem. Když ho dodržíte, ostříháte celý krátký pánský střih a zkontrolujete ho, než klient vstane. Důvody každého pohybu najdete v teoretickém článku [základy pánského stříhání](lesson:cat-nam-co-ban-hieu-dung).",
  ],
  sections: [
    {
      id: "klasicky-kratky-pansky-strih-a-ctyri-veci-k-domluve-s-klient",
      title: "Klasický krátký pánský střih a čtyři věci k domluvě s klientem",
      blocks: [
        { p: "Než nasadíte strojek, musíte si oba představovat stejný střih. U klasického krátkého střihu stačí čtyři otázky, jak je to v článku o [dělení vlasů před stříháním](lesson:toc-tu-van-chia-vung)." },
        {
          table: {
            head: ["Zeptejte se klienta", "Domluvte se pomocí"],
            rows: [
              ["Jak krátké boky", "Konkrétního nástavce"],
              ["Kolik nechat nahoře", "Vašich prstů: „zhruba takhle moc“"],
              ["Hranatý, nebo zakulacený zátylek", "Jedno nebo druhé, řečené jasně"],
              ["Kde končí kotlety", "Ukažte to místo na obličeji klienta"],
            ],
          },
        },
        { p: "Zeptejte se také, jak byl ostříhaný posledně a jestli se mu něco nelíbilo. To, co se mu nelíbilo, bývá důležitější než to, co se líbilo. Při rozhovoru vlasy pročesejte několika směry, abyste našli víry, a prohlédněte si pokožku hlavy." },
        { note: "Čísla nástavců se mezi značkami strojků liší. Pokud nový klient zmíní číslo, na které je zvyklý od jiného barbera, začněte delším nástavcem a postupujte ke kratšímu.", kind: "tip", title: "Z praxe" },
      ],
    },
    {
      id: "strihat-muze-za-mokra-nebo-za-sucha",
      title: "Stříhat muže za mokra, nebo za sucha",
      blocks: [
        { p: "V lekci se vlasy před stříháním rovnoměrně navlhčí jemnou mlhou. Mnoho barberů naopak dělá práci strojkem na čistých suchých vlasech a navlhčí je až na práci nůžkami nahoře. Obojí je v pořádku, pokud jsou vlasy čisté, rozčesané dohladka a bez uzlů." },
        { p: "Vyhněte se vlasům, ze kterých kape. Při rozprašování česejte po směru, kterým vlasy přirozeně padají, a přestaňte, jakmile jsou rovnoměrně vlhké." },
      ],
    },
    {
      id: "ctyri-kontroly-behem-jednoho-panskeho-strihu",
      title: "Čtyři kontroly během jednoho pánského střihu",
      blocks: [
        { p: "Začátečníci mívají sklon stříhat bez přestávky a podívat se až na konci, kdy se opravuje špatně. Zkušený barber se po každé fázi zastaví a zkontroluje práci; každá kontrola trvá jen pár vteřin." },
        {
          ol: [
            "**Po průchodu strojkem.** Vlasy sčešte dolů a projděte je znovu z jiného směru, aby se nevynechaly vlasy, které poprvé ležely naplocho.",
            "**Po ostříhání vršku.** Zkontrolujte křížem po pramenech napříč hlavou z jedné strany na druhou a zastřihněte každý pramen, který vyčnívá.",
            "**Po zapracování vršku do boků.** Přejeďte rukou zespodu nahoru a podívejte se z profilu. K obrysu přejděte teprve tehdy, když nezůstane žádný schod.",
            "**Po obrysu.** Hlava rovně, oči do zrcadla, dva prsty porovnávají kotlety. Potom podržte ruční zrcadlo, aby klient viděl zátylek.",
          ],
        },
        { p: "V půlce vršku se také jednou zastavte, podívejte se do zrcadla a zeptejte se klienta, jestli je délka správná. Když se zeptáte, dokud jsou vlasy ještě dlouhé, dá se to ještě změnit." },
      ],
    },
    {
      id: "hranaty-nebo-zakulaceny-zatylek-a-kdy-smi-nastavec-dole-pryc",
      title: "Hranatý, nebo zakulacený zátylek a kdy smí nástavec dole pryč",
      blocks: [
        { p: "Hranatý ani zakulacený zátylek není správnější než ten druhý. Uděláte přesně to, na čem jste se domluvili při konzultaci. U obrysu požádejte klienta, ať mírně skloní hlavu, upravte hranu podél linie vlasů a linii zátylku nezvedejte příliš vysoko." },
        { img: { src: img("vien-gay-toc-nam-bang-tong-do-vien"), alt: "Barber stojí za mužským klientem, jednou rukou drží jeho mírně skloněnou hlavu a druhou malým černým zastřihovačem upravuje linii zátylku", caption: "Klient mírně skloní hlavu a volná ruka barbera ji při úpravě zátylku přidržuje." } },
        { p: "Úplně dole na bocích a zátylku bývají barbeři v pokušení jít kratší, aby střih vypadal čistěji. Kratší nástavec, nebo žádný, použijte podél této spodní hrany jen tehdy, pokud s tím klient předem souhlasil. Bez souhlasu to nechte, protože ostříhané vlasy se znovu prodloužit nedají." },
      ],
    },
    {
      id: "hygiena-nastroju-a-kdy-nestrihat",
      title: "Hygiena nástrojů a kdy nestříhat",
      blocks: [
        { p: "Strojky, nástavce, hřebeny a nůžky se po každém klientovi čistí a dezinfikují podle návodu k použité dezinfekci. Krční pásky a žiletky jsou jednorázové. Čepel strojku se po dezinfekci promaže olejem, aby pro dalšího klienta jela hladce." },
        { note: "Rána, zánět nebo vši na pokožce hlavy znamenají, že se nestříhá. Hygienická pravidla pro kadeřnické salony se v jednotlivých zemích liší, zjistěte si pravidla země, kde pracujete. Viz také [nástroje po každém zákazníkovi](lesson:ve-sinh-dung-cu) a [kdy zákazníka neošetřovat](lesson:khi-nao-khong-lam).", kind: "warn", title: "Bezpečnost" },
      ],
    },
    {
      id: "zapiste-to-aby-priste-klient-jen-rekl-stejne-jako-minule",
      title: "Zapište to, aby příště klient jen řekl „stejně jako minule“",
      blocks: [
        { p: "Spokojený muž se obvykle vrací na stejný střih. Proto stojí za zapsání tři podrobnosti dnešního střihu: který nástavec na bocích, jak dlouhé vlasy nahoře, hranatý, nebo zakulacený zátylek. Ve VaraaAi je zapíšete do poznámek u klienta v sekci [zákazníci](lesson:khach-hang). Příště ho pak kdokoli v salonu ostříhá úplně stejně." },
        { p: "Krátký střih drží tvar asi 3–5 týdnů, proto objednejte další návštěvu, dokud klient ještě sedí v křesle. Můžete ji rovnou zapsat do [kalendáře rezervací](lesson:lich-hen) salonu, nebo použít [věrnostní kartu](lesson:the-khach-quen), aby měl klient důvod chodit pravidelně." },
      ],
    },
  ],
  howTo: {
    title: "Jak ostříhat muže: kroky ve správném pořadí",
    id: "jak-ostrihat-muze-kroky-ve-spravnem-poradi",
    after: "klasicky-kratky-pansky-strih-a-ctyri-veci-k-domluve-s-klient",
    lead: "Dvanáct kroků v pořadí lekčního videa: nejdřív strojek, potom nůžky, nakonec obrys.",
    supplies: [
      "Strojek a nástavce, očištěné a vydezinfikované",
      "Zastřihovač na obrys",
      "Hřeben na stříhání a nůžky, očištěné a vydezinfikované",
      "Rozprašovač s jemnou mlhou",
      "Jednorázový krční pásek a pláštěnka",
      "Smetáček na krk a ruční zrcadlo",
      "Trocha stylingového přípravku",
    ],
    steps: [
      {
        name: "Umyjte si ruce a omotejte krční pásek",
        text: "Umyjte si ruce a zkontrolujte, že strojek, nástavce, hřebeny i nůžky jsou od posledního klienta očištěné a vydezinfikované. Klientovi omotejte kolem krku jednorázový krční pásek a teprve přes něj zapněte pláštěnku. Pásek brání tomu, aby se pláštěnka dotýkala pokožky každého klienta přímo.",
        image: { src: img("quan-giay-co-truoc-khi-cat-toc-nam"), alt: "Barber omotává kolem krku mužského klienta, který sedí bokem, bílý papírový pásek, přes ramena má už černou pláštěnku" },
      },
      {
        name: "Konzultace a domluva délek",
        text: "Položte čtyři otázky: boky, vršek, tvar zátylku a kotlety. Boky určete číslem nástavce a vršek prsty. Vlasy pročesejte několika směry, abyste našli víry, a před začátkem si prohlédněte pokožku hlavy.",
      },
      {
        name: "Navlhčete vlasy",
        text: "Rovnoměrně rozprašujte jemnou mlhu a při tom česejte po směru, kterým vlasy přirozeně padají. Stačí rovnoměrně vlhké, nikdy ne mokré tak, že kape. Pokud raději stříháte čisté suché vlasy, nechte tento krok až těsně před prací s nůžkami.",
      },
      {
        name: "Ostříhejte boky strojkem s nástavcem",
        text: "Nasaďte domluvený nástavec, nebo o něco delší. Položte ho naplocho na hlavu u linie vlasů a posouvejte ho nahoru proti směru růstu, pomalu a plynule, každý tah mírně přes ten předchozí. Kolem temenního hrbolu povolte a vytočte zápěstí ven. U ucha ho jemně sklopte prstem, aby nepřekáželo, a strojek nikdy nepřitlačujte silně k hlavě.",
        image: { src: img("di-tong-do-co-cu-nguoc-chieu-toc-moc"), alt: "Barber vede strojek s černým nástavcem nahoru po boku hlavy mužského klienta, druhou rukou drží navrchu vlasy", caption: "Nástavec naplocho, strojek jede nahoru. Volná ruka drží vlasy z vršku mimo dráhu strojku." },
      },
      {
        name: "Ostříhejte zátylek od linie vlasů po týlní hrbol",
        text: "Zátylek se stříhá jako boky: začněte u linie vlasů v zátylku, postupujte nahoru k týlnímu hrbolu a vytočte zápěstí ven. Po jednom průchodu vlasy sčešte dolů a projděte je znovu z jiného směru, aby nezůstaly vlasy vynechané. Teprve pokud jste s klientem domluvili kratší spodní hranu, přejděte na kratší nástavec nebo ho sundejte, a to jen podél spodní hrany.",
        image: { src: img("di-tong-do-tu-gay-len-xuong-cham"), alt: "Pohled zezadu: barber vede strojek s nástavcem nahoru po zátylku mužského klienta, druhou rukou se lehce opírá o jeho krk" },
      },
      {
        name: "Zapracujte přechod nahoru nůžkami přes hřeben",
        text: "Hřeben přiložte těsně k hlavě tam, kde strojek skončil, zuby mírně vytočené ven. Vlasy, které prochází hřebenem, odstřihněte čepelí vedenou rovnoběžně s hřebenem. Hřeben postupně posouvejte nahoru a víc vytáčejte ven, aby byly vlasy směrem nahoru delší. Pracujte kolem celých boků a pak zátylku a nikde se nezdržujte, jinak zůstane schod.",
        image: { src: img("keo-tren-luoc-noi-toc-hai-ben"), alt: "Barber drží černý hřeben, který podpírá vrstvu vlasů mužského klienta, a nůžkami stříhá vlasy nad hřbetem hřebenu", caption: "Čepel jde rovnoběžně s hřebenem a stříhá jen to, co prochází zuby." },
      },
      {
        name: "Ostříhejte vodicí pramen nahoře",
        text: "Vršek rozdělte od dvou předních rohů čela až po týl. Vpředu vezměte tenký pramen, zvedněte ho kolmo k pokožce, držte ho mezi ukazovákem a prostředníkem a ostříhejte na domluvenou délku. To je váš vodicí pramen. Každý další pramen za ním vezme trochu vlasů z předchozího a drží stejný zdvih až k temeni. U víru nechte vlasy o něco delší a lehce napněte, aby nestály.",
        image: { src: img("cat-duong-chuan-phan-dinh-toc-nam"), alt: "Barber drží pramen vlasů mužského klienta z vršku hlavy mezi ukazovákem a prostředníkem, zvednutý kolmo vzhůru, a nůžkami stříhá nad prsty", caption: "Pramen se zvedne kolmo k pokožce a stříhá se nad prsty." },
      },
      {
        name: "Zkontrolujte vršek křížem",
        text: "Právě jste stříhali od čela dozadu. Teď vlasy rozčešte nahoru ve vodorovných pramenech z jedné strany na druhou, každý podržte mezi prsty a zkontrolujte, jestli je délka stejná. Každý vyčnívající pramen zastřihněte.",
        image: { src: img("kiem-tra-cheo-phan-dinh-toc-nam"), alt: "Barber hřebenem zvedá pramen vlasů z vršku hlavy mužského klienta a drží ho mezi prsty, aby zkontroloval délku" },
      },
      {
        name: "Zapracujte vršek do boků",
        text: "V rohu, kde se boky setkávají s vrškem, často zůstává mírná hrana. Použijte nůžky přes hřeben, nebo vlasy v rohu odstřihněte směrem ven, dokud při přejetí rukou zespodu nahoru nenahmatáte žádný schod. V zrcadle zkontrolujte z profilu obě strany.",
      },
      {
        name: "Vyčistěte obrys uší, kotlety a zátylek",
        text: "Ucho jemně sklopte a zastřihovačem sledujte přirozený oblouk podél linie vlasů, aniž byste stříhali příliš vysoko. Obě kotlety ostříhejte stejně dlouhé: klient sedí zpříma a dívá se do zrcadla a vy mu přiložíte prst na spodní konec každé, abyste je porovnali. Dokončete hranatý, nebo zakulacený zátylek, jak jste se domluvili, s klientovou hlavou mírně skloněnou dopředu.",
        image: { src: img("vien-toc-quanh-tai-bang-tong-do-vien"), alt: "Barber jedním prstem sklápí ucho mužského klienta a druhou rukou malým zastřihovačem upravuje linii vlasů vedle něj" },
      },
      {
        name: "Smeťte vlasy, upravte styling a ukažte ruční zrcadlo",
        text: "Smetáčkem smeťte volné vlasy z krku a kolem uší, sundejte pláštěnku a krční pásek vyhoďte. Do vlasů vetřete trochu stylingového přípravku tak, jak to bude klient dělat doma, a ukažte mu to. Ruční zrcadlo podržte za ním, aby viděl zátylek a boky. Chce-li něco upravit, udělejte to hned, ne aby přišel domů a teprve tam zjistil, že není spokojený.",
        image: { src: img("cho-khach-xem-gay-bang-guong-tay"), alt: "Barber drží kulaté ruční zrcadlo v mosazném rámu za hlavou mužského klienta, aby viděl čerstvě ostříhaný zátylek" },
      },
      {
        name: "Zápis, další objednání a úklid",
        text: "Do karty klienta zapište, který nástavec na bocích, jak dlouhé vlasy nahoře a jestli hranatý, nebo zakulacený zátylek, a objednejte další návštěvu, obvykle za 3–5 týdnů. Až klient odejde, vyčistěte vlasy z čepele strojku, vydezinfikujte čepel, nástavce, hřebeny a nůžky podle návodu přípravku, čepel promažte olejem a zameťte vlasy pod křeslem.",
      },
    ],
  },
  faq: [
    {
      q: "Jaké jsou kroky základního pánského střihu?",
      a: "Příprava a krční pásek, konzultace, navlhčení, strojek s nástavcem na bocích a zátylku, zapracování nahoru nůžkami přes hřeben, ostříhání vršku podle vodicího pramene, kontrola křížem, zapracování vršku do boků, obrys uší, kotlet a zátylku, nakonec smetení vlasů, styling a ukázání ručního zrcadla klientovi.",
    },
    {
      q: "Stříhá se nejdřív po stranách, nebo nahoře?",
      a: "V postupu lekce se nejdřív dělají boky a zátylek strojkem s nástavcem a pak se nůžkami přes hřeben zapracují nahoru. Vršek se stříhá potom nůžkami podle vodicího pramene vpředu. Zapracování vršku do boků a obrys přicházejí až nakonec.",
    },
    {
      q: "Co je při stříhání vršku vodicí pramen?",
      a: "Je to první tenký pramen vpředu nahoře, zvednutý kolmo k pokožce a ostříhaný na domluvenou délku. Každý další pramen za ním vezme trochu z předchozího a ostříhá se podle něj, takže vršek zůstane rovnoměrný od čela až k temeni.",
    },
    {
      q: "Kdy se dole na hraně smí sundat nástavec ze strojku?",
      a: "Jen když jste se na tom s klientem předem domluvili. Ostříhané vlasy se znovu prodloužit nedají, takže každá změna délky vyžaduje souhlas klienta. Pokud jste se nezeptali, ponechte domluvený nástavec.",
    },
    {
      q: "Mají se muži stříhat za mokra, nebo za sucha?",
      a: "Funguje obojí. Lekce vlasy před stříháním rovnoměrně navlhčí jemnou mlhou, zatímco mnoho barberů stříhá čisté suché vlasy a navlhčí je jen na práci nůžkami. V každém případě musí být vlasy čisté, rozčesané dohladka, bez uzlů a nikdy ne mokré tak, že kape.",
    },
    {
      q: "Můžu podle těchto kroků ostříhat muže doma?",
      a: "Pořadí kroků zůstává stejné. Začátečník má začít nástavcem delším, než jakou délku chce, držet ho naplocho, strojek nikdy silně nepřitlačovat a na spodní hraně nástavec nesundávat. Rána, zánět nebo vši na pokožce hlavy znamenají, že se nestříhá.",
    },
  ],
  related: ["cat-nam-co-ban-hieu-dung", "toc-tu-van-chia-vung", "cat-nam-fade", "cat-nam-tao-kieu"],
};

export default article;

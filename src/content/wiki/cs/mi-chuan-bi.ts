import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-chuan-bi/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "priprava-na-prodlouzeni-ras",
  lesson: "mi-chuan-bi",
  category: "lash",
  title: "Příprava na prodloužení řas: 11 kroků od konzultačního formuláře po tácek s nástroji",
  metaTitle: "Příprava na prodloužení řas: 11 kroků pro řasové stylistky",
  metaDescription:
    "Příprava na prodloužení řas: formulář, kontrola očí, test snášenlivosti, lehátko a lampa, čočky ven, odmaštění, sušení, podložky pod oči, páska a primer.",
  keyword: "příprava na prodloužení řas",
  keywords: ["kroky přípravy před prodloužením řas", "jak nasadit podložky pod oči při prodlužování řas", "čištění řas před prodloužením", "jak použít primer na řasy", "oblepení spodních řas při prodlužování", "kontrolní seznam před prodloužením řas", "odličovač bez oleje před prodloužením řas"],
  excerpt: "Všechno, co se děje před první řasou: konzultace, kontrola očí, test snášenlivosti, lehátko, čištění, podložky pod oči a tácek, a chyby, po kterých klientka odchází s drásajícíma a štípajícíma očima.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-chuan-bi-giuong-trong-studio"),
    alt: "Řasová stylistka ve smetanovém topu přestírá čistý potah na lehátku v prostorném studiu s bílými kamennými stěnami a fialovými sametovými závěsy",
  },
  takeaways: [
    "Konzultujte, dokud má klientka **oči ještě otevřené**, na papírovém formuláři nebo na tabletu, a pak jí ho nechte přečíst a odsouhlasit.",
    "Klientky na prvním prodloužení: test snášenlivosti podle výrobce lepidla, často 24 až 48 hodin předem, **s lepidlem, které použijete**, a zapište datum.",
    "Řasy musí být bez oleje a úplně suché: odličovač bez oleje, čištění od kořínků ke špičkám, opláchnutí a pak malý větrák.",
    "Podložky pod oči zakrývají každou spodní řasu, horní okraj těsně pod linií spodních řas, **nikdy se nedotýkají slizniční hrany víčka**.",
    "Páska se lepí jen na podložku a na tvář. Podložky a páska se nikdy nedotýkají samotného oka.",
  ],
  intro: [
    "Příprava na prodloužení řas zahrnuje všechno od chvíle, kdy klientka vejde, až těsně před nasazením první řasy. Nic z toho není fotogenické, ale křivá podložka nebo linie řas, na které ještě zůstal olej, si stylistka ponese další dvě hodiny.",
    "Tento článek vychází z lekce VaraaAi Academy „Příprava řas krok za krokem“ z kurzu Řasy. Projdete jedenáct kroků v pořadí videa lekce, od konzultačního formuláře po tácek s nástroji, a skončíte přesně tam, kde začíná článek [klasické prodloužení řas krok za krokem](lesson:mi-classic) s nasazováním řas.",
  ],
  sections: [
    {
      id: "co-zahrnuje-priprava-na-prodlouzeni-ras-tri-skupiny-ukolu",
      title: "Co zahrnuje příprava na prodloužení řas: tři skupiny úkolů",
      blocks: [
        { p: "Když jedenáct kroků seskupíte, příprava se dělí na tři části. Zapamatujte si je a nic vám neunikne, i když vám vypadne přesné pořadí." },
        {
          table: {
            head: ["Skupina", "Co zahrnuje", "K čemu to je"],
            rows: [
              ["Klientka", "Konzultace, kontrola očí a přírodních řas, instruktáž před uložením na lehátko, test snášenlivosti u klientek na prvním prodloužení", "Víte, jestli je dnes správný den, a ona ví, co se bude dít"],
              ["Pracoviště", "Otřené lehátko, čistý potah a podložka pod hlavu, lampa, čisté ruce a nové rukavice, tácek s nástroji", "Vše, čeho se klientka dotýká, je čisté, a během prodloužení neopouštíte lehátko"],
              ["Řasy", "Čočky ven, odličování, čištění, sušení, podložky, páska, pročesání, primer", "Řasy bez oleje, suché, rovnoměrně oddělené, spodní řasy úplně zakryté"],
            ],
          },
        },
        { p: "Důvody každé konzultační otázky, jak číst test snášenlivosti a kdy termín přesunout, vysvětluje teoretický článek [test snášenlivosti před prodloužením řas a konzultace](lesson:mi-chuan-bi-hieu-dung)." },
      ],
    },
    {
      id: "proc-musi-byt-rasy-pred-prodlouzenim-bez-oleje-a-uplne-suche",
      title: "Proč musí být řasy před prodloužením bez oleje a úplně suché",
      blocks: [
        { p: "Lepidlo na řasy se spojí s čistou, suchou řasou. Olej z krémů, očních stínů nebo zbytky řasenky pojení oslabí, ať aplikace potom proběhne jakkoli pečlivě. Proto následují tři vrstvy čištění za sebou: klientka odlíčí oči, stylistka očistí řasy a poté primer, pokud ho výrobce lepidla doporučuje." },
        { img: { src: img("tay-trang-mat-khong-dau-truoc-khi-noi-mi"), alt: "Blond klientka ve smetanovém pleteném svetru sedí v křesle a otírá si okolí očí vatovým tamponem před návštěvou u řasové stylistky", caption: "Oční stíny, řasenka i krém se odstraňují odličovačem bez oleje." } },
        { p: "Odličovač musí být bez oleje, jinak by samotné čištění nechalo na řasách olej. Po očištění a opláchnutí se řasy důkladně osuší. Ani vlhké řasy se dobře nespojí." },
        { img: { src: img("lam-kho-mi-bang-quat-nho"), alt: "Ruka v černé rukavici drží malý smetanový ruční větráček a suší řasy klientky, která leží se zavřenýma očima", caption: "Malý větrák držte dál od obličeje, dokud nejsou řasy úplně suché." } },
        { note: "Kontaktní čočky se vyndavají jako první, protože pod čočku se mohou dostat výpary z lepidla a tekutiny. Na čočky se zeptejte v konzultačním formuláři, aby je klientka mohla vyndat ještě před uložením na lehátko.", kind: "warn", title: "Kontaktní čočky" },
      ],
    },
    {
      id: "chyby-pri-podlozkach-pod-oci-a-pasce",
      title: "Chyby při podložkách pod oči a pásce",
      blocks: [
        { p: "Nasazení podložek je v celé přípravě krok, který se nejčastěji dělá ledabyle, a přitom ho klientka cítí nejvíc." },
        {
          table: {
            head: ["Chyba", "Co se stane", "Jak tomu předejít"],
            rows: [
              ["Okraj podložky se dotýká slizniční hrany víčka", "Po návštěvě drásání, štípání, slzení a zarudlé oči", "Požádejte klientku, aby se při nasazování lehce podívala nahoru; pak se zeptejte, jestli nedrásá, a upravte"],
              ["Podložka příliš nízko nebo křivě", "Spodní řasy čouhají ve vnějším koutku a přilepí se k horním; při otevření očí bolestivě tahají", "Pečlivě zkontrolujte okraj podložky, zvlášť ve vnějším koutku"],
              ["Páska se dotýká oka", "Drásání a podráždění; podložky a páska se samotného oka nikdy nedotýkají", "Páska na spodní řasy se lepí jen na podložku a na tvář"],
              ["Páska na víčko příliš napnutá", "Klientce je nepříjemně po celou dobu prodloužení", "Přilepte ji jemně a zeptejte se, jestli netáhne"],
            ],
          },
        },
        { note: "Pokud klientka řekne, že něco drásá, napravte to ihned. Nenechte ji to snášet: nepohodlné oči se víc hýbou a nasazování řas je těžší.", kind: "tip", title: "Jedna otázka po nasazení podložek" },
      ],
    },
    {
      id: "co-se-vzdy-ridi-navodem-vyrobce-lepidla",
      title: "Co se vždy řídí návodem výrobce lepidla",
      blocks: [
        {
          ul: [
            "Jak provést test snášenlivosti a jak dlouho po něm čekat.",
            "Jestli použít primer a jak.",
            "Rozmezí vlhkosti a teploty v místnosti, které lepidlu vyhovuje.",
          ],
        },
        { p: "Test snášenlivosti nezaručuje, že klientka později nezareaguje. I u klientky, která byla testována dřív, se při každé návštěvě ptáte, jestli měla od minula oči v pořádku. Zarudlé nebo slzící oči, ječné zrno, oteklé nebo zasychající okraje víček znamenají stop, jako v lekci [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)." },
        { note: "Pravidla pro kosmetické služby a přípravky se v jednotlivých zemích liší, proto si zjistěte ta, která platí tam, kde pracujete. Tento článek je studijní pomůcka, ne osvědčení.", kind: "info", title: "Pravidla se v zemích liší" },
      ],
    },
    {
      id: "datum-a-vysledek-testu-snasenlivosti-ulozte-do-profilu-klien",
      title: "Datum a výsledek testu snášenlivosti uložte do profilu klientky",
      blocks: [
        { p: "Datum testu, lepidlo a výsledek mají smysl jen tehdy, když je může najít i další stylistka. Ve VaraaAi je ukládáte do interních poznámek v [profilu klientky](lesson:khach-hang), které vidí jen salon, a jen se souhlasem klientky. Test snášenlivosti a samotné prodloužení lze v [kalendáři](lesson:lich-hen) zarezervovat jako dva samostatné termíny, aby si klientka nemusela pamatovat odstup mezi nimi." },
      ],
    },
  ],
  howTo: {
    title: "Příprava na prodloužení řas krok za krokem",
    id: "priprava-na-prodlouzeni-ras-krok-za-krokem",
    after: "co-zahrnuje-priprava-na-prodlouzeni-ras-tri-skupiny-ukolu",
    lead: "Jedenáct kroků v pořadí videa lekce. První tři probíhají, dokud klientka ještě sedí s otevřenýma očima.",
    supplies: [
      "Konzultační formulář na papíře nebo na tabletu",
      "Dezinfekční ubrousky, čistý potah na lehátko a podložka pod hlavu, polštářek pod krk, lehká deka",
      "Nové rukavice",
      "Odličovač bez oleje",
      "Čistič na řasy, měkký kartáček, čistá voda, papírové kapesníky, malý větrák",
      "Podložky pod oči a lékařská papírová páska",
      "Jednorázové kartáčky na řasy a mikroaplikátory, primer, pokud ho výrobce lepidla doporučuje",
      "Tácky na řasy, lepidlo, nefritový kámen a dva dezinfikované páry pinzet",
    ],
    steps: [
      {
        name: "Přivítejte klientku a projděte formulář",
        text: "Umyjte si ruce a posaďte klientku, dokud má oči ještě otevřené. Podejte jí konzultační formulář a zeptejte se na alergie, dřívější reakce na lepidlo nebo barvu na řasy, oční potíže, nedávnou operaci oka, kontaktní čočky, léky a těhotenství. Zeptejte se, jaký vzhled chce, a pak jí nechte všechno přečíst a odsouhlasit.",
        image: { src: img("tu-van-khach-noi-mi-khi-con-mo-mat"), alt: "Řasová stylistka ve smetanovém topu sedí na gauči čelem ke klientce a při konzultaci píše do desky s podložkou" },
      },
      {
        name: "Zkontrolujte oči a přírodní řasy při dobrém světle",
        text: "Rovnoměrné světlo, klientka sedí rovně a dívá se nahoru. Hledejte zarudlé nebo slzící oči, ječné zrno, oteklé nebo zasychající okraje víček. Podívejte se i na přírodní řasy: husté nebo řídké, silné nebo slabé, zda nejsou nějaké přelomené nebo místa, kde vypadávají. Pokud něco vypadá špatně, přestaňte.",
      },
      {
        name: "Instruujte klientku, než si lehne",
        text: "Řekněte jí, že návštěva může trvat jednu až dvě hodiny, po celou dobu leží nehybně se zavřenýma očima. Pokud ji oči štípou, cítí v nich písek nebo potřebuje pauzu, zvedne ruku a oči neotevírá. Doporučte, ať si předtím zajde na toaletu. Klientka, která ví, co ji čeká, leží klidněji a její oči se méně hýbou.",
      },
      {
        name: "Test snášenlivosti u klientky na prvním prodloužení",
        text: "Řiďte se přesně návodem výrobce lepidla, obvykle 24 až 48 hodin před prodloužením: několik řas ve vnějším koutku přesně tím lepidlem, které použijete, nebo drobná tečka lepidla u linie řas. Požádejte ji, aby doma sledovala zarudnutí, svědění nebo otok a v takovém případě zavolala do salonu. Zapište datum, lepidlo a výsledek; u klientky testované dřív otevřete její profil, zkontrolujte záznam a zeptejte se znovu.",
      },
      {
        name: "Připravte lehátko, lampu a ruce",
        text: "Lehátko otřete dezinfekčním ubrouskem, položte čistý potah, novou podložku pod hlavu, polštářek pod krk a lehkou deku. Lampa osvětluje oblast očí rovnoměrně a nesvítí klientce do tváře. Telefon na tichý režim, tichá hudba, příjemná teplota v místnosti. Potom si umyjte ruce a nasaďte nové rukavice.",
        image: { src: img("lau-giuong-noi-mi-bang-khan-khu-khuan"), alt: "Dvě ruce v černých rukavicích otírají smetanový povrch lehátka pro řasy dezinfekčním ubrouskem, vedle leží složený čistý potah", caption: "Lehátko se otírá po každé klientce; potah a podložka pod hlavu jsou vždy čisté." },
      },
      {
        name: "Čočky ven, odličování odličovačem bez oleje",
        text: "Klientka si nejdřív vyndá kontaktní čočky, protože pod čočkou se mohou zachytit výpary z lepidla a tekutiny. Oční make-up, řasenka i krémy se odstraňují odličovačem bez oleje. Jakýkoli olej, který na řasách zůstane, brání lepidlu, aby dobře drželo.",
        image: { src: img("thao-kinh-ap-trong-truoc-khi-noi-mi"), alt: "Ruka klientky vkládá kontaktní čočku do malého pouzdra na smetanovém ručníku vedle lahvičky s roztokem na bílém kamenném stolku" },
      },
      {
        name: "Očistěte řasy, opláchněte a osušte",
        text: "Klientka si lehne se zavřenýma očima. Měkkým kartáčkem jemně protáhněte řasy čističem od kořínků ke špičkám. Opláchněte čistou vodou, která teče jemně shora dolů, s papírovým kapesníkem ve vnějším koutku. Důkladně osušte malým větrákem drženým dál od obličeje: dobře se spojí jen úplně suché řasy.",
        image: { src: img("xa-nuoc-sach-sau-khi-rua-mi"), alt: "Stylistka v černých rukavicích stlačuje malou lahvičku a oplachuje čistou vodou zavřené řasy klientky, ve vnějším koutku drží papírový kapesník", caption: "Voda teče jemně shora dolů, s kapesníkem ve vnějším koutku." },
      },
      {
        name: "Nasaďte podložky pod oči",
        text: "Podložka zakrývá každou spodní řasu, její horní okraj je těsně pod linií spodních řas a nikdy se nedotýká slizniční hrany víčka ani oka. Požádejte klientku, aby při nasazování lehce otevřela oči a podívala se nahoru, aby se okraj zasunul pod spodní řasy, a pak ať je zavře. Zeptejte se, jestli nedrásá, a hned upravte. Nakonec zkontrolujte okraj, zvlášť ve vnějším koutku, jestli nějaká spodní řasa nečouhá.",
        image: { src: img("dan-mieng-lot-duoi-mat-che-kin-mi-duoi"), alt: "Prst v černé rukavici jemně přitlačuje bílou podložku pod zavřené oko klientky, podložka úplně zakrývá spodní řasy" },
      },
      {
        name: "Podle potřeby použijte pásku",
        text: "Pokud některé spodní řasy stále čouhají, přidejte malý kousek lékařské papírové pásky, jen na podložku a na tvář. U pokleslých víček mnoho stylistek používá malý kousek pásky, která kůži víčka jemně nadzvedne, aby byla linie řas dobře vidět. Přilepte ji lehce, zeptejte se, jestli netáhne, a nikdy nelepte pásku na oko.",
        image: { src: img("dan-bang-dinh-giay-giu-mi-duoi"), alt: "Detail zavřeného oka s bílou podložkou, prst v černé rukavici přidává proužek papírové pásky poblíž vnějšího koutku" },
      },
      {
        name: "Pročešte řasy a použijte primer, pokud ho výrobce lepidla doporučuje",
        text: "Řasy pročešte, aby se oddělily. Primer odstraní zbytky olejů, aby se lepidlo lépe spojilo, a používá se jen tehdy, když ho výrobce lepidla doporučuje. Lehce ho přetřete jednorázovým mikroaplikátorem přes střed a špičky řas, daleko od kořínků a kůže víčka. Pak řasy pročešte znovu, aby se rovnoměrně oddělily.",
        image: { src: img("quet-primer-len-than-mi-truoc-khi-noi"), alt: "Malý jednorázový mikroaplikátor lehce přejíždí po řasách klientky se zavřenýma očima, pod nimi bílá podložka", caption: "Primer patří jen na střed a špičky řas, nikdy na kořínky ani na kůži víčka." },
      },
      {
        name: "Připravte tácek a položte ještě jednu otázku",
        text: "Na tácku: pásky s řasami v pořadí podle mapy řas, nefritový kámen s čerstvou kapkou lepidla, dva dezinfikované páry pinzet, kartáček na řasy a jednorázové mikroaplikátory. Lahvičku s lepidlem hned zavřete a zkontrolujte vlhkost a teplotu v místnosti podle rozmezí výrobce lepidla. Zeptejte se klientky, jestli jí je pohodlně a jestli ji nebolí krk, a teprve potom nasaďte první řasu.",
      },
    ],
  },
  faq: [
    {
      q: "Co je třeba udělat před prodloužením řas?",
      a: "Provést konzultaci a zkontrolovat oči klientky, u klientek na prvním prodloužení udělat test snášenlivosti, otřít lehátko a vyměnit potah, nechat klientku vyndat kontaktní čočky a odlíčit se odličovačem bez oleje, očistit a osušit řasy, nasadit podložky na spodní řasy, pročesat řasy a připravit tácek. Primer se používá jen tehdy, když ho výrobce lepidla doporučuje.",
    },
    {
      q: "Musí se před prodloužením řas odlíčit?",
      a: "Ano. Oční stíny, řasenka i krémy se musí odstranit odličovačem bez oleje, protože olej zbylý na řasách pojení oslabuje. Stylistka pak řasy ještě očistí čističem na řasy a úplně je osuší.",
    },
    {
      q: "Můžu mít při prodlužování řas kontaktní čočky?",
      a: "Ne, klientka si je před návštěvou vyndá. Pod čočku se mohou dostat výpary z lepidla a tekutiny, proto se čočky vyndavají, aby se oči ochránily.",
    },
    {
      q: "Jak se nasazují podložky pod oči při prodlužování řas?",
      a: "Podložka zakrývá každou spodní řasu, její horní okraj je těsně pod linií spodních řas, ale nedotýká se slizniční hrany víčka. Dotyk s ní způsobuje drásání, štípání a zarudlé oči; když je podložka příliš nízko, spodní řasy uniknou a přilepí se k horním. Požádejte klientku, aby se při nasazování lehce dívala nahoru, a zeptejte se, jestli nedrásá.",
    },
    {
      q: "Jak se používá primer na řasy?",
      a: "Jen když ho výrobce lepidla doporučuje, a přesně podle jeho popisu. Lehce ho přetřete jednorázovým mikroaplikátorem přes střed a špičky řas, mimo kořínky a kůži víčka, a pak řasy znovu pročešte, aby se rovnoměrně oddělily.",
    },
    {
      q: "Jak se dělá test snášenlivosti u klientky na prvním prodloužení?",
      a: "Podle popisu výrobce lepidla, často 24 až 48 hodin před prodloužením, s lepidlem, které opravdu použijete: několik řas ve vnějším koutku nebo drobná tečka lepidla u linie řas. Klientka sleduje případnou reakci a ozve se, a salon zapíše datum, lepidlo a výsledek. Test nezaručuje, že později nenastane reakce.",
    },
  ],
  related: ["mi-chuan-bi-hieu-dung", "mi-classic", "mi-mapping", "ve-sinh-dung-cu"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-mai-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "druhy-ofiny",
  lesson: "cat-mai-hieu-dung",
  category: "hair",
  title: "Druhy ofiny: rovná, řídká a ofina na dvě strany a jak vybrat, aby nebyla ostříhaná příliš krátce",
  metaTitle: "Druhy ofiny: rovná, řídká a ofina na dvě strany",
  metaDescription:
    "Druhy ofiny a jak vybrat: komu sluší rovná, řídká a ofina na dvě strany (curtain bangs), vír na linii čela a proč ofiny často vyjdou kratší, než mají být.",
  keyword: "druhy ofiny",
  keywords: [
    "druhy ofin",
    "co je curtain bangs",
    "komu sluší řídká ofina",
    "ofina a vír na čele",
    "ofina ostříhaná příliš krátce",
    "jak často zastřihávat ofinu",
    "jak vyfoukat ofinu",
  ],
  excerpt: "Tři běžné druhy ofiny, otázky, které se vyplatí položit před střihem, vír na linii čela a proč se mokrá ofina musí vždy stříhat delší, než se domluvilo.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("toc-mai-bay-re-giua-om-go-ma"),
    alt: "Žena s dlouhými medově blond vlasy a ofinou na dvě strany se středovou pěšinkou, nejkratší uprostřed čela a delší u lícních kostí, sedí v salonu v pařížském stylu",
  },
  takeaways: [
    "Tři běžné druhy ofiny: **rovná ofina** je hustá a ostrá, **řídká ofina** je lehká a čelo jí prosvítá, **ofina na dvě strany** (curtain bangs) má středovou pěšinku, k lícním kostem je delší a nejsnáz se nechává dorůst.",
    "Před střihem vlasy nadzvedněte a podívejte se, jestli není **vír na linii čela**. Při silném víru nechte ofinu delší a těžší, zvolte ofinu na dvě strany, nebo ofinu klientce rozmluvte.",
    "Délku domluvte v suchých vlasech přímo na obličeji klientky. První střih jde jen ke špičce nosu nebo ke rtům, pak teprve kratší, po kouscích.",
    "Ofinu stříhejte **téměř bez napětí**: mokré i natažené vlasy jsou delší a po vyschnutí a uvolnění poskočí nahoru.",
    "Klientka má při stříhání zavřené oči, prsty jsou mezi čepelí a kůží a špičky nůžek nikdy nemíří k očím.",
  ],
  intro: [
    "Druhy ofiny se liší tím, kolik vlasů zabírají, linií střihu i tím, kolik úpravy každé ráno potřebují, mají ale jedno společné: ofina je nejmenší část střihu a zároveň nejvíc vidět. Sedí hned nad očima. Pár milimetrů křivě nebo příliš krátce a klientka to vidí ve chvíli, kdy se podívá do zrcadla. Vlasy rostou asi centimetr za měsíc, takže s příliš krátkou ofinou musí žít dlouho.",
    "Článek vychází z lekce VaraaAi Academy „Ofiny a rámující prameny: pochopte je, ať nestříháte příliš krátce“ z kurzu Kadeřnictví. Na konci budete umět pojmenovat tři druhy ofiny, vědět, na co se ptát, aby si klientka vybrala, a chápat, proč ofiny tak často vyjdou kratší, než měly. Samotný střih je v praktickém článku [jak ostříhat ofinu na dvě strany](lesson:cat-mai).",
  ],
  sections: [
    {
      id: "bezne-druhy-ofiny-rovna-ridka-a-na-dve-strany",
      title: "Běžné druhy ofiny: rovná, řídká a na dvě strany",
      blocks: [
        { p: "Každé místo a každá škola pojmenovává ofiny trochu jinak. Důležité je, abyste si vy i klientka představovali stejný tvar, proto použijte referenční fotku a tvar jasně popište slovy." },
        {
          table: {
            head: ["Ofina", "Tvar", "Komu sluší, co potřebuje"],
            rows: [
              ["Rovná ofina", "Hustá, až k obočí, ostříhaná v jedné rovné, ostré linii", "Potřebuje dost vlasů a poměrně časté zastřihování"],
              ["Řídká ofina", "Jen trochu vlasů, měkké konečky, čelo prosvítá", "Jemná; sluší tomu, kdo ofinu zkouší poprvé"],
              ["Ofina na dvě strany (curtain bangs)", "Se středovou pěšinkou, nejkratší uprostřed, ke stranám delší, rámuje lícní kosti", "Nejsnáz se nechává dorůst; sluší klientkám, které nechtějí chodit často"],
            ],
          },
        },
        { img: { src: img("toc-mai-bang-day-ngang-long-may"), alt: "Portrét ženy s tmavě hnědým bobem a hustou rovnou ofinou, jejíž konečky tvoří jednu rovnou linii přes obočí", caption: "Rovná ofina: jedna hustá, rovná linie. Protože je linie tak výrazná, každá chyba je vidět." } },
        { p: "Ofina na dvě strany se nechává dorůst snadno, protože čím je delší, tím víc splývá s vlasy kolem obličeje. U rovné ofiny je to naopak: rovná linie přes obočí drží tvar jen při pravidelném zastřihování." },
      ],
    },
    {
      id: "jit-do-ofiny-na-co-se-zeptat-jako-prvni",
      title: "Jít do ofiny? Na co se zeptat jako první",
      blocks: [
        { p: "Konzultace před ofinou musí být důkladnější než před běžným střihem. Začněte tím, že všechny vlasy stáhnete dozadu a prohlédnete si obličej a čelo: je čelo vysoké, nebo nízké, široké, nebo úzké, je obličej kulatý, nebo dlouhý?" },
        { img: { src: img("keo-toc-ra-sau-xem-khuon-mat-va-vang-tran"), alt: "Kadeřnice stojí za klientkou a oběma rukama jí stahuje vlasy dozadu, takže je jasně vidět čelo, linie vlasů a obličej" } },
        { p: "Potom se zeptejte na všední život, protože ofina, která vypadá dobře v salonu, nemusí vypadat dobře doma:" },
        {
          ul: [
            "**Má čas každé ráno vlasy vyfoukat?** Ofinu je potřeba sušit každý den, i když jen pár minut.",
            "**Nosí brýle?** Obroučky a konečky ofiny se potkají na stejném místě obličeje.",
            "**Sportuje, nebo se hodně potí?**",
            "**Často si sepíná vlasy?**",
          ],
        },
        { p: "A řekněte jí jednu věc, kterou mnoho klientek nečeká: ofinu je po několika týdnech potřeba zastřihnout. Klientce, která nechce chodit často, se s dlouhou ofinou na dvě strany žije lépe než s rovnou." },
      ],
    },
    {
      id: "ofina-a-vir-na-cele-pred-strihem-se-podivejte-na-linii-vlasu",
      title: "Ofina a vír na čele: před střihem se podívejte na linii vlasů",
      blocks: [
        { p: "Co noví kadeřníci zapomínají nejčastěji, je směr růstu vlasů na linii čela. Vlasy nadzvedněte a podívejte se opravdu zblízka. Spousta lidí má právě tam vír, a kde je vír, tam vlasy nechtějí ležet." },
        { img: { src: img("tim-xoay-o-chan-toc-tran"), alt: "Detail kadeřnice, která konečky prstů nadzvedává suché přední vlasy klientky, aby viděla linii vlasů podél čela", caption: "Vlasy nadzvedněte a podívejte se, kterým směrem rostou na linii čela." } },
        { p: "Když krátkou ofinu ostříháte přes vír, stojí vzhůru nebo se rozdělí na dvě části a klientka s ní každé ráno bojuje. Při silném víru máte tři možnosti:" },
        {
          ol: [
            "Nechat ofinu delší a těžší, aby ji váha stáhla dolů.",
            "Zvolit ofinu na dvě strany, rozdělenou směrem, kterým vlasy rostou.",
            "Klientce ofinu rozmluvit. Někdy je to nejlepší rada.",
          ],
        },
        { note: "Střih velmi nakrátko vír neschová: krátké vlasy tam stojí nebo se dělí. Ani silné natažení při stříhání vír nezploští; po uvolnění ofina vyskočí ještě výš.", kind: "warn", title: "Dvě špatná řešení" },
      ],
    },
    {
      id: "proc-se-ofina-ostriha-prilis-kratce-mokre-vlasy-a-napeti",
      title: "Proč se ofina ostříhá příliš krátce: mokré vlasy a napětí",
      blocks: [
        { p: "Mokré vlasy se natahují, jsou delší a těžší. Po vyschnutí se smrští zpátky a nad vírem navíc vyskočí. Stejně se prodlužují i natažené vlasy. Mokrou ofinu stáhnete silně dolů, ostříháte přesně k obočí, a po uvolnění a vyschnutí vyskočí výš, než jste čekali, někdy až o celý centimetr." },
        { p: "Z toho plynou tři pravidla pro délku:" },
        {
          ul: [
            "**Délku domluvte v suchých vlasech přímo na obličeji klientky.** Prstem položte vlasy na čelo a ukažte přesně, kde ofina skončí: u obočí, pod obočím, nebo u lícních kostí.",
            "**Nejdřív stříhejte delší.** První střih jde jen ke špičce nosu nebo ke rtům a teprve potom kratší, po kouscích.",
            "**Stříhejte téměř bez napětí.** Vlasy rozčešte dolů, nechte je volně ležet na čele a prsty je jen lehce podepírejte.",
          ],
        },
        { p: "Mnoho kadeřníků stříhá ofinu v suchých vlasech, nebo ji aspoň před posledním střihem vyfouká, aby přesně viděli, kde bude sedět." },
        { note: "Vždycky můžete ostříhat víc; příliš ostříhané vlasy se vrátit nedají. Mokré vlasy nikdy nestříhejte na přesnou délku, kterou jste domluvili s klientkou.", kind: "tip", title: "Jediné pravidlo pro ofiny" },
      ],
    },
    {
      id: "trojuhelnikova-partie-point-cutting-a-sikma-linie-ofiny-na-d",
      title: "Trojúhelníková partie, point cutting a šikmá linie ofiny na dvě strany",
      blocks: [
        { h3: "Kolik vlasů jde do ofiny" },
        { p: "Partie pro ofinu je obvykle trojúhelník. Jeho špička je na temeni, kde se hlava začíná zakulacovat dolů. Dva spodní rohy jsou v koutcích čela, těsně nad vnějšími konci obočí. Hlubší trojúhelník sahající dál dozadu dá hustou ofinu, mělký dá řídkou. Zbytek vlasů učešte dozadu a pořádně ho sepněte, aby se při stříhání nepletl." },
        { img: { src: img("chia-vung-tam-giac-de-cat-mai"), alt: "Vlhké vlasy trojúhelníkové partie vpředu jsou rozčesané rovně dolů přes obličej klientky, kadeřnice drží hřeben a zbytek vlasů je po stranách sepnutý", caption: "Trojúhelník rozčesaný dolů přes obličej, zbytek vlasů sepnutý dozadu." } },
        { p: "Partii nebeřte příliš široce ke spánkům. Ofina by zakryla celý obličej a působila by velmi těžce." },
        { h3: "Point cutting pro měkké konečky" },
        { p: "Pro měkké konečky kadeřnice nestříhá rovně napříč, ale otočí špičky nůžek nahoru a dělá velmi drobné zásahy do konečků. Rovná ofina se zastřihuje špičkami jen málo, aby si udržela linii. Řídká a ofina na dvě strany se zastřihují víc, aby byly konečky lehké a přirozeně padaly. Při příliš hlubokém zastřihování vypadá ofina roztřepeně a mnohem víc zřídne." },
        { img: { src: img("tia-dau-mai-bang-mui-keo-khi-toc-kho"), alt: "Detail klientky se zavřenýma očima, kadeřnice konečky prstů nadzvedává suchý pramen ofiny a špičky nůžek míří nahoru do konečků", caption: "Point cutting na suchých vlasech, špičky nůžek nahoru do konečků, klientka má zavřené oči." } },
        { h3: "Ofina na dvě strany a rámující prameny jako jedna linie" },
        { p: "U ofiny na dvě strany se po určení střední délky ofina rozdělí na dvě poloviny. Každá se stříhá šikmo, od středu čela se prodlužuje k lícní kosti. Rámující prameny na tuto linii navazují dolů k bradě nebo ke klíčním kostem. Střih jde směrem ven, pryč od obličeje, takže vlasy padají do stran a obličej se otevírá. Mezi ofinou a rámujícími prameny nesmí být žádný zlom. Jak fungují rámující vrstvy v rámci vrstveného střihu, vysvětluje článek [co je vrstvený střih](lesson:cat-nu-tang-hieu-dung)." },
      ],
    },
    {
      id: "kontrola-vyvazenosti-a-bezpecnost-kolem-oci",
      title: "Kontrola vyváženosti a bezpečnost kolem očí",
      blocks: [
        { p: "Vyváženost kontrolujte jen při rovné hlavě klientky a jejím pohledu před sebe. Když hlavu mírně nakloní nebo se dívá dolů do telefonu, ofina vypadá hned nerovnoměrně, a když se tomu přizpůsobíte střihem, po narovnání bude linie opravdu nerovná. Chyťte obě strany ofiny najednou a porovnejte je ve stejném bodě, například u lícních kostí. Pak ustupte a podívejte se na celý obličej, ne jen na ofinu." },
        {
          note: "U ofiny stříháte nejblíž k očím. Požádejte klientku, aby při stříhání zavřela oči. Prsty jsou vždy mezi čepelí a jejím obličejem. Špičky nůžek nikdy nemíří k očím: při point cuttingu míří nahoru do konečků, nebo ven. Když se chystá kýchnout nebo chce mluvit, přestaňte a zvedněte nůžky. Po dokončení jí velmi jemně smeťte ostříhané vlasy z obličeje, než otevře oči.",
          kind: "warn",
          title: "Bezpečnost kolem očí",
        },
        { p: "Hřebeny, nůžky a skřipce se po každé klientce čistí a dezinfikují, jak je popsáno v článku [dezinfekce nástrojů](lesson:ve-sinh-dung-cu). Co článek popisuje, je běžná zkušenost z praxe. Každá země a každá škola má svůj způsob práce a lekce je pomůcka pro výuku, nikoli oprávnění k výkonu povolání." },
      ],
    },
    {
      id: "jak-vyfoukat-ofinu-doma-a-jak-casto-ji-zastrihovat",
      title: "Jak vyfoukat ofinu doma a jak často ji zastřihovat",
      blocks: [
        { p: "I dobře ostříhaná ofina může klientku štvát, pokud neví, jak ji vysušit. Než odejde, ukažte jí tři věci:" },
        {
          ol: [
            "Ofinu sušit jako první, ještě za mokra, protože schne velmi rychle.",
            "Trysku fénu mířit dolů.",
            "Ofinu pročesat doleva, pak doprava a teprve potom ji nechat usadit.",
          ],
        },
        { p: "Techniku foukání celé hlavy najdete v článku [foukaná a styling](lesson:say-tao-kieu-hieu-dung)." },
        { p: "Objednejte ji na zastřižení ofiny za několik týdnů. Mnoho salonů nabízí rychlé zastřižení ofiny mezi střihy a vyplatí se ho dát do online rezervace: ve VaraaAi [vytvořte krátkou službu](lesson:dich-vu) s názvem „Zastřižení ofiny“, aby si ji klientky mohly rezervovat samy, a délku ofiny i stranu víru zapište do poznámek v sekci [zákazníci](lesson:khach-hang). Až si příště sedne do křesla, nemusíte všechno zjišťovat znovu od začátku." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaké jsou druhy ofiny?",
      a: "Tři běžné: rovná, řídká a ofina na dvě strany. Rovná ofina je hustá a ostříhaná v rovné linii přes obočí. Řídká ofina bere málo vlasů, má měkké konečky a čelo jí prosvítá. Ofina na dvě strany má středovou pěšinku, je nejkratší uprostřed a k lícním kostem delší. Názvy se mohou místo od místa lišit.",
    },
    {
      q: "Co je ofina na dvě strany (curtain bangs) a proč se snadno nechává dorůst?",
      a: "Ofina na dvě strany se dělí uprostřed, je nejkratší uprostřed čela a ke stranám se prodlužuje, takže rámuje lícní kosti. Čím je delší, tím víc splývá s vlasy kolem obličeje, takže ji klientka může jednoduše nechat dorůst. Proto je dobrou volbou pro někoho, kdo nechce chodit do salonu často.",
    },
    {
      q: "Jaká ofina se hodí k víru na čele?",
      a: "Nad vírem krátké vlasy stojí nebo se dělí. Nechte ofinu delší a těžší, aby ji váha stahovala dolů, nebo zvolte ofinu na dvě strany rozdělenou směrem růstu vlasů. U silného víru je někdy nejlepší rada ofinu vůbec nedělat.",
    },
    {
      q: "Proč mi vyšla ofina kratší, než jsem chtěla?",
      a: "Protože mokré i natažené vlasy jsou delší. Po vyschnutí a uvolnění se ofina smrští, někdy až o celý centimetr, zvlášť nad vírem. Aby se to nestalo, domluvte délku v suchých vlasech, první střih udělejte delší, skoro bez napětí a konečnou úpravu dělejte v suchých vlasech.",
    },
    {
      q: "Jak často se musí ofina zastřihovat?",
      a: "Ofinu je potřeba po několika týdnech zastřihnout, rovnou ofinu poměrně často, aby si udržela linii. Mnoho salonů nabízí rychlé zastřižení ofiny mezi střihy. Řekněte to klientce před střihem, aby si mohla vybrat ofinu, která odpovídá jejím zvyklostem.",
    },
    {
      q: "Jak vyfoukat ofinu, aby seděla správně?",
      a: "Ofinu sušte jako první, ještě za mokra, protože schne velmi rychle. Trysku fénu namiřte dolů, ofinu několikrát pročešte doleva a pak doprava a teprve potom ji nechte usadit.",
    },
  ],
  related: ["cat-mai", "cat-nu-tang-hieu-dung", "toc-tu-van-chia-vung-hieu-dung", "say-tao-kieu-hieu-dung"],
};

export default article;

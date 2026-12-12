import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nu-bang/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-ostrihat-bob",
  lesson: "cat-nu-bang",
  category: "hair",
  title: "Jak ostříhat bob: 10 kroků k rovné a vyvážené linii po bradu",
  metaTitle: "Jak ostříhat bob: 10 kroků od zátylku až dopředu",
  metaDescription:
    "Jak ostříhat bob do jedné délky krok za krokem: dohoda na orientačním bodě, rozdělení, vodicí linie v zátylku bez zvedání, záda, boky, uši a kontrola v suchu.",
  keyword: "jak ostříhat bob",
  keywords: [
    "jak ostříhat long bob",
    "jak si sama ostříhat bob",
    "jak ostříhat dlouhé vlasy na krátké",
    "jak ostříhat vlasy do jedné délky",
    "bob po bradu krok za krokem",
    "jak ostříhat vlasy po ramena",
    "jak často zastřihávat bob",
  ],
  excerpt: "Dlouhé vlasy ostříhané na bob po bradu do jedné délky v deseti krocích: vodicí linie v zátylku, tenké vrstvy rozčesané přímo dolů, boky a nakonec kontrola v suchu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-toc-va-khach-voi-kieu-bob-bang-vua-cat"),
    alt: "Kadeřnice v krémové hedvábné halence stojí za blond klientkou s čerstvě ostříhaným bobem po bradu do jedné délky, obě se usmívají v salonu v pařížském stylu",
  },
  takeaways: [
    "Délku určete **orientačním bodem** ještě na suchých vlasech: pramen přiložte k bradě a řekněte klientce, kam až bude střih sahat.",
    "Vodicí linií je jeden velmi tenký vodorovný pramen v zátylku, rozčesaný přímo dolů při **nulovém zvedání** a s velmi lehkým tahem.",
    "Každou další vrstvu rozčešete dolů přes vodicí linii a ostříháte přesně na ni. Když u týlní kosti vlasy byť jen trochu zvednete, vzniknou vrstvy.",
    "Při stříhání zátylku má klientka bradu mírně skloněnou. Před boky **zvedne hlavu do rovna**, napřímí se a rozkříží nohy.",
    "Vlasy vyfoukejte a znovu zkontrolujte, protože teprve pak leží tak, jak je klientka uvidí doma.",
  ],
  intro: [
    "Jak ostříhat bob? Nejde o žádný jednotlivý obtížný střih. Těžké je dosáhnout toho, aby desítky pramenů ostříhaných v různých chvílích skončily na jedné rovné linii. Kadeřnice proto nejdřív vytvoří vodicí linii v zátylku a každou další vrstvu k ní přivede přesně, bez zvedání a bez tahu.",
    "Článek vychází z postupu v lekci VaraaAi Academy „Střihy do jedné délky a bob: praktický postup krok za krokem“ z kurzu Kadeřnictví, v níž se z dlouhých vlasů stříhá bob po bradu do jedné délky. Když ho projdete, ostříháte celý účes a linii si sami zkontrolujete ze všech tří stran. Proč musí být zvedání nulové a proč má klientka sedět rovně, vysvětluje teoretický článek [bob účes](lesson:cat-nu-bang-hieu-dung).",
  ],
  sections: [
    {
      id: "nez-zacnete-strihat-dlouhe-vlasy-na-bob",
      title: "Než začnete stříhat dlouhé vlasy na bob",
      blocks: [
        { p: "Při přechodu z dlouhých vlasů na bob se ubírá hodně délky, a proto je dobré tři věci rozhodnout dřív, než vezmete nůžky do ruky." },
        {
          ul: [
            "**Nejdřív ubrat přebytečnou délku.** Mnoho kadeřnic nejdřív odstřihne část dlouhých konečků a nechá vlasy o pár centimetrů delší, než bude linie bobu, aby se s nimi lépe pracovalo. Skutečná linie to ještě není.",
            "**Chce klientka vlasy ponechat?** Pokud ano, zeptejte se ještě před mytím, vlasy stáhněte do culíku a ostříhejte je v suchu.",
            "**Kudrnaté nebo vlnité vlasy.** Klientce předem řekněte, že se po vyschnutí vlasy zkrátí, a proto je necháte o trochu delší.",
          ],
        },
        { p: "Konzultace a rozdělení vlasů probíhají tak, jak je popsáno v článcích o [konzultaci před střihem](lesson:toc-tu-van-chia-vung-hieu-dung) a [rozdělení vlasů před stříháním](lesson:toc-tu-van-chia-vung)." },
      ],
    },
    {
      id: "tenke-prameny-a-stejnomerne-vlhke-vlasy-dve-podminky-strihu",
      title: "Tenké prameny a stejnoměrně vlhké vlasy: dvě podmínky střihu do jedné délky",
      blocks: [
        { p: "Linie do jedné délky stojí celá na tom, že pod vlasy, které držíte, vidíte vodicí linii. Prameny proto musí být úhledně sepnuté těsně k hlavě a vždy uvolníte jen jeden tenký vodorovný pramen." },
        { img: { src: img("chia-vung-toc-kep-gon-truoc-khi-cat-bob"), alt: "Pohled zezadu na vlhké blond vlasy klientky rozdělené rovnými pěšinkami, každá partie úhledně sepnutá stříbrnými skřipci", caption: "Úhledně sepnuté partie a rovné pěšinky. Jako první se uvolní nejspodnější vlasy v zátylku." } },
        { img: { src: img("tha-lon-ngang-mong-o-gay-de-cat-duong-chuan"), alt: "Kadeřnice vedle klientky, jejíž vlasy jsou nahoře sepnuté, rozčesává černým hřebenem tenkou vrstvu vlasů v zátylku přímo dolů k šíji", caption: "Jeden tenký vodorovný pramen v zátylku rozčesaný přímo dolů, vše ostatní sepnuté nahoře." } },
        { p: "Vrstvy vzadu mají asi jeden až dva centimetry. U hustých vlasů berte vrstvy ještě tenčí. Vlasy mají být jen stejnoměrně vlhké, nikdy ne mokré až kapající. Jak během práce schnou, znovu je pokropte, aby každá vrstva přišla pod nůžky stejně vlhká." },
      ],
    },
    {
      id: "tri-caste-chyby-pri-strihani-bobu",
      title: "Tři časté chyby při stříhání bobu",
      blocks: [
        {
          table: {
            head: ["Chyba", "Výsledek", "Jak se jí vyhnout"],
            rows: [
              ["Nepozorovaně vlasy trochu zvednete, hlavně u týlní kosti", "Z linie se stanou vrstvy a konečky ztratí váhu", "Rozčesávejte opravdu přímo dolů, těsně k vrstvě pod sebou"],
              ["Vlasy nad uchem se napnou", "Po uvolnění vyskočí a nad uchem vznikne mezera", "U ucha vlasy držte velmi lehce a nechte je přirozeně spadnout"],
              ["Nakloněná hlava nebo překřížené nohy klientky", "Obě strany skončí nestejně a vy o tom nevíte", "Klientka sedí rovně a hlavu drží vzpřímeně před boky i před porovnáním stran"],
            ],
          },
        },
        { p: "Všem třem chybám zabráníte stejnými návyky: tenkými prameny, lehkou rukou a častým pohledem do zrcadla." },
      ],
    },
    {
      id: "dostrizeni-v-suchu-odstavajici-vlasky-a-efilace",
      title: "Dostřižení v suchu: odstávající vlásky a efilace",
      blocks: [
        { p: "Vlasy se při schnutí zkrátí a usadí se do svého skutečného pádu. Prameny, které z linie vyčnívají, jsou vidět teprve teď. Vlasy rozčešte přímo dolů, znovu si prohlédněte linii a odstávající vlásky ukrajujte jeden po druhém špičkami nůžek." },
        { img: { src: img("tia-soi-toc-loi-ra-khi-toc-bob-da-kho"), alt: "Kadeřnice jednou rukou rozčesává suché konečky klientčina bobu černým hřebenem přímo dolů a druhou rukou přibližuje nůžky k linii", caption: "V suchu rozčešte vlasy přímo dolů a ubírejte jen prameny, které vyčnívají." } },
        { p: "Efilace konečků je něco jiného a dělá se jen tehdy, když klientka chce měkčí konečky. Pak je velmi lehce naefilujete. Pokud má ráda ostrý, výrazný bob, nechte linii rovnou." },
      ],
    },
    {
      id: "bezpecnost-a-hygiena-pri-strihani-tesne-u-krku",
      title: "Bezpečnost a hygiena při stříhání těsně u krku",
      blocks: [
        { note: "Prsty držte vždy mezi čepelí a kůží klientky, zvlášť když stříháte vodicí linii těsně u krku. Stříhejte jen na délku, na které jste se s klientkou dohodli. Nůžky, hřebeny a skřipce se po každé klientce čistí a dezinfikují podle návodu k přípravku a krční pásky jsou jednorázové. Pravidla se v jednotlivých zemích liší; viz také [jak dezinfikovat nástroje](lesson:ve-sinh-dung-cu).", kind: "warn", title: "Nepřeskakujte" },
        { p: "Názvy bobů a způsoby výuky se mezi školami a zeměmi liší. Tento článek je pomůcka pro výuku a nenahrazuje odbornou kvalifikaci." },
      ],
    },
    {
      id: "jak-casto-zastrihavat-bob-a-co-si-zapsat-do-karty-klientky",
      title: "Jak často zastřihávat bob a co si zapsat do karty klientky",
      blocks: [
        { p: "Mnoho klientek se vrací na zastřižení asi po 6–8 týdnech, aby linie vydržela. Je to častý zvyk, ne pravidlo. Než klientka odejde, ukažte jí, jak si vlasy doma vyfoukat: ve směru, kterým padají, a konečky jemně podhnout dovnitř." },
        { p: "Ve VaraaAi si délku, na kterou jste stříhali, a orientační bod zapište do poznámek u klientky v sekci [Zákazníci](lesson:khach-hang), aby příště nikdo nemusel hádat. Při placení rovnou nabídněte další zastřižení v [kalendáři rezervací](lesson:lich-hen). Pokud salon účtuje nový střih a zastřižení zvlášť, dejte každému vlastní délku v nabídce [Služby](lesson:dich-vu)." },
      ],
    },
  ],
  howTo: {
    title: "Jak ostříhat bob po bradu: jednotlivé kroky",
    id: "jak-ostrihat-bob-po-bradu-jednotlive-kroky",
    after: "nez-zacnete-strihat-dlouhe-vlasy-na-bob",
    lead: "Deset kroků v pořadí podle videa z lekce: nejdřív záda, potom boky a dvě kontroly, jedna v mokru a jedna v suchu.",
    supplies: [
      "Kadeřnické nůžky, hřeben na stříhání a hřeben s ocasem, vyčištěné a dezinfikované",
      "Skřipce na rozdělení vlasů",
      "Rozprašovač s jemnou mlhou a ručník",
      "Fén a kulatý kartáč",
      "Jednorázový krční pásek a pláštěnka",
      "Ruční zrcátko",
    ],
    steps: [
      {
        name: "Umyjte si ruce a ovažte krční pásek",
        text: "Umyjte si ruce a zkontrolujte, že nůžky, hřebeny a skřipce byly po předchozí klientce vyčištěny a dezinfikovány. Kolem krku klientky ovažte jednorázový krční pásek a teprve přes něj zapněte pláštěnku.",
        image: { src: img("quan-giay-co-truoc-khi-cat-toc-bob"), alt: "Kadeřnice zapíná černou pláštěnku kolem krku blond klientky, uvnitř límce těsně u krku je ovinutý bílý papírový pásek" },
      },
      {
        name: "Proveďte konzultaci a domluvte orientační bod",
        text: "Konzultujte na suchých vlasech: prohlédněte si referenční fotografii a zeptejte se, zda si klientka vlasy často svazuje nebo zastrkuje za uši. Pramen přiložte k bradě a řekněte klientce, na jakou délku se stříhá. Zkontrolujte linii vlasů v zátylku, zda tam nejsou víry, a prohlédněte si krk a ramena.",
      },
      {
        name: "Umyjte, rozčešte a udržujte vlasy stejnoměrně vlhké",
        text: "Vlasy umyjte, osušte ručníkem a rozčešte od konečků nahoru. Mají být jen stejnoměrně vlhké, ne kapající. Jsou-li velmi dlouhé, nejdřív odstřihněte přebytečnou délku a nechte je o pár centimetrů delší, než bude linie bobu.",
      },
      {
        name: "Udělejte střední pěšinku a rozdělte vlasy",
        text: "Vlasy rozdělte středovou pěšinkou od přední linie vlasů až k temeni, pak rozdělte jednotlivé partie a každou úhledně sepněte těsně k hlavě. Vzadu uvolněte jeden velmi tenký vodorovný pramen v zátylku a vše ostatní sepněte nahoře.",
        image: { src: img("re-ngoi-giua-bang-duoi-luoc-truoc-khi-chia-vung"), alt: "Pohled shora na kadeřnici, která špičkou ocasu hřebenu vede středovou pěšinku vlhkými blond vlasy klientky", caption: "Středová pěšinka vedená ocasem hřebenu od přední linie vlasů k temeni." },
      },
      {
        name: "Ostříhejte vodicí linii v zátylku",
        text: "Požádejte klientku, aby hlavu mírně předklonila, bradu trochu skloněnou, a držela v klidu. Pramen rozčešte přímo dolů ke krku při zvedání 0° a držte ho mezi ukazovákem a prostředníčkem, prsty vodorovně, s velmi lehkým tahem. Těsně pod prsty ostříhejte rovnou vodorovnou linii, nejdřív uprostřed, pak boky podle středu. U bobu po bradu vede linie v zátylku většinou kolem poloviny krku nebo níž, podle dohodnutého tvaru. Hned zkontrolujte, že oba konce jsou ve stejné výšce a linie je rovnoběžná s podlahou.",
        image: { src: img("cat-duong-chuan-o-gay-goc-nang-0-do"), alt: "Detail zátylku klientky: ruka kadeřnice drží tenký pramen naplocho u krku mezi dvěma prsty a nůžky stříhají rovně těsně pod nimi", caption: "Prsty vodorovně, vlasy držené těsně u krku. Čepel vede rovnoběžně s prsty pod nimi." },
      },
      {
        name: "Ostříhejte vrstvy vzadu",
        text: "Uvolněte další vodorovný pramen a rozčešte ho přímo dolů přes vodicí linii. Tenkou vrstvou si prohlédněte vodicí linii pod ní a stříhejte přesně na ni, bez zvedání a bez tahu. Pracujte vrstvu po vrstvě až k týlní kosti a pak k temeni, přičemž klientka drží hlavu pořád ve stejné poloze. U týlní kosti se hlava vyklenuje a vlasy se s ní snadno vytahují ven, proto je rozčesávejte opravdu přímo dolů, těsně k vrstvě pod sebou.",
      },
      {
        name: "Ostříhejte boky",
        text: "Požádejte klientku, aby hlavu zase zvedla do rovna, napřímila se a rozkřížila nohy. Uvolněte nejspodnější vodorovný pramen u ucha, rozčešte ho dolů, vezměte kousek už ostříhaných vlasů ze zad jako vodítko a linii vedte dopředu až k bradě. U ucha vlasy nikdy nenapínejte. Pracujte vrstvu po vrstvě až k pěšince a pak úplně stejně udělejte druhou stranu.",
        image: { src: img("cat-hai-ben-toc-bob-ngang-cam"), alt: "Klientka sedí vzpřímeně z profilu, vlhké blond vlasy má rozčesané přímo dolů, zatímco kadeřnice lehce drží boční vrstvu a stříhá rovně ve výšce brady", caption: "Hlava rovně, boční vlasy padají přirozeně, linie plynule navazuje od zad dopředu." },
      },
      {
        name: "Zkontrolujte obě strany a záda",
        text: "Postavte se za klientku a dívejte se do zrcadla, hlava rovně, pohled dopředu. Oba konce po stranách brady držte vedle sebe a porovnejte jejich výšku; delší stranu zkracujte po malých kouscích. Vlasy rozčešte přímo dolů a prohlédněte linii zezadu i z obou stran: musí být rovná, plynulá a rovnoběžná s podlahou. Hned za uchem, kde záda přecházejí v boky, bývá malý roh; lehce ho zastřihněte, aby linie plynula.",
        image: { src: img("toc-bob-bang-nhin-nghieng-song-song-voi-san"), alt: "Blond klientka z profilu s hlavou vzpřímeně, její střih do jedné délky ukazuje rovnou linii konečků od zátylku dopředu", caption: "Z profilu: konečky vedou ve stejné výšce, rovnoběžně s podlahou, bez stupínku za uchem." },
      },
      {
        name: "Vyfoukejte a zkontrolujte v suchu",
        text: "Vlasy sušte ve směru, kterým padají, shora dolů, a kulatým kartáčem konečky jemně podhýbejte dovnitř. Po vysušení vlasy rozčešte přímo dolů a znovu si prohlédněte linii. Každý vyčnívající pramen ukrojte špičkami nůžek; pokud klientka chce měkčí konečky, velmi lehce je naefilujte.",
        image: { src: img("say-toc-bob-bang-luoc-tron-cuon-duoi-vao-trong"), alt: "Kadeřnice s černým fénem a kulatým kartáčem fouká klientce blond bob, konečky se jemně stáčejí kolem kartáče" },
      },
      {
        name: "Dokončete, zapište a uklidťte",
        text: "Z krku smeťte uvolněné vlasy a ručním zrcátkem klientce ukažte záda. Zeptejte se, zda by si něco přála upravit, a hned to udělejte, potom jí ukažte, jak si vlasy doma vyfoukat. Do karty klientky zapište délku, na kterou jste stříhali. Až klientka odejde, nůžky, hřebeny a skřipce vyčistěte a dezinfikujte, krční pásek vyhoďte a vlasy pod židlí zameťte.",
      },
    ],
  },
  faq: [
    {
      q: "Jak ostříhat bob a kde začít?",
      a: "V zátylku. Po rozdělení vlasů kadeřnice uvolní jeden velmi tenký vodorovný pramen v zátylku, rozčeše ho přímo dolů při nulovém zvedání a ostříhá rovnou linii: to je vodicí linie. Podle ní se pak přesně ostříhají vrstvy vzadu a nakonec boky.",
    },
    {
      q: "Stříhá se střih do jedné délky na mokré, nebo na suché vlasy?",
      a: "Podle postupu z lekce se vlasy umyjí a drží stejnoměrně vlhké, nikdy kapající, a jak schnou, znovu se pokropí. Po vyfoukání se linie ještě jednou zkontroluje, protože vlasy se při schnutí zkrátí a odstávající prameny jsou dobře vidět až pak. Kudrnaté a vlnité vlasy se zkrátí víc, a proto se nechávají o trochu delší.",
    },
    {
      q: "Liší se stříhání vlasů po ramena od stříhání bobu po bradu?",
      a: "Technika do jedné délky je stejná: vodicí linie v zátylku, vrstvy rozčesané přímo dolů při nulovém zvedání a stříhané přesně na ni. Mění se orientační bod, na kterém se s klientkou dohodnete. Pamatujte, že vlasy, které končí přímo na ramenou, o ně narážejí a vyhýbají se ven, proto se obvykle volí délka nad rameny nebo zřetelně pod nimi.",
    },
    {
      q: "Proč mám po ostříhání bobu mezeru nad uchem?",
      a: "Protože se při stříhání vlasy nad uchem napnuly. Ucho vyčnívá, takže po uvolnění vlasy vyskočí a skončí kratší než zbytek. U ucha vlasy před stříháním držte velmi lehce a nechte je přirozeně spadnout.",
    },
    {
      q: "Co když chce klientka dlouhé vlasy ponechat?",
      a: "Zeptejte se před mytím. Pokud je chce ponechat, vlasy stáhněte do culíku a ostříhejte je v suchu, pak vlasy umyjte a ostříhejte linii bobu. Culík odstřihněte o pár centimetrů delší, než bude linie bobu, protože skutečná linie se stříhá až potom.",
    },
    {
      q: "Jak často je třeba bob zastřihávat?",
      a: "Mnoho klientek se vrací na zastřižení asi po 6–8 týdnech, aby linie vydržela. Je to častý zvyk, ne pravidlo, a záleží na tom, jak ostrou linii bobu chce kdo udržet.",
    },
  ],
  related: ["cat-nu-bang-hieu-dung", "toc-tu-van-chia-vung", "cat-nu-tang", "say-tao-kieu"],
};

export default article;

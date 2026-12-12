import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-mai/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-ostrihat-ofinu",
  lesson: "cat-mai",
  category: "hair",
  title: "Jak ostříhat ofinu na dvě strany: 10 kroků k ofině se střední pěšinkou a rámujícím pramenům",
  metaTitle: "Jak ostříhat ofinu na dvě strany: 10 kroků, nic nezkrátíte",
  metaDescription:
    "Jak ostříhat ofinu na dvě strany krok za krokem: trojúhelníková partie, první střih záměrně dlouhý, dvě šikmé poloviny, rámující prameny a dostřižení v suchu.",
  keyword: "jak ostříhat ofinu",
  keywords: [
    "jak ostříhat ofinu šikmo",
    "jak ostříhat dlouhou ofinu",
    "jak správně ostříhat ofinu",
    "jak si ostříhat ofinu návod",
    "curtain bangs jak ostříhat",
    "ofina na dvě strany",
  ],
  excerpt: "Deset kroků k ofině na dvě strany se středovou pěšinkou na dlouhých vlasech: záměrně dlouhý střih na vlhkých vlasech, šikmé linie, foukaná a teprve potom dohodnutá délka v suchu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("kiem-tra-hai-ben-mai-bay-co-can-khong"),
    alt: "Kadeřnice stojí za ženou s dlouhými blond vlasy a drží oba konce její ofiny na dvě strany ve výšce lícních kostí, aby porovnala délku obou stran",
  },
  takeaways: [
    "První střih udělejte **záměrně dlouhý**, ke špičce nosu. Vlhké vlasy po vyschnutí poskočí nahoru, takže ještě nestříhejte na dohodnutou délku.",
    "Ofinu rozčešte dolů **bez napětí**, prsty ji jen lehce podepírejte.",
    "Každá polovina ofiny na dvě strany se stříhá **šikmo** od středu čela k lícní kosti. Rámující prameny na tuto linii navazují.",
    "Ofinu nejdřív vysušte, teprve potom ji v suchých vlasech dostříhejte, po několika milimetrech.",
    "Při stříhání kolem obličeje má klientka zavřené oči. Špičky nůžek míří do strany, dolů nebo ven, nikdy k očím.",
  ],
  intro: [
    "Když se učíte, jak ostříhat ofinu na dvě strany, učíte se vlastně dva střihy, ne jeden: první na vlhkých vlasech, záměrně dlouhý, a druhý po vyfoukání, kterým ofinu zkrátíte na délku dohodnutou s klientkou. Mezi nimi přicházejí šikmé linie, které ofině dávají tvar: nejkratší uprostřed čela, ke spánkům a lícním kostem delší.",
    "Článek vychází z lekce VaraaAi Academy „Ofina na dvě strany a rámující prameny: praktický postup krok za krokem“ z kurzu Kadeřnictví, vystříhané na klientce s dlouhými vlasy. Když projdete všech deset kroků, ostříháte ofinu se středovou pěšinkou a rámujícími prameny, které na ni plynule navazují. Pokud ještě řešíte, jaká ofina klientce sluší, nebo chcete pochopit, proč ofiny tak často vyjdou kratší, než mají, přečtěte si teoretický článek [druhy ofiny](lesson:cat-mai-hieu-dung).",
  ],
  sections: [
    {
      id: "ofina-na-dve-strany-se-stredovou-pesinkou-cilovy-tvar-a-prav",
      title: "Ofina na dvě strany se středovou pěšinkou: cílový tvar a pravidlo dvou střihů",
      blocks: [
        { p: "Než vezmete nůžky do ruky, představte si výsledek. Ofina se dělí přesně uprostřed. Nejkratší místo je uprostřed čela, obvykle se dotýká obočí nebo končí těsně pod ním. Odtud se vlasy po šikmé linii prodlužují k lícním kostem a pak přecházejí do rámujících pramenů, které končí u brady nebo u klíčních kostí. Dlouhé vlasy vzadu se téměř nemění." },
        {
          table: {
            head: ["Střih", "Vlasy", "Jak daleko"],
            rows: [
              ["První střih", "Lehce vlhké", "Ke špičce nosu; jen dočasná délka"],
              ["Šikmé linie na obou polovinách", "Lehce vlhké", "Od středu čela k lícní kosti"],
              ["Dostříhání po vyfoukání", "Suché", "Postupně na dohodnutou délku, po několika milimetrech"],
            ],
          },
        },
        { p: "Důvod tohoto pořadí je prostý: vlhké vlasy po uschnutí poskočí nahoru. Když nejdřív stříháte dlouhé a dolaďujete až v suchu, nikdy nestříhnete příliš nakrátko." },
        { note: "Postupy stříhání ofiny se liší podle škol i zemí. Lekce je pomůcka pro výuku, nikoli oprávnění k výkonu povolání.", kind: "info", title: "Než začnete" },
      ],
    },
    {
      id: "tri-caste-chyby-pri-strihani-ofiny-na-dve-strany",
      title: "Tři časté chyby při stříhání ofiny na dvě strany",
      blocks: [
        {
          table: {
            head: ["Chyba", "Co se stane", "Jak se jí vyhnout"],
            rows: [
              ["Ofinu při stříhání napnete", "Po uvolnění vyskočí nahoru a je kratší, než jste chtěli", "Rozčesat dolů bez napětí, prsty jen lehce podepírat"],
              ["Stříháte, zatímco klientka nakloní hlavu nebo se dívá dolů do telefonu", "Když se posadí zpříma, je ofina nerovná", "Stříhejte a porovnávejte jen při rovné hlavě a pohledu před sebe"],
              ["Vezmete vlasy příliš daleko ke spánkům", "Ofina zakryje celý obličej, působí těžce a jde velmi špatně opravit", "Rohy trojúhelníku končí v koutcích čela, nad vnějšími konci obočí"],
            ],
          },
        },
        { p: "Třetí chybu napravíte nejhůř. Proto při dělení vlasů vždy nejdřív vezměte méně." },
      ],
    },
    {
      id: "uprava-ofiny-podle-klientky-husta-nebo-ridka-bryle-vir-na-ce",
      title: "Úprava ofiny podle klientky: hustá nebo řídká, brýle, vír na čele",
      blocks: [
        { p: "Deset kroků zůstává stejných, ale několik drobných rozhodnutí se mění podle toho, kdo sedí v křesle." },
        {
          ul: [
            "**Chce hustou ofinu.** Posuňte špičku trojúhelníku trochu dozadu, abyste vzali více vlasů.",
            "**Chce lehkou, řídkou ofinu.** Vezměte mělčí trojúhelník s méně vlasy. Pokud to nestačí, přidejte tenkou vrstvu zezadu.",
            "**Nosí brýle.** Ofina má končit trochu nad obroučkami, aby ji nezvedaly.",
            "**Má vír na linii čela.** Upozorněte ji předem a na straně víru nechte ofinu delší.",
            "**Často si vlasy sepíná.** Na rámující prameny vezměte jen tenké prameny. Když jich vezmete moc, po sepnutí vlasů jí po stranách visí celý pás krátkých vlasů.",
          ],
        },
        { note: "Ostříhané vlasy se vrátit nedají, ale vlasy, které jste nevzali, můžete vždy přidat. Když váháte mezi dvěma množstvími, vyberte menší.", kind: "tip", title: "Nejdřív vezměte méně" },
      ],
    },
    {
      id: "jak-upravit-ofinu-na-dve-strany-a-co-klientce-rict",
      title: "Jak upravit ofinu na dvě strany a co klientce říct",
      blocks: [
        { p: "Ofina na dvě strany dostane tvar teprve správným vysušením, takže rada je stejně důležitá jako střih. Doma se suší přesně jako v kroku 7: ofinu vysušte jako první, ještě ve vlhkých vlasech, s tryskou mířící dolů, pročešte ji doleva a pak doprava a obě poloviny pak kulatým kartáčem vyklopte do stran. Nechte klientku, ať si fén vezme a zkusí to jednou sama přímo v křesle. Zbytek hlavy najdete v článku [jak foukat vlasy](lesson:say-tao-kieu)." },
        {
          ul: [
            "Čím je ofina na dvě strany delší, tím se s ní snáz žije. Pokud ji chce nechat dorůst, může; splyne s vlasy kolem obličeje.",
            "Objednejte ji na zastřižení ofiny za několik týdnů.",
          ],
        },
      ],
    },
    {
      id: "bezpecnost-kolem-oci-a-hygiena-nastroju",
      title: "Bezpečnost kolem očí a hygiena nástrojů",
      blocks: [
        {
          ul: [
            "Klientka má zavřené oči pokaždé, když jsou nůžky blízko obličeje. Zavřené oči také chrání před ostříhanými vlasy.",
            "Špičky nůžek míří do strany, dolů nebo ven, nikdy k očím. Při stříhání špičkami nůžek (point cutting) jsou vaše prsty mezi nůžkami a jejím obličejem.",
            "Ostříhané vlasy z obličeje smeťte měkkým štětcem dřív, než otevře oči.",
            "Krční pásky jsou jednorázové. Hřebeny, nůžky a skřipce se po každé klientce čistí a dezinfikují, jak je popsáno v článku [dezinfekce nástrojů](lesson:ve-sinh-dung-cu).",
          ],
        },
        { note: "Pravidla hygieny a pravidla pro výkon povolání se v jednotlivých zemích liší. Zjistěte si pravidla země, kde pracujete.", kind: "warn", title: "Pravidla se liší" },
      ],
    },
    {
      id: "zapiste-ofinu-a-nabidnete-zastrizeni-ofiny-v-online-rezervac",
      title: "Zapište ofinu a nabídněte zastřižení ofiny v online rezervaci",
      blocks: [
        { p: "Právě kvůli ofině se klientky vracejí do salonu nejčastěji mezi dvěma střihy. Ve VaraaAi si délku ofiny a stranu víru zapište do poznámek u klientky v sekci [zákazníci](lesson:khach-hang). Můžete také [vytvořit krátkou službu](lesson:dich-vu) s názvem „Zastřižení ofiny“, aby si klientky samy rezervovaly [termín](lesson:lich-hen) za několik týdnů a nemusely nejdřív psát." },
      ],
    },
  ],
  howTo: {
    title: "Jak ostříhat ofinu na dvě strany se středovou pěšinkou: postup",
    id: "jak-ostrihat-ofinu-na-dve-strany-se-stredovou-pesinkou-postu",
    after: "ofina-na-dve-strany-se-stredovou-pesinkou-cilovy-tvar-a-prav",
    lead: "Deset kroků v pořadí lekčního videa, vystříhaných na klientce s dlouhými vlasy.",
    supplies: [
      "Kadeřnické nůžky, hřeben s ocasem a skřipce, očištěné a vydezinfikované",
      "Jednorázový krční pásek a pláštěnka",
      "Rozprašovač na lehké navlhčení ofiny",
      "Fén a malý kulatý kartáč",
      "Měkký štěteček na ostříhané vlasy na obličeji",
    ],
    steps: [
      {
        name: "Příprava",
        text: "Umyjte si ruce. Hřebeny, nůžky a skřipce jsou od minulé klientky očištěné a vydezinfikované. Klientce omotejte kolem krku jednorázový krční pásek a teprve pak zapněte pláštěnku.",
        image: { src: img("quan-giay-co-truoc-khi-cat-mai"), alt: "Kadeřnice omotává ženě kolem krku bílý krční pásek a před střihem přes něj zapíná černou pláštěnku" },
      },
      {
        name: "Konzultace v suchých vlasech a hledání vírů",
        text: "Prsty položte vlasy na čelo, aby klientka viděla, kde ofina skončí. U ofiny na dvě strany se nejkratší místo obvykle dotýká obočí nebo je těsně pod ním. Zeptejte se, jestli ji zvládne každé ráno vyfoukat, jestli nosí brýle a jestli si často sepíná vlasy. Potom vlasy nadzvedněte a hledejte vír na linii čela. Pokud tam je, řekněte jí to před střihem.",
        image: { src: img("chi-cho-mai-dung-tren-tran-khach"), alt: "Kadeřnice stojí vedle klientky a oběma rukama jí pokládá suché přední vlasy na čelo, aby ukázala, kde ofina skončí", caption: "Délku ukažte přímo na obličeji klientky, dokud jsou vlasy suché." },
      },
      {
        name: "Rozdělte trojúhelníkovou partii",
        text: "Vlasy lehce navlhčete a uhlaďte hřebenem. Špičku ocasu hřebenu položte do koutku čela, těsně nad vnější konec obočí, a veďte šikmou linii nahoru ke špičce trojúhelníku na temeni, pak totéž na druhé straně. Vlasy uvnitř trojúhelníku rozčešte rovně dolů přes obličej, ostatní učešte dozadu a sepněte. Zepředu musí být obě strany trojúhelníku stejné. Nejdřív vezměte méně vlasů; přidat můžete vždycky.",
        image: { src: img("chia-tam-giac-toc-mai-bang-luoc-duoi-nhon"), alt: "Vlhké vlasy trojúhelníkové partie rozčesané rovně dolů přes obličej klientky, kadeřnice drží černý hřeben a boční vlasy jsou sepnuté dozadu" },
      },
      {
        name: "První střih udělejte záměrně dlouhý",
        text: "Požádejte klientku, ať zavře oči a drží hlavu rovně. Ofinu rozčešte bez napětí rovně dolů uprostřed obličeje. Vlasy lehce podepřete ukazovákem a prostředníkem u špičky nosu a stříhejte rovně těsně pod nimi, čepele rovnoběžně s prsty, špičkami do strany. Je to jen dočasná délka, protože vlasy jsou vlhké a po vyschnutí poskočí nahoru.",
        image: { src: img("duong-cat-mai-dau-tien-ngang-dau-mui"), alt: "Klientka se zavřenýma očima, vlhká ofina rozčesaná rovně dolů přes střed obličeje; kadeřnice ji podpírá dvěma prsty a drží nůžky vodorovně ve výšce nosu", caption: "První střih končí u špičky nosu, nůžky vodorovně, špičky míří do strany." },
      },
      {
        name: "Ostříhejte obě poloviny šikmo",
        text: "Ofinu rozdělte přesně uprostřed. Jednu polovinu rozčešte dolů podél obličeje a přiložte dva prsty šikmo od středu čela dolů k lícní kosti. Stříhejte podél vnější hrany prstů, čepele rovnoběžně s nimi, nízko a dál od očí klientky. Druhou polovinu ostříhejte přesně ve stejném úhlu a pak ji porovnejte s první.",
        image: { src: img("cat-cheo-nua-mai-bay-tu-giua-tran-ra-go-ma"), alt: "Klientka se zavřenýma očima, jedna polovina vlhké ofiny rozčesaná podél obličeje; kadeřnice přikládá prsty šikmo od čela k lícní kosti a pod nimi stříhá nůžkami", caption: "Prsty na šikmé linii, nůžky je sledují nízko, dál od očí." },
      },
      {
        name: "Ostříhejte rámující prameny",
        text: "Uvolněte boční skřipce. Vezměte tenký pramen před uchem a rozčešte ho dopředu přes obličej. Prsty položte šikmo tak, aby pokračovaly linii ofiny dolů k bradě nebo klíčním kostem podle dohody, a pod prsty stříhejte nůžkami mířícími dolů, pryč od obličeje. Stejně postupujte na druhé straně. Berte jen tenké prameny, aby si dlouhé vlasy vzadu zachovaly hustotu.",
        image: { src: img("tia-toc-om-quanh-mat-noi-tiep-mai-bay"), alt: "Žena se zavřenýma očima; kadeřnice za ní drží vlhký pramen vedle obličeje šikmo ve výšce brady a nůžky přikládá pod své prsty" },
      },
      {
        name: "Nejdřív vysušte ofinu",
        text: "Ofina schne nejrychleji, proto se suší první. Trysku fénu namiřte dolů po délce vlasů. Ofinu pročešte doleva a vysušte, pak doprava a vysušte, několikrát po sobě, aby vlasy u kořínků ležely hladce, i na víru. Potom malým kulatým kartáčem jemně nadzvedněte kořínky a obě poloviny vyklopte do stran, pryč od obličeje.",
        image: { src: img("say-mai-bay-bang-luoc-tron-nho"), alt: "Kadeřnice suší klientce ofinu malým kulatým kartáčem a černým fénem mířícím dolů, klientka odpočívá se zavřenýma očima" },
      },
      {
        name: "Dostříhejte délku v suchých vlasech",
        text: "Teprve teď vidíte, kde ofina doopravdy sedí. Požádejte klientku, ať zavře oči, zkraťte ofinu o pár milimetrů, pusťte a znovu se podívejte. Konečky změkčíte metodou point cutting: špičky nůžek nahoru, drobné zásahy do konečků, prsty mezi nůžkami a jejím obličejem. Nezastřihujte příliš hluboko, jinak ofina vypadá roztřepeně a řídce.",
      },
      {
        name: "Zkontrolujte souměrnost",
        text: "Klientka sedí zpříma, hlavu drží rovně a dívá se před sebe do zrcadla. Chyťte obě strany ofiny a porovnejte je ve stejném místě u lícních kostí; delší stranu zastřihněte. Ustupte a prohlédněte si celý obličej, pak se klientky zeptejte, jestli je délka správná.",
      },
      {
        name: "Dokončete a zapište",
        text: "Než klientka otevře oči, jemně jí měkkým štětcem smeťte ostříhané vlasy z obličeje. Ukažte jí, jak ofinu vysušit, a nechte ji to jednou vyzkoušet. Do karty klientky zapište, jak dlouhá je ofina a na které straně je vír, a objednejte ji na zastřižení ofiny za několik týdnů. Až odejde, hřebeny, nůžky a skřipce očistěte a vydezinfikujte.",
      },
    ],
  },
  faq: [
    {
      q: "Stříhá se ofina na dvě strany mokrá, nebo suchá?",
      a: "Obojí. První střih a šikmé linie se dělají na lehce vlhkých vlasech a záměrně dlouhé, ke špičce nosu. Teprve po vyfoukání se ofina dostříhá na dohodnutou délku, po několika milimetrech, protože teprve pak je vidět, kde doopravdy sedí.",
    },
    {
      q: "Jak rozdělit vlasy na ofinu na dvě strany?",
      a: "Rozdělte trojúhelník: dva spodní rohy v koutcích čela, těsně nad vnějšími konci obočí, a špičku na temeni. Obě strany musí být stejné. Pro hustší ofinu posuňte špičku dozadu, pro řidší vezměte mělčí trojúhelník a vždy nejdřív vezměte méně vlasů.",
    },
    {
      q: "Jak dlouhá má být ofina na dvě strany?",
      a: "Nejkratší místo uprostřed se obvykle dotýká obočí nebo je těsně pod ním, odtud se ofina prodlužuje k lícním kostem. Když klientka nosí brýle, má ofina končit trochu nad obroučkami, aby ji nezvedaly. Délka se domlouvá v suchých vlasech tak, že se položí na čelo.",
    },
    {
      q: "Proč mám ofinu na dvě strany každou jinak dlouhou?",
      a: "Většinou proto, že se stříhala nebo porovnávala, když klientka nakláněla hlavu nebo se dívala dolů. Posaďte ji zpříma, nechte ji dívat se před sebe do zrcadla, chyťte obě strany ofiny a porovnejte je ve stejném místě u lícních kostí. Delší stranu zastřihněte.",
    },
    {
      q: "Jak upravit ofinu na dvě strany, aby se hezky rozdělila?",
      a: "Ofinu sušte jako první, ještě ve vlhkých vlasech, s tryskou mířící dolů. Několikrát ji pročešte doleva a doprava, aby kořínky ležely hladce, potom je kulatým kartáčem lehce nadzvedněte a obě poloviny vyklopte do stran, pryč od obličeje.",
    },
    {
      q: "Musí se ofina na dvě strany stříhat znovu, jak roste?",
      a: "Ne nutně. Čím je delší, tím víc splývá s vlasy kolem obličeje, takže ji klientka může nechat dorůst. Chce-li zachovat původní délku, objednejte ji na zastřižení za několik týdnů.",
    },
  ],
  related: ["cat-mai-hieu-dung", "cat-nu-tang", "say-tao-kieu", "toc-tu-van-chia-vung"],
};

export default article;

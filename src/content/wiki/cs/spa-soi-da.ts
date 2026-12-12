import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-soi-da/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "diagnostika-pleti-postup",
  lesson: "spa-soi-da",
  category: "spa",
  title: "Diagnostika pleti: postup v 10 krocích, konzultace a analýza pleti v kabince",
  metaTitle: "Diagnostika pleti: postup v 10 krocích, krok za krokem",
  metaDescription:
    "Diagnostika pleti postup krok za krokem: konzultační formulář, očištění, kontrola po zónách pod lampou s lupou, test matujícím papírkem, zápis a ošetření.",
  keyword: "diagnostika pleti postup",
  keywords: [
    "jak provést analýzu pleti",
    "jak poznat typ pleti",
    "konzultace před kosmetickým ošetřením",
    "analýza pleti pod lampou s lupou",
    "test typu pleti matujícím papírkem",
    "analýza pleti před ošetřením",
  ],
  excerpt: "Analýza pleti a konzultace pro novou klientku: nejdřív se zeptat, očistit pleť, v pevném pořadí zkontrolovat pět zón, otestovat matujícím papírkem a zapsat si, co jste viděli.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("soi-da-bang-den-lup-cho-khach-tai-spa"),
    alt: "Kosmetička se sklání nad rozsvícenou kulatou lampou s lupou a prohlíží si obličej klientky, která leží na lehátku s vatovými polštářky na očích, vedle obloukového okna",
  },
  takeaways: [
    "Celým ošetřením procházejí tři pravidla: **zeptejte se, než začnete pracovat**, analyzujte **čistou pleť** při dobrém světle a **nestanovujte diagnózu**.",
    "Než přiblížíte lampu s lupou, zakryjte klientce oči vatovými polštářky, protože lampa velmi silně svítí.",
    "Postupujte v jednom pevném pořadí: čelo, T-zóna, tváře, čelist a brada, krk.",
    "Přitiskněte matující papírek na čelo, nos a tváře: kde papírek zprůhlední, je víc mazu.",
    "Zapisujte, co vidíte, nikdy název nemoci, a jen se souhlasem klientky.",
  ],
  intro: [
    "Diagnostika pleti a její správný postup nezačínají lampou s lupou, ale otázkami. Než se podíváte na pleť, musíte vědět, na co je klientka alergická, jaké léky užívá a co používá doma. Pak se pleť očistí, zkontroluje se po zónách v pořadí, které se nemění, otestuje se matujícím papírkem a konečky prstů a všechno se zapíše. Tento postup rozhoduje o tom, zda následující ošetření pleti vyhovuje.",
    "Tento článek vychází z lekce VaraaAi Academy „Analýza pleti a konzultace krok za krokem“ v kurzu Spa a péče o pleť, provedené na nové klientce. Pomocí deseti kroků níže zvládnete pleť analyzovat, určit typ a stav pleti klientky a vysvětlit jí, co je pro ni dnes správné. Pokud vám ještě není jasný rozdíl mezi typem a stavem pleti, přečtěte si nejdřív teoretický článek [Typy a stavy pleti obličeje](lesson:spa-soi-da-hieu-dung).",
  ],
  sections: [
    {
      id: "tri-pravidla-pro-kazdou-analyzu-pleti",
      title: "Tři pravidla pro každou analýzu pleti",
      blocks: [
        {
          table: {
            head: ["Pravidlo", "Proč"],
            rows: [
              ["Zeptejte se, než začnete pracovat", "Léky, používané přípravky a nedávná ošetření mění, co pleť snese, a vy je nevidíte"],
              ["Analyzujte čistou pleť při dobrém světle", "Pleť s make-upem nebo krémem se špatně vyhodnotí hned od začátku"],
              ["Nestanovujte diagnózu", "Kosmetička popisuje, co vidí. Pojmenovat nemoc je úkolem lékaře"],
            ],
          },
        },
        { note: "Lekce je výukový materiál, nenahrazuje oprávnění k výkonu povolání. Rozsah práce kosmetičky a hygienická pravidla se v jednotlivých zemích liší.", kind: "info", title: "Než začnete" },
      ],
    },
    {
      id: "analyza-pleti-pod-lampou-s-lupou-na-co-se-divat-v-kazde-zone",
      title: "Analýza pleti pod lampou s lupou: na co se dívat v každé zóně",
      blocks: [
        { p: "Pevné pořadí splní dvě věci: žádná oblast se nevynechá a příště lze pleť snadno porovnat s dřívějšími poznámkami. Každá zóna má své věci, na které se zaměřit." },
        {
          table: {
            head: ["Zóna", "Na co se dívat"],
            rows: [
              ["Čelo", "Maz, póry, vodorovné vrásky"],
              ["T-zóna (střed čela, nos, brada)", "Obvykle nejmastnější oblast s nejvíce černými tečkami"],
              ["Tváře", "Zarudnutí, žilky, hnědé skvrny, suchost"],
              ["Linie čelisti a brada", "Drobné pupínky, bulky pod kůží"],
              ["Krk", "Kůže je tu tenká a potřebuje stejnou péči jako obličej"],
            ],
          },
        },
        { note: "Dívejte se na pleť z několika úhlů. Nakloňte lampu tak, aby světlo klouzalo po pleti a jasně se projevila struktura, póry a jemné vrásky. Při pohledu zpříma uvidíte barvu: zarudnutí, hnědé skvrny, tmavé stopy.", kind: "tip", title: "Nakloňte pro strukturu, dívejte se zpříma pro barvu" },
        { p: "Na tři místa se snadno zapomíná: okolí uší, linie vlasů a oblast pod bradou. Často tam vznikají drobné pupínky a málokdo si jich všimne." },
      ],
    },
    {
      id: "jak-z-toho-co-jste-videli-urcit-typ-pleti",
      title: "Jak z toho, co jste viděli, určit typ pleti",
      blocks: [
        { p: "To, co jste viděli pod lampou a ucítili pod prsty, dohromady dává hodnocení. Toto jsou situace, se kterými se setkáte nejčastěji." },
        {
          table: {
            head: ["Vidíte", "Hodnocení", "Pamatujte"],
            rows: [
              ["Maz v T-zóně, suché tváře", "Smíšená pleť", "Každá oblast může potřebovat jinou péči"],
              ["Černé tečky na nose a bradě", "Ucpaná pleť", "Vytlačování jen s odborným školením a pokud to salon dovoluje"],
              ["Zarudnutí na tvářích, viditelné žilky", "Pleť je právě teď citlivá", "Pracujte velmi jemně, zvolte šetrné přípravky"],
              ["Hnědé skvrny na lícních kostech", "Pigmentace", "Úzce souvisí se sluncem"],
              ["Matující papírek zprůhlední", "Tato oblast je mastná", "Testujte, až si pleť po očištění odpočine"],
              ["Zčervená při lehkém dotyku", "Citlivá pleť", "Poznamenat a zvolit jemné přípravky"],
            ],
          },
        },
        { img: { src: img("luot-dau-ngon-tay-tren-ma-de-cam-nhan-da"), alt: "Klientka leží se zavřenýma očima v bílé čelence a kosmetička jí lehce položila konečky prstů obou rukou na tváře", caption: "Konečky prstů lehce přejíždějte po tvářích a ucítíte, zda je pleť hladká, hrubá nebo napjatá." } },
        { p: "Toto hodnocení se týká typu a stavu pleti, ne nemoci. Jedna pleť může být současně smíšená, mírně dehydratovaná a na nose ucpaná a všechno tři se zapisují." },
      ],
    },
    {
      id: "kdy-neosetrovat-a-jak-to-klientce-rict",
      title: "Kdy neošetřovat a jak to klientce říct",
      blocks: [
        { p: "Některé věci se objeví při konzultaci nebo hned po očištění pleti a změní plán celého ošetření:" },
        {
          ul: [
            "Spálení sluncem.",
            "Škrábance nebo porušená kůže.",
            "Opar.",
            "Oblast, která je oteklá, zarudlá a bolestivá.",
          ],
        },
        { p: "Když vidíte cokoli z toho, tu oblast neošetřujete. Mluvte jemně, popište, co vidíte, a navrhněte klientce, aby se zeptala lékaře. Pokud to znamená, že ošetření, které chtěla, dnes nelze provést, řekněte jí to jasně a pak nabídněte šetrnější ošetření nebo jiný termín." },
        { note: "Kosmetička nestanovuje diagnózu a neslibuje vyléčení žádného kožního problému. Varovné příznaky a to, jak taktně říct ne, probírá lekce [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam).", kind: "warn", title: "Pokud vás něco znepokojuje, odkažte na lékaře" },
      ],
    },
    {
      id: "myti-rukou-rukavice-a-uklid-kabinky-po-kazde-klientce",
      title: "Mytí rukou, rukavice a úklid kabinky po každé klientce",
      blocks: [
        { p: "Než se klientky dotknete, umyjte si ruce mýdlem a osušte je, jak je popsáno v lekci [Mytí rukou a rukavice](lesson:rua-tay-gang-tay). Když pleť zkoušíte rukou, mějte čisté ruce nebo rukavice. Zda nosit rukavice při doteku pleti, se řídí pravidly vašeho salonu a pravidly v místě, kde pracujete." },
        { p: "Až klientka odejde, vyměňte ručníky a lůžkoviny, otřete lehátko a lampu s lupou a pak si znovu umyjte ruce. Na lampu se často zapomíná, protože se klientky nikdy nedotkne, ale vaše ruce na ni sahají po celou dobu ošetření." },
      ],
    },
    {
      id: "ulozeni-analyzy-pleti-do-karty-klientky-a-objednani-na-prist",
      title: "Uložení analýzy pleti do karty klientky a objednání na příště",
      blocks: [
        { p: "Analýza pleti má smysl v čase jen tehdy, když je zapsaná. Ve VaraaAi výsledky uložíte do interních poznámek v kartě klientky v [seznamu klientů](lesson:khach-hang). Ty poznámky vidí jen salon a zapisují se jen se souhlasem klientky. Pokud chcete pleť vyfotit, abyste ji příště mohli porovnat, zeptejte se klientky také předem." },
        { p: "Dokud je klientka ještě u recepce, domluvte další [rezervaci](lesson:lich-hen), abyste společně viděli, jak se pleť mění. Pokud chcete, aby si klientky analýzu pleti a konzultaci mohly objednat online samy, [přidejte ji jako službu](lesson:dich-vu) s dostatkem času na otázky a zápis. Kroky ošetření pleti, které po analýze následuje, jsou v článku [Postup kosmetického ošetření pleti](lesson:spa-facial)." },
      ],
    },
  ],
  howTo: {
    title: "Diagnostika pleti: kroky od konzultace po uklizenou kabinku",
    id: "diagnostika-pleti-kroky-od-konzultace-po-uklizenou-kabinku",
    after: "tri-pravidla-pro-kazdou-analyzu-pleti",
    lead: "Deset kroků v pořadí lekce, od okamžiku, kdy klientka vstoupí, po chvíli, kdy je kabinka připravená pro další.",
    supplies: [
      "Župan, měkká látková čelenka, ručníky a deka pro klientku",
      "Konzultační formulář a pero",
      "Odličovač, čisticí přípravek a vatové polštářky",
      "Lampa s lupou a světlem a vatové polštářky na oči",
      "Matující papírky",
      "Rukavice, pokud je salon vyžaduje",
    ],
    steps: [
      {
        name: "Přivítejte klientku a umyjte si ruce",
        text: "Pozdravte klientku, pozvěte ji, aby se posadila, nabídněte sklenici vody a pak jí ukažte soukromé místo, kde se převlékne do županu. Pokud nosí kontaktní čočky, požádejte ji, aby je nejdřív vyndala: lampa s lupou svítí velmi silně a kolem očí možná bude potřeba pleť čistit. Nasaďte jí měkkou látkovou čelenku, aby vlasy neležely na obličeji. Než se jí dotknete, umyjte si ruce mýdlem a osušte je.",
        image: { src: img("deo-bang-do-cho-khach-truoc-khi-soi-da"), alt: "Kosmetička nasazuje bílou látkovou čelenku klientce v bílém županu, která sedí na kraji ošetřovacího lehátka" },
      },
      {
        name: "Projděte konzultační formulář",
        text: "Sedněte si na úroveň očí klientky a klidně se ptejte: alergie a dřívější reakce na kosmetiku, současné léky, přípravky, které používá doma (zejména retinoidy nebo kyseliny), zda užívá isotretinoin, nedávná ošetření a pobyt na slunci. Pokud je těhotná, ptejte se podrobněji a přípravky volte podle doporučení výrobce. Zeptejte se, co si od ošetření slibuje a kde se jí pleť zdá nepříjemná. Vysvětlete, proč se ptáte: abyste vybrali správné přípravky a vyhnuli se rizikům. Ptejte se znovu i stálých klientek.",
        image: { src: img("khach-dua-san-pham-dang-dung-khi-tu-van-da"), alt: "Klientka v krémovém županu sedí na lehátku a drží na dlani neoznačenou bílou tubu krému, aby ji kosmetička viděla", caption: "Zeptejte se přesně, co klientka používá doma, zejména retinoidy nebo kyseliny." },
      },
      {
        name: "Přestaňte, pokud vás něco znepokojuje",
        text: "Spálení sluncem, škrábanec, opar, oblast, která je oteklá, zarudlá a bolestivá: tu oblast neošetřujte. Mluvte jemně, popište, co vidíte, a navrhněte klientce, aby se zeptala lékaře. Nepojmenovávejte nemoc.",
      },
      {
        name: "Očistěte pleť, abyste viděli tu skutečnou",
        text: "Klientka leží na lehátku pod ručníkem a dekou, vidět je jen obličej, krk a ramena. Velmi jemně odstraňte make-up z očí a rtů a pak očistěte obličej. Make-up a krém skrývají skutečnou pleť, takže analyzovat před očištěním znamená číst ji špatně už od začátku.",
        image: { src: img("lam-sach-da-mat-truoc-khi-soi-da"), alt: "Klientka leží se zavřenýma očima v bílé čelence a ruce kosmetičky jí roztírají bílý čisticí přípravek po obou tvářích" },
      },
      {
        name: "Zakryjte oči a analyzujte pod lampou s lupou",
        text: "Nejdřív položte klientce na oči vatové polštářky, pak přibližte lampu. Procházejte obličej oblast po oblasti pokaždé ve stejném pořadí: čelo, T-zóna, tváře, linie čelisti a brada a nakonec krk. Lampu nakloňte, abyste viděli strukturu, dívejte se zpříma, abyste viděli barvu, a nezapomeňte na okolí uší, linii vlasů a oblast pod bradou.",
        image: { src: img("che-mat-khach-va-soi-da-duoi-den-lup"), alt: "Klientka leží s dvěma bílými vatovými polštářky na očích a kosmetička se naklání a prohlíží si její tvář pod rozsvícenou kulatou lampou s lupou", caption: "Nejdřív vatové polštářky, pak se přiblíží lampa." },
      },
      {
        name: "Otestujte matujícím papírkem a konečky prstů",
        text: "Test je přesný, až když si pleť po očištění chvíli odpočine. Jemně přitiskněte matující papírek na čelo, nos a tváře: kde zprůhlední, je víc mazu. Pak konečky prstů lehce přejeďte po tvářích a ucítíte, zda je pleť hladká, hrubá nebo napjatá. Každé místo, které zčervená, jakmile se ho dotknete, se poznamená jako citlivé.",
        image: { src: img("thu-da-bang-giay-tham-dau-tren-tran"), alt: "Ruce kosmetičky jemně přitlačují bílý matující papírek na čelo klientky ležící se zavřenýma očima" },
      },
      {
        name: "Zapište, co jste viděli",
        text: "Zapište typ pleti, stav každé zóny, co vám klientka řekla a cokoli, co jste se rozhodli neudělat, a proč. Pište, co jste pozorovali, nikdy název nemoci. Jsou to soukromé informace a zapisují se jen se souhlasem klientky.",
        image: { src: img("ghi-ket-qua-soi-da-vao-ho-so-khach"), alt: "Kosmetička sedí u malého kamenného stolku u obloukového okna a píše poznámky na tabletu, za ní prázdné ošetřovací lehátko" },
      },
      {
        name: "Vyberte ošetření a vysvětlete je",
        text: "Výběr zakládejte na svých poznámkách. U smíšené, mírně dehydratované pleti s několika černými tečkami na nose: jemné čištění, lehký peeling, vhodná maska a vytlačování jen s odborným školením a pokud to salon dovoluje. Řekněte klientce, co budete dělat, jaký to bude pocit a jaký bude skutečný výsledek.",
      },
      {
        name: "Navrhněte domácí péči a domluvte další návštěvu",
        text: "Krátký plán: jemné čištění ráno a večer, hydratační krém pro její typ pleti, opalovací krém každé ráno. Napište jí ho, aby si ho odnesla domů. Řekněte jí, že pokud se jí s novým přípravkem pleť zdá nepříjemná, má ho přestat používat a dát salonu vědět. Pak u recepce domluvte další rezervaci.",
        image: { src: img("dat-lich-hen-lan-sau-tai-quay-spa"), alt: "U kamenné recepce ve spa ukazuje členka personálu tablet klientce v krémovém svetru, obě se usmívají" },
      },
      {
        name: "Uklidťte kabinku po odchodu klientky",
        text: "Vyměňte ručníky a lůžkoviny, otřete lehátko a lampu s lupou a pak si umyjte ruce. Kabinka je připravená pro další klientku, až když je všechno hotovo.",
      },
    ],
  },
  faq: [
    {
      q: "Jaké jsou kroky diagnostiky pleti?",
      a: "Projděte konzultační formulář, očistěte pleť, zakryjte klientce oči a zkontrolujte každou zónu pod lampou s lupou, otestujte matujícím papírkem a konečky prstů a všechno zapište. Teprve potom vyberete ošetření, vysvětlíte je a navrhnete domácí péči.",
    },
    {
      q: "Proč se před analýzou pleti pleť čistí?",
      a: "Protože make-up a krém skrývají skutečnou pleť. Analyzovat neočištěnou pleť znamená číst ji špatně od začátku, což vede ke špatným přípravkům a špatnému ošetření.",
    },
    {
      q: "Jak otestovat typ pleti matujícím papírkem?",
      a: "Po očištění nechte pleť chvíli odpočinout a pak jemně přitiskněte matující papírek na čelo, nos a tváře. Kde papírek zprůhlední, je víc mazu. Maz v T-zóně při suchých tvářích je příznak smíšené pleti.",
    },
    {
      q: "V jakém pořadí se pleť analyzuje pod lampou s lupou?",
      a: "Čelo, T-zóna, tváře, linie čelisti a brada, pak krk. Pořadí dodržujte pokaždé stejně, aby se žádná oblast nevynechala a výsledky šlo snadno porovnat s minulou návštěvou. Než se lampa přiblíží, zakryjte klientce oči vatovými polštářky, protože velmi silně svítí.",
    },
    {
      q: "Co dělat, když při analýze pleti najdete opar nebo oteklou zarudlou oblast?",
      a: "Tu oblast neošetřujte. Mluvte jemně, popište, co vidíte, bez pojmenování nemoci, a navrhněte klientce, aby se zeptala lékaře. Můžete nabídnout šetrnější ošetření jinde na pleti nebo jiný termín.",
    },
    {
      q: "Co se zapisuje do karty klientky po analýze pleti?",
      a: "Typ pleti, stav každé zóny, co vám klientka řekla a cokoli, co jste se rozhodli neudělat, a proč. Pište, co jste viděli, ne název nemoci. Jsou to soukromé informace, proto je zapisujte jen se souhlasem klientky a před focením pleti se zeptejte.",
    },
  ],
  related: ["spa-soi-da-hieu-dung", "spa-facial", "khi-nao-khong-lam", "rua-tay-gang-tay"],
};

export default article;

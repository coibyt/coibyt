import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-soi-da-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "typy-pleti-a-stavy-pleti",
  lesson: "spa-soi-da-hieu-dung",
  category: "spa",
  title: "Typy pleti a stavy pleti obličeje: mastná, suchá, smíšená a citlivá pleť jednoduše",
  metaTitle: "Typy pleti: mastná, suchá, smíšená a citlivá pleť",
  metaDescription:
    "Typy pleti obličeje a jak se liší od stavů pleti: proč může být mastná pleť dehydratovaná, co sleduje analýza pleti a kdy poslat klientku k lékaři.",
  keyword: "typy pleti",
  keywords: [
    "rozdíl mezi typem pleti a stavem pleti",
    "suchá nebo dehydratovaná pleť",
    "může být mastná pleť dehydratovaná",
    "co je smíšená pleť",
    "co je citlivá pleť",
    "konzultační formulář pro kosmetiku",
    "depilace voskem při užívání isotretinoinu",
  ],
  excerpt: "Pět typů pleti, pět nejčastějších stavů pleti a proč se nikdy nesmějí zaměňovat, a otázky, které kosmetička klade před každým ošetřením.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-spa-chuan-bi-soi-da-cho-khach"),
    alt: "Kosmetička v krémové tunice stojí vedle klientky ležící na ošetřovacím lehátku, vedle kulatá lampa s lupou, v místnosti z travertinu s obloukovými okny",
  },
  takeaways: [
    "**Typ pleti** je poměrně stálý: normální, suchá, mastná, smíšená, citlivá. **Stav pleti** se mění s ročním obdobím, přípravky, věkem a spánkem.",
    "Nedostatek mazu je suchá pleť. Nedostatek vody je stav, který může mít jakýkoli typ pleti, **i mastná pleť**.",
    "Pleť čtěte očima, rukama a otázkami: čistá pleť, dobré světlo, lampa s lupou a konzultační formulář, který se ptá na alergie, léky a používané přípravky.",
    "Klientka užívá isotretinoin nebo s ním přestala zhruba před méně než šesti měsíci: žádná depilace voskem. Pleť s retinoidy nebo kyselinami: vyhněte se silnému peelingu.",
    "Kosmetička **nestanovuje diagnózu**. Pokud vás něco znepokojí, tu oblast nechte být, popište, co vidíte, a doporučte lékaře.",
  ],
  intro: [
    "Typy pleti obličeje se obvykle dělí na pět: normální, suchá, mastná, smíšená a citlivá. Znát těchto pět názvů je jen polovina obrazu. Druhou polovinou je stav pleti, který se mění s ročním obdobím a s každým novým kelímkem krému a který vysvětluje, proč se i mastná pleť může kvůli dehydrataci cítit napjatě a bolavě. Zaměňovat obojí je nejčastější chyba při výběru přípravků a ošetření.",
    "Tento článek vychází z lekce VaraaAi Academy „Analýza pleti a konzultace: pochopte ji, abyste zvolili správné ošetření“, úvodní lekce kurzu Spa a péče o pleť. Na konci poznáte typ pleti od stavu pleti, budete vědět, na co se dívat a na co se ptát, než se klientčiny pleti dotknete, a kdy přestat. Analýzu na klientce krok za krokem najdete v praktickém článku [Postup diagnostiky pleti](lesson:spa-soi-da).",
  ],
  sections: [
    {
      id: "proc-kazde-osetreni-zacina-ctenim-pleti",
      title: "Proč každé ošetření začíná čtením pleti",
      blocks: [
        { p: "Přečtete-li pleť správně, zvolíte správné přípravky i postup. Přečtete-li ji špatně, i při sebedražších přípravcích může klientka odejít zarudlá, s pálením nebo s vyrážkou a už se nevrátí." },
        { p: "Situace, která se stává pořád: klientka přijde a řekne, že má opravdu mastnou pleť. Kosmetička sáhne po silném čisticím přípravku, důkladném peelingu a jílové masce, která vstřebává maz. Druhý den klientka napíše: pleť ji pne, pálí a šupinatí a pořád se leskne. Ta pleť byla mastná a zároveň dehydratovaná. Když z ní odstraníte veškerý maz, je jen sušší a napjatější." },
        { note: "Chyba byla v tom, že se jen poslouchalo a nedívalo se, nedotýkalo se ani se nevyptávalo víc. To, co klientka o své pleti říká, jsou užitečné informace, ne závěr.", kind: "tip", title: "Poslouchejte, pak si sami ověřte" },
      ],
    },
    {
      id: "pet-typu-pleti-obliceje-normalni-sucha-mastna-smisena-citliv",
      title: "Pět typů pleti obličeje: normální, suchá, mastná, smíšená, citlivá",
      blocks: [
        { p: "Typ pleti je základní povaha pleti. Je poměrně stálý a většinou je dán geneticky. Každý typ má několik znaků, které vidíte a cítíte." },
        {
          table: {
            head: ["Typ pleti", "Jak ho poznat"],
            rows: [
              ["Normální", "Hladká, drobné póry, ne příliš lesklá, nepne"],
              ["Suchá", "Málo mazu, na dotek lehce drsná, po očištění napjatá, někdy lehce šupinatí"],
              ["Mastná", "Lesklá všude, větší póry, sklon k černým tečkám"],
              ["Smíšená", "Lesklá v T-zóně (čelo, nos, brada), tváře normální nebo suché"],
              ["Citlivá", "Snadno zčervená, pálí nebo svědí při změně přípravků nebo počasí"],
            ],
          },
        },
        { img: { src: img("da-hon-hop-bong-dau-vung-chu-t"), alt: "Detail ženy v bílé čelence se zavřenýma očima, čelo, nos a brada se lehce lesknou, zatímco tváře jsou matné", caption: "Smíšená pleť: lesk v T-zóně, tváře bez lesku." } },
        { img: { src: img("da-kho-li-khong-bong-dau"), alt: "Detail ženy v bílé čelence se zavřenýma očima, tváře má matné a lehce fádní, bez jakýchkoli lesklých míst", caption: "Suchá pleť: matný povrch bez lesku, po očištění snadno pne." } },
      ],
    },
    {
      id: "stavy-pleti-dehydratace-zarudnuti-ucpani-pigmentace-starnuti",
      title: "Stavy pleti: dehydratace, zarudnutí, ucpání, pigmentace, stárnutí",
      blocks: [
        { p: "Stav pleti je to, co se na pleti děje právě teď. Mění se s ročním obdobím, počasím, přípravky, které klientka používá, s jejím věkem a s tím, jak dobře spí. Pleť, která je dnes dehydratovaná, může být příští měsíc v pořádku." },
        {
          table: {
            head: ["Stav", "Co vidíte"],
            rows: [
              ["Dehydratace", "Napjatá, fádní pleť s velmi jemnými vráskami, která přitom může být mastná"],
              ["Zarudnutí", "Zarudlá pleť, jasně viditelné žilky"],
              ["Ucpání", "Černé tečky, drobné bulky pod kůží"],
              ["Pigmentace", "Hnědé skvrny, pihy, tmavé stopy"],
              ["Známky stárnutí", "Vrásky, méně pevná pleť"],
            ],
          },
        },
        { note: "Nedostatek mazu znamená suchou pleť, což je typ pleti. Nedostatek vody je stav a může ho mít jakýkoli typ pleti, i mastná. Lesklá pleť není důkazem, že má pleť dost vody.", kind: "info", title: "Suchá nebo dehydratovaná pleť" },
        { img: { src: img("da-nhay-cam-do-o-hai-ma"), alt: "Detail ženy v bílé čelence se zavřenýma očima, jemné zarudnutí se šíří po obou tvářích a po stranách nosu", caption: "Zarudnutí na tvářích: pleť je právě teď citlivá, proto musí být každý pohyb jemný." } },
        { img: { src: img("da-bit-tac-mun-dau-den-o-mui"), alt: "Detail ženy v bílé čelence se zavřenýma očima, na nose a po jeho stranách jsou rozeseté drobné tmavé černé tečky", caption: "Černé tečky na nose a bradě: ucpaná pleť." } },
      ],
    },
    {
      id: "co-je-analyza-pleti-oci-ruce-a-otazky",
      title: "Co je analýza pleti: oči, ruce a otázky",
      blocks: [
        { p: "Analýza pleti znamená prohlédnout si čistou pleť bez make-upu při dobrém světle a lampou s lupou. Klientce se zakryjí oči vatovými polštářky, protože lampa velmi silně svítí. Posuzujete, zda je povrch hladký, nebo drsný, kde jsou větší póry a které oblasti se lesknou. Pak se velmi lehce dotknete: je pleť měkká, napjatá, nebo drsná? Každé místo, které zčervená, jakmile se ho dotknete, je v tu chvíli citlivé." },
        { note: "Vždy pracujte ve stejném pořadí: čelo, T-zóna, tváře, čelist a brada, krk. Nic se nevynechá a příště se poznámky snadno porovnají.", kind: "tip", title: "Jedno pevné pořadí" },
        { h3: "Na co se ptá konzultační formulář" },
        { p: "Dívat se nestačí. Konzultační formulář vás chrání před největšími riziky a stálé klientky je třeba se ptát znovu, protože se od poslední návštěvy mohlo něco změnit." },
        { img: { src: img("phieu-tu-van-da-truoc-lieu-trinh"), alt: "Klientka v bílém županu sedí v křesle a mluví s kosmetičkou, která drží podložku s konzultačním formulářem a pero" } },
        {
          ul: [
            "Jakékoli alergie, jakékoli dřívější reakce na kosmetiku.",
            "Jaké léky užívá.",
            "Co používá na pleť doma, zejména retinoidy nebo exfoliační kyseliny.",
            "Zda užívá lék na akné isotretinoin.",
            "Jakákoli nedávná ošetření: chemický peeling, laser, depilace voskem.",
            "Kolik času tráví na slunci.",
          ],
        },
        { h3: "Proč na otázkách záleží" },
        {
          table: {
            head: ["Klientka říká", "Co to znamená", "Co dělá kosmetička"],
            rows: [
              ["Používá retinoidy nebo kyseliny", "Pleť je tenčí a reaguje víc než obvykle", "Vyhne se silnému peelingu, který snadno pleť odře a pálí"],
              ["Užívá isotretinoin nebo s ním přestala zhruba před méně než šesti měsíci", "Pleť se velmi snadno poškodí", "Žádná depilace voskem; vysvětlí proč a poznamená to"],
              ["Je těhotná", "U přípravků je třeba větší opatrnosti", "Ptá se podrobněji a přípravky volí podle doporučení výrobce"],
            ],
          },
        },
        { p: "U isotretinoinu [stránky britské NHS o lécích](https://www.nhs.uk/medicines/isotretinoin-capsules/common-questions-about-isotretinoin-capsules/) také odrazují od depilace voskem během léčby. U léků, účinných přípravků a těhotenství platí obecné pravidlo: řídit se doporučením výrobce přípravku a radou lékaře, který lék předepsal. Žádné hádání a žádné vlastní závěry." },
      ],
    },
    {
      id: "nestanovujte-diagnozu-kdy-neosetrovat-a-co-rict",
      title: "Nestanovujte diagnózu: kdy neošetřovat a co říct",
      blocks: [
        { p: "Toto je nejdůležitější zásada pro každého, kdo pracuje s pletí. Pečujete o pleť; neprohlížíte ji jako lékař. Pokud vidíte cokoli z následujícího, tu oblast neošetřujte:" },
        {
          ul: [
            "Spálení sluncem nebo porušená kůže.",
            "Opar na rtu.",
            "Oblast, která je oteklá, zarudlá, bolestivá nebo s hnisem.",
            "Neobvyklé znaménko, které mění barvu nebo tvar.",
          ],
        },
        { img: { src: img("mun-rop-o-moi-khong-lam-tren-vung-do"), alt: "Detail dolní poloviny ženského obličeje se shlukem malých puchýřků v koutku horního rtu na lehce zarůžovělé kůži", caption: "Shluk puchýřků na rtu: tu oblast nechte být a doporučte klientce lékaře." } },
        { p: "Nepojmenovávejte nemoc. Popište, co vidíte, a doporučte lékaře. Správná slova zní třeba takto: „Vidím, že je tahle oblast oteklá a zarudlá, takže ji tady ošetřovat nebudu. Zeptejte se prosím lékaře.“ Říct „Máte infekci“ je diagnóza a ta kosmetičce nepřísluší." },
        { note: "Lekce [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam) podrobně probírá varovné příznaky a to, jak říct ne. Rozsah práce kosmetičky je v jednotlivých zemích upraven různě, proto si zjistěte pravidla v místě, kde pracujete. Lekce je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "Kdy odkázat na lékaře" },
      ],
    },
    {
      id: "poctive-vysledky-a-jednoduchy-plan-domaci-pece",
      title: "Poctivé výsledky a jednoduchý plán domácí péče",
      blocks: [
        { p: "Teprve když pleť přečtete a klientku vyslechnete, zvolíte ošetření. Pak buďte upřímní, co dokáže. Ošetření pleti nechá pleť čistou, měkkou a svěžejší. Hnědé skvrny, vrásky nebo dlouhodobé akné nezmizí za jedno sezení. Slíbíte-li příliš, klientka bude zklamaná; budete-li upřímní, bude vám věřit. Zapište si její cíl, abyste ho příště mohli porovnat." },
        { p: "Výsledky ze salonu vydrží jen tehdy, když klientka o pleť doma pořádně pečuje. Plán, který jí dáte, by měl mít málo kroků, dělaných důsledně:" },
        {
          ol: [
            "Jemný čisticí přípravek.",
            "Hydratační krém vhodný pro její typ pleti.",
            "Opalovací krém každé ráno.",
          ],
        },
        { img: { src: img("ke-hoach-cham-soc-da-tai-nha-ba-san-pham"), alt: "Kosmetička ukazuje klientce v bílém županu tři neoznačené přípravky péče o pleť stojící na malém kamenném podnose", caption: "Pro začátek stačí tři kroky. Neprodávejte klientce deset přípravků." } },
        { p: "Pak domluvte další návštěvu, abyste společně viděli, jak se pleť změnila. Co se děje při samotném ošetření, je v článku o [základním kosmetickém ošetření](lesson:spa-facial-hieu-dung)." },
      ],
    },
    {
      id: "karta-klientky-je-duverna",
      title: "Karta klientky je důvěrná",
      blocks: [
        { p: "To, co vám klientka řekne o alergiích, lécích a zdraví, je soukromé. Zapisujte to jen s jejím souhlasem a držte to v přísné důvěrnosti. Ve VaraaAi můžete typ pleti, její stav a odpovědi z konzultace uložit do interních poznámek v kartě klientky v [seznamu klientů](lesson:khach-hang). Ty poznámky vidí jen salon. Příště, ať klientku ošetřuje kdokoli, hned ví, jaká pleť je, co se používalo a jak reagovala, ještě než přijde na [rezervaci](lesson:lich-hen)." },
      ],
    },
  ],
  faq: [
    {
      q: "Kolik je typů pleti obličeje?",
      a: "Obvykle pět: normální, suchá, mastná, smíšená a citlivá. Typ pleti je základní povaha pleti, poměrně stálá a většinou dána geneticky. Vedle toho existují stavy pleti, například dehydratace nebo ucpání, které se v čase mění.",
    },
    {
      q: "Jaký je rozdíl mezi typem pleti a stavem pleti?",
      a: "Typ pleti, například mastná nebo suchá, je poměrně stálý. Stav pleti se mění s ročním obdobím, počasím, používanými přípravky, věkem a spánkem: dehydratace, zarudnutí, ucpání, pigmentace a známky stárnutí. Jedna pleť má jeden typ, ale může mít zároveň několik stavů.",
    },
    {
      q: "Může být mastná pleť dehydratovaná?",
      a: "Ano. Nedostatek mazu je suchá pleť, kdežto nedostatek vody je stav, který může mít jakýkoli typ pleti. Mastná dehydratovaná pleť často pne, vypadá fádně a má velmi jemné vrásky, a přitom se leskne. Silné čištění, které z ní odstraní veškerý maz, ji jen vysuší a napne ještě víc.",
    },
    {
      q: "Co je smíšená pleť?",
      a: "Smíšená pleť se leskne v T-zóně, tedy na čele, nose a bradě, zatímco tváře jsou normální nebo suché. Při analýze pleti je to typ, u kterého je třeba každou oblast obličeje posuzovat zvlášť.",
    },
    {
      q: "Smí se depilovat voskem při užívání isotretinoinu?",
      a: "Ne. Isotretinoin činí pleť velmi křehkou, proto se při jeho užívání a zhruba šest měsíců po jeho vysazení nedepiluje voskem. Řekněte kosmetičce, jaké léky užíváte, a pokud si nejste jisti, zeptejte se lékaře, který vám ho předepsal.",
    },
    {
      q: "Může kosmetička stanovit diagnózu kožních potíží?",
      a: "Ne. Kosmetička nestanovuje diagnózu. Když vidí spálení sluncem, porušenou kůži, opar, oteklou, zarudlou, bolestivou nebo hnisavou oblast nebo neobvyklé znaménko, které mění barvu nebo tvar, tu oblast nechá být, popíše, co vidí, a doporučí lékaře.",
    },
  ],
  related: ["spa-soi-da", "spa-facial-hieu-dung", "khi-nao-khong-lam", "di-ung-hoa-chat"],
};

export default article;

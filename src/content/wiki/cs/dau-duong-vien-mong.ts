import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dau-duong-vien-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "olejicek-na-nehtovou-kuzicku",
  lesson: "dau-duong-vien-mong",
  category: "tips",
  title: "Olejíček na nehtovou kůžičku: 4 tvrzení, pravda či nepravda, a jak ho používat každý den",
  metaTitle: "Olejíček na nehtovou kůžičku: pravda či nepravda",
  metaDescription:
    "Potřebují gelové nehty olejíček na kůžičku? Jak často ho používat, proč suchá kůžička způsobuje záděry a jak ho nanášet každý večer pro svěží manikúru.",
  keyword: "olejíček na nehtovou kůžičku",
  keywords: ["jak používat olejíček na kůžičku", "olejíček na kůžičku u gelových nehtů", "jak často používat olejíček na kůžičku", "záděry", "suchá nehtová kůžička v zimě", "k čemu je olejíček na kůžičku"],
  excerpt: "Malá lahvička, kterou většina lidí přeskakuje. Čtyři tvrzení o olejíčku na nehtovou kůžičku, pravda či nepravda, jak ho nanášet každý večer a proč měkká kůžička udrží manikúru svěží.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("giot-dau-duong-nho-len-vien-mong"),
    alt: "Zlatá kapka olejíčku na nehtovou kůžičku padá ze skleněné pipety na kůžičku nehtu s lila gel lakem, na pozadí měkká levandulová látka",
  },
  takeaways: [
    "Olejíček pečuje o **kůži kolem nehtu**, takže ho potřebujete, ať nosíte gel, obyčejný lak, nebo holé nehty.",
    "Používejte ho **každý den**, aby byl rozdíl vidět; jednou týdně nestačí. Nejsnazší návyk je těsně před spaním.",
    "Suchá nehtová kůžička praská a odlupuje se do **záděr**, zejména v zimě.",
    "Měkká, upravená nehtová kůžička udržuje manikúru úhlednou, i když nehty dorůstají.",
  ],
  intro: [
    "Olejíček na nehtovou kůžičku je nejmenší lahvička na manikúrním stole a ta, na kterou lidé nejčastěji zapomínají. Mnozí předpokládají, že ho gelové nehty nepotřebují, nebo že stačí občasná kapka. Ve skutečnosti právě kůže kolem nehtu rozhoduje o tom, zda manikúra po několika týdnech stále vypadá upraveně, nebo začíná být rozedraná.",
    "Tento článek vychází z lekce „Olejíček na nehtovou kůžičku: malá lahvička, kterou většina lidí přeskakuje“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, krátkých videí pro zákaznice salonu Moja Beauty v Helsinkách. Lekce je rychlý kvíz pravda či nepravda; tady je každé tvrzení vysvětleno podrobněji, spolu s tím, jak olejíček správně nanášet.",
  ],
  sections: [
    {
      id: "co-je-olejicek-na-nehtovou-kuzicku",
      title: "Co je olejíček na nehtovou kůžičku",
      blocks: [
        { p: "Olejíček na nehtovou kůžičku je lehký olej, obvykle prodávaný v malé lahvičce s pipetou nebo štětečkem, nebo jako pero. Nanáší se na kůži u báze nehtu a po stranách, kde je kůže nejtenčí a nejrychleji vysychá." },
        { p: "Tato kůže se každý den setkává s vodou, mýdlem, dezinfekcí na ruce, studeným větrem a suchým vzduchem v interiéru. Olejíček ji udržuje měkkou a méně suchou, takže nepraská a neodlupuje se do malých trhlinek." },
        { img: { src: img("nho-dau-duong-len-mong-gel"), alt: "Ruka s lila gelovými nehty leží na levandulovém ručníku, zatímco druhá ruka nanáší pipetou olejíček na nehtovou kůžičku k bázi nehtu", caption: "Jedna kapka na nehet, přímo na linii nehtové kůžičky." } },
        { note: "Olejíčky na nehtovou kůžičku obsahují různé složky, někdy ořechové oleje. Pokud máte alergii na některé ořechy, před koupí si přečtěte seznam složek.", kind: "info", title: "Zkontrolujte složení" },
      ],
    },
    {
      id: "4-tvrzeni-o-olejicku-na-nehtovou-kuzicku-pravda-ci-nepravda",
      title: "4 tvrzení o olejíčku na nehtovou kůžičku, pravda či nepravda",
      blocks: [
        { h3: "1. „Gelové nehty olejíček na kůžičku nepotřebují.“ Nepravda" },
        { p: "Olejíček pečuje o kůži kolem nehtů, ne o gel. Ať nosíte gel, obyčejný lak, prodloužení nebo vůbec nic, tato kůže vysychá stejně. U gelu je suchá kůže, která se odlupuje hned vedle okraje gelu, moc vidět a svádí k tomu, abyste ji škubali nebo okusovali. Proč je to špatný nápad, vysvětluje článek [co se stane, když gel lak odloupnete](lesson:tu-cay-son-gel)." },
        { h3: "2. „Olejíček jednou týdně stačí.“ Nepravda" },
        { p: "Kůže kolem nehtů ztrácí vlhkost každý den, pokaždé když si myjete ruce. Jednou týdně to sotva stačí. Rozdíl uvidíte při každodenním používání a nejsnazší čas je těsně před spaním, kdy ruce na několik hodin zůstanou mimo vodu." },
        { img: { src: img("thoa-dau-duong-truoc-khi-ngu"), alt: "Žena sedící večer v posteli si masíruje olejíček na nehtovou kůžičku do konečků prstů, na nočním stolku malá hnědá lahvička s olejíčkem, kniha a lampa", caption: "Mějte lahvičku u postele: když ji každý večer uvidíte, snadno si vzpomenete." } },
        { h3: "3. „Suchá nehtová kůžička snadno způsobuje záděry.“ Pravda" },
        { p: "Suchá kůže ztrácí pružnost, takže praská a odlupuje se v malých proužcích na okraji nehtu: vznikají záděry. V zimě se to děje nejčastěji, kvůli studenému vzduchu venku a suchému vytápěnému vzduchu uvnitř. Další zimní návyky najdete v článku [jak chránit řasy a nehty před vysycháním v zimě](lesson:mi-mong-mua-dong)." },
        { img: { src: img("da-vien-mong-kho-co-xuoc-mang-ro"), alt: "Detail špičky prstu s holým nehtem, suchou, mírně šupinatou kůží kolem a malou záděrou po straně", caption: "Suchá, šupinatá kůže kolem nehtu se záděrou po straně." } },
        { h3: "4. „Měkká nehtová kůžička udrží manikúru déle svěží.“ Pravda" },
        { p: "Po několika týdnech nehet dorůstá a u báze zůstane malá mezera. Pokud je kůže kolem měkká a upravená, manikúra stále vypadá úhledně. Pokud je suchá, odlupuje se a je potrhaná, stejná manikúra vypadá mnohem starší, i když je samotný gel v pořádku." },
        { img: { src: img("vien-da-mem-gon-khi-mong-gel-moc-ra"), alt: "Ruka s nahou gelovou manikúrou starou několik týdnů, u báze trochu dorostlý nehet, ale nehtová kůžička je měkká, hladká a upravená", caption: "Trochu dorostlého nehtu, ale měkká nehtová kůžička udržuje úhledný vzhled." } },
      ],
    },
    {
      id: "zadery-co-delat-a-co-ne",
      title: "Záděry: co dělat a co ne",
      blocks: [
        { p: "Jakmile záděru máte, způsob, jakým ji řešíte, rozhoduje o tom, zda se hladce zahojí, nebo se roztrhne:" },
        {
          ul: [
            "**Netrhejte ji ani neokusujte.** Trhání obvykle roztrhne kůži hlouběji do zdravé části.",
            "**Odstřihněte ji těsně u báze** čistými kleštičkami na nehtovou kůžičku a pak naneste olejíček nebo krém na ruce.",
            "**Olejíček každý večer**, aby nová místa nevyschla a neodlupovala se.",
            "**Noste rukavice** na mytí nádobí, úklid a venku v zimě.",
          ],
        },
        { note: "Pokud se kůže kolem nehtu zarudne, oteče, je teplá nebo bolestivá, objeví se hnis nebo se během několika dnů nezlepší, už nejde jen o suchost. Navštivte lékaře a nehtovou návštěvu odložte, dokud se kůže nezahojí.", kind: "warn", title: "Kdy navštívit lékaře" },
        { p: "V salonu se nehtová kůžička upravuje při každé manikúře; metoda se u různých technik liší, jak je vysvětleno v článku [ruská nebo klasická manikúra](lesson:russian-vs-classic). Olejíček doma udržuje tento výsledek hezký až do další návštěvy." },
      ],
    },
    {
      id: "jak-mit-nehty-hezke-az-do-dalsiho-doplneni",
      title: "Jak mít nehty hezké až do dalšího doplnění",
      blocks: [
        { p: "Olejíček na nehtovou kůžičku je jedním z několika malých návyků, které pomáhají gelu vydržet. Návyky, které dělají opak, jsou v článku [5 zlozvyků, kvůli kterým se gel lak odlupuje](lesson:5-thoi-quen-gel-bong). Pokud se ptáte, zda nehty potřebují pauzu mezi gelovými manikúrami, přečtěte si [potřebují nehty dýchat](lesson:mong-co-can-tho)." },
        { p: "Nehtových designérek v salonu Moja Beauty se můžete zeptat, který olejíček se hodí k vaší pokožce. [Rezervujte se v salonu Moja Beauty](/b/moja-beauty) na VaraaAi: vyberte službu, vyberte čas, hotovo." },
      ],
    },
  ],
  howTo: {
    title: "Jak používat olejíček na nehtovou kůžičku každý den",
    id: "jak-pouzivat-olejicek-na-nehtovou-kuzicku-kazdy-den",
    lead: "Zabere to méně než minutu a nejlépe funguje jako pravidelný večerní návyk.",
    supplies: ["Olejíček na nehtovou kůžičku (pipeta, štěteček nebo pero)", "Krém na ruce (volitelně)"],
    steps: [
      { name: "Začněte s čistýma suchýma rukama", text: "Umyjte si ruce a dobře je osušte. Na suché kůži se olej rozetře rovnoměrněji." },
      { name: "Jedna kapka na nehet", text: "Naneste malou kapku na nehtovou kůžičku u báze každého nehtu. Nepotřebujete moc; olej navíc způsobí jen to, že jsou ruce kluzké." },
      { name: "Vmasírujte ho", text: "Palcem jemně krouživými pohyby masírujte kolem báze a po obou stranách nehtu, dokud se většina oleje nevstřebá." },
      { name: "Podle chuti ho zapečeťte", text: "Po vstřebání oleje naneste tenkou vrstvu krému na ruce, zejména v zimě." },
      { name: "Opakujte každý večer", text: "Mějte lahvičku u postele, abyste nezapomněli. Přes den přidejte kapku po umytí rukou, pokud kůže působí suše." },
    ],
    after: "4-tvrzeni-o-olejicku-na-nehtovou-kuzicku-pravda-ci-nepravda",
  },
  faq: [
    {
      q: "Potřebují gelové nehty olejíček na nehtovou kůžičku?",
      a: "Ano. Olejíček pečuje o kůži kolem nehtu, ne o gel, takže ho tato kůže potřebuje, ať gel nosíte, nebo ne.",
    },
    {
      q: "Jak často mám olejíček na kůžičku používat?",
      a: "Ideálně každý den. Jednou týdně udělá jen málo; nejsnazší návyk je nanést ho těsně před spaním.",
    },
    {
      q: "Proč mám v zimě víc záděr?",
      a: "Studený vzduch venku a suchý vzduch uvnitř odvádějí vlhkost z kůže kolem nehtů. Suchá kůže praská a odlupuje se na okrajích, což způsobuje záděry. Pomáhá olejíček každý večer a rukavice.",
    },
    {
      q: "Způsobuje olejíček na kůžičku odlupování gel laku?",
      a: "Olej nanášený každý den na kůži kolem nehtů není to, co způsobuje odlupování hotového gelu. V den návštěvy ale olejíček před příchodem vynechte, protože designérka potřebuje nehet bez oleje, aby nový gel dobře přilnul.",
    },
    {
      q: "Mám záděru odstřihnout, nebo utrhnout?",
      a: "Nikdy ji netrhejte ani neokusujte, protože se může roztrhnout zdravá kůže. Odstřihněte ji těsně u báze čistými kleštičkami a naneste olejíček. Pokud se oblast zarudne, oteče, je bolestivá nebo se objeví hnis, navštivte lékaře.",
    },
  ],
  related: ["mi-mong-mua-dong", "5-thoi-quen-gel-bong", "mong-co-can-tho", "russian-vs-classic"],
};

export default article;

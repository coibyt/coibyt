import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-tao-kieu-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "pansky-strih-podle-tvaru-obliceje",
  lesson: "cat-nam-tao-kieu-hieu-dung",
  category: "hair",
  title: "Pánský střih podle tvaru obličeje: střih na stranu, nebo French crop, pomáda, nebo matná pasta",
  metaTitle: "Pánský střih podle tvaru obličeje: na stranu, nebo crop",
  metaDescription:
    "Pánský střih podle tvaru obličeje, vlasů a ranní rutiny: střih na stranu, nebo French crop, vyholená pěšinka, pomáda, matná pasta a sprej s mořskou solí.",
  keyword: "pánský střih podle tvaru obličeje",
  keywords: [
    "pánský střih pro kulatý obličej",
    "pánský střih pro dlouhý obličej",
    "co je pánský střih na stranu",
    "co je french crop",
    "pomáda nebo matná pasta",
    "stylingový přípravek na jemné vlasy muž",
    "co je vyholená pěšinka",
  ],
  excerpt: "Účes, který skvěle vypadá na fotce, nemusí skvěle vypadat na vašem klientovi. Jak vybrat mezi střihem na stranu a cropem podle obličeje, vlasů a života klienta.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("kieu-toc-nam-re-ngoi-lech-side-part"),
    alt: "Mužský klient v kožené barberské židli se střihem na stranu: zřetelná pěšinka, vršek sčesaný lesklý na jednu stranu a krátké boky",
  },
  takeaways: [
    "**Střih na stranu** vypadá elegantně, ale potřebuje každé ráno foukání a trochu přípravku. **Crop** je velmi nenáročný: osušte ručníkem a zapracujte trochu matného přípravku.",
    "Kulatému obličeji prospěje trocha výšky nahoře; dlouhý obličej by neměl být příliš vysoko. Je to odborné vodítko, ne pravidlo.",
    "Vlasy, které řídnou vpředu, obvykle lépe sluší cropu než střihu na stranu, protože vlasy zatlačené dopředu přikryjí řídké místo.",
    "Pěšinka by měla být **přirozená pěšinka**: navlhčete vlasy, sčešte je dozadu, vršek zatlačte dopředu a podívejte se, kde se rozdělí.",
    "Matná pasta nebo jíl dává texturu bez lesku; pomáda dává lesk a upravený vzhled; jemné vlasy potřebují lehkou fixaci.",
  ],
  intro: [
    "Vybrat pánský střih podle tvaru obličeje je práce barbera ještě před tím, než sáhne po nůžkách, a právě tady se mnoho střihů nepovede, i když je technika stříhání správná. Stejný střih sluší, nebo nesluší podle toho, jestli se ten správný účes přiřadí ke správnému člověku. Účes, který skvěle vypadá na fotce, nemusí skvěle vypadat na klientovi, který sedí před zrcadlem.",
    "Článek vychází z lekce VaraaAi Academy „Pánské účesy: pochopte je, aby slušely obličeji“ z kurzu Kadeřnictví. Stojí na dvou účesech, o které klienti často žádají: klasickém střihu na stranu a cropu (French crop). Na konci budete umět navrhnout účes, který sluší obličeji, vlasům a životnímu stylu klienta, zvolit stylingový přípravek a naučit klienta, jak to dělat doma. Samotný střih krok za krokem najdete v článku [French crop a pánský střih na stranu](lesson:cat-nam-tao-kieu).",
  ],
  sections: [
    {
      id: "co-je-strih-na-stranu-a-co-je-french-crop",
      title: "Co je střih na stranu a co je French crop",
      blocks: [
        {
          table: {
            head: ["Střih", "Co to je", "Každé ráno"],
            rows: [
              ["Střih na stranu", "Delší vršek, nejdelší vpředu, sčesaný na jednu stranu se zřetelnou pěšinkou. Krátké boky, taper nebo fade", "Potřebuje foukání a trochu přípravku"],
              ["Crop (French crop)", "Krátký strukturovaný vršek zatlačený dopředu, s krátkou ofinou na čele. Boky obvykle ve fade", "Po umytí osušit ručníkem a zapracovat trochu matného přípravku"],
            ],
          },
        },
        { p: "Střih na stranu vypadá elegantně a hodí se do kanceláře i na společenské události. Crop se hodí lidem, kteří mají hodně práce, a lidem, kteří sportují. Rozdíl v údržbě je stejně důležitý jako rozdíl v tvaru a měl by se klientovi říct hned od začátku." },
        { img: { src: img("kieu-toc-french-crop-mai-ngan-hai-ben-fade"), alt: "Mladý muž s popelavě blond vlasy ve French cropu: krátký vršek zatlačený dopředu, krátká ofina přes čelo a boky ve fade", caption: "French crop: krátký strukturovaný vršek, krátká ofina na čele a boky ve fade." } },
        { h3: "Měkká a vyholená pěšinka" },
        { p: "Pěšinka ve střihu na stranu je dvojího druhu. **Měkká pěšinka** je prostě místo, kde se vlasy přirozeně oddělují. **Vyholená pěšinka** je tenká linie vyholená podél pěšinky. Vyholená pěšinka vypadá ostře, ale dorůstá strniště a klient už nemůže přehodit stranu. Protože se holí břitvou, používá se u ní vždy jednorázová žiletka, jak je to v lekci [nástroje po každém zákazníkovi](lesson:ve-sinh-dung-cu)." },
        { h3: "Vršek a boky musí být vyvážené" },
        { p: "Střih na stranu nad příliš krátkými boky způsobí, že dlouhý vršek vypadá jako klobouk posazený na hlavě. Crop s hustými boky způsobí, že hlava vypadá kulatě a těžce. Proto při konzultaci vždy mluvte o obou částech zároveň: co se děje nahoře a co na bocích." },
        { img: { src: img("hai-ben-taper-nhe-cho-kieu-toc-nam-cong-so"), alt: "Muž s krátkým plnovousem a vlnitými hnědými vlasy z profilu: boky jsou lehce zkrácené kolem ucha, delší vršek je sčesaný dozadu", caption: "Boky lehce zkrácené, ale s vlasy: nenápadná volba pro střih na stranu. K taperu a fade viz [co je fade střih](lesson:cat-nam-fade-hieu-dung)." } },
      ],
    },
    {
      id: "pansky-strih-pro-kulaty-dlouhy-a-hranaty-oblicej",
      title: "Pánský střih pro kulatý, dlouhý a hranatý obličej",
      blocks: [
        { p: "Obličej je první, na co se barber dívá. Obecný princip je používat vlasy k vyvážení proporcí: přidat výšku tam, kde chybí, a ubrat tam, kde je jí moc." },
        {
          table: {
            head: ["Tvar obličeje", "Návrh"],
            rows: [
              ["Kulatý obličej", "Přidejte trochu výšky nahoře. Střih na stranu s trochou objemu obličej opticky prodlouží"],
              ["Dlouhý obličej", "Neposouvejte vlasy příliš vysoko. Krátká ofina, jako u cropu, obličej zkrátí"],
              ["Hranatý nebo oválný obličej", "Sluší většina účesů"],
              ["Velké nebo mírně odstávající uši", "Boky nestříhejte příliš krátce"],
            ],
          },
        },
        { note: "Návrhy podle tvaru obličeje jsou sdílená zkušenost z praxe, ne pravidla. Nakonec záleží na tom, co se líbí klientovi, a úkolem barbera je upřímně říct, co vidí.", kind: "info", title: "Vodítko, ne pravidla" },
      ],
    },
    {
      id: "vyber-podle-vlasu-ridnuti-viry-huste-a-vlnite-vlasy",
      title: "Výběr podle vlasů: řídnutí, víry, husté a vlnité vlasy",
      blocks: [
        { p: "Po obličeji přichází na řadu vlasy. Stojí za to sledovat čtyři věci a každá naklání volbu k jednomu ze dvou účesů." },
        {
          ul: [
            "**Řídnutí vpředu.** Střih na stranu může podél pěšinky odkrýt pokožku. Crop zatlačí vlasy dopředu a řídká místa přikryje.",
            "**Vír na linii čela.** Vlasy tam stojí. Když ofinu ostříháte příliš krátce, nebude ležet. Někdy je snazší vlasy rozdělit ve směru víru.",
            "**Husté, tuhé, rovné vlasy.** Crop drží velmi dobře.",
            "**Lehce vlnité vlasy.** Střihu na stranu dávají krásný pohyb.",
          ],
        },
        { p: "Jak číst hustotu, strukturu a směr růstu, je podrobně v článku o [konzultaci o vlasech](lesson:toc-tu-van-chia-vung-hieu-dung)." },
      ],
    },
    {
      id: "tri-otazky-na-rana-klienta",
      title: "Tři otázky na rána klienta",
      blocks: [
        { p: "Účes žije u klienta doma víc než v salonu. Než se na účesu domluvíte, zeptejte se: kolik minut máte každé ráno na vlasy, fénujete si je, nosíte helmu nebo sportovní čepici?" },
        { img: { src: img("tho-tu-van-chon-kieu-toc-nam-truoc-guong"), alt: "Barber stojí vedle mužského klienta u zrcadla v mosazném rámu a jednou rukou mu nadzvedává vlasy nahoře, zatímco klient gestikuluje, aby popsal, co chce", caption: "Konzultujte v suchých vlasech: podívejte se na skutečné vlasy, pak se zeptejte na ranní rutinu." } },
        { p: "Velmi běžné: klient si vybere střih na stranu, který vypadá skvěle na fotce, ale doma nikdy nefénuje. Za týden jsou vlasy ploché a padají všelijak a klient si myslí, že byl střih špatný. Navrhněte účes, který klient opravdu zvládne sám." },
      ],
    },
    {
      id: "techniky-za-ucesem-point-cutting-texturizace-a-prirozena-pes",
      title: "Techniky za účesem: point cutting, texturizace a přirozená pěšinka",
      blocks: [
        { h3: "Point cutting" },
        { p: "Místo stříhání rovně v linii barber namíří špičky nůžek rovně do konečků a dělá malé zářezy. Konečky jsou měkčí, s pohybem a bez tvrdé linie střihu. Textura cropu vzniká právě touto technikou." },
        { img: { src: img("cat-tia-dau-keo-tao-ket-cau-cho-toc-nam"), alt: "Barber drží mezi dvěma prsty pramen vlasů z vršku hlavy blonďatého mužského klienta a špičky nůžek šikmo namíří do konečků, aby udělal zářezy", caption: "Point cutting: špičky nůžek jdou do konečků místo stříhání rovně napříč." } },
        { h3: "Texturizace" },
        { p: "Texturizace odebírá váhu tam, kde jsou vlasy husté. U jemných, řídkých vlasů buďte opatrní, protože přehnaná texturizace způsobí, že vlasy splasknou a je vidět pokožka. Netexturizujte těsně u kořínků podél pěšinky ani u víru: ty krátké vlásky by stály rovně nahoru." },
        { h3: "Hledání přirozené pěšinky" },
        { p: "U střihu na stranu barber nevybírá místo pěšinky jen tak. Navlhčete vlasy, všechny je sčešte dozadu a pak dlaní jemně zatlačte vršek dopředu. Vlasy se samy rozdělí na jednom místě a to je přirozená pěšinka klienta. Rozdělte je tam a vlasy dobře leží a klient to doma snadno zopakuje. Pokud klient nosí pěšinku na jedné straně už léta, zeptejte se ho a podívejte se, jak jsou vlasy zvyklé ležet." },
      ],
    },
    {
      id: "pomada-nebo-matna-pasta-a-kdy-pouzit-sprej-s-morskou-soli",
      title: "Pomáda, nebo matná pasta a kdy použít sprej s mořskou solí",
      blocks: [
        { p: "Na polici je mnoho názvů přípravků, ale zhruba se dělí podle dvou otázek: lesklý, nebo matný, silná, nebo lehká fixace." },
        {
          table: {
            head: ["Přípravek", "Co dává", "Hodí se"],
            rows: [
              ["Matná pasta nebo jíl", "Texturu, bez lesku", "Crop"],
              ["Pomáda", "Lesk a upravený, zpevněný tvar. Typy na vodní bázi se snáz vymývají", "Klasický střih na stranu"],
              ["Sprej s mořskou solí", "Objem a přilnavost. Používá se před foukáním", "Vlasy, které potřebují víc objemu"],
              ["Přípravek s lehkou fixací", "Fixace, aniž by vlasy ztěžkly", "Jemné vlasy"],
            ],
          },
        },
        { img: { src: img("pomade-sap-li-xit-muoi-bien-tao-kieu-toc-nam"), alt: "Na mramorovém povrchu: plechovka lesklé jantarové pomády, kelímek šedé matné pasty, dva rozprašovače bez etiket a černý hřeben", caption: "Zleva: lesklá pomáda, matná pasta, rozprašovače. Každý dává vlasům jiný finiš." } },
        { p: "Těžké přípravky jemné vlasy zploští, proto na jemné vlasy stačí sprej s mořskou solí před foukáním a přípravek s lehkou fixací. Ať používáte cokoli, používejte málo: vezměte malé množství na špičku prstu a před nanesením na vlasy ho rovnoměrně roztřete mezi dlaněmi." },
        { note: "Stylingové přípravky používejte podle pokynů výrobce. Před nanesením se zeptejte, jestli klient nemá citlivou pokožku hlavy nebo alergie. Pravidla pro přípravky a nástroje v salonech se v jednotlivých zemích liší.", kind: "warn", title: "Zeptejte se před nanesením" },
      ],
    },
    {
      id: "naucte-klienta-stylovat-doma",
      title: "Naučte klienta stylovat doma",
      blocks: [
        { p: "Střih je dokončený teprve tehdy, když ho klient dokáže další ráno zopakovat. Při stylingu mu průběžně vysvětlujte: kterým směrem foukat, kolik přípravku vzít, jak ho zapracovat. Řekněte mu také, čemu se vyhnout. Příliš mnoho pasty způsobí, že vlasy jsou mastné a těžké. Střih na stranu, který se nechá uschnout sám, vpředu obvykle splaskne." },
        { img: { src: img("tho-vuot-san-pham-tao-kieu-len-toc-nam"), alt: "Barber rukou zapracovává stylingový přípravek do vršku vlasů mužského klienta a posouvá ho dozadu a mírně na stranu" } },
        { note: "Podejte klientovi fén nebo pastu a nechte ho to jednou vyzkoušet přímo v křesle. Když to zvládne sám, bude střih milovat celý měsíc, ne jen jediný den.", kind: "tip", title: "Z praxe" },
        { p: "Ve VaraaAi si účes, stranu pěšinky a přípravek, který klient používá, zapište do sekce [zákazníci](lesson:khach-hang). Pokud salon prodává pastu nebo pomádu, spravujete je v sekci [produkty a objednávky](lesson:san-pham-don-hang). Střih se stylingem by měl mít v [nabídce služeb](lesson:dich-vu) nastaveno dost času, aby zbylo místo na těch pár minut učení." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaký je nejlepší pánský střih pro kulatý obličej?",
      a: "Sdílená zkušenost z praxe říká, že kulatému obličeji prospěje trocha výšky nahoře. Střih na stranu s trochou objemu obličej zvýrazní do délky. Je to vodítko, ne pravidlo, a stejně důležitá je hustota vlasů klienta a jeho zvyky při stylingu.",
    },
    {
      q: "Jaký pánský střih sluší dlouhému obličeji?",
      a: "U dlouhého obličeje nezvedejte vlasy nahoře příliš vysoko. Krátká ofina na čele, jako u cropu, pomáhá, aby obličej vypadal kratší.",
    },
    {
      q: "Co je pánský střih na stranu a je těžké se o něj starat?",
      a: "Střih na stranu je klasický účes s delším vrškem, nejdelším vpředu, sčesaným na jednu stranu se zřetelnou pěšinkou a boky ve stylu taper nebo fade. Vypadá elegantně a hodí se do kanceláře, ale každé ráno potřebuje foukání a trochu přípravku. Když ho necháte uschnout samotný, přední část obvykle splaskne.",
    },
    {
      q: "Co je French crop a komu sluší?",
      a: "French crop má krátký, strukturovaný vršek zatlačený dopředu s krátkou ofinou na čele, obvykle s boky ve fade. Je velmi nenáročný na údržbu, takže se hodí lidem, kteří mají hodně práce, a těm, kdo sportují. Dobře také zakryje vlasy, které vpředu řídnou.",
    },
    {
      q: "Jaký je rozdíl mezi pomádou a matnou pastou?",
      a: "Pomáda dává lesk a upravený, zpevněný tvar a hodí se ke klasickému střihu na stranu; pomády na vodní bázi se snáz vymývají. Matná pasta nebo jíl dává texturu bez lesku a hodí se k cropu. Obojí používejte střídmě a nejdřív rovnoměrně roztřete mezi dlaněmi.",
    },
    {
      q: "Jaký stylingový přípravek dělá jemné vlasy muže hustší?",
      a: "Jemným vlasům sluší sprej s mořskou solí používaný před foukáním pro objem, spolu s přípravkem s lehkou fixací. Těžké pasty nebo hodně lesklé pomády jemné vlasy zploští.",
    },
  ],
  related: ["cat-nam-tao-kieu", "cat-nam-fade-hieu-dung", "cat-nam-co-ban-hieu-dung", "say-tao-kieu-hieu-dung"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/truoc-khi-noi-mi/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-nedelat-pred-prodlouzenim-ras",
  lesson: "truoc-khi-noi-mi",
  category: "tips",
  title: "Co nedělat před prodloužením řas: 3 věci, kterým se vyhnout, a jak se na návštěvu připravit",
  metaTitle: "Co nedělat před prodloužením řas: 3 věci, kterým se vyhnout",
  metaDescription:
    "Před prodloužením řas vynechte řasenku, hodně kávy a mastný oční krém. A co udělat, abyste v klidu a pohodlí leželi a prodloužené řasy vám vydržely déle.",
  keyword: "co nedělat před prodloužením řas",
  keywords: ["řasenka před prodloužením řas", "káva před prodloužením řas", "kontaktní čočky a prodloužení řas", "jak dlouho trvá prodloužení řas", "prodloužení řas poprvé tipy", "oční krém před prodloužením řas"],
  excerpt: "Žádná řasenka, málo kávy, žádný mastný oční krém: tři drobnosti před návštěvou rozhodují o tom, jak dlouho prodloužené řasy vydrží a jak pohodlná návštěva bude.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-nam-thu-gian-tren-giuong-truoc-khi-noi-mi"),
    alt: "Klientka leží uvolněně na krémovém lehátku pod lehkou dekou s polštářky pod očima, zatímco stylistka v černých rukavicích jí dekou zastrkuje, ve studiu",
  },
  takeaways: [
    "**Vynechejte řasenku a oční linky**: make-up na řasách brání lepidlu, aby se pevně spojilo.",
    "**Nepijte hodně kávy** těsně před návštěvou: budete ležet klidně asi 90 minut, a při neklidu se oči chvějí.",
    "**Nepoužívejte mastný oční krém ani olej** v okolí očí: olej na řasách oslabuje spojení a prodloužené řasy předčasně vypadávají.",
    "Vyndejte si kontaktní čočky, předem si odskočte na toaletu a vezměte si sluchátka.",
    "Pokud máte oči zarudlé, svědivé nebo slzí, řekněte to salonu a termín přesuňte.",
  ],
  intro: [
    "Co nedělat před prodloužením řas? Odpovědí jsou tři drobnosti: žádná řasenka, ne moc kávy a žádný mastný oční krém. Zní to jednoduše, ale právě tyto tři věci rozhodují o tom, jak dobře lepidlo drží, jak dlouho prodloužené řasy vydrží a jestli budete celou návštěvu ležet klidně a pohodlně.",
    "Tento článek vychází z lekce „3 věci, které nedělat před návštěvou u řasové stylistky“ z kurzu Moja Beauty v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Na konci budete vědět, jak se doma připravit, co s sebou vzít a co říct stylistce, než si lehnete.",
  ],
  sections: [
    {
      id: "tri-veci-ktere-nedelat-pred-prodlouzenim-ras",
      title: "Tři věci, které nedělat před prodloužením řas",
      blocks: [
        {
          table: {
            head: ["Vyhněte se", "Proč"],
            rows: [
              ["Řasenka, oční linky", "Lepidlo drží špatně, čištění zabere čas"],
              ["Hodně kávy těsně předtím", "Těžko se leží klidně asi 90 minut, oči se chvějí"],
              ["Oční krém, kosmetika na olejové bázi", "Slabé spojení, řasy předčasně vypadávají"],
            ],
          },
        },
        { h3: "1. Žádná řasenka, žádné oční linky" },
        { p: "Řasenka obalí každou řasu. Lepidlo na řasy potřebuje čistou řasu, ke které se přichytí, takže každý zbytek řasenky brání tomu, aby dobře drželo. Stylistka ji musí odstranit a řasy důkladněji očistit a tento čas se ubere z vaší návštěvy. Pokud jdete rovnou z práce, nejdřív si odlíčte oči přípravkem bez oleje." },
        { img: { src: img("khach-tay-trang-mat-truoc-buoi-noi-mi"), alt: "Klientka v krémovém svetru sedí na židli ve studiu, jedno oko má zavřené a otírá si ho odličovacím tampónkem", caption: "Přijďte s čistýma očima, bez řasenky a očních linek." } },
        { h3: "2. Ne moc kávy těsně předtím" },
        { p: "Klasická sada v Moja Beauty trvá asi 90 minut a po celou dobu ležíte klidně se zavřenýma očima. Když vás příliš mnoho kávy rozklepe, leží se hůř a oči se chvějí. Stylistka musí přestat a počkat a návštěva se protáhne. Obvyklý šálek kávy nevadí; vyhněte se jen tomu, abyste těsně před příchodem vypili hodně." },
        { h3: "3. Žádný oční krém ani kosmetika na olejové bázi" },
        { p: "Lepidlo na řasy a olej se nesnášejí. Tenký film oleje u kořenů řas oslabuje spojení a prodloužené řasy vypadávají mnohem dřív než obvykle. V den návštěvy kolem očí vynechejte oční krém, pleťové oleje i odličovače na olejové bázi." },
        { img: { src: img("dau-tay-trang-va-bong-tham-dau-tren-ke-phong-tam"), alt: "Ruka tiskne pumpičku hnědé skleněné lahvičky s čisticím olejem, na mramorové polici v koupelně leží tampónek nasáklý olejem", caption: "Odličovače a kosmetika na olejové bázi: před prodloužením řas je držte dál od očí." } },
      ],
    },
    {
      id: "co-udelat-pro-pohodlnou-navstevu",
      title: "Co udělat pro pohodlnou návštěvu",
      blocks: [
        { p: "Zbytek přípravy je jednoduchý a týká se hlavně toho, abyste leželi pohodlně:" },
        {
          ul: [
            "**Vyndejte si kontaktní čočky**, než si lehnete. Vezměte si pouzdro a po návštěvě je zase nasaďte.",
            "**Předem si odskočte na toaletu**, abyste nemuseli v půlce vstávat se zavřenýma očima a polštářky na očích.",
            "**Vezměte si sluchátka**, abyste si mohli při ležení pouštět hudbu nebo podcast.",
          ],
        },
        { img: { src: img("thao-kinh-ap-trong-cat-vao-hop-truoc-khi-noi-mi"), alt: "Ruka vkládá kontaktní čočku do pouzdra na malém mramorovém stolku vedle lahvičky s roztokem, ve studiu s fialovými závěsy", caption: "Vyndejte si kontaktní čočky, než si lehnete." } },
        { p: "Pak se jen opřete a uvolněte se. Mnoho lidí během práce stylistky dokonce usne. Pokud vás oči kdykoli štípou, pálí nebo je jim nepříjemně, řekněte to hned; stylistka přestane a zkontroluje je." },
      ],
    },
    {
      id: "prodlouzeni-ras-poprve-na-co-se-stylistka-zepta",
      title: "Prodloužení řas poprvé: na co se stylistka zeptá",
      blocks: [
        { p: "Před začátkem s vámi stylistka vede konzultaci, když ještě sedíte s otevřenýma očima. Otázky slouží vašemu bezpečí, odpovídejte proto upřímně:" },
        {
          ul: [
            "Zda máte nějaké alergie nebo jste někdy reagovali na lepidlo na řasy či barvu na řasy a obočí.",
            "Zda máte často suché oči, zanícené okraje víček, nebo jste nedávno měli operaci očí.",
            "Zda nosíte kontaktní čočky nebo užíváte léky, protože některé léky mohou oči vysušovat.",
            "Zda chcete přirozený, nebo výrazný vzhled, a také vaše práce a zvyky, například plavání, sauna nebo spaní na břiše.",
          ],
        },
        { img: { src: img("tu-van-tren-may-tinh-bang-truoc-lan-noi-mi-dau"), alt: "Řasová stylistka s drdolem sedí vedle blonďaté klientky v krémovém křesle, obě se dívají na konzultační formulář na tabletu" } },
        { p: "Před první sadou doporučuje mnoho výrobců lepidel i mnoho salonů test snášenlivosti, obvykle 24 až 48 hodin předem, provedený tak, jak ho popisuje výrobce: několik prodloužených řas ve vnějším koutku nebo trocha lepidla u linie řas. Pokud potom zpozorujete zarudnutí, svědění nebo otok, řekněte to salonu a zeptejte se lékaře; řasy se prodlužovat nebudou. Ani test snášenlivosti není absolutní záruka, proto se stylistka ptá znovu pokaždé." },
        { img: { src: img("thu-keo-vai-soi-mi-o-duoi-mat-truoc-lan-dau"), alt: "Detail zavřeného oka klientky na bílém polštářku, u vnějšího koutku je nalepeno jen několik prodloužených řas jako test snášenlivosti lepidla", caption: "Test snášenlivosti: několik prodloužených řas ve vnějším koutku před první sadou." } },
        { p: "V těhotenství to řekněte stylistce a nejdřív se zeptejte lékaře; salon se řídí pokyny výrobce lepidla a lékařské rady nedává." },
      ],
    },
    {
      id: "kdy-navstevu-presunout",
      title: "Kdy návštěvu přesunout",
      blocks: [
        { p: "Červené nebo slzící oči, ječné zrno, oteklé nebo zaschlé okraje víček či nedávná operace očí: dnes není vhodný den. Lepidlo a jeho výpary u zaníceného oka by situaci jen zhoršily. Řekněte to salonu a termín přesuňte, místo abyste přišli i tak; pokud salon používá VaraaAi, můžete si v telefonu [zrušit nebo zkontrolovat rezervaci](lesson:lich-hen-cua-toi)." },
        { note: "Řasová stylistka není lékař. Zarudnutí, které neustupuje, bolest nebo rozmazané vidění jsou důvod jít k lékaři, ne na kosmetické ošetření.", kind: "warn", title: "Zdraví očí je na prvním místě" },
        { p: "Chcete-li vědět, kdy se stylistka rozhodne ošetření neprovést, přečtěte si [test snášenlivosti a konzultace před prodloužením řas](lesson:mi-chuan-bi-hieu-dung), napsané pro profesionálky." },
      ],
    },
    {
      id: "v-salonu-vam-stylistka-rasy-stejne-vycisti",
      title: "V salonu vám stylistka řasy stejně vyčistí",
      blocks: [
        { p: "I když přijdete s čistýma očima, stylistka řasy před začátkem stejně omyje čisticím přípravkem na řasy a měkkým kartáčkem a pak je důkladně osuší. Tím odstraní přirozený kožní maz a prach. Když jste se doma dobře připravili, je tento krok rychlý a víc času zbude na aplikaci prodloužených řas." },
        { img: { src: img("tho-lam-sach-mi-that-bang-bot-truoc-khi-noi"), alt: "Ruka stylistky v černé rukavici jemně prohání měkkým kartáčkem bílou pěnu řasami zavřeného oka klientky před prodloužením" } },
        { p: "Po návštěvě udržujte řasy v suchu a prvních 24 hodin si netřete oči; [péče o řasy po prodloužení nebo liftingu](lesson:cham-soc-sau-lam-mi) vysvětluje každý bod. Pokud stále vybíráte styl, pomůže vám [druhy prodloužení řas](lesson:4-kieu-noi-mi) rozhodnout se ještě před návštěvou." },
        { p: "Moja Beauty má v Helsinkách tři pobočky: Kamppi, Hakaniemi a Sörnäinen. V Moja Beauty se můžete [objednat](/b/moja-beauty) na VaraaAi: vyberte službu, vyberte čas a hotovo." },
      ],
    },
  ],
  faq: [
    {
      q: "Můžu se před prodloužením řas nalíčit?",
      a: "Make-up na obličeji nevadí, ale vynechte řasenku a oční linky. Make-up na řasách brání lepidlu, aby se pevně spojilo, a stylistka musí trávit čas jeho odstraňováním.",
    },
    {
      q: "Smím před prodloužením řas pít kávu?",
      a: "Rada z lekce zní nepít hodně kávy těsně před návštěvou. Musíte ležet klidně asi 90 minut, a při neklidu se oči chvějí.",
    },
    {
      q: "Můžu mít při prodlužování řas kontaktní čočky?",
      a: "Kontaktní čočky si před uložením na lehátko vyndejte a vezměte si pouzdro. Po návštěvě je můžete znovu nasadit.",
    },
    {
      q: "Jak dlouho trvá prodloužení řas?",
      a: "Klasická sada v Moja Beauty trvá asi 90 minut. Celou tu dobu ležíte klidně se zavřenýma očima, proto si předem odskočte na toaletu a vezměte si sluchátka.",
    },
    {
      q: "Proč nepoužívat před prodloužením řas oční krém?",
      a: "Oční krém a kosmetika na olejové bázi zanechávají na řasách film oleje. Olej oslabuje spojení lepidla, takže prodloužené řasy předčasně vypadávají.",
    },
    {
      q: "Potřebuji před prvním prodloužením řas test snášenlivosti?",
      a: "Mnoho výrobců lepidel i salonů před první sadou doporučuje test snášenlivosti, obvykle 24–48 hodin předem. Pokud se po testu objeví zarudnutí, svědění nebo otok, řasy se neprodlužují a zeptejte se lékaře.",
    },
  ],
  related: ["cham-soc-sau-lam-mi", "4-kieu-noi-mi", "noi-mi-co-hai-mi-that", "mi-chuan-bi-hieu-dung"],
};

export default article;

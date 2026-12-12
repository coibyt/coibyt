import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cham-soc-sau-lam-mi/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "pece-po-prodlouzeni-ras",
  lesson: "cham-soc-sau-lam-mi",
  category: "tips",
  title: "Péče po prodloužení řas a po lash liftingu: 3 pravidla pro první dny, aby vaše řasy zůstaly krásné",
  metaTitle: "Péče po prodloužení řas: 3 pravidla pro řasy a lifting",
  metaDescription:
    "Péče po prodloužení řas a lash liftingu: netřít, 24 hodin udržet řasy v suchu a bez sauny, doplnění po 2–3 týdnech, nový lifting po 6–8, plus denní návyky.",
  keyword: "péče po prodloužení řas",
  keywords: ["péče po lash liftingu", "jak dlouho nemočit prodloužené řasy", "sauna s prodlouženými řasami", "tření očí s prodlouženými řasami", "jak spát s prodlouženými řasami", "co nedělat po prodloužení řas"],
  excerpt: "Netřít, prvních 24 hodin žádná voda a přijít včas: tři pravidla, díky kterým prodloužené řasy i lash lifting vypadají dobře, plus denní návyky, které stojí za to dodržovat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-soi-guong-ngam-mi-moi-lam-xong"),
    alt: "Blonďatá klientka v krémovém křesle se usmívá a obdivuje své řasy ve zlatě orámovaném ručním zrcátku, za ní se usmívá řasová stylistka",
  },
  takeaways: [
    "**Netřete si oči a řasy netahejte ani neodlupujte**: tření prodloužené řasy zkroutí a uvolní a strhne s nimi i přírodní řasy.",
    "**Prvních 24 hodin udržujte řasy v suchu**, bez páry a bez sauny: lepidlo na řasy i roztok pro lifting potřebují čas, aby se ustálily.",
    "Prodloužené řasy potřebují **doplnění po 2–3 týdnech**; lash lifting se opakuje po **6–8 týdnech**, až narostou nové řasy.",
    "Každý den: vyhněte se kolem očí mastným přípravkům a řasy jemně myjte a pročesávejte.",
    "Spěte na zádech nebo lehce na boku, ne obličejem v polštáři.",
  ],
  intro: [
    "Péče po prodloužení řas, stejně jako péče po lash liftingu, je nejdůležitější v prvních několika dnech. To se lepidlo i roztok pro lifting ještě ustalují a jedno promnutí očí nebo brzká sauna mohou zmařit celou návštěvu, při které jste nehybně leželi. Lekce to shrnuje do tří pravidel: netřít si oči, udržet je 24 hodin v suchu a přijít včas.",
    "Tento článek vychází z lekce „Péče o řasy po prodloužení nebo liftingu“ z kurzu Moja Beauty v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Na konci budete vědět, čemu se první den vyhnout, jaké návyky udržují řasy dobře vypadající každý den a kdy se vrátit do salonu.",
  ],
  sections: [
    {
      id: "pravidlo-1-netrete-si-oci-a-rasy-netahejte-ani-neodlupujte",
      title: "Pravidlo 1: netřete si oči a řasy netahejte ani neodlupujte",
      blocks: [
        { p: "Tření očí je návyk, kterého se nejhůř zbavuje, a zároveň ten, který řasám škodí nejvíc. Při tření se prodloužené řasy vytlačí z místa, zkroutí se do sebe a uvolní. Protože je každá prodloužená řasa přilepená na přírodní řasu, ta, která odpadne, obvykle strhne i přírodní řasu pod sebou." },
        { img: { src: img("thoi-quen-sai-keo-bung-mi-noi-truoc-guong"), alt: "Příklad špatného návyku: blonďatá žena se mračí do zrcadla a prsty tahá za prodloužené řasy ve vnějším koutku oka", caption: "Špatný návyk: tahat za prodloužené řasy, když překážejí." } },
        { p: "Tahání nebo odlupování je ještě horší. Když řasa trčí nebo se o něco zachytává, neodstraňujte ji sami. Při tahání za prodlouženou řasu se z folikulu vytáhne i přírodní řasa a při opakování dorůstají řasy řidší a slabší. Nechte to do doplnění, nebo jděte do salonu dřív, pokud vám to vadí." },
        { note: "Na prodloužené řasy nepoužívejte kleštičky na řasy a vyhněte se voděodolné řasence. Obojí prodloužené řasy ohýbá nebo za ně při odlíčení tahá.", kind: "tip", title: "Dvě drobnosti, na které se zapomíná" },
      ],
    },
    {
      id: "pravidlo-2-24-hodin-udrzujte-rasy-v-suchu-bez-pary-a-sauny",
      title: "Pravidlo 2: 24 hodin udržujte řasy v suchu, bez páry a sauny",
      blocks: [
        { p: "Lepidlo na řasy i roztok pro lash lifting potřebují čas, aby se ustálily. V prvních 24 hodinách voda, teplo a pára tento proces přeruší, takže výsledek nevydrží: prodloužené řasy předčasně vypadávají a lifting ztrácí zakřivení. První den je tedy dnem pro suché řasy." },
        {
          table: {
            head: ["Prvních 24 hodin", "Co dělat místo toho"],
            rows: [
              ["Mytí obličeje", "Umývat jemně, voda se nesmí dostat do okolí očí"],
              ["Parní lázeň, sauna", "Nechat na další den"],
              ["Plavání", "Nechat na další den"],
              ["Řasenka", "První den žádná řasenka"],
            ],
          },
        },
        { p: "Přesná doba se může lišit podle lepidla a přípravků pro lifting, které salon používá. Pokud vám stylistka řekne něco jiného, řiďte se jejím pokynem, protože ví, jaký přípravek na vaše řasy dala." },
        { img: { src: img("go-mieng-lot-nhe-nhang-khi-mat-van-nham"), alt: "Prst v černé rukavici jemně zvedá bílý polštářek zpod zavřeného oka klientky a odhaluje čerstvě hotovou, plnou černou sadu prodloužených řas" } },
      ],
    },
    {
      id: "pravidlo-3-prijdte-vcas",
      title: "Pravidlo 3: přijďte včas",
      blocks: [
        { p: "Přírodní řasy každý den vypadávají v rámci svého přirozeného cyklu a prodloužené řasy odpadávají s nimi. Po dvou až třech týdnech začne sada vypadat řídce a nerovnoměrně a zbylé prodloužené řasy dorostly s přírodními řasami. To je čas na doplnění." },
        { img: { src: img("bo-mi-noi-sau-ba-tuan-mi-thua-va-moc-dai"), alt: "Detail zavřeného oka klientky se sadou prodloužených řas starou asi tři týdny, několik řas dorostlo a linie řas začíná být řídká", caption: "Sada po zhruba třech týdnech: řídne a několik prodloužených řas dorostlo." } },
        { p: "Lash lifting je jiný. Zakřivení vydrží asi šest až osm týdnů a nový lifting máte, až narostou nové řasy rovně. Neopakujte ho dřív: příliš často nanášený roztok pro lifting může řasy vysušit a udělat lámavými." },
        {
          table: {
            head: ["Ošetření", "Opakovat po"],
            rows: [
              ["Prodloužení řas", "Doplnění po 2–3 týdnech"],
              ["Lash lifting", "Nový lifting po 6–8 týdnech"],
            ],
          },
        },
        { p: "Nejjednodušší je objednat se na další návštěvu, než ze salonu odejdete. Proč je včasné doplnění méně práce než začínat znovu, vysvětluje [proč chodit na doplnění řas a nehtů včas](lesson:dam-mi-mong-dung-hen)." },
      ],
    },
    {
      id: "denni-navyky-ktere-udrzi-prodlouzene-rasy-hezke",
      title: "Denní návyky, které udrží prodloužené řasy hezké",
      blocks: [
        { p: "Po prvních 24 hodinách je třeba prodloužené řasy udržovat čisté, ne je držet dál od vody. Návyky, které stojí za to dodržovat:" },
        {
          ul: [
            "Jemně myjte řasy pěnou na řasy bez oleje a pak je pročešte zpátky na místo. Postup najdete v lekci [jak doma umývat prodloužené řasy](lesson:rua-mi-noi-tai-nha).",
            "Vyhněte se kolem očí odličovačům, krémům a olejům na olejové bázi, protože olej lepidlo změkčuje.",
            "Řasy každý den pročesávejte čistým kartáčkem od kořínků ke špičkám.",
            "Spěte na zádech nebo lehce na boku. S obličejem v polštáři se řasy tlačí, ohýbají a na jedné straně vypadává víc.",
          ],
        },
        { img: { src: img("ngu-nam-ngua-tren-goi-lua-giu-mi-noi"), alt: "Blonďatá žena spí na zádech na hedvábném polštáři v barvě šampaňského, ruce na hrudi, prodloužené řasy volně leží a nic je netlačí", caption: "Spaní na zádech chrání prodloužené řasy před ohýbáním." } },
        { p: "Po lash liftingu je péče ještě jednodušší: po prvním dni pokračujte jako obvykle a jen nezapomeňte si netřít oči a netahat za řasy." },
        { img: { src: img("tho-chai-mi-sau-khi-uon-mi-xong"), alt: "Stylistka v černých rukavicích jemně pročesává čerstvě zvednuté přírodní řasy klientky, která leží se zavřenýma očima" } },
      ],
    },
    {
      id: "kdy-se-vratit-do-salonu-driv",
      title: "Kdy se vrátit do salonu dřív",
      blocks: [
        { p: "Někdy na doplnění čekat nemusíte:" },
        {
          ul: [
            "Několik prodloužených řas trčí, je zkroucených nebo škrábe.",
            "Na jednom místě vám vypadává nezvykle mnoho řas.",
            "Chcete prodloužené řasy sundat: nechte je odstranit stylistkou profesionálním odstraňovačem a nestrhávejte si je sami.",
          ],
        },
        { note: "Zarudlé, svědivé, oteklé nebo slzící oči po ošetření řas mohou být známkou podráždění nebo alergické reakce. Řekněte to salonu a zajděte k lékaři.", kind: "warn", title: "Příznaky, kdy zajít k lékaři" },
        { img: { src: img("tho-mi-hoi-tham-khach-quay-lai-tiem"), alt: "Řasová stylistka s drdolem se naklání, aby zkontrolovala oči usmívající se blonďaté klientky sedící ve studiu v krémovém křesle" } },
        { p: "Více o tom, proč správně aplikované prodloužené řasy přírodním řasám neškodí, najdete v článku [poškozuje prodloužení řas přírodní řasy](lesson:noi-mi-co-hai-mi-that). S dotazy k péči o řasy se obraťte na Moja Beauty; doplnění si můžete objednat na VaraaAi na [stránce Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Jak dlouho mám udržovat prodloužené řasy v suchu?",
      a: "Prvních 24 hodin udržujte řasy v suchu: obličej myjte jemně a držte vodu mimo okolí očí. Poté můžete obličej mýt normálně a řasy čistit pěnou na řasy bez oleje.",
    },
    {
      q: "Může se s prodlouženými řasami do sauny?",
      a: "Ne v prvních 24 hodinách, protože teplo a pára brání lepidlu, aby se ustálilo. Po prvním dni můžete saunu používat jako obvykle; jen si nezapomeňte netřít oči.",
    },
    {
      q: "Čemu se vyhnout po lash liftingu?",
      a: "Prvních 24 hodin si řasy nenamáčejte, vyhněte se páře a sauně a netřete si oči. Roztok pro lifting potřebuje čas, aby se ustálil; když řasy příliš brzy zvlhnou, zakřivení rychleji povolí.",
    },
    {
      q: "Co se stane, když si s prodlouženými řasami třu oči?",
      a: "Tření prodloužené řasy zkroutí, uvolní a může s nimi strhnout i přírodní řasy. Pokud vidíte zkroucenou nebo trčící řasu, netahejte za ni; jemně ji pročešte zpátky na místo nebo ji nechte vyřešit stylistku při doplnění.",
    },
    {
      q: "Jak často chodit na doplnění řas nebo na nový lash lifting?",
      a: "Prodloužené řasy potřebují doplnění po dvou až třech týdnech. Lash lifting se opakuje po šesti až osmi týdnech, až narostou nové řasy.",
    },
    {
      q: "Jak spát s prodlouženými řasami?",
      a: "Na zádech nebo lehce na boku. S obličejem v polštáři se prodloužené řasy tlačí a ohýbají, takže jich na jedné straně obvykle ztratíte víc.",
    },
  ],
  related: ["rua-mi-noi-tai-nha", "dam-mi-mong-dung-hen", "noi-mi-vs-uon-mi", "mi-dam-thao-hieu-dung"],
};

export default article;

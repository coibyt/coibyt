import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-mong-mua-dong/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "zimni-pece-o-nehty",
  lesson: "mi-mong-mua-dong",
  category: "tips",
  title: "Zimní péče o nehty a řasy: 4 návyky proti suchým a lámavým nehtům a řasám",
  metaTitle: "Zimní péče o nehty: konec suchých, lámavých nehtů a řas",
  metaDescription:
    "Zimní péče o nehty a řasy: olejíček každý večer, rukavice venku, krém na ruce po mytí, žádný horký vzduch u očí a zvlhčovač vzduchu v místnostech s topením.",
  keyword: "zimní péče o nehty",
  keywords: [
    "suché lámavé nehty v zimě",
    "péče o řasy v zimě",
    "záděry v zimě",
    "kdy používat olejíček na nehtovou kůžičku",
    "zvlhčovač vzduchu pro pokožku a řasy",
    "suché řasy v mrazu",
  ],
  excerpt: "Venku zima, uvnitř suché topení: nehty se lámou, kůže kolem nich praská a řasy křehnou. Čtyři jednoduché návyky na celou chladnou sezonu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-mac-ao-khoac-mua-dong-tai-quay-salon-helsinki"),
    alt: "Blonďatá žena v krémovém kostýmu s poznámkovým blokem hovoří s klientkou ve vlněném kabátě a šále u kamenného recepčního pultu ve světlém salonu",
  },
  takeaways: [
    "**Každý večer** vmasírujte olej do nehtové kůžičky a na povrch nehtu: kůže zůstane měkká, záděr je méně a nehet je pružnější a méně se láme.",
    "**Venku v mrazu** vždy noste rukavice; **po každém mytí rukou** hned naneste tenkou vrstvu krému na ruce.",
    "**Řasy** také od mrazu a topení vysychají a křehnou: každý den je pročesávejte, držte horký vzduch dál od očí a nezůstávejte v sauně příliš dlouho.",
    "**Uvnitř při zapnutém topení** hodně pomůže malý zvlhčovač vzduchu.",
    "**Pijte dostatek vody**, aby kůže, nehty i řasy vysychaly méně.",
  ],
  intro: [
    "Zimní péče o nehty je věc, na kterou mnoho lidí pomyslí, až když se nehet zlomí a kůže kolem něj praskne a začne štípat. Tam, kde jsou zimy dlouhé, jako ve Finsku, je vzduch studený i suchý. Venku fouká ledový vítr a uvnitř vzduch ještě víc vysušuje topení. Nehty ztrácejí pružnost a snadno se lámou a řasy, přírodní i prodloužené, také křehnou.",
    "Tento článek vychází z lekce „Jak v zimě zabránit vysychání řas a nehtů“ z kurzu Moja Beauty v VaraaAi Academy, což jsou krátká videa pro zákaznice salonu Moja Beauty v Helsinkách. Lekce se shrnuje do čtyř návyků: olejíček na nehtovou kůžičku, rukavice, péče o řasy mimo dosah tepla a vlhkost v interiéru. Na konci budete vědět, co dělat každý den a proč každý návyk pomáhá.",
  ],
  sections: [
    {
      id: "proc-nehty-v-zime-vysychaji-a-lamou-se",
      title: "Proč nehty v zimě vysychají a lámou se",
      blocks: [
        { p: "Nehty a kůže kolem nich potřebují trochu vlhkosti, aby zůstaly pružné. Když je vzduch studený a suchý, ztrácejí ji rychleji. Suché nehty jsou tvrdé a křehké, takže stačí lehký náraz, aby praskly nebo se na špičce rozštěpily. Suchá kůže kolem nehtů praská a snadno se na ní tvoří záděry." },
        { img: { src: img("phu-nu-mac-ao-khoac-di-tren-pho-troi-lanh"), alt: "Žena ve velbloudím vlněném kabátě jde dlážděnou ulicí a dívá se do telefonu, za ní obchod se švestkově červenou markýzou", caption: "Venku studený vítr, uvnitř topení: ruce, nehty i řasy jsou celý den vysoušeny." } },
        { p: "Vytápění v interiéru to zhoršuje, protože se vzduch ohřeje, aniž by přibyla vodní pára. Časté mytí rukou, zvlášť horkou vodou a mýdlem, navíc odstraňuje přirozené oleje pokožky." },
      ],
    },
    {
      id: "navyk-1-olejicek-na-nehtovou-kuzicku-kazdy-vecer",
      title: "Návyk 1: olejíček na nehtovou kůžičku každý večer",
      blocks: [
        { p: "Každý večer před spaním dejte kapku oleje na nehtovou kůžičku a povrch nehtu a jemně vmasírujte. Kůže kolem nehtů změkne a vznikne na ní méně záděr. Nehty jsou pružnější a méně se lámou." },
        { img: { src: img("nho-dau-duong-len-da-quanh-mong"), alt: "Nehtová designérka v černých rukavicích kape kapátkem kapku zlatého olejíčku na oválný nehet klientky s mléčně růžovým gel lakem" } },
        { p: "Návyk funguje na každý nehet: bez laku, s obyčejným lakem, s gel lakem nebo s BIAB. U gelu olej brání tomu, aby kůže kolem nehtu těsně u okraje gelu vysychala, praskala a loupala se, takže máte méně důvodů s tímto okrajem manipulovat. Článek [potřebují nehty mezi gel laky odpočinek](lesson:mong-co-can-tho) vysvětluje, proč je pravidelné olejování důležitější než dávat nehtům pauzu." },
        { note: "Lahvičku s olejíčkem na nehtovou kůžičku mějte vedle postele nebo u zubního kartáčku. Když ji každý večer vidíte, je mnohem snazší si vzpomenout.", kind: "tip", title: "Malý tip" },
      ],
    },
    {
      id: "navyk-2-rukavice-venku-krem-na-ruce-po-myti",
      title: "Návyk 2: rukavice venku, krém na ruce po mytí",
      blocks: [
        { p: "Venku v mrazu noste vždy rukavice. Udržují ruce v teple a blokují vítr, takže studený vzduch kůži a nehty nevysušuje po celou cestu." },
        { p: "Po každém mytí rukou hned naneste tenkou vrstvu krému na ruce. Stačí tenká vrstva; ruce by neměly být kluzké. Na mytí nádobí a praní používejte navíc gumové rukavice: chrání ruce před vysycháním a brání tomu, aby voda a čisticí prostředky předčasně uvolnily gel lak, jak vysvětluje [5 návyků, kvůli kterým se gel lak odlepuje](lesson:5-thoi-quen-gel-bong)." },
        { img: { src: img("thoa-kem-duong-tay-sau-khi-rua-tay"), alt: "Dvě ruce v černých rukavicích rozetírají bílý krém na ruce po hřbetu ruky klientky ležící na krémovém polštářku pro ruce", caption: "Tenká vrstva krému na ruce po každém mytí zabraňuje praskání kůže." } },
      ],
    },
    {
      id: "navyk-3-pece-o-rasy-v-zime-mimo-dosah-tepla",
      title: "Návyk 3: péče o řasy v zimě, mimo dosah tepla",
      blocks: [
        { p: "Řasy také v mrazu a při delším pobytu u horkého topení vysychají a křehnou. Lekce uvádí tři věci, které dělat:" },
        {
          table: {
            head: ["Co dělat", "Proč"],
            rows: [
              ["Denně pročesávat řasy čistým kartáčkem", "Řasy zůstanou upravené, nezacuchané a nezkroutí se do sebe"],
              ["Držet horký vzduch dál od očí", "Teplo řasy víc vysouší a dělá je křehčí"],
              ["Nezůstávat v sauně příliš dlouho", "Dlouhé působení vysokého tepla řasy vysouší"],
            ],
          },
        },
        { img: { src: img("chai-mi-bang-choi-sach"), alt: "Detail stylistky v černých rukavicích, která pročesává černým kartáčkem řasy klientky se zavřenýma očima a bílým polštářkem pod okem", caption: "Každý den řasy jemně pročesávejte čistým kartáčkem." } },
        { p: "Když si fénujete vlasy, směřujte horký vzduch pryč od obličeje. Pokud nosíte prodloužené řasy, jak je doma umývat a pročesávat, najdete v lekci [jak doma umývat prodloužené řasy](lesson:rua-mi-noi-tai-nha) a čemu se po návštěvě u řasové stylistky vyhnout, v lekci [péče o řasy po prodloužení nebo liftingu](lesson:cham-soc-sau-lam-mi). Čerstvě laminované obočí také potřebuje pravidelnou péči; viz [jak udržet laminaci obočí hezkou 6 týdnů](lesson:giu-nep-brow-lamination)." },
      ],
    },
    {
      id: "navyk-4-vlhkost-v-interieru-a-dostatek-vody",
      title: "Návyk 4: vlhkost v interiéru a dostatek vody",
      blocks: [
        { p: "Při zapnutém topení je vzduch uvnitř velmi suchý. Malý zvlhčovač vzduchu v ložnici nebo pracovně hodně pomůže: kůže, rty, nehty i řasy přes noc vysychají méně." },
        { img: { src: img("may-tao-am-nho-trong-phong"), alt: "Malý krémový zvlhčovač vzduchu uvolňuje jemnou mlhu na mramorovém parapetu vedle vázy s bílými květinami a krémového křesla" } },
        { p: "Lekce přidává ještě jednu jednoduchou věc: pijte dostatek vody. Když je tělo dobře zavodněné, kůže, nehty i řasy vysychají méně." },
        { note: "Pokud je kůže kolem nehtu hluboce popraskaná, zarudlá, oteklá nebo bolestivá, nebo je nehet neobvykle zbarvený, nejde už jen o suchost způsobenou počasím. Před úpravou nehtů se zeptejte lékaře nebo lékárníka.", kind: "warn", title: "Když jde o víc než suchost" },
      ],
    },
    {
      id: "suche-nehty-nebo-krehke-rasy-po-chladne-sezone-objednejte-se",
      title: "Suché nehty nebo křehké řasy po chladné sezoně? Objednejte se na ošetření",
      blocks: [
        { p: "Pokud jsou vaše nehty po chladných měsících suché a lámou se nebo vaše řasy vypadají křehce, nechte je osobně prohlédnout stylistku a poradit, co dál, od ošetření nehtů po doplnění řas. Na VaraaAi se [objednáte online](lesson:dat-lich-online) výběrem služby a času a je hotovo. Tato lekce pochází ze salonu Moja Beauty v Helsinkách a objednat se můžete na [stránce rezervací Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Proč se nehty v zimě lámou snáz?",
      a: "Studený, suchý vzduch venku a topení uvnitř odebírají nehtům i kůži kolem nich vlhkost. Suché nehty jsou tvrdé a křehké a snadno praskají a štěpí se. Olejíček na nehtovou kůžičku každý večer a rukavice venku udržují nehty pružné a méně lámavé.",
    },
    {
      q: "Kdy používat olejíček na nehtovou kůžičku?",
      a: "Každý večer naneste olej na nehtovou kůžičku a povrch nehtu a jemně vmasírujte. Kůže kolem nehtů změkne a je na ní méně záděr, nehty jsou pružnější. Funguje to i při nošení gel laku.",
    },
    {
      q: "Jak zabránit tomu, aby mi ruce v zimě vysychaly a praskaly?",
      a: "Když jdete do mrazu, noste rukavice a po každém mytí rukou hned naneste tenkou vrstvu krému na ruce. Na mytí nádobí a praní používejte gumové rukavice, aby ruce nebyly dlouho ve vodě a čisticích prostředcích.",
    },
    {
      q: "Jak pečovat o řasy v zimě?",
      a: "Řasy v mrazu a u horkého topení vysychají a křehnou. Každý den je pročesávejte čistým kartáčkem, držte horký vzduch dál od očí a nezůstávejte příliš dlouho v sauně.",
    },
    {
      q: "Pomáhá zvlhčovač vzduchu kůži, nehtům a řasám?",
      a: "Ano. Při zapnutém topení je vzduch uvnitř velmi suchý a malý zvlhčovač hodně pomůže. Spolu s dostatkem vody to znamená, že kůže, nehty i řasy vysychají méně.",
    },
  ],
  related: ["mong-co-can-tho", "5-thoi-quen-gel-bong", "cham-soc-sau-lam-mi", "giu-nep-brow-lamination"],
};

export default article;

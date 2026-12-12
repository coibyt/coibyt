import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-dam-thao/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-odstranit-prodlouzene-rasy",
  lesson: "mi-dam-thao",
  category: "lash",
  title: "Jak odstranit prodloužené řasy a udělat doplnění v salonu: 12 kroků bez vytržení jediné řasy",
  metaTitle: "Jak odstranit prodloužené řasy a doplnit je: 12 kroků",
  metaDescription:
    "Doplnění a odstranění řas krok za krokem: kontrola každé řasy, kapka krémového removeru na spoj, sesunutí řasy, doplnění podle mapy, sundání celé sady a čištění.",
  keyword: "jak odstranit prodloužené řasy",
  keywords: [
    "jak udělat doplnění řas",
    "kroky doplnění řas",
    "odstranění řas krémovým removerem",
    "jak použít remover na řasy",
    "odstranění odrostlých prodloužených řas",
    "profesionální odstranění prodloužených řas",
    "odstranění prodloužených řas bez ztráty přírodních",
  ],
  excerpt: "Doplnění znamená odstranit správné řasy a přidat správné. Odstranění znamená remover na správné místo, správnou dobu čekání a jemné sesunutí. Dvanáct kroků pro obojí.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-mi-dam-mi-cho-khach-trong-studio"),
    alt: "Řasová stylistka s drdolem sedí u hlavy lehátka s pinzetou v ruce a pracuje na klientce, která leží pod smetanovou dekou ve studiu s fialovými sametovými závěsy",
  },
  takeaways: [
    "Dvě věci platí po celou dobu: klientka má zavřené oči a **umělá řasa se nikdy netrhá**.",
    "Při doplnění dejte jednorázovým mikroaplikátorem jen **kapku krémového removeru na spoj** řasy, kterou odstraňujete, nikdy na kůži víčka ani na kořínky.",
    "Pokud se umělá řasa nesesouvá, spoj ještě není měkký: přidejte trochu víc, počkejte déle a zkuste to znovu.",
    "Při odstranění celé sady naneste tenkou linku krému podél spojů, **počkejte dobu, kterou udává výrobce**, a pak jemně sjíždějte od základu ke špičce.",
    "Pokud klientka vykazuje známky reakce, doplnění nedělejte: celou sadu velmi jemně odstraňte a doporučte jí navštívit lékaře.",
  ],
  intro: [
    "Jak odstranit prodloužené řasy správně? Stojí to na třech věcech: dát remover přesně na správné místo, počkat dostatečně dlouho a nechat řasu sesunout se samu. Žádný krok nevyžaduje tahání. Doplnění řas využívá úplně stejné pohyby, jen místo celé sady odstraňujete jednotlivé odrostlé řasy a pak přidáváte nové.",
    "Tento článek vychází z lekce VaraaAi Academy „Doplnění a odstranění řas krok za krokem“ z kurzu Řasy. První část je sedm kroků doplnění klientky, která se vrací po několika týdnech; druhá část je pět kroků bezpečného odstranění celé sady. Podívejte se na video níže, abyste viděli, jak se drží kartáček a pinzety, a pak si každý krok přečtěte znovu.",
  ],
  sections: [
    {
      id: "pred-doplnenim-nebo-odstranenim-ras",
      title: "Před doplněním nebo odstraněním řas",
      blocks: [
        { p: "Obojí se dělá na linii řas plné lepidla, těsně u oka. Proto zůstávají od začátku do konce stejné dvě věci: klientka má zavřené oči a umělou řasu nikdy netrháte. Lepidlo drží umělou řasu na přírodní, takže tahem za umělou řasu vytáhnete i přírodní řasu z vlasového váčku." },
        { p: "Proč klientky potřebují doplnění po 2–3 týdnech a proč olej remover nenahradí, vysvětluje článek [jak často doplňovat řasy](lesson:mi-dam-thao-hieu-dung). Tento článek jde rovnou k rukám." },
        {
          table: {
            head: ["Co vidíte, když klientka přijde", "Co dělat"],
            rows: [
              ["Zdravé oči, řidší sada, pár odrostlých řas", "Doplnění: odstraňte, co je třeba odstranit, a přidejte nové řasy"],
              ["Zarudlé, svědivé nebo oteklé oči od minula nebo známky reakce teď", "Žádné doplnění. Celou sadu velmi jemně odstraňte a doporučte jí navštívit lékaře"],
              ["Sada je příliš zanedbaná, každá řasa je křivá", "Přestaňte, buďte ke klientce upřímní a navrhněte odstranit vše a začít novou sadu"],
            ],
          },
        },
        { note: "Druh removeru, množství i doba čekání se vždy řídí návodem výrobce. Pravidla pro kosmetické služby a přípravky se v jednotlivých zemích liší. Tento text je studijní pomůcka, ne osvědčení.", kind: "info", title: "Poznámka" },
      ],
    },
    {
      id: "jak-pouzit-remover-na-rasy-spravne-misto-spravne-mnozstvi-sp",
      title: "Jak použít remover na řasy: správné místo, správné množství, správná doba",
      blocks: [
        {
          table: {
            head: ["Úkon", "Kam se nanáší", "Kolik"],
            rows: [
              ["Odstranění jedné řasy při doplnění", "Přesně na spoj této řasy", "Malá kapka na špičce jednorázového mikroaplikátoru"],
              ["Odstranění celé sady", "Podél spojů, kousek od kořínků, od vnitřního koutku k vnějšímu", "Tenká linka; přebytek stéká k oku"],
            ],
          },
        },
        { p: "V obou případech zůstává remover jen na řasách. Nikdy se nedotkne kůže víčka ani slizniční hrany víčka. Při odstraňování jednotlivých řas při doplnění zůstává také mimo kořínky a mimo úhledné řasy vedle, takže ty zůstanou na místě." },
        { note: "Nespěchejte. Když sjedete dřív, než uplyne doba čekání výrobce a spoj ještě není měkký, vytrhnete přírodní řasu. Zatímco čekáte, zůstaňte u klientky; neodcházejte.", kind: "tip", title: "Počkejte celou dobu" },
      ],
    },
    {
      id: "caste-chyby-pri-doplneni-a-odstraneni-ras",
      title: "Časté chyby při doplnění a odstranění řas",
      blocks: [
        {
          table: {
            head: ["Chyba", "Výsledek", "Udělejte místo toho"],
            rows: [
              ["Sjíždění nebo sesouvání dřív, než je spoj měkký", "Přírodní řasa se vytáhne z vlasového váčku", "Přidejte trochu víc, počkejte déle, zkuste znovu"],
              ["Příliš mnoho removeru", "Stéká k oku", "Tenká linka, jen na řasách"],
              ["Zbytek removeru na přírodní řase po odstranění umělé", "Nová řasa se špatně spojí", "Setřete ho, než nasadíte novou"],
              ["Nasazení na dětskou řasu, která je ještě příliš krátká a jemná", "Dětská řasa nese víc, než unese", "Nechte ji na příští doplnění"],
              ["Delší nebo tlustší než minule, protože klientka chce dramatičtější vzhled", "Přírodní řasy jsou přetížené", "Umělá řasa vždy odpovídá tomu, co přírodní řasa unese"],
              ["Remover zůstal na řasách po úplném odstranění", "Může dráždit", "Důkladně umýt šamponem na řasy, opláchnout čistou vodou, osušit"],
            ],
          },
        },
      ],
    },
    {
      id: "co-delat-kdyz-klientku-pri-odstranovani-stipe",
      title: "Co dělat, když klientku při odstraňování štípe",
      blocks: [
        { p: "Než naneste jakýkoli remover, řekněte klientce jednu věc: pokud ji cokoli štípe nebo pálí, ať to ihned řekne. Remover se nesmí dostat do oka a štípání je znamení k zastavení. Nezrychlujte, abyste to dokončili, a nežádejte ji, aby otevřela oči a zkontrolovala to. Zastavte, setřete remover a postupujte podle lekce [Mimořádné události](lesson:xu-ly-su-co)." },
        { p: "Když se sada odstraňuje kvůli reakci, je kůže kolem očí citlivá. Pracujte velmi jemně a pomalu a nepřidávejte žádný přípravek, který není nutný. Potom jí doporučte navštívit lékaře a zapište to do jejího profilu. Příznaky alergie na lepidlo jsou v lekci [Alergie a chemické látky](lesson:di-ung-hoa-chat)." },
        { p: "Podložky pod oči jsou potřeba i při úplném odstranění. Tady navíc chrání kůži a spodní řasy před removerem, proto je nasazujte pečlivě." },
      ],
    },
    {
      id: "po-navsteve-uklid-zapis-a-objednani-doplneni",
      title: "Po návštěvě: úklid, zápis a objednání doplnění",
      blocks: [
        { p: "Použité vatové tyčinky, mikroaplikátory a podložky patří do koše s víkem. Pinzety se čistí a dezinfikují jako v lekci [Nástroje po každé klientce](lesson:ve-sinh-dung-cu)." },
        { img: { src: img("bo-do-dung-mot-lan-vao-thung-co-nap"), alt: "Ruka v černé rukavici vhazuje jednorázové věci do bílého koše s víkem na kamenném stole, v pozadí odpočívá klientka na lehátku", caption: "Jednorázové věci jdou po každé klientce rovnou do koše s víkem." } },
        { p: "Další doplnění objednejte, dokud je klientka ještě u vás, obvykle za 2–3 týdny. Pak do interních poznámek v [profilu klientky](lesson:khach-hang) ve VaraaAi zapište čtyři věci: jak řasy držely, kolik umělých řas jste odstranili, příčinu případných ztrát a co jste doporučili. Příště bude ten, kdo bude dělat doplnění, vědět, na co si dát pozor." },
        { note: "Před doplněním otevřete mapu řas v interních poznámkách klientky a po dokončení poznámky aktualizujte. Doplnění podle stejné mapy vypadá stejně rovnoměrně jako první sada.", kind: "tip", title: "Mapa řas je v profilu klientky" },
        { p: "Pokud salon přijímá rezervace přes VaraaAi, vytvořte [termín](lesson:lich-hen) doplnění rovnou u pultu a ve svých [službách](lesson:dich-vu) mějte „Doplnění řas“ a „Odstranění řas“ jako dvě samostatné položky, aby si klientky rezervovaly zákrok, který opravdu potřebují." },
      ],
    },
  ],
  howTo: {
    title: "Jak doplnit a odstranit prodloužené řasy krok za krokem",
    id: "jak-doplnit-a-odstranit-prodlouzene-rasy-krok-za-krokem",
    after: "pred-doplnenim-nebo-odstranenim-ras",
    lead: "Kroky 1 až 7 jsou doplnění. Kroky 8 až 12 odstraňují celou sadu.",
    supplies: [
      "Remover na řasy, použitý podle výrobce (lekce používá krém)",
      "Jednorázové mikroaplikátory a vatové tyčinky",
      "Šampon na řasy, měkký kartáček a čistá voda",
      "Podložky pod oči",
      "Rovné pinzety a pinzety na nasazování",
      "Umělé řasy a lepidlo odpovídající zaznamenané mapě klientky (pro doplnění)",
      "Jednorázové kartáčky na řasy",
    ],
    steps: [
      {
        name: "Doplnění: přivítání a pohled na oči",
        text: "Klientka sedí s otevřenýma očima. Zeptejte se, jestli měla po minulé návštěvě oči zarudlé, svědivé nebo oteklé, kolik řas jí vypadlo a jestli ji něco trápilo. Podívejte se na oči při dobrém světle. Jakýkoli příznak reakce znamená žádné doplnění: přejděte na úplné odstranění.",
        image: { src: img("nhin-mat-khach-duoi-anh-sang-truoc-khi-dam-mi"), alt: "Řasová stylistka v černých rukavicích drží lupu a prohlíží si otevřené oko sedící klientky pod jasnou kruhovou lampou ve studiu" },
      },
      {
        name: "Očistěte řasy a nasaďte podložky",
        text: "Klientka si lehne se zavřenýma očima. Umělé i přírodní řasy umyjte šamponem na řasy a měkkým kartáčkem, protože se po několika týdnech u kořínků nahromadil olej a prach. Opláchněte čistou vodou, důkladně osušte a pak nasaďte podložky, které zakrývají každou spodní řasu a nedotýkají se slizniční hrany víčka, jako v článku [příprava na prodloužení řas](lesson:mi-chuan-bi).",
      },
      {
        name: "Prohlédněte každou řasu",
        text: "Pročešte a pak lehce přejeďte rovnou pinzetou po linii řas a prohlédněte každou řasu zvlášť. Hledejte odrostlé umělé řasy, u kterých je spoj daleko od víčka nebo je řasa otočená do strany nebo trčí. Hledejte i slepené a uvolněné řasy. Ty se odstraní; úhledné zůstanou.",
        image: { src: img("kiem-tra-tung-soi-mi-noi-bang-nhip-thang"), alt: "Špička rovné pinzety v ruce v černé rukavici nadzvedává odrostlou umělou řasu trčící ve vnějším koutku zavřeného oka klientky" },
      },
      {
        name: "Dejte remover jen na spoj",
        text: "Vezměte trochu krémového removeru na špičku jednorázového mikroaplikátoru. Naneste ho jen na spoj řasy, kterou odstraňujete, nikdy na kůži víčka ani na kořínky. Počkejte dobu, kterou udává výrobce, aby spoj změkl.",
        image: { src: img("cham-kem-thao-vao-moi-keo-cua-mot-soi-mi"), alt: "Malý štěteček s vatovou špičkou v ruce v černé rukavici nanáší trochu růžového krémového removeru na jednu umělou řasu, klientka má zavřené oko nad bílou podložkou" },
      },
      {
        name: "Sesuňte umělou řasu, netrhejte",
        text: "Jedna pinzeta drží přírodní řasu v klidu, zatímco druhá umělou řasu jemně sesouvá ke špičce a dolů. Pokud se nesesouvá, spoj ještě není měkký: přidejte trochu víc, počkejte déle a zkuste to znovu. Pak z přírodní řasy setřete zbytek removeru, aby se nová umělá řasa dobře spojila.",
        image: { src: img("truot-soi-mi-noi-ra-bang-hai-nhip"), alt: "Dva páry pinzet v rukou v černých rukavicích, jedna drží přírodní řasu a druhá sesouvá umělou řasu pokrytou růžovým removerem ke špičce" },
      },
      {
        name: "Doplňte podle zaznamenané mapy",
        text: "Na přírodní řasy, které jste právě uvolnili, a na mladé řasy, které už dorostly, izolujte vždy jednu řasu a nasazujte jako v lekci [klasické](lesson:mi-classic) nebo [objemové](lesson:mi-volume) řasy, podle mapy v profilu klientky. Dětské řasy, které jsou ještě příliš krátké a jemné, nechte na příště. Nikdy nelepte delší nebo tlustší řasy než minule jen proto, že klientka chce dramatičtější vzhled.",
      },
      {
        name: "Zkontrolujte slepené řasy a dokončete",
        text: "Po každé zóně přejeďte pinzetou od základu ke špičce: každá řasa musí stát sama. Znovu pročešte, porovnejte obě oči a sundejte podložky, dokud má klientka oči ještě zavřené. Objednejte další doplnění a zapište návštěvu do jejího profilu.",
      },
      {
        name: "Odstranění: nasaďte podložky a instruujte klientku",
        text: "Podložky nasaďte pečlivě tak, aby zakrývaly každou spodní řasu; teď navíc chrání kůži a spodní řasy před removerem. Klientka má oči zavřené. Požádejte ji, aby ihned řekla, pokud ji cokoli štípe nebo pálí.",
      },
      {
        name: "Naneste tenkou linku krému podél spojů",
        text: "Mikroaplikátorem naneste tenkou linku krémového removeru podél spojů, kousek od kořínků, od vnitřního koutku k vnějšímu. Krém zůstává jen na řasách, mimo kůži víčka i slizniční hranu víčka, bez přebytku. Počkejte dobu výrobce a zůstaňte u klientky.",
        image: { src: img("boi-kem-thao-mi-doc-moi-keo"), alt: "Mikroaplikátor v ruce v černé rukavici vede tenkou linku růžového krémového removeru podél umělých řas klientky se zavřenýma očima a podložkou pod okem" },
      },
      {
        name: "Jemně sjíždějte od základu ke špičce",
        text: "Vatovou tyčinkou nebo čistým mikroaplikátorem jemně sjíždějte po řasách od základu ke špičce. Umělé řasy se sesunou a spadnou na podložku. Při každém tahu použijte čistou stranu nebo novou tyčinku. Pokud některé ještě drží, přidejte krém a počkejte; nikdy netrhejte.",
        image: { src: img("vuot-mi-noi-tu-chan-ra-ngon-bang-que-bong"), alt: "Vatová tyčinka v ruce v černé rukavici klouže po řasách klientky se zavřenýma očima, na bílé podložce leží několik odstraněných umělých řas" },
      },
      {
        name: "Smyjte remover",
        text: "Remover ponechaný na řasách může dráždit. Řasy důkladně umyjte šamponem na řasy, kartáčkem od základu ke špičce, pak opláchněte čistou vodou a osušte.",
        image: { src: img("rua-sach-kem-thao-mi-bang-bot-rua-mi"), alt: "Měkký kartáček s pěnou šamponu na řasy v ruce v černé rukavici čistí řasy klientky se zavřenýma očima, pod okem je stále bílá podložka" },
      },
      {
        name: "Zkontrolujte přírodní řasy a dejte pokyny po zákroku",
        text: "Zkontrolujte, jestli nezůstala nějaká umělá řasa nebo lepidlo a jestli nejsou někde zlomené nebo řídké řasy, a zeptejte se, jestli něco nešťípe nebo nepálí. Podložky jemně sundejte a nechte klientku pomalu otevřít oči. Dopředu jí řekněte, že přírodní řasy po odstranění často vypadají řidší, než si pamatuje, což je normální. Doporučte netřít si oči, nepoužívat přípravky s olejem a řasy jemně pročesávat.",
        image: { src: img("mi-that-sau-khi-thao-het-mi-noi"), alt: "Detail zavřeného oka po odstranění všech umělých řas, přírodní řasy krátké a jemné, na bílé podložce leží pár odstraněných umělých řas" },
      },
    ],
  },
  faq: [
    {
      q: "Čím se odstraňují prodloužené řasy?",
      a: "Profesionálním removerem na řasy; lekce používá krém, protože zůstává tam, kam ho dáte. Remover změkčí lepidlo a umělé řasy se pak sesunou z přírodních. Druh přípravku, množství i doba čekání se vždy řídí návodem výrobce.",
    },
    {
      q: "Jak dlouho nechat remover na řasách působit, než se řasy odstraní?",
      a: "Přesně tak dlouho, jak říká výrobce přípravku, což se u každého výrobku liší. Když sjedete, dokud spoj není měkký, vytrhnete přírodní řasu. Pokud se řasa stále nesesouvá, přidejte trochu víc removeru, počkejte déle a zkuste to znovu.",
    },
    {
      q: "Odstraňují se při doplnění všechny staré umělé řasy?",
      a: "Ne. Při doplnění stylistka odstraní jen odrostlé řasy, slepené a uvolněné, s kapkou removeru na spoj každé z nich. Úhledné řasy, které jsou stále blízko víčka, zůstanou. Celá sada se sundává, jen když je příliš zanedbaná nebo když klientka reaguje.",
    },
    {
      q: "Co dělat, když se umělá řasa nesesouvá?",
      a: "Znamená to, že spoj ještě není měkký. Přidejte trochu víc removeru, počkejte déle a zkuste to znovu. Netahejte silněji, protože tahem teď vytáhnete přírodní řasu z vlasového váčku.",
    },
    {
      q: "Co dělat, když klientku při odstraňování řas štípou oči?",
      a: "Ihned přestaňte, setřete remover a postupujte podle lekce Mimořádné události. Remover se nesmí dostat do oka, proto má klientka po celou dobu odstraňování zavřené oči a předem se jí řekne, aby ihned oznámila, pokud ji něco štípe nebo pálí.",
    },
    {
      q: "Proč se při úplném odstranění řas používají podložky pod oči?",
      a: "Podložky zakrývají spodní řasy a kůži pod okem a chrání kůži, spodní řasy i oko před removerem. Umělé řasy, které se sesunou, také přistanou na podložce, ne na obličeji klientky.",
    },
  ],
  related: ["mi-dam-thao-hieu-dung", "mi-classic", "mi-chuan-bi", "xu-ly-su-co"],
};

export default article;

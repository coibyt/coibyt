import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-volume/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-udelat-objemove-rasy",
  lesson: "mi-volume",
  category: "lash",
  title: "Jak udělat objemové řasy: 10 kroků, jak vyrobit vějířky ručně a nalepit je na přírodní řasu",
  metaTitle: "Jak udělat objemové řasy: 10 kroků, výroba vějířků",
  metaDescription:
    "Objemové řasy s ručně vyrobenými vějířky: odebrání řas z pásku, rozevření vějířku, kontrola, lepidlo jen na spodek a lepení 0,5–1 mm od víčka. Krok za krokem.",
  keyword: "jak udělat objemové řasy",
  keywords: [
    "jak vyrobit vějířky na objemové řasy",
    "ručně dělané vějířky",
    "objemové řasy krok za krokem",
    "objemové řasy pro začátečníky",
    "kolik lepidla na vějířky",
    "objemová pinzeta",
    "naučit se objemové řasy",
  ],
  excerpt: "Deset kroků objemové sady s ručně vyrobenými vějířky: odebrání, rozevření, kontrola, lepidlo, lepení a kontrola slepených řas, plus vějířky, které patří do koše.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-volume-cho-khach-trong-studio"),
    alt: "Stylistka řas v krémovém topu se sklání nad klientkou, která leží pod dekou na lehátku, vedle nich stojí malý odkládací stolek se zlatým lemem s tácem s nástroji",
  },
  takeaways: [
    "Tři věci platí pro celou sadu: oči klientky zůstávají zavřené, **každý vějířek patří na právě jednu přírodní řasu** a lepidlo se nikdy nedotkne kůže.",
    "Výroba vějířku: lehce uchopte několik řas blízko konečků, posuňte pinzetu ke spodku, aby se rozevřely, a potom **pinzetu u spodku zavřete**, aby byl spodek malý a úhledný.",
    "Každý vějířek zkontrolujte před lepidlem. Šikmý vějířek, široký spodek, řasy slepené po dvou nebo velká kulička lepidla: vyhoďte ho a udělejte nový.",
    "Dotkněte se **spodkem vějířku okraje kapky lepidla**; spodek obepíná přírodní řasu asi 0,5–1 mm od víčka.",
    "Střídejte zóny a po každé zóně projeďte pinzetou a podívejte se na řasy z několika úhlů, zda nejsou slepené.",
  ],
  intro: [
    "Jak udělat objemové řasy? Od klasiky se liší přesně v jedné fázi: než cokoli nalepíte, vyrobíte vějířek. Z pásku se odebere několik velmi jemných řas, jedním posunem pinzety se rozevřou, u spodku se zavřou a teprve potom přijde lepidlo a přírodní řasa. Zbytek, od izolace po kontrolu slepených řas, jsou pohyby, které už znáte z klasiky.",
    "Článek vychází z lekce VaraaAi Academy „Objemové řasy: výroba vějířků krok za krokem“ z kurzu Řasy. Pusťte si video k lekci níže, abyste viděli, jak se pinzeta pohybuje, potom si přečtěte každý krok a trénujte výrobu vějířků na paletce, dokud nebudou vaše ruce stálé, a teprve pak pracujte na klientkách.",
  ],
  sections: [
    {
      id: "pred-objemovou-sadou-tri-veci-ktere-plati-vzdy",
      title: "Před objemovou sadou: tři věci, které platí vždy",
      blocks: [
        { p: "Každá objemová sada stojí na třech věcech, které se nikdy nemění:" },
        {
          ul: [
            "Oči klientky zůstávají zavřené od začátku do konce.",
            "Každý vějířek patří na právě jednu přírodní řasu.",
            "Lepidlo se nikdy nedotkne kůže.",
          ],
        },
        { p: "Příprava je stejná jako v praktickém článku [jak na klasické prodloužení řas](lesson:mi-classic): konzultace a otázky na alergie, pohodlná poloha, očištění, podložky pod oči a pročesání. Pokud tyto pohyby ještě nemáte zažité, vraťte se před nácvikem objemu ke klasice." },
        { p: "Proč musí být objemové řasy tak jemné a která klientka dostane 2D nebo 5D, vysvětluje teoretický článek [Co jsou objemové řasy](lesson:mi-volume-hieu-dung). Tento článek je jen o rukou." },
      ],
    },
    {
      id: "rucne-vyrobene-objemove-vejirky-ktere-nechat-ktere-vyhodit",
      title: "Ručně vyrobené objemové vějířky: které nechat, které vyhodit",
      blocks: [
        { p: "Jak široce se vějířek rozevře, mění pocit z celé sady. Úzký vějířek dává ostřejší vzhled, široký plnější a měkčí. Hranicí je sousední řasa: příliš široce rozevřený vějířek se jí dotkne." },
        {
          table: {
            head: ["Co vidíte", "Proč je to problém", "Co dělat"],
            rows: [
              ["Šikmý vějířek, široký spodek, řasy slepené po dvou", "Vějířek je těžký a snadno zachytí sousední přírodní řasu", "Vyhoďte ho a udělejte nový dřív, než vezmete lepidlo"],
              ["Velká kulička lepidla na spodku", "Lepidlo vyšplhá mezi řasy a vějířek se slepí", "Vyhoďte takový vějířek bez lítosti"],
              ["Vějířek je nalepený, ale křivě, obráceně nebo zkroucený", "Neobepíná přírodní řasu", "Hned ho odstraňte, než lepidlo chytí, a udělejte nový vějířek; nikdy se ho nesnažte opravovat, když lepidlo zaschlo"],
              ["Kapka lepidla na kameni zhoustla", "Staré lepidlo drží špatně", "Kapku měňte často, jak doporučuje výrobce lepidla"],
            ],
          },
        },
        { note: "Předělat vějířek trvá pár vteřin. Nalepit špatný vějířek na oko klientky stojí mnohem víc. Cvičte výrobu vějířků na paletce každý den, dokud nebudou rovnoměrné, a teprve potom myslete na rychlost.", kind: "tip", title: "Nejdřív trénujte na paletce" },
      ],
    },
    {
      id: "vzdalenost-od-vicka-a-delka-zonu-po-zone",
      title: "Vzdálenost od víčka a délka zónu po zóně",
      blocks: [
        { p: "Spodek vějířku sedí asi **0,5–1 mm** od kůže víčka a nikdy se jí nedotýká. Lepidlo na kůži způsobuje škrábání, svědění, někdy podráždění a při růstu tahá za řasu. Při příliš velké vzdálenosti je vějířek volný a brzy vypadne." },
        { p: "Pokud jde o délku, vnitřní koutek je nejkratší a řasy jsou směrem k vnějšímu koutku postupně delší. Počet řas ve vějířku se mění také podle zóny:" },
        {
          table: {
            head: ["Zóna", "Přírodní řasy tam", "Vhodný vějířek"],
            rows: [
              ["Vnitřní koutek", "Krátké a slabé", "Méně řas, krátký a lehký"],
              ["Střed a vnější koutek", "Obvykle silnější", "Unesou víc řas, vždy v mezích toho, co každá řasa unese"],
            ],
          },
        },
        { p: "Výběr stylu pro každý tvar očí je tématem článku o [lash mappingu](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "kontrola-slepenych-ras-u-objemove-sady",
      title: "Kontrola slepených řas u objemové sady",
      blocks: [
        { p: "Vějířek je širší než klasické prodloužení, takže stačí jediná sousední přírodní řasa ponechaná blízko a lepidlo ji zachytí. Prevence začíná u izolace: oddělujte čistě, aby přírodní řasa stála úplně sama." },
        { p: "Po každé zóně lehce projeďte rovnou pinzetou řasami od kořínků ke špičkám. Každý vějířek musí stát na své přírodní řase. Pokud najdete slepenou řasu, hned ji velmi jemně oddělte. Podívejte se na řasy také shora a z boku, protože některé slepené řasy je vidět jen pod určitým úhlem." },
      ],
    },
    {
      id: "pece-a-uklid-po-objemove-sade",
      title: "Péče a úklid po objemové sadě",
      blocks: [
        { p: "Péče o klientku s objemem je stejná jako u klasiky:" },
        {
          ul: [
            "Řasy držte v suchu tak dlouho, jak doporučuje výrobce lepidla.",
            "Žádné přípravky na olejové bázi u kořínků řas.",
            "Každý den řasy pročesávejte.",
            "Netřít.",
            "Na doplnění přijít za 2–3 týdny.",
          ],
        },
        { p: "Po odchodu klientky patří použité kartáčky, tyčinky a podložky do uzavřeného koše. Pinzety se po každé klientce čistí a dezinfikují podle postupu v článku [Nástroje po každé klientce](lesson:ve-sinh-dung-cu)." },
        { img: { src: img("lam-sach-nhip-noi-mi-sau-moi-khach"), alt: "Ruka v černé rukavici vkládá dvě pinzety do skleněné nádoby s roztokem na kamenném povrchu, vedle stojí uzavřený koš s použitými kartáčky na řasy", caption: "Po každé klientce: jednorázové pomůcky do uzavřeného koše, pinzety k vyčištění a dezinfekci." } },
      ],
    },
    {
      id: "prvni-objemove-sady-zaberou-cas-objednavejte-realisticky",
      title: "První objemové sady zaberou čas: objednávejte realisticky",
      blocks: [
        { p: "Na začátku trvá objemová sada velmi dlouho, mnohem déle než klasika. To je normální. S každou sadou jsou vaše ruce rovnoměrnější a rychlejší." },
        { p: "Kalendář salonu by měl toto skutečné tempo odrážet. Ve VaraaAi nastavte délku objemové [služby](lesson:dich-vu) podle skutečné rychlosti každé stylistky, aby kalendář nepřetékal, a doplnění zapište do [kalendáře](lesson:lich-hen), dokud je klientka ještě v salonu. Počet řas a délky použité v každé zóně můžete zapsat do [profilu klientky](lesson:khach-hang), aby další sada odpovídala." },
        { note: "Vzdálenosti, tloušťky a počty řas ve vějířku jsou zde obecné odborné rady; vždy se řiďte tabulkou výrobce řas a pokyny výrobce lepidla k vlhkosti, teplotě a době, po kterou musí zůstat řasy v suchu. Pravidla pro kosmetické služby a produkty se v jednotlivých zemích liší. Tento článek je školicí pomůcka, ne povolení.", kind: "info", title: "Poznámka" },
      ],
    },
  ],
  howTo: {
    title: "Jak udělat objemové řasy s ručně vyrobenými vějířky krok za krokem",
    id: "jak-udelat-objemove-rasy-s-rucne-vyrobenymi-vejirky-krok-za",
    after: "pred-objemovou-sadou-tri-veci-ktere-plati-vzdy",
    lead: "Deset kroků v pořadí z videa k lekci. Kroky tři až šest jsou to, čím se objem liší: výroba vějířku a odebrání lepidla.",
    supplies: [
      "Paletky s objemovými řasami, velmi jemnými, seřazené podle délky",
      "Lepidlo na řasy a jadeitový kámen na kapku",
      "Rovná pinzeta na oddělování",
      "Dlouhé zahnuté objemové pinzety na výrobu a lepení vějířků",
      "Podložky pod oči a pomůcky na čištění řas jako v lekci klasiky",
      "Jednorázové kartáčky na řasy a malé vatové tyčinky",
    ],
    steps: [
      {
        name: "Příprava jako u klasiky",
        text: "Konzultace a otázky na alergie, pohodlná poloha, očištění, podložky pod oči a pročesání. Při pročesávání si pozorně prohlédněte přírodní řasy v každé zóně a rozhodněte se, kolik řas bude v kterém vějířku: silné řasy unesou víc, slabé méně a lehčí.",
        image: { src: img("chai-mi-va-quan-sat-mi-that-tung-vung"), alt: "Ruka v černé rukavici pročesává přírodní řasy klientky jednorázovým kartáčkem na řasy, oči klientky jsou zavřené a pod okem má bílou podložku" },
      },
      {
        name: "Připravte si pracoviště",
        text: "Připravte objemové paletky seřazené podle délky, jadeitový kámen s čerstvou kapkou lepidla, rovnou pinzetu, objemovou pinzetu a jednorázové kartáčky a tyčinky. Lahvičku s lepidlem po odebrání hned zavřete.",
        image: { src: img("dung-cu-noi-mi-volume-tren-khay"), alt: "Bílý kamenný tác se zlatým lemem s pásky objemových řas seřazenými podle délky, jadeitovým kamenem s kapkou lepidla, dvěma pinzetami, černou lahvičkou lepidla a kelímkem s kartáčky na řasy" },
      },
      {
        name: "Odeberte z pásku několik řas",
        text: "Položte špičky objemové pinzety přes několik řas na pásku, blízko jejich konečků. Vezměte tolik řas, kolik chcete mít ve vějířku; když se učíte, počítejte je. Uchopte je tak lehce, jako byste drželi nit, a pracujte od kraje pásku, aby zbývající řasy zůstaly úhledné.",
        image: { src: img("lay-vai-soi-mi-volume-tren-dai-bang-nhip"), alt: "Ruka v černé rukavici spouští objemovou pinzetu na pásek jemných řas na světle růžové paletce a uchopuje několik řas blízko jejich konečků" },
      },
      {
        name: "Posunutím pinzety rozevřete vějířek",
        text: "S tímto lehkým stiskem pomalu posouvejte pinzetu ke spodku řas a ony se samy rozevřou. Někteří stylisté pinzetou místo toho otáčejí nebo ji naklánějí; obojí je v pořádku. Nakonec pinzetu u spodku zavřete, aby byl velmi malý a úhledný, a vějířek zvedněte z pásku. Nerozevírejte ho příliš široce.",
        image: { src: img("truot-nhip-mo-fan-mi-volume"), alt: "Objemová pinzeta zvedá z pásku na světle růžové paletce několik jemných řas, které se rozbíhají do tvaru vějířku z místa uchopeného u spodku" },
      },
      {
        name: "Zkontrolujte vějířek před lepidlem",
        text: "Podívejte se na tři věci: je spodek malý a zavřený, jsou řasy rozevřené rovnoměrně a souměrně, je počet řas správný? Šikmý vějířek, široký spodek nebo dvě slepené řasy patří do koše a vyrobíte jiný.",
      },
      {
        name: "Dotkněte se spodkem okraje kapky lepidla",
        text: "Okraje kapky lepidla se dotkne jen spodek vějířku, velmi lehce, a potom ho vytáhněte. Nenamáčejte hluboko a nenechte lepidlo vyšplhat mezi řasy. Tenká vrstva, jen tolik, kolik je třeba. Vějířek, který nabere velkou kuličku lepidla, se vyhodí a udělá se znovu.",
        image: { src: img("cham-chan-fan-vao-giot-keo-noi-mi"), alt: "Objemová pinzeta drží rovnoměrně rozevřený vějířek, jehož spodek se lehce dotýká černé kapky lepidla na jadeitovém kameni drženém v ruce v rukavici" },
      },
      {
        name: "Oddělte právě jednu přírodní řasu",
        text: "Držte rovnou pinzetu v nedominantní ruce a oddělte jednu přírodní řasu jako u klasiky. Oddělujte čistě: vějířek je široký, takže jedna sousední řasa ponechaná blízko se do lepidla chytí.",
      },
      {
        name: "Nalepte vějířek tak, aby obepínal řasu",
        text: "Přiložte spodek vějířku na oddělenou přírodní řasu tak, aby ji obepínal, ve směru růstu, asi 0,5–1 mm od kůže víčka. Lehce přitlačte podél řasy, chvíli držte, aby lepidlo chytilo, a pak pusťte. Vějířek musí sedět rovnoměrně, ne obráceně ani zkroucený; je-li křivý, hned ho odstraňte, dokud lepidlo neztuhlo.",
        image: { src: img("gan-fan-volume-len-mot-soi-mi-that"), alt: "Dvě ruce v černých rukavicích se dvěma pinzetami: rovná pinzeta odděluje řasy klientky, objemová pinzeta spouští vějířek na oddělenou přírodní řasu" },
      },
      {
        name: "Střídejte zóny a kontrolujte slepené řasy",
        text: "Nelepte vějířky na řasy, které sedí těsně vedle sebe, jednu po druhé. Nalepte jeden ve vnějším koutku, potom uprostřed, potom ve vnitřním koutku a vraťte se zpět, aby lepidlo předchozího vějířku mělo čas zatuhnout. Po každé zóně projeďte rovnou pinzetou od kořínků ke špičkám a slepenou řasu hned oddělte.",
      },
      {
        name: "Dokončení, pokyny k péči a úklid",
        text: "Řasy znovu pročešte a porovnejte obě oči, aby se shodovaly. Velmi jemně sundejte podložky, dokud má klientka ještě zavřené oči, a nechte ji pomalu otevřít oči; pokud ji oči pálí nebo slzí, nechte je zavřené a chvilku si odpočine. Předejte pokyny k péči, domluvte doplnění za 2–3 týdny, potom vyhoďte jednorázové pomůcky a vydezinfikujte pinzety.",
        image: { src: img("go-mieng-lot-sau-khi-noi-mi"), alt: "Konec prstu v černé rukavici jemně nadzvedává vnější okraj bílé podložky pod okem klientky, oko je stále zavřené a hotová sada řas je na místě" },
      },
    ],
  },
  faq: [
    {
      q: "Jak se ručně vyrábějí objemové vějířky?",
      a: "Položte špičky objemové pinzety přes několik řas na pásku, blízko konečků, a uchopte je velmi lehce. Pomalu posouvejte pinzetu ke spodku, aby se řasy rozevřely, potom pinzetu u spodku zavřete, aby byl spodek malý a úhledný, a vějířek zvedněte. Někteří stylisté pinzetou otáčejí nebo ji naklánějí; funguje jakákoli metoda, pokud se spodek zavře.",
    },
    {
      q: "Kolik lepidla se používá na objemový vějířek?",
      a: "Okraje kapky lepidla se dotkne jen spodek vějířku a potom se jemně vytáhne, bez hlubokého namáčení. Lepidlo, které vyšplhá mezi řasy, vějířek zatíží, slepí ho a způsobí slepené řasy. Vějířek s velkou kuličkou lepidla se vyhodí a udělá znovu.",
    },
    {
      q: "Jak daleko od víčka se má objemový vějířek lepit?",
      a: "Asi 0,5–1 mm a nikdy se nesmí dotýkat kůže. Lepidlo na kůži způsobuje škrábání, svědění, někdy podráždění a při růstu tahá za řasu. Při příliš velké vzdálenosti je vějířek volný a brzy vypadne.",
    },
    {
      q: "Co dělat, když objemový vějířek sedí křivě?",
      a: "Hned ho odstraňte, než lepidlo chytí, a udělejte nový vějířek. Nikdy se ho nesnažte narovnat, když lepidlo zaschlo. Vějířek, který sedí křivě nebo obepíná dvě přírodní řasy, je tahá a způsobuje, že předčasně vypadnou.",
    },
    {
      q: "Jak dlouho trvá objemová sada řas?",
      a: "První objemové sady trvají velmi dlouho, mnohem déle než klasika, protože každý vějířek se před lepením vyrobí a zkontroluje. Rychlost přibývá sadu po sadě, jak jsou vějířky rovnoměrnější. Salon by měl nastavit délku služby podle skutečného tempa každé stylistky.",
    },
    {
      q: "Kde má začít začátečník s objemovými řasami?",
      a: "Nejdřív s klasikou, protože příprava, izolace a kontrola slepených řas jsou u objemu úplně stejné. Potom každý den trénujte výrobu vějířků na paletce, dokud nebudou stálé, a teprve pak myslete na rychlost a práci na klientkách.",
    },
  ],
  related: ["mi-volume-hieu-dung", "mi-classic", "mi-hybrid", "mi-mega-wispy"],
};

export default article;

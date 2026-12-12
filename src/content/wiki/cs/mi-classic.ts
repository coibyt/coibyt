import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-classic/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "klasicke-prodlouzeni-ras-postup",
  lesson: "mi-classic",
  category: "lash",
  title: "Klasické prodloužení řas: postup ve 12 krocích od konzultace po péči po zákroku",
  metaTitle: "Klasické prodloužení řas: postup ve 12 krocích",
  metaDescription:
    "Klasické prodloužení řas krok za krokem: konzultace, čištění, gelové podložky, izolace jedné řasy, namáčení v lepidle, 0,5–1 mm od víčka, slepené řasy a péče.",
  keyword: "klasické prodloužení řas postup",
  keywords: ["kroky klasického prodloužení řas", "technika 1:1 prodloužení řas", "jak daleko od víčka nalepit prodloužené řasy", "kolik lepidla na prodloužení řas", "prodloužení řas pro začátečnice", "jak dlouho trvá klasické prodloužení řas", "péče o prodloužené řasy"],
  excerpt: "Jedna řasa na každou přírodní řasu. Tento článek prochází dvanáct kroků klasické sady, s odstupem od víčka, množstvím lepidla a péčí po zákroku, kterou musí slyšet každá klientka.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-classic-cho-khach-tai-studio"),
    alt: "Řasová stylistka ve smetanovém topu a černých rukavicích nasazuje řasy klientce, která leží na lehátku v elegantním řasovém studiu",
  },
  takeaways: [
    "Klasické prodloužení řas je **1:1**: jedna umělá řasa nalepená na jednu izolovanou přírodní řasu.",
    "Tři věci platí po celou dobu: klientka má zavřené oči, izolujete přesně jednu řasu a **lepidlo se nikdy nedotkne kůže**.",
    "Základ řasy sedí asi **0,5–1 mm** od víčka; do lepidla namáčejte jen 1–2 mm základu.",
    "Střídejte zóny, aby lepidlo mohlo zaschnout, a po každé zóně přejeďte pinzetou, abyste zkontrolovali slepené řasy.",
    "Celá klasická sada obvykle trvá asi 1,5–2 hodiny; klientka se vrací na doplnění po 2–3 týdnech.",
  ],
  intro: [
    "Postup na klasické prodloužení řas je první věc, kterou se musí každá řasová stylistka pořádně naučit, protože na stejných pohybech stojí každá další technika, včetně objemových a hybridních řas: izolovat, namočit, nasadit, zkontrolovat. Klasika znamená 1:1, každá přírodní řasa nese jednu umělou.",
    "Tento článek vychází z lekce VaraaAi Academy „Klasické řasy: praktický postup krok za krokem“ z kurzu Řasy. Nejdřív si jednou pusťte video lekce, abyste viděli, jak se drží pinzety, pak si přečtěte kroky a než začnete pracovat na klientkách, trénujte na cvičné hlavě.",
  ],
  sections: [
    {
      id: "co-je-klasicke-prodlouzeni-ras",
      title: "Co je klasické prodloužení řas",
      blocks: [
        { p: "Klasické prodloužení řas znamená nalepit **jednu umělou řasu na jednu přírodní řasu**, proto se technice říká také 1:1. Výsledkem je delší a výraznější linie řas, která stále vypadá přirozeně, každá řasa zvlášť, jako velmi dobře nanesená řasenka." },
        { p: "Protože každá přírodní řasa nese jen jednu umělou, plnost sady závisí na tom, kolik přírodních řas klientka má. Když řasy pročesáváte, díváte se, které jsou silné a dlouhé a které mladé, krátké a jemné, a pak vybíráte délku a tloušťku pro každou zónu. Dětská řasa neunese dlouhou, těžkou umělou řasu." },
        { img: { src: img("bo-mi-classic-hoan-thien-tu-nhien"), alt: "Detail obličeje blond klientky s hotovou klasickou sadou, řasy jsou oddělené a přirozeně dlouhé", caption: "Hotová klasická sada: jemná, oddělené řasy, přirozený vzhled." } },
      ],
    },
    {
      id: "nez-zacnete-konzultace-a-kdy-nepracovat",
      title: "Než začnete: konzultace a kdy nepracovat",
      blocks: [
        { p: "Konzultace probíhá, dokud má klientka oči ještě otevřené, a poté, co jste si umyli ruce. Na co se ptát:" },
        {
          ul: [
            "Má alergie a reagovala někdy na lepidlo na řasy?",
            "Jsou její oči právě teď zarudlé nebo svědí, má oční onemocnění nebo nedávno podstoupila operaci oka?",
            "Nosí kontaktní čočky? Pokud ano, požádejte ji, ať je nejdřív vyndá.",
            "Chce přirozený vzhled, nebo něco plnějšího?",
          ],
        },
        { p: "Pokud oči nejsou zdravé, nepracujte. Nejde o to přijít o klientku, ale o to nezhoršit zanícené oko. Lekce [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam) tyto případy probírá podrobně." },
        { img: { src: img("tu-van-khach-truoc-khi-noi-mi"), alt: "Řasová stylistka sedí čelem ke klientce na smetanovém gauči a při konzultaci si píše poznámky do desky s podložkou", caption: "Konzultujte, dokud má klientka oči otevřené: alergie, zdraví očí, vzhled, který chce." } },
      ],
    },
    {
      id: "mnozstvi-lepidla-a-poloha-dve-cisla-ktera-musite-znat-nazpam",
      title: "Množství lepidla a poloha: dvě čísla, která musíte znát nazpaměť",
      blocks: [
        {
          table: {
            head: ["Úkon", "Hodnota", "Proč"],
            rows: [
              ["Namáčení základu řasy v lepidle", "Asi 1–2 mm", "Právě tolik lepidla, tenká a rovnoměrná vrstva; víc vytvoří kuličku u základu a způsobí slepené řasy"],
              ["Základ řasy od víčka", "Asi 0,5–1 mm", "Lepidlo se nesmí dotknout kůže; řasa na kůži drásá a dráždí"],
            ],
          },
        },
        { p: "Umělá řasa leží podél přírodní řasy ve stejném směru a jemně se přitlačí, aby dobře seděla. Chvíli ji podržte, aby lepidlo chytilo, nejdřív pusťte pinzetu, kterou nasazujete, a izolační pinzetu až nakonec." },
        { note: "Nelepte řasy, které sedí těsně vedle sebe, jednu po druhé. Nalepte jednu ve vnějším koutku, jednu uprostřed, jednu ve vnitřním koutku a pak se vraťte. Lepidlo na předchozí řase má čas zaschnout a sousední řasy se nespojí. Mnoho stylistek také střídá oči, aby si každá strana odpočinula.", kind: "tip", title: "Z praxe" },
      ],
    },
    {
      id: "slepene-rasy-chyba-kterou-je-treba-zachytit-u-lehatka",
      title: "Slepené řasy: chyba, kterou je třeba zachytit u lehátka",
      blocks: [
        { p: "Slepená řasa je, když lepidlo spojí dvě přírodní řasy nebo když umělá řasa zachytí sousední. Každá přírodní řasa roste vlastním tempem, takže dvě slepené řasy se při růstu tahají. Klientka cítí něco drásavého a přírodní řasa se vytahuje." },
        { p: "Jak zkontrolovat: po každé zóně lehce přejeďte rovnou pinzetou řasami od kořínků ke špičkám. Každá řasa musí stát sama. Pokud jsou dvě slepené, oddělte je ihned, velmi jemně, dokud lepidlo úplně neztvrdlo." },
        { p: "Obvyklou příčinou je neúplná izolace nebo příliš mnoho lepidla. Stačí jedna řasa navíc zachycená při izolaci a lepidlo obě spojí." },
      ],
    },
    {
      id: "vyber-delky-po-zonach",
      title: "Výběr délky po zónách",
      blocks: [
        { p: "Základní pravidlo: nejkratší ve vnitřním koutku, pak postupně delší směrem ke středu a k vnějšímu koutku, pro jemný, přirozený tvar oka. Ve vnitřním koutku jsou přírodní řasy krátké a jemné, proto vybírejte krátké a lehké umělé řasy." },
        { p: "Výběr stylu podle tvaru oka je samostatné téma, které probírá článek [mapování řas](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "pece-o-prodlouzene-rasy-co-rict-klientce",
      title: "Péče o prodloužené řasy: co říct klientce",
      blocks: [
        {
          ul: [
            "Žádná voda, žádná pára a žádné plavání tak dlouho, jak doporučuje výrobce lepidla, obvykle 24 až 48 hodin.",
            "Žádné přípravky na olejové bázi u kořínků řas, protože olej lepidlo oslabuje.",
            "Řasy každý den jemně pročesávejte čistým kartáčkem.",
            "Žádné tření, tahání ani kleštičky na řasy.",
            "Na doplnění přijďte po 2–3 týdnech.",
          ],
        },
        { img: { src: img("chai-mi-noi-moi-ngay-tai-nha"), alt: "Klientka ve smetanovém hedvábném županu češe své prodloužené řasy čistým kartáčkem před zrcadlem", caption: "Každodenní pročesávání čistým kartáčkem drží řasy rovnoměrně ležet." } },
        { p: "Doplnění objednejte dřív, než klientka odejde. Pokud váš salon používá VaraaAi, můžete jí [termín](lesson:lich-hen) zarezervovat přímo u pultu a nechat systém poslat připomenutí; pokyny k péči jí můžete poslat znovu ve [zprávě](lesson:tin-nhan-ai)." },
        { p: "Po odchodu klientky: použité kartáčky na řasy, vatové tyčinky a podložky patří do koše s víkem. Pinzety se čistí a dezinfikují po každé klientce, jako v lekci [Nástroje po každé klientce](lesson:ve-sinh-dung-cu). Lehátko a pracovní stůl se otřou." },
      ],
    },
  ],
  howTo: {
    title: "Klasické prodloužení řas krok za krokem",
    id: "klasicke-prodlouzeni-ras-krok-za-krokem",
    after: "nez-zacnete-konzultace-a-kdy-nepracovat",
    lead: "Dvanáct kroků v pořadí videa lekce. Prvních pět je příprava a pečlivá příprava je to, co dělá nasazování rychlým.",
    supplies: [
      "Tácky s klasickými řasami, seřazené podle délky",
      "Lepidlo na řasy a nefritový kámen nebo kroužek na lepidlo",
      "Rovná pinzeta na izolaci, zahnutá pinzeta na nasazování",
      "Čistič na řasy a měkký kartáček",
      "Gelové podložky pod oči a lékařská papírová páska",
      "Jednorázové kartáčky na řasy a malé vatové tyčinky",
    ],
    steps: [
      {
        name: "Konzultace",
        text: "Umyjte si ruce a promluvte si s klientkou, dokud má oči otevřené: alergie, případná dřívější reakce na lepidlo, zdraví očí, kontaktní čočky, vzhled, který chce. Pokud je s očima klientky problém, nepracujte.",
      },
      {
        name: "Zajistěte klientce opravdu pohodlí",
        text: "Polštářek pod krk, lehká deka, případně malý polštář pod kolena. Celá klasická sada obvykle trvá hodinu a půl až dvě hodiny a klientka celou dobu leží nehybně se zavřenýma očima. Čím je uvolněnější, tím méně se jí oči hýbou.",
      },
      {
        name: "Očistěte přírodní řasy",
        text: "Olej, krém nebo oční stíny zbylé na řasách pojení oslabují. Se zavřenýma očima klientky jemně protáhněte řasami čistič měkkým kartáčkem od kořínků ke špičkám. Opláchněte čistou vodou a důkladně osušte malým větrákem, nebo je nechte oschnout na vzduchu.",
        image: { src: img("lam-sach-mi-that-bang-bot-rua-mi"), alt: "Měkký kartáček s pěnou čističe na řasy jemně klouže po řasách klientky se zavřenýma očima" },
      },
      {
        name: "Nasaďte gelové podložky pod oči",
        text: "Podložka zakrývá každou spodní řasu, aby se žádná nepřilepila k horním řasám. Její horní okraj sedí těsně pod linií spodních řas a nedotýká se slizniční hrany víčka ani oka; pokud ano, klientka cítí drásání a štípání a po zákroku má zarudlé oči. Na každou spodní řasu, která ještě čouhá, použijte malý kousek lékařské papírové pásky.",
        image: { src: img("dan-mieng-lot-gel-duoi-mat"), alt: "Bílá půlměsícová gelová podložka umístěná pod zavřeným okem klientky, úplně zakrývá spodní řasy" },
      },
      {
        name: "Pročešte a prohlédněte řasy",
        text: "Pročešte jednorázovým kartáčkem, aby se řasy oddělily a ležely rovnoměrně. Podívejte se, které řasy jsou silné a dlouhé a které mladé, krátké a jemné, abyste vybrali délku a tloušťku pro každou zónu.",
      },
      {
        name: "Připravte si pracoviště",
        text: "Tácky s řasami seřazenými podle délky, nefritový kámen nebo kroužek s čerstvou kapkou, rovná a zahnutá pinzeta, jednorázové kartáčky a vatové tyčinky. Lahvičku s lepidlem hned po odebrání zavřete a kapku držte dál od obličeje klientky.",
        image: { src: img("dung-cu-noi-mi-classic"), alt: "Bílý kamenný tácek se zlatým lemem, na něm lahvička s lepidlem na řasy, pásky s řasami seřazené podle délky, nefritový kámen s kapkou lepidla, dvě pinzety a kartáček na řasy" },
      },
      {
        name: "Izolujte přesně jednu přírodní řasu",
        text: "Rovnou pinzetu držte v nedominantní ruce, zasuňte ji mezi řasy, lehce rozevřete hroty a odsuňte sousední řasy stranou tak, aby jedna přírodní řasa stála sama.",
        image: { src: img("tach-mot-soi-mi-that-bang-nhip"), alt: "Dvě pinzety v rukou stylistky v černých rukavicích, rovná izoluje jednu přírodní řasu na linii řas klientky" },
      },
      {
        name: "Uchopte umělou řasu a namočte ji",
        text: "Zahnutou pinzetou v dominantní ruce uchopte umělou řasu u základu, kde je silná a rovná. Namočte jen základ do kapky lepidla, asi 1–2 mm, a jemně ho vytáhněte. Lepidlo má být tenké a rovnoměrné, bez kuličky.",
        image: { src: img("nhung-chan-soi-mi-vao-giot-keo"), alt: "Zahnutá pinzeta drží umělou řasu, jejíž základ se dotýká černé kapky lepidla na nefritovém kameni" },
      },
      {
        name: "Nasaďte ji kousek od víčka",
        text: "Položte umělou řasu podél izolované přírodní řasy ve stejném směru. Její základ sedí asi 0,5–1 mm od kůže víčka a nikdy se jí nedotýká. Jemně přitlačte, aby dobře seděla, chvíli podržte, aby lepidlo chytilo, nejdřív pusťte zahnutou pinzetu a izolační pinzetu až nakonec.",
        image: { src: img("gan-soi-mi-noi-doc-theo-mi-that"), alt: "Stylistka zahnutou pinzetou pokládá umělou řasu podél přírodní řasy, kterou rovná pinzeta drží stranou" },
      },
      {
        name: "Zkontrolujte slepené řasy",
        text: "Po každé zóně přejeďte rovnou pinzetou od kořínků ke špičkám. Každá řasa musí stát sama; každou slepenou ihned oddělte. Dodržujte pravidlo délek: nejkratší ve vnitřním koutku, postupně delší směrem k vnějšímu koutku.",
      },
      {
        name: "Dokončete",
        text: "Řasy znovu pročešte a porovnejte obě oči: délka, plnost a zakroucení musí být vyvážené. Podložky sundejte velmi jemně, dokud má klientka oči ještě zavřené, a pak ji požádejte, aby je pomalu otevřela. Pokud ji oči štípou nebo slzí, nechte ji je znovu zavřít a chvíli odpočinout.",
      },
      {
        name: "Dejte pokyny k péči a uklidťte",
        text: "Řekněte klientce, ať udržuje řasy v suchu, jak doporučuje výrobce lepidla, vyhýbá se přípravkům na olejové bázi u kořínků, pročesává je každý den a objedná se na doplnění za 2–3 týdny. Pak vyhoďte jednorázové věci, vyčistěte a dezinfikujte pinzety a otřete lehátko a stůl.",
      },
    ],
  },
  faq: [
    {
      q: "Jak dlouho trvá klasické prodloužení řas?",
      a: "Celá klasická sada obvykle trvá asi hodinu a půl až dvě hodiny. Klientka celou dobu leží nehybně se zavřenýma očima, proto jí stylistka od začátku zajistí opravdu pohodlí.",
    },
    {
      q: "Jaký je rozdíl mezi klasickým a objemovým prodloužením řas?",
      a: "Klasika je 1:1, jedna umělá řasa na jednu přírodní, pro přirozený, oddělený vzhled. Objem nalepí na jednu přírodní řasu vějířek z několika velmi jemných umělých řas pro plnější linii řas. Izolace, namáčení a nasazování z klasiky jsou základ pro naučení objemu.",
    },
    {
      q: "Jak daleko od víčka se mají umělé řasy nasazovat?",
      a: "Asi 0,5–1 mm a nikdy se nesmí dotýkat kůže. Lepidlo nebo umělá řasa na víčku drásá a může způsobit podráždění.",
    },
    {
      q: "Kdy si můžu po prodloužení řas umýt obličej?",
      a: "Řiďte se dobou, kterou doporučuje výrobce lepidla, obvykle 24–48 hodin bez vody na řasách, bez páry a bez plavání. Poté je stále nejlepší vyhýbat se přípravkům na olejové bázi u kořínků řas.",
    },
    {
      q: "Co dělat, když klientku při prodlužování řas štípou oči?",
      a: "Přestaňte, nechte ji odpočinout se zavřenýma očima a zkontrolujte, jestli se některá podložka nedotýká slizniční hrany víčka. Pokud se lepidlo dostane do oka, ihned vyplachujte velkým množstvím čisté vody a pošlete klientku k lékaři.",
    },
    {
      q: "Jak často je potřeba prodloužené řasy doplňovat?",
      a: "Zhruba po 2–3 týdnech. Doplnění objednejte dřív, než klientka odejde, aby si ho nemusela pamatovat.",
    },
  ],
  related: ["mi-classic-hieu-dung", "mi-chuan-bi", "mi-volume", "mi-dam-thao"],
};

export default article;

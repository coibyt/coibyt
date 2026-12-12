import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-classic-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-je-klasicke-prodlouzeni-ras",
  lesson: "mi-classic-hieu-dung",
  category: "lash",
  title: "Co je klasické prodloužení řas? Jak dlouho vydrží, jestli škodí přírodním řasám a jak vybrat délku",
  metaTitle: "Co je klasické prodloužení řas? Trvanlivost a zdraví řas",
  metaDescription:
    "Klasické prodloužení řas je 1:1, jedna umělá řasa na jednu přírodní. Růstový cyklus řas, doplnění po 2–3 týdnech, slepené řasy, délka, tloušťka a zakroucení.",
  keyword: "co je klasické prodloužení řas",
  keywords: [
    "jak dlouho vydrží klasické prodloužení řas",
    "škodí klasické prodloužení řas přírodním řasám",
    "prodloužení řas 1:1",
    "růstový cyklus řas",
    "slepené řasy po prodloužení",
    "jak vybrat délku a zakroucení prodloužených řas",
    "lepidlo na řasy a vlhkost",
  ],
  excerpt: "Klasika znamená 1:1, přirozené jako vrstva řasenky. Tento článek vysvětluje přirozený cyklus řas, proč prodloužené řasy vypadávají postupně a tři pravidla, která drží přírodní řasy zdravé.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-classic-xem-nhip-ben-cua-so-studio"),
    alt: "Řasová stylistka s vlasy v drdolu, ve smetanovém topu a černých rukavicích sedí u okna studia a prohlíží si pinzetu",
  },
  takeaways: [
    "Klasické prodloužení řas je **1:1**: každá přírodní řasa nese přesně jednu umělou, pro přirozený vzhled jako po řasence.",
    "Přírodní řasy vypadávají ve vlastním cyklu a prodloužená řasa vypadne s nimi, proto se klientky obvykle vracejí na doplnění po **2–3 týdnech**.",
    "Tři věci drží přírodní řasy zdravé: izolujte každou řasu, vyberte umělou řasu, kterou **přírodní řasa unese**, a nasaďte ji asi **0,5–1 mm** od víčka.",
    "Lepidlo na řasy tuhne vlhkostí ve vzduchu, proto držte vlhkost a teplotu v místnosti v rozmezí, které uvádí výrobce lepidla.",
    "Řídké přírodní řasy zůstanou s klasikou řídké, jen delší a tmavší. Plnější a tmavší řasy znamenají objem nebo hybrid.",
  ],
  intro: [
    "Co je klasické prodloužení řas, jak dlouho vydrží a škodí přírodním řasám? Tyto otázky kladou klientky ještě před tím, než si lehnou, a každý, kdo se řemeslo učí, na ně musí umět odpovědět. Klasika je 1:1: každá přírodní řasa nese přesně jednu umělou. Jestli budou vlastní řasy klientky po letech prodlužování stále zdravé, záleží na tom, jak dobře stylistka přírodní řasu chápe.",
    "Tento článek vychází z lekce VaraaAi Academy „Klasické řasy: pochopte je pro krásné řasy a zdravé přírodní řasy“ z kurzu Řasy. Na konci umíte klientce vysvětlit, proč prodloužené řasy vypadávají postupně, vybrat řasu, kterou přírodní řasa unese, a pochopíte, proč příliš suchá nebo příliš vlhká místnost zkracuje trvanlivost sady.",
  ],
  sections: [
    {
      id: "co-je-klasicke-prodlouzeni-ras-a-jak-vypada",
      title: "Co je klasické prodloužení řas a jak vypadá",
      blocks: [
        { p: "Klasické prodloužení řas, také nazývané 1:1, znamená nalepit **jednu umělou řasu na jednu izolovanou přírodní řasu**. Žádné trsy, žádné vějířky. Linie řas je pak delší a tmavší a řasy stále stojí odděleně, jako oči s velmi dobře nanesenou řasenkou." },
        { p: "Protože každá přírodní řasa nese jen jednu umělou, klasika žádné další řasy nepřidává. Husté přírodní řasy dají hustý výsledek. Řídké přírodní řasy zůstanou řídké, jen delší a tmavší. Řekněte to při konzultaci, dřív než klientka začne očekávat hustou linii řas z fotky, kterou přinesla." },
        { img: { src: img("bo-mi-classic-moi-soi-mi-that-mot-soi-noi"), alt: "Detail zavřeného oka s hotovou klasickou sadou, každá řasa zvlášť, ve vnitřním koutku krátké a postupně delší směrem k vnějšímu koutku", caption: "Hotová klasická sada: jedna umělá řasa na každé přírodní, žádná nepřilepená k sousední." } },
        { p: "Klientka, která chce opravdu plné, tmavé řasy, potřebuje jinou techniku: [objemové řasy](lesson:mi-volume-hieu-dung) nebo hybrid. Pokud hledáte praktickou práci, od nasazení podložek po jejich sundání, přečtěte si praktický článek [postup klasického prodloužení řas](lesson:mi-classic)." },
      ],
    },
    {
      id: "prirozeny-rustovy-cyklus-ras-proc-prodlouzene-rasy-vypadavaj",
      title: "Přirozený růstový cyklus řas: proč prodloužené řasy vypadávají postupně",
      blocks: [
        { p: "Přírodní řasy mají stejně jako vlasy vlastní životní cyklus ve třech fázích. Čísla se u každého liší; tabulka ukazuje jen pořadí." },
        {
          table: {
            head: ["Fáze", "Trvá", "Řasa"],
            rows: [
              ["Růst", "Obvykle asi měsíc až šest týdnů", "Každý den se prodlužuje"],
              ["Přechod", "Několik týdnů", "Přestane růst"],
              ["Klid", "Několik měsíců", "Zůstává na místě, pak vypadne a na jejím místě vyroste nová řasa"],
            ],
          },
        },
        { p: "Důležitější než čísla: na každém víčku v každém okamžiku některé řasy rostou, některé odpočívají a některé brzy vypadnou. Žádné dvě řasy nejedou podle stejného rozvrhu. Ztratit pár řas denně je proto normální a prodloužená řasa vypadne s tou přírodní, na které je přilepená." },
        { img: { src: img("mi-that-soi-dai-soi-non-truoc-khi-noi-mi"), alt: "Detail zavřeného oka před prodloužením, dlouhé přírodní řasy smíšené s krátkými dětskými řasami a jedna vypadlá řasa leží na bílé podložce", caption: "Přírodní řasy před prodloužením: dlouhé řasy, mladé řasy a jedna právě vypadlá řasa na stejném víčku." } },
        { h3: "Jak poznat přirozené vypadnutí" },
        { p: "Když se na vypadlou řasu podíváte zblízka, uvidíte u kořínku malou světlou bulvu. Ta řasa došla na konec svého cyklu; lepidlo ji nepoškodilo. Když se klientka bojí řas na polštáři, můžete jí tuto světlou bulvu ukázat." },
        { img: { src: img("soi-mi-rung-tu-nhien-mang-theo-soi-noi"), alt: "Vypadlá řasa leží na konečku prstu v černé rukavici, u kořínku má malou světlou bulvu a podél ní je stále nalepená černá umělá řasa", caption: "Přirozeně vypadlá řasa má u kořínku malou světlou bulvu a její umělá řasa jde s ní." } },
        { h3: "Dětské řasy: nechte je být, nebo velmi lehce" },
        { p: "Nové stylistky často lepí umělou řasu na každou řasu, kterou vidí, včetně velmi krátkých, jemných řas, které teprve začaly růst. Dětská řasa není dost silná, aby unesla dlouhou, tlustou umělou řasu. Když ji tam dáte, snadno se předčasně vytrhne, nebo vyroste křivě. Buď ji nechte na další doplnění, kdy bude delší a silnější, nebo jí dejte velmi krátkou a velmi lehkou umělou řasu." },
      ],
    },
    {
      id: "jak-dlouho-klasicke-prodlouzeni-ras-vydrzi",
      title: "Jak dlouho klasické prodloužení řas vydrží",
      blocks: [
        { p: "Jedno číslo pro každou klientku neexistuje, protože sada řídne tempem, jakým ta která osoba řasy ztrácí. Obvyklý rozvrh v oboru je **doplnění po 2–3 týdnech**: stylistka přidá nové řasy tam, kde linie řídla." },
        { p: "O tom, jestli řasy vydrží, nebo rychle řídnou, rozhodují návyky klientky. Plavání, sauna, tření očí a spaní obličejem v polštáři způsobují, že řasy vypadávají dřív. Zeptejte se na to při konzultaci a před začátkem vysvětlete péči:" },
        {
          ul: [
            "Udržujte řasy v suchu tak dlouho, jak doporučuje výrobce lepidla.",
            "Žádné přípravky na olejové bázi u kořínků řas.",
            "Řasy každý den pročesávejte.",
            "Žádné tření a žádné vytrhávání umělých řas.",
          ],
        },
      ],
    },
    {
      id: "skodi-klasicke-prodlouzeni-ras-prirodnim-rasam",
      title: "Škodí klasické prodloužení řas přírodním řasám?",
      blocks: [
        { p: "Přírodní řasy se poškodí, když je sada nasazená špatně. Lekce jmenuje tři chyby, z nichž každá odpovídá jednomu pravidlu klasiky. Když dodržíte všechna tři, zůstanou řasy klientky zdravé i po letech prodlužování." },
        {
          table: {
            head: ["Chyba", "Co se stane s přírodní řasou", "Správný postup"],
            rows: [
              ["Slepená řasa: lepidlo spojí dvě přírodní řasy", "Rostou a vypadávají v jiném rozvrhu a vzájemně se tahají; klientka to cítí a řasy vypadávají předčasně", "Izolujte každou řasu, jedna umělá řasa na jednu přírodní"],
              ["Umělá řasa příliš dlouhá nebo příliš silná", "Přírodní řasa se ohýbá a časem se zlomí nebo předčasně vypadne", "Vyberte umělou řasu, kterou přírodní řasa unese"],
              ["Nasazená na víčko, lepidlo na kůži", "Drásání, svědění, někdy podráždění; ztvrdlé lepidlo na kůži táhne řasu při růstu", "Základ umělé řasy asi 0,5–1 mm od kůže víčka"],
            ],
          },
        },
        { h3: "Jak slepená řasa řasy poškozuje" },
        { p: "V oboru se dvěma slepeným přírodním řasám říká sticky, česky slepená řasa. Když jedna roste dál nebo je čas, aby vypadla, druhá ji drží zpátky a napíná. Klientka cítí něco drásavého a zachyceného. Časem se poškodí vlasový váček a linie přírodních řas řídne. Proto je první pravidlo klasiky izolovat každou řasu, než ji nalepíte." },
        { img: { src: img("loi-dinh-chum-khi-noi-mi-classic"), alt: "Detail zavřeného oka, kde jsou dvě řasy uprostřed linie řas slepené do kříže a u kořínku je černá hrudka lepidla", caption: "Ilustrace slepené řasy: dvě řasy slepené dohromady a hrudka lepidla dotýkající se víčka. To se nesmí nikdy stát." } },
        { h3: "Poloha: kousek od víčka" },
        { p: "Umělá řasa leží podél přírodní, její základ je asi půl milimetru až milimetr od kůže víčka a nikdy se jí nedotýká. Příliš daleko je také chyba: umělá řasa je volná, trčí a předčasně odpadne." },
        { img: { src: img("chan-soi-mi-noi-cach-da-mi"), alt: "Klasická linie řas zblízka z boku, základ každé umělé řasy začíná kousek od víčka, na kůži žádné lepidlo", caption: "Správně provedeno: čistý proužek kůže mezi víčkem a základem každé umělé řasy." } },
      ],
    },
    {
      id: "vyber-delky-tloustky-a-zakrouceni-ktere-prirodni-rasa-unese",
      title: "Výběr délky, tloušťky a zakroucení, které přírodní řasa unese",
      blocks: [
        { p: "Představte si přírodní řasu jako malou větvičku. Pověste na ni něco příliš dlouhého a těžkého a větvička se ohne. S umělou řasou je to stejné, takže výběr začíná u přírodní řasy, ne u fotky, kterou klientka přinese." },
        {
          ul: [
            "**Délka:** ne o moc delší než přírodní řasa.",
            "**Tloušťka:** ne tlustší nebo těžší, než přírodní řasa unese. Jemné, krátké řasy dostanou jemnější a kratší umělé řasy.",
            "**Zakroucení:** vybírá se podle tvaru oka a směru, kterým přírodní řasa roste, aby umělá řasa sledovala přírodní a nezvedala se nahoru ani neklesala.",
          ],
        },
        { img: { src: img("loi-soi-mi-noi-qua-dai-qua-nang"), alt: "Detail zavřeného oka s příliš dlouhými a příliš silnými umělými řasami, které klesají na podložku, kříží se a nechávají mezery", caption: "Ilustrace příliš dlouhých a těžkých umělých řas: řasy klesají, zamotávají se a už ukazují mezery." } },
        { note: "Nelepte velmi silné a velmi dlouhé umělé řasy na jemné, slabé řasy jen proto, aby klientku potěšili. Platí za to její přírodní řasy. Vysvětlete to upřímně, vyberte umělé řasy, které unesou, nebo navrhněte jinou techniku.", kind: "warn", title: "Když klientka chce víc, než její řasy unesou" },
        { p: "Výběr délek pro jednotlivé zóny oka a pro jednotlivé tvary očí je samostatné téma, které probírá článek [mapování řas](lesson:mi-mapping-hieu-dung)." },
        { note: "Zapisujte si délky, tloušťku, zakroucení a lepidlo, které jste pro každou klientku použili. Další doplnění je rychlejší a sada vyrovnanější. Ve VaraaAi tyto poznámky najdete v [profilu klientky](lesson:khach-hang).", kind: "tip", title: "Zápisník řasové stylistky" },
      ],
    },
    {
      id: "lepidlo-na-rasy-vlhkost-v-mistnosti-a-vypary",
      title: "Lepidlo na řasy, vlhkost v místnosti a výpary",
      blocks: [
        { p: "Lepidlo na řasy je kyanoakrylát, ze stejné rodiny jako vteřinové lepidlo, a tuhne vlhkostí ve vzduchu. Vlhkost a teplota v místnosti proto rozhodují o tom, jestli tuhne rychle, nebo pomalu. Každý výrobce lepidla uvádí vhodné rozmezí; vaším úkolem je držet místnost v něm." },
        {
          table: {
            head: ["Místnost", "Jak se lepidlo chová"],
            rows: [
              ["Příliš suchá", "Tuhne pomalu a uvolňuje víc výparů"],
              ["Příliš vlhká", "Tuhne příliš rychle, spoj je křehký a drží špatně"],
            ],
          },
        },
        { img: { src: img("may-tao-am-va-keo-noi-mi-trong-phong-lam-mi"), alt: "Kout řasového studia s bílou kamennou římsou u okna, na které stojí malý zvlhčovač vypouštějící páru a černá lahvička s lepidlem na řasy", caption: "Zvlhčovač pomáhá držet místnost v rozmezí, které uvádí výrobce lepidla." } },
        { p: "Na tom, jak dlouho sada vydrží, má podíl i to, jak lepidlo odebíráte:" },
        {
          ul: [
            "Lahvičku protřepejte podle návodu výrobce, dejte jednu malou kapku na nefritový kámen nebo kroužek na lepidlo a lahvičku hned zavřete.",
            "Kapku často měňte za čerstvou, protože kapka ponechaná na vzduchu houstne a špatně pojí.",
            "Namáčejte jen základ umělé řasy, s právě tolika lepidla, nikdy s kuličkou.",
          ],
        },
        { note: "Výpary štípou oči, proto má klientka po celou dobu oči úplně zavřené a kapka lepidla nikdy není přímo pod jejím nosem. Výpary mohou také způsobit alergii, klientkám i stylistkám. Příznaky a postup najdete v lekci [Alergie a chemické látky](lesson:di-ung-hoa-chat).", kind: "warn", title: "Výpary z lepidla" },
      ],
    },
    {
      id: "konzultace-a-kdy-sadu-nedelat",
      title: "Konzultace a kdy sadu nedělat",
      blocks: [
        { p: "Než začnete, vždy se podívejte a zeptejte se. Zarudlé, svědivé nebo slzící oči, ječné zrno, oteklé nebo zasychající okraje víček, nedávná operace oka nebo dřívější reakce na lepidlo na řasy: dnes ne. Úplný seznam a to, jak odmítnout laskavě, najdete v lekci [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)." },
        { p: "Konzultaci nikdy neberte jako formalitu. Zeptejte se, jestli chce velmi přirozený vzhled, nebo něco plnějšího, jestli nosí kontaktní čočky, plave, chodí do sauny, tře si oči nebo spí obličejem v polštáři. Pak buďte ke klasice upřímní: dává přirozený vzhled a plnost se řídí jejími vlastními řasami." },
        { img: { src: img("khach-soi-guong-sau-khi-noi-mi-classic"), alt: "Blond klientka ve smetanovém svetru sedí v křesle a v ručním zrcátku obdivuje své nové řasy, za ní se usmívá řasová stylistka", caption: "Klientka, které řekli, jak klasika vypadá, je spokojená právě s takovým výsledkem." } },
        { p: "Celá klasická sada často trvá 1,5–2 hodiny a spěch vede ke špatně izolovaným řasám. Pokud váš salon přijímá rezervace přes VaraaAi, nastavte reálnou délku tohoto zákroku ve [službách](lesson:dich-vu) a doplnění zarezervujte v [kalendáři](lesson:lich-hen), než klientka odejde." },
        { note: "Doby, po které se řasy udržují v suchu, vlhkost a teplota v místnosti se vždy řídí návodem výrobce lepidla. Tento článek je studijní pomůcka, ne kvalifikace, a pravidla pro kosmetické služby se v jednotlivých zemích liší.", kind: "info", title: "Poznámka" },
      ],
    },
  ],
  faq: [
    {
      q: "Jak dlouho klasické prodloužení řas vydrží?",
      a: "Sada řídne spolu s přirozeným cyklem přírodních řas, protože každá umělá řasa vypadne spolu s přírodní, na které je přilepená. Klientky se obvykle vracejí na doplnění po 2–3 týdnech, podle toho, jak rychle řasy ztrácejí a jak o ně doma pečují.",
    },
    {
      q: "Vypadávají kvůli klasickému prodloužení přírodní řasy?",
      a: "Přírodní řasy se předčasně vytrhnou, když je sada nasazená špatně: dvě řasy slepené do slepené řasy, umělé řasy příliš dlouhé nebo těžké, nebo lepidlo na víčku. Když každá přírodní řasa nese jednu umělou, kterou unese, nasazenou asi 0,5–1 mm od víčka, řasa dál roste a vypadává v normálním cyklu.",
    },
    {
      q: "Proč po prodloužení každý den ztrácím pár řas?",
      a: "Každý den dojde několika přírodním řasám cyklus a umělé řasy na nich s nimi odpadnou. Přirozeně vypadlá řasa má u kořínku malou světlou bulvu. Není to znamení, že lepidlo řasy poškodilo.",
    },
    {
      q: "Hodí se klasické prodloužení řas na řídké řasy?",
      a: "Udělat se dá, ale klientka by měla znát výsledek předem: klasika dává jednu umělou řasu na jednu přírodní, takže řídké řasy zůstanou řídké, jen delší a tmavší. Klientce, která chce plné, tmavé řasy, se poradí objem nebo hybrid, s umělými řasami, které její řasy unesou.",
    },
    {
      q: "Jaký je rozdíl mezi klasickými a objemovými řasami?",
      a: "Klasika nalepí jednu umělou řasu na jednu přírodní a vypadá přirozeně, jako řasenka. Objem nalepí na jednu přírodní řasu vějířek z několika velmi jemných umělých řas pro plnější linii řas. Obě techniky drží stejné pravidlo: lepit na přesně jednu přírodní řasu.",
    },
    {
      q: "Čemu se po klasickém prodloužení řas vyhnout?",
      a: "Udržujte řasy v suchu tak dlouho, jak doporučuje výrobce lepidla, vyhýbejte se přípravkům na olejové bázi u kořínků, pročesávejte je každý den, netřete si oči a umělé řasy nevytrhávejte. Plavání, sauna a spaní obličejem v polštáři způsobují, že řasy řídnou rychleji.",
    },
  ],
  related: ["mi-classic", "mi-chuan-bi-hieu-dung", "mi-volume-hieu-dung", "mi-dam-thao-hieu-dung"],
};

export default article;

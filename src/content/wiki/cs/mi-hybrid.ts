import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-hybrid/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-na-hybridni-rasy",
  lesson: "mi-hybrid",
  category: "lash",
  title: "Jak na hybridní řasy: 11 kroků, jak podle přírodních řas míchat singly a vějířky",
  metaTitle: "Jak na hybridní řasy: 11 kroků, singly a vějířky",
  metaDescription:
    "Hybridní řasy krok za krokem: domluvte vzhled, posuďte přírodní řasy po zónách, singly na slabé řasy, vějířky na silné a porovnejte obě oči.",
  keyword: "jak na hybridní řasy",
  keywords: [
    "hybridní řasy krok za krokem",
    "hybrid řasy",
    "jak míchat singly a vějířky",
    "pomůcky na hybridní řasy",
    "hybridní řasy pro začátečníky",
    "časté chyby u hybridních řas",
    "naučit se hybridní řasy",
  ],
  excerpt: "Jedenáct kroků hybridní sady: posuďte přírodní řasy zónu po zóně, singly na slabé řasy, vějířky na silné, rovnoměrně je promíchejte a před sundáním podložek porovnejte obě oči.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-hybrid-cho-khach-tai-studio"),
    alt: "Široký pohled do elegantního řasového studia s fialovými sametovými závěsy, stylistka sedí u hlavy lehátka a sklání se nad klientkou pod zlatou obloukovou lampou",
  },
  takeaways: [
    "Tři věci platí pro celou sadu: oči klientky zůstávají zavřené, každý singl i vějířek patří na **právě jednu přírodní řasu** a lepidlo se nikdy nedotkne kůže.",
    "**Posouzení přírodních řas zónu po zóně** je rozhodující krok: dlouhé, silné a pevné řasy jsou na vějířky, jemné a krátké dostanou velmi lehký singl a příliš slabé baby řasy zůstanou bez řasy.",
    "Pokud si nejste jistí, zda je řasa dost silná, zvolte lehčí variantu. Příliš lehké lze přidat při dalším doplnění.",
    "Nepokládejte nejdřív všechny vějířky a potom singly. Pracujte zónu po zóně, míchejte je a krok zpět zkontrolujte, zda nejsou vějířky nahromaděné na jednom místě.",
    "Porovnejte obě oči od hlavy lehátka dřív, než sundáte podložky: shodovat se musí vzhled, když klientka otevře oči.",
  ],
  intro: [
    "Jak na hybridní řasy? Znamená to spojit v jedné sadě dvě techniky, které už znáte: singly z klasiky a vějířky z objemu, promíchané na jednom oku. Ruce se nenaučí žádný nový pohyb. Nové je to, že před každým nalepením rozhodujete, zda tato přírodní řasa dostane singl, vějířek, nebo nic.",
    "Článek vychází z lekce VaraaAi Academy „Hybridní řasy: krok za krokem“ z kurzu Řasy. Jednou si pusťte video k lekci níže a potom projděte jedenáct kroků. Než začnete dělat hybrid na klientkách, musíte si být jistí klasickou technikou a umět vyrobit rovnoměrné vějířky.",
  ],
  sections: [
    {
      id: "pred-hybridni-sadou-zaklady-z-klasiky-a-objemu",
      title: "Před hybridní sadou: základy z klasiky a objemu",
      blocks: [
        { p: "Tři pravidla každé sady řas platí dál: oči klientky zůstávají zavřené, každý singl i vějířek patří na právě jednu přírodní řasu a lepidlo se nikdy nedotkne kůže." },
        { p: "Hybrid přebírá přípravu a lepení singlů z článku [jak na klasické prodloužení řas](lesson:mi-classic) a výrobu vějířků z článku [jak na objemové řasy](lesson:mi-volume). Pokud některá z těch částí ještě není jistá, nejdřív si procvičte ji. Komu hybrid sedí a proč je poměr jen výchozí bod, najdete v teoretickém článku [Co jsou hybridní řasy](lesson:mi-hybrid-hieu-dung)." },
      ],
    },
    {
      id: "posouzeni-prirodnich-ras-zonu-po-zone-rozhodujici-krok",
      title: "Posouzení přírodních řas zónu po zóně: rozhodující krok",
      blocks: [
        { p: "Po pročesání, aby se řasy načechraly, si prohlédněte postupně tři zóny: vnitřní koutek, střed a vnější koutek. V každé zóně se ptáte, která řasa unese co." },
        {
          ul: [
            "Dlouhé, silné a pevné řasy: místa pro vějířky.",
            "Jemné a krátké řasy: velmi lehký singl.",
            "Příliš slabé baby řasy: nechte je bez řasy.",
            "Mezery v řadě řas: pomohou vějířky na silných řasách kolem nich.",
          ],
        },
        { note: "Pokud si nejste jistí, zda je řasa dost silná, zvolte lehčí variantu. Příliš lehké lze přidat při dalším doplnění, příliš těžké ale odnese přírodní řasa.", kind: "tip", title: "Když si nejste jistí" },
        { p: "Právě proto se hybrid nedá dělat podle pevného rytmu singl, vějířek, singl, vějířek. Pevný rytmus přírodní řasy ignoruje a snadno posadí vějířek na baby řasu." },
      ],
    },
    {
      id: "caste-chyby-na-zacatku-s-hybridem",
      title: "Časté chyby na začátku s hybridem",
      blocks: [
        { p: "U hybridu se ruce střídají mezi třemi pinzetami a dvěma paletkami s řasami. Ruce začnou spěchat a většina chyb vzniká právě z toho." },
        {
          table: {
            head: ["Chyba", "Proč vzniká", "Jak se jí vyhnout"],
            rows: [
              ["Tlustá klasická řasa vybraná na baby řasu", "Neustálé střídání paletek, ruce ve spěchu", "Dejte každé paletce pevné místo; než zvolíte řasu, podívejte se na přírodní řasu znovu"],
              ["Víc lepidla, než je třeba", "Obava, že vějířek nedrží", "Dotkněte se okraje kapky jen spodkem singlu nebo vějířku"],
              ["Nejdřív všechny vějířky, potom singly", "Snaha střídat pinzety méně často", "Pracujte zónu po zóně a míchejte singly s vějířky podle přírodních řas v dané zóně"],
              ["Vějířky nahromaděné na jednom místě, řada řas s mezerami", "Chybí krok zpět, pohled na celek", "Po každé zóně ustupte a zkontrolujte, zda jsou vějířky rozložené rovnoměrně"],
              ["Slepená řasa tam, kde vějířek sousedí se singlem", "Krajní řasa vějířku se dotýká sousední řasy", "Po každé zóně projeďte pinzetou řasami a podívejte se shora i ze strany"],
            ],
          },
        },
        { p: "Ještě jeden malý zvyk pomáhá udržet pořádek: když přestanete používat některou pinzetu, vraťte ji na její místo." },
      ],
    },
    {
      id: "porovnani-obou-oci-stejny-vzhled-ne-stejny-mix",
      title: "Porovnání obou očí: stejný vzhled, ne stejný mix",
      blocks: [
        { p: "Přírodní řasy na obou stranách jsou málokdy stejné. Na jedné straně může být víc silných řas, na druhé mezera. Mix singlů a vějířků se tak může mezi očima trochu lišit, a to není chyba." },
        { p: "Shodovat se musí vzhled, když klientka otevře oči: délka, plnost, zatočení a hustota ve vnějších koutcích. Obě oči porovnejte před sundáním podložek, dokud ještě můžete přidat vějířek nebo singl tam, kde je volná silná přírodní řasa." },
      ],
    },
    {
      id: "pece-a-uklid-po-hybridni-sade",
      title: "Péče a úklid po hybridní sadě",
      blocks: [
        { p: "Péče po zákroku je stejná jako po klasické sadě:" },
        {
          ul: [
            "Řasy držte v suchu tak dlouho, jak doporučuje výrobce lepidla.",
            "Žádné přípravky na olejové bázi u kořínků řas.",
            "Denně pročesávat, netřít, netahat.",
            "Na doplnění přijít asi po 2–3 týdnech.",
          ],
        },
        { p: "Po odchodu klientky patří jednorázové pomůcky do uzavřeného koše. Všechny tři pinzety se po každé klientce vyčistí a vydezinfikují podle článku [Nástroje po každé klientce](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "delka-zakroku-doplneni-a-poznamky-na-priste",
      title: "Délka zákroku, doplnění a poznámky na příště",
      blocks: [
        { p: "Hybrid trvá obvykle déle než klasika, protože neustále střídáte pinzety a druhy řas. První hybridní sada vás přinutí zastavit se u každé řasy. To je dobře: po mnoha sadách váš zrak čte přírodní řasy velmi rychle." },
        { p: "Ve VaraaAi nastavte délku obou [služeb](lesson:dich-vu), hybridních řas i doplnění hybridu, podle skutečného tempa stylistky a doplnění zapište do [kalendáře](lesson:lich-hen), než klientka odejde. Vzhled domluvený s klientkou, tedy singly delší nebo kratší než vějířky, patří do [profilu klientky](lesson:khach-hang), aby si další doplnění zachovalo stejný styl." },
        { note: "Vzdálenosti, délky, počty řas ve vějířku i mix jsou zde obecné odborné rady. Vždy se rozhodujte podle přírodních řas klientky a řiďte se tabulkou výrobce řas a pokyny výrobce lepidla k vlhkosti, teplotě a době, po kterou musí zůstat řasy v suchu. Pravidla pro kosmetické služby a produkty se v jednotlivých zemích liší. Tento článek je školicí pomůcka, ne povolení.", kind: "info", title: "Poznámka" },
      ],
    },
  ],
  howTo: {
    title: "Jak na hybridní řasy krok za krokem",
    id: "jak-na-hybridni-rasy-krok-za-krokem",
    after: "pred-hybridni-sadou-zaklady-z-klasiky-a-objemu",
    lead: "Jedenáct kroků v pořadí z videa k lekci. Třetí krok, posouzení přírodních řas, rozhoduje o všech dalších.",
    supplies: [
      "Jedna paletka s klasickými řasami a jedna s velmi jemnými objemovými řasami, obě seřazené podle délky",
      "Lepidlo na řasy a jadeitový kámen na kapku",
      "Rovná pinzeta na oddělování řas",
      "Zahnutá pinzeta na lepení singlů",
      "Zahnutá objemová pinzeta na výrobu vějířků",
      "Podložky pod oči, jednorázové kartáčky na řasy a vatové tyčinky",
    ],
    steps: [
      {
        name: "Konzultace a výběr vzhledu",
        text: "Zeptejte se na alergie a na oči jako u klasiky a potom se zeptejte, zda klientka chce přirozenější, nebo o něco plnější vzhled. Ukažte jí fotografie hybridu a vysvětlete, že jde o načechraný vzhled, kde mezi měkkými vějířky vynikají zřetelné řasy. Domluvte se hned, zda budou singly o něco delší než vějířky pro ostřejší vzhled, nebo stejně dlouhé či kratší pro jemnější.",
        image: { src: img("tu-van-va-chon-kieu-mi-hybrid-voi-khach"), alt: "Stylistka řas sedí naproti klientce na krémové pohovce ve studiu, v ruce drží pero a podložku s papíry, zatímco klientka vypráví" },
      },
      {
        name: "Příprava jako u klasiky",
        text: "Zajistěte klientce pohodlí, očistěte řasy, nalepte podložky pod oči a pročešte řasy. Tato část je stejná jako v lekci klasiky.",
      },
      {
        name: "Posuďte přírodní řasy zónu po zóně",
        text: "Pročešte řasy, aby se načechraly, a potom si pozorně prohlédněte vnitřní koutek, střed a vnější koutek. Dlouhé, silné a pevné řasy jsou na vějířky, jemné a krátké dostanou velmi lehký singl a příliš slabé baby řasy zůstanou bez řasy. Všimněte si také mezer a když si nejste jistí, zvolte lehčí variantu.",
        image: { src: img("chai-mi-de-doc-mi-that-tung-vung"), alt: "Jednorázový kartáček na řasy v ruce v černé rukavici načechrává přírodní řasy klientky se zavřenýma očima, která leží na bílé podložce" },
      },
      {
        name: "Připravte si pracoviště s oběma druhy řas",
        text: "Připravte paletku s tlustšími klasickými řasami a paletku s velmi jemnými objemovými řasami, seřazené podle délky, jadeitový kámen s čerstvou kapkou lepidla a tři pinzety. Kartáčky na řasy a tyčinky jsou jednorázové. Lahvičku s lepidlem po odebrání hned zavřete.",
        image: { src: img("dung-cu-noi-mi-hybrid-hai-vi-mi-ba-cay-nhip"), alt: "Bílý kamenný tác se zlatým lemem s dvěma světle růžovými paletkami vedle sebe, jadeitovým kamenem s kapkou lepidla, třemi pinzetami, malou lahvičkou lepidla a kelímkem s kartáčky na řasy" },
      },
      {
        name: "Naplánujte délky",
        text: "Obvykle krátké ve vnitřním koutku a směrem k vnějšímu koutku postupně delší. Délky singlů a vějířků pro každou zónu zvolte předem podle vzhledu domluveného s klientkou a rozdíl mezi nimi nechte malý.",
      },
      {
        name: "Lepte singly na slabší řasy",
        text: "Rovnou pinzetou v nedominantní ruce oddělte právě jednu přírodní řasu. Vyberte jemnou, krátkou klasickou řasu, kterou unese, dotkněte se jejím spodkem okraje kapky lepidla a položte ji podél přírodní řasy asi 0,5–1 mm od oční linie. Chvíli držte, aby lepidlo chytilo, a pak pusťte.",
        image: { src: img("gan-soi-don-classic-len-soi-mi-yeu"), alt: "Dvě ruce v černých rukavicích se dvěma pinzetami, jedna odděluje řasy a druhá pokládá singl podél přírodní řasy klientky" },
      },
      {
        name: "Lepte vějířky na silné řasy",
        text: "Vyrobte vějířek jako u objemu: malý, úhledný spodek a rovnoměrné rozevření. U hybridu obvykle stačí lehký vějířek z několika řas. Spodkem se dotkněte jen lepidla a potom obtočte spodek kolem oddělené přírodní řasy ve směru růstu, aniž byste se dotkli kůže. Vějířky patří jen na řasy, které je dokážou unést.",
        image: { src: img("gan-fan-volume-len-soi-mi-khoe"), alt: "Objemová pinzeta v ruce v černé rukavici pokládá malý vějířek na přírodní řasu, kterou rovná pinzeta drží stranou, na zavřeném oku klientky" },
      },
      {
        name: "Míchejte a udržujte rovnoměrnost",
        text: "Pracujte zónu po zóně a míchejte singly s vějířky podle přírodních řas v dané zóně. Nelepte řasy těsně vedle sebe jednu po druhé: pracujte ve vnějším koutku, pak ve středu, pak ve vnitřním koutku a vraťte se zpět, aby lepidlo mělo čas zatuhnout. Po každé zóně ustupte a zkontrolujte, zda jsou vějířky rozložené rovnoměrně.",
        image: { src: img("noi-mi-hybrid-dan-xen-soi-don-va-fan-theo-vung"), alt: "Detailní záběr zavřeného oka uprostřed sady: vnější polovina řady řas už má promíchané singly a vějířky, vnitřní polovina má zatím jen přírodní řasy", caption: "Práce po zónách: vnější polovina je hotová, vnitřní ještě ne." },
      },
      {
        name: "Zkontrolujte slepené řasy a mezery",
        text: "Lehce projeďte rovnou pinzetou řasami od kořínků ke špičkám. Každý singl a každý vějířek musí stát samostatně na jedné přírodní řase; slepenou řasu hned oddělte. Podívejte se shora i ze strany. Kde zůstala mezera a volná je silná přírodní řasa, doplňte ji.",
        image: { src: img("luot-nhip-kiem-tra-dinh-chum-bo-mi-hybrid"), alt: "Špička rovné pinzety v ruce v černé rukavici klouže mezi prodlouženými řasami na zavřeném oku klientky a odděluje jednotlivé řasy" },
      },
      {
        name: "Porovnejte obě oči",
        text: "Sedněte si k hlavě lehátka a podívejte se shora na obě oči najednou. Délka, plnost, zatočení a hustota ve vnějších koutcích se musí na obou stranách shodovat, i když se mix na každé straně trochu liší.",
        image: { src: img("so-hai-mat-tu-dau-giuong-truoc-khi-go-mieng-lot"), alt: "Obličej klientky z pohledu od hlavy lehátka, obě oči zavřené s bílými podložkami, po obou stranách dvě ruce v černých rukavicích při porovnávání řad řas" },
      },
      {
        name: "Dokončení a úklid",
        text: "Řasy znovu pročešte, velmi jemně sundejte podložky, dokud má klientka ještě zavřené oči, a potom ji nechte oči pomalu otevřít. Předejte pokyny k péči jako po klasické sadě a domluvte doplnění za 2–3 týdny. Po jejím odchodu dejte jednorázové pomůcky do uzavřeného koše a pinzety vyčistěte a vydezinfikujte.",
      },
    ],
  },
  faq: [
    {
      q: "Jaké pomůcky potřebujete na hybridní řasy?",
      a: "Oba druhy řas: paletku s klasickými řasami a paletku s velmi jemnými objemovými řasami, seřazené podle délky. Dále jadeitový kámen s čerstvou kapkou lepidla, tři pinzety (rovnou na oddělování, zahnutou na singly a zahnutou objemovou na vějířky), podložky pod oči a jednorázové kartáčky a tyčinky.",
    },
    {
      q: "Co se u hybridních řas lepí dřív, vějířky, nebo singly?",
      a: "Ani jedno celé najednou. Pracujte zónu po zóně a míchejte singly a vějířky podle přírodních řas v dané zóně, potom ustupte a zkontrolujte, zda jsou vějířky rozložené rovnoměrně. Když nalepíte všechny vějířky první, snadno se nahromadí na jednom místě a řada řas bude mít mezery.",
    },
    {
      q: "Jak poznáte, která přírodní řasa dostane vějířek a která singl?",
      a: "Pročešte řasy, aby se načechraly, a posuďte každou zónu. Dlouhé, silné a pevné řasy unesou vějířek, jemné a krátké velmi lehký singl a příliš slabé baby řasy zůstanou bez řasy. Když si nejste jistí, zvolte lehčí variantu, protože při dalším doplnění můžete přidat.",
    },
    {
      q: "Jak udělat hybridní řasy, když jsou obě oči nestejné?",
      a: "Mix singlů a vějířků se může na každé straně trochu lišit podle přírodních řas daného oka. Shodovat se musí vzhled, když klientka otevře oči: délka, plnost, zatočení a hustota ve vnějších koutcích. Obě oči porovnejte od hlavy lehátka dřív, než sundáte podložky.",
    },
    {
      q: "Kde se u hybridní sady nejčastěji schovávají slepené řasy?",
      a: "Často tam, kde vějířek sedí hned vedle singlu, protože se ho krajní řasa vějířku snadno dotkne. Po každé zóně projeďte rovnou pinzetou od kořínků ke špičkám, dívejte se shora i ze strany a slepenou řasu hned oddělte.",
    },
    {
      q: "Trvají hybridní řasy déle než klasické?",
      a: "Obvykle ano, protože stylistka neustále střídá pinzety a druhy řas a u každé přírodní řasy musí přemýšlet. Salon by měl nastavit délku služby hybridních řas podle skutečného tempa stylistky, aby kalendář nepřetékal.",
    },
  ],
  related: ["mi-hybrid-hieu-dung", "mi-volume", "mi-classic", "mi-mapping"],
};

export default article;

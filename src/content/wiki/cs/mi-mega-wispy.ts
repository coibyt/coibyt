import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-mega-wispy/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-udelat-wispy-rasy",
  lesson: "mi-mega-wispy",
  category: "lash",
  title: "Jak udělat wispy řasy na objemovém základu: 12 kroků od značení spiků po péči",
  metaTitle: "Jak udělat wispy řasy: 12 kroků od základu po spiky",
  metaDescription:
    "Wispy řasy krok za krokem: konzultace, mapa řas, označení spiků, mega vějířky s úzkým spodkem, základní vrstva, rovnoměrné spiky a wet look.",
  keyword: "jak udělat wispy řasy",
  keywords: [
    "wispy řasy krok za krokem",
    "jak udělat spiky na řasy",
    "kam lepit spiky u wispy řas",
    "jak udělat mega volume řasy",
    "jak udělat wet look řasy",
    "technika wispy řas",
    "základní vrstva wispy řas",
  ],
  excerpt: "Nejdřív základní vrstva, potom spiky a každá přírodní řasa nese jen jednu věc. Dvanáct kroků wispy sady na objemovém nebo mega základu a jak udělat wet look.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-noi-mi-wispy-cho-khach-trong-studio"),
    alt: "Stylistka řas s drdolem, krémovým topem a černými rukavicemi se sklání nad klientkou ležící na lehátku v mramorovém studiu s fialovými sametovými závěsy",
  },
  takeaways: [
    "Wispy sada jde v tomto pořadí: **mapa a označené body**, základní vrstva a teprve potom spiky.",
    "U každého označeného bodu nechte volnou jednu silnou přírodní řasu na spike, protože **každá přírodní řasa nese jen jednu věc**: vějířek, nebo spike.",
    "Spiky bývají podle vzhledu asi o **1–3 mm** delší než základ, rovnoměrně rozmístěné, ve stejném směru jako základ a nikdy delší, než přírodní řasa unese.",
    "Mega vějířek má úzký, uzavřený spodek, který se dotýká jen okraje kapky lepidla. Široký spodek nebo velká kulička lepidla znamená vyhodit vějířek a udělat nový.",
    "Zkontrolujte shora i z boku: každá přírodní řasa, která se ohýbá dolů nebo kroutí, dostane místo toho lehčí a kratší vějířek.",
  ],
  intro: [
    "Jak udělat wispy řasy? Dá se to shrnout do dvou známých úkolů ve správném pořadí: rovnoměrná, měkká základní vrstva z objemu a potom dlouhé špičky zvané spiky, položené skrz ni na body předem označené. Těžké je držet velmi lehkou ruku a nezapomínat, co přírodní řasa pod tím unese.",
    "Článek vychází z lekce VaraaAi Academy „Mega volume a wispy: krok za krokem“ z kurzu Řasy. Projdete dvanáct kroků wispy sady na objemovém nebo mega volume základu a potom wet look. Navazuje na klasiku, objem a lash mapping, takže si nejdřív pusťte video níže a trénujte na cvičné hlavě.",
  ],
  sections: [
    {
      id: "z-ceho-se-wispy-sada-sklada",
      title: "Z čeho se wispy sada skládá",
      blocks: [
        { p: "Wispy má dvě vrstvy. **Základní vrstvu** tvoří krátké, měkké objemové nebo mega vějířky, které rovnoměrně pokrývají celou linii řas. **Spiky** jsou dlouhé špičky: několik řas těsně uzavřených do jednoho bodu, delších než základ, rovnoměrně rozmístěných, které vytvářejí vzdušný, nerovnoměrný okraj." },
        { p: "Tři věci platí po celou návštěvu, ať je styl jakýkoli:" },
        {
          ul: [
            "Oči klientky zůstávají zavřené.",
            "Každý vějířek a každý spike patří na právě jednu přírodní řasu.",
            "Lepidlo se nikdy nedotkne kůže.",
          ],
        },
        { p: "Proč husté styly tak snadno přetíží přírodní řasy a o kolik lehčí musí být na slabých řasách, vysvětluje článek [mega volume, wispy a wet look řasy](lesson:mi-mega-wispy-hieu-dung). Tento článek je jen o rukou." },
      ],
    },
    {
      id: "konzultace-a-vyber-vzhledu-podle-prirodnich-ras-klientky",
      title: "Konzultace a výběr vzhledu podle přírodních řas klientky",
      blocks: [
        { p: "Ukažte klientce ukázkové fotografie a domluvte se na dvou věcech: jak dramatická sada bude a jak výrazné budou spiky. Hned na začátku vysvětlete rozvrh doplnění, obvykle po 2–3 týdnech." },
        { img: { src: img("tu-van-chon-kieu-mi-wispy-voi-anh-mau"), alt: "Stylistka řas drží tablet s ukázkovou fotografií oka, zatímco blond klientka sedící v krémovém křesle se na ni dívá a usmívá se", caption: "Hustotu a výraznost spiků si podle ukázkových fotografií domluvte dřív, než si klientka lehne." } },
        { p: "Potom si pozorně prohlédněte přírodní řasy. Silné, dlouhé a tlusté řasy unesou plný vzhled. Jemné nebo řídké řasy dostanou lehčí verzi: méně řas ve vějířku, kratší spiky a méně jich. Řekněte to klientce předem, aby ji nic nepřekvapilo, až otevře oči." },
        { note: "Délky a počty řas ve vějířku v tomto článku jsou jen příklady. Skutečná mapa se vždy řídí očima klientky a tím, co její přírodní řasy unesou, tabulkou výrobce řas a pokyny výrobce lepidla. Pravidla pro kosmetické služby se v jednotlivých zemích liší a tento článek není povolení.", kind: "warn", title: "Než použijete tato čísla" },
      ],
    },
    {
      id: "cisla-ktera-si-u-wispy-ras-zapamatovat",
      title: "Čísla, která si u wispy řas zapamatovat",
      blocks: [
        {
          table: {
            head: ["Co", "Údaj", "Poznámka"],
            rows: [
              ["Spike oproti základu", "Asi o 1–3 mm delší", "Záleží na vzhledu, nikdy víc, než unese přírodní řasa"],
              ["Spodek vějířku od víčka", "Asi 0,5–1 mm", "Lepidlo ani prodloužení se nikdy nedotknou kůže"],
              ["Doplnění", "Obvykle po 2–3 týdnech", "Čím hustší styl, tím pravidelnější doplnění"],
            ],
          },
        },
        { p: "Husté styly zaberou čas a vyžadují velmi lehkou ruku. Pomalu a správně je lepší než rychle a pak řasy znovu odstraňovat." },
      ],
    },
    {
      id: "jak-udelat-wet-look-rasy",
      title: "Jak udělat wet look řasy",
      blocks: [
        { p: "Wet look nepotřebuje otevřenou základní vrstvu. Celá linie řas používá uzavřené vějířky: řasy jsou stlačené do špiček, každá je nalepená na jedné přírodní řase a rozmístěná těsně vedle sebe podél linie řas. Špičky se dělají stejně jako spiky v kroku 8." },
        {
          ul: [
            "Špičky musí zůstat zřetelně oddělené, každá na jedné přírodní řase. Slepené špičky jsou slepené řasy, ne wet look, a musí se hned oddělit.",
            "Lepidlo zůstává jen u spodku. Lepidlo, které se vyšplhá po řasách, změní špičku v tuhou tyčinku, zatímco uzavřený vějířek má zůstat měkký.",
          ],
        },
      ],
    },
    {
      id: "caste-chyby-u-wispy-a-mega-volume-ras",
      title: "Časté chyby u wispy a mega volume řas",
      blocks: [
        {
          table: {
            head: ["Chyba", "Proč vzniká", "Jak ji opravit"],
            rows: [
              ["Spiky nahromaděné u sebe, na jednom místě husté a na jiném řídké", "Předem nebyly označeny body; spiky šly tam, kde bylo místo", "Hned po mapování rovnoměrně označte podložku body a spiky lepte na body"],
              ["Základní vějířek a spike na jedné řase", "U bodu nezůstala volná přírodní řasa", "Při základu nechte u každého bodu volnou jednu silnou přírodní řasu"],
              ["Široký nebo šikmý spodek vějířku", "Při uzavírání spodku nebyla ruka dost lehká", "Vějířek vyhoďte a udělejte nový"],
              ["Velká kulička lepidla na spodku vějířku", "Hluboké namáčení místo dotyku okraje kapky", "Vějířek vyhoďte, udělejte nový a lepidla se dotkněte velmi lehce"],
              ["Přírodní řasa se ohýbá dolů nebo kroutí", "Vějířek nebo spike je pro tu řasu příliš těžký nebo dlouhý", "Odstraňte ho a nahraďte lehčím a kratším vějířkem"],
            ],
          },
        },
        { note: "U hustých sad, jako je mega volume, se mnoho slepených řas ukáže teprve z boku. Až projedete pinzetou shora, skloňte se do úrovně očí klientky a ještě jednou se podívejte podél linie řas z boku.", kind: "tip", title: "Dívejte se ze dvou úhlů" },
      ],
    },
    {
      id: "pece-o-wispy-a-mega-volume-rasy-doma",
      title: "Péče o wispy a mega volume řasy doma",
      blocks: [
        { p: "Základní péče je stejná jako u [klasické sady](lesson:mi-classic):" },
        {
          ul: [
            "Řasy držte v suchu tak dlouho, jak doporučuje výrobce lepidla.",
            "Žádné přípravky na olejové bázi u kořínků řas.",
            "Každý den řasy pročesávejte.",
            "Netřít.",
          ],
        },
        { p: "Husté styly potřebují ještě dva body. Husté řasy snadno zachycují u spodku nečistoty a mastnotu, proto je má klientka jemně čistit přípravkem bez oleje, tak jak jí ukážete. A potřebuje pravidelná doplnění, ne příliš daleko od sebe." },
        { note: "Hotové řasy vyfotografujte shora i z boku a fotografie uložte s mapou řas do poznámek v [profilu klientky](lesson:khach-hang) ve VaraaAi. Při dalším doplnění pak můžete porovnat rytmus spiků a zdraví přírodních řas.", kind: "tip", title: "Fotografie a mapa pro další doplnění" },
        { p: "[Termín](lesson:lich-hen) doplnění objednejte, než klientka odejde. Pokud salon přijímá online rezervace, zaslouží si hustý styl vlastní délku ve [službách](lesson:dich-vu), protože trvá déle než běžná objemová sada." },
      ],
    },
  ],
  howTo: {
    title: "Jak udělat wispy řasy na objemovém nebo mega volume základu krok za krokem",
    id: "jak-udelat-wispy-rasy-na-objemovem-nebo-mega-volume-zakladu",
    after: "konzultace-a-vyber-vzhledu-podle-prirodnich-ras-klientky",
    lead: "Dvanáct kroků v pořadí z videa k lekci. Základní vrstva musí být úplně hotová, než se nalepí první dlouhá špička.",
    supplies: [
      "Paletka s velmi jemnými řasami na základ, v pořadí podle mapy",
      "Paletka s delšími řasami na spiky, nebo hotové spiky od výrobce řas",
      "Lepidlo na řasy a jadeitový kámen s čerstvou kapkou lepidla",
      "Rovná pinzeta na oddělování, objemová pinzeta na výrobu vějířků",
      "Čistič řas, podložky pod oči a značicí pero",
      "Jednorázové kartáčky na řasy a vatové tyčinky",
    ],
    steps: [
      {
        name: "Konzultace a výběr vzhledu",
        text: "Prohlédněte si s klientkou ukázkové fotografie, domluvte hustotu a výraznost spiků a vysvětlete, že doplnění bude obvykle potřeba po 2–3 týdnech. Podle přírodních řas se rozhodněte mezi plným vzhledem a lehčí verzí a řekněte jí to předem.",
      },
      {
        name: "Příprava jako u klasické sady",
        text: "Zeptejte se na alergie, zajistěte klientce pohodlí, očistěte řasy, nalepte podložky a pročešte řasy. Je to úplně stejné jako v článku [příprava na prodloužení řas](lesson:mi-chuan-bi) a v praktické lekci klasiky; pokud to ještě nemáte zažité, vraťte se nejdřív k nim.",
      },
      {
        name: "Mapa a označení míst pro spiky",
        text: "Rozdělte zóny a zapište délky základu jako u [lash mappingu](lesson:mi-mapping). Potom přidejte malé, rovnoměrně rozmístěné body na podložku těsně pod linii řas: každý bod je jeden spike. Spiky bývají podle vzhledu asi o 1–3 mm delší než základ, ale nikdy delší, než přírodní řasa unese.",
        image: { src: img("danh-dau-cho-dat-spike-tren-mieng-lot"), alt: "Fialové pero v ruce v černé rukavici označuje řadu malých, rovnoměrně rozmístěných bodů na podložce pod okem, pod nimi jsou nakreslené čáry zón" },
      },
      {
        name: "Připravte si pracoviště",
        text: "Paletka s velmi jemnými řasami na základ v pořadí podle mapy a paletka s delšími řasami na spiky. Čerstvá kapka lepidla na jadeitovém kameni, rovná pinzeta na oddělování a objemová pinzeta na vějířky. Udržujte pořádek, aby ruce nemusely hledat a nevzali jste špatnou délku.",
        image: { src: img("khay-dung-cu-noi-mi-mega-volume-wispy"), alt: "Mramorový tác se zlatým lemem s paletkou o šesti páscích objemových řas, jadeitovým kamenem s kapkou lepidla, dvěma pinzetami, kartáčkem na řasy a černou lahvičkou lepidla" },
      },
      {
        name: "Vyrobte mega vějířky na základ",
        text: "Vyrobte je jako v článku [jak udělat objemové řasy](lesson:mi-volume): vezměte několik řas, posuňte pinzetu, rozevřete vějířek a uzavřete spodek. Mega vějířky mají víc a jemnějších řas, takže ruka musí být ještě lehčí. Spodek musí být úzký, uzavřený a skoro tak štíhlý jako jedna řasa; vějířek se širokým nebo šikmým spodkem vyhoďte a udělejte jiný.",
      },
      {
        name: "Vezměte velmi málo lepidla",
        text: "Dotkněte se spodkem vějířku jen okraje kapky lepidla, velmi lehce, a vytáhněte ho. U mega volume musí být množství ještě menší, protože přebytečné lepidlo udělá spodek těžký a tuhý a přilepí ho k sousední řase. Vějířek s velkou kuličkou lepidla na spodku patří do koše.",
        image: { src: img("cham-chan-fan-vao-mep-giot-keo"), alt: "Objemová pinzeta drží jemný vějířek, jehož spodek se lehce dotýká černé kapky lepidla na jadeitovém kameni, který leží v dlani v rukavici" },
      },
      {
        name: "Nalepte základní vrstvu a nechte místo pro spiky",
        text: "Oddělte právě jednu přírodní řasu a nalepte vějířek se spodkem asi 0,5–1 mm od víčka. Střídejte zóny, aby lepidlo mělo čas zatuhnout. U každého označeného bodu nechte volnou jednu silnou přírodní řasu, protože každá přírodní řasa nese jen jednu věc. Po tomto kroku je základ rovnoměrný a měkký, zatím bez dlouhých špiček.",
        image: { src: img("lop-nen-volume-deu-va-mem-truoc-khi-dat-spike"), alt: "Detailní záběr zavřeného oka s čerstvě hotovou objemovou základní vrstvou, řasy jsou husté a měkké s rovnoměrným okrajem, zatím bez dlouhých špiček" },
      },
      {
        name: "Vyrobte spiky",
        text: "Mnoho výrobců řas prodává hotové spiky a je v pořádku je použít. Chcete-li je vyrobit sami, vezměte několik řas, ale nerozevírejte je: držte je stlačené do jedné špičky, jak ukazuje váš školitel nebo výrobce řas. Špička musí být rovná a úhledná s úzkým spodkem a u spodku opět jen dotek lepidla.",
        image: { src: img("spike-mi-khep-thanh-mui-nhon-tren-nhip"), alt: "Ruka v černé rukavici drží zahnutou objemovou pinzetou spike z několika řas stlačených do jedné rovné špičky" },
      },
      {
        name: "Lepte spiky na body",
        text: "Každý spike nalepte na jednu z silných přírodních řas, které jste nechali volné, ve stejném směru jako základ a rovnoměrně rozmístěné. Spiky nahromaděné na jednom místě nebo husté tady a řídké jinde vypadají neučesaně a ztrácejí vzdušný efekt. Po prvním oku ustupte a podívejte se podél celé linie, zda je rytmus dlouhých špiček rovnoměrný.",
        image: { src: img("dat-spike-wispy-cach-deu-tren-lop-nen"), alt: "Detailní záběr zavřeného oka na bílé podložce, wispy linie řas s dlouhými špičkami rovnoměrně vyrůstajícími ze základu, nad nimi ruka stylistky s pinzetou" },
      },
      {
        name: "Zkontrolujte slepené řasy a zátěž",
        text: "Lehce projeďte rovnou pinzetou řasami od spodku ke špičkám: každý vějířek a spike musí stát samostatně na jedné přírodní řase a slepenou řasu hned oddělte. Potom se podívejte na zátěž každé řasy. U každé přírodní řasy, která se ohýbá dolů nebo kroutí, prodloužení odstraňte a nahraďte lehčím a kratším vějířkem. Dívejte se shora i z boku.",
      },
      {
        name: "Porovnejte obě oči od hlavy lehátka",
        text: "Stoupněte si k hlavě lehátka a podívejte se shora na obě oči najednou. Hustota, délka i poloha dlouhých špiček se musí na obou stranách shodovat jako v zrcadle. Cokoli nerovnoměrného opravte, dokud klientka ještě leží.",
        image: { src: img("so-hai-mat-tu-dau-giuong-sau-khi-noi-mi"), alt: "Pohled od hlavy lehátka dolů na obličej klientky se zavřenýma očima, pod oběma očima bílé podložky a vyvážené linie řas na každé straně" },
      },
      {
        name: "Dokončení, pokyny k péči a úklid",
        text: "Řasy znovu pročešte, velmi jemně sundejte podložky, dokud má klientka ještě zavřené oči, a nechte ji pomalu otevřít oči. Předejte pokyny k péči a domluvte doplnění. Po jejím odchodu patří použité kartáčky, tyčinky a podložky do uzavřeného koše a pinzety se vyčistí a vydezinfikují jako v článku [Nástroje po každé klientce](lesson:ve-sinh-dung-cu).",
        image: { src: img("go-mieng-lot-khi-mat-khach-van-nham"), alt: "Konec prstu v černé rukavici jemně nadzvedává bílou podložku pod okem klientky, oko je stále zavřené a hotová sada řas je na místě" },
      },
    ],
  },
  faq: [
    {
      q: "Dělá se u wispy řas nejdřív základní vrstva, nebo spiky?",
      a: "Nejdřív základní vrstva. Místa pro spiky se při kreslení mapy označí na podložce malými body a při základu necháte u každého bodu volnou jednu silnou přírodní řasu. Až je základ hotový, rovnoměrný a měkký, spiky se nalepí na řasy, které jste nechali volné.",
    },
    {
      q: "O kolik jsou wispy spiky delší než základ?",
      a: "Často asi o 1–3 mm, podle vzhledu, který si klientka zvolila. Je to jen vodítko: spike nesmí být nikdy delší, než unese přírodní řasa, na které je, a jemné nebo řídké řasy dostanou kratší spiky a méně jich.",
    },
    {
      q: "Dá se spike nalepit na základní vějířek?",
      a: "Ne. Každá přírodní řasa nese jen jednu věc, buď vějířek, nebo spike. Obojí na stejné řase ji přetíží, takže se ohne dolů a brzy vypadne.",
    },
    {
      q: "Čím se wet look liší od wispy?",
      a: "Wet look nepotřebuje otevřenou základní vrstvu. Celá linie řas používá vějířky uzavřené do špiček, každá je na jedné přírodní řase a jsou rozmístěné těsně vedle sebe podél linie řas. Špičky musí zůstat zřetelně oddělené; slepené špičky jsou slepené řasy a musí se hned oddělit.",
    },
    {
      q: "Jakou péči navíc potřebují mega volume a wispy řasy?",
      a: "Kromě toho, že se drží v suchu tak dlouho, jak doporučuje výrobce lepidla, nepoužívají se přípravky na olejové bázi u spodku, denně se pročesávají a netřou, má klientka s hustým stylem řasy jemně čistit přípravkem bez oleje, protože husté řasy zachycují u spodku nečistoty a mastnotu. Potřebuje také pravidelná doplnění, obvykle po 2–3 týdnech.",
    },
  ],
  related: ["mi-mega-wispy-hieu-dung", "mi-volume", "mi-mapping", "mi-dam-thao"],
};

export default article;

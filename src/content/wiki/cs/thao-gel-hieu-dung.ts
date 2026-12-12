import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thao-gel-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "poskozuje-sundavani-gel-laku-nehty",
  lesson: "thao-gel-hieu-dung",
  category: "nail",
  title: "Poškozuje sundávání gel laku nehty? Proč jsou nehty po gelu tenké a slabé a kdy potřebují pauzu",
  metaTitle: "Poškozuje sundávání gel laku nehty? Proč jsou tenké",
  metaDescription:
    "Poškozuje sundávání gel laku nehty? Proč nehet trpí při sundávání, ne při nanášení, odmáčecí a tvrdý gel, co dělá aceton s kůží a nehtem a kdy dát pauzu.",
  keyword: "poškozuje sundávání gel laku nehty",
  keywords: [
    "tenké a slabé nehty po gelu",
    "škodí strhávání gel laku nehtům",
    "jak dlouho nehtům trvá, než dorostou",
    "odmáčecí gel nebo tvrdý gel",
    "škodí aceton kůži",
    "mají nehty dostat pauzu od gelu",
    "sundávání gelu bruskou",
  ],
  excerpt: "Většina poškození nehtů vzniká při sundávání, ne při nanášení gelu. Na vině je strhávání a škrábání. Proč tomu tak je a jak gel sundat, aby nehty zůstaly silné a zdravé.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("u-acetone-thao-gel-quan-giay-bac-nam-ngon"),
    alt: "Ruka klientky leží na opěrce pod paží, všech pět konečků prstů je pevně zabaleno do alobalu k odmáčení gelu, vedle stojí malé přesýpací hodiny",
  },
  takeaways: [
    "Většina poškození nehtů vzniká **při sundávání**, ne při nanášení. Na vině je strhávání a škrábání, ne samotný gel.",
    "Ztenčený nehet znovu nezesílí. Nehty rostou asi 3 mm za měsíc, zcela nový nehet tedy trvá zhruba 4–6 měsíců.",
    "Před začátkem zjistěte, co je na nehtech: **odmáčecí gel** v acetonu změkne, **tvrdý gel** se nerozpouští a musí se odpilovat.",
    "Gel se musí nafouknout, popraskat a odejít sám. Kde ještě drží, znovu zabalte a odmáčejte déle; nikdy neškrábejte.",
    "Aceton je vysoce hořlavý, včetně par: pracujte při větrání, daleko od plamenů a zdrojů tepla a lahev zavřete hned po použití.",
  ],
  intro: [
    "Poškozuje sundávání gel laku nehty? Tato otázka obvykle přijde po sadě, která nechala nehty tenké, drsné a bolavé. Klientka si sedne, natáhne ruce a řekne, že měla v poslední době tak slabé nehty, že to musí být gelem. Zeptáte-li se víc, ukáže se, že minule uviděla odlepený roh a celé to doma strhla, nebo že to spěchající manikérka seškrábala zatlačovačem. Ve většině případů nehet ničí špatný způsob sundání gelu, ne gel samotný.",
    "Tento článek vychází z lekce „Sundání gelu: porozumět mu, aby nehet přežil“ z kurzu Nehty ve VaraaAi Academy, což je teoretická polovina tématu sundávání gelu. Pochopíte, co se děje s nehtovou plotýnkou při strhávání gelu, proč se musí prolomit top coat, co aceton dělá s kůží a nehtem a kdy klientce doporučit, aby nehtům dala pauzu. Praktické kroky najdete v článku [Jak sundat gel lak](lesson:thao-gel).",
  ],
  sections: [
    {
      id: "proc-jsou-nehty-po-sundani-gelu-tenke-a-slabe",
      title: "Proč jsou nehty po sundání gelu tenké a slabé",
      blocks: [
        { p: "Nehtová plotýnka se skládá z keratinu v mnoha velmi tenkých vrstvách, naskládaných jako stránky knihy. Vytvrzený gel se pojí s horní vrstvou velmi pevně, často pevněji, než se spolu drží vrstvy nehtu." },
        { p: "Takže když se gel strhne, neodejde čistě. Odtrhne se sebou několik vrstev přirozeného nehtu a zanechá bílé, drsné skvrny na nehtu, který je teď tenký a slabý. Silné škrábání kovovým zatlačovačem způsobí stejné poškození jinou cestou." },
        { img: { src: img("mong-mong-san-trang-sau-khi-cao-gel"), alt: "Detail nehtu poté, co byl gel seškrábán, povrch je skvrnitý od drsných bílých plošek a zbylo na něm pár vloček červeného gelu", caption: "Výsledek odtržení silou: bílý, drsný povrch tam, kde zmizely horní vrstvy nehtu." } },
        { img: { src: img("tu-lot-son-gel-o-nha"), alt: "Detail dvou rukou ženy, nehet jednoho prstu podlamuje a odlupuje červený gel lak z nehtu druhé ruky", caption: "Co nedělat: všimnout si odlepeného rohu a strhnout zbytek." } },
        { note: "Odlepený roh není pozvánka k odpáčení zbytku. Zbývající gel je s přirozeným nehtem pořád pevně spojený.", kind: "warn", title: "Odlepený gel ještě nepustil" },
      ],
    },
    {
      id: "mohou-tenke-nehty-znovu-zesilit-a-jak-dlouho-trva-nez-dorost",
      title: "Mohou tenké nehty znovu zesílit a jak dlouho trvá, než dorostou",
      blocks: [
        { p: "Část nehtu, která byla ztenčena, znovu nezesílí. Nehtová plotýnka je mrtvá tkáň; nehojí se jako kůže. Jedinou cestou zpět je počkat, až doroste nový nehet a nahradí ji." },
        { p: "Nehty rostou pomalu, jen asi 3 mm za měsíc. To znamená, že zcela nový nehet trvá čtyři až šest měsíců. Jedna minuta rychlého strhávání a klientka za ni platí půl roku." },
        { p: "Toto číslo je také upřímnou odpovědí, když se klientka zeptá, kdy budou její nehty zase pevné. Olej zabraňuje vysychání nehtu a kůže, ale ztracený nehet nenahradí." },
      ],
    },
    {
      id: "odmaceci-gel-a-tvrdy-gel-proc-na-rozdilu-pri-sundavani-zalez",
      title: "Odmáčecí gel a tvrdý gel: proč na rozdílu při sundávání záleží",
      blocks: [
        { p: "Abyste gel sundali správně, musíte nejdřív vědět, co je na nehtu. Jsou dvě skupiny a odstraňují se úplně jinak." },
        {
          table: {
            head: ["Skupina", "Co zahrnuje", "Jak se sundává"],
            rows: [
              ["Odmáčecí gel", "Většina gel laků a některé měkké stavební gely", "Odmáčet v acetonu, dokud nezměkne, a pak jemně odsunout"],
              ["Tvrdý gel", "Přípravky, které aceton nerozloží, jak dlouho se odmáčejí", "Odpilovat do tenka a nechat tenkou vrstvu báze"],
            ],
          },
        },
        { p: "Pokud klientka přijde z jiného salonu a nevíte, co má na nehtech, zeptejte se jí, nejdřív vyzkoušejte na jednom nehtu a vždy si přečtěte pokyny výrobce k sundávání." },
        { h3: "Top coat je pláštěnka celé sady" },
        { p: "Top coat je vyroben tak, aby odolával chemii a škrábancům. Když je top coat neporušený, aceton dovnitř nemůže; po půl hodině odmáčení je gel pořád nedotčený, manikérka je netrpělivá a sáhne po zatlačovači. Proto před odmáčením lehce pilujte pilníkem 180, dokud nezmizí všechen lesk. Pilujte jen top coat: přestaňte, jakmile se prach zbarví do barvy laku, a nikdy nepilujte do přirozeného nehtu." },
        { img: { src: img("lop-top-gel-da-dua-mat-do-bong"), alt: "Detail červeného gelového nehtu, který byl lehce zapilovaný, povrch je rovnoměrně matný bez lesku, koneček prstu podpírá černá rukavice", caption: "Top coat je prolomený: rovnoměrně matný povrch, do kterého aceton může proniknout." } },
        { h3: "Nechte pracovat chemii, ne ruce" },
        { p: "Polštářek namočený v acetonu se přiloží přesně na nehet a pak se pevně zabalí do alobalu nebo přidrží klipem. Odmáčení obvykle trvá 10–15 minut, ale každá značka je jiná, takže se řiďte pokyny přípravku. Po otevření by se gel měl nafouknout a sám popraskat a jemné odsunutí dřevěnou tyčinkou ho posune dolů. Kde ještě drží, neškrábejte. Znovu zabalte a odmáčejte o pár minut déle. Dalších pět minut trpělivosti zachrání klientce nehet." },
        { h3: "Sundávání gelu bruskou" },
        { p: "Bruska je jen pro řádně vyškolené ruce. V nejisté ruce může během několika vteřin proříznout přirozený nehet: klientka cítí pálení a na nehtu zůstanou rýhy a kroužky. Ti, kdo to dělají správně, dodržují jedno pravidlo: nesundávat vše, vždy nechat velmi tenkou vrstvu báze. Tato vrstva přirozený nehet chrání a dorůstá s ním. Pokud nemáte s bruskou zkušenost, pilujte ručně. Je to pomalejší, ale bezpečné." },
        { img: { src: img("thao-gel-bang-may-mai"), alt: "Ruka v rukavici drží bruskou, jejíž válcový nástavec se dotýká povrchu červeného gelového nehtu klientky", caption: "Bruska sundává gel velmi rychle, a proto je jen pro vyškolené manikérky." } },
      ],
    },
    {
      id: "co-aceton-dela-s-kuzi-a-nehty-a-proc-ho-drzet-daleko-od-plam",
      title: "Co aceton dělá s kůží a nehty a proč ho držet daleko od plamene",
      blocks: [
        { p: "Aceton gel sundá velmi dobře, ale také vysává z kůže a nehtů tuk a vodu. Proto vypadají nehty po sundání bílé a suché. Je to dočasné odvodnění, ne poškození, a pomáhá olej." },
        { img: { src: img("mong-that-kho-trang-sau-khi-thao-gel"), alt: "Detail holého přirozeného nehtu s matným, lehce bledým povrchem, koneček prstu podpírá ruka v černé rukavici", caption: "Nehet těsně po sundání gelu často vypadá trochu bílý a suchý z dočasného odvodnění." } },
        { p: "Dva způsoby, jak snížit vliv acetonu na kůži:" },
        {
          ul: [
            "Před odmáčením naneste olej nebo krém na kůži kolem nehtu, mimo nehtovou plotýnku.",
            "Používejte jen malý polštářek, přesně velký jako nehet. Nenechte chemii zaplavit celý prst.",
          ],
        },
        { h3: "Dvě věci o acetonu, které je třeba znát nazpaměť" },
        {
          ol: [
            "**Aceton je vysoce hořlavý a jeho páry se také vznítí.** U stolu na sundávání: žádné svíčky, žádný plamen, žádné kouření. Aceton nikdy nezahřívejte nad plamenem ani v mikrovlnné troubě.",
            "**V uzavřené místnosti způsobují páry acetonu bolesti hlavy a závratě.** Zapněte větrání, lahev zavřete hned po použití a použitou vatu dejte do koše s víkem.",
          ],
        },
        { img: { src: img("chai-acetone-va-nen-dang-chay-tren-ban"), alt: "Skleněná pumpička s čirou tekutinou na kamenném stole s vatovými polštářky a alobalem, těsně vedle hoří svíčka", caption: "Scéna, která u stolu na sundávání nemá místo: hořící svíčka vedle lahve s acetonem." } },
      ],
    },
    {
      id: "prach-z-gelu-a-rukavice-cast-ktera-chrani-vas",
      title: "Prach z gelu a rukavice: část, která chrání vás",
      blocks: [
        { p: "Při pilování nebo broušení gelu se do vzduchu dostává prach. Pokud gel nebyl úplně vytvrzený, prach stále obsahuje nevytvrzený materiál, který způsobuje alergie. Tento druh alergie přichází pomalu, ale jakmile ji máte, bývá to většinou na celý život." },
        {
          ul: [
            "Při sundávání gelu noste rukavice.",
            "Pokud máte odsávání prachu, použijte ho.",
            "Prach nesmetejte holou rukou a nefoukejte ho.",
            "Nitrilové rukavice se v acetonu rychle rozkládají, proto je vyměňte, jakmile jsou mokré.",
          ],
        },
        { img: { src: img("dua-gel-tren-mieng-hut-bui-tai-ban"), alt: "Nehtová designérka v roušce a černých rukavicích pilníkem upravuje nehet klientky přímo nad kulatým otvorem odsávání prachu zabudovaným ve stole" } },
        { p: "Jak vzniká alergie na gel, vysvětluje článek [Alergie a chemické látky](lesson:di-ung-hoa-chat) a výběr a výměnu rukavic článek [Hygiena rukou, rukavice a ochranné oděvy](lesson:rua-tay-gang-tay)." },
      ],
    },
    {
      id: "kdy-dat-nehtum-pauzu-od-gelu",
      title: "Kdy dát nehtům pauzu od gelu",
      blocks: [
        { p: "Sundání gelu není konec práce. Je to jediný okamžik, kdy vidíte přirozený nehet klientky, proto se dobře podívejte." },
        {
          table: {
            head: ["Co vidíte", "Co dělat"],
            rows: [
              ["Lehce bílý, suchý nehet, nebolestivý", "Dočasné odvodnění. Naneste olej; zdravý nehet se může dělat znovu"],
              ["Tenký, měkký nehet, který bolí při tlaku", "Doporučte na čas pauzu od gelu s denním olejem"],
              ["Plotýnka odlučující se od lůžka, zelené nebo žluté zabarvení, ztluštění, drolení; kůže kolem nehtu oteklá, zarudlá, bolestivá nebo s hnisem", "Přestaňte, nelakujte přes to, abyste to zakryli, a doporučte lékaře"],
            ],
          },
        },
        { p: "Mnoho lidí říká, že nehty potřebují pauzu, aby „dýchaly“. Ve skutečnosti nehty nedýchají; živí je krev zespodu. Pauzu nehet potřebuje proto, aby poškozená část měla čas úplně dorůst." },
        { img: { src: img("mong-doi-mau-tach-nen-sau-khi-thao-gel"), alt: "Detail přirozeného nehtu se zažloutlou oblastí, která se po straně lehce odlučuje, koneček prstu podpírá černá rukavice", caption: "Změněný nehet odlučující se od lůžka: nezakrývejte ho lakem; doporučte lékaře." } },
        { p: "Manikérky nejsou lékařky: nediagnostikujeme a neléčíme. Řekněte klientce jemně, co vidíte, a navrhněte kontrolu. Jak to říct, aby se neurazila, popisuje článek [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "hygiena-po-sundani-a-poznamky-na-pristi-navstevu",
      title: "Hygiena po sundání a poznámky na příští návštěvu",
      blocks: [
        { p: "Alobal, vata, dřevěné tyčinky a pilníky: nová sada pro každou klientku, po použití se vyhodí. Kovové zatlačovače se umyjí, vydezinfikují a vysterilizují jako každý jiný kovový nástroj. Opakovaně použitelné klipy na odmáčení se po každé klientce vyčistí a vydezinfikují. Pravidla pro chemii, větrání a odpad se liší podle země a města, proto se zeptejte zdravotního úřadu tam, kde pracujete." },
        { p: "Typ gelu na nehtech klientky a stav nehtů po sundání stojí za to zapsat. Ve VaraaAi je zapište do [knihy klientek](lesson:khach-hang), abyste příště nemuseli zkoušet znovu, a [přidejte sundání gelu jako službu](lesson:dich-vu) s vlastním časem, aby nikdo nemusel spěchat." },
        { note: "Dobrá manikérka je ta, jejíž klientky mají po mnoha letech s gelem nehty stejně silné a zdravé jako první den. Sundání gelu nevyžaduje silné ruce. Vyžaduje pochopení a trpělivost.", kind: "tip", title: "Míra dovednosti" },
      ],
    },
  ],
  faq: [
    {
      q: "Poškozuje sundávání gelu nehty?",
      a: "Při správném provedení přirozený nehet nezeslabí. Většina poškození vzniká, když se gel strhává nebo škrábe, protože vytvrzený gel odtrhne se sebou horní vrstvy nehtové plotýnky. Správné sundání znamená prolomit top coat, odmáčet v acetonu dost dlouho a nechat gel odejít sám.",
    },
    {
      q: "Je špatné strhávat gel lak doma?",
      a: "Ano. Vytvrzený gel se drží horních vrstev keratinu velmi pevně, takže při strhávání gelu se strhává i skutečný nehet. Na nehtu zůstanou bílé, drsné skvrny a nehet je tenký a slabý. Když se roh odlepí, nejlepší je vrátit se do salonu a nechat gel správně sundat.",
    },
    {
      q: "Jak dlouho se nehty po sundání gelu zotavují?",
      a: "Ztenčený nehet znovu nezesílí; musí dorůst a být nahrazen novým nehtem. Nehty rostou asi 3 mm za měsíc, takže zcela nový nehet trvá zhruba 4–6 měsíců. Mezitím každý den používejte olej.",
    },
    {
      q: "Proč se mi gel po odmáčení v acetonu nesundá?",
      a: "Existují dva běžné důvody. Buď nebyl top coat propilovaný, takže aceton nemohl dovnitř, nebo je přípravek tvrdý gel, který se v acetonu nerozpouští a musí se odpilovat. V žádném případě ho nesundávejte silou škrábáním.",
    },
    {
      q: "Jsou bílé, suché nehty po sundání gelu poškozené?",
      a: "Většinou ne. Aceton vysává z kůže a nehtů tuk a vodu, takže čerstvě odkrytý nehet vypadá bílý a suchý z dočasného odvodnění. Pomáhá olej. Nehet, který je tenký, měkký a bolí při tlaku, je znamení, že potřebuje pauzu.",
    },
    {
      q: "Potřebují nehty pauzu od gelu, aby dýchaly?",
      a: "Nehty nedýchají; živí je krev zespodu. Zdravý nehet se může dělat znovu hned po sundání. Tenký nebo bolavý nehet by měl mít od gelu na čas pauzu, aby poškozená část měla čas dorůst.",
    },
  ],
  related: ["thao-gel", "gel-hieu-dung", "son-gel", "builder-gel-hieu-dung"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/say-tao-kieu-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-spravne-foukat-vlasy",
  lesson: "say-tao-kieu-hieu-dung",
  category: "hair",
  title: "Jak správně foukat vlasy bez poškození: proč vlasy září, drží tvar a vydrží teplo",
  metaTitle: "Jak správně foukat vlasy: lesk, tvar a bezpečné teplo",
  metaDescription:
    "Foukání vysvětleno: proč tryska míří dolů, proč nejdřív předsušit, kulatý a plochý kartáč, studený vzduch, sušení kudrnatých vlasů a bezpečné používání tepla.",
  keyword: "jak správně foukat vlasy",
  keywords: [
    "poškozuje foukání vlasy",
    "proč mám po foukání krepaté vlasy",
    "k čemu je tlačítko studeného vzduchu na fénu",
    "kulatý nebo plochý kartáč",
    "ochrana vlasů před teplem před foukáním",
    "jak foukat kudrnaté vlasy difuzérem",
    "jak foukat vlasy, aby nebyly suché a lámavé",
  ],
  excerpt: "Vlasy drží tvar, až když jsou úplně suché a studené, a září, když vzduch proudí po vlasu dolů. Tyto dvě skutečnosti vysvětlují většinu toho, co kadeřnice dělá s kartáčem a fénem.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-toc-say-toc-dai-bang-luoc-tron-va-may-say"),
    alt: "Kadeřnice zvedá kulatým kartáčem partii na temeni klientky a suší ji černým fénem, zatímco se dlouhovlasá blond klientka usmívá v zrcadle ve zlatém rámu",
  },
  takeaways: [
    "Mokré vlasy se snadno tvarují. Nový tvar si drží, až když jsou **úplně suché a studené**, takže studený vzduch je skutečný krok úpravy.",
    "Tryska míří vždy **po vlasu dolů**. Vzduch foukaný nahoru zvedá kutikulu a vlasy jsou krepaté a matné.",
    "Než sáhnete po kartáči, rukou vlasy předsušte asi na sedmdesát až osmdesát procent: je to rychlejší a vlasy dostanou méně tepla.",
    "Plochý kartáč je na rovné, hladké vlasy; kulatý na objem, podhnuté konečky a vlny. Přírodní kudrny, které chcete zachovat, potřebují difuzér a žádné kartáčování.",
    "Nikdy netlačte trysku na pokožku hlavy, nedržte ji příliš dlouho na jednom místě a ptejte se klientky, zda to není příliš horké.",
  ],
  intro: [
    "Jak správně foukat vlasy bez poškození? Nezačíná to u kulatého kartáče. Začíná to dvěma stručnými fakty o samotných vlasech: mokré vlasy se snadno přetvarují a nový tvar drží, až když jsou suché a studené, a povrch každého vlasu je pokrytý šupinkami, které leží od kořínku ke špičce. Kdo tyto dvě skutečnosti chápe, sám si odpoví, proč vlasy po sušení krepatí, proč účes do hodiny splaskne a jak sušit, aniž by vlasům uškodil.",
    "Článek vychází z lekce VaraaAi Academy „Foukání: porozumět mu pro hladké, lesklé vlasy bez poškození“ z kurzu Kadeřnictví. Foukaná je poslední krok každé kadeřnické služby a klientky podle těch posledních minut často posuzují celou návštěvu: krásný střih vysušený do krepata jim stejně krásně nepřipadá. Na konci pochopíte důvod každého pohybu. Postup krok za krokem na dlouhých vlasech je v článku [jak foukat vlasy přes kulatý kartáč](lesson:say-tao-kieu).",
  ],
  sections: [
    {
      id: "proc-foukani-tvaruje-vlasy-a-proc-uces-splaskne",
      title: "Proč foukání tvaruje vlasy a proč účes splaskne",
      blocks: [
        { p: "Když jsou vlasy mokré, voda uvolňuje drobné vazby uvnitř každého vlasu. V tu chvíli se vlasy snadno ohnou do požadovaného tvaru. Jak vlasy schnou a chladnou, vazby se znovu zavřou a nový tvar udrží." },
        { p: "Z toho plynou dva důsledky, se kterými kadeřnice pracuje každý den:" },
        {
          ul: [
            "**Aby účes držel, vlasy musí být úplně suché a studené.** Jakákoli vlhkost zbylá u kořínků nebo v zátylku a účes splaskne.",
            "**Když se vlasy znovu namočí nebo přijdou do styku s vlhkým vzduchem, účes postupně zmizí.** To je povaha vlasů, ne chyba toho, kdo je sušil.",
          ],
        },
      ],
    },
    {
      id: "proc-mam-po-foukani-krepate-vlasy-kutikula-a-proudeni-vzduch",
      title: "Proč mám po foukání krepaté vlasy: kutikula a proudění vzduchu",
      blocks: [
        { p: "Povrch každého vlasu tvoří kutikula, vrstva překrývajících se šupinek jako tašky na střeše, ukazujících od kořínku ke špičce. Směr vzduchu rozhoduje o tom, jak šupinky leží." },
        {
          table: {
            head: ["Proudění vzduchu", "Kutikula", "Jak vlasy vypadají"],
            rows: [
              ["Po vlasu dolů, od kořínku ke špičce", "Leží naplocho", "Světlo se odráží rovnoměrně, vlasy září"],
              ["Po vlasu nahoru, od špičky ke kořínku", "Zvedá se", "Krepaté a matné"],
            ],
          },
        },
        { p: "Tryska proto míří vždy po vlasu dolů, i když vlasy pro objem zvedáte. Když foukáte od konečků nahoru, vlasy okamžitě zkrepatí, přestože s nimi není nic v nepořádku." },
      ],
    },
    {
      id: "pred-kartacem-osuseni-rucnikem-ochrana-pred-teplem-a-predsus",
      title: "Před kartáčem: osušení ručníkem, ochrana před teplem a předsušení",
      blocks: [
        { p: "Dobrá foukaná začíná dřív, než se zapne fén. Ručníkem osušujte jemným přitlačením, ne třením. Rozčešte od konečků nahoru. Potom naneste ochranu před teplem, nastříkanou nebo rovnoměrně rozetřenou po délce a konečcích, v množství a způsobem podle návodu k přípravku." },
        { img: { src: img("tham-khan-ep-toc-uot-truoc-khi-say"), alt: "Kadeřnice stojící za klientkou jemně přitlačuje její mokré vlasy v krémovém ručníku, klientka sedí vzpřímeně před zrcadlem", caption: "Ručník přitlačujte od kořínků ke špičkám, bez tření." } },
        { note: "Ochrana před teplem snižuje poškození, ale nenahrazuje správnou techniku. Při příliš vysoké teplotě nebo když fén držíte příliš dlouho na jednom místě žádný přípravek vlasy nezachrání.", kind: "warn", title: "Přípravek nenahradí techniku" },
        { h3: "Nejdřív předsušte rukou" },
        { p: "Nesahejte hned po kulatém kartáči. Rukou vlasy předsušte asi na sedmdesát až osmdesát procent a teprve potom je rozdělte a použijte kartáč. Předsušení je mnohem rychlejší a vlasy dostanou méně tepla. Protahovat kartáč promočenými vlasy trvá dlouho a vlasy se hodně táhnou." },
        { p: "Vlasy se dělí jako při střihu, od zátylku nahoru. Každá partie je nejvýš tak široká jako kartáč a není příliš silná, aby vzduch prošel celou." },
      ],
    },
    {
      id: "kulaty-nebo-plochy-kartac-koncentrator-a-studeny-vzduch",
      title: "Kulatý nebo plochý kartáč, koncentrátor a studený vzduch",
      blocks: [
        {
          table: {
            head: ["Nástroj", "K čemu se používá", "Na co si dát pozor"],
            rows: [
              ["Široký plochý kartáč", "Rovné, hladké vlasy, rychle, malý objem", "Fén se pohybuje nad kartáčem, tryska míří dolů"],
              ["Velký kulatý kartáč", "Objem a měkce podhnuté konečky", "Mnoho jich má kovový nebo keramický válec, který se zahřívá; nepřikládejte ho k pokožce hlavy"],
              ["Malý kulatý kartáč", "Výraznější vlnky na konečcích", "Stejné upozornění na horký válec"],
              ["Koncentrátor", "Soustředí vzduch do úzkého pruhu tam, kde kartáč pracuje", "Při úpravě vždy nasazený"],
            ],
          },
        },
        { img: { src: img("say-toc-thang-bang-luoc-det"), alt: "Kadeřnice vede širokým plochým kartáčem dlouhou partii blond vlasů klientky přímo dolů, černý fén nad ním míří dolů", caption: "Plochý kartáč dává rovné, hladké vlasy s malým objemem." } },
        { p: "Koncentrátor míří rovnoběžně s kartáčem po vlasu dolů, pár centimetrů od něj. Fén sleduje kartáč od kořínků ke špičkám. Kartáč potřebuje dost napětí, aby vlasy vyšly hladké a lesklé, ale táhnete vlasy, ne hlavu klientky." },
        { note: "Pokud hlava klientky kartáč následuje, táhnete příliš. Povolte a berte menší partie.", kind: "tip", title: "Znamení, že táhnete příliš silně" },
        { h3: "K čemu je tlačítko studeného vzduchu" },
        { p: "Mnoho kadeřnic toto tlačítko přeskakuje. Když je partie usušená horkým vzduchem, nechte ji na kartáči, několik vteřin ji zchlazujte studeným vzduchem a teprve potom kartáč uvolněte. Vlasy si déle drží tvar, ve kterém zchladly. Když kartáč uvolníte, dokud jsou vlasy ještě horké, partie snadno povolí a splaskne." },
        { img: { src: img("giu-lon-toc-tren-luoc-tron-bam-gio-mat"), alt: "Detail blond partie navinuté na velkém kulatém kartáči u konečků, koncentrátor černého fénu míří na vlasy na kartáči", caption: "Partie zůstává na kartáči, dokud nezchladne." } },
      ],
    },
    {
      id: "objem-hladke-vlasy-podhnute-konecky-a-suseni-kudrnatych-vlas",
      title: "Objem, hladké vlasy, podhnuté konečky a sušení kudrnatých vlasů",
      blocks: [
        { p: "Tentýž kulatý kartáč dává různé výsledky podle toho, kde partii vzhledem k hlavě držíte." },
        {
          table: {
            head: ["Chcete", "Vlasy držte", "Sušte"],
            rows: [
              ["Objem u kořínků", "Partii zvedněte vysoko, proti směru, kterým leží", "Nejdřív kořínky, aby uschly ve zvednutém stavu"],
              ["Hladké, těsně u hlavy", "Partii veďte dolů, blízko hlavy", "Dolů od kořínků ke špičkám"],
              ["Podhnuté konečky, jako u bobu", "Kulatý kartáč pod partií", "U konečků kartáč otočte dovnitř"],
            ],
          },
        },
        { img: { src: img("say-cup-duoi-toc-bob-bang-luoc-tron"), alt: "Kadeřnice suší klientce blond bob po bradu velkým kulatým kartáčem, konečky jemně podhýbá dovnitř, fén míří shora dolů", caption: "Konečky dovnitř: kartáč jde pod partii a u konečků se otočí dovnitř." } },
        { h3: "Přírodní kudrny jsou jiné" },
        { p: "Pokud chce klientka kudrny zachovat, nepoužívejte kartáč a vlasy při sušení nerozčesávejte, protože se kudrny rozpadnou do krepatění. Použijte difuzér, velký kulatý nástavec s mnoha hroty, na nízký průtok vzduchu a střední teplotu. Vlasy zvedněte do misky difuzéru, chvíli je podržte v klidu a pak přejděte dál. Dokud nejsou úplně suché, dotýkejte se jich co nejméně." },
        { img: { src: img("toc-xoan-tu-nhien-giu-lon-sau-khi-say"), alt: "Žena se suchými kaštanovými prstýnky, zatímco kadeřnice konečky prstů jemně nadzvedává jednu skákavou kudrnu", caption: "Kudrny si drží tvar, když vlasy schnou bez kartáčování." } },
      ],
    },
    {
      id: "poskozuje-foukani-vlasy-teplo-vzdalenost-a-pokozka-hlavy",
      title: "Poškozuje foukání vlasy: teplo, vzdálenost a pokožka hlavy",
      blocks: [
        { p: "Teplo vlasům škodí, když je příliš vysoké pro dané vlasy, nebo když působí na jednom místě. Obojí je v rukou toho, kdo drží fén." },
        {
          ul: [
            "**Jemné, křehké, barvené nebo odbarvené vlasy:** střední teplo.",
            "**Husté, hrubé vlasy:** snesou víc tepla, ale fén se musí neustále pohybovat.",
            "**Každý typ vlasů:** nikdy netlačte trysku na pokožku hlavy a nedržte ji příliš dlouho na jednom místě.",
          ],
        },
        { note: "Pokožka hlavy, uši a zátylek se snadno popálí. Čas od času se klientky zeptejte, zda to není příliš horké, a fén používejte podle pokynů výrobce. Co dělat, když se klientka popálí, je v článku [první pomoc v salonu](lesson:xu-ly-su-co).", kind: "warn", title: "Popáleniny pokožky hlavy se skutečně stávají" },
        { p: "To, co tento článek popisuje, je běžná zkušenost z praxe. Každá země a každá škola má svůj způsob práce a lekce je pomůcka pro výuku, ne licence." },
      ],
    },
    {
      id: "drzeni-tela-kadernice-hygiena-kartacu-a-poznamky-o-klientce",
      title: "Držení těla kadeřnice, hygiena kartáčů a poznámky o klientce",
      blocks: [
        { p: "Den plný foukání mnoha klientek hodně zatěžuje ramena a zápěstí kadeřnice. Zvedněte křeslo klientky do výšky, ve které jsou vaše lokty pod rameny. Stůjte s rovnými zády, nohama mírně od sebe a rovnými zápěstími. Když to jde, střídejte ruce a vyberte si lehký fén." },
        { p: "Po každé klientce z kartáčů odstraňte všechny vlasy, umyjte je a dezinfikujte podle návodu k přípravku, jak je popsáno v článku [jak dezinfikovat nástroje](lesson:ve-sinh-dung-cu). Pravidelně je třeba čistit i filtr na zadní straně fénu: když se zanese prachem a vlasy, fén se víc zahřívá, ztrácí průtok vzduchu a dřív se opotřebuje." },
        { img: { src: img("go-toc-khoi-luoc-tron-sau-moi-khach"), alt: "Dvě ruce v černých rukavicích vytahují ocasem hřebenu vlasy z kulatého kartáče na kamenném pultu, vedle plochý kartáč a rozprašovač na ručníku" } },
        { p: "Foukaná je služba, která potřebuje vlastní čas. Ve VaraaAi [nastavte samostatné délky](lesson:dich-vu) pro „Střih + foukaná“ a „Jen foukaná“, aby se [kalendář rezervací](lesson:lich-hen) nezahltil. Do poznámek u klientky v sekci [Zákazníci](lesson:khach-hang) zapište kartáč, přípravky a styl, který má ráda, objem, nebo hladký účes, aby to příště věděl každý, kdo jí vlasy bude sušit." },
      ],
    },
  ],
  faq: [
    {
      q: "Jak správně foukat vlasy, aby se nepoškodily?",
      a: "Osušte ručníkem přitlačením, rozčešte, naneste ochranu před teplem podle návodu a rukou předsušte asi na sedmdesát až osmdesát procent, než použijete kartáč. Trysku držte po vlasu dolů a pořád ji pohybujte, na jemné nebo barvené vlasy používejte střední teplo a každou partii před uvolněním kartáče zchlaďte studeným vzduchem.",
    },
    {
      q: "Proč mám po foukání krepaté vlasy?",
      a: "Obvykle proto, že vzduch foukal nahoru od konečků ke kořínkům. Kutikula leží jako tašky na střeše od kořínku ke špičce a vzduch ve špatném směru ji zvedne, takže vlasy vypadají krepatě a matně. Trysku nasměrujte po vlasu dolů. U kudrnatých vlasů kudrny do krepatění rozbije i kartáčování při sušení.",
    },
    {
      q: "K čemu je tlačítko studeného vzduchu na fénu?",
      a: "Zchladí partii, kterou jste právě usušili, dokud je ještě na kartáči. Vlasy drží tvar, když jsou suché a studené, takže několik vteřin studeného vzduchu před uvolněním kartáče prodlouží životnost účesu. Když kartáč uvolníte, dokud jsou vlasy ještě horké, partie snadno povolí a splaskne.",
    },
    {
      q: "Poškozuje foukání vlasy?",
      a: "Může, pokud je teplo příliš vysoké nebo fén zůstane příliš dlouho na jednom místě. Jemné, křehké, barvené nebo odbarvené vlasy mají dostat střední teplo; husté snesou víc, ale fén se musí pořád pohybovat. Ochrana před teplem poškození snižuje, ale nenahrazuje správnou techniku.",
    },
    {
      q: "Použít kulatý, nebo plochý kartáč?",
      a: "Široký plochý kartáč je na rovné, hladké vlasy, rychle a s malým objemem. Kulatý kartáč je na objem, podhnuté konečky nebo vlny: velký dává měkké podhnutí, malý víc vlnek. Kulaté kartáče s kovovým nebo keramickým válcem se zahřívají, proto je nepřikládejte k pokožce hlavy.",
    },
    {
      q: "Jak sušit přírodně kudrnaté vlasy, aby kudrny zůstaly?",
      a: "Použijte difuzér na nízký průtok vzduchu a střední teplotu. Vlasy zvedněte do misky difuzéru, chvíli je podržte v klidu a pak přejděte dál, dotýkejte se jich co nejméně a nekartáčujte je, dokud nejsou úplně suché.",
    },
  ],
  related: ["say-tao-kieu", "cat-nu-tang-hieu-dung", "cat-mai-hieu-dung", "ve-sinh-dung-cu"],
};

export default article;

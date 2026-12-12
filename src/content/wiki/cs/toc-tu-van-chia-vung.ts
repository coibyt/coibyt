import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/toc-tu-van-chia-vung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-rozdelit-vlasy-pred-strihanim",
  lesson: "toc-tu-van-chia-vung",
  category: "hair",
  title: "Jak rozdělit vlasy před stříháním: 12 kroků od konzultace a mytí po sedm čistých partií",
  metaTitle: "Jak rozdělit vlasy před stříháním: 12 kroků, 7 partií",
  metaDescription:
    "Krok za krokem před střihem: krční pásek, konzultace s orientačními body, kontrola pokožky hlavy, mytí a oplach, rozčesání od konečků, pěšinky a sedm partií.",
  keyword: "jak rozdělit vlasy před stříháním",
  keywords: [
    "rozdělení vlasů na sedm partií",
    "jak udělat pěšinku ve vlasech",
    "jak rozčesat mokré vlasy",
    "jak umýt vlasy klientce v salonu",
    "rozdělení vlasů pro začátečníky",
    "krční pásek při stříhání",
    "příprava vlasů před střihem",
  ],
  excerpt: "Od chvíle, kdy si klientka sedne, až po umyté vlasy rozdělené na sedm partií a připravené ke střihu. Dvanáct kroků, včetně toho, jak vést každou pěšinku.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-toc-keo-toc-ra-sau-xem-dang-mat-khach"),
    alt: "Kadeřnice s hnědým bobem stojí za klientkou a oběma rukama jí sbírá dlouhé blond vlasy dozadu, aby v zrcadle viděla tvar obličeje a linii vlasů",
  },
  takeaways: [
    "Než zapnete pláštěnku, ovažte **jednorázový krční pásek**, aby se pláštěnka nikdy nedotýkala kůže klientky.",
    "Konzultaci a kontrolu vlasů a pokožky hlavy dělejte **na suchých vlasech**; délku domluvte orientačním bodem a řekněte ji klientce zpět.",
    "Vodu nejdřív vyzkoušejte na vlastním zápěstí, masírujte bříšky prstů a při oplachování jednou rukou chraňte linii vlasů.",
    "Mokré vlasy rozčesávejte **od konečků nahoru** a druhou rukou držte vlasy výš, aby se pokožka hlavy netáhla.",
    "Sedm partií: **jedna vrchní, dvě boční, dvě na temeni, dvě v zátylku**. Křivá pěšinka znamená křivý střih.",
  ],
  intro: [
    "Naučit se, jak rozdělit vlasy před stříháním, obvykle začíná sedmi partiemi: jednou vrchní, dvěma bočními, dvěma na temeni a dvěma v zátylku. Udělat je není těžké, ale rovné, čisté pěšinky závisejí na všem, co jim předchází: na konzultaci, důkladném mytí, správném osušení ručníkem a rozčesaných vlasech bez uzlů.",
    "Článek vychází z lekce VaraaAi Academy „Konzultace, mytí a rozdělení vlasů: praktický postup krok za krokem“ z kurzu Kadeřnictví. Provedete se kadeřnicí od chvíle, kdy si klientka sedne, až do okamžiku, kdy jsou vlasy rozdělené na sedm úhledných partií a připravené ke střihu. Podívejte se na video níže, jak se drží hřeben, a pak si kroky přečtěte znovu.",
  ],
  sections: [
    {
      id: "k-cemu-je-rozdeleni-vlasu",
      title: "K čemu je rozdělení vlasů",
      blocks: [
        { p: "Přesně můžete stříhat jen vlasy, které vidíte a které máte pod kontrolou. Když jsou vlasy rozdělené do partií s jasnými orientačními body na hlavě, vždycky znovu najdete předchozí střihovou linii a vlasy z partie, kterou jste ještě nestříhali, vám nepadají do té, se kterou právě pracujete." },
        { p: "Důvody každého kroku, od otázek při konzultaci po to, proč se kudrnaté vlasy při schnutí zkrátí, jsou v článku o [konzultaci před střihem](lesson:toc-tu-van-chia-vung-hieu-dung). Tento článek je o samotném provedení." },
        { note: "Rána, zánět nebo vši na pokožce hlavy znamenají, že se služba neprovádí. Doba působení kondicionéru se řídí návodem k přípravku. Hygienická pravidla se v jednotlivých zemích liší a tento článek je pomůcka pro výuku, ne licence k výkonu povolání.", kind: "info", title: "Pozor" },
      ],
    },
    {
      id: "sedm-partii-pri-strihu",
      title: "Sedm partií při střihu",
      blocks: [
        {
          table: {
            head: ["Partie", "Kolik", "Kudy vede linie"],
            rows: [
              ["Vrchní", "1", "Dvě rovné linie od spánků dozadu k temeni"],
              ["Boční", "2", "Linie od horního okraje ucha nahoru k vrchní partii; vlasy před ní jsou boční partie"],
              ["Temeno (horní část zadní strany hlavy)", "2", "Záda rozdělená středovou pěšinkou; část nad linií u týlní kosti"],
              ["Zátylek", "2", "Část pod linií u týlní kosti"],
            ],
          },
        },
        { p: "Týlní kost je část, která mírně vyčnívá vzadu na hlavě. Vodorovná linie vede přes ni, od místa za jedním uchem k místu za druhým. Dělení podle tvaru hlavy takto dává každé partii jasné orientační body." },
        { img: { src: img("chia-bay-vung-toc-nhin-tu-phia-sau"), alt: "Pohled zezadu na sedící klientku: vlhké blond vlasy rozdělené rovnými pěšinkami, každá partie přidržená stříbrným skřipcem, vedle ní stojí kadeřnice s hřebenem", caption: "Zadní strana hlavy po rozdělení: dolů vede středová pěšinka a linie u týlní kosti odděluje partie na temeni od zátylku." } },
        { note: "Každou pěšinku veďte jedním plynulým tahem špičkou hřebenu s ocasem, ne škrábáním sem a tam. Čistá pěšinka hned ukáže, kde není něco v pořádku.", kind: "tip", title: "Jeden tah" },
      ],
    },
    {
      id: "jak-umyt-vlasy-klientce-v-salonu-kde-se-pece-nejcasteji-kazi",
      title: "Jak umýt vlasy klientce v salonu: kde se péče nejčastěji kazí",
      blocks: [
        {
          table: {
            head: ["Úkon", "Správně", "Proč"],
            rows: [
              ["Poloha krku", "Ručník kolem ramen, krk pohodlně položený v umyvadle, zeptejte se, zda nic netlačí", "Klientka s problémy s krkem nebo zády potřebuje nejdřív upravit křeslo"],
              ["Zkouška vody", "Nejdřív na vlastním zápěstí, pak se znovu zeptejte, až se dotkne vlasů", "Teplota z vodovodu se může náhle změnit a každý vnímá teplo jinak"],
              ["Masáž", "Bříšky prstů, drobnými krouživými pohyby", "Nehty bolí a škrábou pokožku hlavy"],
              ["Oplach", "Jedna ruka na sprše, druhá chrání linii vlasů", "Voda neteče do obličeje ani do uší"],
              ["Kondicionér", "Na střední délku a konečky, ponechat podle návodu k přípravku", "Každý přípravek má svůj čas"],
            ],
          },
        },
      ],
    },
    {
      id: "caste-chyby-pri-rozcesavani-a-deleni-vlasu",
      title: "Časté chyby při rozčesávání a dělení vlasů",
      blocks: [
        {
          table: {
            head: ["Chyba", "Co se stane", "Řešení"],
            rows: [
              ["Tření a mačkání ručníkem", "Víc uzlů", "Vlasy zabalte do ručníku a jemně přitlačujte od kořínků ke konečkům"],
              ["Rozčesávání mokrých vlasů od kořínků dolů", "Uzly se zatlačí dolů, vlasy se lámou, táhne se pokožka hlavy", "Začněte u konečků a postupujte nahoru, vlasy držte výš"],
              ["Škrábání hřebenem sem a tam při dělení pěšinky", "Zubatá pěšinka, těžko poznat, co je špatně", "Veďte jednu plynulou linii"],
              ["Skřipce vyboulené, neleží naplocho k hlavě", "Vlasy táhnou pokožku hlavy a leží na oblasti, kterou budete stříhat", "Partii stočte s mírným napětím a skřipec přiložte plocho k hlavě"],
              ["Pár pramínků zabloudí do další partie", "Zamíchají se do střihu jiné partie", "Vyberte je zpět ocasem hřebenu"],
              ["Vlasy zčásti suché, zčásti mokré", "Prameny se natahují a zkracují různě, nerovná linie", "Rovnoměrně pokropte oblast, kterou se chystáte stříhat"],
            ],
          },
        },
      ],
    },
    {
      id: "hygiena-a-kdy-prestat",
      title: "Hygiena a kdy přestat",
      blocks: [
        { p: "Pláštěnka se používá u mnoha klientek, takže se nikdy nesmí dotýkat kůže na krku přímo. Jednorázový krční pásek je hygienická bariéra mezi klientkami a zároveň brání tomu, aby ostříhané vlasy padaly za límec. Hřebeny, nůžky a skřipce musí být po předchozí klientce vyčištěny a dezinfikovány, jak je popsáno v lekci [Nástroje po každé klientce](lesson:ve-sinh-dung-cu). Než se klientky dotknete, umyjte si ruce podle lekce [mytí rukou a rukavice](lesson:rua-tay-gang-tay)." },
        { p: "Pokud kontrola ukáže na pokožce hlavy ránu, zánět nebo vši, přestaňte a promluvte si s klientkou v soukromí. Co říct a jak službu odmítnout, je v lekci [Kdy službu neprovádět](lesson:khi-nao-khong-lam)." },
        { p: "Až klientka odejde, použité ručníky patří do koše na prádlo, krční pásek do koše a hřebeny, nůžky a skřipce se vyčistí a dezinfikují." },
      ],
    },
    {
      id: "po-rozdeleni-strihejte-a-zapiste-si-to-pro-priste",
      title: "Po rozdělení: stříhejte a zapište si to pro příště",
      blocks: [
        { p: "Vlasy jsou připravené. Odtud postupně uvolňujete jednotlivé partie v pořadí, jak střih vyžaduje, jako v článku o [vrstveném střihu](lesson:cat-nu-tang)." },
        { p: "Ve VaraaAi si domluvu s klientkou zapište do poznámek v [kartě klientky](lesson:khach-hang), aby příště věděl každý, kdo bude pracovat, co klientka má ráda. Když střih nastavujete jako [službu](lesson:dich-vu), zadejte dobu, která zahrnuje mytí a rozdělení vlasů, aby se [rezervace](lesson:lich-hen) během dne nezahltily." },
      ],
    },
  ],
  howTo: {
    title: "Jak rozdělit vlasy před stříháním: konzultace, mytí a sedm partií",
    id: "jak-rozdelit-vlasy-pred-strihanim-konzultace-myti-a-sedm-par",
    after: "k-cemu-je-rozdeleni-vlasu",
    lead: "Dvanáct kroků v pořadí podle videa z lekce. První tři se dělají ještě na suchých vlasech.",
    supplies: [
      "Jednorázový krční pásek a stříhací pláštěnka",
      "Čisté ručníky",
      "Šampon a kondicionér",
      "Hřeben s řídkými zuby na rozčesání",
      "Hřeben s ocasem na pěšinky",
      "Skřipce na rozdělení vlasů",
      "Rozprašovač s jemnou mlhou",
    ],
    steps: [
      {
        name: "Umyjte si ruce, ovažte krční pásek, zapněte pláštěnku",
        text: "Než se klientky dotknete, umyjte si ruce a používejte jen hřebeny, nůžky a skřipce, které jsou vyčištěné a dezinfikované. Nejdřív kolem krku ovažte jednorázový krční pásek a přes něj zapněte pláštěnku, aby se pláštěnka nikdy nedotýkala kůže na krku.",
        image: { src: img("quan-giay-co-dung-mot-lan-truoc-khi-cai-ao-choang"), alt: "Kadeřnice ovazuje klientce kolem krku bílý papírový krční pásek a přes něj zapíná černou pláštěnku, vlasy klientky jsou úhledně přehozené na jednu stranu" },
      },
      {
        name: "Proveďte konzultaci na suchých vlasech",
        text: "Zeptejte se, co se klientce na vlasech líbí a nelíbí, požádejte o referenční fotografii a zeptejte se, zda si vlasy fouká, nebo je nechává uschnout na vzduchu a zda je často svazuje. Pramen přidržte na orientačním bodě a řekněte ho nahlas: stříháme do výšky ramen, je to tak? U kudrnatých nebo vlnitých vlasů předem vysvětlete, že se po vyschnutí zkrátí, a proto je necháte o trochu delší. Co jste si domluvili, zapište do karty klientky.",
        image: { src: img("tu-van-kieu-toc-voi-anh-mau-tren-may-tinh-bang"), alt: "Kadeřnice sedí vedle klientky a drží tablet s fotografií dlouhého účesu, klientka ukazuje na obrázek, obě se usmívají" },
      },
      {
        name: "Zkontrolujte vlasy a pokožku hlavy",
        text: "Stáhněte vlasy dozadu a prohlédněte si tvar obličeje a linii vlasů. Udělejte několik pěšinek, abyste viděli hustotu, strukturu a pokožku hlavy. Vlasy rozčešte několika směry a najděte víry na temeni a v zátylku. Rána, zánět nebo vši na pokožce hlavy znamenají, že přestanete a promluvíte si s klientkou v soukromí.",
      },
      {
        name: "Odveďte klientku k umyvadlu a vyzkoušejte vodu",
        text: "Kolem ramen dejte ručník, podepřete krk, když se v umyvadle usazuje, a zeptejte se, zda nic netlačí. Pusťte vodu a vyzkoušejte ji na vlastním zápěstí. Pak ji nechte dotknout se vlasů klientky a znovu se zeptejte, zda je teplota správná.",
        image: { src: img("thu-nhiet-do-nuoc-tren-co-tay-truoc-khi-goi"), alt: "Kadeřnice u černého keramického umyvadla nechává vodu z kohoutku téct přes vlastní zápěstí, zatímco se klientka opírá s ručníkem kolem krku" },
      },
      {
        name: "Umyjte vlasy, opláchněte a naneste kondicionér",
        text: "Vlasy rovnoměrně navlhčete od kořínků ke konečkům a použijte jen tolik šamponu, kolik je třeba. Pokožku hlavy masírujte konečky prstů drobnými krouživými pohyby od přední linie vlasů dozadu k zátylku, nikdy nehty. Důkladně opláchněte a jednou rukou chraňte linii vlasů. Kondicionér naneste na střední délku a konečky, nechte působit podle návodu k přípravku a znovu důkladně opláchněte.",
        image: { src: img("xa-toc-mot-tay-che-chan-toc-cho-khach"), alt: "Kadeřnice oplachuje klientce vlasy v umyvadle ruční sprchou, druhou rukou chrání linii vlasů, aby voda nepronikla k obličeji a uším" },
      },
      {
        name: "Osušte ručníkem přitlačením",
        text: "Přiveďte klientku zpět do křesla. Vlasy zabalte do ručníku a jemně přitlačujte od kořínků dolů ke konečkům, bez tření a mačkání. Vlasy mají být vlhké, ne kapající.",
      },
      {
        name: "Rozčešte od konečků",
        text: "Použijte hřeben s řídkými zuby. Jedna ruka drží vlasy výš a hřeben začíná u konečků. Teprve když jsou konečky volné, postupujete pomalu výš ke kořínkům. Ruka, která vlasy drží, zabraňuje tomu, aby klientka cítil tah na pokožce hlavy.",
        image: { src: img("go-roi-toc-uot-tu-ngon-bang-luoc-rang-thua"), alt: "Pohled zezadu: jedna ruka kadeřnice pevně drží vlhké blond vlasy klientky ve střední délce, zatímco druhá rozčesává konečky hřebenem s řídkými zuby" },
      },
      {
        name: "Udělejte pěšinku",
        text: "Najděte přirozenou pěšinku klientky, nebo udělejte středovou, podle střihu. Špičku hřebenu s ocasem přiložte k přední linii vlasů a veďte ji rovně dozadu k temeni jedním plynulým tahem. Dobrá pěšinka je rovná a čistá a je v ní vidět jasná linie pokožky hlavy.",
        image: { src: img("re-ngoi-thang-bang-luoc-duoi-chuot"), alt: "Pohled shora: kadeřnice špičkou hřebenu s ocasem vede rovnou středovou pěšinku vlhkými blond vlasy klientky" },
      },
      {
        name: "Oddělte vrchní partii a obě boční",
        text: "Od každého spánku veďte rovnou linii dozadu k temeni; vlasy nad ní stočte nahoru a plocho sepněte, a máte vrchní partii. Pak veďte linii od horního okraje ucha nahoru k vrchní partii: vlasy před ní jsou boční partie. Stočte, sepněte a úplně stejně udělejte druhou stranu.",
        image: { src: img("xoan-va-kep-vung-dinh-khi-chia-vung-toc"), alt: "Kadeřnice stáčí vrchní partii klientky do malého váčku a přidržuje ji stříbrným skřipcem, zbytek vlasů hladce padá dolů" },
      },
      {
        name: "Rozdělte záda na partie na temeni a v zátylku",
        text: "Od temene dolů k zátylku veďte rovnou středovou pěšinku a rozdělte tak záda na levou a pravou stranu. Pak veďte vodorovnou linii od místa za jedním uchem k místu za druhým, přes týlní kost. Nad linií jsou dvě partie na temeni, pod ní dvě partie v zátylku. Každou stočte a sepněte.",
      },
      {
        name: "Zkontrolujte pěšinky",
        text: "Všechno jednou projděte, v zrcadle i zezadu: jsou pěšinky rovné, jsou obě strany vyvážené, zabloudily nějaké vlasy do špatné partie? Co není v pořádku, rozčešte a znovu rozdělte. Křivá pěšinka znamená křivý střih.",
      },
      {
        name: "Udržujte vlasy rovnoměrně vlhké",
        text: "Vlasy při práci schnou. Lehce a rovnoměrně pokropte oblast, kterou se chystáte stříhat. Stačí vlhké; nikdy je nenechte kapat.",
        image: { src: img("xit-suong-giu-toc-am-deu-truoc-khi-cat"), alt: "Pohled zezadu: kadeřnice drží rozprašovač a jemnou mlhou kropí rozdělené a sepnuté blond vlasy klientky" },
      },
    ],
  },
  faq: [
    {
      q: "Jaké je sedm partií při stříhání vlasů?",
      a: "Jedna vrchní partie, dvě boční partie nad ušima, dvě partie na temeni a dvě partie v zátylku. Zadní strana hlavy je rozdělená středovou pěšinkou a vodorovná linie u týlní kosti odděluje dvě partie na temeni nahoře od dvou partií v zátylku dole.",
    },
    {
      q: "Dělí se vlasy mokré, nebo suché?",
      a: "Podle lekce se vlasy umyjí, osuší ručníkem, až jsou vlhké, ale nekapou, rozčešou a teprve potom se udělá pěšinka a rozdělí se. Při práci se rovnoměrně udržují vlhké jemnou mlhou, protože nerovnoměrná vlhkost dává nerovnou střihovou linii.",
    },
    {
      q: "Kde začít s rozčesáváním mokrých vlasů?",
      a: "U konečků a postupně nahoru ke kořínkům hřebenem s řídkými zuby, zatímco jedna ruka drží vlasy výš. Když začnete u konečků, uzly se nezatlačují dolů, vlasy se méně lámou a nepůsobí tah na pokožku hlavy klientky.",
    },
    {
      q: "Jak udělat rovnou pěšinku?",
      a: "Použijte špičku hřebenu s ocasem: přiložte ji k přední linii vlasů a veďte jednu plynulou linii dozadu k temeni, bez škrábání sem a tam. Správná pěšinka je rovná a čistá a je v ní vidět jasná linie pokožky hlavy.",
    },
    {
      q: "Proč se před stříhací pláštěnkou používá krční pásek?",
      a: "Pláštěnka se používá u mnoha klientek. Jednorázový krční pásek brání tomu, aby se pláštěnka dotýkala kůže na krku přímo, funguje jako hygienická bariéra mezi klientkami a zabraňuje tomu, aby ostříhané vlasy padaly za límec.",
    },
    {
      q: "Jak vyzkoušet teplotu vody při mytí vlasů klientce?",
      a: "Nejdřív ji vyzkoušejte na vlastním zápěstí, pak nechte vodu dotknout se vlasů klientky a zeptejte se, zda je teplota správná. Teplota z vodovodu se může náhle změnit a každý vnímá teplo a chlad jinak.",
    },
  ],
  related: ["toc-tu-van-chia-vung-hieu-dung", "cat-nu-bang", "cat-nu-tang", "cat-nam-co-ban"],
};

export default article;

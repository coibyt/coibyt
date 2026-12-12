import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mi-co-hai-mi-that/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "poskozuje-prodlouzeni-ras-prirodni-rasy",
  lesson: "noi-mi-co-hai-mi-that",
  category: "tips",
  title: "Poškozuje prodloužení řas vaše přírodní řasy? Kdy způsobí jejich vypadávání a jak tomu předejít",
  metaTitle: "Poškozuje prodloužení řas přírodní řasy? Co vědět",
  metaDescription:
    "Poškozuje prodloužení řas přírodní řasy? Správná práce asi 1 mm od víčka proti slepeným řasám lepidlem, vhodná váha a proč se řasy nikdy netrhají.",
  keyword: "poškozuje prodloužení řas přírodní řasy",
  keywords: ["vypadávají po prodloužení řas přírodní řasy", "řídnou řasy po prodloužení", "slepené umělé řasy", "sundání prodloužených řas doma", "příliš těžké prodloužené řasy", "prodloužení řas dlouhodobě"],
  excerpt: "Prodloužení řas vás o přírodní řasy připraví jen při špatné práci: slepené lepidlo, řasy přilepené na kůži, příliš těžké řasy nebo odtrhávání doma. Takhle poznáte dobrou práci.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-mi-so-hai-mat-khach-tu-dau-giuong"),
    alt: "Pohled od hlavy lehátka: klientka leží se zavřenýma očima a s podložkami pod oběma očima, po stranách jí spočívají ruce v rukavicích",
  },
  takeaways: [
    "Správně aplikované prodloužení řas nezpůsobuje vypadávání přírodních řas: ty dál rostou a vypadávají ve svém vlastním cyklu.",
    "Správná práce znamená jednu umělou řasu na **jednu přírodní řasu**, asi 1 mm od víčka, žádné lepidlo na kůži a každá řasa zvlášť.",
    "Špatná práce se **slepeným lepidlem** spojí několik řas dohromady, takže když jedna vypadne, strhne s sebou i sousedky.",
    "Umělé řasy musí **odpovídat vašim přírodním řasám**: jemná řasa s příliš dlouhou nebo příliš silnou umělou řasou se stáhne dolů a zlomí se.",
    "Když chcete umělé řasy sundat, jděte do salonu, kde je rozpustí odstraňovačem lepidla. Nikdy je netrhejte sami.",
  ],
  intro: [
    "Poškozuje prodloužení řas přírodní řasy a zůstanou vám po sundání holá víčka? Tuhle obavu má před první sadou téměř každá. Odpověď leží v technice. Správně nanesená sada nechá vaše vlastní řasy růst a vypadávat jako obvykle, řasy ztenčí až špatně provedená práce se slepeným lepidlem.",
    "Tento článek vychází z lekce „Zničí prodloužení řas vaše přírodní řasy?“ z kurzu Moja Beauty v VaraaAi Academy, což jsou krátká videa pro zákaznice ze salonu Moja Beauty v Helsinkách. Na konci poznáte správnou práci od špatné, pochopíte, proč na váze umělé řasy záleží, a budete vědět, co dělat, když chcete řasy sundat.",
  ],
  sections: [
    {
      id: "nejdriv-prirodni-rasy-vypadavaji-kazdy-den-tak-jako-tak",
      title: "Nejdřív: přírodní řasy vypadávají každý den tak jako tak",
      blocks: [
        { p: "Každá přírodní řasa má vlastní životní cyklus: roste, přestane se prodlužovat, nějakou dobu odpočívá a pak vypadne, aby ji nahradila nová. Ztráta několika řas denně je proto normální, s prodloužením i bez něj." },
        { p: "Umělá řasa je přilepená na přírodní, takže když přírodní řasa vypadne, odejde s ní i umělá. Spousta lidí si všimne vypadlé umělé řasy s přírodní stále na ní a usoudí, že prodloužení způsobuje vypadávání. Ve skutečnosti ta řasa došla na konec svého cyklu. Lekce [proč je normální ztratit 2–5 řas denně](lesson:chu-ky-rung-mi) cyklus vysvětluje podrobněji." },
        { p: "Skutečná otázka tedy nezní, jestli řasy vypadávají, ale jestli se přírodní řasy nevytrhávají předčasně. To závisí na tom, jak se prodloužení aplikuje." },
      ],
    },
    {
      id: "spravna-aplikace-proti-slepenemu-lepidlu",
      title: "Správná aplikace proti slepenému lepidlu",
      blocks: [
        {
          table: {
            head: ["", "Správně", "Špatně"],
            rows: [
              ["Umělá řasa je přilepená na", "Jednu přírodní řasu", "Několik slepených řas"],
              ["Vzdálenost od víčka", "Asi 1 mm", "Těsně u kůže, lepidlo na kůži"],
              ["Lepidlo", "Malý, úhledný spoj u kořene", "Slepené, v hrudkách"],
              ["Když jedna řasa vypadne", "Odejde jen ta jedna", "Strhne s sebou i sousedky"],
            ],
          },
        },
        { h3: "Správná práce" },
        { p: "Řasová stylistka pomocí pinzet izoluje přesně jednu přírodní řasu a umělou řasu na ni nalepí podél, asi 1 mm od víčka. Lepidlo se kůže nedotýká. Každá řasa zůstává samostatná, takže každá přírodní řasa dál roste a vypadává podle svého rozvrhu." },
        { img: { src: img("nhip-tach-rieng-mot-soi-mi-that-truoc-khi-gan"), alt: "Dvě pinzety v rukou stylistky v černých rukavicích, jedna odděluje jednu přírodní řasu klientky ležící se zavřenýma očima", caption: "Před nalepením umělé řasy se oddělí jedna přírodní řasa." } },
        { img: { src: img("soi-mi-noi-gan-cach-da-mi-khong-cham-da"), alt: "Detail zavřeného oka klientky s úhlednou řadou umělých řas, jejichž kořeny jsou kousek od kůže víčka", caption: "Kořen každé umělé řasy je volně nad víčkem, bez lepidla na kůži." } },
        { h3: "Špatná práce" },
        { p: "Slepené lepidlo spojí několik řas dohromady, nebo je umělá řasa přilepená těsně u kůže. Přírodní řasy rostou různě rychle, takže když jsou slepené, tahají se navzájem. Když jedna dojde na konec cyklu, vytáhne s sebou sousední řasy, které ještě rostly, a linie přírodních řas se ztenčí. Lepidlo na kůži navíc škrábe a může dráždit." },
        { img: { src: img("loi-noi-sai-bet-keo-dinh-nhieu-soi-mi"), alt: "Příklad špatné práce: tmavá hrudka lepidla drží několik řas pohromadě ve shluku na zavřeném oku klientky", caption: "Špatně: slepené lepidlo spojuje několik řas dohromady." } },
      ],
    },
    {
      id: "umele-rasy-musi-odpovidat-vasim-prirodnim-rasam",
      title: "Umělé řasy musí odpovídat vašim přírodním řasám",
      blocks: [
        { p: "Správné umístění umělé řasy je polovina práce. Druhou polovinou je váha. Přírodní řasa unese jen omezenou zátěž. Jemná řasa s příliš dlouhou nebo příliš silnou umělou řasou se stáhne dolů, kořen nese napětí a řasa se zlomí nebo předčasně vypadne." },
        { img: { src: img("loi-mi-noi-qua-nang-keo-trieu-mi-that"), alt: "Příklad příliš těžkých řas: hustá řada řas povadlá, řasy ohnuté a mířící různými směry na zavřeném oku", caption: "Špatně: příliš těžké řasy ohýbají přírodní řasy dolů." } },
        { p: "Proto se pečlivá řasová stylistka vždy podívá na vaše přírodní řasy, než navrhne styl. Dlouhé, silné řasy unesou objemové vějíře z více řas, jemné, krátké nebo řídké řasy potřebují jemnější a kratší umělé řasy nebo vějíře s menším počtem řas. Pokud chcete velmi plný vzhled a máte slabé řasy, může vám tentokrát přijít nabídka lehčího řešení. Může to být zklamání, ale příliš těžkou sadu zaplatí vaše přírodní řasy. Lekce o [čtyřech stylech řas](lesson:4-kieu-noi-mi) je porovnává vedle sebe." },
        { note: "Známky přetížených řas: řasy se ohýbají dolů, kroutí se nebo míří do divných směrů, případně jsou vidět mezery po předčasně vypadlých řasách. Pokud si toho všimnete, řekněte to stylistce při příštím doplnění, aby sadu odlehčila.", kind: "warn", title: "Zkontrolujte se v zrcadle" },
      ],
    },
    {
      id: "chcete-je-sundat-netrhejte-je",
      title: "Chcete je sundat? Netrhejte je",
      blocks: [
        { p: "Když umělou řasu utrhnete, vytrhnete z folikulu i přírodní řasu, na které drží. Jednou nebo dvakrát to zjevné poškození nezpůsobí, ale při opakování mohou nově rostoucí řasy být řidší a slabší. I když se jedna umělá řasa zachytává nebo trčí, nechte ji být." },
        { p: "Správný postup je návštěva salonu. Stylistka nanese na spoje profesionální odstraňovač lepidla, počká, až lepidlo změkne, a umělé řasy pak jemně sklouzne dolů. Oči máte po celou dobu zavřené a vaše přírodní řasy zůstávají na místě." },
        { img: { src: img("boi-kem-thao-mi-chuyen-dung-doc-moi-keo"), alt: "Stylistka v černých rukavicích malým aplikátorem vede linku světle růžového krému s odstraňovačem podél umělých řas na zavřeném oku klientky" } },
        { img: { src: img("soi-mi-noi-truot-ra-sau-khi-keo-mem"), alt: "Vatová tyčinka klouže podél řas, zatímco několik uvolněných umělých řas leží na bílé podložce pod zavřeným okem klientky", caption: "Jakmile lepidlo změkne, umělé řasy sklouznou dolů bez tahání." } },
        { p: "Doma lepidlo olejem v okolí očí nerozpouštějte, pokud to výrobce výslovně neuvádí. Po sundání vypadají vaše přírodní řasy často tenčí a kratší, než jak si je pamatujete. Je to tím, že si oči zvykly na prodloužení, ne tím, že byste o řasy přišli." },
        { img: { src: img("mi-that-con-nguyen-sau-khi-thao-mi-noi"), alt: "Zavřené oko klientky po sundání, jemné přírodní řasy zůstaly na víčku a několik sundaných umělých řas leží na podložce" } },
        { p: "Jak tato věc funguje ze strany salonu, popisuje článek o [doplňování a sundávání řas](lesson:mi-dam-thao)." },
      ],
    },
    {
      id: "jak-udrzet-prirodni-rasy-zdrave-pri-noseni-prodlouzeni",
      title: "Jak udržet přírodní řasy zdravé při nošení prodloužení",
      blocks: [
        {
          ul: [
            "Netřete si oči a netahejte ani nešťourejte do řas. Tření umělé řasy kroutí a uvolňuje, a stahuje s sebou přírodní řasy.",
            "Vyhýbejte se odličovačům a krémům na olejové bázi v okolí očí, protože olej lepidlo změkčuje.",
            "Řasy každý den jemně myjte a pročesávejte, jak je ukázáno v článku [jak doma umývat prodloužené řasy](lesson:rua-mi-noi-tai-nha).",
            "Objednejte se na doplnění každé dva až tři týdny, aby stylistka mohla odstranit přerostlé umělé řasy a zkontrolovat slepené shluky.",
          ],
        },
        { p: "Chcete, aby někdo zkontroloval, jestli byla vaše současná sada aplikovaná správně? Můžete zavítat do salonu Moja Beauty v Helsinkách, rezervace jsou ve VaraaAi na [stránce rezervací salonu Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Způsobuje prodloužení řas vypadávání přírodních řas?",
      a: "Ne, pokud je správně aplikované: každá umělá řasa sedí na jedné přírodní řase, asi 1 mm od víčka, a vaše řasy dál přirozeně rostou a vypadávají. Přírodní řasy časem ztenčí až špatná práce, tedy slepené lepidlo, řasy přilepené na kůži nebo příliš těžké umělé řasy.",
    },
    {
      q: "Proč s umělou řasou vypadne i přírodní?",
      a: "Protože je umělá řasa připevněná na přírodní. Když přírodní řasa dojde na konec cyklu a vypadne, odejde s ní i umělá. Ztrácet několik řas denně je normální.",
    },
    {
      q: "Škodí slepené umělé řasy vašim řasám?",
      a: "Ano. Slepené lepidlo spojí několik řas dohromady a když jedna vypadne, vytáhne s sebou ostatní. Vraťte se do salonu, aby stylistka shluk oddělila nebo sundala, a netahejte za něj sami.",
    },
    {
      q: "Můžu prodloužené řasy sundat doma?",
      a: "Nejlépe ne. Utržením umělé řasy vytrhnete z folikulu i přírodní řasu. V salonu stylistka použije profesionální odstraňovač lepidla, takže umělé řasy sklouznou dolů a vaše přírodní řasy zůstanou na místě.",
    },
    {
      q: "Ztenčují prodloužené řasy dlouhodobě vaše řasy?",
      a: "Pokud je každá sada aplikovaná správně, odpovídá síle vašich přírodních řas a je řádně sundaná, vaše řasy dál sledují svůj přirozený růstový cyklus. K ztenčení obvykle dochází kvůli slepenému lepidlu, příliš těžkým umělým řasám nebo zlozvyku si řasy třít a šťourat do nich.",
    },
    {
      q: "Můžu si nechat prodloužit řasy, když mám přírodní řasy tenké?",
      a: "Obvykle ano, ale umělé řasy musí být jemnější a kratší, nebo vějíře lehčí, aby se vaše řasy nestáhly dolů. Dobrá stylistka se nejdřív podívá na vaše přírodní řasy a teprve potom navrhne styl.",
    },
  ],
  related: ["chu-ky-rung-mi", "4-kieu-noi-mi", "rua-mi-noi-tai-nha", "mi-dam-thao-hieu-dung"],
};

export default article;

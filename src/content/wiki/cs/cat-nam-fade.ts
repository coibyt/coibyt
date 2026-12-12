import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-fade/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "jak-udelat-fade",
  lesson: "cat-nam-fade",
  category: "hair",
  title: "Jak udělat fade: 10 kroků k hladkému mid skin fade bez čar",
  metaTitle: "Jak udělat fade: 10 kroků k hladkému mid fade",
  metaDescription:
    "Jak udělat fade krok za krokem: výška, vodicí linie, pásma, přechody páčkou a půlnástavci, mazání čar, oholená část kůže a propojení s vrškem.",
  keyword: "jak udělat fade",
  keywords: [
    "jak udělat mid fade",
    "jak udělat fade na vlasy",
    "jak stříhat fade",
    "skin fade strojkem",
    "jak odstranit čáry ve fade",
    "fade střih krok za krokem",
    "jak udělat low taper fade",
  ],
  excerpt: "Mid fade až na kůži v deseti krocích: vodicí linie, pásma, mazání čar, oholená část, kontrola pod světlem a propojení s vrškem.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("khach-xem-duong-fade-bang-guong-tay"),
    alt: "Usmívající se mužský klient otáčí hlavu, aby se podíval na čerstvě ostříhanou stranu s fade, a barber za ním drží u zátylku kulaté ruční zrcadlo v mosazném rámu",
  },
  takeaways: [
    "Nejdřív určete **vodicí linii** všude kolem hlavy ve stejné výšce na obou stranách. Všechno pod ní se na ní staví.",
    "V každém bodě zastavení otočte zápěstím a **vytočte strojek ven** obloukem. Stažení strojku rovně z hlavy nechá čáru.",
    "Přechody dělejte odspodu nahoru, na každou čáru použijte mezidélku: páčku o něco víc otevřenou, nebo půlnástavec.",
    "Mezi průchody smeťte volné vlasy a kontrolujte pod světlem, protože volné vlasy čáry schovají.",
    "Když je jedna strana výš, jediné řešení je zvednout tu nižší. Pozor dávejte už od vodicí linie.",
  ],
  intro: [
    "Jak udělat fade, to není tajemství ukryté v drahém strojku. Hladký fade vzniká správným pořadím práce: určíte vodicí linii, oblast pod ní rozdělíte na pásma a ta pak trpělivě propojujete po velmi malých krocích. Začátečníci toto pořadí přeskočí a jezdí strojkem nahoru a dolů, dokud čáry nezmizí, a fade pak skončí mnohem výš, než klient chtěl.",
    "Článek vychází z postupu lekce VaraaAi Academy „Stříhání fade: praktický postup krok za krokem“ z kurzu Kadeřnictví. Modelovým střihem je mid fade, dole až na kůži, který měkce přechází do vršku dlouhého asi pět centimetrů, sčesaného dozadu a mírně na stranu. Když ho dodržíte, ostříháte celý účes a čáry opravíte na správném místě. Pokud jsou pro vás výšky fade, skin fade a taper nové, přečtěte si nejdřív [co je fade střih](lesson:cat-nam-fade-hieu-dung).",
  ],
  sections: [
    {
      id: "pred-strihem-zvolte-s-klientem-vysku-fade",
      title: "Před střihem: zvolte s klientem výšku fade",
      blocks: [
        { p: "Výšku fade si barber a klient domlouvají; žádný společný standard neexistuje. Zeptejte se na dvě věci: chce klient low, mid, nebo high fade a chce dole vidět kůži? Potom ukažte přímo na hlavu klienta v zrcadle: tady fade začne. Kolik zůstane nahoře, se domlouvá jako v článku [jak ostříhat muže](lesson:cat-nam-co-ban)." },
        {
          ul: [
            "Nahmatejte tvar hlavy: temenní hrbol, týlní hrbol a případné ploché místo vzadu.",
            "Prohlédněte pokožku hlavy, jestli nejsou jizvy, a najděte víry na temeni a v zátylku.",
            "Rána nebo zánět na pokožce hlavy znamená, že se neholí natěsno.",
          ],
        },
        { note: "U prvního fade klientovi navrhněte začít trochu níž. Příště jít výš je snadné. Když je fade vysoko, musíte čekat, až dorostou vlasy.", kind: "tip", title: "Z praxe" },
      ],
    },
    {
      id: "vytoceni-zapesti-pohyb-ktery-rozhoduje-jestli-ma-fade-cary",
      title: "Vytočení zápěstí: pohyb, který rozhoduje, jestli má fade čáry",
      blocks: [
        { p: "V každém pásmu postupu se opakuje jeden pohyb: v bodě zastavení otočte zápěstím a sundejte strojek z hlavy malým obloukem, jako když nabíráte lžící. Čepel opouští vlasy postupně, takže vlasy v bodě zastavení jsou postupně delší a okraj pásma změkne." },
        { img: { src: img("hat-tong-do-ra-o-cho-dung"), alt: "Detail boku hlavy mužského klienta: strojek s černým nástavcem na konci tahu nahoru, druhou rukou barber drží vlasy nahoře", caption: "Na konci každého tahu nahoru se zápěstí otočí ven, aby strojek opustil hlavu obloukem." } },
        { p: "Když strojek v bodě zastavení vytáhnete rovně z hlavy, všechny vlasy pod ním jsou ostříhané přesně do jedné linie: to je ta čára, kterou vidíte. Přitlačit silněji, aby byla čistší, je ještě horší, protože vznikne čára i díra." },
        { note: "Vytočení vychází ze zápěstí, ne z celé paže. Uvolněné zápěstí zabrání tomu, aby bod zastavení nechal čáru.", kind: "tip", title: "Mějte zápěstí uvolněné" },
      ],
    },
    {
      id: "vodici-linie-fade-sledujte-tvar-hlavy-a-vyvazte-obe-strany",
      title: "Vodicí linie fade: sledujte tvar hlavy a vyvažte obě strany",
      blocks: [
        { p: "Vodicí linie vede kolem hlavy v jedné výšce, ale vzadu sleduje tvar hlavy. Pokud je hlava klienta vzadu plochá, vodicí linii tam trochu snižte, aby hlava vypadala kulatě." },
        { img: { src: img("duong-chuan-fade-phia-sau-dau"), alt: "Pohled zezadu: barber vede strojek s černým nástavcem nahoru po zátylku mužského klienta, druhou rukou se lehce opírá o jeho krk", caption: "Vzadu: strojek jede nahoru od linie vlasů v zátylku a vodicí linie sleduje tvar hlavy." } },
        { p: "Až budete kolem dokola, zastavte se a podívejte se: je vodicí linie rovná, jsou obě strany vyvážené? Ta kontrola stojí za čas. Pokud později jedna strana fade sedí výš než druhá, už ji dolů nedostanete, protože vlasy jsou už krátké. Jediné řešení je zvednout nižší stranu, takže celý fade skončí výš, než jste plánovali." },
      ],
    },
    {
      id: "caste-chyby-ve-fade-a-jak-se-zbavit-car",
      title: "Časté chyby ve fade a jak se zbavit čar",
      blocks: [
        {
          table: {
            head: ["Co vidíte", "Příčina", "Oprava"],
            rows: [
              ["Slabá čára mezi dvěma pásmy", "Dvě sousední délky ještě nejsou propojené", "Použijte mezidélku jen na čáře a pak vytočte strojek ven"],
              ["Fade se pořád posouvá výš", "Strach z čar, takže strojek jede stále výš", "Zastavte, smažte čáru tam, kde je, neposouvejte ji výš"],
              ["V salonu hladké, na slunci čáry", "Volné vlasy čáru schovaly, nebo bylo špatné světlo", "Mezi průchody smeťte volné vlasy a kontrolujte v dobrém světle"],
              ["Neúhledné místo v zátylku", "Vlasy kolem víru leží v několika směrech", "Jeďte z několika směrů lehkou rukou"],
              ["Obě strany v jiné výšce", "Vodicí linie byla od začátku mimo", "Zvedněte nižší stranu, aby odpovídala"],
              ["Hrana tam, kde fade přechází do vršku", "Není propojené; krátký vršek ji nezakryje", "Nůžky nebo strojek přes hřeben, dokud není cítit žádná hrana"],
            ],
          },
        },
        { p: "Zadní část hlavy je hůř vidět než boky. Nespoléhejte jen na zrcadlo: obejděte klienta, přikrčte se a podívejte se." },
      ],
    },
    {
      id: "bezpecne-holeni-natesno-a-hygiena-nastroju",
      title: "Bezpečné holení natěsno a hygiena nástrojů",
      blocks: [
        { p: "U oholené části se nástroje dotýkají kůže klienta přímo, proto se nesmí vynechat několik pravidel." },
        {
          ul: [
            "Do břitvy patří jen jednorázové žiletky, pro každého klienta nová. Použité žiletky patří do kontejneru na ostré předměty.",
            "Strojky, nástavce, hřebeny a holicí strojky se po každém klientovi čistí a dezinfikují podle návodu přípravku. Fólie a nože fóliového strojku se čistí podle pokynů výrobce.",
            "Pokud kůže zčervená nebo klient pocítí pálení, přestaňte. Netlačte na ještě hladší oholení.",
            "Rána nebo zánět na pokožce hlavy znamená, že se neholí natěsno.",
          ],
        },
        { note: "Pravidla pro břitvy a hygienu v salonech se v jednotlivých zemích liší, zjistěte si pravidla země, kde pracujete. Viz také [nástroje po každém zákazníkovi](lesson:ve-sinh-dung-cu) a [kdy zákazníka neošetřovat](lesson:khi-nao-khong-lam).", kind: "warn", title: "Pravidla se liší místo od místa" },
      ],
    },
    {
      id: "co-klientovi-rict-a-co-zapsat-po-fade",
      title: "Co klientovi říct a co zapsat po fade",
      blocks: [
        { p: "Než klient vstane, řekněte jednu věc, na kterou mnoho barberů zapomíná: část těsně u kůže během několika dnů změkne a je to normální. Klient, který to ví předem, si nebude myslet, že se fade nepovedl. Mnoho klientů se vrací asi po 2–3 týdnech, aby si fade udrželi." },
        { p: "Ve VaraaAi zapište do poznámek u klienta v sekci [zákazníci](lesson:khach-hang) například „mid fade, nástavce, páčka“, aby to příště kdokoli zopakoval přesně. Další návštěvu objednejte rovnou do [kalendáře rezervací](lesson:lich-hen) salonu. Pro klienty, kteří chodí každé dva nebo tři týdny, může salon použít také [věrnostní kartu](lesson:the-khach-quen)." },
      ],
    },
  ],
  howTo: {
    title: "Jak udělat fade: mid skin fade krok za krokem",
    id: "jak-udelat-fade-mid-skin-fade-krok-za-krokem",
    after: "pred-strihem-zvolte-s-klientem-vysku-fade",
    lead: "Deset kroků v pořadí lekčního videa. Čísla nástavců a směr páčky se liší podle značky, proto zde nejsou konkrétní čísla: vyzkoušejte je na svém strojku.",
    supplies: [
      "Strojek s páčkou a sada nástavců, nejlépe včetně půlvelikostí",
      "Zastřihovač na obrys",
      "Fóliový holicí strojek, nebo břitva s novou jednorázovou žiletkou",
      "Hřeben a nůžky, očištěné a vydezinfikované",
      "Jednorázový krční pásek a pláštěnka",
      "Smetáček na krk nebo fén, ruční zrcadlo",
      "Stylingový přípravek; zklidňující krém bez parfemace pro citlivou pokožku",
      "Kontejner na ostré předměty",
    ],
    steps: [
      {
        name: "Připravte nástroje a novou žiletku",
        text: "Umyjte si ruce. Strojek, nástavce a hřebeny jsou od posledního klienta očištěné a vydezinfikované. Pokud používáte břitvu, nasaďte novou žiletku. Klientovi omotejte kolem krku jednorázový krční pásek, než zapnete pláštěnku.",
      },
      {
        name: "Konzultace a ukázání výšky na hlavě klienta",
        text: "Zeptejte se, jestli klient chce low, mid, nebo high fade a jestli chce dole vidět kůži. V zrcadle ukažte na místo na hlavě klienta, kde fade začne. Než vezmete strojek, nahmatejte tvar hlavy, jestli nejsou ploché oblasti, jizvy a víry.",
      },
      {
        name: "Určete vodicí linii všude kolem hlavy",
        text: "Vlasy sčešte dolů; mají být čisté a suché. Nasaďte nástavec, který jste zvolili na vodicí linii, položte ho naplocho u linie vlasů a jeďte nahoru proti směru růstu. V dohodnuté výšce strojek vytočte ven. Pracujte na jedné straně, vzadu a na druhé straně ve stejné výšce; u ucha ho jemně sklopte.",
        image: { src: img("ke-duong-chuan-fade-bang-tong-do-co-cu"), alt: "Barber vede strojek s černým nástavcem nahoru po boku hlavy mužského klienta, druhou rukou drží delší vlasy nahoře", caption: "Vodicí linie: jeden nástavec, jedna výška, všude kolem dokola." },
      },
      {
        name: "Pracujte na oblasti pod vodicí linií",
        text: "Oblast pod vodicí linií rozdělte na dvě nebo tři pásma. Pro spodní pásmo zavřete páčku nebo použijte kratší nástavec, pak žádný nástavec. Udělejte kratší tah než u vodicí linie a v bodě zastavení také vytočte ven. Velmi jemně, kousek po kousku, jeďte podél linie vlasů kolem uší a zátylku. Část až na kůži se nechává celá na sedmý krok; zatím má být spodní pásmo jen velmi krátké a rovnoměrné.",
        image: { src: img("dai-duoi-cung-khong-cu-quanh-tai"), alt: "Barber prstem sklápí ucho mužského klienta a druhou rukou vede strojek bez nástavce jemně podél linie vlasů za uchem" },
      },
      {
        name: "Propojte každé pásmo odspodu nahoru",
        text: "Mezi pásmy jsou teď čáry. Začněte nejnižší: otevřete páčku napůl pro délku mezi oběma pásmy, jeďte přesně po čáře a vytáčejte ven krátkými lehkými tahy. Na další čáru páčku otevřete víc nebo nasaďte půlnástavec a pokračujte nahoru až k vodicí linii a od vodicí linie do vršku. Mezi průchody smeťte volné vlasy, nebo je jemně odfoukněte fénem, protože volné vlasy ležící na hlavě čáry schovávají.",
      },
      {
        name: "Smažte zbylé čáry pod světlem",
        text: "Vlasy sčešte dolů a podívejte se pod světlem. Všude, kde zůstala slabá čára nebo tmavší místo, použijte přesně mezidélku jen na tom místě. Nezvedejte celý fade výš. Vír v zátylku projděte z několika směrů lehkou rukou.",
      },
      {
        name: "Udělejte část na kůži a obrys",
        text: "Lehce napněte kůži a fóliovým strojkem vyčistěte úplně spodek. Pokud používáte břitvu, jen s novou žiletkou, po směru růstu, na jeden tah. Když kůže zčervená nebo pálí, přestaňte. Potom zastřihovačem vyčistěte obrys uší, kotlety a zátylek podél přirozené linie, aniž byste stříhali příliš vysoko.",
        image: { src: img("may-cao-luoi-lam-phan-sat-da-o-gay"), alt: "Barber dvěma prsty napíná kůži v zátylku mužského klienta a malý černý fóliový strojek drží naplocho na kůži za uchem", caption: "Dva prsty napínají kůži a fóliový strojek leží naplocho na spodní části." },
      },
      {
        name: "Zkontrolujte obě strany a zátylek v dobrém světle",
        text: "Posaďte klienta do dobrého světla nebo rozsviťte lampu. Klient sedí zpříma a dívá se do zrcadla; porovnejte obě strany: fade ve stejné výšce, kotlety srovnané. Potom se podívejte zleva, zprava, přikrčte se do výšky očí a zkontrolujte zátylek. Požádejte klienta, aby mírně naklonil hlavu, aby se malé čáry pod světlem lépe ukázaly, a vše, co není hladké, hned opravte.",
      },
      {
        name: "Propojte fade s vrškem",
        text: "Vršek ostříhejte od vodicího pramene vpředu jako v lekci základů pánského stříhání. Potom místo, kde fade přechází do vršku, zapracujte nůžkami nebo strojkem přes hřeben. Hřeben veďte plynule nahoru bez zastavení, dokud při přejetí rukou nahoru necítíte žádnou hranu. Čím kratší vršek, tím hladší musí toto propojení být, protože nad ním nepadají žádné dlouhé vlasy.",
        image: { src: img("tong-do-tren-luoc-noi-fade-voi-phan-dinh"), alt: "Barber drží černý hřeben, který zvedá vrstvu vlasů mužského klienta, a druhou rukou vede strojek bez nástavce po hřbetu hřebenu", caption: "Strojek přes hřeben tam, kde se boky setkávají s vrškem." },
      },
      {
        name: "Dokončení, zápis a úklid",
        text: "Smeťte všechny volné vlasy. Pokud má klient citlivou pokožku a souhlasí, naneste na čerstvě oholenou oblast trochu zklidňujícího krému bez parfemace. Upravte vršek, ukažte klientovi, jak to dělat doma, a podržte ruční zrcadlo, aby viděl boky a zátylek. Do karty klienta zapište výšku, nástavce a páčku. Až klient odejde, vyčistěte vlasy z čepele strojku, vydezinfikujte nástroje, čepel promažte a žiletku z břitvy vhoďte do kontejneru na ostré předměty.",
        image: { src: img("vuot-san-pham-tao-kieu-sau-khi-cat-fade"), alt: "Barber dlaněmi vetírá stylingový přípravek do vršku vlasů mužského klienta, boky jsou už ostříhané nakrátko a upravené" },
      },
    ],
  },
  faq: [
    {
      q: "Kde začít, když se dělá fade?",
      a: "Vodicí linií: jedním nástavcem, vedeným od linie vlasů nahoru do výšky domluvené s klientem, všude kolem hlavy ve stejné výšce. Oblast pod vodicí linií se potom rozdělí na dvě nebo tři pásma, nejnižší je nejkratší, a teprve potom se pásma propojují.",
    },
    {
      q: "Dělá se fade na mokré, nebo suché vlasy?",
      a: "V postupu lekce jsou vlasy čisté a suché, před určením vodicí linie sčesané dolů. Mezi průchody strojkem smeťte volné vlasy nebo je jemně odfoukněte fénem, protože volné vlasy schovávají čáry.",
    },
    {
      q: "Jak se zbavit čáry mezi dvěma pásmy ve fade?",
      a: "Použijte délku mezi těmito dvěma pásmy, s páčkou napůl otevřenou nebo půlnástavcem, a jeďte jen podél čáry, pak strojek vytočte ven. Neprojíždějte celou oblast ani výš, protože tím celý fade posunete výš, než klient chtěl.",
    },
    {
      q: "Proč se strojek v bodě zastavení vytáčí ven?",
      a: "Vytočením čepel opouští vlasy postupně, takže bod zastavení zmizí. Zastavení a stažení strojku rovně nebo silný tlak z bodu zastavení udělá čáru a díru. Pohyb vychází z uvolněného zápěstí, ne z celé paže.",
    },
    {
      q: "Jedna strana fade je výš než druhá. Jak to opravit?",
      a: "Jediné řešení je zvednout nižší stranu, aby odpovídala, protože ostříhané vlasy se dolů vrátit nedají. Proto obě strany porovnáte hned po určení vodicí linie, dokud je rozdíl ještě snadné opravit.",
    },
    {
      q: "Použít na část na kůži ve skin fade fóliový strojek, nebo břitvu?",
      a: "Obojí jde. Fóliový strojek je k pokožce šetrnější. Břitva se používá jen s novou jednorázovou žiletkou, po směru růstu, na jeden tah. Pokud kůže zčervená nebo klient pocítí pálení, přestaňte, a na pokožce hlavy s ránou nebo zánětem neholte natěsno.",
    },
  ],
  related: ["cat-nam-fade-hieu-dung", "cat-nam-co-ban", "cat-nam-tao-kieu", "ve-sinh-dung-cu"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/son-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "gel-lak-postup",
  lesson: "son-gel",
  category: "nail",
  title: "Gel lak: postup v 10 krocích od přípravy nehtů po top coat",
  metaTitle: "Gel lak: postup v 10 krocích pro manikúru na 2–3 týdny",
  metaDescription:
    "Gel lak postup krok za krokem: kontrola nehtů, suchá práce s kůžičkou, broušení, báze, dvě vrstvy barvy, top coat, doby v LED a UV a proč se gel odlupuje.",
  keyword: "gel lak postup",
  keywords: ["jak nanést gel lak", "gel lak krok za krokem", "gel lak se odlupuje u nehtové kůžičky", "jak dlouho vytvrzovat gel lak", "proč se gel lak svraští", "gelové nehty doma"],
  excerpt: "Celý postup s gel lakem pro manikérky i domácí použití: deset kroků, doby vytvrzování a drobné chyby v přípravě, kvůli kterým se sada odlupuje už za pár dní.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-nail-son-gel-cho-khach-tai-salon"),
    alt: "Nehtová designérka v černých rukavicích natírá klientce nehty červeným gel lakem u mramorového stolu v elegantním salonu",
  },
  takeaways: [
    "Většina odlupování vzniká v **přípravě nehtů**, především kvůli tenké blance kůže zbylé u nehtové kůžičky, ne kvůli lahvičce.",
    "Pracujte nasucho, bez odmáčení: nehet, který nasákne vodou, nabobtná a po nalakování se smrští a stáhne gel.",
    "Každá vrstva gelu je **tenká**, drží se dál od kůže a před vytvrzením se zapečetí po volném okraji.",
    "Vytvrzujte po dobu, kterou uvádí výrobce gelu, a v lampě, kterou předepisuje: LED bývá obvykle 30–60 sekund, UV asi 2 minuty.",
    "Správně provedená manikúra s gel lakem zůstává lesklá 2 až 3 týdny.",
  ],
  intro: [
    "Gel lak a jeho postup vypadají na papíře jednoduše: báze, barva, top, vytvrdit. Přesto z téže lahvičky pošle jedna manikérka klientku domů s nehty, které vydrží tři týdny, a druhá vidí, jak se gel odlupuje u nehtové kůžičky po čtyřech dnech. Rozdíl je v tom, co se děje dřív, než se lahvička otevře.",
    "Tento článek prochází celý postup z lekce „Gel lak: praktický postup od A do Z“ z kurzu Nehty ve VaraaAi Academy: od chvíle, kdy si klientka sedne, po poslední kapku olejíčku na nehtovou kůžičku, s dobami vytvrzování a opravami chyb, které začátečnice dělají nejčastěji. Video k lekci si můžete pustit níže a pak procházet kroky jeden po druhém.",
  ],
  sections: [
    {
      id: "proc-priprava-nehtu-rozhoduje-o-tom-jak-dlouho-gel-lak-vydrz",
      title: "Proč příprava nehtů rozhoduje o tom, jak dlouho gel lak vydrží",
      blocks: [
        { p: "Gel se pojí s nehtovou plotýnkou, která je čistá, suchá a lehce zdrsněná. S kůží se nepojí, s mastnotou se nepojí a s nehtem, který byl právě odmočený, se pojí špatně. Tyto tři skutečnosti vysvětlují téměř každý případ odlupování, se kterým se nová manikérka setká." },
        {
          ul: [
            "**Tenká blanka kůže na nehtové plotýnce.** U kořene nehtu je vždy tenká průhledná vrstva kůže přilepená na plotýnce, kterou je okem těžké vidět. Když ji přelakujete, gel se na tomto místě za pár dní odlepí.",
            "**Nehet plný vody.** Odmočený nehet nabobtná. Po nalakování vyschne a smrští se, ale vrstva gelu se s ním nesmrští. Proto gel lak vyžaduje suchou práci s kůžičkou, bez odmáčení.",
            "**Mastnota z kůže.** Jakmile je nehet odmaštěný, stačí jeden dotek konečku prstu a zůstane na něm mastnota. Manikérka se nehtové plotýnky nedotýká a připomíná to i klientce.",
          ],
        },
        { note: "Pokud se klientka stále vrací s odlupováním gelu u nehtové kůžičky, nespěchejte s výměnou značky. Nejdřív se znovu podívejte, jak odstraňujete tenkou blanku kůže a jak důkladně brousíte v oblasti nehtové kůžičky.", kind: "tip", title: "Z praxe" },
      ],
    },
    {
      id: "doby-vytvrzovani-gel-laku-led-a-uv",
      title: "Doby vytvrzování gel laku: LED a UV",
      blocks: [
        { p: "Gel neschne na vzduchu jako běžný lak. Ztuhne až po dostatečně dlouhém pobytu pod lampou a pod lampou takového typu, jaký výrobce gelu vyžaduje. Čísla níže jsou obvyklá; správná hodnota pro váš gel je ta, která je uvedena na přípravku." },
        {
          table: {
            head: ["Lampa", "Obvyklý čas na vrstvu", "Poznámka"],
            rows: [
              ["LED", "30–60 sekund", "Top coat obvykle potřebuje celých 60 sekund"],
              ["UV", "Asi 2 minuty", "Pomalejší než LED, ale pořád je třeba dodržet celou dobu"],
            ],
          },
        },
        { p: "Nedovytvrzený gel není vytvrzený skrz naskrz. Povrch může být na dotek pevný, ale vrstva se snadno odlupuje a nevytvrzený gel pod ní zvyšuje pravděpodobnost alergie. Delší vytvrzování nenahradí špatnou lampu." },
        { img: { src: img("ho-den-led-son-gel"), alt: "Ruka klientky leží naplocho v LED lampě na gel, čtyři prsty vedle sebe ve fialovém světle", caption: "Nejdřív natřete a vytvrďte čtyři prsty. Palce se dělají zvlášť, aby ležely v lampě naplocho." } },
      ],
    },
    {
      id: "proc-se-gel-lak-odlupuje-svrasti-nebo-tece",
      title: "Proč se gel lak odlupuje, svraští nebo teče",
      blocks: [
        { p: "Téměř každý problém na gelové manikúře lze vysledovat k jednomu uspěchanému kroku. Tabulka shrnuje ty, se kterými se začátečnice setkávají nejčastěji, i krok, na který se znovu podívat." },
        {
          table: {
            head: ["Co vidíte", "Obvyklá příčina", "Oprava"],
            rows: [
              ["Odlupování u nehtové kůžičky", "Na nehtové plotýnce zůstala blanka kůže, nebo se gel dotkl kůže", "Při práci s kůžičkou blanku odstraňte; kolem nehtové kůžičky nechte mezeru tenkou jako vlásek"],
              ["Odlupování na špičce", "Volný okraj nebyl zapečetěn", "Štětcem přejeďte přes volný okraj v bázi, barvě i top coatu"],
              ["Svraštělý gel, uvnitř měkký", "Vrstva příliš silná, než aby ji lampa vytvrdila skrz naskrz", "Natírejte tence; pokud je barva neúplná, přidejte další tenkou vrstvu"],
              ["Gel teče na jednu stranu", "Palec v lampě nakloněný", "Nejdřív čtyři prsty, pak každý palec zvlášť, položený naplocho"],
              ["Gel nedrží, odlupuje se po skvrnách", "Na nehtu zůstal lesk, prach nebo mastnota po dotyku", "Lehce zmatněte do matu, odmastěte a pak se prsty nehtové plotýnky nedotýkejte"],
            ],
          },
        },
      ],
    },
    {
      id: "bezpecnost-pri-praci-s-gel-lakem-alergie-a-tpo",
      title: "Bezpečnost při práci s gel lakem: alergie a TPO",
      blocks: [
        { p: "První pravidlo práce s gelem je, že **nevytvrzený gel se nikdy nesmí dotknout kůže**. Gel na kůži způsobuje odlupování laku a opakovaný kontakt může později vést k alergii, u klientky i u manikérky. Pokud se gel dostane na kůži, očistěte ho dřevěnou tyčinkou, než ruka půjde do lampy; nikdy ho nevytvrzujte a pak neodškrabávejte." },
        {
          ul: [
            "Než začnete, zeptejte se, zda klientce gel někdy způsobil svědění, zarudnutí nebo uvolňování nehtů. Pokud ano, může to být příznak alergie a nemáte pokračovat.",
            "Pokud klientka během služby pocítí svědění, zarudnutí nebo otok kolem nehtů, přestaňte.",
            "Noste rukavice na ochranu vlastní kůže, protože s gelem pracujete každý den.",
            "Zelené nebo žluté, ztluštělé či drolící se nehty, zarudlá oteklá kůže, hnis nebo otevřená rána: neošetřujte a doporučte klientce lékaře.",
          ],
        },
        { note: "Od 1. září 2025 je v Evropské unii TPO v nehtových přípravcích zakázáno. Pokud pracujete v Evropě, přečtěte si seznam složek gelů ve své polici. Pravidla se v jednotlivých zemích liší, zjistěte si proto ta, která platí tam, kde pracujete.", kind: "warn", title: "Zkontrolujte složení svého gelu" },
        { p: "Více o chemických alergiích v salonu najdete v lekci [Alergie a chemické látky](lesson:di-ung-hoa-chat) v kurzu Hygiena a bezpečnost." },
      ],
    },
    {
      id: "pece-po-gel-laku-co-rict-klientce",
      title: "Péče po gel laku: co říct klientce",
      blocks: [
        { p: "Krásná sada v okamžiku, kdy klientka vstává z křesla, je jen polovina práce. Druhou polovinou jsou tři krátké rady, které říkáte, zatímco vmasírováváte olejíček:" },
        { img: { src: img("nho-dau-duong-quanh-mong-sau-khi-son-gel"), alt: "Nehtová designérka kape kapku zlatého olejíčku na kůži u kořene nehtu natřeného červeným gelem" } },
        {
          ol: [
            "Při mytí nádobí a úklidu noste rukavice.",
            "Každý den používejte olejíček na nehtovou kůžičku kolem nehtů.",
            "Gel nikdy neodlupujte. Za 2–3 týdny přijďte do salonu, kde ho odstraní a udělají znovu.",
          ],
        },
        { img: { src: img("bo-mong-son-gel-do-hoan-thien"), alt: "Obě ruce klientky s deseti lesklými červenými gelovými nehty a úhlednou linií u nehtové kůžičky", caption: "Hotová gelová manikúra: hladký sklovitý povrch, rovná linie u nehtové kůžičky a žádný gel na kůži." } },
        { p: "Když klientka odejde, stůl pořád čeká na vás. Kovové nástroje se umyjí, vydezinfikují a vysterilizují; jednorázové věci jdou do koše; stůl a lampa se otřou, než si sedne další klientka. Postup je v lekci [Nástroje po každé klientce](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "dejte-gelovou-manikuru-na-rezervacni-stranku-sveho-salonu",
      title: "Dejte gelovou manikúru na rezervační stránku svého salonu",
      blocks: [
        { p: "Až vám postup přejde do krve, nechte klientky objednávat gelovou manikúru online, místo aby si s vámi dokola dopisovaly. Ve VaraaAi [přidáte službu](lesson:dich-vu) s přesným časem, který vám jedna sada zabere, včetně úklidu stolu, a pak [vytvoříte ceník](lesson:bang-gia), který vystavíte v salonu. Software je pro majitele salonů zdarma: [podívejte se na VaraaAi pro salony](/business)." },
      ],
    },
  ],
  howTo: {
    title: "Gel lak postup krok za krokem",
    id: "gel-lak-postup-krok-za-krokem",
    after: "proc-priprava-nehtu-rozhoduje-o-tom-jak-dlouho-gel-lak-vydrz",
    lead: "Deset kroků odpovídá pořadí videa lekce. Prvních šest je příprava a právě tam se vyplatí zpomalit.",
    supplies: [
      "Zatlačovač a kleštičky na kůžičku, sterilizované a ještě zavřené v sáčku",
      "Pilník 180 a jemný buffer, nové pro každou klientku",
      "Bezprašné ubrousky a cleaner na nehty",
      "Báze gel, barevný gel a top gel",
      "LED nebo UV lampa takového typu, jaký výrobce gelu vyžaduje",
      "Dřevěné tyčinky, olejíček na nehtovou kůžičku, rukavice",
    ],
    steps: [
      {
        name: "Umyjte, vydezinfikujte a prohlédněte nehty",
        text: "Umyjte a vydezinfikujte ruce sobě i klientce a pozorně si prohlédněte nehty a kůži kolem nich. Zelené nebo žluté, ztluštělé či drolící se nehty, zarudlá oteklá kůže, hnis nebo otevřená rána znamenají žádnou službu a doporučení navštívit lékaře. Zeptejte se také, zda gel někdy způsobil svědění, zarudnutí nebo uvolňování nehtů.",
      },
      {
        name: "Připravte si nástroje",
        text: "Mějte před začátkem vše na stole, abyste nemuseli uprostřed služby vstávat v rukavicích od gelu. Kovové nástroje zůstávají v sáčku na sterilizaci až do této chvíle; pilník a buffer jsou pro každou klientku nové.",
        image: { src: img("dung-cu-son-gel-can-chuan-bi"), alt: "Pomůcky na gel lak rozložené na mramorovém stole: sáček na sterilizaci s kleštičkami a zatlačovačem, pilník, buffer, báze, barevný a top gel, LED lampa, olejíček a rukavice" },
      },
      {
        name: "Vytvarujte nehty",
        text: "Pilník držte mírně nakloněný pod volným okrajem a pilujte jedním směrem, od boku ke středu. Nepilujte sem a tam jako pilou: nehet se zahřívá a může se začít třepit do vrstev. Všech deset nehtů tvarujte stejně do tvaru, který si klientka vybrala.",
      },
      {
        name: "Práce s kůžičkou nasucho, bez odmáčení",
        text: "Zatlačovač držte zhruba pod úhlem 45 stupňů a jemně odsuňte kůži u kořene nehtu, pak seškrábněte tenkou průhlednou blanku, která ještě ulpívá na nehtové plotýnce. Kleštičkami odstraňte jen uvolněnou odumřelou kůži, tu bílou a suchou část. Živou kůži nikdy nestříhejte: hluboký řez krvácí a otevírá cestu infekci.",
        image: { src: img("day-da-chan-mong-truoc-khi-son-gel"), alt: "Nehtová designérka drží zatlačovač pod úhlem 45 stupňů a jemně odsouvá nehtovou kůžičku na přirozeném nehtu klientky", caption: "Zatlačovač zůstává nakloněný a jemně se pohybuje ke kloubu, bez tlaku na nehtovou plotýnku." },
      },
      {
        name: "Velmi lehce zmatněte",
        text: "Jemným bufferem přejeďte po celé nehtové plotýnce, jen tak, aby zmizel lesk. Dávejte pozor na oblast u nehtové kůžičky a oba boční valy, které se snadno přehlédnou. Nebruste silně: tenčí nehet je slabší a bolí.",
        image: { src: img("cha-nham-mat-mong-bang-phao-min"), alt: "Nehtová designérka tiskne plochou stranu bílého bufferu na přirozený nehet, aby odstranila lesk" },
      },
      {
        name: "Odmastěte nehtovou plotýnku",
        text: "Smeťte všechen prach, potom každý nehet důkladně otřete bezprašným ubrouskem s cleanerem na nehty, včetně boků a volného okraje. Od tohoto okamžiku se nehtové plotýnky nikdo nedotýká. Pokud váš gelový systém zahrnuje bonder nebo primer, naneste ho nyní přesně podle pokynů výrobce.",
      },
      {
        name: "Naneste velmi tenkou bázi",
        text: "Naberte na štětec velmi málo gelu. Položte ho doprostřed nehtu, posuňte ho těsně ke kůži s mezerou tenkou jako vlásek a pak ho táhněte přímo dolů ke špičce. Udělejte boky a potom přejeďte štětcem přes volný okraj a zapečeťte ho. Gel na kůži se před vytvrzením očistí dřevěnou tyčinkou.",
        image: { src: img("son-lop-base-gel-mong"), alt: "Štětec s čirým gelem bází spočívá uprostřed nehtu u nehtové kůžičky; natřená část vypadá mokře a lesklá, zbytek je ještě matný" },
      },
      {
        name: "Vytvrďte po správnou dobu",
        text: "Do lampy: LED obvykle 30–60 sekund, UV asi 2 minuty a vždy čas uvedený na přípravku. Nejdřív natřete a vytvrďte čtyři prsty, pak palce zvlášť, aby ležely v lampě naplocho. Nakloněný palec nechá gel stéct na jednu stranu.",
      },
      {
        name: "Naneste dvě tenké vrstvy barvy",
        text: "Tři tahy na vrstvu: střed, vlevo, vpravo. Zapečeťte volný okraj a vytvrďte. První vrstva bývá neúplná, to je normální, nesnažte se ji zakrýt silnou vrstvou: silný gel se svraští a nevytvrdí se skrz naskrz. Druhá vrstva se dělá stejně. Velmi tmavé nebo velmi světlé odstíny mohou potřebovat tenkou třetí vrstvu.",
        image: { src: img("son-lop-mau-gel-ba-duong-co"), alt: "Nehtová designérka vede pruh červeného gelu středem nehtu, boky jsou ještě holé a u nehtové kůžičky zůstává tenká mezera", caption: "První tah vede středem; další dva pokryjí boky." },
      },
      {
        name: "Zapečeťte top coatem a dokončete olejíčkem",
        text: "Překryjte top coatem veškerou barvu včetně volného okraje, abyste ji zapečetili. Top coat může být o něco silnější než vrstvy barvy, aby byl povrch hladký a sklovitý. Vytvrzujte po celou dobu, u LED obvykle 60 sekund. Pokud váš top coat zanechává lepivou vrstvu, setřete ji cleanerem; top coat bez lepivé vrstvy nic nepotřebuje. Dokončete kapkou olejíčku kolem každého nehtu a jemnou masáží.",
        image: { src: img("phu-lop-top-gel-bong"), alt: "Nehtová designérka štětcem nanáší čirý top coat na červený gelový nehet, čerstvě pokrytý nehet se leskne jako zrcadlo" },
      },
    ],
  },
  faq: [
    {
      q: "Jak dlouho vydrží gel lak?",
      a: "Při dodržení celého postupu zůstane manikúra s gel lakem lesklá a nepoškozená 2 až 3 týdny. Do té doby nehet dorostl a je vidět báze, takže klientka přijde do salonu, aby se lak odstranil a udělal znovu, místo aby ho doma odlupovala.",
    },
    {
      q: "Proč se mi gel lak odlupuje u nehtové kůžičky po několika dnech?",
      a: "Nejčastější příčinou je tenká průhledná blanka kůže, která zůstala na nehtové plotýnce, nebo gel, který se při nanášení dotkl kůže. Gel se s kůží nepojí. Blanku seškrábněte při práci s kůžičkou a při lakování nechte kolem nehtové kůžičky mezeru tenkou jako vlásek.",
    },
    {
      q: "Jak dlouho se vytvrzuje gel lak v LED lampě?",
      a: "Obvykle 30–60 sekund na vrstvu v LED lampě a asi 2 minuty v UV lampě. Značky se liší, správný čas je tedy ten, který je vytištěný na přípravku, s lampou takového typu, jaký výrobce vyžaduje. Nedovytvrzený gel se snadno odlupuje a spíše způsobí alergii.",
    },
    {
      q: "Proč se mi gel lak svraští?",
      a: "Vrstva je příliš silná. Světlo lampy se nedostane ke gelu pod ní, takže se vršek smrští a svraští, zatímco vnitřek zůstane měkký. Natírejte tenké vrstvy, a pokud je barva ještě neúplná, přidejte další tenkou vrstvu místo jedné silné.",
    },
    {
      q: "Je třeba před gelovou manikúrou nehty odmáčet?",
      a: "Ne. Nehet, který nasákne vodou, nabobtná a po nalakování se smrští a gel se snadno odlupuje. U gel laku se kůžička upravuje nasucho zatlačovačem a kleštičkami.",
    },
    {
      q: "Liší se gelové nehty doma od salonní manikúry?",
      a: "Kroky jsou úplně stejné. Při práci doma nejvíc dbejte na to, aby nevytvrzený gel nepřišel na kůži, na lampu, kterou váš gel předepisuje, a na vytvrzování po celou dobu. Pokud zpozorujete svědění, zarudnutí nebo otok kolem nehtů, přípravek přestaňte používat.",
    },
  ],
  related: ["gel-hieu-dung", "thao-gel", "builder-gel", "ve-sinh-dung-cu"],
};

export default article;

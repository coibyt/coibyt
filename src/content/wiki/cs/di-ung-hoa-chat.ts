import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/di-ung-hoa-chat/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "alergie-na-gel-lak",
  lesson: "di-ung-hoa-chat",
  category: "safety",
  title: "Alergie na gel lak, lepidlo na řasy a barvu na vlasy: příznaky a 5 pravidel prevence",
  metaTitle: "Alergie na gel lak, lepidlo a barvu: příznaky a prevence",
  metaDescription:
    "Alergie na gel lak, lepidlo na řasy a barvu na vlasy: podráždění, nebo alergie, proč se projeví pozdě a trvá, hlavní spouštěče, 5 pravidel prevence a první kroky.",
  keyword: "alergie na gel lak",
  keywords: [
    "alergie na barvu na vlasy",
    "alergie na barvu na vlasy příznaky",
    "test alergie na barvu na vlasy",
    "za jak dlouho se projeví alergie na barvu na vlasy",
    "alergie na lepidlo na řasy",
    "HEMA v gel laku",
    "zákaz TPO v EU",
  ],
  excerpt: "Alergie při práci s nehty, řasami a barvami na vlasy přijdou pozdě, bez varování a většinou zůstanou na celý život. Předejít jim jde pěti drobnými denními návyky.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-lam-dep-xem-chai-hoa-chat-trong-salon"),
    alt: "Tmavovlasá kosmetička s nízkým drdolem a černými nitrilovými rukavicemi drží ve výšce očí malou skleněnou lahvičku a pozorně si ji prohlíží",
  },
  takeaways: [
    "**Podráždění** je přímé poškození kůže a po ukončení kontaktu odezní. **Alergie** znamená, že si imunitní systém látku zapamatoval, a obvykle zůstává na celý život.",
    "Alergická reakce se často objeví za 1–3 dny a může se ukázat na očních víčkách, v obličeji nebo na krku, nejen tam, kam se přípravek dostal.",
    "U gelu a akrylu je riziko v **nevytvrzeném přípravku** a v prachu z pilování gelu, který nebyl úplně vytvrzený. Držte ho mimo kůži.",
    "Klientka nebo klient, kteří někdy reagovali na barvu nebo na tetování černou henou, se nebarví: žádná barva na vlasy, žádné barvení řas ani obočí.",
    "Dušnost, oteklé rty nebo obličej, závrať: volejte ihned tísňové číslo (v EU 112).",
  ],
  intro: [
    "Alergie na gel lak obvykle začíná nenápadně: svěděním na prstech a několika drobnými puchýřky, které si nehtová designérka vysvětlí častým mytím rukou. O pár měsíců později má červená a oteklá oční víčka, i když se gel k očím nikdy nepřiblížil. Než zajde k lékaři, tělo si látku už zapamatovalo a od té chvíle reakci vyvolá i nejmenší dotyk nevytvrzeného gelu. Někteří zkušení profesionálové kvůli tomu museli obor opustit.",
    "Tento článek vychází z lekce „Alergie a chemie: gel, akryl, lepidlo na řasy, barvy“ z kurzu Hygiena a bezpečnost ve VaraaAi Academy. Dozvíte se, jak rozeznat podráždění od alergie, které látky při práci s nehty, řasami a vlasy způsobují alergie nejčastěji, pět pravidel prevence a co dělat, když zareaguje klientka, klient nebo vy sami. Nenahrazuje lékařskou radu.",
  ],
  sections: [
    {
      id: "podrazdeni-nebo-alergie-jaky-je-rozdil",
      title: "Podráždění, nebo alergie: jaký je rozdíl",
      blocks: [
        { p: "Obě slova se často používají, jako by znamenala totéž. Jsou to ale dvě rozdílné věci a liší se i to, co s nimi dělat." },
        {
          table: {
            head: ["", "Podráždění", "Alergie"],
            rows: [
              ["Co to je", "Přímé poškození kůže vodou, mýdlem nebo acetonem", "Imunitní systém si zapamatoval látku a bere ji jako nepřítele"],
              ["Co vidíte", "Suchá, zarudlá, popraskaná kůže v místě kontaktu", "Svědění, zarudnutí, puchýře, otok, a to už po nepatrném množství"],
              ["Jak to probíhá", "Přestanete kontakt, pečujete o kůži a zhojí se", "Většinou na celý život. Jediné řešení je látce se úplně vyhnout"],
            ],
          },
        },
        { p: "Obojí spolu souvisí. Kůže popraskaná podrážděním pouští chemikálie dovnitř snadněji, takže péče o ruce je součástí prevence alergie. O péči o kůži a o výběru rukavic je lekce [Hygiena rukou, rukavice a ochranné pomůcky](lesson:rua-tay-gang-tay)." },
      ],
    },
    {
      id: "proc-muzete-roky-pracovat-s-gelem-a-presto-dostat-alergii-na",
      title: "Proč můžete roky pracovat s gelem a přesto dostat alergii na gel lak",
      blocks: [
        { p: "Alergie nevaruje. Někdo může pět let pracovat s gelem bez jakýchkoli potíží. Pokaždé, když se ale nevytvrzený přípravek dotkne kůže, tělo si zapíše o kousek víc, až jednoho dne překročí práh. Věta „dělám to roky a nikdy se nic nestalo“ proto není důkazem bezpečí." },
        { p: "Reakce také bývá opožděná, přichází jeden až tři dny po kontaktu, takže ji mnoho lidí nespojí s příčinou. Může se objevit daleko od místa, kam se přípravek dostal: na očních víčkách, v obličeji, na krku. Ruce s přípravkem se těchto míst dotýkají a prach i výpary se tam šíří vzduchem." },
        { img: { src: img("di-ung-gel-sung-do-mi-mat"), alt: "Detailní záběr na tvář ženy bez make-upu, obě horní oční víčka mírně oteklá, růžovočervená a lehce se šupinatí", caption: "Červená a oteklá víčka mohou být projevem alergie na přípravky na nehty, i když se přípravek očí nikdy nedotkl." } },
        { note: "Nehtová designérka, která dělá gel roky a teď má svědění a puchýřky na prstech, by si neměla namlouvat, že po tak dlouhé době to alergie být nemůže. Právě tak vypadá typická profesní alergie a správný krok je včas navštívit dermatologa.", kind: "info", title: "Případ z kvízu k lekci" },
      ],
    },
    {
      id: "ktere-latky-zpusobuji-alergie-pri-praci-s-nehty-rasami-a-vla",
      title: "Které látky způsobují alergie při práci s nehty, řasami a vlasy",
      blocks: [
        {
          table: {
            head: ["Obor", "Častý alergen", "Kde je"],
            rows: [
              ["Nehty", "Skupina akrylátů", "Gel lak, stavební gel, akrylová tekutina, lepidlo na nehty"],
              ["Prodloužení řas", "Kyanoakrylát", "Lepidlo na řasy, včetně lepidel prodávaných jako pro citlivé oči"],
              ["Barvy na vlasy, řasy a obočí", "Barvivo PPD a příbuzné látky", "Barvy a barvicí přípravky; černá henna je jím také často smíchaná"],
              ["Odbarvování", "Jemný prach z odbarvovacího prášku", "Odbarvovací prášek při odměřování a míchání"],
            ],
          },
        },
        { h3: "Nehty: riziko je v nevytvrzeném přípravku" },
        { p: "Akryláty jsou silné senzibilizátory, dokud jsou tekuté a nevytvrzené. Po úplném vytvrzení jsou téměř neškodné. Chránit se musíte před gelem na kůži před vytvrzením, před gelem zbylým na hrdlech lahviček a na rukojetích štětců a před prachem z vrstvy, která nebyla úplně vytvrzená." },
        { h3: "Řasy: výpary lepidla" },
        { p: "Lepidlo na řasy je kyanoakrylát, stejná skupina jako vteřinové lepidlo. Jeho výpary štípou v očích, vyvolávají rýmu a mohou u klientky či klienta způsobit alergii. Ohrožená je i řasová stylistka, která se denně hodiny sklání nad kapkou lepidla." },
        { img: { src: img("giot-keo-noi-mi-tren-da-ngoc"), alt: "Ruka v rukavici pinzetou namáčí prodlužovací řasu do kapky černého lepidla na nefritovém kamínku, vzadu leží klientka se zavřenýma očima", caption: "Kapka lepidla je po celou návštěvu blízko obličeje řasové stylistky." } },
        { h3: "Barvy a odbarvování" },
        { p: "Alergie na PPD může být velmi těžká a otéká celý obličej. Před každým barvením stojí za to položit jednu otázku: nechala si klientka nebo klient někdy udělat tetování černou henou, například na dovolené? Černá henna bývá právě touto látkou často smíchaná, takže kdo na ni reagoval, má při barvení vlasů riziko těžké reakce." },
        { p: "Odbarvovací prášek se práší na jemný prach. Při dlouhodobém vdechování může u kadeřnic a kadeřníků vyvolat kýchání a sípání a vést dokonce k astmatu. Další příčiny alergií v salonu jsou parfemace a latexové rukavice." },
        { img: { src: img("bot-tay-toc-bay-bui-min-khi-pha"), alt: "Ruka v rukavici sype odměrku světle modrého odbarvovacího prášku do misky a do vzduchu stoupá oblak jemného prachu" } },
      ],
    },
    {
      id: "pet-pravidel-jak-predejit-alergii-na-gel-akryl-a-lepidlo",
      title: "Pět pravidel, jak předejít alergii na gel, akryl a lepidlo",
      blocks: [
        { p: "Profesní alergie není nešťastná náhoda. Většině jde předejít drobnými návyky opakovanými každý den." },
        { h3: "1. Nevytvrzený přípravek se nikdy nesmí dotknout kůže" },
        { p: "Při nanášení nechte od kůže malou mezeru. Pokud se něco dostane na kůži, očistěte to ještě před tím, než ruka půjde do lampy. Otírejte hrdla lahviček, rukojeti štětců a stůl, protože právě jich se ruce dotýkají celý den. Postup krok za krokem je v lekci [Jak nanášet gel lak](lesson:son-gel)." },
        { img: { src: img("gat-gel-dinh-da-bang-que-go-truoc-khi-ho"), alt: "Nehtová designérka v černých rukavicích šikmým koncem dřevěné tyčinky sundává pruh červeného gelu z kůže vedle čerstvě nalakovaného nehtu" } },
        { h3: "2. Vytvrzujte úplně" },
        { p: "Používejte lampu, kterou předepisuje značka vašeho gelu, vytvrzujte po celou dobu a nanášejte tenké vrstvy. Tlustá nebo nedovytvrzená vrstva zůstává uvnitř částečně tekutá a právě ta senzibilizuje." },
        { h3: "3. Nitrilové rukavice, často měněné" },
        { p: "Rukavice chrání vaše ruce, ale chemikálie jimi časem prostupují, takže rukavice s přípravkem se vymění, nepřetírá se a nenechává na ruce." },
        { h3: "4. Udržujte čistý vzduch" },
        { p: "Při pilování nebo broušení zapněte odsávání u stolu. Nechte běžet větrání. Každou lahvičku zavřete hned po použití a používejte koš s víkem. Pokyny města Helsinky vyžadují u stanoviště pro akrylové nehty dostatečně účinné místní odsávání. Větrání celého salonu je v lekci [Denní úklid salonu a vnitřní kontrolní plán](lesson:ve-sinh-tiem)." },
        { img: { src: img("day-nap-chai-va-thung-rac-co-nap"), alt: "Ruka v rukavici utahuje uzávěr malé skleněné lahvičky, vedle stojí tři zavřené kelímky a koš s víkem" } },
        { h3: "5. Vědět, co používáte" },
        { p: "Nakupujte od dodavatelů v Evropě, s etiketami a seznamem složek. Požádejte dodavatele o bezpečnostní list (SDS) každého přípravku: píše se v něm, jaké rukavice nosit a jakou poskytnout první pomoc." },
        { img: { src: img("doc-nhan-thanh-phan-chai-gel"), alt: "Mladá nehtová designérka v krémovém topu stojí u police s gel laky a drží malou lahvičku těsně u očí, aby přečetla etiketu" } },
        { note: "V Evropské unii musí mít přípravky na nehty obsahující HEMA na obalu upozornění „Pouze pro profesionální použití“ a „Může vyvolat alergickou reakci“. TPO je v přípravcích na nehty zakázané od 1. září 2025: salony ho nesmějí dál používat, ani zásoby koupené dříve. Pravidla pro chemické látky se v jednotlivých zemích liší, zjistěte si proto, jaká platí tam, kde pracujete.", kind: "warn", title: "HEMA a TPO v Evropě" },
      ],
    },
    {
      id: "test-snasenlivosti-pred-barvenim-vlasu-ras-a-oboci",
      title: "Test snášenlivosti před barvením vlasů, řas a obočí",
      blocks: [
        { p: "U barev na vlasy, řasy a obočí mnoho výrobců vyžaduje předem kožní test, obvykle 48 hodin před službou. Řiďte se přesně návodem k přípravku a zapište si datum testu." },
        { img: { src: img("thu-phan-ung-thuoc-nhuom-sau-tai"), alt: "Ruka v rukavici vatovou tyčinkou nanáší malou skvrnku barvy na kůži za uchem klientky s vlasy sepnutými do vysokého drdolu" } },
        {
          ul: [
            "Negativní test není záruka na věčné časy. Alergie se může objevit až při další návštěvě.",
            "Klientka nebo klient, kteří někdy reagovali na barvu nebo na černou hennu, se nebarví; doporučte, ať se zeptají lékaře. Kratší doba působení barvy ji bezpečnou nedělá.",
            "V EU musí štítky mnoha barev na vlasy a barev na řasy upozorňovat, že mohou vyvolat těžké alergické reakce a nejsou určeny osobám mladším 16 let. Před použitím nového přípravku si přečtěte etiketu.",
          ],
        },
      ],
    },
    {
      id: "co-delat-kdyz-klientka-nebo-klient-zareaguje-behem-osetreni",
      title: "Co dělat, když klientka nebo klient zareaguje během ošetření",
      blocks: [
        { p: "Sledujte svědění, pálení, zarudnutí nebo otok v místě, kde pracujete. Když se klient o něčem takovém zmíní, nepokračujte jen proto, abyste dokončili." },
        {
          ol: [
            "Okamžitě přestaňte.",
            "Přípravek z kůže velmi jemně odstraňte.",
            "Opláchněte velkým množstvím vody. Pokud se přípravek dostal do očí, vyplachujte je několik minut čistou vodou.",
            "Doporučte klientovi zajít k lékaři a dejte mu název přípravku a seznam jeho složek, aby lékař věděl, co bylo použito.",
            "Zapište incident: datum, přípravek, číslo šarže a co jste udělali.",
          ],
        },
        { img: { src: img("rua-sach-thuoc-nhuom-bang-nhieu-nuoc"), alt: "Kadeřnice v černé zástěře a rukavicích důkladně oplachuje sprchou vlasy a pokožku hlavy klientky, která se u umyvadla opírá dozadu", caption: "Když klient při barvení cítí pálení nebo svědění, vypláchněte barvu velkým množstvím vody." } },
        { note: "Dušnost, oteklé rty nebo obličej či pocit na omdlení jsou příznaky těžké reakce. Přestaňte a ihned volejte tísňové číslo; nedávejte klientovi vodu a nečekejte, jak se to vyvine. V Evropské unii je společné tísňové číslo 112.", kind: "warn", title: "Kdy volat záchranku" },
        { p: "Další nehody v salonu, například krvácení nebo vystříknutí chemikálií do očí, jsou v lekci [Incidenty: krvácení, alergické reakce, popáleniny](lesson:xu-ly-su-co)." },
      ],
    },
    {
      id: "kdyz-je-alergie-vase",
      title: "Když je alergie vaše",
      blocks: [
        { p: "Neskrývejte ji, neléčte se sami a nepracujte dál. Včas navštivte dermatologa. Epikutánní testy dokážou určit přesnou látku, na kterou jste alergičtí. Kdo to zjistí brzy a změní způsob práce, často v oboru zůstane." },
        { img: { src: img("tho-nail-di-kham-bac-si-da-lieu"), alt: "Dermatoložka v bílém plášti prohlíží pod lupou s lampou ruce mladé kosmetičky v jasné ordinaci" } },
        { h3: "Vedení záznamů se souhlasem klienta" },
        { p: "Dobré záznamy znamenají, že si nemusíte pamatovat, kdo je na co alergický. U každé klientky a klienta si poznamenejte známé alergie, data testů a použité přípravky. Ve VaraaAi je na to místo interní poznámky v profilu klienta, které vidí jen salon. [Kniha zákazníků](lesson:khach-hang) má vlastní lekci." },
        { p: "Názvy přípravků a značky se také snáz dohledají, když zásoby salonu zadáte do [skladu](lesson:kho-hang) hned po příjmu dodávky." },
      ],
    },
  ],
  faq: [
    {
      q: "Jak se projevuje alergie na gel lak?",
      a: "Obvykle svěděním, zarudnutím, drobnými puchýřky nebo otokem na prstech a kolem nehtů, a to jeden až tři dny po kontaktu. Reakce se může ukázat i na očních víčkách, v obličeji nebo na krku. Pokud si těchto příznaků všimnete, přestaňte přicházet do kontaktu s gelem a navštivte dermatologa.",
    },
    {
      q: "Odezní alergie na gel lak?",
      a: "Jakmile je tělo na látku alergické, bývá to většinou na celý život a od té chvíle způsobí reakci i nepatrné množství. Jediné řešení je látce se úplně vyhnout. Dermatolog může udělat epikutánní testy a zjistit, o jakou látku přesně jde.",
    },
    {
      q: "Může se alergie na gel objevit po letech bez potíží?",
      a: "Ano. Alergie nevaruje: pokaždé, když se nevytvrzený přípravek dotkne kůže, tělo si zapíše o kousek víc, až jednoho dne překročí práh. Proto je držet nevytvrzený gel mimo kůži stejně důležité u zkušených stylistek jako u začátečnic.",
    },
    {
      q: "Může alergickou reakci vyvolat i lepidlo na řasy pro citlivé oči?",
      a: "Může. Lepidlo na řasy je kyanoakrylát a lepidlo prodávané jako jemné nebo pro citlivé oči je pořád stejná látka. Jeho výpary štípou v očích, vyvolávají rýmu a mohou způsobit alergii u klientky i u řasové stylistky, která nad lepidlem pracuje hodiny denně.",
    },
    {
      q: "Jak dlouho před barvením vlasů se dělá test snášenlivosti?",
      a: "Mnoho výrobců vyžaduje kožní test obvykle 48 hodin před službou, podle návodu k danému přípravku. Negativní test není záruka na věčné časy. Klientka nebo klient, kteří někdy reagovali na barvu nebo na černou hennu, se barvit nemají.",
    },
    {
      q: "Je TPO v gel laku zakázané?",
      a: "V Evropské unii je TPO v přípravcích na nehty zakázané od 1. září 2025, včetně zásob, které salon koupil dříve. Pravidla se v jednotlivých zemích liší, takže si zjistěte ta, která platí tam, kde pracujete, a přečtěte si složení přípravků ve své polici.",
    },
  ],
  related: ["rua-tay-gang-tay", "khi-nao-khong-lam", "xu-ly-su-co", "gel-hieu-dung"],
};

export default article;

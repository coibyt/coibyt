import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-waxing/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "depilace-voskem-postup",
  lesson: "spa-waxing",
  category: "spa",
  title: "Depilace voskem: postup ve 14 krocích na nohy, podpaží a obočí s měkkým a tvrdým voskem",
  metaTitle: "Depilace voskem: postup ve 14 krocích, nohy i podpaží",
  metaDescription:
    "Depilace voskem postup krok za krokem pro kosmetičky: příprava, konzultace, test teploty, měkký vosk na holeň, správný tah, tvrdý vosk na podpaží a obočí.",
  keyword: "depilace voskem postup",
  keywords: [
    "jak depilovat nohy voskem",
    "jak používat voskové pásky na nohy",
    "depilace podpaží tvrdým voskem",
    "jak se depiluje obočí voskem",
    "profesionální depilace voskem",
    "jak strhnout voskový pásek",
  ],
  excerpt: "Tři nejčastější oblasti krok za krokem: holeň měkkým voskem, podpaží tvrdým voskem a úprava obočí. S testem teploty, nabíráním vosku, tahem a pěti častými chybami.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuan-bi-wax-long-chan-cho-khach-tai-spa"),
    alt: "Terapeutka v černých rukavicích stojí vedle ohřívače vosku a sklenice s dřevěnými špachtlemi, klientka leží na lehátku pod bílým ručníkem s odkrytýma nohama, za ní obloukové okno",
  },
  takeaways: [
    "Vosk vyzkoušejte **čerstvou špachtlí** na vnitřní straně vlastního zápěstí a pak na malém místě na kůži klientky, než ho začnete roztírat.",
    "Měkký vosk se nanáší velmi tence ve směru růstu chloupků, v pruhu asi dlouhém jako dlaň. Příliš silná vrstva se hrudkuje, bolí a nechává chloupky.",
    "Strhněte rychle, **proti směru růstu**, nízko a téměř rovnoběžně s pokožkou, druhou rukou držte kůži napnutou. Hned potom přitiskněte dlaň.",
    "Tvrdý vosk na podpaží a obočí: o něco silnější, s tlustým okrajem k uchopení, nechat ztuhnout (už nelepí, ale je stále ohebný), než strhnete.",
    "Špachtle, která se dotkla klientky, se nikdy nevrací do nádoby. Každé namočení je čerstvá špachtle.",
  ],
  intro: [
    "Postup depilace voskem se dá naučit za odpoledne: nanést vosk, strhnout, uklidit. Aby klientku bolelo méně a kůže zůstala bez modřin a odřenin, je třeba několik dalších návyků: před každou klientkou vyzkoušet teplotu, před nanesením zkontrolovat směr růstu chloupků a vždy držet jednou rukou kůži napnutou.",
    "Tento článek vychází z lekce VaraaAi Academy „Depilace voskem krok za krokem“ v kurzu Spa a péče o pleť. Lekce depiluje tři oblasti: holeň měkkým voskem, podpaží tvrdým voskem a úpravu obočí. Na konci zvládnete všechny tři ve čtrnácti krocích, od zapnutí ohřívače po uklizení lehátka. Teplota, časování a přípravky se vždy řídí pokyny výrobce vosku a postupem vašeho salonu. Intimní depilace se tu neprobírá.",
  ],
  sections: [
    {
      id: "nez-zacnete-depilovat-pripravte-vse-a-znovu-si-prectete-konz",
      title: "Než začnete depilovat: připravte vše a znovu si přečtěte konzultační formulář",
      blocks: [
        { p: "Až máte rukavice a v ruce teplou špachtli, nemůžete hledat pinzetu ani otevírat skříňku kvůli páskům. Všechno musí být na vozíku dřív, než si klientka lehne, včetně odpadkového koše s víkem na použité špachtle." },
        { img: { src: img("dung-cu-wax-long-noi-sap-que-go-giay-wax"), alt: "Mramorová deska vozíku s kelímkem žlutého měkkého vosku, kelímkem růžového tvrdého vosku, sklenicí s dřevěnými špachtlemi, stohem voskových pásků, černými rukavicemi, lahvičkou oleje, nádobkou s mlékem, vatou, pinzetou a malými nůžkami", caption: "Dva kelímky s voskem, čisté špachtle, pásky, rukavice, olej po depilaci, zklidňující mléko, pinzeta a malé nůžky." } },
        { p: "Konzultace se nikdy nevynechává, ani u stálých klientek, protože léky, které klientka užívá, se od posledně mohly změnit. Kdo se depilovat nesmí, proč se ptáte na léky na akné a proč záleží na směru tahu, najdete v článku [Tvrdý a měkký vosk a kdo se depilovat nesmí](lesson:spa-waxing-hieu-dung)." },
      ],
    },
    {
      id: "mekky-a-tvrdy-vosk-kde-se-technika-lisi",
      title: "Měkký a tvrdý vosk: kde se technika liší",
      blocks: [
        { p: "Směr je u obou stejný: nanášet po směru růstu chloupků, strhávat proti němu, nízko u kůže. Rozdíly jsou v tabulce níže." },
        {
          table: {
            head: ["Krok", "Měkký vosk (holeň)", "Tvrdý vosk (podpaží, obočí)"],
            rows: [
              ["Před nanesením", "Mnoho značek používá velmi tenkou vrstvu pudru", "Některé značky používají velmi tenkou vrstvu oleje"],
              ["Tloušťka", "Velmi tenká a rovnoměrná", "O něco silnější, na konci s tlustým okrajem"],
              ["Sundává se", "Voskovým páskem, nechá se kousek na uchopení", "Vlastním okrajem vosku"],
              ["Kdy strhnout", "Až pásek několikrát přitlačíte", "Když ztuhne: už nelepí, ale je stále ohebný"],
            ],
          },
        },
        { p: "Pudr nebo olej má jediný účel: aby vosk přilnul k chloupku a ne ke kůži. Zda ho použijete, se řídí pokyny výrobce vosku. U tvrdého vosku příliš dlouho nečekejte: když zůstane moc dlouho, zkřehne, láme se a špatně se sundává." },
      ],
    },
    {
      id: "obtizne-oblasti-kolena-kotniky-predlokti-a-podpazi",
      title: "Obtížné oblasti: kolena, kotníky, předloktí a podpaží",
      blocks: [
        {
          ul: [
            "**Kolena a kotníky.** Kůže se tam skládá a kosti vyčnívají, proto použijte menší pásky a kůži napínejte pečlivěji.",
            "**Předloktí.** Dělá se jako holeň, ale nejdřív pečlivě zkontrolujte směr růstu chloupků, protože každý je jiný.",
            "**Podpaží.** Chloupky rostou několika směry, proto oblast rozdělte na malé úseky a každý depilujte podle jeho vlastního růstu.",
            "**Obočí.** Nejdřív se s klientkou domluvte na tvaru, použijte jen nepatrné množství vosku, daleko od oka.",
          ],
        },
        { note: "Mnoho kosmetiček požádá klientku, aby se nadechla, a strhne právě ve chvíli, kdy vydechuje. Bývá to snesitelnější.", kind: "tip", title: "Z praxe" },
      ],
    },
    {
      id: "pet-castych-chyb-pri-depilaci-voskem",
      title: "Pět častých chyb při depilaci voskem",
      blocks: [
        {
          table: {
            head: ["Chyba", "Následek", "Co dělat místo toho"],
            rows: [
              ["Nanášení silné vrstvy vosku v domnění, že silný líp drží", "Víc to bolí a zůstávají chloupky", "Tenká rovnoměrná vrstva"],
              ["Pomalé strhávání nebo strhávání nahoru", "Kůže se táhne, snadno vznikají modřiny a odřeniny", "Strhněte rychle, nízko a téměř rovnoběžně s pokožkou"],
              ["Zapomenutí napnout kůži", "Víc bolí, kůže se táhne s sebou", "Druhá ruka hned vedle pásku a napíná kůži"],
              ["Opakované přejíždění po stejném místě", "Kůže zčervená", "Nejvýš dva tahy; zbylé chloupky vytrhnout pinzetou"],
              ["Dvojité namáčení použité špachtle", "Kelímek se kontaminuje pro další klientky", "Čerstvá špachtle při každém namočení"],
            ],
          },
        },
      ],
    },
    {
      id: "po-depilaci-rady-pro-klientku-a-poznamky-pro-priste",
      title: "Po depilaci: rady pro klientku a poznámky pro příště",
      blocks: [
        { p: "Než klientka odejde, jasně jí řekněte, co je normální a čemu se vyhnout:" },
        {
          ul: [
            "Trochu zarudnutí a pár malých hrbolků je normální.",
            "Zhruba první den: vyhýbat se slunci, sauně, velmi horké vodě a parfemovaným přípravkům, včetně deodorantu.",
            "Po několika dnech: jemný peeling a hydratační krém, které pomáhají předcházet zarostlým chloupkům.",
          ],
        },
        { p: "Pokud pokožka klientky v salonu hodně zčervená a začne bolet nebo se objeví vyrážka, přiložte studený ručník a poznamenejte si použitý přípravek, jak je popsáno v lekci [Mimořádné situace v salonu](lesson:xu-ly-su-co)." },
        { p: "Ve VaraaAi si do interních poznámek u klientky v [seznamu klientů](lesson:khach-hang) zapíšete použitý vosk, depilované oblasti a reakci kůže. Další návštěvu lze domluvit, dokud je klientka u recepce, rovnou v [kalendáři rezervací](lesson:lich-hen) salonu." },
        { note: "Klientka, která užívá isotretinoin, se nedepiluje. Pravidla pro kosmetické služby se v jednotlivých zemích liší; tento článek je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "Dvě připomenutí" },
      ],
    },
  ],
  howTo: {
    title: "Depilace voskem krok za krokem: holeň, podpaží a obočí",
    id: "depilace-voskem-krok-za-krokem-holen-podpazi-a-oboci",
    after: "nez-zacnete-depilovat-pripravte-vse-a-znovu-si-prectete-konz",
    lead: "Čtrnáct kroků odpovídá pořadí videa v lekci: nejdřív holeň měkkým voskem, pak podpaží tvrdým voskem a nakonec obočí.",
    supplies: [
      "Ohřívač na měkký vosk a ohřívač na tvrdý vosk, zapnuté s předstihem, aby vosk rovnoměrně tekl",
      "Čisté dřevěné špachtle ve sklenici a malé špachtle na obočí",
      "Jednorázové voskové pásky",
      "Rukavice, čerstvá role papírového podkladu a velký ručník na zakrytí klientky",
      "Čisticí přípravek před depilací; pudr nebo olej, pokud ho výrobce vosku doporučuje",
      "Olej po depilaci, zklidňující mléko, pinzeta a malé nůžky",
      "Odpadkový koš s víkem",
    ],
    steps: [
      {
        name: "Připravte ohřívač, lehátko a nástroje",
        text: "Ohřívač vosku zapněte s předstihem, aby vosk rovnoměrně tekl. Vydezinfikujte lehátko a položte čerstvou roli papírového podkladu. Připravte čisté špachtle ve sklenici, pásky, rukavice, čisticí přípravek před depilací, olej po depilaci, zklidňující mléko, pinzetu a malé nůžky a odpadkový koš s víkem mějte na dosah pro použité špachtle.",
      },
      {
        name: "Proveďte konzultaci, i u stálých klientek",
        text: "Přečtěte si konzultační formulář a zeptejte se znovu: užívá klientka léky na akné, používá krémy s retinoidy, měla v poslední době peeling, laser nebo slunění, má nějaké alergie, jak dopadla poslední depilace. Prohlédněte si kůži, která se bude depilovat: vyhněte se porušené kůži, spáleninám od slunce a křečovým žilám. Předem jí řekněte, že to trochu štípne a aby se ozvala, pokud to bude nepříjemné.",
      },
      {
        name: "Zakryjte klientku, umyjte si ruce, nasaďte rukavice",
        text: "Klientka se převlékne v soukromí, lehne si na lehátko a přikryje se velkým ručníkem. Odkryjte jen depilovanou oblast a ručník úhledně zastrčte. Pak si umyjte a osušte ruce a nasaďte rukavice, jak je popsáno v lekci [Mytí rukou a rukavice](lesson:rua-tay-gang-tay).",
      },
      {
        name: "Zkontrolujte směr růstu chloupků a očistěte kůži",
        text: "Na holeni chloupky obvykle rostou dolů, směrem ke kotníku. Velmi dlouhé chloupky zkraťte. Kůži očistěte čisticím přípravkem před depilací a počkejte, až je úplně suchá. U měkkého vosku mnoho značek doporučuje velmi tenkou vrstvu pudru, aby vosk přilnul k chloupku, ne ke kůži.",
      },
      {
        name: "Vyzkoušejte teplotu vosku",
        text: "Naberte trochu vosku čerstvou špachtlí a vyzkoušejte ho na vnitřní straně vlastního zápěstí: teplý a příjemný je správně. Pak vyzkoušejte malé místo na kůži klientky a zeptejte se jí. Udělejte to u každé klientky, i když se z kelímku právě depilovala předchozí.",
      },
      {
        name: "Naberte vosk čerstvou špachtlí",
        text: "Ponořte špachtli, lehce ji otočte a pak spodní stranu setřete o okraj kelímku, aby na ní zůstala jen tenká vrstva a nic nekapalo. Špachtle, která se dotkla kůže klientky, se do kelímku nikdy nevrací; každé namočení je čerstvá špachtle.",
        image: { src: img("gat-que-sap-vao-mep-noi"), alt: "Ruka v černé rukavici zvedá dřevěnou špachtli z kelímku se žlutým voskem a stírá její spodní stranu o okraj, vedle stojí sklenice s čistými špachtlemi", caption: "Spodní stranu špachtle setřete o okraj, aby vosk nekapal." },
      },
      {
        name: "Naneste měkký vosk na holeň",
        text: "Začněte nahoře na holeni. Špachtli držte nízko a naneste velmi tenkou vrstvu ve směru růstu chloupků: jeden pruh široký jako špachtle a dlouhý asi jako dlaň. Tenká rovnoměrná vrstva se sundá čistě. Příliš silná se hrudkuje, bolí a nechává chloupky.",
        image: { src: img("thoa-sap-mem-mong-theo-chieu-long-moc"), alt: "Terapeutka v černých rukavicích dřevěnou špachtlí roztírá tenký pruh žlutého vosku po holeni klientky, druhou ruku má poblíž kolena", caption: "Špachtle nízko, jeden tenký pruh ve směru růstu." },
      },
      {
        name: "Přiložte pásek a přitlačte ho",
        text: "Přes vosk přiložte pásek, na konci nechte kousek na uchopení. Pevně ho několikrát přitlačte ve směru růstu, aby pásek na vosku držel.",
        image: { src: img("dat-giay-wax-len-lop-sap-o-cang-chan"), alt: "Dvě ruce v černých rukavicích uhlazují bílý voskový pásek přiložený na holeni klientky, u kotníku zůstal volný kousek na uchopení" },
      },
      {
        name: "Napněte kůži a strhněte",
        text: "Druhou ruku položte hned vedle konce pásku a napněte kůži. Uchopte volný kousek a strhněte velmi rychle, proti směru růstu, nízko u kůže a téměř rovnoběžně s nohou; nikdy ne přímo nahoru. Hned potom na depilované místo na několik vteřin přitiskněte dlaň. Pokračujte pásek za páskem, každý vedle předchozího, dokud není holeň hotová. Na jednom místě nejvýš dva tahy; zbylé chloupky vytrhněte pinzetou.",
        image: { src: img("giu-cang-da-giat-giay-wax-nguoc-chieu-long"), alt: "Jedna ruka v rukavici tlačí na kůži u kolena klientky, zatímco druhá drží konec voskového pásku a strhává ho od strany kotníku těsně u kůže", caption: "Jedna ruka drží kůži napnutou, druhá strhává nízko proti růstu." },
      },
      {
        name: "Připravte podpaží na tvrdý vosk",
        text: "Klientka leží na zádech s paží zvednutou vedle hlavy, hrudník zůstává zakrytý. Kůže musí být velmi suchá. Některé značky doporučují nejdřív velmi tenkou vrstvu oleje, aby se tvrdý vosk nelepil na kůži; řiďte se pokyny výrobce. Chloupky v podpaží rostou několika směry, proto je rozdělte na malé úseky.",
        image: { src: img("thoa-sap-cung-wax-nach"), alt: "Klientka leží na zádech s jednou paží zvednutou vedle hlavy, hrudník má zakrytý bílým ručníkem, zatímco terapeutka dřevěnou špachtlí nanáší růžový tvrdý vosk na podpaží" },
      },
      {
        name: "Naneste tvrdý vosk, nechte ztuhnout a strhněte",
        text: "Tvrdý vosk naneste po směru růstu daného úseku, o něco silněji než měkký, s tlustým okrajem na konci k uchopení. Počkejte, až ztuhne: už nelepí, ale je stále ohebný. Napněte kůži, uchopte okraj a strhněte rychle proti růstu, nízko u kůže, a hned přitlačte ruku. Pak přejděte na další úsek.",
        image: { src: img("giat-sap-cung-o-nach-sat-da"), alt: "Jedna ruka v černé rukavici drží kůži v podpaží klientky napnutou, zatímco druhá uchopuje okraj ztuhlého kousku růžového tvrdého vosku a začíná ho sundávat těsně u kůže", caption: "Ztuhlý tvrdý vosk: uchopit tlustý okraj, kůži držet napnutou, strhnout nízko u kůže." },
      },
      {
        name: "Upravte obočí",
        text: "Než začnete, domluvte se s klientkou na tvaru obočí. Naberte na malou špachtli jen nepatrné množství tvrdého vosku a naneste ho na zbloudilé chloupky pod obočím, daleko od oka, zatímco má klientka zavřené oči. Napněte kůži, strhněte rychle a jemně přitlačte. Zbytek vytrhněte pinzetou.",
        image: { src: img("wax-chan-may-bang-sap-cung-luong-nho"), alt: "Pohled od hlavy lůžka: ruka v rukavici drží napnutou kůži na čele klientky se zavřenýma očima, zatímco druhá nanáší malou špachtlí tenký proužek růžového vosku pod obočí", caption: "Nepatrné množství vosku pod obočím, daleko od oka, s napnutou kůží." },
      },
      {
        name: "Odstraňte zbytky, zklidněte kůži a poraďte klientce",
        text: "Zbytky vosku jemně odstraňte olejem po depilaci, aniž byste silně třeli, a pak naneste zklidňující mléko. Řekněte klientce, že trochu zarudnutí a pár malých hrbolků je normální a že zhruba první den by se měla vyhýbat slunci, sauně, velmi horké vodě a parfemovaným přípravkům, včetně deodorantu. Po několika dnech pomáhá jemný peeling a hydratační krém předcházet zarostlým chloupkům.",
      },
      {
        name: "Zapište poznámky a uklidťte",
        text: "Do poznámek u klientky zapište použitý vosk, depilované oblasti a reakci kůže. Špachtle, pásky a rukavice patří do odpadkového koše s víkem. Otřete vnějšek kelímku s voskem, vydezinfikujte lehátko, vyměňte roli a umyjte si ruce.",
      },
    ],
  },
  faq: [
    {
      q: "Jak se depilují nohy měkkým voskem?",
      a: "Očistěte kůži a nechte ji oschnout, vyzkoušejte teplotu vosku a pak naneste velmi tenkou vrstvu ve směru růstu v pruhu asi dlouhém jako dlaň. Přes ni přiložte voskový pásek a několikrát ho přitlačte ve směru růstu. Jedna ruka drží kůži napnutou, zatímco druhá strhává rychle proti růstu, nízko a téměř rovnoběžně s pokožkou, a hned potom přitiskněte dlaň.",
    },
    {
      q: "Jakým směrem strhávat voskový pásek, aby to méně bolelo?",
      a: "Proti směru růstu chloupků, velmi rychle, nízko u kůže a téměř rovnoběžně s ní, zatímco druhá ruka drží kůži napnutou. Nikdy netrhejte přímo nahoru, protože se s tím táhne kůže a snadno vznikají modřiny a odřeniny. Přitisknutí dlaně na depilované místo na několik vteřin zmírní štípání.",
    },
    {
      q: "Použít na podpaží měkký, nebo tvrdý vosk?",
      a: "Lekce používá na podpaží tvrdý vosk. Chloupky v podpaží rostou několika směry, proto se oblast rozdělí na malé úseky; každý dostane vosk ve vlastním směru růstu, o něco silněji než měkký, s tlustým okrajem k uchopení. Až ztuhne, už nelepí, ale je stále ohebný, napněte kůži a strhněte rychle proti růstu.",
    },
    {
      q: "Jak dlouho nechat tvrdý vosk působit, než ho strhnete?",
      a: "Žádné jednotné číslo není, protože každá značka vosku je jiná. Znamením je, že vosk ztuhl: na dotek už nelepí, ale je stále ohebný. Když zůstane příliš dlouho, zkřehne, láme se a špatně se sundává.",
    },
    {
      q: "Kolikrát lze depilovat stejné místo?",
      a: "U měkkého vosku nejvýš dva tahy na jednom místě. Pokud zbude pár chloupků, vytrhněte je pinzetou a vosk nenanášejte znovu, protože opakované přejíždění po stejném místě kůži zarudne.",
    },
    {
      q: "Proč se špachtle při depilaci nikdy nesmí namáčet dvakrát?",
      a: "Špachtle, která se dotkla kůže klientky, zanese při návratu do kelímku bakterie do vosku a ten kelímek se používá i pro klientky, které přijdou po ní. Proto je každé namočení čerstvá špachtle a vosk, který se jednou vyndal, se do kelímku nikdy nevrací.",
    },
  ],
  related: ["spa-waxing-hieu-dung", "khi-nao-khong-lam", "rua-tay-gang-tay", "xu-ly-su-co"],
};

export default article;

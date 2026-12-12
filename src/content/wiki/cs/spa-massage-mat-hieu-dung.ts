import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-mat-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "masaz-obliceje-ucinky",
  lesson: "spa-massage-mat-hieu-dung",
  category: "spa",
  title: "Masáž obličeje: účinky, kdy ji vynechat a kde pracovat jemně",
  metaTitle: "Masáž obličeje: účinky, kontraindikace a jemná místa",
  metaDescription:
    "Masáž obličeje: účinky a hranice, kdy nemasírovat, výběr oleje, čtyři základní pohyby, směr tahů, okolí očí, krk a body, na které se tlačí s podržením.",
  keyword: "masáž obličeje účinky",
  keywords: [
    "co dělá masáž obličeje",
    "masáž obličeje proti vráskám",
    "zeštíhlí masáž obličeje tvář",
    "kdy nemasírovat obličej",
    "masáž obličeje po výplních",
    "základní pohyby masáže obličeje",
    "masážní olej na obličej",
  ],
  excerpt: "Masáž obličeje ve spa má klientku uvolnit a pleť zbavit únavy, nic nelécí. Tento článek se věnuje tlaku, směru, rytmu a tomu, kdy nemasírovat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-ngoi-dau-giuong-massage-mat-cho-khach"),
    alt: "Masérka v krémové tunice sedí u hlavy lůžka a obě ruce lehce spočívají na obličeji klientky ležící se zavřenýma očima, v místnosti s obloukovými okny",
  },
  takeaways: [
    "Masáž obličeje ve spa pomáhá klientce **uvolnit se** a pleť vypadá svěžeji. Neslibujte užší obličej, méně vrásek ani vyléčení bolestí hlavy.",
    "Zeptejte se, než se dotknete: horečka, rýma, opar, zanícené pupínky s hnisem, porušená kůže, spálení sluncem nebo nedávný kosmetický zákrok jsou důvody k přeobjednání nebo k vynechání dané oblasti.",
    "Tahy na obličeji vedou **nahoru a ven**. Kůži nikdy netáhněte dolů ani netřete sem a tam.",
    "Kolem očí používejte jen prsteníček a nikdy netlačte na víčka. Na krku jen lehké tahy po stranách dolů, nikdy tlak na přední stranu hrdla.",
    "Na tlak se ptejte před začátkem, po prvních pohybech a při změně oblasti. Mlčící klientka nemusí být klientka, které je příjemně.",
  ],
  intro: [
    "Masáž obličeje a její účinky jsou věc, na kterou se mnoho klientek ptá ještě před objednáním ošetření. Poctivá odpověď je krátká: masáž obličeje pomáhá klientce uvolnit se a pleť vypadá svěžeji. Obličej nezeštíhlí, nevymaže vrásky a nelečí žádnou nemoc. Aby se klientka opravdu uvolnila, musí masér ovládat tlak, směr a rytmus a především vědět, kdy nemasírovat.",
    "Tento článek vychází z lekce VaraaAi Academy „Masáž obličeje: pochopte ji, aby se klientky uvolnily bezpečně“ v kurzu Spa a péče o pleť, tedy z teoretické poloviny tématu. Na konci budete vědět, kdy klientku přeobjednat, jak vybrat olej, k čemu slouží který pohyb a které oblasti potřebují nejlehčí dotek. Kompletní postup masáže krok za krokem najdete v článku [Postup masáže obličeje](lesson:spa-massage-mat).",
  ],
  sections: [
    {
      id: "co-masaz-obliceje-dela-a-co-nedokaze",
      title: "Co masáž obličeje dělá a co nedokáže",
      blocks: [
        { p: "Masáž obličeje bývá částí ošetření, kterou si klientka pamatuje nejvíc. Její měřítko je jednoduché: dobrá masáž je taková, při které se klientka uvolní. Pokud se pořád napíná, tlak je špatný." },
        { p: "Často se to stává začínajícím masérům: chtějí ukázat, jak jsou důkladní, tlačí velmi silně, táhnou kůži sem a tam a tlačí dokonce kolem očí. Klientku to bolí, ale je příliš zdvořilá, než aby to řekla. Druhý den má pleť červenou a mírně bolavou a už se neobjedná." },
        {
          table: {
            head: ["Klientky se často ptají", "Poctivá odpověď"],
            rows: [
              ["Co masáž obličeje dělá?", "Pomáhá se uvolnit a pleť vypadá svěžeji"],
              ["Zeštíhlí mi obličej?", "To by se slibovat nemělo"],
              ["Odstraní vrásky?", "To by se slibovat nemělo"],
              ["Léčí body, na které se tlačí, bolest hlavy?", "Ve spa slouží tlak s podržením k uvolnění, ne k léčbě"],
            ],
          },
        },
        { note: "Pravidla a názvy povolání v masážích se v jednotlivých zemích liší. Masáž obličeje ve spa slouží k uvolnění, ne k léčbě. Tento článek je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "Hranice masáže ve spa" },
      ],
    },
    {
      id: "kdy-nemasirovat-oblicej",
      title: "Kdy nemasírovat obličej",
      blocks: [
        { p: "Než se klientky dotknete na obličeji, zeptejte se. Většina potíží po masáži pochází z věcí, které by prozradilo několik otázek na začátku." },
        {
          table: {
            head: ["Klientka má", "Co dělat"],
            rows: [
              ["Horečku, rýmu nebo se necítí dobře", "Přeobjednat na jiný den"],
              ["Opar, infekci, zanícené pupínky s hnisem, porušenou kůži, spáleninu od slunce", "Tuto oblast nemasírovat"],
              ["Nedávný peeling, laser, injekční výplně nebo operaci obličeje", "Zeptat se odborníka, který zákrok provedl, jak dlouho počkat, a řídit se jeho radou"],
              ["Neznámou bulku nebo nevysvětlený otok", "Nemasírovat; doporučit návštěvu lékaře. Masér nestanovuje diagnózu"],
              ["Nezvládnuté onemocnění: vysoký krevní tlak, srdeční onemocnění, léčbu vážné nemoci", "Doporučit, aby se nejdřív zeptala lékaře"],
              ["Červenou, citlivou pleť s viditelnými žilkami", "Velmi lehce, málo pohybů, nebo masáž vynechat"],
            ],
          },
        },
        { img: { src: img("mun-rop-o-moi-khong-massage-mat-vung-do"), alt: "Detail dolní poloviny ženského obličeje se shlukem malých puchýřků v koutku horního rtu na lehce zarůžovělé kůži", caption: "Opar na rtu: na této oblasti žádná masáž." } },
        { p: "Příznaky, kdy je třeba jakoukoli službu odmítnout nebo přeobjednat, jsou podrobně probrány v lekci [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "masazni-olej-na-oblicej-dost-kluzky-zeptat-se-na-alergie-dav",
      title: "Masážní olej na obličej: dost kluzký, zeptat se na alergie, dávkovat pumpičkou",
      blocks: [
        { p: "Masážní olej nebo krém má jeden hlavní úkol: aby ruce klouzaly a netáhly kůži. Když ho je málo, ruce kůži táhnou. Když ho je moc, všechno klouže a tlak se špatně ovládá." },
        {
          ul: [
            "**Zeptejte se na alergie.** Mnoho olejů se vyrábí z ořechů, například mandlový olej. Zeptejte se i na parfemaci a esenciální oleje.",
            "**Esenciální oleje.** Používejte jen ty, které výrobce pro obličej už namíchal; nikdy si nemíchejte vlastní.",
            "**Citlivé klientky.** Nejdřív vyzkoušejte na malé ploše kůže. Jak a proč, najdete v lekci [Alergie a chemické látky](lesson:di-ung-hoa-chat).",
            "**Dávkování.** Používejte pumpičku; prsty nikdy nenamáčejte do lahvičky.",
          ],
        },
        { img: { src: img("lay-dau-massage-mat-bang-voi-bom"), alt: "Masérka mačká pumpičku jantarové skleněné lahvičky a do dlaně jí kape trocha zlatavého oleje, za ní leží klientka na lehátku", caption: "Olej načerpejte do dlaně; prsty nikdy nesahají do lahvičky." } },
      ],
    },
    {
      id: "prizpusobeni-masaze-obliceje-kazde-pleti",
      title: "Přizpůsobení masáže obličeje každé pleti",
      blocks: [
        { p: "Jeden postup masáže nevyhovuje každé klientce. Množství oleje, počet pohybů a délka masáže se mění podle pleti." },
        {
          table: {
            head: ["Pleť", "Jak masírovat"],
            rows: [
              ["Suchá nebo dehydratovaná", "Dost oleje nebo krému, pomalé a dlouhé tahy"],
              ["Mastná nebo náchylná k akné", "Málo oleje, přípravek, který výrobce označuje jako vhodný pro mastnou pleť, zanícené pupínky vynechat"],
              ["Citlivá, snadno červená", "Málo pohybů, nejlehčí dotek, žádné poklepávání, kratší masáž"],
              ["Tenká pleť, starší klientky", "Kůži nikdy netáhnout"],
            ],
          },
        },
        { img: { src: img("massage-mat-cho-khach-lon-tuoi-da-mong"), alt: "Dvě ruce jemně spočívají na čele a tváři starší klientky v bílé čelence, která leží s mírně natočeným obličejem a zavřenýma očima", caption: "Tenká pleť starší klientky: ruce spočívají a kloužou, nikdy netáhnou." } },
      ],
    },
    {
      id: "zakladni-pohyby-masaze-obliceje-a-smer-tahu",
      title: "Základní pohyby masáže obličeje a směr tahů",
      blocks: [
        { p: "Masáž obličeje používá jen několik základních pohybů. Celý postup tvoří čtyři níže uvedené pohyby spojené dohromady a obměňované tlakem, směrem a rytmem." },
        {
          table: {
            head: ["Pohyb", "Jak", "Kdy"],
            rows: [
              ["Efleurage (hlazení)", "Celá dlaň klouže dlouze a lehce", "K zahájení, ukončení a spojení ostatních pohybů"],
              ["Malé kruhy", "Konečky prostředníčků a prsteníčků kreslí malé kruhy", "Na tvářích a podél linie čelisti"],
              ["Tlak s podržením", "Pomalu zatlačit, několik vteřin podržet, pomalu uvolnit", "Spánky, pod lícními kostmi, mezi obočím"],
              ["Lehké poklepávání", "Konečky prstů se dotýkají rychle a lehce, jako dešťové kapky", "U citlivé pleti vynechat"],
            ],
          },
        },
        { h3: "Směr: nahoru a ven" },
        { p: "Na obličeji tahy obvykle vedou nahoru a ven: od brady k uším, od stran nosu ke spánkům, od obočí k linii vlasů. Kůži nikdy netáhněte dolů a netřete ji sem a tam. Pleť obličeje je tenká a opakované silné tahání ji nechá červenou a nepříjemnou." },
      ],
    },
    {
      id: "okoli-oci-krk-a-tlakove-body-na-obliceji",
      title: "Okolí očí, krk a tlakové body na obličeji",
      blocks: [
        { p: "Dvě oblasti vyžadují víc péče než kterákoli jiná část obličeje." },
        {
          ul: [
            "**Okolí očí.** Používejte jen prsteníček: je to nejslabší prst, takže jeho tlak je přirozeně nejlehčí. Klouzejte po kosti kolem očnice a nikdy netlačte na víčka.",
            "**Krk.** Jen lehké tahy po stranách krku dolů ke klíčním kostem. Nikdy netlačte na přední stranu hrdla ani hluboko do stran krku, protože na přední a boční straně krku jsou cévy a průdušnice.",
          ],
        },
        { h3: "Tlak s podržením slouží k uvolnění" },
        { p: "Tlak s podržením se obvykle dělá na spáncích, pod lícními kostmi a mezi obočím. Mnoho lidí tomu říká tlakové body. Ve spa je to pohyb k uvolnění, ne k léčbě, takže klientce neslibujte, že vyléčí bolest hlavy nebo cokoli jiného. Postup je vždy stejný: pomalu zatlačit, několik vteřin podržet, pomalu uvolnit. Náhlý tlak a puštění způsobí, že klientka sebou cukne." },
        { img: { src: img("an-giu-thai-duong-khi-massage-mat"), alt: "Pohled shora: konečky prstů masérky lehce spočívají na obou spáncích klientky v bílé čelence, která má zavřené oči", caption: "Tlak s podržením na spáncích: pomalu zatlačit, několik vteřin podržet, pomalu uvolnit." } },
      ],
    },
    {
      id: "tlak-rytmus-a-drzeni-tela-masera",
      title: "Tlak, rytmus a držení těla maséra",
      blocks: [
        { h3: "Na tlak se ptejte třikrát" },
        { p: "Správný tlak je pro každého jiný. Zeptejte se klientky před začátkem, po prvních pohybech a když přecházíte na novou oblast. Otázku držte krátkou, například „Chcete to o něco lehčeji, nebo o něco silněji?“ Zároveň ji sledujte: zamračení, zadržený dech nebo zvednutá ramena znamenají, že je tlak příliš silný." },
        { img: { src: img("hoi-khach-ve-luc-tay-khi-massage-mat"), alt: "Masérka se mírně nakloní k usmívající se klientce, která leží s otevřenýma očima, obě ruce jí spočívají na ramenou, jako by se ptala na tlak" } },
        { note: "Mlčící klientka nemusí být klientka, které je příjemně. Krátká otázka po prvních pohybech jí pomůže ozvat se ohledně tlaku. A pokud chce ležet tiše a nemluvit, respektujte to.", kind: "tip", title: "Z praxe" },
        { h3: "Pomalý rytmus a vždy jedna ruka na klientce" },
        { p: "Rytmus držte pomalý, rovnoměrný a plynulý. Jakmile se klientky dotknete, při střídání pohybů mějte vždy jednu ruku na ní. Zvednete-li obě ruce a náhle je položíte zpět, pocit uvolnění je pryč." },
        { h3: "Držení těla, které vydržíte" },
        { p: "Sedněte si na stoličku u hlavy lůžka, nastavenou na správnou výšku, s rovnými zády, uvolněnými rameny a rovnými zápěstími. Při mnoha klientkách denně vede špatné držení těla k bolavým ramenům a zápěstím." },
        { img: { src: img("tu-the-ngoi-cua-nguoi-tho-massage-mat"), alt: "Masérka sedí vzpřímeně na nízké stoličce u hlavy lůžka, s uvolněnými rameny, a obě ruce lehce spočívají na tvářích klientky, která tam leží", caption: "Rovná záda, uvolněná ramena, rovná zápěstí, stolička nastavená na výšku lůžka." } },
        { h3: "Hygiena a když pleť zčervená" },
        { p: "Hygiena je stejná jako u každé jiné služby: krátké nehty, sundané prsteny a hodinky, ruce umyté před každou klientkou i po ní, pro každou čerstvé ručníky, čelenka a prádlo. Podrobnosti jsou v lekci [Mytí rukou a rukavice](lesson:rua-tay-gang-tay). Pokud pleť klientky během masáže zčervená a začne bolet, přestaňte, jemně otřete, přiložte studený ručník a poznamenejte si přípravek, jak je popsáno v lekci [Mimořádné situace v salonu](lesson:xu-ly-su-co)." },
        { p: "Ve VaraaAi si do interních poznámek u klientky v [seznamu klientů](lesson:khach-hang) zapíšete použitý olej, tlak, který má ráda, a oblasti, kterým se vyhnout. Při další návštěvě se nikdo nemusí ptát znovu." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaké má masáž obličeje účinky?",
      a: "Masáž obličeje ve spa pomáhá klientce uvolnit se a pleť vypadá svěžeji. Je součástí kosmetického ošetření, ne léčbou žádného onemocnění. Masér by neměl slibovat výsledky jako užší obličej, méně vrásek nebo vyléčení bolestí hlavy.",
    },
    {
      q: "Zeštíhlí masáž obličeje tvář a zbaví vrásek?",
      a: "To by se slibovat nemělo. Masáž pomáhá klientce uvolnit se a pleť vypadá svěžeji, nic víc. Opakované silné tahání kůže v naději na užší obličej jen nechá tenkou pleť obličeje červenou a nepříjemnou.",
    },
    {
      q: "Kdy nechodit na masáž obličeje?",
      a: "S horečkou, rýmou nebo když se necítíte dobře, se přeobjednejte. Oblasti s oparem, infekcí, zanícenými pupínky s hnisem, porušenou kůží nebo spáleninou od slunce se nemasírují. Neznámá bulka nebo nevysvětlený otok znamená žádnou masáž a návštěvu lékaře. Klientky s nezvládnutým onemocněním, jako je vysoký krevní tlak nebo srdeční choroba, by se měly nejdřív zeptat lékaře.",
    },
    {
      q: "Jak dlouho po výplních, laseru nebo peelingu lze masírovat obličej?",
      a: "O tom masér nerozhoduje sám. Zeptejte se odborníka, který zákrok provedl, jak dlouho před masáží počkat, tu oblast vynechte a řiďte se jeho radou.",
    },
    {
      q: "Léčí tlakové body na obličeji bolest hlavy?",
      a: "Ve spa je tlak s podržením na spáncích, pod lícními kostmi nebo mezi obočím pohyb k uvolnění, ne léčba. Masér neslibuje vyléčení bolesti hlavy ani čehokoli jiného. Správný postup je pomalu zatlačit, několik vteřin podržet a pomalu uvolnit.",
    },
    {
      q: "Jak bezpečně masírovat okolí očí a krk?",
      a: "Kolem očí používejte jen prsteníček, lehce klouzejte po kosti kolem očnice a nikdy netlačte na víčka. Na krku používejte jen lehké tahy po stranách dolů ke klíčním kostem, nikdy netlačte na přední stranu hrdla ani hluboko do stran krku.",
    },
  ],
  related: ["spa-massage-mat", "spa-facial-hieu-dung", "spa-massage-body-hieu-dung", "khi-nao-khong-lam"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "masaz-obliceje-postup",
  lesson: "spa-massage-mat",
  category: "spa",
  title: "Masáž obličeje: postup ve 12 krocích od prvního dotyku po podržení na spáncích",
  metaTitle: "Masáž obličeje: postup ve 12 krocích a směr tahů",
  metaDescription:
    "Masáž obličeje postup krok za krokem: otázky na alergie, poloha, olej, krk a ramena, čelist a tváře, čelo, okolí očí, tlak s podržením a zápis poznámek.",
  keyword: "masáž obličeje postup",
  keywords: [
    "jak masírovat obličej",
    "technika masáže obličeje",
    "jakým směrem masírovat obličej",
    "jak často masírovat obličej",
    "jak masírovat okolí očí",
    "masáž obličeje pro začátečníky",
  ],
  excerpt: "Kompletní masáž obličeje: od ramen a krku přes čelist, tváře, čelo a oči po tlak s podržením a závěr. S počtem opakování, množstvím oleje a čtyřmi častými chybami.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("dat-tay-len-vai-khach-truoc-khi-massage-mat"),
    alt: "Masérka stojí u hlavy lůžka, obě otevřené ruce lehce spočívají na ramenou klientky ležící se zavřenýma očima, za ní obloukové okno a bílá orchidej",
  },
  takeaways: [
    "Masáž obličeje se dělá na čisté pleti, přibližně **10–20 minut** podle ošetření v salonu.",
    "Pevné pořadí: ramena a krk, čelist a tváře, okolí úst, čelo, okolí očí, tlak s podržením, závěr. Zdola nahoru, oči nakonec.",
    "Každý tah na obličeji vede **nahoru a ven**; každý pohyb opakujte asi třikrát až šestkrát.",
    "Při střídání pohybů mějte vždy jednu ruku na klientce, aby sebou nikdy necukla leknutím.",
    "Kde pleť rychle zčervená, zjemněte dotek nebo ten pohyb vynechte. Pálivé nebo svědivé zarudnutí: přestaňte, jemně otřete a přiložte studený ručník.",
  ],
  intro: [
    "Masáž obličeje a její postup při kosmetickém ošetření nejsou žádná velká záhada: několik pohybů hlazení, malých kruhů a tlaku s podržením v pořadí, které se nikdy nemění. Těžší je udržet tlak lehký, rytmus rovnoměrný a ruce na klientce po celých deset až dvacet minut.",
    "Tento článek vychází z lekce VaraaAi Academy „Masáž obličeje krok za krokem“ v kurzu Spa a péče o pleť. Na konci zvládnete provést masáž obličeje ve dvanácti krocích, od první otázky po zápis poznámek a uklizené lůžko. Délka masáže se řídí ošetřením ve vašem salonu; oleje a krémy se používají podle pokynů výrobce.",
  ],
  sections: [
    {
      id: "poradi-masaze-obliceje-zdola-nahoru-oci-nakonec",
      title: "Pořadí masáže obličeje: zdola nahoru, oči nakonec",
      blocks: [
        { p: "Masáž obličeje se obvykle dělá, když je pleť čistá, jako součást kosmetického ošetření. Postup v lekci prochází sedmi fázemi:" },
        {
          ol: [
            "Ramena a krk",
            "Čelist a tváře",
            "Okolí úst",
            "Čelo",
            "Okolí očí",
            "Tlak s podržením",
            "Závěr",
          ],
        },
        { p: "Pořadí vede zdola nahoru a od nejméně citlivých oblastí k nejcitlivější, okolí očí. Než se ruce dostanou k očím, klientka už je na váš tlak a rytmus zvyklá." },
        { note: "Pořadí dodržujte pokaždé stejně. Ruce se ho naučí, rytmus zůstane rovnoměrný a žádná oblast se nevynechá.", kind: "tip", title: "Z praxe" },
        { p: "Tento článek se věnuje jen praktické části. Proč tahy vedou nahoru, kdy klientku přeobjednat a co masáž obličeje dokáže a nedokáže, najdete v článku [Přínosy masáže obličeje](lesson:spa-massage-mat-hieu-dung)." },
      ],
    },
    {
      id: "pocet-opakovani-mnozstvi-oleje-a-tlak",
      title: "Počet opakování, množství oleje a tlak",
      blocks: [
        { p: "Níže uvedená čísla a zvyklosti platí pro každý krok postupu." },
        {
          table: {
            head: ["Pamatujte", "Jak", "Proč"],
            rows: [
              ["Počet opakování", "Asi třikrát až šestkrát každý pohyb, než přejdete dál", "Klientka má čas to pocítit a uvolnit se"],
              ["Množství oleje", "Začněte s trochou; přidejte kapku, pokud ruce táhnou kůži", "Příliš mnoho nechá obličej mastný a ruce kluzké, těžko ovladatelné"],
              ["Tlak", "Řekněte klientce předem, zeptejte se znovu při tlaku s podržením", "Každý má rád jiný tlak"],
              ["Vaše ruce", "Při střídání pohybů mějte vždy jednu ruku na klientce", "Nelekne se a uvolní se hlouběji"],
            ],
          },
        },
        { p: "U klientky s červenou, citlivou pletí se postup zkracuje: velmi lehký tlak s podržením nebo vůbec žádný a žádné poklepávání." },
      ],
    },
    {
      id: "ctyri-caste-chyby-pri-masazi-obliceje",
      title: "Čtyři časté chyby při masáži obličeje",
      blocks: [
        {
          table: {
            head: ["Chyba", "Následek", "Náprava"],
            rows: [
              ["Zvednutí obou rukou a jejich náhlé položení zpět", "Klientka sebou cukne", "Vždy mějte jednu ruku na klientce"],
              ["Nehty, které se dotýkají kůže", "Je to nepříjemné a kůže se snadno poškrábe", "Krátké nehty, jen bříška prstů"],
              ["Neustálé povídání", "Klientka se nemůže uvolnit", "Zeptejte se na tlak a pak ji nechte odpočívat"],
              ["Nesledování pleti", "Přehlédnete, že se nějaká oblast červená", "Kde rychle zčervená, zjemněte dotek nebo tu oblast vynechte"],
            ],
          },
        },
      ],
    },
    {
      id: "kdy-oblast-vynechat-a-kdy-uplne-prestat",
      title: "Kdy oblast vynechat a kdy úplně přestat",
      blocks: [
        {
          ul: [
            "Opar, porušená kůže nebo spáleniny od slunce: tu oblast vynechte.",
            "Nedávné injekční výplně, laser nebo peeling: řiďte se radou odborníka, který zákrok provedl.",
            "Pálivé nebo svědivé zarudnutí během masáže: přestaňte, jemně otřete a přiložte studený ručník, jak je popsáno v lekci [Mimořádné situace v salonu](lesson:xu-ly-su-co).",
          ],
        },
        { p: "Případy, kdy ošetření odmítnete hned od začátku, jsou shrnuty v lekci [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)." },
        { note: "Pravidla a názvy povolání v masážích se v jednotlivých zemích liší. Tento článek je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "Pravidla se v zemích liší" },
      ],
    },
    {
      id: "po-masazi-obliceje-poznamky-aby-mohl-pokracovat-kdokoli",
      title: "Po masáži obličeje: poznámky, aby mohl pokračovat kdokoli",
      blocks: [
        { p: "Po každé masáži stojí za to poznamenat tři věci: použitý olej, tlak, který klientka má ráda, a oblasti, kterým se vyhnout. Ve VaraaAi je zapíšete do interních poznámek u klientky v [seznamu klientů](lesson:khach-hang). Příště, ať ošetření dělá kdokoli z vás, klientka nemusí všechno opakovat." },
        { img: { src: img("ghi-chu-noi-bo-sau-khi-massage-mat"), alt: "Kosmetička sedí u malého kamenného stolku u okna a píše poznámky na tabletu, za ní prázdné lůžko", caption: "Poznámky zapište hned po odchodu klientky, dokud si všechno dobře pamatujete." } },
        { p: "Pokud váš salon prodává masáž obličeje jako samostatnou službu nebo jako součást balíčku s ošetřením pleti, [přidejte službu](lesson:dich-vu) s přesnou délkou ošetření ve vašem salonu, aby se klientky mohly objednat online samy." },
      ],
    },
  ],
  howTo: {
    title: "Masáž obličeje: postup krok za krokem",
    id: "masaz-obliceje-postup-krok-za-krokem",
    after: "poradi-masaze-obliceje-zdola-nahoru-oci-nakonec",
    lead: "Dvanáct kroků odpovídá pořadí videa v lekci, na čisté pleti bez make-upu.",
    supplies: [
      "Konzultační formulář klientky",
      "Olej nebo krém na masáž obličeje v lahvičce s pumpičkou",
      "Čisté ručníky, deka, čelenka a prádlo pro klientku",
      "Stolička s nastavitelnou výškou u hlavy lůžka",
      "Kosmetické houbičky a teplá voda, pokud následuje maska",
    ],
    steps: [
      {
        name: "Zeptejte se klientky a připravte si ruce",
        text: "Znovu si přečtěte konzultační formulář a zeptejte se na alergii na oleje, ořechy nebo parfemaci a na nedávné injekční výplně, laser nebo peeling. Pokud k něčemu došlo, řiďte se radou odborníka; vyhněte se oparu, porušené kůži a spálené kůži. Požádejte klientku, aby si vyndala kontaktní čočky. Sundejte si prsteny a hodinky, umyjte si ruce mýdlem, osušte je a pokud jsou studené, promněte je do tepla.",
      },
      {
        name: "Připravte polohu klientky i svou",
        text: "Klientka leží na zádech pod ručníkem a dekou, vidět je jen obličej, krk a ramena; zeptejte se, zda jí je teplo a zda jí vyhovuje polštář. Sedněte si na stoličku u hlavy lůžka a nastavte ji tak, aby měla záda rovná, ramena uvolněná a zápěstí rovná. Řekněte jí předem, aby se ozvala, pokud bude tlak příliš silný nebo příliš slabý.",
      },
      {
        name: "Naberte olej",
        text: "Načerpejte do dlaně malé množství a roztřete ho mezi dlaněmi, aby se ohřálo. Začněte s trochou a přidejte kapku, pokud ruce táhnou kůži. Příliš mnoho oleje nechá obličej mastný a ruce kluzké a těžko ovladatelné.",
      },
      {
        name: "První dotek",
        text: "Obě ruce lehce položte klientce na ramena a na několik nádechů je nechte v klidu, pak ramena jemně zatlačte dolů. Tento dotek klientce říká, že masáž začala a že se může uvolnit.",
        image: { src: img("cai-cham-dau-tien-hai-tay-dat-len-vai"), alt: "Pohled shora: dvě ruce masérky leží naplocho na obou ramenou klientky v bílé čelence, která má zavřené oči", caption: "Obě ruce na ramenou, několik nádechů v klidu a pak jemný tlak dolů." },
      },
      {
        name: "Hlaďte krk a ramena",
        text: "Dlaněmi lehce kloužte po stranách krku dolů ke klíčním kostem a pak ven přes ramena. Nedotýkejte se přední strany hrdla a netlačte hluboko do stran krku, kde jsou cévy a průdušnice. Několikrát opakujte, pomalu a rovnoměrně.",
        image: { src: img("vuot-nhe-hai-ben-co-xuong-xuong-quai-xanh"), alt: "Dlaně masérky lehce spočívají po obou stranách krku klientky, která leží se zavřenýma očima, prsty míří dolů ke klíčním kostem" },
      },
      {
        name: "Hlaďte čelist a tváře",
        text: "Hlaďte od středu brady podél linie čelisti až těsně před uši. Pak hlaďte od stran nosu pod lícními kostmi nahoru ke spánkům. Obě ruce se pohybují souměrně a rovnoměrně, vždy nahoru a ven, nikdy netáhněte kůži dolů.",
        image: { src: img("vuot-tu-cam-theo-duong-ham-len-tai"), alt: "Ruce masérky obemykají bradu a linii čelisti klientky, prsty se setkávají uprostřed brady připravené hladit nahoru k uším", caption: "Od středu brady podél čelisti až před uši." },
      },
      {
        name: "Malé kruhy na tvářích, pak kolem úst",
        text: "Konečky prostředníčků a prsteníčků kreslete malé lehké kruhy na tvářích a podél linie čelisti, s každým kruhem se o kousek posuňte od brady ke spánkům. Pak položte konečky prostředníčků doprostřed brady a velmi lehce krouživě obejděte rty až ke stranám nosu, potom hlaďte od koutků úst ven směrem k uším. Netahejte koutky úst a dbejte, aby se olej nedostal na rty.",
      },
      {
        name: "Hlaďte čelo",
        text: "Dlaně položte na čelo a hlaďte od obočí nahoru k linii vlasů, jedna ruka následuje druhou. Pak hlaďte napříč od středu čela ven ke spánkům. Mnoho lidí drží napětí v čele, když jsou unavení nebo mají starosti, proto tu postupujte o něco pomaleji a nechte klientku dýchat rovnoměrně.",
        image: { src: img("vuot-tran-tu-chan-may-len-chan-toc"), alt: "Jedna ruka masérky leží naplocho na čele klientky, zatímco druhá čeká, až ji vystřídá, klientka odpočívá se zavřenýma očima na bílém ručníku", caption: "Jedna ruka následuje druhou, od obočí k linii vlasů." },
      },
      {
        name: "Klouzejte kolem očí prsteníčkem",
        text: "Používejte jen prsteníček s nejlehčím tlakem. Klouzejte podél obočí ven ke spánkům, pak velmi lehce krouživě podél kosti pod okem směrem k kořeni nosu. Nikdy netlačte na víčka a dbejte, aby olej neutekl do očí.",
        image: { src: img("massage-quanh-mat-bang-ngon-ap-ut"), alt: "Konečky prstů masérky lehce spočívají podél obou obočí klientky se zavřenýma očima a míří ven ke spánkům" },
      },
      {
        name: "Tlak s podržením a lehké poklepávání, pokud pleť není citlivá",
        text: "Konečky prstů pomalu zatlačte mezi obočím, pak pod lícními kostmi, pak na spáncích; každý bod několik vteřin podržte a pomalu uvolněte. Zeptejte se, zda je tlak správný. U červené, citlivé pleti tlačte velmi lehce, nebo to vynechte. Pokud chcete poklepávat, nechte konečky prstů dotýkat se tváří rychle a lehce jako dešťové kapky; na citlivé pleti žádné poklepávání.",
        image: { src: img("an-giu-duoi-go-ma-khi-massage-mat"), alt: "Konečky prstů masérky jemně tlačí pod oběma lícními kostmi klientky se zavřenýma očima", caption: "Tlak s podržením pod lícními kostmi: tlačit pomalu, několik vteřin podržet, pomalu uvolnit." },
      },
      {
        name: "Dokončete masáž",
        text: "Dlouhými tahy přejíždějte po celém obličeji, od brady přes tváře a čelo ven ke spánkům, několikrát, a postupně zpomalujte. Zakončete lehkým podržením na spáncích a pak ruce velmi pomalu zvedněte. Pokud následuje maska, odstraňte přebytečný olej teplou vlhkou houbičkou.",
      },
      {
        name: "Zeptejte se klientky, zapište poznámky a uklidťte",
        text: "Zeptejte se, jak se klientka cítí a zda byl tlak správný, a řekněte jí, aby ihned kontaktovala salon, pokud zarudnutí, pálení nebo svědění neustupuje. Poznamenejte si použitý olej, tlak, který má ráda, a oblasti, kterým se vyhnout. Pak dejte ručníky a čelenku do prádelního koše s víkem, otřete lůžko a [umyjte si ruce](lesson:rua-tay-gang-tay).",
      },
    ],
  },
  faq: [
    {
      q: "Jak dlouho má masáž obličeje trvat?",
      a: "Při kosmetickém ošetření masáž obvykle trvá asi deset až dvacet minut, podle ošetření v salonu. Dělá se, když je pleť vyčištěná a bez make-upu.",
    },
    {
      q: "Jakým směrem masírovat obličej?",
      a: "Tahy na obličeji vedou nahoru a ven: od středu brady podél čelisti až před uši, od stran nosu pod lícními kostmi ke spánkům a od obočí k linii vlasů. Kůži nikdy netáhněte dolů ani netřete sem a tam. Jen na krku ruce lehce kloužou po stranách dolů ke klíčním kostem.",
    },
    {
      q: "Kde začít při masáži obličeje?",
      a: "Začněte tím, že obě ruce položíte klientce na ramena a na několik nádechů je necháte v klidu. Pak dodržujte pořadí: ramena a krk, čelist a tváře, okolí úst, čelo, okolí očí, tlak s podržením a závěr. Postup vede zdola nahoru a od nejméně citlivých oblastí k očím.",
    },
    {
      q: "Kolikrát opakovat jednotlivé pohyby při masáži obličeje?",
      a: "Asi třikrát až šestkrát každý pohyb, než přejdete na další. To stačí, aby to klientka pocítila a uvolnila se. Při střídání pohybů mějte vždy jednu ruku na klientce.",
    },
    {
      q: "Jak masírovat okolí očí, aby se kůže nepoškodila?",
      a: "Používejte jen prsteníček s nejlehčím tlakem. Klouzejte podél obočí ke spánkům, pak lehce krouživě podél kosti pod okem směrem k kořeni nosu. Nikdy netlačte na víčka, dbejte, aby se olej nedostal do očí, a klientky s kontaktními čočkami požádejte, aby si je předem vyndaly.",
    },
    {
      q: "Na co dávat pozor při masáži citlivé pleti, která snadno zčervená?",
      a: "Používejte málo pohybů a nejlehčí tlak. Tlak s podržením udělejte velmi lehký nebo ho vynechte a nepoklepávejte. Během masáže zjemněte dotek nebo vynechte každou oblast, která rychle zčervená; pokud pleť pálí nebo svědí, přestaňte, jemně otřete a přiložte studený ručník.",
    },
  ],
  related: ["spa-massage-mat-hieu-dung", "spa-facial", "spa-massage-body", "spa-soi-da"],
};

export default article;

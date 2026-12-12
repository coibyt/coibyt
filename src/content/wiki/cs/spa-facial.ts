import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-facial/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "kosmeticke-osetreni-pleti-postup",
  lesson: "spa-facial",
  category: "spa",
  title: "Kosmetické ošetření pleti: postup ve 14 krocích od odličování po opalovací krém",
  metaTitle: "Kosmetické ošetření pleti: postup ve 14 krocích",
  metaDescription:
    "Kosmetické ošetření pleti postup krok za krokem: lehátko a vozík, odličování očí, druhé čištění, kontrola pleti, peeling, teplý ručník, maska, krém a úklid.",
  keyword: "kosmetické ošetření pleti postup",
  keywords: [
    "postup kosmetického ošetření",
    "hloubkové čištění pleti",
    "jak se odličuje oční make-up při ošetření pleti",
    "jak správně nanést pleťovou masku",
    "co nedělat po kosmetice",
    "základní kosmetické ošetření obličeje",
  ],
  excerpt: "Základní kosmetické ošetření od začátku do konce: čtrnáct kroků, od otření lehátka po zápis do karty klientky, a místa, kde je třeba pracovat jemně, krok vynechat nebo ošetření ukončit.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("chuyen-vien-dap-mat-na-cham-soc-da-mat-tai-spa"),
    alt: "Kosmetička v krémové tunice drží misku a štětec a nanáší masku klientce, která leží s vatovými polštářky na očích v lázeňské místnosti s obloukovými okny",
  },
  takeaways: [
    "Všechno si připravte na vozík **dřív, než si klientka lehne**, a to v pořadí, v jakém to budete používat. Klientka tak nemusí ležet a čekat, až něco hledáte.",
    "Oční make-up: položte na zavřené oko na pár vteřin polštářek, pak jemně stírejte dolů. Žádné tření, žádné tahání za kůži, žádný přípravek v oku.",
    "Po druhém čištění pleť rychle zkontrolujte a porovnejte s konzultačním formulářem. Pokud vás něco znepokojí, ošetření ukončete.",
    "Každý přípravek nechte působit tak dlouho, jak uvádí výrobce. Pokud klientka cítí štípání nebo se pleť rychle začervená, přípravek hned odstraňte.",
    "Vytlačování zanešených pórů **jen pokud máte odborné školení** a salon to dovoluje. Jinak krok vynechte a poznamenejte to do karty.",
  ],
  intro: [
    "Kosmetické ošetření pleti a jeho postup vypadají v každém salonu podobně: odličování, čištění, peeling, maska, krém. Rozdíl je v tom, jak se každý krok provádí: jak lehký je dotek, jak dlouho přípravek působí a kdy se krok vynechá. Plynulé ošetření, při kterém klientka nikdy neleží a nečeká, začíná vozíkem, který byl připravený ještě před jejím příchodem.",
    "Tento článek vychází z lekce VaraaAi Academy „Základní kosmetické ošetření krok za krokem“ v kurzu Spa a péče o pleť. Lekce ukazuje postup na klientce s kombinovanou pletí, která je mírně dehydratovaná. Na konci zvládnete provést celé základní ošetření ve čtrnácti krocích, budete vědět, kde pracovat jemně, a po odchodu klientky uklidíte a zapíšete kartu.",
  ],
  sections: [
    {
      id: "nez-si-klientka-lehne-lehatko-vozik-a-mistnost",
      title: "Než si klientka lehne: lehátko, vozík a místnost",
      blocks: [
        { p: "Při ošetření pleti máte ruce téměř pořád na obličeji klientky. Pokaždé, když se otočíte, abyste otevřeli skříňku nebo zásuvku, klientka leží a čeká a vaše ruce se dotýkají věcí, které nemusí být čisté. Proto se všechna příprava dokončí ještě před jejím příchodem." },
        { img: { src: img("giuong-spa-va-xe-day-chuan-bi-truoc-khi-facial"), alt: "Kosmetické lehátko povlečené čistým bílým prádlem a ručníky v krémové kamenné místnosti, vedle něj vozík s kamennou deskou, na kterém jsou připravené misky, štětce, dřevěné špachtle a lahvičky s přípravky", caption: "Čerstvé prádlo a ručníky na lehátku; vatové polštářky, misky, štětce, špachtle a přípravky připravené na vozíku." } },
        { note: "Vozík si připravte v pořadí, v jakém budete věci používat: odličovač první, opalovací krém poslední. Klientka nečeká a vaše ruce během ošetření nesahají do skříněk ani zásuvek.", kind: "tip", title: "Z praxe" },
        { p: "Přípravky na vozíku jsou ty, které jste vybrali po analýze pleti a konzultaci, ne pevná sada pro každou klientku. Chcete-li ještě před začátkem pochopit, proč jdou kroky v tomto pořadí, přečtěte si [Co je kosmetické ošetření pleti a proč záleží na každém kroku](lesson:spa-facial-hieu-dung)." },
      ],
    },
    {
      id: "kdy-pracovat-jemne-vynechat-krok-nebo-osetreni-uplne-ukoncit",
      title: "Kdy pracovat jemně, vynechat krok nebo ošetření úplně ukončit",
      blocks: [
        { p: "Čtrnáct kroků je jen rámec. O tom, zda projdete všechno, nebo něco vynecháte, rozhoduje pleť každé klientky. Tabulka shrnuje situace, které lekce zmiňuje." },
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Kontrola pleti ukáže zarudnutí, citlivost, porušenou kůži nebo cokoli znepokojivého", "Ošetření ukončete a ověřte si to podle lekce [Kdy klientku neošetřovat](lesson:khi-nao-khong-lam)"],
              ["Při peelingu klientka cítí štípání nebo se pleť rychle začervená", "Přípravek ihned odstraňte, nečekejte na konec doby působení"],
              ["Citlivá nebo začervenalá pleť", "Vynechte teplý ručník i páru"],
              ["Nemáte školení na vytlačování zanešených pórů", "Krok vynechte a poznamenejte ho do karty pro někoho kvalifikovaného"],
              ["Po sundání masky je nějaká oblast hodně červená", "Poznamenejte si to a zvolte velmi jemný hydratační krém"],
              ["Pleť během ošetření zareaguje", "Postupujte podle lekce [Mimořádné situace v salonu](lesson:xu-ly-su-co)"],
            ],
          },
        },
        { note: "Vytlačování zanešených pórů dělejte jen tehdy, když máte odborné školení a pravidla v místě, kde pracujete, to dovolují; nástroje na vytlačování musí být sterilní. Pravidla se v jednotlivých zemích liší. Tento článek je výukový materiál, nenahrazuje oprávnění k výkonu povolání.", kind: "warn", title: "K vytlačování zanešených pórů" },
      ],
    },
    {
      id: "drobne-chyby-ktere-se-pri-osetreni-pleti-casto-delaji",
      title: "Drobné chyby, které se při ošetření pleti často dělají",
      blocks: [
        { p: "Většina chyb při ošetření pleti nemá s přípravky nic společného. Pramení z několika návyků, které vznikly ze snahy ušetřit čas." },
        {
          table: {
            head: ["Chyba", "Proč ne", "Co dělat místo toho"],
            rows: [
              ["Tření vatového polštářku sem a tam přes oko", "Kůže kolem oka je velmi tenká", "Polštářek na pár vteřin přiložte, aby řasenka změkla, a pak jemně stírejte dolů"],
              ["Položení teplého ručníku bez vyzkoušení", "Může být horký, ne jen teplý", "Nejdřív ho vyzkoušejte na vlastním zápěstí"],
              ["Namáčení prstu do kelímku s krémem", "Celý kelímek se kontaminuje pro další klientky", "Použijte čistou špachtli a krém položte na hřbet ruky"],
              ["Mačkání nehty, dokud nic nevyjde", "Poškozuje kůži a zanechává stopy", "Špičky prstů obalte kosmetickou vatou nebo papírovým kapesníkem, tlačte velmi jemně a co nevyjde, nechte"],
              ["Odstraňování masky ve spěchu", "Maska zůstane u linie vlasů, pod bradou a vedle nosu", "Sundávejte ji po částech teplými houbičkami a ta tři místa pak zkontrolujte"],
              ["Nechat klientku dlouho o samotě, když maska působí", "Nikdo nehlídá pleť ani klientku", "Zůstaňte v místnosti; můžete klientce jemně masírovat ruce nebo ramena"],
            ],
          },
        },
      ],
    },
    {
      id: "co-nedelat-po-kosmetickem-osetreni-a-objednani-na-priste",
      title: "Co nedělat po kosmetickém ošetření a objednání na příště",
      blocks: [
        { p: "Pomozte klientce pomalu se posadit a než odejde z místnosti, dejte jí čtyři krátké rady:" },
        {
          ol: [
            "Několik dní doma nepoužívat peeling.",
            "Vyhýbat se slunci.",
            "Každé ráno používat opalovací krém.",
            "Pokud zarudnutí, pálení nebo svědění neustupuje, ihned kontaktovat salon.",
          ],
        },
        { p: "Další návštěvu domluvte u recepce, dokud je klientka ještě v salonu. Ve VaraaAi otevřete [kalendář rezervací](lesson:lich-hen) a během pár klepnutí jí termín zarezervujete, takže si nemusí pamatovat, že vám později napíše." },
        { img: { src: img("dat-lich-cham-soc-da-lan-sau-tai-quay"), alt: "Kosmetička s tabletem stojí u krémové kamenné recepce a s úsměvem se baví s blonďatou klientkou v krémovém svetru", caption: "Další návštěvu domluvte, dokud je klientka ještě u recepce." } },
      ],
    },
    {
      id: "zapis-do-karty-klientky-pouzite-pripravky-a-reakce-pleti",
      title: "Zápis do karty klientky: použité přípravky a reakce pleti",
      blocks: [
        { p: "Poslední částí ošetření je několik řádků poznámek: jaké přípravky jste dnes použili, jak pleť zareagovala a jaké rady jste dali. Při další návštěvě je můžete otevřít vy nebo kolegyně a budete vědět, co zopakovat a čemu se vyhnout." },
        { p: "Ve VaraaAi se tyto řádky zapisují do interních poznámek u každé klientky v [seznamu klientů](lesson:khach-hang)." },
      ],
    },
  ],
  howTo: {
    title: "Kosmetické ošetření pleti: postup ve 14 krocích",
    id: "kosmeticke-osetreni-pleti-postup-ve-14-krocich",
    after: "nez-si-klientka-lehne-lehatko-vozik-a-mistnost",
    lead: "Čtrnáct kroků odpovídá pořadí v lekci na videu. Jak dlouho přípravek na pleti působí, se vždy řídí pokyny výrobce.",
    supplies: [
      "Čisté prádlo, ručníky a čelenka pro novou klientku",
      "Vatové polštářky, kosmetické houbičky, misky, štětce a špachtle na krém",
      "Odličovač, čisticí přípravek, peeling, maska, tonikum, hydratační krém a opalovací krém vybrané podle analýzy pleti",
      "Teplé ručníky nebo napařovač naplněný vodou",
      "Lampa s lupou",
      "Rukavice a jemné papírové kapesníky; nástroje na vytlačování ve sterilizačním sáčku, pokud tento krok smíte provádět",
    ],
    steps: [
      {
        name: "Připravte lehátko a vozík",
        text: "Lehátko otřete a vydezinfikujte, pak na něj položte čisté prádlo, ručníky a čelenku pro novou klientku. Na vozík připravte vatové polštářky, ručníky, misky, štětce, špachtle a vybrané přípravky. Zkontrolujte, zda je v napařovači voda, zda jsou připravené teplé ručníky a zda je v místnosti dost teplo.",
      },
      {
        name: "Uložte klientku a umyjte si ruce",
        text: "Klientka leží na zádech pod ručníkem a dekou, vidět je jen obličej, krk a ramena, a čelenka drží vlasy z obličeje. Zeptejte se, zda jí je dost teplo a zda jí vyhovuje polštář. Pokud nosí kontaktní čočky, požádejte ji, aby je před prací kolem očí vyndala. Pak si umyjte ruce mýdlem a osušte je, jak je popsáno v lekci [Mytí rukou a rukavice](lesson:rua-tay-gang-tay).",
      },
      {
        name: "Odlíčte oči a rty, pak celý obličej",
        text: "Začněte u očí: na zavřené oko na pár vteřin přiložte polštářek nasáklý odličovačem, aby řasenka změkla, a pak jemně stírejte dolů. Netřete, netahejte za kůži a nenechte přípravek vtéct do oka. Potom velmi jemně otřete rty a teprve pak odlíčte celý obličej.",
      },
      {
        name: "Vyčistěte pleť podruhé",
        text: "Naberte čisticí přípravek do dlaní, ohřejte ho a pak ho v malých kruzích naneste na obličej a krk, od brady přes tváře nahoru k čelu. Tlak držte lehký a rovnoměrný, obě ruce pracují zrcadlově a vyhýbají se očím. Odstraňte ho teplými vlhkými houbičkami, dokud na pleti nezůstane žádný zbytek.",
        image: { src: img("rua-mat-lan-hai-bang-vong-tron-nho"), alt: "Pohled shora: dvě ruce kosmetičky roztírají čisticí přípravek po obou tvářích klientky s bílou čelenkou", caption: "Obě ruce pracují zrcadlově, malými kruhy a lehkým rovnoměrným tlakem." },
      },
      {
        name: "Rychle zkontrolujte pleť pod lampou s lupou",
        text: "Na čerstvě vyčištěné pleti se krátce podívejte pod lampou s lupou a porovnejte ji s konzultačním formulářem: změnilo se něco, je dnes patrné zarudnutí, citlivost nebo porušená kůže? Jak zkontrolovat každou oblast, najdete v lekci [Jak provést analýzu pleti](lesson:spa-soi-da). Pokud vás něco znepokojuje, v tomto bodě ošetření ukončete.",
        image: { src: img("soi-da-nhanh-duoi-den-lup"), alt: "Kosmetička se naklání a prohlíží tvář klientky kulatou lampou s lupou s bílým světlem, klientka leží na lehátku s vatovými polštářky na očích" },
      },
      {
        name: "Proveďte peeling",
        text: "Typ zvolte podle kontroly pleti; u mírně dehydratované pleti z lekce to znamená jemný peeling. Na oči položte polštářky a naneste tenkou vrstvu štětcem, aniž byste zasáhli oči a rty. Nechte působit přesně tak dlouho, jak uvádí výrobce, a po celou dobu pleť sledujte. Pokud klientka cítí štípání nebo se pleť rychle začervená, ihned ho odstraňte. Pak ho smyjte teplými houbičkami.",
      },
      {
        name: "Prohřejte pleť ručníkem nebo párou",
        text: "Teplotu ručníku vyzkoušejte na vlastním zápěstí, pak ho položte klientce na obličej tak, aby nos a ústa zůstaly volné a mohla pohodlně dýchat, a krátce ho podržte. Pokud používáte páru, dejte napařovač dostatečně daleko od obličeje a napařujte jen krátce. Citlivá nebo začervenalá pleť: tento krok vynechejte.",
        image: { src: img("dap-khan-am-len-mat-chua-mui-mieng"), alt: "Klientka leží na lehátku s teplým bílým ručníkem kolem čela a po stranách obličeje, ruce kosmetičky ho zlehka přidržují u tváří", caption: "Ručník je teplý, ne horký, a nikdy nezakrývá nos ani ústa." },
      },
      {
        name: "Vytlačte zanešené póry, jen pokud smíte",
        text: "Nasaďte si rukavice, špičky dvou prstů obalte jemným papírovým kapesníkem a velmi jemně zatlačte po obou stranách černé tečky (komedonu). Pokud vyjde, dobře; pokud ne, nechte ji. Žádné nehty, žádné silné mačkání a jen krátce. Potom místo otřete zklidňujícím přípravkem podle pokynů výrobce. Každý nástroj musí být sterilní a vyjmutý z neporušeného sáčku. Pokud nemáte školení, tento krok vynechejte a poznamenejte to do karty.",
        image: { src: img("lay-nhan-mun-bang-khan-giay-va-gang-tay"), alt: "Dvě ruce v černých rukavicích, s hroty prstů obalenými bílým kapesníkem, jemně tlačí po obou stranách pupínku na bradě klientky se zavřenýma očima" },
      },
      {
        name: "Naneste masku, která pleti vyhovuje",
        text: "Naneste ji štětcem rovnoměrně od krku nahoru na bradu, tváře, nos a čelo, přičemž oči, nosní dírky a rty ponechte volné. Nechte ji působit tak dlouho, jak uvádí výrobce. Mezitím můžete klientce jemně masírovat ruce nebo ramena a nenechávejte ji sedět samotnou příliš dlouho.",
      },
      {
        name: "Odstraňte masku teplými houbičkami",
        text: "Odstraňujte ji jemně, po částech, teplými vlhkými houbičkami a nic silně netřete. Zkontrolujte linii vlasů, místo pod bradou a vedle nosu, kde maska často zůstává. Pak se na pleť znovu podívejte: poznamenejte si oblast, která zčervenala víc, a zvolte velmi jemný hydratační krém.",
        image: { src: img("go-mat-na-bang-mut-am"), alt: "Kosmetička kulatou houbičkou stírá zelenou jílovou masku z obličeje klientky, jedna polovina tváře je už čistá a druhá ještě pokrytá" },
      },
      {
        name: "Naneste tonikum",
        text: "Navlhčete vatový polštářek tonikem a jemně jím přejeďte po celém obličeji. Je to krátký krok, netlačte ani netřete.",
      },
      {
        name: "Hydratujte a naneste opalovací krém",
        text: "Krém vyjměte z kelímku čistou špachtlí a položte si ho na hřbet ruky; prsty do kelímku nikdy nezasahují. Rozetřete ho lehkými tahy nahoru a směrem ven. Přes den je opalovací krém posledním krokem.",
        image: { src: img("thoa-kem-duong-am-vuot-len-va-ra-ngoai"), alt: "Ruce kosmetičky roztírají hydratační krém po obou tvářích klientky tahy nahoru a směrem ven, zatímco klientka odpočívá se zavřenýma očima", caption: "Lehké tahy, nahoru a směrem ven." },
      },
      {
        name: "Poraďte, jak pečovat o pleť po ošetření, a domluvte další návštěvu",
        text: "Pomozte klientce pomalu se posadit. Doporučte jí, aby několik dní doma nepoužívala peeling, vyhýbala se slunci, každé ráno používala opalovací krém a ihned kontaktovala salon, pokud zarudnutí, pálení nebo svědění neustupuje. Pak u recepce domluvte další návštěvu.",
      },
      {
        name: "Uklidťte, zapište kartu a umyjte si ruce",
        text: "Nasaďte si rukavice. Ručníky, čelenka a prádlo patří do prádelního koše s víkem; vatové polštářky, kapesníky a jednorázové špachtle do odpadkového koše s víkem. Štětce a misky se umyjí a vydezinfikují; nástroje na vytlačování se předají k vyčištění a sterilizaci, jak je popsáno v lekci [Nástroje po každé klientce](lesson:ve-sinh-dung-cu). Nakonec zapište do karty klientky použité přípravky, reakci pleti a rady, které jste dali, a umyjte si ruce.",
        image: { src: img("don-dep-sau-buoi-cham-soc-da-mat"), alt: "Kosmetička v černých rukavicích odhazuje použité ručníky do proutěného koše s víkem a vatové polštářky do odpadkového koše s pedálem, podnos s použitými štětci leží stranou na vozíku" },
      },
    ],
  },
  faq: [
    {
      q: "Jak probíhá kosmetické ošetření pleti, jaké má kroky?",
      a: "Základní ošetření pleti zahrnuje přípravu lehátka a pomůcek, uložení klientky, odlíčení očí, rtů a obličeje, druhé čištění, rychlou kontrolu pleti, peeling, teplý ručník nebo páru, vytlačení zanešených pórů, pokud má kosmetička odborné školení, nanesení a odstranění masky, tonikum, hydratační krém a přes den opalovací krém. Následují rady po ošetření, objednání na příště a úklid.",
    },
    {
      q: "Jak správně odlíčit oční make-up při ošetření pleti?",
      a: "Na zavřené oko na pár vteřin přiložte polštářek nasáklý odličovačem, aby řasenka změkla, a pak jemně stírejte dolů. Netřete, netahejte za kůži a nenechte přípravek vtéct do oka, protože kůže kolem oka je velmi tenká. Klientky s kontaktními čočkami požádejte, aby si je předem vyndaly.",
    },
    {
      q: "Jak dlouho nechat působit pleťovou masku a peeling?",
      a: "Přesně tak dlouho, jak uvádí výrobce na přípravku, ne déle. Kosmetička po celou dobu sleduje pleť. U peelingu platí, že pokud klientka cítí štípání nebo se pleť rychle začervená, odstraní se hned a nečeká se na konec doby působení.",
    },
    {
      q: "Smí se vytlačovat zanešené póry bez proškolení?",
      a: "Ne. Špatně provedené vytlačování poškozuje pleť a zanechává stopy, proto ho dělá jen osoba s odborným školením a jen tam, kde to pravidla dovolují. Pokud nemáte školení, krok vynechte a poznamenejte to do karty, aby ho mohl provést kvalifikovaný pracovník.",
    },
    {
      q: "Co nedělat po kosmetickém ošetření pleti?",
      a: "Několik dní doma nepoužívejte peeling, vyhýbejte se slunci a každé ráno používejte opalovací krém. Pokud zarudnutí, pálení nebo svědění neustupuje, ihned kontaktujte salon, který ošetření provedl.",
    },
    {
      q: "Proč brát krém z kelímku špachtlí a ne prsty?",
      a: "Prst v kelímku kontaminuje celý kelímek pro všechny další klientky. Správně se krém vyjme čistou špachtlí, položí se na hřbet ruky a odtud se nanáší na obličej klientky.",
    },
  ],
  related: ["spa-facial-hieu-dung", "spa-soi-da", "spa-massage-mat", "ve-sinh-dung-cu"],
};

export default article;

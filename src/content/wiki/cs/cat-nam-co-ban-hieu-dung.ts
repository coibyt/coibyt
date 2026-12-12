import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-co-ban-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "zaklady-panskeho-strihani",
  lesson: "cat-nam-co-ban-hieu-dung",
  category: "hair",
  title: "Základy pánského stříhání: nástavce na strojek, držení nůžek a 6 častých chyb",
  metaTitle: "Základy pánského stříhání: nástavce, nůžky a chyby",
  metaDescription:
    "Základy pánského stříhání: části střihu, čísla nástavců na strojek, páčka pro přechod, držení nůžek, nůžky přes hřeben, přechody, obrys a 6 častých chyb.",
  keyword: "základy pánského stříhání",
  keywords: [
    "čísla nástavců na strojek",
    "jaký nástavec na strojek zvolit",
    "jak držet kadeřnické nůžky",
    "nůžky přes hřeben",
    "stříhání strojkem po směru, nebo proti směru",
    "chyby při pánském stříhání",
    "jak často chodit na pánský střih",
  ],
  excerpt: "Čím kratší pánský střih, tím víc je každá chyba vidět. Co dělá pánský střih čistý a vyvážený, vysvětleno dřív, než zapnete strojek.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("tho-cat-toc-tu-van-kieu-toc-nam-cho-khach"),
    alt: "Barber ve fialové vestě stojí vedle mužského klienta sedícího u zrcadla v mosazném rámu a při rozhovoru mu nadzvedává vlasy na temeni",
  },
  takeaways: [
    "Přechod mezi krátkým a dlouhým obvykle leží kolem dvou orientačních bodů: **temenního hrbolu** a **týlního hrbolu**.",
    "Číslo nástavce říká jen přibližně, kolik délky zůstane, a liší se podle značky. Vždy začněte **delším nástavcem**.",
    "Strojkem jeďte proti směru růstu, nástavec naplocho, pomalu a tahy se překrývají. Silný tlak nebo naklonění strojku dělá díry.",
    "Nejslabší místo je tam, kde se boky potkávají s vrškem: přechod dělejte postupně z krátkého do dlouhého, dokud při přejetí rukou nahoru necítíte žádnou hranu.",
    "Krátký střih obvykle drží tvar asi **3–5 týdnů**. Řekněte to klientovi, aby se další návštěva objednala ve správnou dobu.",
  ],
  intro: [
    "Když se lidé začnou učit základy pánského stříhání, často předpokládají, že krátký střih je ten snadný. Je to naopak: protože jsou vlasy krátké, každá chyba je vidět. Důlek, hrana, nestejné kotlety a klient to hned vidí v zrcadle.",
    "Článek vychází z lekce VaraaAi Academy „Základy pánského střihu: pochopte je pro čistý a vyvážený střih“ z kurzu Kadeřnictví, tedy z teoretické poloviny tématu. Na konci budete umět pojmenovat části pánského střihu, rozumět číslům nástavců na strojek, správně držet nůžky a pomocí zrcadla najít vlastní chyby. Práci v křesle najdete v článku [jak ostříhat muže krok za krokem](lesson:cat-nam-co-ban).",
  ],
  sections: [
    {
      id: "casti-panskeho-strihu-a-dva-orientacni-body-ktere-musite-zna",
      title: "Části pánského střihu a dva orientační body, které musíte znát",
      blocks: [
        { p: "Barber a klient se o střihu mohou bavit jen tehdy, když oba nazývají každou oblast stejně. Krátký pánský střih má pět částí." },
        {
          table: {
            head: ["Část", "Kde je"],
            rows: [
              ["Vršek", "Temeno hlavy, obvykle nejdelší"],
              ["Boky", "Po obou stranách nad ušima"],
              ["Zadní část", "Týlní oblast vzadu na hlavě"],
              ["Zátylek", "Úplně dole vzadu"],
              ["Obrys", "Kolem uší, kotlety a linie zátylku"],
            ],
          },
        },
        { img: { src: img("kieu-toc-nam-ngan-co-dien-nhin-nghieng"), alt: "Mužský klient z profilu po střihu: krátké boky měkce přecházejí do delšího vršku sčesaného dozadu, ucho je plně odkryté s obloukovým obrysem kolem něj", caption: "Z boku vidíte vršek, boky, kotletu a obrys kolem ucha, bez hrany mezi boky a vrškem." } },
        { p: "Kromě názvů existují dva orientační body, které zmiňuje každá lekce pánského stříhání. **Temenní hrbol** je nejširší místo hlavy na každé straně. **Týlní hrbol** je část, která mírně vystupuje vzadu. Přechod z krátkého do dlouhého obvykle leží kolem těchto dvou míst, takže je nahmatejte prsty na hlavě klienta, než zapnete strojek." },
        { img: { src: img("kieu-toc-nam-ngan-nhin-tu-phia-sau-gay-tron"), alt: "Mužská hlava přímo zezadu: zátylek a záda jsou ostříhané nakrátko a postupně přecházejí do delších vlasů nahoře, linie zátylku je zakulacená", caption: "Zezadu: dole zátylek, nad ním týlní oblast. Vlasy jsou od zátylku nahoru kolem týlního hrbolu stále delší." } },
      ],
    },
    {
      id: "cisla-nastavcu-na-strojek-velikosti-packa-a-zacinani-delsim",
      title: "Čísla nástavců na strojek: velikosti, páčka a začínání delším",
      blocks: [
        { p: "Nástavec je plastový hřeben, který se nasazuje na čepel strojku. Číslo na něm říká zhruba, kolik délky zůstane: čím větší číslo, tím delší vlasy. Každá značka je ale trochu jiná a stejné číslo může nechat o něco víc nebo méně. Platná tabulka je ta od značky strojku, který používáte." },
        { img: { src: img("cac-cu-tong-do-tu-ngan-den-dai"), alt: "Pět černých plastových nástavců na strojek seřazených od nejmenšího po největší na mramorovém povrchu vedle strojku a černého hřebenu", caption: "Nástavce od nejkratšího po nejdelší. Čím delší zuby, tím víc vlasů zůstane." } },
        { p: "Mnoho strojků má také páčku na boku. Posunete-li ji nahoru nebo dolů, čepel se trochu posune, takže s týmž nástavcem zůstanou vlasy o chlup delší nebo kratší. Barbeři ji často používají k hladkému přechodu mezi dvěma sousedními nástavci." },
        { p: "Nejdůležitější pravidlo o nástavcích je krátké: vždy začněte delším nástavcem. Ubrat můžete vždycky. Když je střih příliš krátký, zbývá jen čekat, až vlasy dorostou." },
        { note: "Když váháte, nasaďte nástavec o velikost delší. Projít znovu kratším nástavcem trvá minutu; příliš krátký střih nechá klienta čekat týdny.", kind: "tip", title: "Z praxe" },
      ],
    },
    {
      id: "jak-drzet-kadernicke-nuzky-a-jak-vest-strojek",
      title: "Jak držet kadeřnické nůžky a jak vést strojek",
      blocks: [
        { h3: "Držení nůžek: hýbe se jen jedna čepel" },
        { p: "Palec v jednom očku, prsteníček ve druhém, malíček opřený o opěrku. Při stříhání se hýbe jen palcová čepel a druhá stojí. Linie tak zůstane rovná a vlasy se neodtlačí z místa." },
        { p: "Při česání mnoho barberů palec vyndá a nůžky podrží v dlani, aby si hřeben a nůžky navzájem nepřekážely. Ať stříháte, nebo češete, špičkami nikdy nemiřte k obličeji klienta." },
        { h3: "Strojek: proti směru růstu" },
        { p: "Strojek vedený proti směru růstu vlasy zvedá, takže čepel stříhá rovnoměrněji. Nástavec držte naplocho na hlavě a pohybujte se pomalu a plynule, každý tah se mírně překrývá s předchozím. V zátylku a kolem vírů rostou vlasy několika směry, proto tato místa projděte ještě z několika dalších směrů." },
        { note: "Když strojek silně přitlačíte k hlavě, nebo ho nakloníte tak, že se čepel zaryje do vlasů, bude to místo kratší než zbytek: díra, která je opravdu vidět. Stačí lehká ruka a plochý nástavec.", kind: "warn", title: "Chyba začátečníků se strojkem" },
      ],
    },
    {
      id: "nuzky-pres-hreben-a-strojek-pres-hreben-prechod-z-kratkeho-d",
      title: "Nůžky přes hřeben a strojek přes hřeben: přechod z krátkého do dlouhého",
      blocks: [
        { p: "Existují dva způsoby, jak přejít z krátkých vlasů do dlouhých, a oba fungují na stejném principu. Hřeben leží těsně u hlavy se zuby mírně vytočenými ven. Co vyčnívá mezi zuby, se odstřihne. Úhel hřebenu rozhoduje, jestli vlasy zůstanou delší, nebo kratší." },
        {
          table: {
            head: ["Metoda", "Jak", "Výsledek"],
            rows: [
              ["Nůžky přes hřeben", "Čepel jde rovnoběžně s hřebenem", "Měkký přechod"],
              ["Strojek přes hřeben", "Strojek jede podél hřebenu", "Rychlejší a rovnoměrnější"],
            ],
          },
        },
        { img: { src: img("tong-do-tren-luoc-noi-hai-ben-len-dinh"), alt: "Barber drží černý hřeben, který zvedá vrstvu vlasů mužského klienta, a druhou rukou vede strojek bez nástavce po hřbetu hřebenu", caption: "Strojek přes hřeben: hřeben zvedne vlasy a strojek odebere to, co prochází zuby." } },
        { p: "S nůžkami i strojkem se hřeben vždy pohybuje nahoru, plynule, aniž by se na jednom místě zdržel. Když se zastavíte, vznikne schod." },
        { h3: "Hrana mezi boky a vrškem" },
        { p: "Místo, kde se pánské střihy nejčastěji nepovedou, je spojení boků s vrškem. Boky se ostříhají nakrátko strojkem, vršek zůstane dlouhý a mezi nimi vznikne tvrdá hrana. Z boku to vypadá jako schod." },
        { img: { src: img("loi-duong-go-cung-giua-hai-ben-va-dinh"), alt: "Muž z profilu s velmi krátkými boky končícími ostrou vodorovnou linií na spánku, dlouhé vlasy nahoře nad ní převisají jako střecha", caption: "Příklad chyby: boky a vršek nejsou propojené, zůstala tvrdá vodorovná linie." } },
        { p: "Řešením je postupný přechod z krátkého do dlouhého, nůžkami přes hřeben, nebo delším nástavcem vedeným přes prostřední oblast. Pokračujte, dokud při přejetí rukou nahoru už necítíte žádnou hranu." },
      ],
    },
    {
      id: "vyvazenost-obrys-a-6-castych-chyb-panskeho-strihu",
      title: "Vyváženost, obrys a 6 častých chyb pánského střihu",
      blocks: [
        { p: "Pánský střih vypadá profesionálně díky vyváženosti a obrysu. Linie kolem uší je čistá a přirozená, ne příliš vysoko. Obě kotlety jsou stejně dlouhé. Zátylek je hranatý, nebo zakulacený podle přání klienta." },
        { p: "Nestejné kotlety jsou velmi častá chyba, zvlášť když klient nakloní hlavu. Nechte ho držet hlavu rovně a dívat se přímo do zrcadla, pak přiložte prst na spodní konec každé kotlety a porovnejte obě najednou. A nedívejte se jen z jedné strany: zkontrolujte to v zrcadle, ze strany i zezadu." },
        { img: { src: img("so-hai-ben-toc-mai-bang-hai-ngon-tay"), alt: "Barber stojí za mužským klientem, který se dívá přímo před sebe, a oba ukazováky přikládá ve stejné výšce po obou stranách jeho obličeje, aby porovnal kotlety", caption: "Hlava rovně, oči do zrcadla, dva prsty porovnávají obě strany najednou." } },
        {
          table: {
            head: ["Chyba", "Proč vzniká", "Jak se jí vyhnout"],
            rows: [
              ["Díra v bocích nebo zátylku", "Strojek silně přitlačený nebo nakloněný, takže se čepel zaryje", "Nástavec naplocho, lehká ruka, pohyb pomalu"],
              ["Schod v přechodu", "Hřeben se na jednom místě zastavil", "Hřeben držte v plynulém pohybu nahoru"],
              ["Tvrdá hrana, kde se boky potkávají s vrškem", "Chybí postupný přechod z krátkého do dlouhého", "Nůžky přes hřeben nebo delší nástavec mezi nimi, dokud nezmizí hrana"],
              ["Nestejné kotlety", "Klient naklonil hlavu, barber se díval jen z jedné strany", "Hlava rovně, oči do zrcadla, dva prsty porovnávají"],
              ["Obrys příliš vysoko kolem ucha", "Linie vyjela nad přirozenou linii vlasů", "Sledujte přirozenou linii kolem ucha"],
              ["Vlasy stojí, jsou naježené", "Husté, tuhé vlasy ostříhané příliš nakrátko, nebo příliš těsně u víru", "Nechte je trochu delší nebo odeberte část objemu; u víru nestříhejte těsně"],
            ],
          },
        },
      ],
    },
    {
      id: "cisteni-strojku-po-kazdem-klientovi-a-kdy-nestrihat",
      title: "Čištění strojku po každém klientovi a kdy nestříhat",
      blocks: [
        { p: "Po každém klientovi vyčistěte vlasy z čepele strojku, čepel a nástavce vydezinfikujte podle návodu přípravku a pak čepel promažte olejem. Promazaná čepel jede hladce, méně se zahřívá a méně tahá. Hřebeny a nůžky se po každém klientovi také čistí a dezinfikují. Žiletky jsou jednorázové." },
        { img: { src: img("chai-sach-toc-trong-luoi-tong-do"), alt: "Dvě ruce v černých nitrilových rukavicích malým kartáčkem čistí vlasy z čepele strojku na kamenné desce, vedle jsou nástavce a rozprašovač", caption: "Nejdřív vyčistěte vlasy z čepele, pak ji vydezinfikujte a promažte." } },
        { note: "Pokožka hlavy s ránou, zánětem nebo vši znamená, že se nestříhá. Hygienická pravidla salonů se v jednotlivých zemích liší, zjistěte si pravidla země, kde pracujete. Podrobnosti jsou v lekcích [nástroje po každém zákazníkovi](lesson:ve-sinh-dung-cu) a [kdy zákazníka neošetřovat](lesson:khi-nao-khong-lam).", kind: "warn", title: "Než nasadíte pláštěnku" },
      ],
    },
    {
      id: "cteni-vlasu-a-uprimnost-ke-klientovi",
      title: "Čtení vlasů a upřímnost ke klientovi",
      blocks: [
        { p: "Stejný účes na dvou různých hlavách dává dva různé výsledky. Před stříháním si přečtěte vlasy klienta tak, jak je to v článku o [konzultaci o vlasech](lesson:toc-tu-van-chia-vung-hieu-dung)." },
        {
          ul: [
            "**Husté, tuhé vlasy.** Příliš krátce ostříhané stojí rovně nahoru a vypadají naježeně. Nechte je trochu delší, nebo odeberte část objemu.",
            "**Řídké vlasy nahoře.** Když je necháte příliš dlouhé, padají naplocho, dělí se a odkrývají ještě víc pokožky. Kratší střih často vypadá plnější.",
            "**Víry na temeni a v zátylku.** Tam nestříhejte příliš těsně.",
          ],
        },
        { img: { src: img("xoay-toc-o-dinh-dau"), alt: "Detail temene mužské hlavy zezadu, tmavě hnědé vlasy se rozbíhají z jednoho bodu v zřetelné spirále", caption: "Vír na temeni. Vlasy kolem něj rostou několika směry a při příliš krátkém střihu stojí." } },
        { p: "Když jste vlasy přečetli, buďte upřímní, a to před střihem, ne po něm. Pokud chce klient temeno velmi krátké a je tam silný vír, řekněte mu, že vlasy budou stát. Pokud přinese fotku někoho s hustými, tuhými vlasy a jeho vlastní jsou jemné a řídké, řekněte jasně, že tvar zvládnete, ale nebude vypadat přesně jako na fotce. A pokud chce účes, který potřebuje každé ráno přípravek, a ten nikdy nepoužívá, navrhněte snazší." },
        { p: "Pomůže také říct klientovi, že krátký střih obvykle drží tvar asi 3–5 týdnů. Ve VaraaAi si u každého klienta zapíšete nástavec a délku v sekci [zákazníci](lesson:khach-hang) a po několika týdnech ho pomocí [věrnostní karty](lesson:the-khach-quen) nebo zprávy upozorníte na další objednání, aby střih zůstal pořád ostrý." },
      ],
    },
  ],
  faq: [
    {
      q: "Co znamenají čísla nástavců na strojek?",
      a: "Číslo na nástavci říká zhruba, kolik délky po stříhání zůstane: čím větší číslo, tím delší vlasy. Skutečná délka se u stejného čísla mezi značkami liší, proto zkontrolujte tabulku ke strojku, který používáte. Když si nejste jistí, začněte delším nástavcem.",
    },
    {
      q: "S jakým nástavcem na strojek má začít začátečník?",
      a: "Začněte nástavcem delším, než je délka, o kterou usilujete. Projít znovu kratším nástavcem trvá minutu, zatímco příliš krátce ostříhané vlasy dorůstají týdny. Toto pravidlo platí pro všechny značky strojků.",
    },
    {
      q: "Stříhá se strojkem po směru, nebo proti směru růstu?",
      a: "Proti směru růstu. Vlasy se tím zvedají a čepel stříhá rovnoměrněji. Nástavec držte naplocho na hlavě, jeďte pomalu a tahy mírně překrývejte. V zátylku a kolem vírů rostou vlasy několika směry, proto je projděte ještě z několika dalších směrů.",
    },
    {
      q: "Jak správně držet kadeřnické nůžky?",
      a: "Palec v jednom očku, prsteníček ve druhém, malíček opřený o opěrku. Při stříhání se hýbe jen palcová čepel a druhá stojí, takže linie zůstane rovná a vlasy se neodtlačí do strany. Špičkami nikdy nemiřte k obličeji klienta.",
    },
    {
      q: "Proč je v pánském střihu mezi boky a vrškem hrana?",
      a: "Protože boky byly ostříhané nakrátko strojkem a vršek zůstal dlouhý, bez postupného přechodu z krátkého do dlouhého mezi nimi. Opravíte to nůžkami přes hřeben nebo delším nástavcem přes prostřední oblast, dokud při přejetí rukou nahoru necítíte žádnou hranu.",
    },
    {
      q: "Jak často by muži měli chodit na krátký střih?",
      a: "Krátký střih obvykle drží tvar asi 3–5 týdnů. Barber by to měl klientovi říct po dokončení střihu, aby se další návštěva objednala ve správnou dobu a účes zůstal upravený.",
    },
  ],
  related: ["cat-nam-co-ban", "toc-tu-van-chia-vung-hieu-dung", "cat-nam-fade-hieu-dung", "ve-sinh-dung-cu"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-nail/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-nehtove-studio",
  lesson: "web-nail",
  category: "website",
  title: "Web pro nehtové studio s online rezervací: ceník, fotky nehtů, výběr manikérky a doplňkové služby",
  metaTitle: "Web pro nehtové studio s online rezervací zdarma",
  metaDescription:
    "Jak vytvořit web pro nehtové studio ze šablony Pearl Nail Studio: ceny gel laku a prodloužení, skutečné fotky nehtů, výběr manikérky a online rezervace.",
  keyword: "web pro nehtové studio",
  keywords: [
    "jak vytvořit web pro nehtové studio",
    "ceník nehtového studia online",
    "online rezervace manikúry",
    "šablona webu pro nehtové studio",
    "rezervace na nehty s výběrem manikérky",
    "správa rezervací v nehtovém studiu",
  ],
  excerpt: "Vyjdeme ze šablony Pearl Nail Studio: seřadíte ceník do skupin, přidáte skutečné fotky nehtů, nastavíte délku každé služby, aby se rezervace nepřekrývaly, a necháte zákazníky vybrat manikérku a přidat nehtový design při rezervaci.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("website-tiem-nail-pearl-nail-studio", 1200, 675),
    alt: "Úvodní stránka webu nehtového studia Pearl Nail Studio na notebooku v jemné růžové s fotkou manikúry a tlačítkem rezervace",
  },
  takeaways: [
    "Šablona **Pearl Nail Studio** obsahuje 12 služeb ve 3 skupinách: **Manicure**, **Extensions & Nail Art** a **Pedicure & Spa**. Měníte jen ceny a fotky.",
    "Zadejte **skutečnou délku** každé služby (gel lak 60 minut, prodloužení 120 minut), aby web nabízel jen časy, které jsou opravdu volné.",
    "Zákazníci si v jednom termínu rezervují **hlavní službu a doplňky**, například nehtový design, a hned vidí celkovou cenu.",
    "Zákazníci si **vyberou svou stálou manikérku** nebo zvolí **„Kterýkoli dostupný zaměstnanec“**, aby viděli víc časů.",
    "Skutečné fotky nehtů, které váš salon udělal, pomáhají zákazníkům rozhodnout se rychleji než cokoli jiného. Fotky ze šablony nahraďte, jakmile to půjde.",
  ],
  intro: [
    "Web pro nehtové studio je první, na co se zákazníci dívají: kdo hledá nové místo na nehty, obvykle se nejdřív dívá na fotky a až pak vybírá salon. Chce vědět, kolik stojí gel lak, kolik prodloužení, kdo tam pracuje a jestli je volný termín, a to všechno v mobilu. Dobrý web na všechny tyto otázky odpoví a pak zákazníkovi umožní rezervovat si termín samostatně, bez dohadování po zprávách.",
    "Návod používá šablonu [Pearl Nail Studio](/website) z knihovny šablon webu VaraaAi, nehtové studio v Saigonu, a ukazuje každý krok, který potřebujete pro svůj salon. Pokud jste ještě nevytvořili web, nejdřív si přečtěte návod, jak [vybrat šablonu webu zdarma](lesson:web-chon-mau).",
  ],
  sections: [
    {
      id: "uvodni-stranka-webu-pro-nehtove-studio-reknete-co-delate-jed",
      title: "Úvodní stránka webu pro nehtové studio: řekněte, co děláte, jednou větou",
      blocks: [
        { p: "Nahoře na úvodní stránce šablony je malý řádek s hlavními službami (Gel polish · Extensions · Nail art · Pedicure), velký nadpis, jedna věta úvodu a dvě tlačítka: **„Rezervovat nyní“** a **„View all services“**. Pod nimi jsou otevírací doba a odkazy na sociální sítě." },
        { img: { ...img("trang-chu-website-tiem-nail"), alt: "Úvodní stránka nehtového studia Pearl Nail Studio v telefonu s nadpisem o nehtech, kterých se nenabažíte, tlačítkem Book now a otevírací dobou (vietnamská verze)", caption: "Úvodní stránka šablony v telefonu." } },
        { p: "Přepište úvod tak, aby obsahoval **název vaší oblasti** a **to, v čem je váš salon nejlepší**, například „Nehtové studio v centru města, známé prodloužením a svatebním nehtovým designem“. Zákazníci hned poznají, jestli vám vyhovují, a Google také pochopí, kde jste a co děláte." },
        { p: "Níže má úvodní stránka pás skupin služeb, který lze posouvat do stran, a stručný **ceník služeb**. Každý řádek má malou fotku, název, délku a cenu. Zákazníci klepnutím na **„View all services“** otevřou úplný ceník." },
        { img: { ...img("anh-mau-mong-tren-trang-chu"), alt: "Ceník služeb na úvodní stránce nehtového studia se skupinou Manicure, gel lakem za 250 000 VND a ruskou manikúrou za 320 000 VND", caption: "Stručný ceník na úvodní stránce." } },
      ],
    },
    {
      id: "cenik-nehtoveho-studia-skupiny-ceny-a-delka-sluzeb",
      title: "Ceník nehtového studia: skupiny, ceny a délka služeb",
      blocks: [
        { p: "Šablona třídí služby do tří skupin. Takto jsou zákazníci nehtových služeb zvyklí hledat, takže skupiny ponechte a měňte jen názvy a ceny:" },
        {
          table: {
            head: ["Skupina", "Služby v šabloně", "Délka"],
            rows: [
              ["Manicure", "Gel lak, ruská manikúra, francouzská manikúra, chromové nehty", "60 až 75 minut"],
              ["Extensions & Nail Art", "Gelové prodloužení, prodloužení s přechodem ombré, jednoduchý nehtový design, svatební nehty 3D", "30 až 150 minut"],
              ["Pedicure & Spa", "Spa pedikúra, gel lak na nehty na nohou, hloubková péče o nohy, parafínové ošetření rukou", "20 až 75 minut"],
            ],
          },
        },
        { img: { ...img("bang-gia-dich-vu-nail"), alt: "Stránka služeb nehtového studia s ruskou manikúrou za 320 000 VND, francouzskou manikúrou za 280 000 VND a chromovými nehty za 350 000 VND, každá s fotkou a tlačítkem Book", caption: "Stránka služeb: fotka, popis, délka, cena a tlačítko Book." } },
        { p: "Na stránce správy v části **Služby** klepněte na každou službu a změňte její název, popis, cenu, **délku** a fotky. Popis by měl odpovídat na to, na co se zákazníci často ptají: je v ceně práce s nehtovou kůžičkou, je v ceně úprava tvaru, jak dlouho to vydrží. Šablona například uvádí „Úprava tvaru, péče o nehtovou kůžičku a gel lak v barvě podle výběru. Vydrží 3 týdny.“" },
        { note: "Délka služby rozhoduje o tom, které časy jsou na webu volné. Pokud prodloužení opravdu trvá 2 hodiny a vy zadáte 60 minut, web přijme dalšího zákazníka, zatímco manikérka ještě pracuje. Použijte čas, který potřebuje vaše nejpomalejší manikérka.", kind: "warn", title: "Zadejte skutečnou délku" },
        { p: "Pokud chcete mít pár minut na uklizení stolu mezi dvěma zákazníky, nastavte u služby **čas na úklid poté**. Jak na to, najdete v návodu na [správu služeb](lesson:dich-vu)." },
      ],
    },
    {
      id: "fotky-nehtu-nahradte-fotky-ze-sablony-vlastni-praci",
      title: "Fotky nehtů: nahraďte fotky ze šablony vlastní prací",
      blocks: [
        { p: "Každá služba má 2 až 5 fotek. Když zákazník klepne na službu, uvidí velké fotky, které lze listovat. Fotky v šabloně vypadají dobře, ale nejsou prací vašeho salonu. Zákazník, který přijde a dostane něco, co fotce nepodobá, může snadno zůstat zklamaný." },
        { img: { ...img("nhom-dich-vu-noi-mong-ve-mong"), alt: "Skupina služeb 02, Extensions and Nail Art, na webu s gelovým prodloužením za 550 000 VND, které trvá 120 minut", caption: "Skupina Extensions & Nail Art: tady jsou skutečné fotky nejdůležitější." } },
        {
          ul: [
            "Fotku pořiďte hned po dokončení sady, při denním světle nebo pod bílým světlem, na jednobarevném pozadí.",
            "Fotografujte zblízka, aby byl dobře vidět tvar a linie nehtové kůžičky.",
            "U každé služby dejte na první místo nejlepší fotku, protože se stane úvodní fotkou.",
            "Než zveřejníte fotky rukou zákazníků, zeptejte se jich.",
          ],
        },
        { p: "Fotky ve skupině **Extensions & Nail Art** nahraďte jako první. Tyto služby si zákazníci nejčastěji vybírají podle fotky a mají také nejvyšší ceny." },
      ],
    },
    {
      id: "jak-si-zakaznici-rezervuji-manikuru-na-webu",
      title: "Jak si zákazníci rezervují manikúru na webu",
      blocks: [
        { p: "Na stránce **Booking** zákazníci hledají nebo procházejí služby podle skupin a klepnutím vyberou službu. Mohou vybrat několik služeb najednou: fialový pruh dole na obrazovce ukáže **„2 services selected“** s celkovou cenou a pak je tu tlačítko **„Continue“**." },
        { img: { ...img("chon-dich-vu-dat-lich-nail"), alt: "Stránka rezervace nehtového studia s vybraným gel lakem a pruhem ukazujícím 2 vybrané služby za 350 000 VND s tlačítkem Continue", caption: "Krok 1: vyberte jednu nebo více služeb." } },
        { p: "V dalším kroku je nahoře hlavní služba a doplňková služba je pod **„Also booking“**. Například gel lak za 250 000 VND plus jednoduchý nehtový design za 100 000 VND dává celkem 350 000 VND. Délky obou služeb se sečtou, aby měla manikérka dost času." },
        { img: { ...img("dich-vu-kem-them-khi-dat-lich"), alt: "Krok Your services s gel lakem za 250 000 VND na 60 minut a přidaným jednoduchým nehtovým designem za 100 000 VND na 30 minut", caption: "Hlavní služba a doplněk v jednom termínu." } },
        { p: "Dále zákazník **vybere manikérku**: klepne na fotku osoby, kterou zná, nebo na **„Kterýkoli dostupný zaměstnanec“**, aby viděl víc časů. Pak vybere den v měsíčním kalendáři a volný čas, zadá jméno a telefon a klepne na **„Potvrdit rezervaci“**." },
        { img: { ...img("chon-ngay-gio-dat-lich-nail"), alt: "Krok Choose staff se třemi možnostmi: Any available staff, Linh a Mai, a krok data s kalendářem prosince 2026", caption: "Vyberte manikérku, pak den. Volné časy se zobrazí hned pod tím." } },
        { p: "Pokud je den, který zákazník chce, plný, klepne na **„Join the wait list“**. Když někdo zruší, salon hned ví, kdo čeká. Zákazníci také mohou zadat slevový kód a klepnout na **„Apply“**, pokud salon pořádá akci." },
      ],
    },
    {
      id: "manikerky-a-pracovni-doba",
      title: "Manikérky a pracovní doba",
      blocks: [
        { p: "Každá manikérka má fotku, jméno a seznam služeb, které dělá. Manikérka, která dělá jen gel lak, se nezobrazí, když zákazník vybere prodloužení. Pracovní doba každé manikérky určuje volné časy na webu, takže před odesláním odkazu zákazníkům zadejte každý den volna a každou směnu." },
        { p: "Jak přidat manikérky, přiřadit jim služby a nastavit směny, najdete v návodech na [personál](lesson:nhan-vien) a [otevírací dobu](lesson:gio-mo-cua). Stálí zákazníci si často znovu rezervují stejnou manikérku, takže jasná usmívající se fotka každé osoby jim pomůže najít tu pravou hned." },
        { note: "U dlouhých služeb, například svatebních nehtů 3D (150 minut), můžete požadovat **zálohu**, aby si zákazníci nerezervovali a pak nepřišli. Záloha se nastavuje zvlášť u každé služby.", kind: "tip", title: "Záloha u dlouhých služeb" },
      ],
    },
    {
      id: "prodejte-vic-produkty-darkove-poukazy-a-nabidky",
      title: "Prodejte víc: produkty, dárkové poukazy a nabídky",
      blocks: [
        {
          ul: [
            "**Shop**: olejíček na nehtovou kůžičku, krém na ruce, sady pilníků domů. Zákazníci si je objednají na webu a vyzvednou při návštěvě na nehty. Viz návod na [produkty a objednávky](lesson:san-pham-don-hang).",
            "**Dárkové poukazy**: zákazníci je kupují přátelům ke Dni žen, k narozeninám a k lunárnímu Novému roku. Viz návod na [dárkové poukazy pro salony](lesson:the-qua-tang-salon).",
            "**Nabídky**: například sleva 15 % na gel lak na nehty na nohou ve všední dny. Nabídky mají odpočet času a po skončení se samy skryjí.",
            "**Věrnostní karty**: například po 5 návštěvách je 1 gel lak zdarma. Viz návod na [věrnostní karty](lesson:the-tich-diem).",
          ],
        },
        { p: "Všechno z toho už je v šabloně. Pokud váš salon neprodává produkty, skryjte je všechny a stránka Shop z nabídky sama zmizí." },
      ],
    },
  ],
  howTo: {
    title: "Přeměňte šablonu Pearl Nail Studio na web svého salonu",
    lead: "Zvládnete to v telefonu. Zabere to asi 30 minut.",
    supplies: ["Současný ceník vašeho salonu", "5 až 10 fotek skutečných nehtů", "Fotka každé manikérky", "Pracovní doba každé manikérky"],
    steps: [
      { name: "Vytvořte web ze šablony", text: "V knihovně webů vyberte Pearl Nail Studio, klepněte na „Use this template“ a zadejte název salonu." },
      { name: "Upravte úvodní stránku", text: "Klepněte na „Edit website“, přepište úvod s názvem své oblasti a změňte telefon a adresu." },
      { name: "Upravte ceník", text: "V části Služby změňte cenu a délku každé služby a smažte služby, které váš salon nenabízí." },
      { name: "Nahraďte fotky", text: "Nejdřív nahraďte fotky ve skupině Extensions & Nail Art, pak v ostatních skupinách." },
      { name: "Přidejte manikérky a pracovní dobu", text: "Přidejte každou manikérku, přiřaďte jí služby, které dělá, a zadejte její směny a dny volna." },
      { name: "Vyzkoušejte rezervaci", text: "Z jiného telefonu si rezervujte gel lak s nehtovým designem a zkontrolujte, že se termín zobrazí na stránce správy." },
    ],
  },
  faq: [
    { q: "Stojí web pro nehtové studio něco?", a: "Web, online rezervace, obchod i dárkové poukazy jsou zdarma. Nové weby dostanou 30 dní zkušební verze Pro." },
    { q: "Mohou si zákazníci vybrat manikérku?", a: "Ano. Zákazníci klepnou na fotku manikérky nebo zvolí „Kterýkoli dostupný zaměstnanec“, aby viděli víc časů." },
    { q: "Jak si zákazník rezervuje manikúru i pedikúru najednou?", a: "Vybere několik služeb v jedné rezervaci. Web sečte ceny i délky, aby měla manikérka dost času." },
    { q: "Musím používat fotky ze šablony?", a: "Ne. Fotky ze šablony jsou tam jen proto, aby web vypadal dobře od prvního dne. Nahraďte je fotkami vlastní práce, jakmile to půjde." },
    { q: "Co když je cena na webu jiná než cena v salonu?", a: "Zákazníci se na to budou ptát při placení. Pokaždé, když změníte cenu v salonu, změňte ji i v části Služby a web se hned aktualizuje." },
    { q: "Je web dostupný v angličtině pro zahraniční zákazníky?", a: "Ano. Zákazníci klepnou nahoře na tlačítko jazyka a mohou web číst v angličtině nebo finštině." },
  ],
  related: ["web-chon-mau", "web-tinh-nang", "dat-lich-online"],
};

export default article;

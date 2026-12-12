import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi-nhap-can/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "realitni-software-v-mobilu",
  lesson: "web-moi-gioi-nhap-can",
  category: "website",
  title: "Realitní software v mobilu: přidávání nabídek a správa portfolia kanceláře včetně fotek, dokladů, ochranných lhůt, schvalování a hovorů s majiteli",
  metaTitle: "Realitní software v mobilu: přidání a správa nabídek",
  metaDescription:
    "Přidejte nabídku přímo u majitele v telefonu: fotky, GPS, list vlastnictví a smlouva, 3měsíční ochranná lhůta, kontrola duplicit a připomínky k hovorům.",
  keyword: "realitní software",
  keywords: [
    "software pro realitní kanceláře",
    "přidání nabídky nemovitosti v telefonu",
    "evidence nabídek nemovitostí",
    "kontrola duplicitních nabídek",
    "ochrana nabídky pro makléře, který ji přivedl",
    "skrytí telefonu majitele",
  ],
  excerpt: "Makléři přidávají nabídky přímo u majitele doma, vedoucí je schvalují a vyplácejí bonus a systém makléřům připomíná, aby majitelům znovu zavolali, a skrývá nabídky, které dlouho nikdo neověřil.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("nha-pho-4-tang-trong-hem-xe-hoi", 1200, 675),
    alt: "Nově postavený čtyřpodlažní řadový dům u ulice pro auta s dřevěnou a skleněnou fasádou a zelenými rostlinami po obou stranách",
  },
  takeaways: [
    "Makléři přidávají nabídku u majitele doma v telefonu: **nejméně 5 fotek domu**, polohu z GPS, **fotky obou stran listu vlastnictví** a **smlouvu o zprostředkování** podepsanou majitelem.",
    "Makléř, který nabídku přivede, získá na ni **3měsíční ochrannou lhůtu** (lze změnit u každé nabídky) a může si **lhůtu sám prodloužit**.",
    "Systém **označí duplicity**, pokud se shoduje telefon majitele, číslo listu vlastnictví nebo adresa s jinou nabídkou.",
    "Když vedoucí klepne na **„Approve & publish“**, makléř, který nemovitost přivedl, získá **bonus 100 000 VND** za nabídku. Ředitel může částku změnit.",
    "Po **7 dnech** bez hovoru s majitelem se u nabídky zobrazí **„Call again“**. Po **30 dnech** bez hovoru se sama skryje z webu.",
  ],
  intro: [
    "Realitní software spravuje to nejcennější, co realitní kancelář má: portfolio nemovitostí. V mnoha kancelářích je ale rozptýlené po telefonech jednotlivých makléřů: fotky v Zalo, čísla majitelů v kontaktech, staré ceny v Excelu. Když makléř odejde, firma přijde i o tuto nabídku. Správa nabídek v šabloně VaraaAi pro realitní kanceláře drží každou nemovitost na jednom místě, s odpovědnou osobou, s úplnou historií a s připomínkami, když se na nabídku zapomene.",
    "Návod sleduje cestu jedné nemovitosti: od okamžiku, kdy si makléř sedne u majitele doma, přes schválení vedoucím a zveřejnění na webu až po pravidelné ověřování hovory. Snímky obrazovky pocházejí z ukázky [An Cu Realty](/estate/agency/an-cu-realty).",
  ],
  sections: [
    {
      id: "pridejte-novou-nemovitost-primo-u-majitele-doma",
      title: "Přidejte novou nemovitost přímo u majitele doma",
      blocks: [
        { p: "V části „Staff area“ klepněte na záložku **„Add home“**. Nahoře stránka ukazuje bonus za každou schválenou nabídku. Makléř vyplňuje formulář shora dolů:" },
        {
          ul: [
            "**„Listing for“**: Buy nebo Rent. **„Type“**: Townhouse nebo Apartment.",
            "**„Headline“**, například „čtyřpodlažní řadový dům u ulice pro auta“.",
            "**„House no. / floor“, „Street“, „Ward“, „District“**. Klepnutím na **„Use my location“** určíte polohu pomocí GPS přímo na místě.",
            "Plocha, patra, ložnice, koupelny, orientace, šířka průčelí, ulička nebo silnice a doklady.",
          ],
        },
        { img: { ...img("moi-gioi-form-nhap-can"), alt: "Formulář Add a new home s tlačítky Buy nebo Rent a Townhouse nebo Apartment, polem nadpisu, poli adresy a tlačítkem Use my location", caption: "Horní část formuláře pro přidání nemovitosti." } },
        { p: "Spodní část se týká ceny a údajů o majiteli:" },
        {
          ul: [
            "**„Asking price (VND)“** a **„Owner's lowest price“**. Nejnižší cenu vidí jen zaměstnanci. Klienti ji nikdy neuvidí.",
            "**„Fee the owner pays“** (v procentech).",
            "**„Hold (months)“**, ve výchozím nastavení 3.",
            "**„Owner's name“** a **„Owner's phone“**.",
            "**„Description“** nemovitosti.",
          ],
        },
      ],
    },
    {
      id: "fotky-domu-listu-vlastnictvi-a-smlouvy-o-zprostredkovani",
      title: "Fotky domu, listu vlastnictví a smlouvy o zprostředkování",
      blocks: [
        { p: "Na konci formuláře jsou tři tlačítka pro fotky. Každé otevře fotoaparát telefonu, nebo umožní vybrat už pořízené fotky:" },
        {
          table: {
            head: ["Tlačítko", "Co je potřeba", "Kdo to vidí"],
            rows: [
              ["„Take / pick photos“", "Nejméně 5, nejvýše 15 fotek", "Klienti na webu a zaměstnanci"],
              ["„Photograph both sides of the title“", "Až 4 fotky", "Jen makléř, který nabídku přivedl, a vedoucí"],
              ["„Photograph the signed consignment form“", "Až 2 fotky", "Jen makléř, který nabídku přivedl, a vedoucí"],
            ],
          },
        },
        { img: { ...img("moi-gioi-anh-nhap-can"), alt: "Spodní část formuláře pro přidání nemovitosti s požadovanou cenou, nejnižší cenou, provizí, 3měsíční ochrannou lhůtou, údaji o majiteli, popisem a třemi tlačítky pro fotky domu, listu vlastnictví a smlouvy", caption: "Cena, údaje o majiteli a tři tlačítka pro fotky." } },
        { p: "Fotky se před odesláním zmenší, takže projdou i při slabém signálu. Fotky listu vlastnictví a smlouvy o zprostředkování se nikdy nezobrazují na webu pro klienty. Klepněte na **„Send for review“** a nemovitost dostane kód, například AC121, a čeká ve stavu **„Pending“**." },
        { note: "Fotky domu pořizujte za denního světla a zachyťte průčelí, obývací pokoj, kuchyň, ložnice, koupelnu a výhled. Nabídky s dostatkem ostrých fotek se schvalují rychleji a klienti se na ně na webu ptají častěji.", kind: "tip", title: "Dobré fotky se schvalují rychleji" },
      ],
    },
    {
      id: "kontrola-duplicitnich-nabidek",
      title: "Kontrola duplicitních nabídek",
      blocks: [
        { p: "Stává se často, že tutéž nemovitost přivedou dva makléři, a obvykle to vede ke sporům o provizi. Při odeslání systém porovná nemovitost s portfoliem ve třech věcech: **telefon majitele**, **číslo listu vlastnictví** a **adresa**. Telefonní čísla se porovnávají bez ohledu na to, zda jsou zapsaná s mezerami." },
        { p: "Pokud se shoduje s nemovitostí, která už v portfoliu je, nová nabídka dostane upozornění **„May be the same home as AC101. A manager will check when reviewing.“** Vedoucí otevře obě nabídky a před schválením nebo vrácením je porovná. Kancelář by měla pravidlo pro duplicity dohodnout hned na začátku, například že zůstane ta nemovitost, jejíž smlouva o zprostředkování byla podepsána dřív." },
      ],
    },
    {
      id: "schvalovani-nabidek-a-bonus-za-nabidku",
      title: "Schvalování nabídek a bonus za nabídku",
      blocks: [
        { p: "Vedoucí týmů a ředitel vidí záložku **„Review“**. U každé čekající nemovitosti je kód, makléř, který ji přivedl, čas odeslání, nadpis, cena, plocha, čtvrť, doklady a fotky domu zařazené před fotkami listu vlastnictví." },
        { img: { ...img("moi-gioi-duyet-can"), alt: "Záložka Review se dvěma čekajícími nemovitostmi AC118 a AC119, každá s fotkami, cenou, plochou, tlačítkem schválit a zveřejnit s bonusem 100 000 VND a tlačítkem vrátit", caption: "Vedoucí kontroluje nabídku, bonus je vidět přímo na tlačítku." } },
        {
          ul: [
            "**„Approve & publish (+100,000 VND)“**: nemovitost se zveřejní na webu ve stavu **„For sale“** a makléři, který ji přivedl, se zapíše bonus.",
            "**„Return“**: vedoucí napíše důvod, například „chybí fotka kuchyně“. Nemovitost přejde do stavu **„Returned“** a na web se nedostane. Makléř ji přidá znovu s úplnými údaji.",
          ],
        },
        { p: "Bonusy za nabídky se sčítají v záložce **„Commission“**. Ředitel klepne na **„Pay bonus“**, jakmile jsou peníze vyplaceny. Výši bonusu za nabídku nastavuje ředitel v **„Nastavení“**, výchozí je 100 000 VND." },
      ],
    },
    {
      id: "ochranna-lhuta-nabidky-kdo-nemovitost-privede-ziska-podil-za",
      title: "Ochranná lhůta nabídky: kdo nemovitost přivede, získá podíl za přivedení",
      blocks: [
        { p: "Makléř, který nemovitost přivede, ji drží po dobu zadanou při přidání, ve výchozím nastavení 3 měsíce. Pokud se nemovitost během této doby prodá, patří mu podíl **„Brought in“** z provize, bez ohledu na to, kdo prodej uzavře. Stránka nemovitosti v části „Staff area“ ukazuje datum **„Held until“**." },
        { p: "Když se ochranná lhůta blíží ke konci, makléř klepne na **„Extend hold“** a zvolí počet měsíců. Pokud vyprší bez prodloužení, u nemovitosti se zobrazí **„Hold expired“**, aby to vedoucí věděli a mohli ji svěřit někomu jinému. Výchozí ochrannou lhůtu pro nové nabídky mění ředitel v **„Nastavení“**." },
      ],
    },
    {
      id: "portfolio-hovory-s-majiteli-a-pripominky-k-opakovanemu-hovor",
      title: "Portfolio, hovory s majiteli a připomínky k opakovanému hovoru",
      blocks: [
        { p: "Záložka **„Stock“** má pole pro hledání podle kódu, ulice a čtvrti a dva filtry, **„All“** a **„Mine“**. U každé nemovitosti je stav, kód, cena, čtvrť, makléř, který ji přivedl, poslední hovor s majitelem a majitel." },
        { img: { ...img("moi-gioi-kho-hang"), alt: "Seznam portfolia s polem hledání, filtry All a Mine, třemi nemovitostmi ve stavu For sale nebo Pending a částečně skrytým číslem majitele", caption: "Ostatní makléři vidí číslo majitele částečně skryté." } },
        { p: "**Číslo majitele je částečně skryté** makléřům, kteří nemovitost nepřivedli, například 0123 ••• 120. Klepnou na **„Call owner“**: systém zaznamená, kdo volal a kdy, a pak otevře hovor. Makléř, který nemovitost přivedl, a vedoucí vidí celé číslo spolu s nejnižší cenou, provizí, číslem listu vlastnictví, fotkami listu vlastnictví a smlouvou o zprostředkování." },
        { img: { ...img("moi-gioi-goi-chu-nha"), alt: "Sekce pro zaměstnance na stránce nabídky AC101 s makléřem, který ji přivedl, datem ochranné lhůty, posledním hovorem s majitelem, nejnižší cenou a tlačítky Call owner, Change price a Extend hold", caption: "Sekce pro zaměstnance na stránce jedné nemovitosti." } },
        { note: "Když se hovor otevře, telefon makléře stále ukazuje číslo majitele. Aby bylo číslo skryté úplně, potřebujete navíc službu virtuální telefonní linky. Tlačítko pro volání dnes říká, kdo majitele kontaktoval a kdy.", kind: "warn", title: "Částečně skryté není úplně skryté" },
        { p: "Po každém hovoru klepněte na **„Called, still for sale“**, **„Change price“**, přidejte **poznámku po hovoru** nebo **„Change status“** (Negotiating, Deposit paid, Sold, Paused). Všechno se zapisuje do **„History“** nemovitosti." },
        { p: "Pokud majiteli **7 dní** nikdo nezavolal, nemovitost se objeví v části **„Owners to call again“** v záložce **„Today“** makléře, který ji přivedl. Pokud nikdo nezavolá **30 dní**, nemovitost přejde do stavu **„Needs check“** a sama se skryje z webu, aby klienti nevolali kvůli nemovitosti, která už je prodaná. Zavolejte majiteli znovu a klepněte na „Called, still for sale“ a nemovitost se na webu zase zobrazí." },
        { img: { ...img("moi-gioi-viec-hom-nay"), alt: "Záložka Today makléře se 104 miliony VND provize tento měsíc, jedním novým zájemcem čekajícím na hovor a nabídkou AC106, která po 9 dnech potřebuje hovor s majitelem", caption: "Záložka Today shromažďuje zájemce čekající na hovor a majitele, kterým je třeba znovu zavolat." } },
      ],
    },
  ],
  howTo: {
    title: "Realitní software v praxi: jedna nemovitost od přidání až po zveřejnění na webu",
    supplies: ["Telefon s fotoaparátem a GPS", "List vlastnictví a smlouva o zprostředkování podepsaná majitelem"],
    steps: [
      { name: "Otevřete „Add home“", text: "V části Staff area klepněte na záložku Add home." },
      { name: "Vyplňte údaje o nemovitosti", text: "Zvolte Buy nebo Rent, typ, nadpis a adresu, klepněte na Use my location a pak vyplňte plochu a počet místností." },
      { name: "Vyplňte cenu a majitele", text: "Požadovanou cenu, nejnižší cenu, provizi, ochrannou lhůtu a jméno a číslo majitele." },
      { name: "Pořiďte fotky", text: "Nejméně 5 fotek domu, obě strany listu vlastnictví a smlouvu o zprostředkování." },
      { name: "Odešlete ke kontrole", text: "Klepněte na Send for review. Nemovitost dostane kód a čeká na vedoucího." },
      { name: "Vedoucí ji schválí", text: "Vedoucí týmu nebo ředitel klepne na Approve & publish. Nemovitost se zveřejní a makléř, který ji přivedl, získá bonus." },
    ],
  },
  faq: [
    { q: "Mohou klienti vidět fotky listu vlastnictví?", a: "Ne. Fotky listu vlastnictví, smlouvu o zprostředkování, nejnižší cenu a číslo majitele vidí jen makléř, který nemovitost přivedl, a vedoucí." },
    { q: "Co se stane, když dva makléři přidají stejnou nemovitost?", a: "Systém ji označí jako možnou duplicitu podle čísla majitele, čísla listu vlastnictví nebo adresy. Vedoucí se na ni podívá a rozhodne při kontrole." },
    { q: "Kdo může změnit cenu nemovitosti?", a: "Makléř, který ji přivedl, a vedoucí. Každá změna ceny se zapíše do historie nemovitosti." },
    { q: "Je nemovitost, která se sama skryje, ztracená?", a: "Ne. Je jen skrytá z webu pro klienty. Zavolejte majiteli znovu, klepněte na „Called, still for sale“ a zobrazí se znovu." },
    { q: "Mohu v realitním softwaru přidat nemovitost bez signálu?", a: "Při klepnutí na Send for review potřebujete připojení. Fotky se zmenšují, takže se odešlou rychle i při slabém signálu." },
    { q: "Kde změním počet dní, po kterých se nemovitost skryje?", a: "Ředitel otevře Settings a pole „Hide a listing if the owner wasn't called for (days)“." },
  ],
  related: ["web-moi-gioi", "web-moi-gioi-hoa-hong"],
};

export default article;

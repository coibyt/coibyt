import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-moi-gioi/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "web-pro-realitni-kancelar",
  lesson: "web-moi-gioi",
  category: "website",
  title: "Web pro realitní kancelář: stránky pro kupující, evidence nabídek, rozdělování zájemců a provize v jednom systému",
  metaTitle: "Web pro realitní kancelář zdarma s evidencí nabídek",
  metaDescription:
    "Šablona webu pro realitní kancelář od VaraaAi: klienti hledají domy a rezervují prohlídky, zaměstnanci přidávají nabídky, rozdělují zájemce a sledují provize.",
  keyword: "web pro realitní kancelář",
  keywords: [
    "webové stránky pro makléře",
    "web s nabídkami domů a bytů",
    "správa realitních nabídek",
    "rozdělování zájemců mezi makléře",
    "sledování provizí makléřů",
    "realitní web zdarma",
  ],
  excerpt: "Jeden web pro lidi, kteří chtějí koupit nebo si pronajmout, a jedno pracovní prostředí pro ředitele, vedoucí týmů a obchodní zástupce. Návod popisuje obě strany a jak si nastavit vlastní firmu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("chuyen-vien-moi-gioi-dan-khach-xem-can-ho", 1200, 675),
    alt: "Realitní makléř provádí mladý pár bytem s velkými skleněnými okny s výhledem na město",
  },
  takeaways: [
    "Web pro realitní kancelář má **dvě strany**: stránky, kde klienti hledají domov, a **„Staff area“** pro správu nabídek, zájemců a peněz.",
    "Klienti filtrují podle **koupě nebo pronájmu, typu nemovitosti, čtvrti, ceny a počtu ložnic**, prohlížejí si fotky a údaje, spočítají si hypotéku a zanechají číslo pro **rezervaci prohlídky**.",
    "Přesné číslo domu se **nikdy nezobrazuje veřejně**. Klienti vidí jen oblast, dokud si nerezervují prohlídku.",
    "Existují tři role: **„Director“ (ředitel), „Team leader“ (vedoucí týmu) a „Sales agent“ (obchodní zástupce)**. Každá vidí a dělá něco jiného.",
    "Ukázka **An Cu Realty** má 20 vzorových domů a můžete si vyzkoušet každou roli bez registrace.",
  ],
  intro: [
    "Web pro realitní kancelář bývá často jen místem, kde se zveřejňují nabídky. Evidence nemovitostí leží v Excelu, zájemci v Zalo každého makléře a provize se na konci měsíce počítají ručně. Šablona VaraaAi pro realitní kanceláře dává všechno na jedno místo: klienti si prohlížejí nemovitosti na webu a zaměstnanci v telefonu přidávají nabídky, volají majitelům, vyřizují zájemce a kontrolují své provize.",
    "Návod ukazuje celý systém na ukázce An Cu Realty, vymyšlené realitní kanceláři v Ho Či Minově Městě. Dva další návody jdou do hloubky: [přidávání nabídek a správa portfolia](lesson:web-moi-gioi-nhap-can) a [rozdělování zájemců a provize](lesson:web-moi-gioi-hoa-hong).",
  ],
  sections: [
    {
      id: "prohlednete-si-ukazku-an-cu-realty",
      title: "Prohlédněte si ukázku An Cu Realty",
      blocks: [
        { p: "Otevřete stránku [Website](/website), skupinu **„Services & Education“** a vyberte **„Real Estate Agencies“**. Karta šablony An Cu Realty má tři tlačítka: **„View site“** otevře stránky pro klienty, **„Try the back office“** otevře „Staff area“ a **„Use this template“** vytvoří vaši vlastní firmu." },
        { img: { ...img("the-mau-moi-gioi"), alt: "Karta šablony An Cu Realty v knihovně šablon webu s obrázkem úvodní stránky a tlačítky pro zobrazení webu, vyzkoušení správy a použití šablony", caption: "Karta šablony realitní kanceláře v knihovně šablon." } },
        { p: "Ukázku můžete otevřít i přímo na adrese [varaaai.com/estate/agency/an-cu-realty](/estate/agency/an-cu-realty). Žlutý pruh nahoře připomíná, že jde o ukázkový web: jména a telefonní čísla nejsou skutečná a data se obnovují každých 6 hodin. Klidně vyzkoušejte každé tlačítko." },
      ],
    },
    {
      id: "strana-klienta-hledani-radovych-domu-a-bytu",
      title: "Strana klienta: hledání řadových domů a bytů",
      blocks: [
        { p: "Úvodní stránka se otevře velkou fotkou, nadpisem firmy a vyhledávacím polem. Klienti zvolí **„Buy“** nebo **„Rent“** a pak filtrují podle:" },
        {
          ul: [
            "**„Type“**: řadový dům, nebo byt.",
            "**„District“**: čtvrti, ve kterých má firma nabídky.",
            "**„Price“**: rozmezí prodejní ceny nebo měsíčního nájmu.",
            "**„Bedrooms“**: počet ložnic.",
          ],
        },
        { img: { ...img("web-moi-gioi-trang-chu"), alt: "Úvodní stránka realitního webu An Cu Realty s fotkou města, nadpisem o řadových domech a bytech s ověřenými doklady a vyhledávacím polem Buy nebo Rent", caption: "Vyhledávací pole je hned nahoře na úvodní stránce." } },
        { p: "Po klepnutí na **„Search“** klienti uvidí seznam vyhovujících nemovitostí. Každá karta má fotku, cenu, stav, například **„For sale“**, typ, čtvrť, kód nabídky, plochu a počet ložnic, koupelen a pater. Pod vyhledávacím polem jsou **„Featured homes“**, **„Just listed“** a důvody, proč kupovat přes firmu." },
        { img: { ...img("web-moi-gioi-tim-can"), alt: "Výsledky vyhledávání se 2 vyhovujícími nemovitostmi, každá s fotkou řadového domu, cenou 9,8 a 23,5 mld VND, kódem nabídky, plochou a počtem místností", caption: "Výsledky vyhledávání: fotka, cena, kód nabídky a hlavní údaje." } },
      ],
    },
    {
      id: "stranka-kazde-nemovitosti-fotky-udaje-kalkulacka-hypoteky-a",
      title: "Stránka každé nemovitosti: fotky, údaje, kalkulačka hypotéky a rezervace prohlídky",
      blocks: [
        { p: "Když klienti klepnou na nemovitost, uvidí fotky, které lze listovat, kód nabídky, nadpis, ulici a čtvrť, cenu a pak tabulku údajů: plocha, patra, ložnice, koupelny, orientace, šířka průčelí, ulička nebo silnice a **doklady** (vlastní „růžová kniha“, společný doklad, kupní smlouva, zastaveno)." },
        { img: { ...img("web-moi-gioi-chi-tiet-can"), alt: "Detail nabídky AC101, čtyřpodlažního řadového domu u ulice pro auta, s fotkami, cenou 9,8 mld VND, 72 metry čtverečními a tlačítky „Call now“ a „Book a viewing“", caption: "Stránka jedné nemovitosti: fotky, cena, údaje a dvě tlačítka, která zůstávají dole na obrazovce." } },
        { p: "Přesné číslo domu se nezobrazuje. Klienti vidí jen ulici, obvod, čtvrť a mapu okolí. Klienti tak nemohou jít rovnou k majiteli a obejít firmu." },
        { p: "Níže je **kalkulačka hypotéky**: klienti posuvníkem nastaví procento úvěru, počet let a úrokovou sazbu a uvidí první měsíční splátku. Dole na stránce je formulář **„Book a viewing“**: klienti zanechají jméno a telefon a žádost jde rovnou zástupci spolu s kódem nemovitosti, kterou si prohlíželi." },
        { img: { ...img("web-moi-gioi-hen-xem-nha"), alt: "Kalkulačka hypotéky s první měsíční splátkou asi 82,9 milionu VND a formulář Book a viewing s poli pro jméno, telefon a požadavky a tlačítkem odeslání", caption: "Kalkulačka hypotéky a formulář pro rezervaci prohlídky." } },
        { note: "Tlačítko **„Call now“** volá horkou linku firmy, ne číslo majitele. Každý klient prochází přes firmu.", kind: "info" },
      ],
    },
    {
      id: "staff-area-a-tri-role",
      title: "„Staff area“ a tři role",
      blocks: [
        { p: "Dole na úvodní stránce je odkaz **„Staff area“**. V ukázce si vyberete jednu ze šesti osob a uvidíte systém z jejího pohledu. V reálné firmě se každý zaměstnanec přihlašuje vlastním účtem VaraaAi." },
        { img: { ...img("web-moi-gioi-chon-vai-tro"), alt: "Obrazovka Try as se seznamem: ředitel Tran Minh Quan, vedoucí týmu Le Thu Ha a čtyři obchodní zástupci, kteří buď přivádějí nabídky, nebo prodávají kupujícím", caption: "Ukázka: vyberte osobu a vyzkoušejte její roli." } },
        {
          table: {
            head: ["Role", "Co může dělat"],
            rows: [
              ["„Director“ (ředitel)", "Schvalovat nabídky, uzavírat obchody, vyplácet provize, měnit rozdělení a bonusy, přidávat zaměstnance nebo je deaktivovat"],
              ["„Team leader“ (vedoucí týmu)", "Schvalovat nové nabídky, přeřazovat zájemce, vidět celé portfolio týmu"],
              ["„Sales agent“ (obchodní zástupce)", "Přidávat nové nabídky, volat majitelům, vyřizovat přidělené zájemce, vidět vlastní provizi"],
            ],
          },
        },
        { p: "„Staff area“ má tyto záložky: **„Today“** (co je třeba udělat hned), **„Stock“**, **„Add home“**, **„Review“** (pro vedoucí), **„Leads“**, **„Commission“** a **„Nastavení“** (pro ředitele)." },
      ],
    },
    {
      id: "vytvorte-web-realitni-kancelare-pro-svou-firmu",
      title: "Vytvořte web realitní kanceláře pro svou firmu",
      blocks: [
        {
          ol: [
            "Přihlaste se nebo si vytvořte účet VaraaAi.",
            "V knihovně šablon webu klepněte na kartě An Cu Realty na **„Use this template“**.",
            "Zadejte **„Firm / office name“**, **„Hotline“** a **„City“** a klepněte na **„Create site“**.",
            "Ocitnete se v části „Staff area“ jako **„Director“**. Web pro klienty už má vlastní adresu podle názvu vaší firmy.",
            "Otevřete **„Nastavení“**, přidejte zaměstnance a pošlete jim pozvánkový odkaz přes Zalo. Jak na to, najdete v návodu na [rozdělování zájemců a provize](lesson:web-moi-gioi-hoa-hong).",
            "Vaši zaměstnanci začnou [přidávat své první nabídky](lesson:web-moi-gioi-nhap-can) přímo v telefonech.",
          ],
        },
        { p: "Web je zdarma. Nové firmy dostanou 30 dní zkušební verze Pro a nahoře v „Staff area“ je vidět, kolik dní zbývá. Každý účet může vytvořit jednu firmu." },
        { note: "Než pošlete odkaz na web klientům, přidejte pár skutečných nemovitostí a schvalte je. Prázdný web klienty připraví o důvěru.", kind: "tip", title: "Mějte nabídky, než začnete inzerovat" },
      ],
    },
  ],
  howTo: {
    title: "Vyzkoušejte celý systém na ukázce za 10 minut",
    steps: [
      { name: "Otevřete stranu klienta", text: "Přejděte na varaaai.com/estate/agency/an-cu-realty, zvolte Buy a Townhouse a klepněte na Search." },
      { name: "Rezervujte prohlídku jedné nemovitosti", text: "Otevřete nabídku AC101, sjeďte k formuláři Book a viewing a zadejte zkušební jméno a telefon." },
      { name: "Vstupte do „Staff area“", text: "Klepněte dole na stránce na Staff area a vyberte Sales agent." },
      { name: "Najděte zájemce, kterého jste právě zanechali", text: "V záložce Today nebo Leads je žádost, kterou jste právě odeslali, už přidělená zástupci." },
      { name: "Přepněte na Director", text: "Klepněte na Switch role, vyberte Director a prohlédněte si záložky Commission a Settings." },
    ],
  },
  faq: [
    { q: "Stojí web pro realitní kancelář něco?", a: "Web je zdarma. Nové firmy dostanou 30 dní zkušební verze Pro." },
    { q: "Mohou klienti vidět telefon majitele?", a: "Ne. Klienti vidí jen horkou linku firmy a oblast nemovitosti, ne přesné číslo domu ani číslo majitele." },
    { q: "Mohu nabízet nemovitosti k pronájmu?", a: "Ano. Každá nabídka je nastavena na Buy nebo Rent. Nemovitosti k pronájmu ukazují měsíční nájem." },
    { q: "Kolik zaměstnanců může firma mít?", a: "Ředitel může přidat tolik zaměstnanců, kolik je třeba, a zařadit je do týmů s vedoucím týmu." },
    { q: "Mohou jiní lidé vidět data ukázky?", a: "Ukázka je sdílená vymyšlená firma. Může ji vyzkoušet kdokoli a data se po 6 hodinách obnoví. Firma, kterou vytvoříte, je jen vaše." },
    { q: "Je web dostupný ve třech jazycích?", a: "Ano. Klienti i zaměstnanci přepínají mezi vietnamštinou, angličtinou a finštinou tlačítkem nahoře." },
  ],
  related: ["web-moi-gioi-nhap-can", "web-moi-gioi-hoa-hong", "web-chon-mau"],
};

export default article;

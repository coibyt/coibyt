import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string, w = 720, h = 1440) => ({ src: `/wiki/web-du-an/${name}.webp`, w, h });

const article: WikiArticle = {
  locale: "cs",
  slug: "software-pro-prodej-developerskych-projektu",
  lesson: "web-du-an",
  category: "website",
  title: "Software pro prodej developerských projektů: živý hlavní plán, blokace jednotek, schvalování záloh a LED obrazovka pro den zahájení prodeje",
  metaTitle: "Software pro prodej developerských projektů, živý plán",
  metaDescription:
    "Jak funguje portál VaraaAi Estate: živý hlavní plán, kalkulačka ceny, časované blokace jednotek, zálohy přes VietQR, schválení účetní a LED obrazovka.",
  keyword: "software pro prodej developerských projektů",
  keywords: [
    "online hlavní plán pro developery",
    "software pro rezervaci jednotek",
    "evidence nabídky při zahájení prodeje nemovitostí",
    "LED obrazovka při zahájení prodeje nemovitostí",
    "kalkulačka ceny pozemku",
  ],
  excerpt: "Průvodce ukázkovým projektem Marlowe Riverside: barvy jednotek podle stavu, filtry, kalkulačka slevy a plateb, časované blokace, zálohy přes VietQR, schválení účetní, rezervační list a LED obrazovka.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    ...img("gio-hang-du-an-bat-dong-san-truc-tuyen", 1200, 675),
    alt: "Přehled jednotek Marlowe Riverside na počítači s lištou rolí, filtry a hlavním plánem se zelenými, žlutými, červenými a šedými jednotkami",
  },
  takeaways: [
    "Každá jednotka má barvu: zelená **„Available“**, žlutá **„On hold“**, oranžová **„Deposit pending“**, červená **„Sold“**, šedá **„Not released“**. Všichni vidí stejná data.",
    "Klepnutím na jednotku zobrazíte její velikost, cenu, **„Price calculator“** se slevami, zálohu a **„Payment schedule“**.",
    "Čtyři role: **„Buyer“** (kupující), **„Sales agent“** (obchodní zástupce), **„Accountant“** (účetní), **„Developer“**. Kupující nikdy nevidí, kdo jednotku koupil.",
    "Zástupci blokují jednotky s odpočtem času. Pokud do stanovené doby nepřijde doklad o platbě, jednotka se sama vrátí do prodeje. Pokud klepnou dva zástupci současně, uspěje jen jeden.",
    "Účetní zkontroluje doklad a klepne na **„Confirm deposit received“**. Jednotka zčervená na všech obrazovkách včetně LED obrazovky v sále.",
  ],
  intro: [
    "Software pro prodej developerských projektů nahradí tabulku sdílenou v chatových skupinách, ve které mnoho developerů v den zahájení prodeje stále vede evidenci jednotek. Zástupci volají, zda je jednotka volná, účetní ručně kontroluje bankovní výpisy a občas dva zástupci uzavřou tutéž jednotku. Software dá všechno na jeden živý hlavní plán: během několika sekund všichni vidí, které jednotky jsou volné, blokované nebo prodané.",
    "Návod používá Marlowe Riverside, ukázkový projekt v [VaraaAi Estate](/estate). Je smyšlený a jeho data se obnovují každých 6 hodin, takže si vyzkoušejte všechny role. Ceny v ukázce jsou ve vietnamských dongech (VND), použijte vlastní. Jak nastavit vlastní projekt, najdete v návodu [nastavení projektu, jednotek a týmu](lesson:web-du-an-quan-ly). Pokud jste realitní kancelář a prodáváte pro více majitelů, přečtěte si [návod na web realitní kanceláře](lesson:web-moi-gioi).",
  ],
  sections: [
    {
      id: "software-pro-prodej-developerskych-projektu-v-praxi-ukazkovy",
      title: "Software pro prodej developerských projektů v praxi: ukázkový projekt Marlowe Riverside",
      blocks: [
        { p: "Otevřete stránku VaraaAi Estate a klepněte na **„See the Marlowe Riverside sample“**, nebo přejděte na varaaai.com/estate/marlowe-riverside. Stránka projektu má úvodní vizualizaci, název, slogan, tlačítka **„See the inventory“** a **„LED screen“** a klíčové údaje: 86 hektarů, 304 jednotek, 3 zóny, předání ve 4. čtvrtletí 2027, developer Marlowe Land." },
        { img: { ...img("trang-du-an-marlowe-riverside-dien-thoai"), alt: "Stránka projektu Marlowe Riverside v telefonu, vietnamská verze, s úvodní vizualizací, štítkem ukázkového projektu a tlačítky pro přehled jednotek a LED obrazovku", caption: "Stránka ukázkového projektu v telefonu." } },
        {
          table: {
            head: ["Zóna", "Typ", "Velikost", "Blokační záloha"],
            rows: [
              ["The Oakwood", "Vila se zahradou", "240 až 280 m²", "500 milionů VND"],
              ["Willow Park", "Řadový dům", "120 až 160 m²", "200 milionů VND"],
              ["Harbor Lane", "Obchodní dům s bydlením (shophouse)", "154 až 198 m²", "300 milionů VND"],
            ],
          },
        },
        { p: "Harbor Lane je **„Not released“**: celá zóna je šedá a šrafovaná a nikdo nemůže blokovat jednotku, dokud ji developer neotevře. Tak funguje postupné zahájení prodeje." },
      ],
    },
    {
      id: "hlavni-plan-a-pet-stavu-jednotek",
      title: "Hlavní plán a pět stavů jednotek",
      blocks: [
        { p: "Klepnutím na **„See the inventory“** se přesunete na **„Live master plan“**. Nad ním je legenda s počtem jednotek v jednotlivých stavech:" },
        {
          table: {
            head: ["Barva", "Stav", "Význam"],
            rows: [
              ["Zelená", "„Available“", "Lze ji hned blokovat"],
              ["Žlutá", "„On hold“", "Zástupce ji blokuje, časovač běží"],
              ["Oranžová", "„Deposit pending“", "Doklad je nahraný, čeká se na účetní"],
              ["Červená", "„Sold“", "Účetní potvrdila zálohu"],
              ["Šedá", "„Not released“", "Zadržená, nebo zóna není otevřená"],
            ],
          },
        },
        { img: { ...img("so-do-phan-lo-mau-trang-thai"), alt: "Hlavní plán v telefonu, vietnamská verze, s legendou: 102 volných, 8 blokovaných, 2 čekající, 68 prodaných, 124 neuvolněných, a filtry", caption: "Legenda, filtry a plán." } },
        { p: "Plán funguje jako mapa: dvěma prsty ho přiblížíte, tažením posunete, nebo použijete **„Zoom in“**, **„Zoom out“** a **„Fit“**. Po přiblížení se na jednotkách objeví jejich kódy. Stránka sama obnovuje stavy každých několik sekund." },
        { h3: "Filtry" },
        {
          ul: [
            "**„Available only“** zeslabí všechny jednotky, které nemůžete prodat.",
            "**„All zones“** umožní vybrat jednu zónu.",
            "**„Price“**: pod 5 mld, 5 až 8 mld, 8 až 12 mld, nad 12 mld VND.",
            "**„Area“**: pod 130 m², 130 až 200 m², nad 200 m².",
            "**„Facing“**: sever nebo jih.",
          ],
        },
        { p: "Při filtrování lišta ukazuje, kolik **jednotek vyhovuje**. Když kupující řekne „mám 5 miliard a chci orientaci na jih“, odpověď ukážou dvě klepnutí." },
      ],
    },
    {
      id: "detail-jednotky-a-kalkulacka-ceny",
      title: "Detail jednotky a kalkulačka ceny",
      blocks: [
        { p: "Klepněte na jednotku a v telefonu vyjede panel. Ukazuje zónu, typ, kód jednotky, stav, štítek **„Corner lot“**, pokud jde o rohovou jednotku, dále plochu, šířku průčelí a orientaci, **„List price“** a **„Unit price“** za m²." },
        { p: "**„Price calculator“** má dvě políčka: **„Pay 95% up front“** (v ukázce sleva 8 %) a **„Buying 2 or more lots“** (sleva 2 %). Zaškrtněte jedno a **„Price after discount“** i splátkový kalendář se hned přepočítají." },
        { img: { ...img("bang-tinh-gia-chiet-khau-lich-thanh-toan"), alt: "Kalkulačka ceny pro řadový dům za 3,86 miliardy VND se dvěma políčky slev, zálohou 200 milionů a pětikolovým splátkovým kalendářem", caption: "Kalkulačka ceny pro řadový dům." } },
        { p: "Příklad: řadový dům o ploše 120 m² za 3,86 miliardy VND, bez slevy. **„Holding deposit“** je 200 milionů. 1. splátka je 30 % patnáct dní po podpisu, po odečtení zálohy (958 milionů). Pak 20 % po 90 dnech, 20 % po 180 dnech, 25 % po 360 dnech a posledních 5 % s listem vlastnictví. S **„Pay 95% up front“** jsou jen dvě splátky: 95 % po 15 dnech a 5 % s listem vlastnictví." },
        { note: "Kupující vidí ceníkové ceny, kalkulačku a stavy. Jména a telefonní čísla lidí, kteří jednotky blokují nebo kupují, jim nikdy nejsou zobrazena. V seznamu aktivit vidí kupující jen „A buyer“.", kind: "info", title: "Co vidí kupující" },
      ],
    },
    {
      id: "ctyri-role",
      title: "Čtyři role",
      blocks: [
        { p: "V ukázce můžete role přepínat lištou **„You're viewing as“**. V reálném projektu se role odvozuje od účtu: návštěvníci jsou kupující, zástupci a účetní se připojují přes pozvánkový odkaz." },
        {
          table: {
            head: ["Role", "Vidí", "Může"],
            rows: [
              ["„Buyer“ (kupující)", "Ceníkové ceny a stavy", "Filtrovat, prohlížet jednotky, používat kalkulačku, volat na linku projektu nebo psát na Zalo"],
              ["„Sales agent“ (obchodní zástupce)", "Jména kupujících ve vlastních obchodech", "Blokovat, nahrávat doklady, rušit blokace, tisknout rezervační list"],
              ["„Accountant“ (účetní)", "Každý obchod a každý doklad", "Potvrzovat nebo vracet zálohy, rušit blokace, tisknout rezervační listy"],
              ["„Developer“", "Všechno", "Otevírat nebo zavírat zóny, zadržovat jednotky, upravovat ceny a také všechny úkony účetní"],
            ],
          },
        },
        { p: "Zástupci mají seznam **„My deals“** se svými blokacemi a časovači. Účetní a developer mají **„Deposits to check“**. Všichni vidí **„Latest activity“** s časy." },
      ],
    },
    {
      id: "blokace-jednotky-odpocet-a-automaticke-uvolneni",
      title: "Blokace jednotky: odpočet a automatické uvolnění",
      blocks: [
        { p: "Zástupce klepne na zelenou jednotku a vyplní údaje o kupujícím: **„Buyer's full name“**, **„Phone number“**, **„ID card number (optional)“**, **„Address (optional)“**. Poté, co se zeptá kupujícího, zaškrtne souhlas se zpracováním osobních údajů. Dokud není zaškrtnutý, je **„Hold this lot“** šedé a nelze na něj klepnout." },
        { img: { ...img("sales-giu-cho-lo-nhap-thong-tin-khach"), alt: "Formulář blokace pro obchodního zástupce, vietnamská verze, s poli pro jméno, telefon, doklad a adresu, políčkem souhlasu a tlačítkem blokace", caption: "Údaje o kupujícím a souhlas před blokací." } },
        { p: "Po blokaci jednotka zežloutne a spustí se časovač: v ukázce 15 minut, ve vašem projektu podle vašeho nastavení. Pokud do té doby nepřijde doklad o platbě, jednotka se vrátí do prodeje. Když zbývají méně než 2 minuty, časovač zčervená." },
        {
          ul: [
            "**Dvě klepnutí ve stejné vteřině**: uspěje jen jedno. Druhý zástupce uvidí „Sorry, someone held this lot just before you.“",
            "**Stejný kupující dvakrát**: pokud už jiný zástupce zaregistroval stejný telefon nebo číslo dokladu, blokace se zamítne a jiný zástupce je jmenován. Žádné pozdější spory o provizi.",
            "**Limit**: zástupce může současně blokovat nejvýše 3 jednotky.",
            "**Zavřená zóna**: žádné blokace.",
          ],
        },
        { note: "Ukázka jasně uvádí, že jde o zkušební data. Při zkoušení nezadávejte skutečná jména ani čísla kupujících.", kind: "warn", title: "Vyzkoušení ukázky" },
      ],
    },
    {
      id: "zaplaceni-zalohy-pres-vietqr",
      title: "Zaplacení zálohy přes VietQR",
      blocks: [
        { p: "U blokované jednotky vidí zástupce **„Transfer the deposit“**. Kód VietQR už obsahuje částku zálohy a poznámku s kódem jednotky a telefonem kupujícího. Naskenovat ho lze v jakékoli vietnamské bankovní aplikaci." },
        { img: { ...img("ma-vietqr-chuyen-khoan-tien-coc"), alt: "Pole pro převod zálohy, vietnamská verze, s kódem VietQR označeným DEMO, 500 000 000 VND, Vietcombank a tlačítkem pro nahrání dokladu", caption: "Kód VietQR obsahuje částku a poznámku." } },
        { p: "Jakmile kupující zaplatí, zástupce klepne na **„Upload the transfer receipt“** a vybere fotku. Jednotka zoranžoví, **„Deposit pending“**, a časovač se zastaví. Sama se už neuvolní." },
        { note: "Kód QR v ukázce patří k účtu DEMO. Neposílejte skutečné peníze. V reálném projektu jdou peníze přímo na bankovní účet developera, VaraaAi je nikdy nedrží.", kind: "warn" },
      ],
    },
    {
      id: "schvaleni-ucetni-a-rezervacni-list",
      title: "Schválení účetní a rezervační list",
      blocks: [
        { p: "Účetní otevře **„Deposits to check“**, klepne na jednotku a uvidí doklad se zástupcem, kupujícím a telefonem. Po kontrole bankovního výpisu:" },
        {
          ul: [
            "**„Confirm deposit received“**: jednotka zčervená, **„Sold“**, na všech obrazovkách.",
            "**„Money not in yet, return“**: jednotka se vrátí do žluté s novou blokací, aby kupující mohl zaplatit znovu.",
            "**„Cancel hold“**: jednotka je znovu volná a údaje kupujícího se z ní odstraní.",
          ],
        },
        { img: { ...img("ke-toan-duyet-bien-lai-coc"), alt: "Pohled účetní, vietnamská verze, s ukázkovým dokladem na 200 000 000 VND, tlačítky potvrzení a vrácení a tlačítkem rezervačního listu", caption: "Účetní zkontroluje doklad a schválí ho." } },
        { p: "U blokovaných, čekajících nebo prodaných jednotek může **„Reservation slip (PDF)“** otevřít zástupce daného obchodu, účetní a developer. Obsahuje kupujícího, jednotku, velikost, orientaci, ceníkovou cenu, zálohu, zástupce, splátkový kalendář podle ceníkové ceny, tři podmínky a tři řádky pro podpisy. **„Print / Save PDF“** list vytiskne nebo uloží do souboru." },
        { img: { ...img("phieu-dat-cho-pdf"), alt: "Rezervační list pro jednotku WP-C27 ve Willow Park, vietnamská verze, s údaji o kupujícím, plochou 120 m², ceníkovou cenou a tlačítkem tisku", caption: "List připravený k podpisu u stolu." } },
      ],
    },
    {
      id: "led-obrazovka-pro-akce-pri-zahajeni-prodeje",
      title: "LED obrazovka pro akce při zahájení prodeje",
      blocks: [
        { p: "Tlačítko **„LED screen“** otevře stránku pro velkou obrazovku v sále: hlavní plán, počty **„Sold“**, **„Available“** a **„On hold“**, lištu s podílem prodaných jednotek a poslední prodeje. **„Full screen“** skryje lišty prohlížeče." },
        { img: { ...img("man-hinh-led-le-mo-ban", 1200, 675), alt: "LED obrazovka pro zahájení prodeje Marlowe Riverside s hlavním plánem, 68 prodanými, 102 volnými, 10 blokovanými a 22 procenty prodaných", caption: "LED obrazovka se aktualizuje, jak se jednotky prodávají." } },
        { p: "Pokaždé, když účetní potvrdí jednotku, obrazovka krátce oslaví prodej nápisem **„Congratulations“** a kódem jednotky. Jména kupujících jsou zkrácená, například „Anh N.“, takže davu se nezobrazí celé jméno." },
      ],
    },
    {
      id: "osobni-udaje-kupujicich",
      title: "Osobní údaje kupujících",
      blocks: [
        { p: "Údaje kupujícího se uloží, až když zástupce zaškrtne souhlas, takže ho kupujícímu nejdřív přečtěte. Každý zástupce vidí jen své kupující, účetní a developer vidí všechny. Když blokace skončí nebo se zruší, jméno, telefon, doklad i adresa kupujícího se z jednotky odstraní." },
      ],
    },
  ],
  howTo: {
    title: "Vyzkoušejte celý obchod v ukázkovém projektu",
    lead: "Asi 10 minut, bez přihlášení.",
    supplies: ["Telefon nebo počítač", "Vymyšlené jméno a telefonní číslo"],
    steps: [
      { name: "Otevřete ukázku", text: "Otevřete VaraaAi Estate, klepněte na „See the Marlowe Riverside sample“ a pak na „See the inventory“." },
      { name: "Filtrujte", text: "Klepněte na „Available only“, vyberte Willow Park a cenové pásmo." },
      { name: "Spočítejte cenu", text: "Klepněte na zelenou jednotku a zaškrtněte „Pay 95% up front“, abyste viděli změnu splátkového kalendáře." },
      { name: "Blokujte", text: "Přepněte na „Sales agent“, zadejte vymyšlené jméno a telefon, zaškrtněte souhlas a klepněte na „Hold this lot“." },
      { name: "Nahrajte doklad", text: "V části „Transfer the deposit“ nahrajte libovolný obrázek jako zkušební doklad." },
      { name: "Schvalte", text: "Přepněte na „Accountant“, otevřete „Deposits to check“ a klepněte na „Confirm deposit received“." },
      { name: "Sledujte LED obrazovku", text: "Otevřete „LED screen“ v jiné záložce a uvidíte jednotku, kterou jste prodali." },
    ],
  },
  faq: [
    { q: "Co když dva zástupci blokují stejnou jednotku současně?", a: "Uspěje jen jeden. Druhý dostane zprávu, že jednotku někdo zablokoval dřív, a jeho plán se aktualizuje." },
    { q: "Co když blokace vyprší dřív, než kupující zaplatí?", a: "Jednotka se vrátí do stavu „Available“ a údaje kupujícího se odstraní. Zástupce ji musí zablokovat znovu, pokud je ještě volná." },
    { q: "Mohou kupující vidět, kdo koupil sousední jednotku?", a: "Ne. Kupující vidí jen stavy a ceny. LED obrazovka ukazuje jen zkrácená jména." },
    { q: "Kam jde záloha?", a: "Na bankovní účet, který developer zadá v nastavení projektu. Kód VietQR obsahuje částku a kód jednotky s telefonem kupujícího." },
    { q: "Co když účetní vrátí obchod omylem?", a: "Jednotka se vrátí do stavu „On hold“ s novým časovačem. Zástupce nahraje doklad znovu a účetní ho schválí." },
    { q: "Je software pro prodej developerských projektů zdarma, včetně LED obrazovky a rezervačního listu?", a: "Ne. LED obrazovka, VietQR a rezervační list jsou funkce plánu Pro. Každý nový projekt dostane 14 dní zkušební verze Pro." },
  ],
  related: ["web-du-an-quan-ly", "web-moi-gioi", "web-moi-gioi-hoa-hong"],
};

export default article;

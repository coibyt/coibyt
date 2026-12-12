import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-fade-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "co-je-fade-strih",
  lesson: "cat-nam-fade-hieu-dung",
  category: "hair",
  title: "Co je fade střih? Low, mid a high fade, skin fade a taper vysvětleny",
  metaTitle: "Co je fade střih? Low, mid, high, skin fade a taper",
  metaDescription:
    "Co je fade střih, kde začínají low, mid a high fade, rozdíl mezi skin fade a taperem, proč mají fade čáry, holení citlivé pokožky a jak dlouho fade vydrží.",
  keyword: "co je fade střih",
  keywords: [
    "skin fade",
    "taper fade",
    "skin fade vs taper fade",
    "low fade, mid fade, high fade",
    "jak často chodit na fade",
    "proč má můj fade čáry",
    "fade na plochou hlavu",
  ],
  excerpt: "Fade jsou vlasy, které se shora dolů zkracují tak plynule, že to vypadá jako změna odstínu. Výšky, skin fade, taper a proč se ve fade objevují čáry.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("kieu-toc-fade-trung-binh-sat-da-nhin-nghieng"),
    alt: "Mužský klient z profilu s mid fade: kolem ucha a v zátylku až na kůži, postupně tmavnoucí do delšího vršku sčesaného dozadu",
  },
  takeaways: [
    "Fade jsou vlasy, které se **směrem dolů postupně zkracují**. Přechod musí být plynulý, bez čar a bez schodů.",
    "Low fade začíná těsně nad uchem, mid fade kolem linie spánku, high fade poblíž temenního hrbolu nebo nad ním. Jsou to jen orientační body: domluvte se tak, že ukážete na hlavu klienta.",
    "U **skin fade** jde spodek až na kůži. **Taper** zkracuje postupně jen linii vlasů u kotlet a v zátylku.",
    "Čáru smažte tam, kde je, mezidélkou; nezvedejte celý fade výš, než jste slíbili.",
    "Fade vypadá nejlíp první týden nebo dva. Mnoho klientů se vrací asi po 2–3 týdnech.",
  ],
  intro: [
    "Co je fade střih, střih, o který dnes mužští klienti žádají nejčastěji? Je to střih, ve kterém se vlasy shora dolů postupně zkracují: velmi krátké v zátylku a kolem uší, někdy až na kůži, a pak stále delší až nahoru. Dobrý fade vypadá měkce, jako by se barva vlasů měnila ze světlé do tmavé. Jedna vodorovná čára nebo jedno neúhledné místo a klient to hned vidí v zrcadle.",
    "Článek vychází z lekce VaraaAi Academy „Fade: pochopte je pro hladký přechod bez čar“ z kurzu Kadeřnictví, tedy z teoretické poloviny tématu fade. Na konci budete umět rozlišit výšky fade, skin fade a taper, přečíst tvar hlavy dřív, než zvolíte účes, a pochopíte, odkud se čáry berou. Práci strojkem najdete v článku [jak udělat fade](lesson:cat-nam-fade).",
  ],
  sections: [
    {
      id: "co-fade-je-a-proc-vypada-jako-zmena-odstinu",
      title: "Co fade je a proč vypadá jako změna odstínu",
      blocks: [
        { p: "Ve fade se žádné vlasy nebarví. Pás odstínu vzniká délkou. Krátké vlasy odkrývají víc pokožky, takže vypadají světle. Delší vlasy pokožku víc zakrývají a vypadají tmavěji. Když se délka zdola nahoru zvětšuje rovnoměrně, oko vidí hladký pás od světlého do tmavého." },
        { img: { src: img("skin-fade-nhin-tu-phia-sau-gay-sat-da"), alt: "Mužská hlava přímo zezadu: v zátylku je vidět kůže, vlasy směrem nahoru tmavnou v rovnoměrný pás bez čar", caption: "Zezadu: dole v zátylku světlé, nahoře tmavší, bez jediné vodorovné čáry." } },
        { p: "Cíl barbera je tedy jasný: přechod musí být plynulý. Těžké na fade nejsou rychlé ruce. Těžké je pochopit, kolik délek vytváříte a kde na hlavě klienta každá z nich leží." },
      ],
    },
    {
      id: "low-fade-mid-fade-a-high-fade-kde-ktery-zacina",
      title: "Low fade, mid fade a high fade: kde který začíná",
      blocks: [
        { p: "Tři běžné výšky se liší tím, kde přechod začíná." },
        {
          table: {
            head: ["Střih", "Kde leží přechod", "Jak vypadá"],
            rows: [
              ["Low fade", "Začíná těsně nad uchem a zakřivuje se dolů k zátylku", "Většina boků si zachová vlasy. Nenápadný; sluší lidem z kanceláří a těm, kdo fade zkoušejí poprvé"],
              ["Mid fade", "Kolem linie spánku, mezi uchem a temenním hrbolem", "Ostřejší než low fade, měkčí než high fade"],
              ["High fade", "Nahoře poblíž temenního hrbolu nebo za ním, kde je hlava nejširší", "Boky téměř až na kůži; odvážný a ostrý"],
            ],
          },
        },
        { img: { src: img("fade-thap-bat-dau-ngay-tren-tai"), alt: "Mužský klient z profilu s krátkým plnovousem a vlnitými vlasy: přechod fade je nízko, těsně nad uchem, a po stranách zůstává hodně vlasů", caption: "Low fade: přechod leží těsně nad uchem a boky si zachovávají vlasy." } },
        { img: { src: img("fade-cao-hai-ben-gan-sat-da"), alt: "Mladý muž s hustými černými vlasy z profilu: boky téměř až na kůži až do nejširšího místa hlavy, vršek nechaný dlouhý", caption: "High fade: boky jsou téměř až na kůži, až poblíž temenního hrbolu." } },
        { note: "Každý barbershop pojmenovává výšky trochu jinak, proto jsou tyto tři body jen orientační. Důležité je, aby barber a klient ukazovali na stejné místo na hlavě, v zrcadle. Klientovi, který zkouší fade poprvé, navrhněte začít trochu níž: příště jít výš je snadné, ale když je fade vysoko, musíte čekat, až vlasy dorostou.", kind: "tip", title: "Domluvte se prstem, ne názvem" },
      ],
    },
    {
      id: "taper-nebo-fade-co-je-skin-fade-a-co-taper",
      title: "Taper, nebo fade: co je skin fade a co taper",
      blocks: [
        { p: "Tyto dva pojmy se často pletou, ale dávají velmi odlišné výsledky." },
        {
          table: {
            head: ["Střih", "Co to je", "Komu sluší"],
            rows: [
              ["Skin fade", "Úplný spodek je oholený až na kůži", "Klientům, kteří chtějí dole vidět kůži a mají rádi ostrý vzhled"],
              ["Taper", "Postupně se zkracuje jen linie vlasů u kotlet a v zátylku; zbytek boků si vlasy zachovává", "Klientům, kteří chtějí upravený vzhled bez odkryté kůže"],
            ],
          },
        },
        { p: "Když tedy klient řekne, že chce fade, zeptejte se ho jednou otázkou: chcete dole vidět kůži? Odpověď vám řekne, jestli děláte skin fade, fade, který končí na nejkratší délce strojku, nebo jen taper." },
      ],
    },
    {
      id: "cteni-tvaru-hlavy-pred-volbou-vysky-fade",
      title: "Čtení tvaru hlavy před volbou výšky fade",
      blocks: [
        { p: "Fade odhaluje tvar hlavy, proto si hlavu přečtěte dřív, než začnete stříhat. Položte na ni ruce a jemně nahmatejte **temenní hrbol**, nejširší místo na každé straně, a **týlní hrbol**, část, která mírně vystupuje vzadu. Oba orientační body byly představeny v článku o [základech pánského stříhání](lesson:cat-nam-co-ban-hieu-dung)." },
        { img: { src: img("tho-so-dang-dau-khach-truoc-khi-cat-fade"), alt: "Barber ve fialové vestě stojí za mužským klientem a pokládá mu ruku na zadní část hlavy, aby nahmatal její tvar, před nimi je zrcadlo v mosazném rámu", caption: "Před stříháním nahmatejte tvar hlavy: najděte temenní hrbol, týlní hrbol a případná plochá místa." } },
        {
          ul: [
            "**Plochý týl.** Velmi častý. Pokud fade posunete příliš vysoko, ploché místo je vidět a hlava vypadá promáčknutě. Nad týlním hrbolem nechte nějakou délku a hlava bude vypadat kulatější.",
            "**Jizvy na pokožce hlavy.** Skin fade je ukáže. Nejdřív se klienta zeptejte; někdy je lepší tam nechat o něco víc délky.",
            "**Víry na temeni a v zátylku.** Vlasy kolem víru leží v několika směrech a krátký fade jím snadno projde neúhledně. Strojkem těmito místy jeďte z několika směrů.",
          ],
        },
      ],
    },
    {
      id: "proc-ma-fade-cary-packa-pulnastavce-a-mazani-car",
      title: "Proč má fade čáry: páčka, půlnástavce a mazání čar",
      blocks: [
        { p: "Čára vznikne, když jsou dvě sousední délky příliš daleko od sebe. Dobrý fade vzniká z mnoha malých kroků, ne z jednoho velkého skoku. Nástroje, které malé kroky umožňují, jsou páčka na strojku a půlnástavce." },
        { h3: "Páčka a půlnástavce" },
        { p: "Páčka je na boku strojku. Když ji otevřete, čepel se posune zpět a vlasy zůstanou o něco delší. Když ji zavřete, čepel se posune dopředu a stříhá kratší. Směr se liší podle stroje, proto si to vyzkoušejte na svém strojku. Páčka vám dává délky mezi dvěma nástavci. Mnoho sad nástavců obsahuje také půlvelikosti pro velmi malé kroky." },
        { img: { src: img("can-gat-tren-tong-do-cat-fade"), alt: "Barber drží strojek bez nástavce čepelí nahoru, palec má na kovové páčce na boku stroje", caption: "Páčka na boku: otevřená je delší, zavřená kratší. Směr závisí na strojku." } },
        { h3: "Práce po pásmech a vytáčení ven" },
        { p: "Obvyklý postup je určit vodicí linii jedním nástavcem všude kolem hlavy ve zvolené výšce. Oblast pod ní se zpracovává po pásmech: spodní pásmo je nejkratší a každé pásmo nahoru používá o něco delší délku. V každém bodě zastavení strojek netahejte rovně pryč. Otočte zápěstím a vytočte strojek ven malým obloukem, jako když nabíráte lžící, aby bod zastavení zmizel a nezanechal čáru." },
        { img: { src: img("vach-giua-cac-dai-khi-cat-fade"), alt: "Bok hlavy mužského klienta v polovině fade, v krátkých vlasech jsou vidět zřetelné vodorovné čáry mezi pásmy různých délek", caption: "Rozpracovaná práce: mezi pásmy jsou ještě vidět čáry. Teď je smaže mezidélka." } },
        { h3: "Smazání čáry tam, kde je" },
        { p: "I při veškeré opatrnosti často mezi dvěma pásmy zůstane slabá čára. Abyste ji smazali, použijte délku mezi těmito dvěma pásmy, s páčkou napůl otevřenou nebo půlnástavcem, a jeďte jen podél čáry, pak vytočte strojek ven. Neprojíždějte celou oblast." },
        { note: "Velmi častá chyba je mít z čar takový strach, že jedete pořád výš. Fade se posouvá výš, než jste klientovi slíbili. Zastavte a smažte čáru tam, kde je; neposouvejte ji výš.", kind: "warn", title: "Nehoňte čáru" },
        { h3: "Světlo a úhly pohledu" },
        { p: "Při světle shora jsou čáry a neúhledná místa velmi dobře vidět. V šeru může fade vypadat hladce a klient problém uvidí až na slunci. Proto kontrolujte v dobrém světle: nakloňte klientovi hlavu, podívejte se zleva, zprava, přikrčte se do výšky očí a prohlédněte zátylek. Nakonec přiložte prst na každou stranu a porovnejte, jestli fade leží ve stejné výšce, stejně jako při kontrole kotlet." },
      ],
    },
    {
      id: "az-na-kuzi-foliovy-strojek-britva-a-citliva-pokozka",
      title: "Až na kůži: fóliový strojek, břitva a citlivá pokožka",
      blocks: [
        { p: "U skin fade se úplný spodek obvykle dělá fóliovým strojkem nebo břitvou. Fóliový strojek je k pokožce šetrnější. Do břitvy patří jen jednorázové žiletky, pro každého klienta nová." },
        { p: "Citlivá pokožka po holení snadno dostane červené pupínky nebo skvrny. U těchto klientů lehce napněte kůži, holte po směru růstu a nejezděte mnohokrát přes totéž místo. Pokud je klient náchylný k podráždění, zastavte se na nejkratší délce strojku a neholte." },
        { note: "Pokožka hlavy s ránou, zánětem nebo pupínky s hnisem znamená, že se neholí. Strojky, nástavce, hřebeny a holicí strojky se po každém klientovi čistí a dezinfikují podle návodu přípravku. Pravidla se v jednotlivých zemích liší, zjistěte si pravidla země, kde pracujete. Viz také [nástroje po každém zákazníkovi](lesson:ve-sinh-dung-cu) a [kdy zákazníka neošetřovat](lesson:khi-nao-khong-lam).", kind: "warn", title: "Bezpečné holení natěsno" },
      ],
    },
    {
      id: "jak-dlouho-fade-vydrzi-a-jak-klienty-objednavat-znovu",
      title: "Jak dlouho fade vydrží a jak klienty objednávat znovu",
      blocks: [
        { p: "Klientovi řekněte předem, že fade vypadá nejlíp první týden nebo dva. Vlasy rostou asi centimetr za měsíc, takže část těsně u kůže brzy dorůstá. Mnoho klientů si fade drží tím, že se vrací asi po 2–3 týdnech. Je to běžný zvyk, ne pravidlo, a závisí na tom, jak ostrý vzhled klient má rád." },
        { p: "Po každém střihu zapište, jestli byl fade vysoký, nebo nízký, jaké nástavce jste použili a jak byla nastavená páčka. Ve VaraaAi jsou tyto poznámky v sekci [zákazníci](lesson:khach-hang), takže příště může kdokoli stříhat úplně stejně. U pokladny navrhněte objednat další návštěvu rovnou do [kalendáře rezervací](lesson:lich-hen), nebo použijte [věrnostní kartu](lesson:the-khach-quen) pro klienty, kteří se vracejí pravidelně." },
      ],
    },
  ],
  faq: [
    {
      q: "Co je fade střih?",
      a: "Fade je střih, ve kterém se vlasy shora dolů postupně zkracují: velmi krátké v zátylku a kolem uší, někdy až na kůži, a nahoru stále delší. Krátké vlasy odkrývají pokožku a vypadají světle, delší vypadají tmavěji, takže oko vidí hladkou změnu odstínu. Správný fade nemá čáry ani schody.",
    },
    {
      q: "Jaký je rozdíl mezi low, mid a high fade?",
      a: "Kde přechod začíná. Low fade začíná těsně nad uchem a zakřivuje se dolů k zátylku. Mid fade leží kolem linie spánku. High fade jde nahoru poblíž temenního hrbolu nebo za něj, s boky téměř až na kůži. Barbershopy je pojmenovávají trochu jinak, proto by barber a klient měli ukázat na místo na hlavě.",
    },
    {
      q: "Jaký je rozdíl mezi taperem a fade?",
      a: "Taper je měkčí než fade. U taperu se postupně zkracuje jen linie vlasů u kotlet a v zátylku a zbytek boků si vlasy zachovává. Sluší klientům, kteří chtějí upravený vzhled bez odkryté kůže.",
    },
    {
      q: "Co je skin fade?",
      a: "Skin fade je fade, jehož úplný spodek je oholený až na kůži, obvykle fóliovým strojkem nebo břitvou s jednorázovou žiletkou. Klientům s citlivou pokožkou, kteří jsou po holení náchylní k podráždění, je lepší zastavit se na nejkratší délce strojku.",
    },
    {
      q: "Jaký fade si dát poprvé?",
      a: "Začněte low fade, nebo o něco níž, než byl účes, který jste měli na mysli. Low fade je nenápadný, protože většina boků si zachová vlasy. Příště jít výš je snadné, ale když je fade ostříhaný vysoko, musíte čekat, až vlasy dorostou.",
    },
    {
      q: "Jak často chodit na fade?",
      a: "Fade vypadá nejlíp první týden nebo dva, potom část těsně u kůže dorůstá, protože vlasy rostou asi centimetr za měsíc. Mnoho klientů se vrací asi po 2–3 týdnech, aby měl fade pořád ostrý. Je to spíš běžný zvyk než pravidlo.",
    },
  ],
  related: ["cat-nam-fade", "cat-nam-co-ban-hieu-dung", "cat-nam-tao-kieu-hieu-dung", "toc-tu-van-chia-vung-hieu-dung"],
};

export default article;

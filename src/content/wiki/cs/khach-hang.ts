import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-hang/${name}.webp`;
const shot = (name: string) => `/wiki/khach-hang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "evidence-klientu-v-salonu",
  lesson: "khach-hang",
  category: "salon",
  title: "Evidence klientů v salonu: kniha zákazníků se skupinami, soukromými poznámkami a historií každého klienta",
  metaTitle: "Evidence klientů v salonu: kniha zákazníků, VIP, poznámky",
  metaDescription:
    "Jak používat knihu zákazníků VaraaAi v nehtovém, kadeřnickém či spa salonu: čtěte klíčová čísla, filtrujte VIP, stálé i ztracené klienty a pište poznámky.",
  keyword: "evidence klientů",
  keywords: [
    "databáze zákazníků salonu",
    "karty klientů v salonu",
    "poznámky u klienta o alergiích a preferencích",
    "jak najít klienty, kteří se nevrátili",
    "míra návratnosti klientů v salonu",
    "historie rezervací klienta",
    "seznam klientů nehtového salonu",
  ],
  excerpt: "Kniha zákazníků se sestavuje sama z vašich rezervací. Filtrujte podle šesti skupin, exportujte nebo e-mailem oslovte tu správnou skupinu a otevřete profil každého klienta s historií a poznámkami.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("hai-nguoi-phu-nu-om-chao-nhau-trong-salon"),
    alt: "Dvě usměvavé ženy se vítají objetím ve světlém salonu, za nimi sedí na židlích dvě klientky se šálky kávy",
  },
  takeaways: [
    "Kniha zákazníků se **sestavuje sama z rezervací vašeho salonu**. Nic se nezadává ručně.",
    "Klíčová čísla nahoře: zákazníci, noví za 30 dní, **míra návratnosti** a průměrná útrata na zákazníka.",
    "Šest skupin k filtrování: „All“, „VIP“, „Regulars“, „New“, „Booked ahead“ a „Haven't been back“.",
    "**„Private note“** je jen pro salon. Zákazník ji nikdy nevidí.",
    "Skupina „Haven't been back“ a tlačítko „Email this group“ jsou nejrychlejší způsob, jak pozvat zpět klienty, kteří se dlouho neukázali.",
  ],
  intro: [
    "Evidence klientů v salonu začíná třemi každodenními otázkami: kdo jsou vaši stálí klienti, kdo se už dlouho nevrátil a kdo utrácí nejvíc. V malém salonu jsou odpovědi obvykle jen v hlavě majitele a paměť se novému stylistovi předat nedá. Kniha zákazníků VaraaAi tyto odpovědi zaznamenává z vlastních rezervací salonu.",
    "Tento návod vychází z lekce VaraaAi Academy „Customer book“. Naučíte se číst čísla nahoře na stránce, filtrovat skupinu klientů, kterou potřebujete, otevřít profil jednoho klienta a rozhodnout, co patří do soukromé poznámky.",
  ],
  sections: [
    {
      id: "databaze-zakazniku-salonu-kterou-nemusite-vypisovat",
      title: "Databáze zákazníků salonu, kterou nemusíte vypisovat",
      blocks: [
        { p: "Papírová kniha u recepce má dvě slabiny. Je úplná jen tehdy, když si někdo najde čas do ní psát, a neumí spočítat, kolikrát klient přišel. Domácí tabulka je lepší, ale někdo ji po každém pracovním dni stejně musí aktualizovat." },
        { p: "Kniha zákazníků na nástěnce podniku VaraaAi se sestavuje z rezervací. Objeví se v ní každý klient, který se v salonu objednal, spolu s tím, co o něm rezervace zaznamenaly. Vaším úkolem je udržovat kalendář ve shodě se skutečností, jak popisuje návod na [kalendář rezervací](lesson:lich-hen): když klient přijde, rezervace se dokončí, a když zruší, rezervace se zruší." },
        { p: "Řádek pod názvem stránky říká, k čemu kniha slouží: abyste věděli, kdo jsou vaši zákazníci, jak často se vracejí, co mají rádi a kdo u vás dlouho nebyl." },
      ],
    },
    {
      id: "klicova-cisla-zakaznici-novi-klienti-mira-navratnosti-a-prum",
      title: "Klíčová čísla: zákazníci, noví klienti, míra návratnosti a průměrná útrata",
      blocks: [
        { p: "Nahoře na stránce „Zákazníci“ je sada číselných dlaždic. Dají vám rychlý obrázek o tom, jak se salonu daří, ještě než se podíváte na jednotlivého klienta." },
        { img: { src: shot("customer-book-key-numbers"), alt: "Číselné dlaždice knihy zákazníků ve zlatém rámečku: Customers, New, 30 days, Return rate, Avg. spend per customer a Haven't been back (anglické zobrazení)", caption: "Klíčová čísla jsou hned pod nadpisem „Your salon's customer book“." } },
        {
          table: {
            head: ["Číslo", "Co vám říká"],
            rows: [
              ["„Customers“", "Kolik lidí je v knize salonu"],
              ["„New, 30 days“", "Kolik nových klientů salon získal za posledních 30 dní"],
              ["„Return rate“", "Zda se klienti, kteří přišli, vrátili"],
              ["Průměrná útrata na zákazníka", "Kolik jeden klient v salonu v průměru utratí"],
              ["„Haven't been back“", "Kolik klientů je právě v této skupině"],
            ],
          },
        },
        { p: "Čtěte čísla vedle sebe. Hodně nových klientů s nízkou mírou návratnosti znamená, že salon lidi přitahuje, ale zatím je neudrží, takže je třeba zapracovat na zážitku v křesle nebo na pozvání klientů zpět. Dobrá míra návratnosti s málo novými klienty znamená, že čas strávený propagací se vyplatí." },
      ],
    },
    {
      id: "sest-skupin-klientu-vip-stali-novi-a-ti-kteri-se-nevratili",
      title: "Šest skupin klientů: VIP, stálí, noví a ti, kteří se nevrátili",
      blocks: [
        { p: "Pod čísly je řada tlačítek skupin. Klepněte na skupinu a seznam níže ukáže jen klienty v ní. Každá skupina odpovídá na jinou otázku, kterou si majitel klade:" },
        {
          table: {
            head: ["Skupina", "Použijte ji, když chcete"],
            rows: [
              ["„All“", "Vidět celou knihu nebo stáhnout úplný seznam"],
              ["„VIP“", "Znát své nejdůležitější klienty, abyste se o ně mohli osobně starat"],
              ["„Regulars“", "Najít lidi, kteří chodí pravidelně, tedy skupinu, které stojí za to poděkovat a kterou si udržet"],
              ["„New“", "Sledovat klienty, kteří přišli poprvé, a zjistit, zda se objednají podruhé"],
              ["„Booked ahead“", "Vidět předem, kdo brzy přijde"],
              ["„Haven't been back“", "Najít klienty, kteří se přestali ukazovat, a pozvat je zpět"],
            ],
          },
        },
        { p: "Lekce neuvádí, kolik návštěv nebo jaká útrata zařadí klienta do „VIP“ nebo „Regulars“. Nikoho netřídíte sami: kniha se sestavuje z rezervací a malé číslo vedle názvu každé skupiny ukazuje, kolik klientů v ní právě je." },
        { p: "Když potřebujete konkrétního člověka, je rychlejší vyhledávací pole než filtrování. Zadejte jméno, e-mail nebo telefonní číslo klienta." },
        { img: { src: shot("search-customers-by-name-email-or-phone"), alt: "Vyhledávací pole Search by name, email or phone ve zlatém rámečku pod tlačítky skupin All, VIP a Regulars, pod nimi tlačítka Export a Email (anglické zobrazení)", caption: "Když klient volá, zadejte sem jeho jméno nebo číslo a najdete jeho profil." } },
      ],
    },
    {
      id: "poznamky-u-klienta-co-psat-do-private-note",
      title: "Poznámky u klienta: co psát do „Private note“",
      blocks: [
        { p: "Profil každého klienta má světle žlutý rámeček „Private note“. Řádek těsně pod nadpisem říká pravidlo jasně: vidí ji jen váš salon, nikdy zákazník. Díky tomuto rámečku se seznam jmen mění v záznam, který je užitečný pro toho, kdo provádí ošetření." },
        { p: "Lekce navrhuje tři druhy informací: alergie, preference a návyky při rezervaci. Ukázkový text v prázdném rámečku vypadá jako skutečná poznámka: alergie na aceton, miluje nude odstíny, obvykle rezervuje v sobotu odpoledne." },
        {
          ul: [
            "**Alergie a věci, kterým se vyhnout.** Je to nejdůležitější druh poznámky, protože chrání klienta při další návštěvě, i když ho bude obsluhovat jiná stylistka. Návod na [alergie na gel lak, lepidlo na řasy a barvu na vlasy](lesson:di-ung-hoa-chat) vysvětluje, proč je třeba je zapsat.",
            "**Preference.** Barva, kterou si klient obvykle vybírá, obvyklý tvar nehtů, zatočení řas, které mu vyhovuje, oblíbený nápoj. Klienti si všimnou, když si je pamatujete a nemusí se opakovat.",
            "**Návyky při rezervaci.** Například klient, který má čas jen o víkendech. S touto znalostí můžete termín držet pro něj nebo mu poslat pozvánku ve správnou chvíli.",
          ],
        },
        { note: "Pište krátké, věcné poznámky, jako by je měl nový kolega přečíst za deset sekund, než si klient sedne. Vyhněte se osobním názorům na klienta: poznámka slouží k tomu, abyste mu mohli sloužit lépe.", kind: "tip", title: "Pište pro dalšího kolegu" },
      ],
    },
    {
      id: "jak-najit-klienty-kteri-se-nevratili-a-znovu-je-pozvat",
      title: "Jak najít klienty, kteří se nevrátili, a znovu je pozvat",
      blocks: [
        { p: "Udržet stávajícího klienta je obvykle snazší než získat nového, protože už cestu k vašim dveřím zná a byl spokojený. Skupina „Haven't been back“ tyto lidi shromáždí za vás." },
        { p: "Hned pod vyhledávacím polem jsou dvě tlačítka a obě pracují se **skupinou, kterou právě prohlížíte**:" },
        {
          ul: [
            "**„Export to Excel (CSV)“** stáhne seznam prohlížené skupiny. Souboru se věnuje návod na [export tržeb a seznamů klientů do Excelu](lesson:xuat-excel).",
            "**„Email this group“** pošle nabídku přesně této skupině. Psaní zprávy popisuje návod na [propagační e-maily](lesson:email-marketing).",
          ],
        },
        { img: { src: shot("email-this-group-button"), alt: "Tlačítko Email this group ve zlatém rámečku pod tlačítkem Export to Excel (CSV) a nad seznamem klientů (anglické zobrazení)", caption: "Nejdřív vyberte skupinu, potom stiskněte „Email this group“." } },
        { p: "Nabídka k návratu se hodí jen lidem, kteří se přestali ukazovat. Pošlete ji celé knize a dostane ji i klient, který přišel minulý týden, a může se divit, proč platil plnou cenu. Proto skupinu vyberte, než stisknete tlačítko. Jak klientům dát stálý důvod k návratu, popisuje návod na [věrnostní kartu](lesson:the-tich-diem)." },
      ],
    },
    {
      id: "kazdodenni-situace-s-knihou-zakazniku",
      title: "Každodenní situace s knihou zákazníků",
      blocks: [
        {
          table: {
            head: ["Situace", "Co dělat"],
            rows: [
              ["Klient volá a nepamatujete si, co měl minule", "Zadejte jeho jméno nebo číslo do vyhledávacího pole, otevřete profil a podívejte se na „Favourite service“ a „Booking history“"],
              ["Nová stylistka bude obsluhovat stálého klienta", "Otevřete profil klienta a přečtěte si „Private note“ a „Usual staff“ ještě před jeho příchodem"],
              ["Chcete poslat nabídku, ale bojíte se, že zasáhnete špatné lidi", "Nejdřív klepněte na správnou skupinu, zkontrolujte seznam níže a pak stiskněte „Email this group“"],
              ["Kniha má zatím málo klientů", "Plní se rezervacemi. Zadejte do systému rezervace salonu a kniha poroste sama"],
            ],
          },
        },
        { p: "Kniha zákazníků nenahrazuje poznávání tváří a ptaní se klientů, jak se mají. Umožní celému salonu pamatovat si totéž a udrží tyto znalosti na místě, když stylistka odejde nebo když je salon tak vytížený, že majitel už nestojí u pultu." },
      ],
    },
  ],
  howTo: {
    title: "Jak používat knihu zákazníků pro evidenci klientů v salonu",
    id: "jak-pouzivat-knihu-zakazniku-pro-evidenci-klientu-v-salonu",
    after: "klicova-cisla-zakaznici-novi-klienti-mira-navratnosti-a-prum",
    lead: "Sedm kroků vede odshora dolů stránkou „Zákazníci“ a pak do profilu jednoho klienta.",
    steps: [
      {
        name: "Otevřete „Zákazníci“",
        text: "Na nástěnce podniku klepněte v nabídce na „Zákazníci“. Otevře se stránka „Your salon's customer book“ s klíčovými čísly nahoře: zákazníci, noví za 30 dní, míra návratnosti a průměrná útrata na zákazníka.",
        image: { src: shot("open-customers-your-salons-customer-book"), alt: "Nabídka nástěnky podniku se záložkou Customers ve zlatém rámečku a pod ní nadpis Your salon's customer book s prvními číselnými dlaždicemi (anglické zobrazení)" },
      },
      {
        name: "Filtrujte podle skupiny nebo vyhledejte jednoho klienta",
        text: "Klepněte na jednu ze skupin „All“, „VIP“, „Regulars“, „New“, „Booked ahead“ nebo „Haven't been back“ a seznam se vyfiltruje. Chcete-li najít jednoho člověka, zadejte jeho jméno, e-mail nebo telefonní číslo do vyhledávacího pole.",
        image: { src: shot("filter-customers-by-group-all-vip-regulars"), alt: "Tlačítka skupin All, VIP a Regulars ve zlatém rámečku, vybrané All s číslem 4, nad vyhledávacím polem a seznamem klientů (anglické zobrazení)" },
      },
      {
        name: "Exportujte nebo e-mailem oslovte prohlíženou skupinu",
        text: "Stiskněte „Export to Excel (CSV)“ a stáhnete seznam skupiny na obrazovce. Stiskněte „Email this group“, když chcete poslat nabídku této skupině. Obě tlačítka následují vybranou skupinu, proto nejdřív filtrujte.",
      },
      {
        name: "Klepněte na klienta a otevřete jeho profil",
        text: "V seznamu klepněte na řádek klienta. Každý řádek už ukazuje jméno, telefonní číslo nebo e-mail, počet návštěv a utracenou částku. Po klepnutí se otevře celý profil.",
        image: { src: shot("tap-a-customer-to-open-profile"), alt: "Seznam klientů s řádkem Anny Müller ve zlatém rámečku, u každého klienta telefonní číslo, počet návštěv a utracená částka (anglické zobrazení)" },
      },
      {
        name: "Přečtěte si čísla v profilu",
        text: "Profil začíná jménem a telefonním číslem klienta, potom následují číselné dlaždice včetně „Completed visits“ a „Total spent“. Pod nimi jsou „Favourite service“ a „Usual staff“. Přečtěte si to před příchodem klienta, abyste věděli, co obvykle má a u koho.",
        image: { src: shot("customer-profile-completed-visits-total-spent"), alt: "Profil Anny Müller s dlaždicemi Completed visits, Total spent, Average per visit a Cancelled or no-show ve zlatém rámečku a pod nimi její oblíbená služba a obvyklý personál (anglické zobrazení)" },
      },
      {
        name: "Napište „Private note“",
        text: "Sjeďte k „Private note“ a napište, co si má celý salon o tomto klientovi pamatovat, například alergii nebo oblíbenou barvu. Poznámku vidí jen salon. Klient ji nikdy neuvidí.",
        image: { src: shot("private-note-only-your-salon-sees"), alt: "Světle žlutý rámeček Private note ve zlatém rámečku v profilu klienta s ukázkovým textem o alergii na aceton a nude odstínech, pod ním historie rezervací (anglické zobrazení)" },
      },
      {
        name: "Zkontrolujte „Booking history“",
        text: "Dole v profilu je „Booking history“ klienta. U každé rezervace je vidět služba, datum, zaměstnanec a částka. Když klient chce přesně to, co měl minule, odpověď je tady.",
        image: { src: shot("customer-booking-history"), alt: "Část Booking history ve zlatém rámečku v profilu klienta s dokončenou rezervací Classic lashes za 80,00 € u Sofie (anglické zobrazení)" },
      },
    ],
  },
  faq: [
    {
      q: "Musím evidenci klientů v salonu zadávat do knihy zákazníků ručně?",
      a: "Ne. Kniha zákazníků VaraaAi se sestavuje sama z rezervací salonu. Každý klient, který má v salonu rezervaci, se v ní objeví bez jakéhokoli ručního zadávání.",
    },
    {
      q: "Vidí klienti poznámky, které o nich salon píše?",
      a: "Ne. „Private note“ vidí jen salon, nikdy zákazník. Používejte ji pro alergie, preference a návyky při rezervaci.",
    },
    {
      q: "Jak najdu klienty, kteří se dlouho nevrátili?",
      a: "Na stránce „Zákazníci“ klepněte na skupinu „Haven't been back“. Seznam pak ukáže jen klienty, kteří se přestali ukazovat. Stiskněte „Email this group“ a pošlete jim nabídku s pozvánkou zpět.",
    },
    {
      q: "Jaké skupiny klientů kniha zákazníků má?",
      a: "Je jich šest: „All“, „VIP“, „Regulars“, „New“, „Booked ahead“ a „Haven't been back“. Klepnutím na skupinu seznam klientů vyfiltrujete.",
    },
    {
      q: "Co ukazuje profil klienta?",
      a: "Ukazuje dokončené návštěvy, celkovou utracenou částku, oblíbenou službu a obvyklého zaměstnance. Pod tím je „Private note“ salonu a „Booking history“ klienta.",
    },
    {
      q: "Jak stáhnu seznam klientů salonu?",
      a: "Vyberte skupinu, kterou chcete, a stiskněte „Export to Excel (CSV)“. Soubor obsahuje prohlíženou skupinu, takže pro úplný seznam zvolte „All“.",
    },
  ],
  related: ["xuat-excel", "lich-hen", "email-marketing", "the-tich-diem"],
};

export default article;

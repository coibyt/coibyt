import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tien-ich-nhom/${name}.webp`;
const shot = (name: string) => `/wiki/tien-ich-nhom/en/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "skoleni-zamestnancu-v-salonu",
  lesson: "tien-ich-nhom",
  category: "salon",
  title: "Školení zaměstnanců v salonu: týmový chat, oznámení pro personál a knihovna školení pro celý salon",
  metaTitle: "Školení zaměstnanců v salonu: týmový chat a oznámení",
  metaDescription:
    "Jak s týmem salonu používat Team hub ve VaraaAi: týmový chat, oznámení, u nichž zaměstnanci potvrzují přečtení, a povinné lekce, kde vidíte, kdo je dokončil.",
  keyword: "školení zaměstnanců v salonu",
  keywords: [
    "zaškolení nových nehtových designérek",
    "týmový chat salonu",
    "provozní řád salonu oznámení pro zaměstnance",
    "pracovní postupy v salonu",
    "potvrzení přečtení oznámení zaměstnanci",
    "komunikace v týmu salonu",
    "povinné školení zaměstnanců",
  ],
  excerpt: "Jedno společné místo pro majitele i tým: skupinový chat, oficiální oznámení s potvrzením o přečtení a knihovna školení, kterou zaměstnanci otevřou v telefonu.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("doi-ngu-tho-lam-viec-trong-salon-toc-lon"),
    alt: "Několik kadeřnic pracuje u zákaznic podél řady křesel ve velkém salonu s vysokými obloukovými okny a lustry",
  },
  takeaways: [
    "**„Team hub“** má tři hlavní části: „Team chat“, „Notices“ a „Training“.",
    "Skupina **„Whole salon“** už zahrnuje všechny členy. Klepnutím na „New chat“ napíšete jednomu zaměstnanci soukromě.",
    "Oznámení mají tři priority, **„Normal“, „Important“ a „Urgent“**, a lze je připnout nahoru.",
    "Zapněte **„Ask staff to confirm“** a uvidíte, kdo oznámení přečetl.",
    "Lekce může obsahovat kroky, odkaz na video z YouTube a přiložené soubory. Zapněte **„Required“** a můžete sledovat, kdo ji dokončil.",
  ],
  intro: [
    "Ve většině salonů probíhá školení zaměstnanců ústně: zkušená kolegyně ukáže nové mezi dvěma zákazníky, co a jak, a každý si to pamatuje trochu jinak. Stejnou cestou putují změny rozpisu směn a nová domácí pravidla, takže v salonu s větším týmem snadno skončíte s tím, že každý slyšel jinou verzi.",
    "Tento návod vychází z lekce VaraaAi Academy „Team hub: chat, notices and staff training“. Naučíte se používat týmový chat salonu, zveřejnit oficiální oznámení a zjistit, kdo si ho přečetl, napsat školicí lekci pro celý tým a sledovat, kdo ji dokončil.",
  ],
  sections: [
    {
      id: "proc-salon-s-rostoucim-tymem-potrebuje-jedno-misto-pro-komun",
      title: "Proč salon s rostoucím týmem potřebuje jedno místo pro komunikaci a školení zaměstnanců",
      blocks: [
        { p: "Tým o třech nebo čtyřech lidech si ještě může povídat tváří v tvář. S dalšími lidmi, dalšími směnami a brigádníky už nenastane chvíle, kdy jsou v salonu všichni najednou. Majitel vysvětlí něco ráno a odpolední směna se to nedozví. Kdo nastoupil minulý týden, nezná pravidlo domluvené před měsícem." },
        { p: "Mnoho salonů používá skupinu v osobní chatovací aplikaci. Chvíli to funguje a pak se ukážou tři slabiny. Pracovní zprávy se mísí se soukromými. Důležité oznámení zapadne pod pár desítek zpráv. A nikdo neví jistě, jestli ho kolega četl." },
        { p: "„Team hub“ ve VaraaAi je společný pracovní prostor celého týmu, oddělený od osobních zpráv. Třídí informace do tří druhů, každý s vlastním místem: běžný rozhovor v „Team chat“, oficiální novinky v „Notices“ a odborné know-how v „Training“." },
        { img: { src: shot("team-hub-your-salons-workspace"), alt: "Přehled Team hub s kartou Your salon's workspace orámovanou zlatě, která ukazuje počet členů týmu", caption: "Přehled Team hub ukazuje, kolik členů tým má." } },
      ],
    },
    {
      id: "co-si-pripravit-nez-do-toho-zapojite-cely-tym",
      title: "Co si připravit, než do toho zapojíte celý tým",
      blocks: [
        { p: "Přehled Team hub ukazuje, kolik členů váš tým má. Pokud se toto číslo neshoduje s lidmi ve vašem salonu, projděte nejdřív návod [přidání zaměstnanců a nastavení oprávnění](lesson:nhan-vien)." },
        { p: "Nejvíc pomůže, když se ještě před začátkem domluvíte, který druh zpráv kam patří. Tabulka níže sleduje, jak lekce tři části popisuje:" },
        {
          table: {
            head: ["Druh informace", "Kam patří", "Proč"],
            rows: [
              ["Rychlé otázky během dne, fotka podoby, kterou si zákazník přeje", "„Team chat“", "Potřebuje odpověď hned, po přečtení je vyřízeno"],
              ["Rozpisy směn, domácí pravidla, akce", "„Notices“", "Oficiální novinky od majitele, které mají zůstat na jednom místě"],
              ["Jak provést službu, jak čistit nástroje", "„Training“", "Používá se dlouhodobě a noví zaměstnanci si to ještě musí přečíst"],
            ],
          },
        },
        { note: "Dejte celému salonu od prvního dne jasně najevo: cokoli zveřejněné v „Notices“ platí tak, že o tom všichni vědí. Tato dohoda je spravedlivá jen tehdy, když tam opravdu zveřejníte každou oficiální novinku.", kind: "tip", title: "Jedna dohoda pro celý salon" },
      ],
    },
    {
      id: "tymovy-chat-salonu-k-cemu-ho-pouzivat",
      title: "Týmový chat salonu: k čemu ho používat",
      blocks: [
        { p: "„Team chat“ už obsahuje skupinu „Whole salon“, ve které jsou automaticky všichni členové. Nemusíte nikoho zvát a noví členové týmu nezůstanou stranou. Napište zprávu a klepněte na odeslat. Posílat lze i fotky a videa." },
        { p: "Fotky a videa dělají chat v kosmetickém salonu užitečným. Nehtová designérka sdílí sadu nehtů, kterou právě dokončila. Recepční sdílí inspirační fotku, kterou poslal zákazník, a ptá se, kdo ji umí udělat. Takové výměny mají být rychlé a nemusí se dlouho uchovávat." },
        { p: "„New chat“ otevře soukromý rozhovor s jedním zaměstnancem. Použijte ho pro věci, které se týkají jen jednoho člověka, například zpětnou vazbu ke směně nebo výměnu směn. Soukromá zpětná vazba vedená soukromě je projev slušnosti, který do každého salonu patří." },
        { img: { src: shot("type-a-message-in-team-chat"), alt: "Obrazovka týmového chatu s polem pro zprávu s textem Don't forget: team meeting on Monday at 9 am orámovaným zlatě a kulatým tlačítkem odeslat vpravo", caption: "Napište zprávu a klepněte na tlačítko odeslat vpravo." } },
      ],
    },
    {
      id: "oznameni-pro-zamestnance-tri-priority-pripnuti-a-potvrzeni-o",
      title: "Oznámení pro zaměstnance: tři priority, připnutí a potvrzení o přečtení",
      blocks: [
        { p: "„Notices“ slouží pro oficiální novinky od majitele: rozpisy směn, domácí pravidla, akce. Na rozdíl od chatu má oznámení nadpis a prioritu a zůstává na nástěnce, dokud ho neupravíte nebo nesmažete." },
        {
          table: {
            head: ["Priorita", "Doporučené použití (příklady)"],
            rows: [
              ["„Normal“", "Dobré vědět, ale nespěchá to, například akce salonu příští měsíc"],
              ["„Important“", "Týká se směn všech, například rozpis na svátky"],
              ["„Urgent“", "Musí se vědět ještě dnes, například salon se nečekaně zavírá"],
            ],
          },
        },
        { p: "Lekce jmenuje jen tři priority, příklady jsou doporučením tohoto návodu. Důležité je používat „Urgent“ střídmě. Když je naléhavé oznámení každý týden, to slovo přestane fungovat." },
        { img: { src: shot("posted-notice-important-pinned"), alt: "Nástěnka s oznámením Christmas week schedule orámovaným zlatě, označeným Important a Pinned, s textem o otevírací době od 21. do 24. prosince", caption: "Ukázkové oznámení z videa: rozpis na vánoční týden, označený „Important“ a připnutý nahoru." } },
        { p: "O tom, jak se s oznámením naloží, rozhodují dva přepínače pod prioritou. „Pin to top“ ho drží na začátku nástěnky. „Ask staff to confirm“ vám ukáže, kdo ho přečetl: zaměstnanci klepnutím potvrdí, že si ho přečetli a porozuměli mu, a vy vidíte, kdo to udělal. Zapněte ho u domácích pravidel a změn směn. Nahrazuje otázku, kterou byste jinak museli klást každému zvlášť: přečetl sis to?" },
        { p: "K oznámení můžete přiložit i fotky, videa a dokumenty, například rozpis směn jako obrázek." },
      ],
    },
    {
      id: "knihovna-pro-skoleni-zamestnancu-v-salonu-jak-napsat-lekci-p",
      title: "Knihovna pro školení zaměstnanců v salonu: jak napsat lekci pro nové lidi",
      blocks: [
        { p: "„Training“ je vlastní knihovna salonu. Každá lekce má název, téma, psané kroky a podle potřeby odkaz na video z YouTube nebo přiložené soubory. Zaměstnanci ji otevřou a učí se v telefonu kdykoli." },
        { img: { src: shot("training-library-lesson-card"), alt: "Knihovna školení s kartou lekce Our gel manicure routine orámovanou zlatě, s tématem Service techniques a délkou 10 min", caption: "Uložená lekce se v knihovně objeví jako karta s tématem a délkou." } },
        { p: "Když lekci píšete, vyberete téma. Video ukazuje tato témata: Service techniques, Hygiene & safety, Customer care, Products, House rules, Sales a Other. Seznam také připomíná, o čem by měl mít salon lekce." },
        { p: "Užitečná lekce bývá krátká a drží se pořadí, v jakém ruce skutečně pracují. Několik doporučení:" },
        {
          ul: [
            "**Jedna činnost na lekci.** Postup u jedné služby je jedna lekce, jak uklidit pracoviště po každém zákazníkovi je jiná.",
            "**Pište očíslované kroky**, v každém jednu činnost, tak, jak chcete, aby ji dělal každý zaměstnanec vašeho salonu.",
            "**Přidejte důvod** ke krokům, které lidé rádi přeskakují. Kdo chápe proč, zkracuje si cestu méně.",
            "**Přidejte video, když je pohyb těžké popsat.** Vložte do pole pro video odkaz z YouTube.",
          ],
        },
        { p: "Nemusíte všechno psát od nuly. Lekce řemesla ve [VaraaAi Academy](/academy) mohou posloužit jako kostra pro postupy vašeho salonu, například [jak dělat gel lak](lesson:son-gel) pro techniku a [dezinfekce nástrojů](lesson:ve-sinh-dung-cu) pro hygienu. Přizpůsobte je produktům a způsobu práce svého salonu." },
        { note: "Zapněte „Required“ u lekcí, které musí absolvovat každý zaměstnanec, například hygiena a bezpečnost. Pak můžete sledovat, kdo je dokončil. Nezapínejte to u každé lekce, protože když je povinné všechno, nic nemá přednost.", kind: "info", title: "Které lekce udělat povinné" },
      ],
    },
    {
      id: "caste-situace-s-team-hub",
      title: "Časté situace s Team hub",
      blocks: [
        {
          table: {
            head: ["Situace", "Co udělat"],
            rows: [
              ["Důležité oznámení padá dolů pod novější", "U tohoto oznámení zapněte „Pin to top“"],
              ["Nejste si jisti, kdo četl nová domácí pravidla", "Při zveřejnění zapněte „Ask staff to confirm“"],
              ["Chcete s někým mluvit soukromě", "V „Team chat“ klepněte na „New chat“"],
              ["Nová nehtová designérka ještě nezná postupy salonu", "Ukažte jí „Training“ a u lekcí, které má absolvovat jako první, zapněte „Required“"],
              ["Pohyb se špatně vysvětluje slovy", "Do lekce vložte odkaz na video z YouTube"],
            ],
          },
        },
        { p: "Tři části Team hub podporují i další práci v salonu. Když začnete používat [sklad salonu](lesson:kho-hang), krátká lekce o příjmu a výdeji pomůže všem dělat to stejně. Když změníte, jak [zaměstnanci vykazují své příjmy](lesson:doanh-thu-nhan-vien), oznámení s potvrzením o přečtení zajistí, že nikdo nemůže říct, že o tom nevěděl." },
      ],
    },
  ],
  howTo: {
    title: "Jak používat chat, oznámení a školení zaměstnanců ve VaraaAi krok za krokem",
    id: "jak-pouzivat-chat-oznameni-a-skoleni-zamestnancu-ve-varaaai",
    after: "co-si-pripravit-nez-do-toho-zapojite-cely-tym",
    lead: "Sedm kroků projde postupně tři části Team hub v pořadí podle videa k lekci.",
    steps: [
      {
        name: "Otevřete „Team hub“",
        text: "Na nástěnce podniku klepněte na „Team hub“. Přehled ukazuje, kolik členů tým má, a tři hlavní části: „Team chat“, „Notices“ a „Training“. Klepnutím na každou z nich ji otevřete.",
      },
      {
        name: "Otevřete „Team chat“ a skupinu „Whole salon“",
        text: "Klepněte na „Team chat“. Skupina „Whole salon“ už zahrnuje všechny členy, takže nemusíte zakládat skupinu ani nikoho zvát. Klepnutím na skupinu otevřete rozhovor.",
        image: { src: shot("team-chat-whole-salon-new-chat"), alt: "Sekce Team chat se skupinou Whole salon orámovanou zlatě a nad ní vyhledávací pole a tlačítko New chat" },
      },
      {
        name: "Napište zprávu a klepněte na odeslat",
        text: "Napište zprávu do pole pro zprávu a klepněte na odeslat. Posílat můžete i fotky a videa. Chcete-li napsat jednomu zaměstnanci soukromě, vraťte se na seznam a klepněte na „New chat“.",
      },
      {
        name: "Klepněte na „Write a notice“ a zadejte text",
        text: "V „Notices“ klepněte na „Write a notice“. Zadejte nadpis a zprávu. Nadpis pište tak, aby říkal, čeho se oznámení týká, protože mnoho lidí si nejdřív přečte jen nadpis.",
        image: { src: shot("write-a-notice-title-and-message"), alt: "Okno Write a notice s nadpisem Christmas week schedule a jeho zprávou orámovanými zlatě a pod nimi tři priority" },
      },
      {
        name: "Zvolte prioritu, připněte, požádejte o potvrzení a klepněte na „Post notice“",
        text: "Zvolte prioritu: „Normal“, „Important“ nebo „Urgent“. Zapněte „Pin to top“, pokud má oznámení zůstat na začátku nástěnky, a „Ask staff to confirm“, pokud potřebujete vědět, kdo ho přečetl. Pak klepněte na „Post notice“.",
        image: { src: shot("pin-to-top-ask-staff-to-confirm"), alt: "Priority Normal, Important a Urgent s přepínači Pin to top a Ask staff to confirm orámovanými zlatě a pod nimi tlačítko Post notice" },
      },
      {
        name: "Klepněte na „Add a lesson“, zadejte název a téma a napište kroky",
        text: "V „Training“ klepněte na „Add a lesson“. Zadejte název, vyberte téma a napište kroky nebo vložte odkaz z YouTube. Pište je ve skutečném pořadí práce ve vašem salonu, aby se podle nich mohla nová nehtová designérka hned řídit.",
        image: { src: shot("add-a-lesson-topic-and-steps"), alt: "Formulář nové lekce s tématy orámovanými zlatě, pod nimi pole pro video z YouTube a první kroky postupu gelové manikúry" },
      },
      {
        name: "Podle potřeby zapněte „Required“ a klepněte na „Save lesson“",
        text: "Zapněte „Required“, pokud musí lekci absolvovat každý zaměstnanec. Pak můžete sledovat, kdo ji dokončil. Klepněte na „Save lesson“ a zaměstnanci ji mohou otevřít a učit se v telefonu kdykoli.",
        image: { src: shot("required-lesson-visible-to-staff"), alt: "Přepínač Required orámovaný zlatě s poznámkou, že lekci musí dokončit každý zaměstnanec, přepínač Visible to staff, délka v minutách a tlačítko Save lesson" },
      },
    ],
  },
  faq: [
    {
      q: "Z jakých částí se skládá Team hub ve VaraaAi?",
      a: "Tři hlavní části jsou „Team chat“, „Notices“ a „Training“. Je to společný pracovní prostor salonu pro majitele a zaměstnance, kde tým chatuje, dostává oznámení a učí se.",
    },
    {
      q: "Jak zjistím, kteří zaměstnanci oznámení přečetli?",
      a: "Při psaní oznámení zapněte „Ask staff to confirm“. Zaměstnanci po přečtení potvrdí a vy vidíte, kdo to udělal.",
    },
    {
      q: "Patří rozpisy směn a domácí pravidla do týmového chatu, nebo do oznámení?",
      a: "Do „Notices“. Tato část slouží pro oficiální novinky od majitele, jako jsou rozpisy směn, domácí pravidla a akce. Můžete nastavit prioritu a oznámení připnout nahoru, aby se neztratilo.",
    },
    {
      q: "Co může obsahovat lekce pro školení zaměstnanců v salonu?",
      a: "Psané kroky, odkaz na video z YouTube a přiložené soubory. Zaměstnanci lekci otevřou a učí se v telefonu kdykoli.",
    },
    {
      q: "Jak poznám, kdo dokončil školicí lekci?",
      a: "Při psaní lekce zapněte „Required“. Stane se z ní lekce, kterou musí absolvovat každý zaměstnanec, a můžete sledovat, kdo ji dokončil.",
    },
    {
      q: "Jak napíšu jednomu zaměstnanci soukromě?",
      a: "V „Team chat“ klepněte na „New chat“ a otevře se soukromý rozhovor s dotyčným. Skupina „Whole salon“ slouží pro zprávy všem členům.",
    },
  ],
  related: ["nhan-vien", "kho-hang", "chi-nhanh", "doanh-thu-nhan-vien"],
};

export default article;

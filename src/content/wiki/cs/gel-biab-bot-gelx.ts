import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/gel-biab-bot-gelx/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "biab-nebo-gel-lak-akryl-gel-x",
  lesson: "gel-biab-bot-gelx",
  category: "tips",
  title: "BIAB nebo gel lak: v čem se liší, jak si vedou akryl a Gel-X a co se hodí na vaše nehty",
  metaTitle: "BIAB nebo gel lak: rozdíl, akryl a Gel-X na nehty",
  metaDescription:
    "BIAB nebo gel lak, akryl a Gel-X: který je nejtvrdší, jak dlouho vydrží, jak se sundává a co se hodí na slabé, pevné nebo dlouhé nehty. Přehled.",
  keyword: "biab nebo gel lak",
  keywords: [
    "je biab lepší než gel lak",
    "gelové nebo akrylové nehty",
    "co je Gel-X",
    "biab na slabé nehty",
    "jak dlouho vydrží biab",
    "jsou akrylové nehty pevné",
  ],
  excerpt: "Čtyři úpravy nehtů vypadají na ruce podobně, ale liší se tvrdostí, nošením i sundáváním. Tady je přehled, podle kterého poznáte, co si objednat.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("ban-lam-mong-voi-liquid-bot-acrylic-va-gel"),
    alt: "Mramorový manikérský stůl v elegantním salonu s miskou na tekutinu, dózou bílého akrylového prášku, dózou čirého gelu a čekající rukou klientky",
  },
  takeaways: [
    "**Gel lak** je tenká barevná vrstva na přírodním nehtu, vytvrzená v lampě, která vypadá dobře zhruba tři týdny. Hodí se na zdravé nehty a pro ty, kdo rádi mění barvu.",
    "**BIAB (stavební gel)** je hustší a vytvoří pevný základ, který přírodní nehet podepře. Hodí se na tenké nehty, které se lámou, když chcete přirozeně nechat narůst délku.",
    "**Akryl** tvrdne sám na vzduchu a je ze všech čtyř nejtvrdší. Hodí se pro ty, kdo chtějí dlouhé a odolné nehty.",
    "**Gel-X** je měkký gelový tip, který se na přírodní nehet připevní gelem: všechny nehty mají stejný tvar, práce je rychlá a sundává se odmočením.",
    "Ať zvolíte cokoli: když se okraj začne odlupovat, neloupejte ho. Vraťte se do salonu na sundání nebo doplnění.",
  ],
  intro: [
    "BIAB nebo gel lak, a kam patří akryl a Gel-X? Tuhle otázku slyšíme od klientek nejčastěji, když otevřou ceník nehtového salonu. Na ruce vypadají všechny čtyři lesklé a upravené. Rozdíl je pod leskem: v materiálu, v tvrdosti, v tom, jak vytvrzuje, a v tom, kolik zátěže musí unést váš přírodní nehet.",
    "Tento článek vychází z lekce „Gel lak, BIAB, akryl nebo Gel-X: jaký je mezi nimi rozdíl?“ z kurzu Moja Beauty v VaraaAi Academy, což jsou krátká videa pro zákaznice ze salonu Moja Beauty v Helsinkách. Na konci budete vědět, co která úprava je, která se hodí na vaše nehty a co říct nehtové designérce při rezervaci.",
  ],
  sections: [
    {
      id: "ctyri-upravy-nehtu-na-prvni-pohled",
      title: "Čtyři úpravy nehtů na první pohled",
      blocks: [
        {
          table: {
            head: ["Úprava", "Co to je", "Pro koho"],
            rows: [
              ["Gel lak", "Tenká barevná vrstva vytvrzená v lampě", "Zdravé nehty, ty, kdo mění barvy"],
              ["BIAB (stavební gel)", "Hustý gel, který vytvoří pevný základ", "Tenké nehty, které se lámou, růst délky"],
              ["Akryl", "Prášek smíchaný s tekutinou, tvrdne sám", "Dlouhé, odolné nehty"],
              ["Gel-X", "Měkký gelový tip připevněný gelem", "Stejný tvar na všech nehtech, rychlá práce"],
            ],
          },
        },
        { p: "Nejkratší zapamatovatelné shrnutí z lekce: gel lak na změnu barvy, BIAB na slabé nehty, akryl na dlouhé a tvrdé nehty, Gel-X, když to má být rychlé." },
      ],
    },
    {
      id: "gel-lak-vrstva-barvy-na-vlastnim-nehtu",
      title: "Gel lak: vrstva barvy na vlastním nehtu",
      blocks: [
        { p: "Gel lak je tenká vrstva barvy nanesená přímo na přírodní nehet. Na rozdíl od obyčejného laku neschne na vzduchu, vytvrdne až v lampě. Gel se drží povrchu nehtu a nevsakuje se do něj, proto o trvanlivosti manikúry rozhoduje to, jak dobře je nehtová ploténka před nanesením barvy očištěná a vysušená." },
        { img: { src: img("son-gel-mau-do-len-mong-cai"), alt: "Nehtová designérka v černých rukavicích nanáší jemným štětcem červený gel lak na palec klientky, oba palce leží vedle sebe na ručníku", caption: "Gel lak je tenká, pružná barevná vrstva. Kopíruje nehet, ale nehet nezpevní." } },
        { p: "Při správném provedení zůstane gel lak lesklý zhruba tři týdny. Do té doby nehet doroste a je čas lak sundat a začít znovu. Protože je vrstva tenká a pružná, slabý nehet nepodepře: tenký nehet pod gel lakem se může ohýbat a lámat stejně jako dřív. Naopak je to nejlehčí varianta, pokud máte od přírody pevné nehty a každý měsíc chcete jinou barvu." },
        { img: { src: img("mong-son-gel-do-bong-tren-mong-that"), alt: "Ruce klientky položené jedna přes druhou na krémovém ručníku, deset krátkých nehtů v lesklém červeném gel laku, vedle nich váza s pivoňkami" } },
        { p: "Proč gel drží, proč se odlupuje a jestli nehtům škodí, si přečtěte v kurzu pro nehtové designérky v článku [co je gel lak](lesson:gel-hieu-dung)." },
      ],
    },
    {
      id: "co-je-biab-a-proc-se-hodi-na-slabe-nehty",
      title: "Co je BIAB a proč se hodí na slabé nehty",
      blocks: [
        { p: "BIAB je název, který mnoho salonů používá pro stavební gel z lahvičky. Je mnohem hustší než gel lak, konzistencí připomíná med. Po vytvrzení v lampě se stane nosnou konstrukcí nad přírodním nehtem. Nehtové designérky to často shrnují takto: gel lak je nátěr, stavební gel je kostra." },
        { img: { src: img("hat-builder-gel-biab-dat-giua-mong"), alt: "Detail: nehtová designérka plochým štětcem klade kapku čirého mléčně růžového stavebního gelu doprostřed nehtu klientky", caption: "Stavební gel se nanáší jako kapka a rozetře se tak, aby nejsilnější místo leželo tam, kde se nehet nejčastěji láme." } },
        { p: "BIAB se hodí na tenké, měkké nehty, které se snadno ohýbají, třepí se na špičce a prasknou, jakmile trochu povyrostou. Kostra zabrání tomu, aby se nehet každý den ohýbal dozadu, takže si necháte délku vlastního nehtu a pořád vypadá přirozeně." },
        { note: "BIAB nezrychlí růst nehtů a nenapraví je. Chrání nehet, aby se nelámal, než doroste. Když vám salon slíbí, že gel nehty zdravě posílí, ptejte se dál.", kind: "info", title: "Co je dobré vědět před rezervací" },
        { p: "Většina BIAB gelů se sundává acetonem, některé tvrdé gely se musí sbrousit, takže sundání se řídí pokyny výrobce. Jak nehet roste, gel se posouvá ke špičce, proto je doplnění obvykle na řadě každé 3–4 týdny. Pokud je stará vrstva ještě dobře přilnutá, nehtová designérka ji jen zbrousí na tenčí a doplní nově narostlou část, nemusí se sundávat všechno. Jak je vrstva postavená, vysvětluje článek [co je stavební gel](lesson:builder-gel-hieu-dung)." },
      ],
    },
    {
      id: "akryl-nejtvrdsi-varianta-dobry-na-delku",
      title: "Akryl: nejtvrdší varianta, dobrý na délku",
      blocks: [
        { p: "Akryl se skládá ze dvou věcí: z tekutiny, které nehtové designérky říkají monomer nebo jednoduše liquid, a z prášku. Štětec navlhčený tekutinou se dotkne prášku a nabere měkkou kuličku, kterou designérka položí na nehet a vytvaruje. Akryl ztvrdne na vzduchu během několika minut, lampa není potřeba." },
        { img: { src: img("hat-bot-acrylic-tren-dau-co"), alt: "Ruka v černé rukavici namáčí špičku akrylového štětce do dózy s růžovým akrylovým práškem, na špičce štětce kulatá lesklá kulička akrylu" } },
        { p: "Ze čtyř úprav je akryl nejtvrdší. Délku zvládá snadno, takže se hodí pro ty, kdo chtějí dlouhé a odolné nehty. Na druhé straně má tekutina výrazný zápach a salon, který s akrylem pracuje, potřebuje odsávání přímo u stolu. Akryl také vyžaduje pravidelné doplňování, obvykle každé 2–3 týdny, protože jak nehet roste, akryl se posouvá dopředu a nehet je shora těžký." },
        { img: { src: img("bo-mong-dap-bot-mau-hong-tu-nhien"), alt: "Ruce klientky na krémovém polštářku pod ruce, deset akrylových nehtů v přírodní růžové s rovnoměrným jemně hranatým tvarem", caption: "Akryl může vypadat velmi přirozeně. Nemusí být dlouhý ani tlustý." } },
        { p: "Akryl se v acetonu rozpouští, ale mnohem pomaleji než gel. Designérka akryl zbrousí, obalí ho k odmáčení a pak jemně odsune to, co změklo. To je práce pro salon, ne pro domácí pokusy. Technika je popsána v článku [co jsou akrylové nehty](lesson:dap-bot-hieu-dung)." },
      ],
    },
    {
      id: "co-je-gel-x",
      title: "Co je Gel-X?",
      blocks: [
        { p: "Gel-X je hotově vytvarovaný tip z měkkého gelu, který zakryje celý nehet. Designérka vybere vhodnou velikost pro každý nehet, nasadí ho na přírodní nehet a připevní gelem. Protože jsou tipy předem vytvarované, mají všech deset nehtů stejný tvar a návštěva bývá rychlejší než stavění každého nehtu po vrstvách." },
        { p: "Gel-X se sundává odmočením. Je to dobrá volba, pokud chcete deset dokonale stejných nehtů a nechcete v salonu sedět dlouho." },
        { h3: "Gel potřebuje lampu, akryl ne" },
        { p: "Gel lak, BIAB i gel, kterým se Gel-X připevňuje, tvrdnou jen v lampě. Lampa musí být typu, který určuje výrobce produktu, a používá se po celou předepsanou dobu. Pokud vám v lampě prsty pálí nebo je cítíte horké, řekněte to designérce: na pár sekund ruku vytáhnout a zase vložit je v pořádku, nemusíte zatínat zuby." },
        { img: { src: img("ho-den-led-cho-gel-cung-lai"), alt: "Ruka klientky leží naplocho uvnitř bílé kopulovité LED lampy na nehty, svítící fialově, na mramorovém stole" } },
      ],
    },
    {
      id: "gelove-nebo-akrylove-nehty-vybirejte-podle-vlastnich-nehtu",
      title: "Gelové nebo akrylové nehty? Vybírejte podle vlastních nehtů",
      blocks: [
        { p: "Nevybírejte podle nejhezčí fotky na internetu. Vybírejte podle svých přírodních nehtů a podle toho, jak každý den používáte ruce. Tvar je samostatná volba, viz [5 tvarů nehtů na jedné ruce](lesson:5-dang-mong)." },
        {
          ul: [
            "**Zdravé nehty, rádi často měníte barvu:** gel lak.",
            "**Tenké nehty, které se snadno lámou, chcete přirozenou délku:** BIAB.",
            "**Chcete dlouhé, tvrdé nehty, které snesou údery:** akryl.",
            "**Chcete stejný tvar na všech nehtech, hotový rychle:** Gel-X.",
          ],
        },
        { p: "Pokud jsou vaše nehty tenké, bolavé, změněné barvou nebo na nich vidíte cokoli neobvyklého, vyčkejte se všemi čtyřmi úpravami a nejdřív se zeptejte lékaře nebo lékárníka. Kdy má smysl udělat pauzu, vysvětluje článek [potřebují nehty mezi gelovými manikúrami dýchat](lesson:mong-co-can-tho)." },
        { img: { src: img("tho-nail-tu-van-chon-loai-mong-cho-khach"), alt: "Nehtová designérka v krémovém topu a černých rukavicích drží klientce ruku a s úsměvem jí radí u mramorového stolu v elegantním salonu", caption: "Řekněte designérce, kde se vám nehty nejčastěji lámou a co rukama děláte. Lépe tak vybere než při hádání." } },
        { note: "Gel, BIAB, akryl nebo Gel-X: když se okraj začne odlupovat, neloupejte ho. Povlak se pevně spojuje s vrchní vrstvou nehtu, takže když ho odtrhnete, strhnete s ním kus přírodního nehtu. Viz [co loupání gel laku dělá s vašimi nehty](lesson:tu-cay-son-gel).", kind: "warn", title: "Odlupuje se? Nechte to být" },
      ],
    },
    {
      id: "nejdriv-se-zeptejte-potom-si-rezervujte",
      title: "Nejdřív se zeptejte, potom si rezervujte",
      blocks: [
        { p: "Nevíte, co se hodí na vaše nehty? Napište nejdřív salonu a pošlete fotku nehtů, jak vypadají teď. Ve VaraaAi se můžete salonu [zeptat v chatu](lesson:chat-voi-salon) a potom [rezervovat online](lesson:dat-lich-online): vyberete službu, vyberete čas a máte hotovo. Tato lekce pochází ze salonu Moja Beauty v Helsinkách, jeho služby najdete a rezervovat se můžete na [stránce rezervací salonu Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Jaký je rozdíl mezi BIAB a gel lakem?",
      a: "Gel lak je tenká, pružná barevná vrstva, která slouží hlavně k barvě a nehet nezpevní. BIAB je mnohem hustší stavební gel, který vytvrdne v nosnou konstrukci nad přírodním nehtem. Gel lak se hodí na zdravé nehty, BIAB na tenké nehty, které se lámou.",
    },
    {
      q: "Je na slabé nehty lepší BIAB, nebo gel lak?",
      a: "Tenké, měkké nehty, které se ohýbají a lámou, na tom bývají s BIAB lépe, protože stavební gel zabrání tomu, aby se nehet každý den ohýbal dozadu. BIAB nezrychlí růst nehtů a nenapraví je, jen je chrání, aby mohly růst a nelámaly se.",
    },
    {
      q: "Co vydrží déle, akryl, nebo gel lak?",
      a: "Akryl je nejtvrdší z běžných úprav nehtů a délku zvládá snadno. Gel lak je tenký a pružný a při správném provedení vypadá dobře zhruba tři týdny. Akryl vyžaduje pravidelné doplňování, obvykle každé 2–3 týdny, protože nehet roste a akryl se posouvá dopředu.",
    },
    {
      q: "Co je Gel-X a čím se liší od akrylu?",
      a: "Gel-X je hotově vytvarovaný měkký gelový tip, který se nasadí na přírodní nehet a připevní gelem, takže všech deset nehtů je stejných a práce je rychlá. U akrylu designérka vytvaruje každý nehet z prášku smíchaného s tekutinou a ten tvrdne na vzduchu. Gel-X se sundává odmočením.",
    },
    {
      q: "Jak dlouho vydrží BIAB do doplnění?",
      a: "Doplnění je obvykle na řadě každé 3–4 týdny, protože nehet roste a gel se posouvá ke špičce, takže je nehet shora těžký a snáze se zlomí. Pokud je stará vrstva ještě dobře přilnutá, designérka ji zbrousí na tenčí a doplní novou část bez sundávání všeho.",
    },
    {
      q: "Můžu gel, BIAB nebo akryl sundat doma?",
      a: "Neloupejte ho ani neodtrhávejte. Tyto povlaky se pevně spojují s vrchní vrstvou nehtu, takže když je odtrhnete, strhnete s nimi i přírodní nehet. Nechte je sundat v salonu: zbrousí se a odmočí odlakovačem podle pokynů výrobce.",
    },
  ],
  related: ["5-dang-mong", "tu-cay-son-gel", "mong-co-can-tho", "builder-gel-hieu-dung"],
};

export default article;

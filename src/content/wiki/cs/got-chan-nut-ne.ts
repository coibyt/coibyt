import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/got-chan-nut-ne/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "popraskane-paty",
  lesson: "got-chan-nut-ne",
  category: "tips",
  title: "Popraskané paty v zimě: každodenní péče doma a pravidelná pedikúra v salonu",
  metaTitle: "Popraskané paty: péče doma a spa pedikúra v salonu",
  metaDescription:
    "Popraskané paty v zimě: výživný krém a bavlněné ponožky každý večer, pravidelná spa pedikúra na silnou kůži, proč nepoužívat žiletku a kdy k odborníkovi.",
  keyword: "popraskané paty",
  keywords: ["suché popraskané paty v zimě", "jak doma změkčit popraskané paty", "krém na nohy a ponožky přes noc", "mohu si paty holit žiletkou", "jak často chodit na pedikúru", "kdy s popraskanými patami k odborníkovi"],
  excerpt: "Suché, popraskané paty změknou nejrychleji, když spojíte dvě věci: pár minut péče každý večer a občas spa pedikúru v salonu. A dvě věci, kterým se vyhnout, a kdy jít k odborníkovi.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("thoa-kem-duong-got-chan-o-nha-buoi-toi"),
    alt: "Žena v pleteném oblečení sedí na pohovce a nanáší tlustou vrstvu bílého krému na patu, za ní na područce visí pár bílých bavlněných ponožek",
  },
  takeaways: [
    "**Doma, každý večer:** výživný krém na paty a přes noc bavlněné ponožky.",
    "**V salonu, pravidelně,** například jednou za měsíc: silná kůže se bezpečně opilovává, následuje maska a masáž.",
    "**Neholte si paty žiletkou:** hrozí říznutí a hlubší praskliny.",
    "**Nevynechávejte hydratační krém** po ošetření pat, jinak rychle zase vyschnou.",
    "Praskliny, které jsou **hluboké, bolestivé, krvácející, oteklé nebo zarudlé**, patří odborníkovi na péči o nohy (ve Finsku jalkahoitaja) nebo lékaři.",
  ],
  intro: [
    "Popraskané paty se každou zimu objevují u spousty lidí: kůže ztvrdne a vyschne, kolem okraje paty se objeví drobné praskliny a drsné okraje se zachytávají o ponožky. Většina lidí si vybere jeden přístup, buď o nohy pečuje doma, nebo se občas objedná na pedikúru. Ve skutečnosti mají obě věci jiný úkol a nejlépe fungují společně.",
    "Tento článek vychází z lekce „Popraskané paty: domácí péče a spa pedikúra v salonu“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, což jsou krátká videa ze salonu Moja Beauty v Helsinkách. Na konci budete vědět, co dělat každý večer, co pro vaše paty dělá salon, dvě věci, kterým se vyhnout, a které příznaky znamenají, že je čas na odborníka.",
  ],
  sections: [
    {
      id: "proc-paty-v-zime-praskaji",
      title: "Proč paty v zimě praskají",
      blocks: [
        { p: "Paty nesou při každém kroku vaši plnou váhu, takže kůže je tam silnější než kdekoli jinde. Dokud má dost vlhkosti, zůstává silná kůže pružná. Jakmile vyschne, ztuhne. Při každém došlápnutí se pata trochu rozevře a ztuhlá kůže se s ní nedokáže natáhnout, takže na okraji praskne." },
        { p: "Zima kůži vysušuje rychleji: celý den zavřená obuv a vytápěný, suchý vzduch uvnitř. Čím silnější suchá vrstva, tím snáz praská. Proto má péče o paty dvě části: každý den udržovat kůži hydratovanou a čas od času bezpečně ztenčit silnou vrstvu." },
      ],
    },
    {
      id: "pece-doma-a-salon-kazde-ma-svuj-ukol",
      title: "Péče doma a salon: každé má svůj úkol",
      blocks: [
        {
          table: {
            head: ["", "Doma", "V salonu"],
            rows: [
              ["Jak často", "Každý večer", "Pravidelně, např. měsíčně"],
              ["Co", "Výživný krém, přes noc bavlněné ponožky", "Opilování silné kůže, maska, masáž"],
              ["Nedělat", "Holit paty žiletkou", "Po ošetření nevynechat hydrataci"],
            ],
          },
        },
        { p: "Domácí péče je hydratační část: malá práce, dělaná denně. Salon se stará o silnou kůži, která vyžaduje správné nástroje a zkušenou ruku, takže se dělá jednou za několik týdnů. Samotný krém má potíže proniknout silnou vrstvou tvrdé kůže a samotná návštěva salonu dlouho nevydrží, pokud paty potom nedostávají krém." },
        { img: { src: img("dua-lop-da-day-o-got-chan-tai-tiem"), alt: "Stylistka v černých nitrilových rukavicích drží klientce kotník a kovovým pilníkem na nohy pilníkuje patu, noha spočívá na podložce pokryté ručníkem ve světlém salonu", caption: "V salonu se silná kůže na patě postupně a bezpečně opilovává." } },
      ],
    },
    {
      id: "co-pro-vase-paty-dela-spa-pedikura",
      title: "Co pro vaše paty dělá spa pedikúra",
      blocks: [
        { p: "Spa pedikúra obvykle začíná koupelí nohou, která kůži změkčí. Stylistka pak pilníkem na nohy opilovává silnou kůži na patách, po troškách, a přestane, jakmile je povrch hladký. Cílem nejsou paty jako dětské, ale odstranění přebytečné tvrdé kůže, která stále rozevírá okraj." },
        { p: "Potom následuje hydratační maska a masáž. Maska pomáhá čerstvě vyhlazené kůži udržet vlhkost a masáž nohy uvolní. Celý rozpis šedesátiminutového ošetření najdete v článku [zimní pedikúra](lesson:pedicure-mua-dong)." },
        { img: { src: img("massage-kem-duong-vao-got-chan-mem"), alt: "Ruka v bledé rukavici vmasírovává krém do měkké, zářivé paty klientky, noha spočívá na bílém ručníku" } },
        { p: "Jak často? Lekce doporučuje chodit pravidelně, například jednou za měsíc. Pokud máte paty velmi suché, může vám stylistka po jejich prohlédnutí navrhnout jiný rytmus." },
      ],
    },
    {
      id: "dve-veci-ktere-nedelat",
      title: "Dvě věci, které nedělat",
      blocks: [
        { h3: "Holení pat žiletkou" },
        { p: "Žiletka řeže rychle a těžko poznáte, jak hluboko jste zašli. Jedno uklouznutí a kůže je říznutá a tenké nebo narušené místo může prasknout hlouběji než předtím. Pokud chcete něco dělat doma sami, použijte jen pilník na nohy, lehce, na suchou kůži." },
        { h3: "Vynechání hydratace po ošetření" },
        { p: "Po pilování je nově odhalená kůže tenčí a rychle ztrácí vlhkost. Bez krému jsou paty během pár dní zase drsné. Krém hned po ošetření a pak každý večer udrží výsledek." },
        { note: "Neodtrhávejte ani nestrhávejte kousky suché kůže. Odtržením můžete strhnout i zdravou kůži a místo bude bolet.", kind: "tip" },
      ],
    },
    {
      id: "kdy-k-odbornikovi",
      title: "Kdy k odborníkovi",
      blocks: [
        { p: "Salonní spa pedikúra je pro paty, které jsou suché, drsné nebo mírně popraskané na jinak zdravé kůži. Některé znaky znamenají, že už nejde o kosmetickou záležitost:" },
        {
          ul: [
            "Praskliny, které jsou hluboké nebo při chůzi bolí.",
            "Praskliny, které krvácejí.",
            "Otok nebo zarudnutí kolem praskliny.",
          ],
        },
        { note: "Pokud si něčeho z toho všimnete, navštivte odborníka na péči o nohy, ve Finsku jalkahoitaja (regulované zdravotnické povolání), nebo lékaře. Pokud máte cukrovku nebo špatný krevní oběh v nohou, než začnete s domácí péčí o nohy, včetně pilování, zeptejte se odborníka.", kind: "warn", title: "Práce pro odborníka" },
        { p: "Pokud vaše paty vykazují tyto znaky, když přijdete na pedikúru, zkušená stylistka vám navrhne, abyste nejdřív navštívili odborníka, místo aby pokračovala. To je správné rozhodnutí, protože salon krásy zdravotní potíže neléčí." },
      ],
    },
    {
      id: "rezervace-spa-pedikury",
      title: "Rezervace spa pedikúry",
      blocks: [
        { p: "Moja Beauty nabízí 60minutovou spa pedikúru (Spa-jalkahoito) v salonech Kamppi, Hakaniemi a Sörnäinen v Helsinkách. Ve VaraaAi se můžete [rezervovat v salonu Moja Beauty](/b/moja-beauty): vyberete službu, vyberete čas a máte hotovo. Aby v chladu nevysychaly ani ruce a nehty, přečtěte si [zimní péči o nehty a řasy](lesson:mi-mong-mua-dong)." },
      ],
    },
  ],
  howTo: {
    title: "Večerní péče o popraskané paty doma",
    id: "vecerni-pece-o-popraskane-paty-doma",
    lead: "Pět minut před spaním, každý večer.",
    supplies: ["Výživný krém na nohy", "Pár čistých bavlněných ponožek", "Ručník"],
    steps: [
      { name: "Osušte si nohy", text: "Po sprše nebo koupeli nohou si nohy důkladně osušte, i mezi prsty." },
      { name: "Naneste na paty výživný krém", text: "Použijte dostatek výživného krému, aby pokryl paty a zejména okraj, kde praskliny obvykle začínají. Hustý krém zůstane na kůži déle než lehké mléko." },
      { name: "Vmasírujte ho", text: "Jemně masírujte malými krouživými pohyby kolem paty a chodidla asi minutu. Není třeba drhnout." },
      { name: "Přes noc bavlněné ponožky", text: "Navlékněte čisté bavlněné ponožky a jděte spát. Ponožky udrží krém na kůži, ne na prostěradle, a celou noc zahřívají nohy.", image: { src: img("di-tat-cotton-qua-dem-sau-khi-thoa-kem"), alt: "Nohy v bílých žebrovaných bavlněných ponožkách na krémové pletené dece vedle tuby s krémem na nohy v teplém světle lampičky u postele" } },
    ],
    after: "pece-doma-a-salon-kazde-ma-svuj-ukol",
  },
  faq: [
    {
      q: "Proč mi paty v zimě praskají?",
      a: "Kůže na patách je silná a nese vaši váhu. Zavřená obuv a suchý, vytápěný vzduch ji vysouší, silná vrstva ztuhne a když se pata při chůzi rozevře, ztuhlá kůže na okraji praskne.",
    },
    {
      q: "Jak doma pečovat o popraskané paty?",
      a: "Každý večer si osušte nohy, naneste na paty výživný krém, vmasírujte ho a přes noc noste bavlněné ponožky. Důležitější než drahý krém je dělat to každý večer.",
    },
    {
      q: "Můžu si paty holit žiletkou?",
      a: "Ne. Žiletka může kůži snadno říznout a praskliny prohloubit. Doma používejte jen pilník na nohy lehkou rukou a silnou tvrdou kůži nechte salonní stylistce.",
    },
    {
      q: "Jak často chodit na spa pedikúru při suchých patách?",
      a: "Pravidelně, například jednou za měsíc, a mezitím každý večer péče doma. Stylistka vám podle vašich pat může navrhnout jiný rytmus.",
    },
    {
      q: "Kdy s popraskanými patami k odborníkovi?",
      a: "Když jsou praskliny hluboké, bolestivé, krvácející, oteklé nebo zarudlé. Pak navštivte odborníka na péči o nohy (ve Finsku jalkahoitaja) nebo lékaře, místo abyste si rezervovali pedikúru.",
    },
    {
      q: "Mám cukrovku. Jak mám pečovat o paty?",
      a: "Než začnete s domácí péčí o nohy, včetně pilování pat, zeptejte se odborníka na péči o nohy nebo lékaře a při rezervaci pedikúry to salonu sdělte.",
    },
  ],
  related: ["pedicure-mua-dong", "mi-mong-mua-dong", "dau-duong-vien-mong", "spa-tay-chan-hieu-dung"],
};

export default article;

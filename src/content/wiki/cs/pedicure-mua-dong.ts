import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/pedicure-mua-dong/${name}.webp`;

const article: WikiArticle = {
  locale: "cs",
  slug: "zimni-pedikura",
  lesson: "pedicure-mua-dong",
  category: "tips",
  title: "Zimní pedikúra: co se děje při hodinovém ošetření nohou a proč ho vaše nohy potřebují",
  metaTitle: "Zimní pedikúra: 5 kroků ošetření dlouhého 60 minut",
  metaDescription:
    "Proč v zimě paty vysychají a hrubnou, pět kroků šedesátiminutové zimní pedikúry, proč se ztvrdlá kůže jemně pilníkuje a nestrouhá a jak pečovat doma.",
  keyword: "zimní pedikúra",
  keywords: ["suché paty v zimě", "co se děje při pedikúře", "kroky pedikúry", "60minutová spa pedikúra", "péče o nohy v zimě", "jak přes noc hydratovat nohy"],
  excerpt: "Celý den zavřená obuv a suchý vytápěný vzduch uvnitř: v zimě jsou paty nejdrsnější. Tady je pět kroků hodinové pedikúry a malý návyk, který udrží nohy doma jemné.",
  published: "2026-12-12",
  updated: "2026-12-12",
  hero: {
    src: img("doi-chan-son-mong-do-ben-tat-len-mua-dong"),
    alt: "Bosé nohy s bobulově červeným lakem na nehtech položené na bílém ručníku vedle tlustých pletených vlněných ponožek a hořící svíčky na dřevěné lavici",
  },
  takeaways: [
    "V zimě jsou vaše nohy celý den v zavřené obuvi a vzduch uvnitř je suchý, takže **paty vysychají a hrubnou snáze než v létě**.",
    "Pedikúra trvající asi **60 minut** má pět kroků: koupel, peeling, vyhlazení pat, nehty a hydratace.",
    "Nejdůležitější krok v zimě jsou **paty**: ztvrdlá kůže se pilníkuje jemně, nikdy příliš hluboko.",
    "Doma **každý večer natřete nohy krémem a navlékněte ponožky**, aby paty zůstaly měkké do další návštěvy.",
  ],
  intro: [
    "Zimní pedikúru je snadné vynechat. Nohy máte měsíce v ponožkách a botách a nikdo je nevidí. Přesto právě teď paty vysychají nejrychleji: celý den zavřená obuv, studený vzduch venku a teplý, suchý vzduch uvnitř. Kůže zhrubne, zachytává se o ponožky a na okrajích může začít praskat.",
    "Tento článek vychází z lekce „Zimní pedikúra: proč vaše nohy v zimě potřebují péči“ z kurzu „Moja Beauty: výběr stylů, bezpečnost a péče o ruce a nohy“ v VaraaAi Academy, což jsou krátká videa ze salonu Moja Beauty v Helsinkách. Na konci budete vědět, co se děje při hodinové pedikúře, k čemu každý krok slouží a co dělat doma mezi návštěvami.",
  ],
  sections: [
    {
      id: "proc-nohy-v-zime-vysychaji-a-hrubnou",
      title: "Proč nohy v zimě vysychají a hrubnou",
      blocks: [
        { p: "Kůže na chodidlech je silná, nese celou vaši váhu při každém kroku a nemá mazové žlázy jako obličej. To, jak je vláčná, hodně závisí na jejím okolí, a to je v zimě mnohem sušší." },
        {
          ul: [
            "**Celý den zavřená obuv:** nohy se v botách zahřejí a zvlhnou, a když si doma boty sundáte, vyschnou.",
            "**Vytápění uvnitř:** vzduch se ohřeje, ale nepřibude v něm vlhkost, takže kůže ztrácí vodu rychleji.",
            "**Mimo dohled:** když máte celou sezonu nohy v ponožkách, suchá vrstva na patách se hromadí, aniž byste si toho všimli.",
          ],
        },
        { p: "Suchá kůže na patách je tuhá a málo pružná, takže jak houstne, má sklon praskat na okraji. Pedikúra ve studených měsících tuto suchou vrstvu zmenší dřív, než se stane problémem." },
      ],
    },
    {
      id: "co-se-deje-pri-60minutove-pedikure",
      title: "Co se děje při 60minutové pedikúře",
      blocks: [
        { p: "Lekce rozděluje asi hodinovou pedikúru na pět kroků. Časy jsou přibližné; pokud máte velmi suché paty, může se na třetí krok věnovat větší část hodiny." },
        {
          table: {
            head: ["Krok", "Co se děje", "Asi"],
            rows: [
              ["1. Koupel nohou", "Teplá voda změkčí kůži a zahřeje nohy", "10 min"],
              ["2. Peeling", "Nárty a kotníky", "10 min"],
              ["3. Vyhlazení pat", "Suchá kůže se jemně pilníkuje, nikdy příliš hluboko", "15 min"],
              ["4. Nehty", "Zastřižené, vytvarované, nehtová kůžička upravená", "15 min"],
              ["5. Hydratace", "Výživný krém a masáž", "10 min"],
            ],
          },
        },
        { h3: "Krok 1: teplá koupel nohou" },
        { p: "Teplá voda změkčí kůži, zejména suchou vrstvu na patách, takže další kroky jsou šetrnější. Po studeném dni je to také chvíle, kdy se vám nohy konečně zahřejí a začnete se uvolňovat. Voda má být příjemně teplá, ne horká." },
        { img: { src: img("ngam-chan-nuoc-am-trong-bon-pedicure"), alt: "Nohy namočené v bílé pedikúrní vaně s teplou pěnivou vodou, na které plavou plátky pomeranče, a složený bílý ručník na okraji", caption: "První krok: teplá voda změkčí kůži před ošetřením pat." } },
        { h3: "Krok 2: jemný peeling nártů a kotníků" },
        { p: "Stylistka lehce vmasíruje peeling do nártů a kotníků. Kůže je tu mnohem tenčí než na patách, takže stačí lehká ruka k odstranění suchých šupinek a ke snazšímu rozetření krému v posledním kroku." },
        { h3: "Krok 3: vyhlazení pat, klíčový krok v zimě" },
        { p: "Na tento krok klade lekce největší důraz. Stylistka suchou kůži na patách opilovává pilníkem na nohy, dokud povrch není hladký, a pak přestane. Paty nemusí vypadat jako dětské. Střední vrstva silnější kůže je přirozená výplň, díky které je chůze pohodlná." },
        { img: { src: img("dua-nhe-da-kho-o-got-chan"), alt: "Ruce v černých nitrilových rukavicích jemně pilují suchou kůži na patě klientky kovovým pilníkem na nohy, zatímco noha leží na bílém ručníku", caption: "Suchá kůže se pilníkuje jemně a pilování skončí, jakmile je pata hladká." } },
        { p: "Proč ji neodstranit celou? Příliš hluboké pilování může kůži odřít a chůze pak bolí, a tenká kůže pod ní zase rychle vyschne a popraská. Jemné, pravidelné vyhlazování dá lepší výsledek během celé zimy." },
        { h3: "Krok 4: nehty na nohou a nehtová kůžička" },
        { p: "Nehty na nohou se zastřihnou a opilují do úhledného tvaru a okolí nehtu se upraví. Upravené nehty na nohou netlačí do bot a nedělají díry do ponožek, což v zimních botách poznáte rychle." },
        { img: { src: img("dua-mong-chan-gon-gang"), alt: "Stylistka v černých rukavicích drží klientce palec u nohy a pilníkem pilníkuje nehet nad bílým ručníkem" } },
        { h3: "Krok 5: výživný krém a masáž" },
        { p: "Pedikúra končí tím, že se do pat a chodidel vmasíruje výživný krém. Krém udržuje čerstvě vyhlazenou kůži hydratovanou a masáž uvolní nohy, než se vrátí do zimních bot." },
        { img: { src: img("thoa-kem-duong-dac-va-massage-gan-ban-chan"), alt: "Stylistka v černých rukavicích vmasírovává bílý krém do paty a chodidla klientky, vedle nohy leží na dřevěném stole pár šedých vlněných ponožek", caption: "Výživný krém udržuje nově vyhlazenou kůži měkkou." } },
      ],
    },
    {
      id: "doma-mezi-pedikurami",
      title: "Doma mezi pedikúrami",
      blocks: [
        { p: "Po pedikúře máte paty hned měkké, ale jak dlouho to vydrží, závisí na tom, co děláte doma. Rada z lekce je krátká: každý večer krém, pak ponožky." },
        {
          ol: [
            "Večer po sprše si nohy dobře osušte, i mezi prsty.",
            "Na paty a chodidla naneste výživný krém na nohy a vmasírujte ho.",
            "Navlékněte čisté ponožky, aby krém zůstal na nohou a ne na ložním prádle a paty zůstaly přes noc hydratované.",
          ],
        },
        { note: "Krém na nohy mějte na nočním stolku. Když ho každý večer vidíte, návyk se uchytí mnohem snáz.", kind: "tip", title: "Malý trik" },
        { p: "Pokud už paty začaly praskat, článek o [popraskaných patách](lesson:got-chan-nut-ne) vysvětluje, jak spolu fungují domácí péče a salonní pedikúra a kdy se místo toho obrátit na odborníka. V chladu vysychají i ruce a nehty, viz [zimní péče o nehty a řasy](lesson:mi-mong-mua-dong) a [olejíček na nehtovou kůžičku](lesson:dau-duong-vien-mong)." },
      ],
    },
    {
      id: "kdy-se-nejdriv-zeptat-odbornika",
      title: "Kdy se nejdřív zeptat odborníka",
      blocks: [
        { note: "Pokud máte cukrovku nebo špatný krevní oběh v nohou, než začnete s domácí péčí o nohy, zeptejte se odborníka na péči o nohy (ve Finsku jalkahoitaja, regulované zdravotnické povolání) nebo lékaře a při rezervaci to salonu sdělte. Hluboké, bolestivé, krvácející, oteklé nebo zarudlé praskliny patří k odborníkovi na péči o nohy nebo k lékaři, ne na kosmetickou pedikúru.", kind: "warn", title: "Bezpečnost na prvním místě" },
        { p: "Salonní pedikúra je péče o zdravou kůži a nehty. V čistém salonu se kovové nástroje sterilizují a pedikúrní vana se po každé klientce čistí a můžete se na to klidně zeptat. Stranu stylistky u spa pedikúry popisuje článek [co je spa pedikúra](lesson:spa-tay-chan-hieu-dung)." },
        { p: "Moja Beauty v Helsinkách nabízí 60minutovou spa pedikúru (Spa-jalkahoito). Ve VaraaAi se můžete [rezervovat v salonu Moja Beauty](/b/moja-beauty): vyberete službu, vyberete čas a máte hotovo." },
      ],
    },
  ],
  faq: [
    {
      q: "Potřebuji v zimě pedikúru, když mám nohy pořád v ponožkách?",
      a: "Ano. Zavřená obuv a suchý vytápěný vzduch jsou přesně důvod, proč jsou paty v zimě sušší a drsnější než v létě. Suchá vrstva se hromadí nepozorovaně, až paty začnou na okrajích praskat.",
    },
    {
      q: "Co se děje při pedikúře?",
      a: "Pedikúra trvající asi 60 minut má pět kroků: teplá koupel nohou, jemný peeling nártů a kotníků, vyhlazení pat, zastřižení a vytvarování nehtů s úpravou nehtové kůžičky a nakonec výživný krém s masáží.",
    },
    {
      q: "Má se z pat odstranit všechna ztvrdlá kůže?",
      a: "Ne. Suchá kůže se má jen jemně pilníkovat, dokud pata není hladká. Příliš hluboké pilování může kůži odřít, takže chůze bolí, a tenká kůže pod ní zase rychleji vyschne a popraská.",
    },
    {
      q: "Jak často v zimě chodit na pedikúru?",
      a: "Pravidelně, například zhruba jednou za měsíc, a mezitím každý večer krém na paty. Stylistka vám po prohlédnutí nohou může navrhnout jiný rytmus.",
    },
    {
      q: "Jak pečovat o nohy po pedikúře?",
      a: "Každý večer si osušte nohy, na paty a chodidla naneste výživný krém a na noc navlékněte čisté ponožky. Tento malý návyk udrží paty měkké mnohem déle po návštěvě salonu.",
    },
    {
      q: "Můžu na pedikúru, když mám cukrovku?",
      a: "Nejdřív se zeptejte odborníka na péči o nohy nebo lékaře a při rezervaci to salonu sdělte. O nohy postižené cukrovkou nebo špatným oběhem je třeba pečovat podle rady někoho kvalifikovaného.",
    },
  ],
  related: ["got-chan-nut-ne", "mi-mong-mua-dong", "dau-duong-vien-mong", "spa-tay-chan-hieu-dung"],
};

export default article;

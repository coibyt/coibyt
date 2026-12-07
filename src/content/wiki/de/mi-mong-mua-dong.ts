import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-mong-mua-dong/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "nagelpflege-im-winter-wimpern",
  lesson: "mi-mong-mua-dong",
  category: "tips",
  title: "Nagelpflege im Winter und Wimpernpflege: 4 Gewohnheiten gegen trockene, brüchige Nägel und Wimpern",
  metaTitle: "Nagelpflege im Winter: gegen trockene Nägel und Wimpern",
  metaDescription:
    "Nagelpflege im Winter: abends Nagelhautöl, draußen Handschuhe, Handcreme nach dem Waschen, keine heiße Luft an die Augen und feuchtere Luft in geheizten Räumen.",
  keyword: "Nagelpflege im Winter",
  keywords: [
    "brüchige Nägel im Winter",
    "Wimpern im Winter pflegen",
    "Niednägel im Winter",
    "Nagelhautöl wann auftragen",
    "Luftbefeuchter Haut und Wimpern",
    "trockene Wimpern durch Heizungsluft",
  ],
  excerpt: "Draußen Kälte, drinnen trockene Heizungsluft: Nägel brechen, die Haut daneben reißt ein, und Wimpern werden spröde. Vier einfache Gewohnheiten für die ganze kalte Jahreszeit.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-mac-ao-khoac-mua-dong-tai-quay-salon-helsinki"),
    alt: "Eine blonde Frau im cremefarbenen Anzug mit einem Notizbuch spricht an einem steinernen Empfangstresen in einem hellen Studio mit einer Kundin in Wollmantel und Schal",
  },
  takeaways: [
    "**Jeden Abend** Öl in die Nagelhaut und auf die Nageloberfläche einmassieren: Die Haut bleibt weich, es gibt weniger Niednägel, und der Nagel wird biegsamer und bricht seltener.",
    "**Draußen in der Kälte** immer Handschuhe tragen; **nach jedem Händewaschen** gleich eine dünne Schicht Handcreme auftragen.",
    "**Auch Wimpern** werden durch Kälte und Heizung trockener und spröder: täglich bürsten, heiße Luft von den Augen fernhalten und nicht zu lange in der Sauna sitzen.",
    "**In geheizten Räumen** hilft ein kleiner Luftbefeuchter viel.",
    "**Trinken Sie genug Wasser**, damit Haut, Nägel und Wimpern weniger austrocknen.",
  ],
  intro: [
    "An Nagelpflege im Winter denken viele erst, wenn ein Nagel gebrochen ist und die Haut daneben eingerissen ist und brennt. Wo die Winter lang sind, wie in Finnland, ist die Luft kalt und trocken zugleich. Draußen weht eisiger Wind, drinnen trocknet die Heizung die Luft noch weiter aus. Nägel verlieren ihre Elastizität und brechen leicht, und auch Wimpern, eigene wie Extensions, werden spröde.",
    "Dieser Artikel folgt der Lektion „Keep lashes and nails from drying out in winter“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, kurzen Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Die Lektion läuft auf vier Gewohnheiten hinaus: Nagelhautöl, Handschuhe, Wimpernpflege fern von Hitze und feuchtere Raumluft. Danach wissen Sie, was Sie jeden Tag tun und warum jede Gewohnheit hilft.",
  ],
  sections: [
    {
      id: "warum-naegel-im-winter-brechen",
      title: "Warum Nägel im Winter trocken und brüchig werden",
      blocks: [
        { p: "Nägel und die Haut drumherum brauchen etwas Feuchtigkeit, um elastisch zu bleiben. Ist die Luft kalt und trocken, geht diese Feuchtigkeit schneller verloren. Trockene Nägel werden hart und spröde, sodass schon ein leichter Stoß reicht, damit sie einreißen oder die Spitze sich spaltet. Trockene Haut am Nagel reißt ein und bildet leicht Niednägel." },
        { img: { src: img("phu-nu-mac-ao-khoac-di-tren-pho-troi-lanh"), alt: "Eine Frau im kamelfarbenen Wollmantel geht über eine Straße mit Kopfsteinpflaster und schaut auf ihr Handy, hinter ihr ein Geschäft mit pflaumenroter Markise", caption: "Draußen kalter Wind, drinnen Heizung: Hände, Nägel und Wimpern trocknen den ganzen Tag aus." } },
        { p: "Die Heizung verstärkt das, weil die Luft wärmer wird, ohne mehr Wasserdampf aufzunehmen. Auch häufiges Händewaschen, vor allem mit heißem Wasser und Seife, nimmt der Haut ihre natürlichen Fette." },
      ],
    },
    {
      id: "nagelhautoel-jeden-abend",
      title: "Gewohnheit 1: jeden Abend Nagelhautöl",
      blocks: [
        { p: "Geben Sie jeden Abend vor dem Schlafengehen einen Tropfen Öl auf Nagelhaut und Nageloberfläche und massieren Sie es sanft ein. Die Haut um die Nägel wird weicher und bildet weniger Niednägel. Die Nägel werden biegsamer und brechen seltener." },
        { img: { src: img("nho-dau-duong-len-da-quanh-mong"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen träufelt mit einer Pipette einen Tropfen goldenes Nagelhautöl auf den ovalen Nagel einer Kundin mit milchig rosa Gellack" } },
        { p: "Die Gewohnheit wirkt bei jeder Art von Nagel: unlackiert, mit normalem Nagellack, mit Gellack oder BIAB. Bei Gel verhindert das Öl, dass die Haut direkt am Rand des Gels austrocknet, einreißt und sich schält, und Sie haben weniger Anlass, an diesem Rand herumzuspielen. Warum regelmäßiges Ölen mehr bringt als eine Pause, erklärt der Artikel [Nägel atmen lassen](lesson:mong-co-can-tho)." },
        { note: "Stellen Sie das Fläschchen Nagelhautöl neben das Bett oder die Zahnbürste. Wer es jeden Abend sieht, vergisst es viel seltener.", kind: "tip", title: "Kleiner Tipp" },
      ],
    },
    {
      id: "handschuhe-und-handcreme",
      title: "Gewohnheit 2: draußen Handschuhe, nach dem Waschen Handcreme",
      blocks: [
        { p: "Tragen Sie draußen in der Kälte immer Handschuhe. Sie halten die Hände warm und den Wind ab, sodass die kalte Luft Haut und Nägel nicht den ganzen Weg über austrocknet." },
        { p: "Tragen Sie nach jedem Händewaschen gleich eine dünne Schicht Handcreme auf. Eine dünne Schicht reicht; die Hände sollen sich nicht rutschig anfühlen. Beim Spülen und Wäschewaschen tragen Sie zusätzlich Gummihandschuhe: Sie schützen die Hände vor dem Austrocknen und verhindern, dass Wasser und Spülmittel Gelnägel früh abheben lassen, wie der Artikel [warum sich Gelnägel lösen](lesson:5-thoi-quen-gel-bong) erklärt." },
        { img: { src: img("thoa-kem-duong-tay-sau-khi-rua-tay"), alt: "Zwei schwarz behandschuhte Hände verteilen weiße Handcreme auf dem Handrücken einer Kundin, deren Hand auf einem cremefarbenen Handkissen liegt", caption: "Eine dünne Schicht Handcreme nach jedem Waschen verhindert, dass die Haut einreißt." } },
      ],
    },
    {
      id: "wimpern-im-winter",
      title: "Gewohnheit 3: Wimpern im Winter pflegen, fern von Hitze",
      blocks: [
        { p: "Auch Wimpern werden in der Kälte trockener und spröder, ebenso, wenn Sie lange nah an einer heißen Heizung sitzen. Die Lektion nennt drei Dinge:" },
        {
          table: {
            head: ["Das tun", "Warum"],
            rows: [
              ["Wimpern täglich mit einer sauberen Bürste bürsten", "Sie bleiben ordentlich, verheddern und verdrehen sich nicht"],
              ["Heiße Luft von den Augen fernhalten", "Hitze macht Wimpern trockener und spröder"],
              ["Nicht zu lange in der Sauna sitzen", "Lange große Hitze trocknet Wimpern aus"],
            ],
          },
        },
        { img: { src: img("chai-mi-bang-choi-sach"), alt: "Nahaufnahme einer Wimpernstylistin mit schwarzen Handschuhen, die die Wimpern einer Kundin mit einem schwarzen Wimpernbürstchen bürstet, die Augen der Kundin sind geschlossen, unter dem Auge liegt ein weißes Pad", caption: "Bürsten Sie die Wimpern jeden Tag sanft mit einer sauberen Bürste." } },
        { p: "Richten Sie beim Föhnen die heiße Luft vom Gesicht weg. Tragen Sie eine Wimpernverlängerung, zeigt der Artikel [Wimpernverlängerung waschen](lesson:rua-mi-noi-tai-nha), wie Sie sie zu Hause reinigen und bürsten, und was Sie nach einem Wimperntermin meiden, steht in [Wimpernverlängerung Pflege](lesson:cham-soc-sau-lam-mi). Frisch laminierte Brauen brauchen ebenfalls regelmäßige Pflege; mehr dazu unter [Brow Lamination Pflege](lesson:giu-nep-brow-lamination)." },
      ],
    },
    {
      id: "raumluft",
      title: "Gewohnheit 4: feuchtere Raumluft und genug Wasser",
      blocks: [
        { p: "Läuft die Heizung, wird die Raumluft sehr trocken. Ein kleiner Luftbefeuchter im Schlaf- oder Arbeitszimmer hilft viel: Haut, Lippen, Nägel und Wimpern trocknen über Nacht weniger aus." },
        { img: { src: img("may-tao-am-nho-trong-phong"), alt: "Ein kleiner cremefarbener Luftbefeuchter gibt auf einer Fensterbank aus Marmor feinen Nebel ab, daneben eine Vase mit weißen Blumen und ein cremefarbener Sessel" } },
        { p: "Die Lektion ergänzt noch etwas Einfaches: Trinken Sie genug Wasser. Ist der Körper gut mit Flüssigkeit versorgt, trocknen Haut, Nägel und Wimpern weniger aus." },
        { note: "Ist die Haut an einem Nagel tief eingerissen, gerötet, geschwollen oder schmerzhaft, oder ist ein Nagel ungewöhnlich verfärbt, geht es nicht mehr nur um Trockenheit durch das Wetter. Fragen Sie eine Ärztin, einen Arzt oder in der Apotheke, bevor Sie sich die Nägel machen lassen.", kind: "warn", title: "Wenn es mehr ist als Trockenheit" },
      ],
    },
    {
      id: "termin-nach-dem-winter",
      title: "Trockene Nägel oder spröde Wimpern nach dem Winter? Termin buchen",
      blocks: [
        { p: "Sind Ihre Nägel nach den kalten Monaten trocken und brechen, oder wirken Ihre Wimpern spröde, lassen Sie eine Fachkraft persönlich draufschauen und sich beraten, was als Nächstes sinnvoll ist, von der Nagelpflege bis zum Auffüllen der Wimpern. Bei VaraaAi [buchen Sie online](lesson:dat-lich-online), indem Sie Behandlung und Uhrzeit wählen, und fertig. Die Lektion stammt von Moja Beauty in Helsinki; dort buchen Sie über [die Buchungsseite von Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Warum brechen Nägel im Winter leichter?",
      a: "Kalte, trockene Luft draußen und Heizungsluft drinnen entziehen den Nägeln und der Haut drumherum Feuchtigkeit. Trockene Nägel werden hart und spröde und reißen und spalten leicht. Nagelhautöl jeden Abend und Handschuhe draußen halten die Nägel elastisch, sodass sie seltener brechen.",
    },
    {
      q: "Wann sollte man Nagelhautöl auftragen?",
      a: "Jeden Abend Öl auf Nagelhaut und Nageloberfläche geben und sanft einmassieren. Die Haut um die Nägel wird weicher und bildet weniger Niednägel, und die Nägel werden biegsamer. Das funktioniert auch, während Sie Gellack tragen.",
    },
    {
      q: "Was hilft gegen trockene, rissige Hände im Winter?",
      a: "Tragen Sie draußen in der Kälte Handschuhe und nach jedem Händewaschen gleich eine dünne Schicht Handcreme. Beim Spülen und Wäschewaschen tragen Sie Gummihandschuhe, damit die Hände nicht lange in Wasser und Spülmittel sind.",
    },
    {
      q: "Wie pflege ich meine Wimpern im Winter?",
      a: "Wimpern werden in der Kälte und nah an heißer Heizung trockener und spröder. Bürsten Sie sie jeden Tag mit einer sauberen Bürste, halten Sie heiße Luft von den Augen fern und sitzen Sie nicht zu lange in der Sauna.",
    },
    {
      q: "Hilft ein Luftbefeuchter für Haut, Nägel und Wimpern?",
      a: "Ja. Läuft die Heizung, ist die Raumluft sehr trocken, und ein kleiner Luftbefeuchter hilft viel. Trinken Sie dazu genug Wasser, trocknen Haut, Nägel und Wimpern weniger aus.",
    },
  ],
  related: ["mong-co-can-tho", "5-thoi-quen-gel-bong", "cham-soc-sau-lam-mi", "giu-nep-brow-lamination"],
};

export default article;

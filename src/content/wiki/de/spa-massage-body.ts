import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-massage-body/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "ganzkoerpermassage-ablauf-schritte",
  lesson: "spa-massage-body",
  category: "spa",
  title: "Ganzkörpermassage: Ablauf in 13 Schritten für Rücken, Schultern, Beine und Arme",
  metaTitle: "Ganzkörpermassage Ablauf: 13 Schritte vom Rücken zu den Beinen",
  metaDescription:
    "Ganzkörpermassage Ablauf im Spa: Beratung, Abdecken, Rückenstreichungen, Schultern kneten, Schulterblätter, Beine, Umdrehen, Arme und Aufräumen.",
  keyword: "Ganzkörpermassage Ablauf",
  keywords: [
    "Ganzkörpermassage Schritte",
    "Rückenmassage Anleitung",
    "Massage richtig abdecken",
    "Beine Richtung Herz massieren",
    "Entspannungsmassage Ablauf",
    "Massage lernen Anfänger",
  ],
  excerpt: "Eine einfache Entspannungsmassage für Rücken, Schultern, Beine und Arme Schritt für Schritt: wie Sie jeden Bereich abdecken, in welche Richtung Sie streichen, wo Sie nie drücken und sechs Fehler, die Kundinnen nicht vergessen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("massage-body-thu-gian-vuot-lung-cho-khach"),
    alt: "Eine Therapeutin beugt sich vor, beide Hände gleiten über den Rücken einer Kundin in Bauchlage unter einem weißen Handtuch, neben einem Bogenfenster mit Blick auf Zypressen",
  },
  takeaways: [
    "Drei Dinge gelten für die ganze Sitzung: **erst fragen, dann arbeiten**, nur den Bereich aufdecken, an dem Sie arbeiten, und der Druck bleibt angenehm, nie schmerzhaft.",
    "Öl in die Handflächen pumpen und anwärmen; nie direkt auf den Rücken der Kundin gießen. Ab der ersten Berührung bleibt immer eine Hand an der Kundin.",
    "Den Rücken vom unteren Rücken aufwärts **beidseits der Wirbelsäule** ausstreichen, etwa drei- bis fünfmal, mit zunehmendem Druck. Nie auf die Wirbelsäule selbst drücken.",
    "Beine und Arme: Richtung Herz streichen, immer nur ein Bein oder einen Arm aufdecken. Kniekehle, sichtbare Venen und Achsel meiden.",
    "Bei einem verspannten Muskel langsamer werden und etwas länger bleiben; nie fester drücken, als es der Kundin angenehm ist.",
  ],
  intro: [
    "Der Ablauf einer Ganzkörpermassage im Spa besteht aus einer Handvoll Schritten: Streichungen am Rücken, Kneten der Schultern, Kreise um die Schulterblätter, die Beine und die Arme. Woran sich eine Kundin erinnert, sind die Details drumherum: ob Ihre Hände warm waren, ob das Handtuch fest eingeschlagen war und ob Sie nach dem Druck gefragt haben.",
    "Dieser Artikel folgt der Lektion „Body massage basics: step by step“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist: eine Entspannungsmassage mit Schwerpunkt auf Rücken, Schultern und Beinen. Danach können Sie die ganze Sitzung in dreizehn Schritten geben, jeden Bereich richtig abdecken und kennen die Stellen, die nie gedrückt werden. Dauer und Reihenfolge richten sich nach der Behandlung Ihres Studios.",
  ],
  sections: [
    {
      id: "drei-regeln",
      title: "Drei Regeln für jede Ganzkörpermassage",
      blocks: [
        {
          ol: [
            "**Erst fragen, dann arbeiten.** Gesundheit, Medikamente, Allergien, Bereiche, die die Kundin nicht massiert haben möchte, und während der Arbeit der Druck.",
            "**Nur den Bereich aufdecken, an dem Sie arbeiten.** Der übrige Körper bleibt immer unter dem Handtuch.",
            "**Angenehmer Druck, nie Schmerz.**",
          ],
        },
        { p: "Auch der Raum gehört zur Massage. Er muss warm und ruhig sein, denn kalte Muskeln lassen schwer los. Liege, Gesichtsauflage und Handtücher sind bereit, bevor die Kundin hereinkommt." },
        { img: { src: img("phong-massage-chuan-bi-giuong-khan-va-dau"), alt: "Ein Massageraum mit cremefarbenen Steinwänden und einer weiß bezogenen Liege mit Gesichtsauflage, daneben ein kleiner Tisch mit gestapelten weißen Handtüchern und einer Glasflasche Öl mit Pumpe", caption: "Saubere Laken, ein frischer Bezug für die Gesichtsauflage, ein großes Handtuch, eine Knierolle und Öl im Pumpspender." } },
        { p: "Dieser Artikel ist der praktische Teil. Die Gründe für jede Regel, die Fälle, in denen Sie ablehnen, und die Warnzeichen eines Blutgerinnsels im Bein erklärt der Artikel [Was ist eine schwedische Massage und wann wird nicht massiert](lesson:spa-massage-body-hieu-dung). Lesen Sie ihn vor Ihrer ersten Kundin." },
      ],
    },
    {
      id: "abdecken-nach-bereich",
      title: "Richtig abdecken: die Technik für jeden Bereich",
      blocks: [
        { p: "Wie Sie abdecken, ändert sich mit dem Bereich, an dem Sie arbeiten; der Grundsatz bleibt gleich: nur so viel aufdecken wie nötig, fest einschlagen und wieder zudecken, bevor Sie etwas anderes aufdecken." },
        {
          table: {
            head: ["Bereich", "Wie Sie aufdecken"],
            rows: [
              ["Rücken", "Handtuch bis zur Taille falten, nur den Rücken freilegen, beidseits fest einschlagen"],
              ["Rückseite der Beine", "Nur ein Bein, vom Knöchel bis knapp über das Knie. Das andere Bein bleibt bedeckt"],
              ["Umdrehen", "Handtuch nur so weit anheben wie nötig, eine Seite an der Liege festhalten, die Kundin dreht sich darunter"],
              ["Vorderseite der Beine", "Wie bei der Rückseite: ein Bein nach dem anderen"],
              ["Arme", "Einen Arm aufdecken und auf das Handtuch legen. Wieder zudecken, bevor der andere kommt"],
            ],
          },
        },
        { img: { src: img("chi-mo-khan-mot-chan-khi-massage"), alt: "Eine Kundin liegt in Bauchlage ganz unter einem weißen Handtuch, nur ein Bein ist vom Knöchel bis knapp über das Knie frei, die Hände der Therapeutin liegen auf dieser Wade", caption: "Nur ein Bein ist aufgedeckt; das andere Bein und der Körper bleiben unter dem Handtuch." } },
      ],
    },
    {
      id: "nie-druecken",
      title: "Wo Sie nie drücken und wo Sie sanft arbeiten",
      blocks: [
        {
          table: {
            head: ["Bereich", "Wie Sie arbeiten"],
            rows: [
              ["Wirbelsäule", "Nie darauf drücken. Nur beidseits daneben arbeiten"],
              ["Unterer Rücken über den Nieren", "Nur leichte Streichungen, kein Klopfen oder festes Trommeln"],
              ["Nacken", "Immer leichter als am Rücken. Kein Druck auf die Vorderseite des Halses, nicht drehen, nicht einrenken"],
              ["Kniekehle", "Meiden"],
              ["Sichtbare Venen an den Beinen", "Nicht darauf drücken"],
              ["Schienbein", "Nicht darauf drücken"],
              ["Oberschenkelinnenseite, Achsel", "Meiden"],
            ],
          },
        },
        { note: "Ist eine Wade geschwollen, gerötet und warm, massieren Sie nicht und raten Sie der Kundin, sofort ärztlichen Rat zu holen; bei Atemnot oder Schmerzen in der Brust wählen Sie die 112 oder die Notrufnummer Ihres Landes. Den Hals der Kundin zu drehen oder einzurenken hat in einer Entspannungsmassage nichts verloren. Vorschriften und Berufsbezeichnungen rund um Massage unterscheiden sich von Land zu Land; in Deutschland sind etwa „Masseur“ und „Physiotherapeut“ geschützte Bezeichnungen. Dieser Artikel ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Die Grenzen der Entspannungsmassage" },
      ],
    },
    {
      id: "typische-fehler",
      title: "Sechs Fehler, an die sich Kundinnen lange erinnern",
      blocks: [
        {
          table: {
            head: ["Fehler", "Stattdessen"],
            rows: [
              ["Kaltes Öl direkt auf den Rücken gießen", "Öl in die Handflächen pumpen und anwärmen, bevor Sie berühren"],
              ["Beide Hände abheben und abrupt wieder auflegen", "Beim Wechsel der Griffe immer eine Hand an der Kundin lassen"],
              ["Mehr aufdecken als den Bereich, an dem Sie arbeiten", "Nur so viel wie nötig aufdecken und die Ränder fest einschlagen"],
              ["Auf die Wirbelsäule drücken", "Nur beidseits daneben arbeiten"],
              ["Ununterbrochen plaudern, obwohl die Kundin ruhen möchte", "Fragen, was nötig ist, dann in Ruhe lassen"],
              ["Vergessen, nach dem Druck zu fragen", "Nach den ersten Rückenstreichungen fragen und beim Kneten der Schultern noch einmal"],
            ],
          },
        },
        { p: "Wer diese sechs Fehler vermeidet, wirkt auf die Kundin bereits wie ein echter Profi." },
      ],
    },
    {
      id: "nach-der-massage",
      title: "Nach der Massage: Hinweise und Notizen für das nächste Mal",
      blocks: [
        { p: "Die Hinweise für danach sind kurz und ehrlich: Am nächsten Tag kann ein leichter Muskelkater auftreten, besonders nach kräftigem Druck. Echte Schmerzen oder blaue Flecken sollte die Kundin dem Studio melden." },
        { p: "Bevor Sie den Raum aufräumen, notieren Sie drei Dinge: den Druck, den die Kundin mag, Bereiche, die gemieden werden sollen, und das verwendete Öl. In VaraaAi gehören sie in die internen Notizen der Kundin in Ihrer [Kundenliste](lesson:khach-hang). Den nächsten Besuch buchen Sie, solange die Kundin noch am Empfang steht, direkt in den [Terminkalender](lesson:lich-hen) des Studios." },
      ],
    },
  ],
  howTo: {
    title: "Ganzkörpermassage: die Schritte in der richtigen Reihenfolge",
    id: "ganzkoerpermassage-schritte",
    after: "drei-regeln",
    lead: "Die dreizehn Schritte folgen der Reihenfolge im Video der Lektion: Die Kundin liegt zuerst auf dem Bauch für Rücken, Schultern und Beine und dreht sich dann für Arme und Schultern um.",
    supplies: [
      "Eine höhenverstellbare Massageliege mit Gesichtsauflage",
      "Saubere Laken, ein frischer Bezug für die Gesichtsauflage, ein großes Handtuch und eine Knierolle",
      "Massageöl im Pumpspender",
      "Der Anamnesebogen",
      "Trinkwasser für die Kundin danach",
      "Ein Wäschebehälter mit Deckel und Flächendesinfektion",
    ],
    steps: [
      {
        name: "Den Raum vorbereiten",
        text: "Sorgen Sie für einen warmen, ruhigen Raum. Wischen und desinfizieren Sie Liege und Gesichtsauflage, beziehen Sie sie mit sauberen Laken und einem frischen Bezug und legen Sie ein großes Handtuch und eine Knierolle bereit. Stellen Sie die Liege auf Ihre Höhe ein, damit Sie arbeiten können, ohne sich vorzubeugen.",
        image: { src: img("lau-khu-khuan-giuong-massage"), alt: "Eine Therapeutin mit schwarzen Handschuhen wischt die Massageliege mit Papiertuch und Sprühflasche ab, während eine Kollegin dahinter eine frische Rolle Liegenpapier abzieht" },
      },
      {
        name: "Vor dem Beginn beraten",
        text: "Fragen Sie nach Gesundheit, Medikamenten, Öl- und Nussallergien, kürzlichen Verletzungen oder Operationen und nach Bereichen, die die Kundin nicht massiert haben möchte. Auf Krampfadern wird nie gedrückt; ist eine Wade geschwollen, gerötet und warm, massieren Sie nicht und raten ihr, sofort ärztlichen Rat zu holen. Erklären Sie dann, wie sie bedeckt wird, wie sich der Druck anfühlt und dass sie jederzeit um ein Ende bitten kann.",
      },
      {
        name: "Die Kundin sich allein ausziehen lassen",
        text: "Verlassen Sie den Raum. Bitten Sie die Kundin, sich auf den Bauch zu legen, das Gesicht in der Gesichtsauflage und ein großes Handtuch bis zu den Schultern; ihre Unterwäsche darf sie anbehalten. Klopfen Sie und warten Sie auf eine Antwort, bevor Sie wieder hereinkommen. Waschen Sie die Hände mit Seife, trocknen Sie sie ab und reiben Sie sie warm.",
      },
      {
        name: "Abdecken, nur der Rücken bleibt frei",
        text: "Falten Sie das Handtuch bis zur Taille und schlagen Sie es beidseits fest ein. Wenn die Kundin möchte, legen Sie eine kleine Rolle unter ihre Fußgelenke. Fragen Sie, ob ihr warm genug ist, denn Muskeln entspannen sich schwer, wenn der Körper friert.",
      },
      {
        name: "Öl nehmen und die erste Berührung",
        text: "Pumpen Sie etwas Öl in die Handflächen und wärmen Sie es an; gießen Sie es nie direkt auf den Rücken der Kundin. Legen Sie beide Hände ganz leicht auf ihren Rücken und halten Sie einen Moment still. Ab jetzt bleibt bei jedem Wechsel der Griffe eine Hand an ihr.",
        image: { src: img("dat-hai-tay-len-lung-khach-truoc-khi-vuot"), alt: "Eine Therapeutin legt beide Hände leicht auf die Rückenmitte einer Kundin, die mit dem Gesicht in der Gesichtsauflage liegt, ein weißes Handtuch bedeckt sie ab der Taille", caption: "Die erste Berührung: Beide Hände liegen leicht auf und bleiben einen Moment still." },
      },
      {
        name: "Den Rücken ausstreichen",
        text: "Beide Handflächen gleiten vom unteren Rücken beidseits der Wirbelsäule hinauf zu den Schultern, seitlich herum und leicht wieder hinunter. Arbeiten Sie langsam, etwa drei- bis fünfmal, mit zunehmendem Druck, damit die Muskeln warm werden, bevor Sie tiefer gehen. Stehen Sie mit einem Fuß vorn und einem hinten, nutzen Sie Ihr Körpergewicht und halten Sie den Rücken gerade. Fragen Sie dann, ob der Druck passt.",
      },
      {
        name: "Die Schultern kneten und den Nacken ausstreichen",
        text: "Der Muskel oben auf den Schultern, zwischen Hals und Schulter, ist meist am stärksten verspannt. Heben Sie ihn sanft zwischen Daumen und Fingern an und kneten Sie langsam und gleichmäßig, ohne fest zu quetschen oder zu kneifen, und fragen Sie erneut nach dem Druck. Am Nacken streichen Sie mit den Fingerkuppen leicht vom Haaransatz hinunter zu den Schultern, beidseits der Halswirbelsäule und leichter als am Rücken. Kein Druck auf die Vorderseite des Halses, und den Hals der Kundin nie drehen oder einrenken.",
        image: { src: img("nhao-co-vai-khi-massage-body"), alt: "Die Hände einer Therapeutin fassen sanft den Muskel zwischen Hals und Schulter einer Kundin in Bauchlage, ihr Rücken ist frei, ein Handtuch bedeckt sie ab der Taille", caption: "Kneten oben auf den Schultern: sanft und langsam anheben, nicht quetschen oder kneifen." },
      },
      {
        name: "Daumenkreise um die Schulterblätter und neben der Wirbelsäule",
        text: "Ziehen Sie kleine Daumenkreise um die Schulterblätter und an beiden Seiten der Wirbelsäule entlang, nie auf der Wirbelsäule selbst. Über dem Nierenbereich im unteren Rücken nur leicht streichen. Bei einer verspannten Stelle werden Sie langsamer und bleiben etwas länger, ohne fester zu drücken, als es der Kundin angenehm ist. Zum Schluss leicht klopfen, wenn sie es mag, ein paar lange Streichungen, dann den Rücken wieder zudecken.",
        image: { src: img("xoa-vong-quanh-xuong-ba-vai"), alt: "Von oben gesehen liegen die beiden Hände einer Therapeutin um die Schulterblätter einer Kundin in Bauchlage, links und rechts der Wirbelsäule" },
      },
      {
        name: "Die Rückseite der Beine massieren",
        text: "Decken Sie nur ein Bein auf, vom Knöchel bis knapp über das Knie, das Handtuch fest eingeschlagen. Streichen Sie vom Knöchel hinauf zum Knie, also Richtung Herz, und kneten Sie dann sanft die Wade, beide Hände heben den Muskel abwechselnd an und lassen ihn los. Meiden Sie die Kniekehle und drücken Sie nicht auf sichtbare Venen. Decken Sie das Bein wieder zu, bevor Sie das andere aufdecken.",
        image: { src: img("vuot-bap-chan-tu-co-chan-len-goi"), alt: "Nahaufnahme der beiden Hände einer Therapeutin an der Wade einer Kundin in Bauchlage, die vom Knöchel zum Knie streichen, über dem Knie ist ein weißes Handtuch fest eingeschlagen", caption: "Vom Knöchel zum Knie streichen, Richtung Herz." },
      },
      {
        name: "Der Kundin beim Umdrehen helfen",
        text: "Heben Sie das Handtuch nur so weit an wie nötig, halten Sie eine Seite fest an die Liege und richten Sie den Blick zum Gesicht der Kundin. Bitten Sie sie, sich unter dem Handtuch auf den Rücken zu drehen, damit sie die ganze Zeit bedeckt bleibt. Legen Sie eine Rolle unter ihre Knie, wenn sie möchte. Gehört die Vorderseite der Beine zur Behandlung, arbeiten Sie wie an der Rückseite: ein Bein nach dem anderen, vom Knöchel zum Knie, kein Druck auf das Schienbein, und die Oberschenkelinnenseite meiden.",
      },
      {
        name: "Arme und Schultern massieren",
        text: "Decken Sie einen Arm der Kundin auf und legen Sie ihn auf das Handtuch. Eine Hand hält ihr Handgelenk leicht, die andere streicht vom Handgelenk hinauf zum Ellbogen, Richtung Herz, und meidet die Achsel. Wieder zudecken und den anderen Arm massieren. Gehen Sie dann ans Kopfende, legen Sie beide Hände auf ihre Schultern und drücken Sie einige Atemzüge lang sanft nach unten.",
        image: { src: img("vuot-canh-tay-tu-co-tay-len-khuyu"), alt: "Eine Kundin liegt auf dem Rücken, bis zu den Schlüsselbeinen mit einem weißen Handtuch bedeckt, ein Arm liegt darauf, die Therapeutin stützt ihr Handgelenk und streicht am Unterarm entlang" },
      },
      {
        name: "Die Massage abschließen",
        text: "Lassen Sie Ihre Hände einen Moment ruhig auf ihren Schultern liegen und sagen Sie ihr dann leise, dass Sie fertig sind. Verlassen Sie den Raum, damit sie sich langsam aufsetzen und anziehen kann. Bieten Sie ein Glas Wasser an, fragen Sie, wie sie sich fühlt, und erwähnen Sie, dass am nächsten Tag ein leichter Muskelkater möglich ist, echte Schmerzen oder blaue Flecken aber dem Studio gemeldet werden sollten. Notieren Sie den Druck, den sie mag, Bereiche, die gemieden werden sollen, und das verwendete Öl.",
      },
      {
        name: "Aufräumen",
        text: "Laken, Handtücher und den Bezug der Gesichtsauflage kommen in einen Wäschebehälter mit Deckel. Wischen und desinfizieren Sie Liege und Gesichtsauflage, wischen Sie die Ölflasche ab und [waschen Sie sich dann die Hände](lesson:rua-tay-gang-tay).",
      },
    ],
  },
  faq: [
    {
      q: "Wie läuft eine Ganzkörpermassage im Spa ab?",
      a: "Raum und Liege vorbereiten, die Kundin beraten, sie sich ausziehen und auf den Bauch legen lassen, so abdecken, dass nur der Rücken frei ist, Öl nehmen, den Rücken ausstreichen, Schultern kneten und Nacken ausstreichen, Daumenkreise um die Schulterblätter, Rückseite der Beine, beim Umdrehen helfen, Arme und Schultern massieren, abschließen und aufräumen. Genaue Dauer und Reihenfolge richten sich nach der Behandlung des Studios.",
    },
    {
      q: "In welche Richtung streicht man bei einer Rückenmassage?",
      a: "Beide Handflächen gleiten vom unteren Rücken beidseits der Wirbelsäule hinauf zu den Schultern, seitlich herum und leicht wieder hinunter. Langsam, etwa drei- bis fünfmal, mit zunehmendem Druck, damit die Muskeln warm werden. Nie auf die Wirbelsäule selbst drücken und über dem Nierenbereich nur leicht streichen.",
    },
    {
      q: "Massiert man Beine und Arme nach oben oder nach unten?",
      a: "Richtung Herz: an den Beinen vom Knöchel zum Knie, an den Armen vom Handgelenk zum Ellbogen. An den Beinen werden Kniekehle, sichtbare Venen und Schienbein nicht gedrückt, an den Armen wird die Achsel gemieden.",
    },
    {
      q: "Soll man bei einem verspannten Muskel fester drücken?",
      a: "Nein. An einer verspannten Stelle wird die Therapeutin langsamer und bleibt etwas länger, drückt aber nicht fester, als es der Kundin angenehm ist. Bei einer Entspannungsmassage ist der Druck angenehm, nie schmerzhaft.",
    },
    {
      q: "Wie deckt man eine Kundin bei der Ganzkörpermassage richtig ab?",
      a: "Die Kundin liegt unter einem großen Handtuch, und nur der Bereich, an dem gearbeitet wird, ist frei. Für den Rücken wird das Handtuch bis zur Taille gefaltet und beidseits fest eingeschlagen; an den Beinen wird jeweils ein Bein vom Knöchel bis knapp über das Knie aufgedeckt. Beim Umdrehen wird das Handtuch nur so weit angehoben, dass sie sich darunter drehen kann und bedeckt bleibt.",
    },
    {
      q: "Ist Muskelkater nach einer Ganzkörpermassage normal?",
      a: "Ein leichter Muskelkater am nächsten Tag kann vorkommen, besonders nach kräftigem Druck. Echte Schmerzen oder blaue Flecken sollten dem Studio gemeldet werden, das die Massage gemacht hat.",
    },
  ],
  related: ["spa-massage-body-hieu-dung", "spa-massage-mat", "spa-tay-chan", "rua-tay-gang-tay"],
};

export default article;

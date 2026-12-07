import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nu-tang/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "stufenschnitt-lange-haare-schneiden",
  lesson: "cat-nu-tang",
  category: "hair",
  title: "Stufenschnitt für lange Haare schneiden: 10 Schritte zu gesichtsumrahmenden Stufen ohne Längenverlust",
  metaTitle: "Stufenschnitt lange Haare schneiden: 10 Schritte",
  metaDescription:
    "Stufenschnitt für lange Haare Schritt für Schritt: Orientierungspunkte, Außenlinie mit 0°, Deckhaar mit 180°, Seiten nach hinten verschoben, zuletzt das Gesicht.",
  keyword: "Stufenschnitt lange Haare schneiden",
  keywords: [
    "Stufen in lange Haare schneiden",
    "Stufenschnitt Anleitung",
    "gesichtsumrahmende Stufen schneiden",
    "lange Haare mit Stufen",
    "Stufen schneiden für Anfänger",
    "Stufenschnitt nachschneiden wie oft",
  ],
  excerpt: "Ein langer Stufenschnitt mit Gesichtsumrahmung in zehn Schritten: zuerst die Außenlinie, dann das Deckhaar mit 180°, die Seiten nach hinten verschoben und erst zum Schluss das Haar ums Gesicht.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-toc-va-khach-voi-kieu-toc-tang-dai"),
    alt: "Eine Friseurin mit braunem Bob steht hinter einer blonden Kundin mit frisch geschnittenen langen Stufen, beide lächeln in einem Salon im Pariser Stil mit violetten Samtvorhängen",
  },
  takeaways: [
    "Vereinbaren Sie am trockenen Haar **Orientierungspunkte**: wo die Spitzen enden und wo die Gesichtsumrahmung beginnt.",
    "Schneiden Sie **zuerst die Außenlinie** mit 0°. Sie ist die Länge des ganzen Haarschnitts, und die Stufen schneiden nie in sie hinein.",
    "Lange Stufen oben: gerade nach oben auf **180°** kämmen, an einem Punkt sammeln, wenig nehmen und zum Ansehen fallen lassen.",
    "Die Seiten nach hinten verschieben, damit die Front lang bleibt. Für die Gesichtsumrahmung nach vorn ziehen, Augen geschlossen, Scherenspitzen weg vom Gesicht.",
    "Immer lang anfangen. Kürzer geht jederzeit, länger heißt warten, bis das Haar nachwächst.",
  ],
  intro: [
    "Einen Stufenschnitt für lange Haare zu schneiden ist die Antwort auf den Wunsch, den Sie am Stuhl am häufigsten hören: Die Kundin mit langem Haar möchte es leichter und voller, mit Stufen ums Gesicht, aber ohne Länge zu verlieren. Die Frisur entsteht in vier Teilen, jeder mit eigenem Abhebewinkel und eigener Zugrichtung, und jeder baut auf dem vorherigen auf.",
    "Der Artikel folgt der Lektion „Layered cuts: step-by-step practice“ aus dem Friseurkurs der VaraaAi Academy; das Video ist auf Englisch kommentiert. Mit den zehn Schritten unten schneiden Sie einen vollständigen langen Stufenschnitt, vom Anlegen des Nackenpapiers bis zum Eintrag in die Kundenkartei. Die Gründe für jeden Abhebewinkel stehen im Theorieartikel [Stufenschnitt erklärt](lesson:cat-nu-tang-hieu-dung); lesen Sie ihn zuerst, wenn Leitsträhnen und Verschieben für Sie neu sind.",
  ],
  sections: [
    {
      id: "vier-teile",
      title: "Dieser lange Stufenschnitt entsteht in vier Teilen",
      blocks: [
        { p: "Bevor Sie in die Schritte einsteigen, betrachten Sie die ganze Frisur als Plan. Jeder Teil hat seine eigene Aufgabe und baut auf dem vorherigen auf." },
        {
          table: {
            head: ["Teil", "So halten Sie das Haar", "Was er bewirkt"],
            rows: [
              ["Außenlinie", "Gerade nach unten gekämmt, 0°", "Legt die Länge des ganzen Haarschnitts fest"],
              ["Deckhaar-Stufen", "Gerade nach oben auf 180°, an einem Punkt über dem Kopf gesammelt", "Oben am kürzesten, nach unten länger, weicher Übergang in die Außenlinie"],
              ["Seiten", "Partien vor dem Ohr nach hinten zu einer Leitsträhne hinter dem Ohr verschoben", "Erhält die Länge an der Front"],
              ["Gesichtsumrahmung", "Vordere Partie nach vorn übers Gesicht gekämmt, diagonal geschnitten", "Kurz ums Gesicht, nach hinten länger"],
            ],
          },
        },
        { p: "Einsteigerinnen möchten oft zuerst ums Gesicht schneiden, weil man es am meisten sieht. Heben Sie sich das für den Schluss auf. Erst wenn Außenlinie und die Stufen dahinter fertig sind, wissen Sie, woran die Gesichtsumrahmung anschließen muss." },
        { note: "Die Namen der Winkel und die Lehrmethoden unterscheiden sich zwischen Schulen und Ländern. Dieser Artikel ist eine Lernhilfe und ersetzt keine Berufsausbildung.", kind: "info", title: "Bevor Sie beginnen" },
      ],
    },
    {
      id: "drei-gewohnheiten",
      title: "Drei Gewohnheiten, die die Stufen bis zum Schluss gleichmäßig halten",
      blocks: [
        { p: "Sie können die zehn Schritte in der richtigen Reihenfolge abarbeiten und trotzdem ungleiche Stufen bekommen, wenn diese drei Gewohnheiten fehlen. Sie gehören zu keinem einzelnen Schritt, sondern begleiten Sie vom ersten bis zum letzten Schnitt." },
        {
          ol: [
            "**Am richtigen Platz stehen.** Gehen Sie um die Kundin herum, sodass Ihr Körper immer direkt vor der Partie steht, die Sie schneiden. Stehen Sie seitlich, ziehen Ihre Hände unbemerkt zu dieser Seite.",
            "**Den Abhebewinkel halten.** Bei einem langen Schnitt ermüdet der Arm und sinkt nach und nach ab. Ändert sich der Winkel, ändern sich auch die Stufen.",
            "**Immer lang anfangen.** Nachschneiden können Sie jederzeit.",
          ],
        },
        { note: "Wenn der Arm müde wird, schneiden Sie den Bereich nicht noch schnell fertig. Halten Sie an, lassen Sie den Arm sinken, stellen Sie sich neu hin und arbeiten Sie dann weiter. Ein paar Sekunden Pause kosten viel weniger als eine Seite, deren Stufen tiefer sitzen als auf der anderen.", kind: "tip", title: "Ein müder Arm senkt den Winkel" },
      ],
    },
    {
      id: "stufen-korrigieren",
      title: "Stufenschnitt misslungen: was Sie sehen und wie Sie es korrigieren",
      blocks: [
        { p: "Die meisten Korrekturen passieren während des Schnitts, bei der Kontrolle und nach dem Föhnen. Die Tabelle fasst die Situationen zusammen, die die Lektion anspricht." },
        {
          table: {
            head: ["Sie sehen", "Häufige Ursache", "Was tun"],
            rows: [
              ["Stufen nach dem Herunterlassen kaum sichtbar", "Beim ersten Mal nur wenig genommen, wie es richtig ist", "Wieder auf 180° heben und auf dieselbe Weise etwas mehr nehmen"],
              ["Bei der Gegenkontrolle steht etwas heraus", "Ungleicher Winkel oder Zug zwischen senkrechten Partien", "Das Herausstehende wegnehmen"],
              ["Die zwei kürzesten Partien am Gesicht ungleich hoch", "Unterschiedliche Leitsträhne oder Zug je Seite", "Die längere Seite in kleinen Schritten kürzen"],
              ["Haar steht oben ab", "Deckstufen zu kurz, vor allem am Wirbel", "Am selben Tag nicht korrigierbar; beim nächsten Mal oben weniger nehmen und den Wirbel länger lassen"],
              ["Seitenhaar rutscht beim Zusammenbinden heraus", "Seitenstufen zu kurz für ihre Art, das Haar zu tragen", "In der Beratung nach dem Zusammenbinden fragen"],
            ],
          },
        },
        { p: "Die letzten beiden Zeilen zeigen, warum Sie lang anfangen und sorgfältig fragen: Manche Fehler korrigiert nur die Zeit." },
      ],
    },
    {
      id: "foehnen-und-pflege",
      title: "Stufen föhnen, lufttrocknen und wann nachschneiden",
      blocks: [
        { p: "Lange Stufen sehen auch luftgetrocknet gut aus, solange die Stufen nicht zu kurz sind. Zeigen Sie der Kundin vor dem Aufstehen beide Varianten: mit der Rundbürste geföhnt, die Partien am Gesicht leicht vom Gesicht weggedreht, und natürlich getrocknet. Eine Kundin, die weiß, wie ihr Haar auf beide Arten aussieht, ist am nächsten Morgen selten enttäuscht. Die Föhntechnik hat einen eigenen Artikel: [Föhnen mit Rundbürste](lesson:say-tao-kieu)." },
        { img: { src: img("toc-tang-dai-nhin-tu-phia-sau"), alt: "Langes honigblondes Haar bis zu den Schulterblättern von hinten nach dem Stufenschnitt, die langen Stufen geben leichtes Volumen, die Spitzen sind weich und gleichmäßig", caption: "Das Ergebnis von hinten: Die Länge ist geblieben, die Stufen gehen weich in die Außenlinie über und die Spitzen sind voll." } },
        { p: "Bei langen Stufen kommen viele Kundinnen nach etwa 2–3 Monaten zum Nachschneiden. Das ist eine verbreitete Gewohnheit, keine Regel. Regelmäßiges Nachschneiden hält die Spitzen voll und die Stufen länger in Form." },
      ],
    },
    {
      id: "sicherheit-und-hygiene",
      title: "Sicherheit und Hygiene beim Stufenschnitt",
      blocks: [
        {
          ul: [
            "Schneiden Sie nur die mit der Kundin vereinbarte Länge. Möchten Sie kürzer gehen, fragen Sie vorher noch einmal.",
            "Beim Schneiden ums Gesicht bitten Sie die Kundin, die Augen zu schließen, und richten die Scherenspitzen vom Gesicht weg.",
            "Das Nackenpapier ist für den einmaligen Gebrauch, wird zuerst angelegt, der Umhang darüber geschlossen, und es kommt in den Müll, sobald die Kundin gegangen ist.",
            "Scheren, Kämme und Clips werden nach jeder Kundin nach Herstellerangabe gereinigt und desinfiziert. Den Ablauf beschreibt der Artikel [Instrumente desinfizieren](lesson:ve-sinh-dung-cu).",
            "Kehren Sie die Haare unter dem Stuhl zusammen, bevor die nächste Kundin Platz nimmt.",
          ],
        },
        { note: "Hygienevorschriften und die Regeln für die Ausübung des Friseurhandwerks unterscheiden sich von Land zu Land. Erkundigen Sie sich, was dort gilt, wo Sie arbeiten, etwa beim örtlichen Gesundheitsamt.", kind: "warn", title: "Regeln sind unterschiedlich" },
      ],
    },
    {
      id: "kundenkartei",
      title: "Die Kundenkartei ausfüllen, damit der nächste Schnitt passt",
      blocks: [
        { p: "Eine Kundin, der der heutige Schnitt gefällt, möchte beim nächsten Mal genau denselben, und nach zwei oder drei Monaten weiß keine von Ihnen beiden mehr, ob die Stufen am Kinn oder am Wangenknochen begannen. Notieren Sie in VaraaAi die Länge und den Beginn der Gesichtsumrahmung in den Notizen der [Kundenkartei](lesson:khach-hang) und schlagen Sie beim Bezahlen den nächsten [Termin](lesson:lich-hen) vor. Ein Stufenschnitt verdient auf der Buchungsseite eine eigene Dauer, die für Beratung, Haarwäsche und Föhnen reicht: So [legen Sie eine Leistung an](lesson:dich-vu)." },
      ],
    },
  ],
  howTo: {
    title: "Langen Stufenschnitt mit Gesichtsumrahmung schneiden: die Schritte",
    id: "stufenschnitt-schritte",
    after: "vier-teile",
    lead: "Zehn Schritte in der Reihenfolge des Videos. Die Schritte 4 bis 7 sind die vier Teile der Frisur, und in jedem nehmen Sie zuerst wenig und erst dann mehr.",
    supplies: [
      "Haarschneideschere, Kamm und Abteilklammern, gereinigt und desinfiziert",
      "Nackenpapier zum einmaligen Gebrauch und Umhang",
      "Handtuch und Sprühflasche mit Wasser",
      "Föhn und Rundbürste",
      "Handspiegel, um den Hinterkopf zu zeigen",
    ],
    steps: [
      {
        name: "Kundin und Werkzeug vorbereiten",
        text: "Waschen Sie sich die Hände und prüfen Sie, dass Scheren, Kämme und Clips gereinigt und desinfiziert sind. Legen Sie das Nackenpapier um den Hals der Kundin, bevor Sie den Umhang darüber schließen, damit der Umhang nie direkt die Haut am Hals berührt.",
        image: { src: img("quan-giay-co-va-ao-choang-truoc-khi-cat"), alt: "Eine Friseurin legt einer Kundin ein weißes Nackenpapier um den Hals und schließt darüber einen schwarzen Umhang, das Haar der Kundin liegt über einer Schulter" },
      },
      {
        name: "Am trockenen Haar beraten",
        text: "Sehen Sie sich gemeinsam ein Beispielfoto an und fragen Sie drei Dinge: wie viel von den Spitzen ab soll, wo die kürzeste Stufe vorne beginnen soll und ob sie morgens föhnt. Fragen Sie auch, was ihr beim letzten Schnitt nicht gefallen hat und ob sie ihr Haar oft zusammenbindet. Halten Sie alles mit Orientierungspunkten fest: Legen Sie die Hand genau dorthin, wo die Spitzen enden und wo die Gesichtsumrahmung beginnt, zum Beispiel ans Kinn. Lesen Sie dabei das Haar: dicht oder fein, glatt oder lockig, und wo die Wirbel sitzen. Feines Haar bekommt weniger Stufen.",
        image: { src: img("thong-nhat-do-dai-bang-diem-cham"), alt: "Eine Friseurin neben einer Kundin vor einem goldgerahmten ovalen Spiegel hält das Ende einer langen trockenen Strähne und zeigt die Länge, die geschnitten wird", caption: "Mit der Hand am echten Haar zeigen. „Nur ein bisschen ab“ bedeutet für jeden eine andere Länge." },
      },
      {
        name: "Waschen, entwirren, Scheitel ziehen und abteilen",
        text: "Haare waschen, mit dem Handtuch abtupfen und von den Spitzen aufwärts entwirren. Ziehen Sie den Scheitel dort, wo die Kundin ihn jeden Tag trägt; im Video ist es ein Mittelscheitel. Teilen Sie die Partien ab und stecken Sie sie ordentlich fest. Halten Sie das Haar mit der Sprühflasche durchgehend gleichmäßig feucht, denn trockene und nasse Stellen dehnen sich unterschiedlich und springen unterschiedlich zurück.",
        image: { src: img("chia-vung-toc-truoc-khi-cat-tang"), alt: "Das nasse blonde Haar einer Kundin von hinten, mit geraden Scheiteln und silbernen Clips in Partien geteilt, daneben hält die Friseurin einen Kamm" },
      },
      {
        name: "Die Außenlinie mit 0° schneiden",
        text: "Die Kundin sitzt gerade, den Kopf aufrecht. Lassen Sie das Haar am Hinterkopf herunter und kämmen Sie es gerade über den Rücken nach unten. Halten Sie die Spitzen auf der vereinbarten Länge zwischen zwei waagerechten Fingern und schneiden Sie knapp darunter waagerecht, zuerst die Mitte, dann zu den Seiten. Verbinden Sie die Seiten mit der Linie am Hinterkopf als Führung. Eine runde U-Form oder spitze V-Form muss vorher vereinbart sein. Das ist die Länge des ganzen Haarschnitts, und die folgenden Stufen schneiden nie in sie hinein.",
        image: { src: img("cat-duong-vien-ngoai-goc-0-do"), alt: "Eine Friseurin neben einer Kundin kämmt das lange nasse Haar gerade über den Rücken nach unten und hält die Spitzen zwischen den Fingern, um eine waagerechte Außenlinie zu schneiden", caption: "Das Haar fällt gerade nach unten, ohne Anheben. Von hinten verläuft die Außenlinie parallel zum Boden." },
      },
      {
        name: "Lange Stufen oben mit 180° schneiden",
        text: "Teilen Sie das Deckhaar von den beiden vorderen Stirnecken bis zum Oberkopf ab. Kämmen Sie den ganzen Bereich gerade nach oben, sammeln Sie ihn an einem Punkt direkt über dem Kopf, halten Sie ihn zwischen zwei Fingern und schneiden Sie waagerecht. Dieser Punkt ist die feststehende Leitsträhne. Je tiefer Sie schneiden, desto kürzer die Stufen, also nehmen Sie beim ersten Mal wenig und lassen das Haar zum Ansehen fallen. Für deutlichere Stufen nehmen Sie auf dieselbe Weise etwas mehr. Schneiden Sie am Wirbel nicht zu kurz, sonst steht das Haar ab.",
      },
      {
        name: "Die Seiten nach hinten verschoben schneiden",
        text: "Nehmen Sie direkt hinter dem Ohr eine senkrechte Partie, heben Sie sie vom Kopf ab und verbinden Sie sie mit den Deckhaar-Stufen. Diese Partie ist die feststehende Leitsträhne für die Seite. Nehmen Sie dann die senkrechten Partien vor dem Ohr, verschieben Sie sie nach hinten genau zu dieser Leitsträhne und schneiden Sie nur die Spitzen, die über Ihre Finger hinausreichen. So bleibt das Fronthaar länger und behält seine Länge. Die andere Seite schneiden Sie genauso, mit derselben Leitsträhne und demselben Zug.",
        image: { src: img("keo-lech-toc-ra-sau-giu-do-dai-phia-truoc"), alt: "Eine Kundin sitzt seitlich, die Friseurin hinter ihr zieht eine nasse Partie von der Kopfseite nach hinten und schneidet die überstehenden Spitzen mit der Schere ab", caption: "Die Partie vor dem Ohr wird zum Schneiden nach hinten geführt. An ihren Platz zurückgelassen, ist sie länger als die Leitsträhne." },
      },
      {
        name: "Die gesichtsumrahmenden Stufen schneiden",
        text: "Nehmen Sie vorne eine dreieckige Partie vom Scheitel bis zur Stirnecke, kämmen Sie sie nach vorn übers Gesicht und bitten Sie die Kundin, die Augen zu schließen. Halten Sie die Partie entlang einer Diagonale, das obere Ende genau am vereinbarten Punkt, und schneiden Sie entlang dieser Diagonale, die Scherenspitzen vom Gesicht weg. Die nächste Partie dahinter wird ebenfalls nach vorn zur ersten gekämmt und auf sie geschnitten, sodass das Haar nach hinten allmählich länger wird. Die andere Seite schneiden Sie auf dieselbe Höhe.",
        image: { src: img("cat-tang-om-mat-khach-nham-mat"), alt: "Eine Kundin mit geschlossenen Augen und nassem Haar mit Mittelscheitel, die Friseurin hinter ihr hält eine vordere Partie diagonal auf Kinnhöhe und setzt die Schere an", caption: "Augen geschlossen, Scherenspitzen weg vom Gesicht. Etwas länger als der vereinbarte Punkt anfangen." },
      },
      {
        name: "Gegenkontrolle und beide Seiten ausgleichen",
        text: "Kontrollieren Sie die mit senkrechten Partien geschnittenen Bereiche mit waagerechten Partien und nehmen Sie weg, was heraussteht. Stellen Sie sich dann hinter die Kundin, schauen Sie in den Spiegel, ziehen Sie die beiden kürzesten Partien links und rechts vom Gesicht nach unten und vergleichen Sie ihre Höhe. Sind sie unterschiedlich, kürzen Sie die längere Seite in kleinen Schritten.",
        image: { src: img("so-hai-lon-toc-hai-ben-mat"), alt: "Eine Friseurin hinter einer Kundin hält auf jeder Gesichtsseite eine Haarpartie, während beide in einen goldgerahmten ovalen Spiegel schauen, um die Länge zu vergleichen" },
      },
      {
        name: "Föhnen und trocken noch einmal kontrollieren",
        text: "Föhnen Sie in Fallrichtung. Heben Sie mit der Rundbürste den Ansatz oben leicht an und drehen Sie die gesichtsumrahmenden Partien vom Gesicht weg. Ist das Haar trocken, achten Sie auf drei Dinge: Sind die Seiten ausgeglichen, ist das Volumen gleichmäßig, sind die Spitzen noch voll? Wo etwas ungleich ist, schneiden Sie trocken leicht nach.",
        image: { src: img("say-toc-tang-bang-luoc-tron"), alt: "Eine Friseurin föhnt das lange gestufte blonde Haar einer Kundin, eine Rundbürste hebt oben eine Partie an, der schwarze Föhn wird darüber gehalten" },
      },
      {
        name: "Abschließen, notieren und aufräumen",
        text: "Pinseln Sie die losen Haare ab, zeigen Sie der Kundin den Hinterkopf im Handspiegel und fragen Sie, ob sie noch etwas angepasst haben möchte. Zeigen Sie ihr, wie sie die Gesichtsumrahmung zu Hause föhnt. Tragen Sie Länge und Beginn der Stufen in die Kundenkartei ein. Ist sie gegangen, reinigen und desinfizieren Sie Scheren, Kämme und Clips, werfen das Nackenpapier weg und kehren die Haare unter dem Stuhl zusammen.",
      },
    ],
  },
  faq: [
    {
      q: "Was schneidet man beim Stufenschnitt für lange Haare zuerst?",
      a: "Meist die Außenlinie, mit 0° genau auf die mit der Kundin vereinbarte Länge. Die Außenlinie ist die Länge des ganzen Haarschnitts. Danach kommen die Deckhaar-Stufen, die Seiten und zum Schluss die Gesichtsumrahmung, damit die Stufen weich in die Außenlinie übergehen, ohne in sie hineinzuschneiden.",
    },
    {
      q: "Wie schneidet man Stufen, ohne Länge zu verlieren?",
      a: "Oben das Haar gerade nach oben auf 180° kämmen und zum Schneiden an einem Punkt über dem Kopf sammeln: Oben wird es am kürzesten, nach unten immer länger. An den Seiten die Partien vor dem Ohr nach hinten zu einer Leitsträhne hinter dem Ohr verschieben und nur das Überstehende schneiden, so behält die Front ihre Länge.",
    },
    {
      q: "Wo sollten gesichtsumrahmende Stufen beginnen?",
      a: "Dort, wo die Kundin es möchte: am Wangenknochen, am Kinn oder am Schlüsselbein. Legen Sie den Punkt am trockenen Haar fest, indem Sie die Hand genau dorthin legen, und fragen Sie, ob sie ihr Haar oft zusammenbindet, denn zu kurze Seitenstufen rutschen aus dem Zopf. Beim Schneiden etwas länger als der gewählte Punkt anfangen.",
    },
    {
      q: "Wie werden die Stufen kürzer und deutlicher sichtbar?",
      a: "Bei 180° angehobenem Deckhaar gilt: Je tiefer Sie schneiden, desto kürzer die Stufen. Nehmen Sie auf dieselbe Weise jeweils etwas mehr und lassen Sie das Haar zum Ansehen fallen. Ziehen Sie das Haar zum Schneiden nicht straff, sonst springt es beim Trocknen ungleichmäßig hoch.",
    },
    {
      q: "Muss man lange Stufen jeden Tag föhnen?",
      a: "Nein. Lange Stufen sehen auch luftgetrocknet gut aus, solange sie nicht zu kurz sind. Wer föhnt, hebt mit der Rundbürste den Ansatz oben an und dreht die Partien am Gesicht vom Gesicht weg.",
    },
    {
      q: "Wie oft sollte man einen langen Stufenschnitt nachschneiden?",
      a: "Viele Kundinnen kommen nach etwa 2–3 Monaten zum Nachschneiden. Das ist eine verbreitete Gewohnheit und keine Regel. Regelmäßiges Nachschneiden hält die Spitzen voll und die Stufen länger in Form.",
    },
  ],
  related: ["cat-nu-tang-hieu-dung", "toc-tu-van-chia-vung", "cat-nu-bang", "say-tao-kieu"],
};

export default article;

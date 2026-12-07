import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nu-tang-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "stufenschnitt-abhebewinkel-erklaert",
  lesson: "cat-nu-tang-hieu-dung",
  category: "hair",
  title: "Stufenschnitt erklärt: Abhebewinkel 0°, 45°, 90° und 180° und wie die Länge erhalten bleibt",
  metaTitle: "Stufenschnitt erklärt: Abhebewinkel und Länge behalten",
  metaDescription:
    "Was ein Stufenschnitt ist, was Stufen den Spitzen nehmen, ob feines Haar Stufen verträgt, Abhebewinkel 0°, 45°, 90° und 180°, Leitsträhnen und vier Fehler.",
  keyword: "Stufenschnitt",
  keywords: [
    "Stufenschnitt oder Kompaktschnitt",
    "Stufen bei feinem Haar",
    "Abhebewinkel Haarschnitt",
    "Stufen ohne Länge zu verlieren",
    "wandernde und feststehende Leitsträhne",
    "gesichtsumrahmende Stufen",
    "Stufen stehen ab",
  ],
  excerpt: "Stufen machen Haar leichter und voller, nehmen den Spitzen aber Gewicht. Abhebewinkel und Zugrichtung entscheiden, wo die Stufen fallen und wie viel Länge bleibt.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("toc-tang-dai-co-tang-om-mat-sau-khi-cat"),
    alt: "Eine Frau mit honigblondem Haar über die Schultern, frisch gestuft, mit zwei gesichtsumrahmenden Partien ab dem Kinn, sitzt in einem Salon im Pariser Stil",
  },
  takeaways: [
    "Beim Stufenschnitt ist das obere Haar kürzer als das darunter. Das Haar wird leichter und voller, aber **die Spitzen verlieren an Gewicht**.",
    "Dichtes, schweres Haar verträgt Stufen gut. Feines, dünnes Haar braucht **wenige, lange Stufen**, sonst werden die Spitzen durchsichtig.",
    "Für Stufen, die die Länge erhalten, wird das Deckhaar auf **180°** gerade nach oben gehoben. 90° am ganzen Kopf nimmt langem Haar die Länge.",
    "Je weiter das Haar von einer feststehenden Leitsträhne entfernt ist, desto länger bleibt es. Front nach hinten ziehen hält vorne die Länge, nach vorn ziehen rahmt das Gesicht.",
    "Länger anfangen als geplant, direkt vor der Partie stehen und oft gegenkontrollieren verhindert alle vier typischen Fehler.",
  ],
  intro: [
    "Was ist ein Stufenschnitt, und warum wünschen ihn sich fast alle Kundinnen mit langem Haar mit denselben Worten: leichter, mehr Volumen, mehr Bewegung, aber bitte nicht kürzer? Kurz gesagt ist beim Stufenschnitt das obere Haar kürzer als das darunter, sodass die Längen sich wie Dachziegel überlappen. Der Wunsch der Kundin ist gut erfüllbar, solange die Friseurin eine Sache wirklich verstanden hat: den Abhebewinkel.",
    "Dieser Artikel folgt der Lektion „Layered cuts: understand them for lightness and movement without losing length“ aus dem Friseurkurs der VaraaAi Academy, dem Theorieteil des Themas; das Video ist auf Englisch kommentiert. Danach wissen Sie, was Stufen bewirken und was sie wegnehmen, wie viele Stufen ein bestimmtes Haar verträgt, was die vier Abhebewinkel ergeben und warum die Zugrichtung über die Länge an der Front entscheidet. Den praktischen Ablauf finden Sie im Artikel [Stufenschnitt für lange Haare schneiden](lesson:cat-nu-tang).",
  ],
  sections: [
    {
      id: "stufenschnitt-oder-kompaktschnitt",
      title: "Stufenschnitt oder Kompaktschnitt: der Unterschied",
      blocks: [
        { p: "Beim Kompaktschnitt endet jede Strähne an derselben Linie. Das ganze Gewicht sitzt in den Spitzen, die Linie wirkt dicht und schwer, wie bei einem Bob." },
        { img: { src: img("toc-cat-bang-duong-vien-thang-goc-0-do"), alt: "Ein honigblonder Bob von hinten gesehen, die Spitzen bilden eine dichte, gleichmäßige Linie quer über der Mitte des Nackens", caption: "Kompaktschnitt: Jedes Haar endet an einer Linie, das ganze Gewicht liegt in den Spitzen." } },
        { p: "Beim Stufenschnitt ist das obere Haar kürzer als das untere. Die Stufen überlappen sich, die Spitzen werden leichter, und das Haar gewinnt Volumen und Bewegung. Langes Haar fühlt sich weniger schwer an, liegt weniger flach am Kopf und lässt sich beim Föhnen leichter in Form bringen." },
        { p: "Der Preis der Stufen ist **das Gewicht in den Spitzen**. Jede zusätzliche Stufe ist Haar, das die Außenlinie nicht mehr erreicht. Bei dichtem Haar ist genau das gewünscht. Bei feinem, dünnem Haar lassen zu viele Stufen die Spitzen fransig und durchsichtig wirken. Die erste Frage der Friseurin lautet deshalb, wie viele Stufen dieses Haar trägt, und erst danach, welcher Schnitt es wird." },
      ],
    },
    {
      id: "welches-haar-vertraegt-stufen",
      title: "Fein, dicht oder lockig: welches Haar Stufen verträgt",
      blocks: [
        { p: "Bevor Sie zur Schere greifen, lesen Sie das Haar so, wie es der Artikel zur [Haarberatung](lesson:toc-tu-van-chia-vung-hieu-dung) beschreibt: dicht oder fein, glatt oder lockig, und wo die Wirbel sitzen. Derselbe Stufenschnitt ergibt auf vier verschiedenen Köpfen vier verschiedene Ergebnisse." },
        { img: { src: img("doc-mai-toc-truoc-khi-cat-tang"), alt: "Eine Friseurin teilt mit beiden Händen das trockene blonde Haar einer Kundin entlang einer geraden Linie auf dem Oberkopf, um zu sehen, wie dicht es ist" } },
        {
          table: {
            head: ["Haar", "Was Stufen bewirken", "Wie schneiden"],
            rows: [
              ["Dicht, schwer", "Leichter, weniger Masse in den Spitzen", "Verträgt Stufen, sie dürfen deutlich sichtbar sein"],
              ["Fein, dünn", "Spitzen werden schnell fransig", "Wenige, lange Stufen, damit die Spitzen dicht bleiben"],
              ["Lockig", "Gibt den Locken Form", "Länger schneiden als geplant oder trocken mit erlernter Technik"],
              ["Wirbel am Oberkopf", "Kurze Stufen stehen dort senkrecht ab", "Stufen am Wirbel lang genug lassen"],
            ],
          },
        },
        { img: { src: img("toc-xoan-co-len-khi-kho"), alt: "Eine Frau mit trockenen kastanienbraunen Locken, die Friseurin hebt eine Locke mit der Fingerspitze an und sie springt wieder hoch", caption: "Lockiges Haar springt beim Trocknen stark zurück. Die Länge im nassen Zustand ist nicht die Länge, mit der die Kundin nach Hause geht." } },
        { img: { src: img("xoay-toc-o-dinh-dau"), alt: "Nahaufnahme des Oberkopfs eines Mannes mit dunkelbraunem Haar, das Haar wächst von einem Punkt aus spiralförmig im Uhrzeigersinn", caption: "Ein Wirbel am Oberkopf. Zu kurz geschnittene Stufen legen sich hier nicht hin." } },
        { note: "Eine Kundin mit feinem Haar, die sich „viele Stufen, damit es dicker aussieht“ wünscht, ist ein sehr häufiger Fall. Stufen machen Haar nicht dicker, sie nehmen Haar aus den Spitzen. Sagen Sie das vor dem Schnitt und schlagen Sie wenige, lange Stufen vor.", kind: "tip", title: "Bei feinem Haar ehrlich sein" },
      ],
    },
    {
      id: "abhebewinkel",
      title: "Abhebewinkel beim Haarschnitt: 0°, 45°, 90° und 180°",
      blocks: [
        { p: "Der Abhebewinkel ist der Winkel, in dem Sie die Partie vom Kopf weghalten. Je höher das Haar beim Schneiden angehoben wird, desto stärker unterscheiden sich die Längen, wenn es wieder fällt. Die vier Zahlen unten sind die gängigen Bezeichnungen im Handwerk." },
        {
          table: {
            head: ["Winkel", "So halten Sie das Haar", "Ergebnis"],
            rows: [
              ["0°", "Das Haar fällt gerade nach unten", "Eine kompakte Linie wie beim Bob"],
              ["45°", "Im unteren Bereich schräg angehoben", "Das Haar staffelt sich unten und behält Gewicht; Graduation oder tiefe Stufen genannt"],
              ["90°", "Senkrecht zur Kopfhaut, genau an der Schnittstelle", "Gleichmäßige Stufen entlang der Kopfform; passt zu kurzem und mittellangem Haar, langes Haar verliert Länge"],
              ["180°", "Gerade nach oben zum Oberkopf gehoben", "Oben am kürzesten, nach unten länger; lange Stufen, die die Länge erhalten"],
            ],
          },
        },
        { img: { src: img("goc-nang-45-do-tang-thap"), alt: "Eine Friseurin hinter einer Kundin hebt im unteren Hinterkopf eine Partie nasses Haar schräg an und setzt die Schere an, das obere Haar ist weggesteckt", caption: "Unten schräg angehoben: Das Haar staffelt sich und behält sein Gewicht." } },
        { img: { src: img("goc-nang-90-do-vuong-goc-da-dau"), alt: "Eine Friseurin zieht hinter dem Oberkopf eine senkrechte Partie im rechten Winkel zur Kopfhaut nach hinten und hält sie mit dem Kamm zwischen zwei Fingern", caption: "90°: die Partie senkrecht zur Kopfhaut, genau dort, wo geschnitten wird." } },
        { img: { src: img("goc-nang-180-do-tang-dai-o-dinh"), alt: "Eine Friseurin kämmt das Haar auf dem Oberkopf einer Kundin gerade nach oben zur Decke, hält es zwischen zwei Fingern und schneidet darüber waagerecht ab", caption: "180°: das Deckhaar gerade nach oben gehoben. Das ist der Winkel für lange Stufen." } },
        { p: "Für eine Kundin mit langem Haar, die Stufen ohne Längenverlust möchte, heißt die Antwort auf dem Oberkopf 180°. Das Deckhaar liegt dem Schnittpunkt am nächsten und wird deshalb am kürzesten. Je tiefer das Haar wächst, desto weiter ist sein Weg bis zum Schnittpunkt, und desto länger ist es, wenn es fällt. Schneiden Sie dagegen den ganzen Kopf mit 90°, ist jede Partie von der Kopfhaut aus gemessen gleich lang, und langes Haar verliert seine Spitzen." },
        { note: "0°, 45°, 90° und 180° sind gängige Bezeichnungen. Jede Schule misst und benennt sie etwas anders, und die Ausbildung unterscheidet sich von Land zu Land, das Prinzip ist aber dasselbe. Dieser Artikel ist eine Lernhilfe und ersetzt keine Berufsausbildung.", kind: "info", title: "Zu den Namen der Winkel" },
      ],
    },
    {
      id: "leitstraehnen-und-verschieben",
      title: "Wandernde und feststehende Leitsträhne, und das Verschieben",
      blocks: [
        { p: "Eine Leitsträhne ist eine bereits geschnittene Partie, an der Sie die folgenden Partien ausrichten. Es gibt zwei Arten, und sie führen zu sehr unterschiedlichen Ergebnissen." },
        {
          ul: [
            "**Wandernde Leitsträhne.** Jede neue Partie nimmt etwas von der gerade geschnittenen mit und wird passend dazu geschnitten. Die Leitsträhne wandert mit Ihnen um den Kopf, das Ergebnis sind gleichmäßige Stufen.",
            "**Feststehende Leitsträhne.** Die Leitsträhne bleibt an einem Ort, und jede Partie wird genau an diesen Ort gezogen und dort geschnitten. Je weiter eine Partie von der Leitsträhne entfernt ist, desto länger bleibt sie.",
          ],
        },
        { p: "Ein Haarschnitt nutzt oft beide, wandernd in einem Bereich und feststehend in einem anderen. Mit einer feststehenden Leitsträhne **verschieben** Sie das Haar: Sie bewegen es weg von seinem natürlichen Fall, um es zu schneiden. Die Zugrichtung entscheidet, was lang bleibt und was kurz wird." },
        {
          table: {
            head: ["Sie möchten", "Haar ziehen", "Ergebnis"],
            rows: [
              ["Länge an der Front erhalten", "Fronthaar nach hinten, zu einer Leitsträhne am Hinterkopf", "Das Fronthaar bleibt länger"],
              ["Gesichtsumrahmende Stufen", "Nach vorn", "Kurz um das Gesicht, nach hinten allmählich länger"],
            ],
          },
        },
        { note: "Viele junge Friseurinnen verlieren vorne Länge, nur weil sie nicht darauf achten, in welche Richtung sie das Haar ziehen. Fragen Sie sich vor jedem Schnitt: Wird diese Partie von ihrem natürlichen Fall aus nach vorn oder nach hinten verschoben?", kind: "tip", title: "Immer wissen, wohin Sie ziehen" },
      ],
    },
    {
      id: "aussenlinie-und-gesichtsumrahmung",
      title: "Zuerst die Außenlinie, dann die Stufen, dann die Gesichtsumrahmung",
      blocks: [
        { p: "Üblich ist es, zuerst die Außenlinie mit 0° zu schneiden, genau auf die mit der Kundin vereinbarte Länge. Die Außenlinie ist die Länge des ganzen Haarschnitts. Die Stufen darin werden danach geschnitten und müssen weich in die Außenlinie übergehen, ohne in sie hineinzuschneiden. Sind die Stufen für die Außenlinie zu kurz, werden die Spitzen dünn, und zwischen beiden Teilen entsteht ein sichtbarer Bruch." },
        { h3: "Gesichtsumrahmende Stufen: was die Kundin jeden Tag im Spiegel sieht" },
        { p: "Die Stufen um das Gesicht bemerkt die Kundin am meisten. Vereinbaren Sie, wo die kürzeste Stufe beginnt: am Wangenknochen, am Kinn oder am Schlüsselbein. Fangen Sie dann etwas länger an als geplant, denn kürzer geht immer." },
        { p: "Fragen Sie auch, wie sie ihr Haar zu Hause trägt, denn die Antwort verändert den Schnitt:" },
        {
          ul: [
            "**Sie bindet es oft zusammen.** Zu kurze Seitenstufen rutschen aus dem Zopf.",
            "**Sie lässt es an der Luft trocknen.** Bei glattem, feinem Haar wirken viele kurze Stufen schnell zerrupft. Weniger, längere Stufen sind pflegeleichter.",
            "**Sie föhnt jeden Morgen.** Gestuftes Haar lässt sich mit dem Föhn leichter stylen; zeigen Sie ihr, wie sie die gesichtsumrahmenden Partien föhnt. Siehe auch [Haare föhnen](lesson:say-tao-kieu-hieu-dung).",
          ],
        },
        { p: "Stumpf geschnittene Stufenspitzen wirken klar. Mit Point Cut in die Stufenspitzen werden sie weicher und gehen natürlicher ineinander über." },
        { note: "Beim Schneiden des Haares vor dem Gesicht zeigen die Scherenspitzen immer vom Gesicht der Kundin weg. Bitten Sie sie, die Augen zu schließen, damit keine geschnittenen Haare hineinfallen.", kind: "warn", title: "Sicherheit am Gesicht" },
      ],
    },
    {
      id: "typische-fehler",
      title: "Gleichmäßige Stufen und vier typische Fehler beim Stufenschnitt",
      blocks: [
        { p: "Ein Abhebewinkel, der in der Theorie stimmt, kann am Kopf der Kundin trotzdem danebengehen, weil drei Kleinigkeiten ihn unbemerkt verschieben." },
        {
          ul: [
            "**Zug.** Leicht und gleichmäßig halten, wie beim [Bob](lesson:cat-nu-bang-hieu-dung). Mit starkem Zug geschnittene Stufen springen nach dem Trocknen hoch, kürzer und ungleichmäßig.",
            "**Feuchtigkeit.** Halten Sie das Haar mit der Sprühflasche gleichmäßig feucht. Wo manche Partien trocken und andere nass sind, dehnt sich das Haar unterschiedlich und springt unterschiedlich zurück.",
            "**Ihr Standort.** Ihr Körper steht direkt vor der Partie, die Sie schneiden. Stehen Sie seitlich, ziehen Ihre Hände zu dieser Seite und verändern den Abhebewinkel, ohne dass Sie es merken.",
          ],
        },
        { img: { src: img("xit-am-deu-toc-khi-cat-tang"), alt: "Eine Friseurin hinter einer Kundin sprüht aus einer Metallsprühflasche Wasser über blondes Haar, das ordentlich abgeteilt und festgesteckt ist", caption: "Angetrocknete Partien wieder einsprühen, bevor Sie weiterarbeiten, damit der ganze Kopf gleich feucht ist." } },
        { h3: "Gegenkontrolle und Balance" },
        { p: "Wo Sie mit senkrechten Partien geschnitten haben, kontrollieren Sie mit waagerechten, und umgekehrt. Was heraussteht, nehmen Sie weg. Ziehen Sie dann die beiden kürzesten Partien links und rechts vom Gesicht nach unten und prüfen Sie, ob sie gleich hoch sind. Nach dem Föhnen schauen Sie noch einmal: Ist das Volumen auf beiden Seiten gleich, und gibt es irgendwo ein Loch?" },
        { h3: "Vier Fehler und worauf Sie achten" },
        {
          table: {
            head: ["Fehler", "Ursache", "So vermeiden Sie ihn"],
            rows: [
              ["Deckstufen so kurz, dass sie wie ein Hut abstehen", "Oben zu viel geschnitten, vor allem am Wirbel", "Wenig schneiden, Haar fallen lassen, ansehen, dann weiterschneiden"],
              ["Fransige, durchsichtige Spitzen", "Zu viele Stufen für die Haardichte oder Stufen zu kurz für die Außenlinie", "Wenige, lange Stufen bei feinem Haar; nie in die Außenlinie schneiden"],
              ["Beide Gesichtsseiten ungleich", "Seitlich gestanden, unterschiedlicher Zug je Seite, kein Vergleich", "Gleiche Leitsträhne und gleicher Zug; die zwei kürzesten Partien im Spiegel vergleichen"],
              ["Länge an der Front verloren", "In die falsche Richtung verschoben", "Für lange Front das Fronthaar nach hinten ziehen"],
            ],
          },
        },
        { p: "Alle vier lassen sich auf drei Gewohnheiten zurückführen: lang anfangen, das Haar im richtigen Winkel halten und oft kontrollieren." },
      ],
    },
    {
      id: "werkzeug-und-kundennotizen",
      title: "Nach dem Schnitt: Werkzeug und Notizen für das nächste Mal",
      blocks: [
        { p: "Scheren, Kämme und Clips werden nach jeder Kundin nach Herstellerangabe gereinigt und desinfiziert, wie im Artikel [Instrumente desinfizieren](lesson:ve-sinh-dung-cu) beschrieben. Hygienevorschriften und die Regeln für die Berufsausübung unterscheiden sich von Land zu Land; erkundigen Sie sich, was dort gilt, wo Sie arbeiten, etwa beim örtlichen Gesundheitsamt." },
        { p: "Einen Stufenschnitt können Sie nur genau wiederholen, wenn Sie sich an zwei Dinge erinnern: die Länge und den Beginn der Gesichtsumrahmung. Notieren Sie in VaraaAi beides in den Notizen der [Kundenkartei](lesson:khach-hang) und lesen Sie es vor ihrem nächsten [Termin](lesson:lich-hen) noch einmal, damit Sie genauso schneiden. Steht der Stufenschnitt noch nicht auf der Buchungsseite des Salons, [legen Sie die Leistung an](lesson:dich-vu), mit einer Dauer, die für Beratung und Föhnen reicht." },
      ],
    },
  ],
  faq: [
    {
      q: "Was ist ein Stufenschnitt, und was unterscheidet ihn vom Kompaktschnitt?",
      a: "Beim Kompaktschnitt endet jede Strähne an derselben Linie, die Spitzen sind dicht und schwer. Beim Stufenschnitt ist das obere Haar kürzer als das darunter und überlappt es wie Dachziegel. Das Haar wird leichter, bekommt Volumen und Bewegung, aber die Spitzen verlieren etwas Gewicht.",
    },
    {
      q: "Sind Stufen bei feinem Haar sinnvoll?",
      a: "Ja, mit wenigen, langen Stufen. Stufen nehmen den Spitzen Gewicht, deshalb lassen viele Stufen feines, dünnes Haar an den Spitzen fransig und durchsichtig wirken. Dicker wird das Haar durch Stufen nicht.",
    },
    {
      q: "Wird das Haar durch einen Stufenschnitt kürzer?",
      a: "Nicht unbedingt. Bei langem Haar schneidet die Friseurin die Außenlinie auf die vereinbarte Länge und hebt das Deckhaar für lange Stufen gerade nach oben auf 180°: oben am kürzesten, nach unten länger. Länge geht nur verloren, wenn der ganze Kopf mit 90° geschnitten wird oder die Stufen in die Außenlinie schneiden.",
    },
    {
      q: "Was ist der Unterschied zwischen 90° und 180° Abhebewinkel?",
      a: "Bei 90° wird die Partie senkrecht zur Kopfhaut an der Schnittstelle gehalten; das ergibt gleichmäßige Stufen entlang der Kopfform und passt zu kurzem und mittellangem Haar. Bei 180° wird das Haar gerade nach oben zum Oberkopf gehoben; das ergibt lange Stufen, die die Länge erhalten. Es sind gängige Bezeichnungen, und Schulen messen sie etwas unterschiedlich.",
    },
    {
      q: "Warum stehen meine oberen Stufen ab?",
      a: "Weil die Stufen oben zu kurz geschnitten wurden, meist genau am Wirbel. Kurzes Haar am Wirbel ist nicht schwer genug, um sich hinzulegen. Schneiden Sie zuerst wenig, lassen Sie das Haar fallen und schauen Sie, und lassen Sie das Haar am Wirbel lang genug.",
    },
    {
      q: "Worauf muss man bei Stufen in lockigem Haar achten?",
      a: "Stufen geben Locken Form, doch lockiges Haar springt beim Trocknen stark zurück. Die Friseurin schneidet es deshalb länger als geplant oder trocken mit einer erlernten Technik, damit die trockene Länge der Länge entspricht, die die Kundin wollte.",
    },
  ],
  related: ["cat-nu-tang", "toc-tu-van-chia-vung-hieu-dung", "cat-nu-bang-hieu-dung", "cat-mai-hieu-dung"],
};

export default article;

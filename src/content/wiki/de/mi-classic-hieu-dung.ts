import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-classic-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "was-sind-classic-wimpern",
  lesson: "mi-classic-hieu-dung",
  category: "lash",
  title: "Was sind Classic Wimpern? Haltbarkeit, Wirkung auf die Naturwimpern und die Wahl der passenden Extension",
  metaTitle: "Classic Wimpern: Haltbarkeit und gesunde Naturwimpern",
  metaDescription:
    "Classic Wimpern sind 1:1, eine Extension pro Naturwimper. Der Wimpernzyklus, warum alle 2–3 Wochen aufgefüllt wird, Stickies, Länge, Stärke und Biegung.",
  keyword: "Classic Wimpern",
  keywords: [
    "Classic Wimpern wie lange halten",
    "1:1 Technik Wimpernverlängerung",
    "schaden Classic Wimpern den Naturwimpern",
    "Stickies Wimpernverlängerung",
    "Länge und Stärke der Extensions wählen",
    "Wimpernkleber Luftfeuchtigkeit",
  ],
  excerpt: "Classic heißt 1:1 und wirkt so natürlich wie gut aufgetragene Mascara. Der Artikel erklärt den Zyklus der Naturwimper, warum Extensions nach und nach ausfallen und welche drei Regeln die Wimpern gesund halten.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-noi-mi-classic-xem-nhip-ben-cua-so-studio"),
    alt: "Eine Wimpernstylistin mit hochgestecktem Haar, cremefarbenem Oberteil und schwarzen Handschuhen sitzt am Fenster des Studios und hält prüfend eine Pinzette hoch",
  },
  takeaways: [
    "Classic Wimpern sind **1:1**: Jede Naturwimper trägt genau eine Extension, der Look wirkt natürlich wie Mascara.",
    "Naturwimpern fallen in ihrem eigenen Rhythmus aus, und die Extension geht mit. Deshalb kommen Kundinnen meist nach **2–3 Wochen** zum Auffüllen.",
    "Drei Dinge halten die Naturwimpern gesund: jede Wimper isolieren, eine Extension wählen, die die **Naturwimper tragen kann**, und sie etwa **0,5–1 mm** vom Lid entfernt ansetzen.",
    "Wimpernkleber härtet mit der Luftfeuchtigkeit aus. Halten Sie Luftfeuchtigkeit und Temperatur im Bereich, den der Kleberhersteller angibt.",
    "Lichte Naturwimpern bleiben mit Classic licht, nur länger und dunkler. Für vollere, dunklere Wimpern braucht es Volumen oder Hybrid.",
  ],
  intro: [
    "Was sind Classic Wimpern, wie lange halten sie und schaden sie den Naturwimpern? Kundinnen stellen diese Fragen, bevor sie sich hinlegen, und wer das Handwerk lernt, muss sie beantworten können. Classic heißt 1:1: Jede Naturwimper trägt genau eine Extension. Ob die eigenen Wimpern der Kundin nach Jahren mit Extensions noch gesund sind, hängt davon ab, wie gut die Wimpernstylistin die Naturwimper versteht.",
    "Dieser Artikel folgt der Lektion „Classic lashes: understand them for beautiful lashes and healthy natural lashes“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach können Sie einer Kundin erklären, warum Extensions nach und nach ausfallen, wählen eine Extension, die die Naturwimper tragen kann, und verstehen, warum ein zu trockener oder zu feuchter Raum die Haltbarkeit eines Sets verkürzt.",
  ],
  sections: [
    {
      id: "was-ist-classic",
      title: "Was Classic Wimpern sind und wie sie aussehen",
      blocks: [
        { p: "Bei Classic Wimpern, auch 1:1-Technik genannt, wird **eine Extension auf eine isolierte Naturwimper** geklebt. Keine Büschel, keine Fächer. Danach ist der Wimpernkranz länger und dunkler, die Wimpern stehen aber weiterhin einzeln, wie bei Augen mit sehr sorgfältig aufgetragener Mascara." },
        { p: "Da jede Naturwimper nur eine Extension trägt, kommen bei Classic keine zusätzlichen Wimpern hinzu. Dichte Naturwimpern ergeben ein dichtes Ergebnis. Lichte Naturwimpern bleiben licht, nur länger und dunkler. Sagen Sie das in der Beratung, bevor die Kundin den dichten Wimpernkranz von ihrem Beispielfoto erwartet." },
        { img: { src: img("bo-mi-classic-moi-soi-mi-that-mot-soi-noi"), alt: "Nahaufnahme eines geschlossenen Auges mit fertigem Classic-Set, jede Wimper einzeln, im inneren Winkel kurz und zum äußeren Winkel hin allmählich länger", caption: "Ein fertiges Classic-Set: eine Extension auf jeder Naturwimper, keine klebt an ihrer Nachbarin." } },
        { p: "Wer wirklich volle, dunkle Wimpern möchte, braucht eine andere Technik: [Volumenwimpern](lesson:mi-volume-hieu-dung) oder Hybrid. Die praktische Arbeit, vom Anlegen der Pads bis zum Abnehmen, beschreibt die [Anleitung für Classic Wimpern](lesson:mi-classic)." },
      ],
    },
    {
      id: "wimpernzyklus",
      title: "Der Zyklus der Naturwimper: warum Extensions nach und nach ausfallen",
      blocks: [
        { p: "Naturwimpern haben wie Haare einen eigenen Lebenszyklus mit drei Phasen. Die Zahlen schwanken von Mensch zu Mensch; die Tabelle zeigt nur die Reihenfolge." },
        {
          table: {
            head: ["Phase", "Dauer", "Die Wimper"],
            rows: [
              ["Wachstum", "Meist etwa ein Monat bis sechs Wochen", "Wird jeden Tag länger"],
              ["Übergang", "Einige Wochen", "Hört auf zu wachsen"],
              ["Ruhe", "Mehrere Monate", "Bleibt, fällt dann aus, und an ihrer Stelle wächst eine neue"],
            ],
          },
        },
        { p: "Wichtiger als die Zahlen: Auf jedem Lid wachsen zu jedem Zeitpunkt manche Wimpern, andere ruhen, und wieder andere fallen bald aus. Keine zwei Wimpern laufen nach demselben Zeitplan. Ein paar Wimpern am Tag zu verlieren ist also normal, und eine Extension fällt mit der Naturwimper aus, an der sie sitzt." },
        { img: { src: img("mi-that-soi-dai-soi-non-truoc-khi-noi-mi"), alt: "Nahaufnahme eines geschlossenen Auges vor dem Set, lange Naturwimpern zwischen kurzen, jungen Wimpern, auf einem weißen Pad liegt eine ausgefallene Wimper", caption: "Naturwimpern vor dem Set: lange Wimpern, junge Wimpern und eine gerade ausgefallene Wimper am selben Lid." } },
        { h3: "Einen natürlichen Ausfall erkennen" },
        { p: "Sehen Sie sich eine ausgefallene Wimper genau an, erkennen Sie an der Wurzel eine kleine, helle Verdickung. Diese Wimper war am Ende ihres Zyklus angekommen; der Kleber hat ihr nicht geschadet. Sorgt sich eine Kundin wegen Wimpern auf dem Kopfkissen, können Sie ihr diese helle Wurzel zeigen." },
        { img: { src: img("soi-mi-rung-tu-nhien-mang-theo-soi-noi"), alt: "Eine ausgefallene Wimper liegt auf einer Fingerspitze in schwarzem Handschuh, an der Wurzel eine kleine helle Verdickung, die schwarze Extension haftet noch daran", caption: "Eine natürlich ausgefallene Wimper hat an der Wurzel eine kleine helle Verdickung, und ihre Extension geht mit." } },
        { h3: "Junge Wimpern: auslassen oder ganz leicht arbeiten" },
        { p: "Einsteigerinnen setzen oft auf jede sichtbare Wimper eine Extension, auch auf sehr kurze, feine Wimpern, die gerade erst zu wachsen begonnen haben. Eine junge Wimper ist nicht stark genug für eine lange, dicke Extension. Bekommt sie eine, wird sie leicht zu früh herausgezogen oder wächst schief. Lassen Sie sie bis zum nächsten Auffüllen aus, wenn sie länger und kräftiger ist, oder geben Sie ihr eine sehr kurze, sehr leichte Extension." },
      ],
    },
    {
      id: "haltbarkeit",
      title: "Wie lange Classic Wimpern halten",
      blocks: [
        { p: "Eine Zahl für alle Kundinnen gibt es nicht, denn ein Set lichtet sich in dem Tempo, in dem die einzelne Person Wimpern verliert. Üblich ist im Handwerk ein **Auffülltermin nach 2–3 Wochen**: Die Wimpernstylistin setzt dort neue Extensions, wo der Wimpernkranz lichter geworden ist." },
        { p: "Ob die Wimpern lange halten oder schnell licht werden, entscheiden die Gewohnheiten der Kundin. Schwimmen, Sauna, Augenreiben und Schlafen auf dem Bauch lassen Wimpern früher ausfallen. Fragen Sie in der Beratung danach und erklären Sie die Pflege, bevor Sie beginnen:" },
        {
          ul: [
            "Die Wimpern so lange trocken halten, wie der Kleberhersteller angibt.",
            "Keine ölhaltigen Produkte am Wimpernansatz.",
            "Die Wimpern jeden Tag bürsten.",
            "Nicht reiben und keine Extensions herausziehen.",
          ],
        },
      ],
    },
    {
      id: "schaden-naturwimpern",
      title: "Schaden Classic Wimpern den Naturwimpern?",
      blocks: [
        { p: "Naturwimpern nehmen Schaden, wenn ein Set falsch gearbeitet ist. Die Lektion nennt drei Fehler, und jeder entspricht einer Regel der Classic-Technik. Wer alle drei Regeln einhält, erhält die Wimpern der Kundin auch über Jahre mit Extensions gesund." },
        {
          table: {
            head: ["Fehler", "Was mit der Naturwimper passiert", "Richtig"],
            rows: [
              ["Sticky: Kleber verbindet zwei Naturwimpern", "Sie wachsen und fallen nach verschiedenen Zeitplänen und ziehen aneinander; die Kundin spürt es, Wimpern fallen zu früh aus", "Jede Wimper isolieren, eine Extension pro Naturwimper"],
              ["Extension zu lang oder zu dick", "Die Naturwimper biegt sich und bricht mit der Zeit oder fällt zu früh aus", "Eine Extension wählen, die die Naturwimper tragen kann"],
              ["Am Lid gesetzt, Kleber auf der Haut", "Kratzen, Jucken, manchmal Reizung; der harte Kleber auf der Haut zieht an der wachsenden Wimper", "Ansatz der Extension etwa 0,5–1 mm von der Lidhaut entfernt"],
            ],
          },
        },
        { h3: "Wie ein Sticky den Wimpern schadet" },
        { p: "Zwei zusammengeklebte Naturwimpern heißen im Fachjargon Sticky. Wird eine von beiden länger oder ist ihre Zeit zum Ausfallen gekommen, hält die andere sie fest und zieht an ihr. Die Kundin spürt etwas Kratzendes, Festhängendes. Mit der Zeit nimmt der Follikel Schaden, und der Naturwimpernkranz wird lichter. Deshalb lautet die erste Regel bei Classic: jede Wimper isolieren, bevor Sie ansetzen." },
        { img: { src: img("loi-dinh-chum-khi-noi-mi-classic"), alt: "Nahaufnahme eines geschlossenen Auges, bei dem zwei Wimpern in der Mitte des Wimpernkranzes über Kreuz verklebt sind, am Ansatz ein schwarzer Kleberklumpen", caption: "Zur Veranschaulichung eines Stickys: zwei zusammengeklebte Wimpern und ein Kleberklumpen am Lid. Das darf nie passieren." } },
        { h3: "Der Ansatz: knapp neben dem Lid" },
        { p: "Die Extension liegt an der Naturwimper entlang, ihr Ansatz einen halben bis einen Millimeter von der Lidhaut entfernt, ohne sie zu berühren. Zu weit draußen ist ebenfalls ein Fehler: Die Extension sitzt locker, steht ab und fällt früh ab." },
        { img: { src: img("chan-soi-mi-noi-cach-da-mi"), alt: "Ein Classic-Wimpernkranz ganz nah von der Seite, der Ansatz jeder Extension beginnt mit etwas Abstand zum Lid, auf der Haut ist kein Kleber", caption: "Richtig gearbeitet: ein sauberer Hautstreifen zwischen Lid und dem Ansatz jeder Extension." } },
      ],
    },
    {
      id: "laenge-staerke-biegung",
      title: "Länge, Stärke und Biegung so wählen, dass die Naturwimper sie trägt",
      blocks: [
        { p: "Stellen Sie sich die Naturwimper als kleinen Zweig vor. Hängt etwas zu Langes, zu Schweres daran, biegt sich der Zweig. Mit einer Extension ist es genauso, deshalb beginnt die Auswahl bei der Naturwimper und nicht beim Foto, das die Kundin mitbringt." },
        {
          ul: [
            "**Länge:** nicht viel länger als die Naturwimper.",
            "**Stärke:** nicht dicker oder schwerer, als die Naturwimper tragen kann. Feine, kurze Wimpern bekommen feinere, kürzere Extensions.",
            "**Biegung:** nach Augenform und Wuchsrichtung der Naturwimper gewählt, damit die Extension der Wimper folgt, ohne hochzuklappen oder herabzuhängen.",
          ],
        },
        { img: { src: img("loi-soi-mi-noi-qua-dai-qua-nang"), alt: "Nahaufnahme eines geschlossenen Auges mit zu langen, zu dicken Extensions, die auf das Pad hängen, sich kreuzen und Lücken lassen", caption: "Zur Veranschaulichung zu langer, schwerer Extensions: Die Wimpern hängen, verheddern sich und zeigen schon Lücken." } },
        { note: "Setzen Sie keine sehr dicken, sehr langen Extensions auf feine, schwache Wimpern, nur um der Kundin einen Gefallen zu tun. Den Preis zahlen ihre Naturwimpern. Erklären Sie es ehrlich, wählen Sie Extensions, die die Wimpern tragen können, oder schlagen Sie eine andere Technik vor.", kind: "warn", title: "Wenn die Kundin mehr möchte, als ihre Wimpern tragen" },
        { p: "Wie Sie Längen für jede Zone des Auges und für jede Augenform wählen, ist ein eigenes Thema und steht im Artikel zum [Wimpern-Mapping](lesson:mi-mapping-hieu-dung)." },
        { note: "Notieren Sie für jede Kundin Längen, Stärke, Biegung und Kleber. Das nächste Auffüllen geht schneller, und das Set bleibt einheitlich. In VaraaAi stehen diese Notizen im [Kundenprofil](lesson:khach-hang).", kind: "tip", title: "Das Notizbuch der Wimpernstylistin" },
      ],
    },
    {
      id: "kleber-luftfeuchtigkeit",
      title: "Wimpernkleber, Luftfeuchtigkeit und Dämpfe",
      blocks: [
        { p: "Wimpernkleber ist Cyanacrylat, aus derselben Familie wie Sekundenkleber, und härtet mit der Feuchtigkeit in der Luft aus. Luftfeuchtigkeit und Temperatur im Raum entscheiden deshalb, ob er schnell oder langsam aushärtet. Jeder Kleberhersteller nennt einen passenden Bereich; Ihre Aufgabe ist, den Raum darin zu halten." },
        {
          table: {
            head: ["Raum", "Wie sich der Kleber verhält"],
            rows: [
              ["Zu trocken", "Härtet langsam aus und gibt mehr Dämpfe ab"],
              ["Zu feucht", "Härtet zu schnell aus, die Verbindung wird spröde und hält schlecht"],
            ],
          },
        },
        { img: { src: img("may-tao-am-va-keo-noi-mi-trong-phong-lam-mi"), alt: "Eine Ecke eines Wimpernstudios mit einer weißen Fensterbank aus Stein, darauf ein kleiner Luftbefeuchter, der Nebel abgibt, und eine schwarze Flasche Wimpernkleber", caption: "Ein Luftbefeuchter hilft, den Raum im Bereich des Kleberherstellers zu halten." } },
        { p: "Auch der Umgang mit dem Kleber wirkt sich auf die Haltbarkeit aus:" },
        {
          ul: [
            "Die Flasche nach Anleitung des Herstellers schütteln, einen kleinen Tropfen auf einen Jadestein oder Kleberring geben und die Flasche sofort schließen.",
            "Den Tropfen oft erneuern, denn ein offen liegender Tropfen dickt ein und klebt schlecht.",
            "Nur den Ansatz der Extension eintauchen, gerade genug Kleber, nie ein Klumpen.",
          ],
        },
        { note: "Die Dämpfe brennen in den Augen, deshalb bleiben die Augen der Kundin die ganze Zeit vollständig geschlossen, und der Klebertropfen liegt nie direkt unter ihrer Nase. Die Dämpfe können außerdem Allergien auslösen, bei Kundinnen wie bei Wimpernstylistinnen. Anzeichen und was zu tun ist, beschreibt der Artikel [Allergien und Chemikalien](lesson:di-ung-hoa-chat).", kind: "warn", title: "Kleberdämpfe" },
      ],
    },
    {
      id: "beratung-ehrlichkeit",
      title: "Beratung, und wann Sie kein Set machen",
      blocks: [
        { p: "Bevor Sie beginnen, schauen und fragen Sie immer. Rote, juckende oder tränende Augen, ein Gerstenkorn, geschwollene oder verkrustete Lidränder, eine kürzlich erfolgte Augen-OP oder eine frühere Reaktion auf Wimpernkleber: heute nicht. Die vollständige Liste und wie Sie freundlich ablehnen, steht im Artikel [wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam)." },
        { p: "Behandeln Sie die Beratung nie als Formsache. Fragen Sie, ob sie einen sehr natürlichen Look oder etwas Volleres möchte, ob sie Kontaktlinsen trägt, schwimmt, in die Sauna geht, sich die Augen reibt oder auf dem Bauch schläft. Sagen Sie dann ehrlich, was Classic leistet: einen natürlichen Look, dessen Fülle sich nach ihren eigenen Wimpern richtet." },
        { img: { src: img("khach-soi-guong-sau-khi-noi-mi-classic"), alt: "Eine blonde Kundin in cremefarbenem Pullover sitzt auf einem Stuhl und betrachtet ihre neuen Wimpern in einem Handspiegel, hinter ihr lächelt die Wimpernstylistin", caption: "Eine Kundin, der vorher erklärt wurde, wie Classic aussieht, ist mit genau diesem Ergebnis zufrieden." } },
        { p: "Ein komplettes Classic-Set dauert oft 1,5–2 Stunden, und Eile führt zu schlecht isolierten Wimpern. Nimmt Ihr Studio Buchungen über VaraaAi an, tragen Sie unter den [Leistungen](lesson:dich-vu) die echte Dauer dieser Behandlung ein und buchen den Auffülltermin im [Kalender](lesson:lich-hen), bevor die Kundin geht." },
        { note: "Trockenzeiten, Luftfeuchtigkeit und Raumtemperatur richten sich immer nach der Anleitung des Kleberherstellers. Dieser Artikel ist eine Lernhilfe und keine Qualifikation, und die Vorschriften für Kosmetikbehandlungen unterscheiden sich von Land zu Land.", kind: "info", title: "Hinweis" },
      ],
    },
  ],
  faq: [
    {
      q: "Wie lange halten Classic Wimpern?",
      a: "Ein Set lichtet sich im Takt des natürlichen Wimpernzyklus, denn jede Extension fällt mit der Naturwimper aus, an der sie sitzt. Kundinnen kommen meist nach 2–3 Wochen zum Auffüllen, je nachdem, wie schnell sie Wimpern verlieren und wie sie die Wimpern zu Hause pflegen.",
    },
    {
      q: "Fallen durch Classic Wimpern die eigenen Wimpern aus?",
      a: "Naturwimpern werden zu früh herausgezogen, wenn ein Set falsch gearbeitet ist: zwei Wimpern zu einem Sticky verklebt, zu lange oder schwere Extensions oder Kleber auf dem Lid. Trägt jede Naturwimper eine Extension, die sie tragen kann, etwa 0,5–1 mm vom Lid entfernt gesetzt, wächst und fällt die Wimper in ihrem normalen Zyklus.",
    },
    {
      q: "Warum verliere ich mit Extensions jeden Tag ein paar Wimpern?",
      a: "Jeden Tag erreichen ein paar Naturwimpern das Ende ihres Zyklus, und die Extensions darauf fallen mit aus. Eine natürlich ausgefallene Wimper hat an der Wurzel eine kleine helle Verdickung. Das ist kein Zeichen dafür, dass der Kleber die Wimpern geschädigt hat.",
    },
    {
      q: "Sind Classic Wimpern für lichte Wimpern geeignet?",
      a: "Sie lassen sich machen, aber die Kundin sollte das Ergebnis vorher kennen: Classic setzt eine Extension auf eine Naturwimper, lichte Wimpern bleiben also licht, nur länger und dunkler. Wer volle, dunkle Wimpern möchte, wird zu Volumen oder Hybrid beraten, mit Extensions, die die eigenen Wimpern tragen können.",
    },
    {
      q: "Was ist der Unterschied zwischen Classic und Volumenwimpern?",
      a: "Bei Classic sitzt eine Extension auf einer Naturwimper, das wirkt natürlich wie Mascara. Bei Volumen sitzt ein Fächer aus mehreren sehr feinen Extensions auf einer Naturwimper, der Wimpernkranz wird voller. Für beide gilt dieselbe Regel: immer auf genau eine Naturwimper.",
    },
    {
      q: "Was sollte man nach Classic Wimpern vermeiden?",
      a: "Die Wimpern so lange trocken halten, wie der Kleberhersteller angibt, keine ölhaltigen Produkte am Wimpernansatz, täglich bürsten, nicht an den Augen reiben und keine Extensions herausziehen. Schwimmen, Sauna und Schlafen auf dem Bauch lassen die Wimpern schneller licht werden.",
    },
  ],
  related: ["mi-classic", "mi-chuan-bi-hieu-dung", "mi-volume-hieu-dung", "mi-dam-thao-hieu-dung"],
};

export default article;

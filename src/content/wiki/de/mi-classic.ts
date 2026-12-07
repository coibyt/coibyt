import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-classic/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "classic-wimpernverlaengerung-anleitung",
  lesson: "mi-classic",
  category: "lash",
  title: "Classic Wimpernverlängerung Anleitung: 12 Schritte von der Beratung bis zur Pflege danach",
  metaTitle: "Classic Wimpernverlängerung Anleitung: 12 Schritte",
  metaDescription:
    "Classic Wimpernverlängerung Schritt für Schritt: Beratung, Reinigung, Gelpads, eine Wimper isolieren, Kleber, Abstand 0,5–1 mm zum Lid, Stickies und Pflege.",
  keyword: "Classic Wimpernverlängerung Anleitung",
  keywords: ["Wimpernverlängerung lernen", "1:1 Technik Schritt für Schritt", "Abstand Extension zum Lid", "wie viel Kleber Wimpernverlängerung", "Classic Set wie lange dauert es", "Wimpernverlängerung für Anfängerinnen"],
  excerpt: "Eine Extension auf jeder Naturwimper: die zwölf Schritte eines Classic-Sets mit Abstand zum Lid, Klebermenge und den Pflegehinweisen, die jede Kundin hören sollte.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-noi-mi-classic-cho-khach-tai-studio"),
    alt: "Eine Wimpernstylistin in cremefarbenem Oberteil und schwarzen Handschuhen setzt einer Kundin auf der Liege in einem eleganten Wimpernstudio Extensions",
  },
  takeaways: [
    "Classic Wimpern sind **1:1**: eine Extension auf einer isolierten Naturwimper.",
    "Drei Dinge gelten für das ganze Set: Die Augen der Kundin bleiben geschlossen, Sie isolieren genau eine Wimper, und **Kleber berührt nie die Haut**.",
    "Der Ansatz der Extension sitzt etwa **0,5–1 mm** vom Lid entfernt; nur 1–2 mm des Ansatzes kommen in den Kleber.",
    "Wechseln Sie die Zonen, damit der Kleber anziehen kann, und fahren Sie nach jeder Zone mit der Pinzette durch, um Stickies zu finden.",
    "Ein komplettes Classic-Set dauert meist etwa 1,5–2 Stunden; zum Auffüllen kommt die Kundin nach 2–3 Wochen wieder.",
  ],
  intro: [
    "Diese Classic Wimpernverlängerung Anleitung behandelt das Erste, was jede Wimpernstylistin wirklich beherrschen muss, denn alle späteren Techniken, Volumen und Hybrid eingeschlossen, bauen auf denselben Handgriffen auf: isolieren, eintauchen, ansetzen, prüfen. Classic heißt 1:1, jede Naturwimper trägt eine Extension.",
    "Der Artikel folgt der Lektion „Classic lashes: step-by-step practice“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sehen Sie sich das Video unten einmal an, um zu sehen, wie die Pinzetten gehalten werden, gehen Sie dann die Schritte durch und üben Sie am Übungskopf, bevor Sie an Kundinnen arbeiten.",
  ],
  sections: [
    {
      id: "was-ist-classic",
      title: "Was eine Classic Wimpernverlängerung ist",
      blocks: [
        { p: "Bei der Classic Wimpernverlängerung wird **eine Extension auf eine Naturwimper** geklebt, deshalb heißt die Technik auch 1:1. Das Ergebnis ist ein längerer, betonterer Wimpernkranz, der trotzdem natürlich wirkt, jede Wimper für sich, wie bei sehr sorgfältig aufgetragener Mascara." },
        { p: "Da jede Naturwimper nur eine Extension trägt, hängt die Fülle des Sets davon ab, wie viele Naturwimpern die Kundin hat. Beim Durchbürsten sehen Sie, welche Wimpern kräftig und lang sind und welche jung, kurz und fein, und wählen danach Länge und Stärke für jede Zone. Eine junge Wimper kann keine lange, schwere Extension tragen. Warum das so ist, erklärt der Theorieartikel [Was sind Classic Wimpern?](lesson:mi-classic-hieu-dung)." },
        { img: { src: img("bo-mi-classic-hoan-thien-tu-nhien"), alt: "Nahaufnahme des Gesichts einer blonden Kundin mit fertigem Classic-Set, die Wimpern stehen einzeln und wirken natürlich lang", caption: "Ein fertiges Classic-Set: weich, getrennt und natürlich." } },
      ],
    },
    {
      id: "vor-dem-start",
      title: "Vor dem Start: Beratung und wann Sie nicht arbeiten",
      blocks: [
        { p: "Die Beratung findet statt, solange die Kundin die Augen noch offen hat, und nachdem Sie sich die Hände gewaschen haben. Diese Fragen gehören dazu:" },
        {
          ul: [
            "Hat sie Allergien, und hat sie schon einmal auf Wimpernkleber reagiert?",
            "Sind ihre Augen gerade gerötet oder juckend, hat sie eine Augenerkrankung oder eine kürzlich erfolgte Augen-OP?",
            "Trägt sie Kontaktlinsen? Dann bitten Sie sie, die Linsen zuerst herauszunehmen.",
            "Möchte sie einen natürlichen Look oder etwas Volleres?",
          ],
        },
        { p: "Sind die Augen nicht gesund, arbeiten Sie nicht. Es geht dabei nicht darum, eine Kundin zu verlieren, sondern darum, ein entzündetes Auge nicht zu verschlimmern. Der Artikel [wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam) geht diese Fälle im Einzelnen durch." },
        { img: { src: img("tu-van-khach-truoc-khi-noi-mi"), alt: "Eine Wimpernstylistin sitzt einer Kundin auf einem cremefarbenen Sofa gegenüber und macht sich während der Beratung Notizen auf einem Klemmbrett", caption: "Beratung bei offenen Augen: Allergien, Augengesundheit, der gewünschte Look." } },
      ],
    },
    {
      id: "kleber-abstand",
      title: "Klebermenge und Abstand zum Lid: zwei Zahlen zum Auswendiglernen",
      blocks: [
        {
          table: {
            head: ["Handgriff", "Zahl", "Warum"],
            rows: [
              ["Ansatz der Extension in den Kleber tauchen", "Etwa 1–2 mm", "Gerade genug Kleber, dünn und gleichmäßig; mehr bildet einen Klumpen am Ansatz und führt zu Stickies"],
              ["Ansatz der Extension zum Lid", "Etwa 0,5–1 mm", "Kleber darf die Haut nicht berühren; eine Extension auf der Haut kratzt und reizt"],
            ],
          },
        },
        { p: "Die Extension liegt in derselben Richtung an der Naturwimper entlang und wird sanft angedrückt, damit sie dicht anliegt. Halten Sie sie einen Moment still, damit der Kleber greift, lösen Sie zuerst die Ansetzpinzette und zuletzt die Isolierpinzette." },
        { note: "Setzen Sie nicht nacheinander Wimpern, die direkt nebeneinander liegen. Eine im äußeren Winkel, eine in der Mitte, eine im inneren Winkel, dann wieder zurück. So hat der Kleber der vorigen Wimper Zeit auszuhärten, und Nachbarwimpern verkleben nicht. Viele Wimpernstylistinnen wechseln außerdem zwischen den Augen, damit jede Seite eine Pause bekommt.", kind: "tip", title: "Aus der Praxis" },
      ],
    },
    {
      id: "stickies",
      title: "Stickies: der Fehler, den Sie noch an der Liege finden müssen",
      blocks: [
        { p: "Ein Sticky entsteht, wenn Kleber zwei Naturwimpern verbindet oder eine Extension die Nachbarwimper mitnimmt. Jede Naturwimper wächst in ihrem eigenen Tempo, deshalb ziehen zwei verklebte Wimpern beim Wachsen aneinander. Die Kundin spürt etwas Kratzendes, und an der Naturwimper wird gezogen." },
        { p: "So prüfen Sie: Fahren Sie nach jeder Zone mit der geraden Pinzette leicht von der Wurzel bis zur Spitze durch die Wimpern. Jede Wimper muss für sich stehen. Kleben zwei zusammen, trennen Sie sie sofort und sehr behutsam, bevor der Kleber ganz ausgehärtet ist." },
        { p: "Meist liegt es an unvollständiger Isolierung oder zu viel Kleber. Eine einzige zusätzliche Wimper in der Isolierung genügt, damit der Kleber beide verbindet." },
      ],
    },
    {
      id: "laengen",
      title: "Länge Zone für Zone wählen",
      blocks: [
        { p: "Die Grundregel: am kürzesten im inneren Augenwinkel, dann allmählich länger zur Mitte und zum äußeren Winkel hin, für eine weiche, natürliche Augenform. Im inneren Winkel sind die Naturwimpern kurz und fein, wählen Sie dort kurze, leichte Extensions." },
        { p: "Einen Stil für jede Augenform zu wählen ist ein eigenes Thema, das der Artikel zum [Wimpern-Mapping](lesson:mi-mapping-hieu-dung) behandelt." },
      ],
    },
    {
      id: "pflege",
      title: "Pflege nach der Wimpernverlängerung: was Sie der Kundin sagen",
      blocks: [
        {
          ul: [
            "Kein Wasser, kein Dampf und kein Schwimmen, so lange wie der Kleberhersteller angibt, meist 24 bis 48 Stunden.",
            "Keine ölhaltigen Produkte am Wimpernansatz, denn Öl schwächt den Kleber.",
            "Die Wimpern jeden Tag sanft mit einem sauberen Bürstchen kämmen.",
            "Nicht reiben, nicht ziehen und keine Wimpernzange.",
            "Nach 2–3 Wochen zum Auffüllen wiederkommen.",
          ],
        },
        { img: { src: img("chai-mi-noi-moi-ngay-tai-nha"), alt: "Eine Kundin im cremefarbenen Seidenmantel kämmt vor dem Spiegel ihre Wimpernverlängerung mit einem sauberen Wimpernbürstchen", caption: "Tägliches Kämmen mit einem sauberen Bürstchen hält die Wimpern gleichmäßig in Form." } },
        { p: "Buchen Sie den Auffülltermin, bevor die Kundin geht. Arbeitet Ihr Studio mit VaraaAi, können Sie [den Termin](lesson:lich-hen) gleich am Empfang für sie eintragen und das System die Erinnerung schicken lassen; die Pflegehinweise können ihr per [Nachricht](lesson:tin-nhan-ai) noch einmal zugehen." },
        { p: "Ist die Kundin gegangen, kommen gebrauchte Wimpernbürstchen, Wattestäbchen und Pads in einen Mülleimer mit Deckel. Pinzetten werden nach jeder Kundin gereinigt und desinfiziert, wie im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu) beschrieben. Liege und Arbeitstisch werden abgewischt." },
        { note: "Trockenzeiten und die Arbeit mit dem Kleber richten sich immer nach der Anleitung des Kleberherstellers. Die Vorschriften für Kosmetikbehandlungen unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung.", kind: "info", title: "Hinweis" },
      ],
    },
  ],
  howTo: {
    title: "Classic Wimpernverlängerung Schritt für Schritt",
    id: "classic-schritte",
    after: "vor-dem-start",
    lead: "Zwölf Schritte in der Reihenfolge des Lektionsvideos. Die ersten fünf sind Vorbereitung, und eine sorgfältige Vorbereitung macht das Setzen der Wimpern schnell.",
    supplies: [
      "Classic-Wimpernpaletten, nach Länge sortiert",
      "Wimpernkleber und Jadestein oder Kleberring",
      "Gerade Pinzette zum Isolieren, gebogene Pinzette zum Ansetzen",
      "Wimpernreiniger und weicher Pinsel",
      "Gel-Augenpads und medizinisches Papiertape",
      "Einweg-Wimpernbürstchen und kleine Wattestäbchen",
    ],
    steps: [
      {
        name: "Beraten",
        text: "Waschen Sie sich die Hände und sprechen Sie mit der Kundin, solange ihre Augen offen sind: Allergien, frühere Reaktionen auf Kleber, Augengesundheit, Kontaktlinsen, der gewünschte Look. Gibt es ein Problem mit den Augen, arbeiten Sie nicht.",
      },
      {
        name: "Die Kundin wirklich bequem lagern",
        text: "Ein Nackenkissen, eine leichte Decke, vielleicht ein kleines Kissen unter den Knien. Ein komplettes Classic-Set dauert meist anderthalb bis zwei Stunden, und die Kundin liegt die ganze Zeit still mit geschlossenen Augen. Je entspannter sie ist, desto weniger bewegen sich ihre Augen.",
      },
      {
        name: "Die Naturwimpern reinigen",
        text: "Öl, Creme oder Lidschatten auf den Wimpern schwächen die Verbindung. Arbeiten Sie bei geschlossenen Augen Wimpernreiniger mit einem weichen Pinsel sanft von der Wurzel bis zur Spitze ein. Mit sauberem Wasser ausspülen und gründlich mit einem kleinen Ventilator trocknen oder an der Luft trocknen lassen.",
        image: { src: img("lam-sach-mi-that-bang-bot-rua-mi"), alt: "Ein weicher Pinsel voller Wimpernreiniger-Schaum gleitet sanft über die Wimpern einer Kundin mit geschlossenen Augen" },
      },
      {
        name: "Gel-Augenpads anlegen",
        text: "Das Pad deckt alle unteren Wimpern ab, damit keine an die oberen geklebt wird. Seine Oberkante liegt knapp unter dem unteren Wimpernkranz, ohne Wasserlinie oder Auge zu berühren; sonst kratzt und brennt es, und die Augen sind danach rot. Steht noch eine untere Wimper heraus, nehmen Sie ein kleines Stück medizinisches Papiertape.",
        image: { src: img("dan-mieng-lot-gel-duoi-mat"), alt: "Ein weißes, sichelförmiges Gelpad unter dem geschlossenen Auge einer Kundin, das die unteren Wimpern vollständig abdeckt" },
      },
      {
        name: "Bürsten und die Wimpern ansehen",
        text: "Bürsten Sie mit einem Einweg-Bürstchen, damit sich die Wimpern trennen und gleichmäßig liegen. Sehen Sie nach, welche Wimpern kräftig und lang und welche jung, kurz und fein sind, um Länge und Stärke für jede Zone zu wählen.",
      },
      {
        name: "Den Arbeitsplatz einrichten",
        text: "Wimpernpaletten nach Länge sortiert, Jadestein oder Kleberring mit einem frischen Tropfen, gerade und gebogene Pinzette, Einweg-Bürstchen und Wattestäbchen. Verschließen Sie die Kleberflasche gleich nach der Entnahme und halten Sie den Tropfen vom Gesicht der Kundin fern.",
        image: { src: img("dung-cu-noi-mi-classic"), alt: "Ein weißes Steintablett mit Goldrand, darauf eine Flasche Wimpernkleber, nach Länge sortierte Wimpernstreifen, ein Jadestein mit Klebertropfen, zwei Pinzetten und ein Wimpernbürstchen" },
      },
      {
        name: "Genau eine Naturwimper isolieren",
        text: "Halten Sie die gerade Pinzette in der nicht dominanten Hand, schieben Sie sie in die Wimpern, öffnen Sie die Spitzen leicht und drücken Sie die Nachbarwimpern beiseite, bis eine einzige Naturwimper frei steht.",
        image: { src: img("tach-mot-soi-mi-that-bang-nhip"), alt: "Zwei Pinzetten in den schwarz behandschuhten Händen einer Wimpernstylistin, die gerade isoliert eine einzelne Naturwimper am Wimpernkranz der Kundin" },
      },
      {
        name: "Extension aufnehmen und eintauchen",
        text: "Nehmen Sie mit der gebogenen Pinzette in der dominanten Hand eine Extension nahe am Ansatz auf, wo sie dick und gerade ist. Tauchen Sie nur den Ansatz etwa 1–2 mm in den Klebertropfen und ziehen Sie ihn sanft heraus. Der Kleber soll dünn und gleichmäßig sein, ohne Klumpen.",
        image: { src: img("nhung-chan-soi-mi-vao-giot-keo"), alt: "Eine gebogene Pinzette hält eine Extension, deren Ansatz einen schwarzen Klebertropfen auf einem Jadestein berührt" },
      },
      {
        name: "Knapp neben dem Lid ansetzen",
        text: "Legen Sie die Extension in derselben Richtung an die isolierte Naturwimper. Ihr Ansatz sitzt etwa 0,5–1 mm von der Lidhaut entfernt und berührt sie nie. Sanft andrücken, damit sie dicht anliegt, einen Moment still halten, bis der Kleber greift, zuerst die gebogene und zuletzt die Isolierpinzette lösen.",
        image: { src: img("gan-soi-mi-noi-doc-theo-mi-that"), alt: "Eine Wimpernstylistin legt mit der gebogenen Pinzette eine Extension an eine Naturwimper, die von der geraden Pinzette freigehalten wird" },
      },
      {
        name: "Auf Stickies prüfen",
        text: "Fahren Sie nach jeder Zone mit der geraden Pinzette von der Wurzel bis zur Spitze durch. Jede Wimper muss für sich stehen; einen Sticky trennen Sie sofort. Halten Sie die Längenregel ein: innen am kürzesten, zum äußeren Winkel hin allmählich länger.",
      },
      {
        name: "Abschließen",
        text: "Bürsten Sie die Wimpern noch einmal und vergleichen Sie beide Augen: Länge, Fülle und Biegung müssen ausgeglichen sein. Nehmen Sie die Pads sehr behutsam ab, solange die Augen der Kundin noch geschlossen sind, und bitten Sie sie dann, die Augen langsam zu öffnen. Brennen oder tränen die Augen, lassen Sie sie wieder schließen und einen Moment ruhen.",
      },
      {
        name: "Pflegehinweise geben und aufräumen",
        text: "Sagen Sie der Kundin, dass sie die Wimpern nach Angabe des Kleberherstellers trocken hält, ölhaltige Produkte am Wimpernansatz meidet, täglich bürstet, und buchen Sie das Auffüllen für 2–3 Wochen später. Entsorgen Sie danach das Einwegmaterial, reinigen und desinfizieren Sie die Pinzetten und wischen Sie Liege und Tisch ab.",
      },
    ],
  },
  faq: [
    {
      q: "Wie lange dauert ein Classic-Set?",
      a: "Ein komplettes Classic-Set dauert meist etwa anderthalb bis zwei Stunden. Die Kundin liegt die ganze Zeit still mit geschlossenen Augen, deshalb lagert die Wimpernstylistin sie von Anfang an wirklich bequem.",
    },
    {
      q: "Was ist der Unterschied zwischen Classic und Volumen?",
      a: "Classic ist 1:1, eine Extension pro Naturwimper, für einen natürlichen, getrennten Look. Bei Volumen sitzt ein Fächer aus mehreren sehr feinen Extensions auf einer Naturwimper, der Wimpernkranz wirkt voller. Isolieren, Eintauchen und Ansetzen aus der Classic-Technik sind die Grundlage, um Volumen zu lernen.",
    },
    {
      q: "Wie weit vom Lid entfernt setzt man die Extensions an?",
      a: "Etwa 0,5–1 mm, und nie mit Kontakt zur Haut. Kleber oder eine Extension auf dem Lid kratzt und kann Reizungen auslösen.",
    },
    {
      q: "Wann darf man nach der Wimpernverlängerung das Gesicht waschen?",
      a: "Nach der Zeit, die der Kleberhersteller angibt, meist 24–48 Stunden ohne Wasser an den Wimpern, ohne Dampf und ohne Schwimmen. Ölhaltige Produkte am Wimpernansatz sind auch danach besser zu meiden.",
    },
    {
      q: "Was tun, wenn die Augen der Kundin während der Wimpernverlängerung brennen?",
      a: "Unterbrechen, die Kundin mit geschlossenen Augen ruhen lassen und prüfen, ob ein Pad die Wasserlinie berührt. Gerät Kleber ins Auge, sofort mit reichlich sauberem Wasser ausspülen und die Kundin zur Ärztin oder zum Arzt schicken.",
    },
    {
      q: "Wie oft muss eine Wimpernverlängerung aufgefüllt werden?",
      a: "Nach etwa 2–3 Wochen. Buchen Sie das Auffüllen, bevor die Kundin geht, damit sie nicht daran denken muss.",
    },
  ],
  related: ["mi-classic-hieu-dung", "mi-chuan-bi", "mi-volume", "mi-dam-thao"],
};

export default article;

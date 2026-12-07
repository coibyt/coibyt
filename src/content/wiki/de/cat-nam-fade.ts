import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-fade/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "fade-schneiden-anleitung",
  lesson: "cat-nam-fade",
  category: "hair",
  title: "Fade schneiden: Anleitung in 10 Schritten zum weichen Mid Skin Fade ohne Linien",
  metaTitle: "Fade schneiden: Anleitung in 10 Schritten zum Mid Fade",
  metaDescription:
    "Fade schneiden Schritt für Schritt: Höhe festlegen, Leitlinie setzen, in Bahnen arbeiten, mit Hebel und Zwischengrößen angleichen, Linien entfernen, Deckhaar.",
  keyword: "Fade schneiden",
  keywords: [
    "Fade schneiden Schritt für Schritt",
    "Mid Fade schneiden",
    "Skin Fade schneiden",
    "Fade mit der Haarschneidemaschine",
    "Linien im Fade entfernen",
    "Leitlinie Fade",
    "Fade schneiden lernen Anfänger",
  ],
  excerpt: "Ein Mid Fade bis auf die Haut in zehn Schritten: Leitlinie, Bahnen, Linien entfernen, der Bereich bis auf die Haut, Kontrolle im Licht und der Übergang ins Deckhaar.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-xem-duong-fade-bang-guong-tay"),
    alt: "Ein lächelnder Kunde dreht den Kopf zu seiner frisch gefadeten Seite, während der Barbier hinter ihm einen runden messinggerahmten Handspiegel an den Nacken hält",
  },
  takeaways: [
    "Setzen Sie zuerst die **Leitlinie** rundherum, auf beiden Seiten in derselben Höhe. Alles darunter baut auf dieser Linie auf.",
    "An jedem Endpunkt drehen Sie das Handgelenk und **führen die Maschine im Bogen heraus**. Gerade abgezogen bleibt eine Linie.",
    "Von unten nach oben angleichen, auf jeder Linie mit einer Zwischenlänge: Hebel etwas weiter geöffnet oder ein Aufsatz in Zwischengröße.",
    "Zwischen den Durchgängen lose Haare abpinseln und im Licht prüfen, denn lose Haare verdecken Linien.",
    "Sitzt eine Seite höher, hilft nur, die tiefere Seite anzuheben. Arbeiten Sie deshalb ab der Leitlinie sorgfältig.",
  ],
  intro: [
    "Einen Fade schneiden lernen Sie nicht durch eine teure Haarschneidemaschine. Ein weicher Fade entsteht aus der Reihenfolge: eine Leitlinie setzen, den Bereich darunter in Bahnen teilen und die Bahnen dann geduldig in sehr kleinen Schritten angleichen. Anfänger überspringen diese Reihenfolge und fahren mit der Maschine so lange auf und ab, bis die Linien weg sind, und am Ende sitzt der Fade viel höher, als der Kunde wollte.",
    "Dieser Artikel folgt dem Ablauf der Lektion „Cutting a fade: step-by-step practice“ aus dem Friseurkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Der Beispielschnitt ist ein Mid Fade, unten bis auf die Haut, der weich in etwa fünf Zentimeter Deckhaar übergeht, nach hinten und leicht zur Seite gekämmt. Wenn Sie dem Ablauf folgen, schneiden Sie den ganzen Look und korrigieren Linien an der richtigen Stelle. Sind Ihnen Fade-Höhen, Skin Fade und Taper noch neu, lesen Sie zuerst [Fade Haarschnitt erklärt](lesson:cat-nam-fade-hieu-dung).",
  ],
  sections: [
    {
      id: "hoehe-vereinbaren",
      title: "Vor dem Schneiden: die Fade-Höhe mit dem Kunden festlegen",
      blocks: [
        { p: "Die Höhe eines Fades vereinbaren Barbier und Kunde miteinander; einen allgemeinen Standard gibt es nicht. Stellen Sie zwei Fragen: Möchte der Kunde einen Low, Mid oder High Fade, und möchte er unten Haut sehen? Zeigen Sie dann im Spiegel direkt auf den Kopf des Kunden: Hier beginnt der Fade. Wie viel oben bleibt, vereinbaren Sie wie im Artikel [Männer Haare schneiden](lesson:cat-nam-co-ban)." },
        {
          ul: [
            "Ertasten Sie die Kopfform: Scheitelbeinlinie, Hinterhauptbein und eine mögliche flache Stelle am Hinterkopf.",
            "Sehen Sie sich die Kopfhaut auf Narben an und suchen Sie die Wirbel am Oberkopf und im Nacken.",
            "Eine Wunde oder Entzündung auf der Kopfhaut bedeutet: keine Rasur bis auf die Haut.",
          ],
        },
        { note: "Beim ersten Fade eines Kunden schlagen Sie lieber etwas tiefer vor. Beim nächsten Mal höher zu gehen ist leicht. Ist er einmal hoch, muss das Haar erst nachwachsen.", kind: "tip", title: "Aus der Praxis" },
      ],
    },
    {
      id: "aus-dem-handgelenk",
      title: "Die Bewegung aus dem Handgelenk: Sie entscheidet, ob ein Fade Linien hat",
      blocks: [
        { p: "Eine Bewegung wiederholt sich in jeder Bahn des Ablaufs: Am Endpunkt drehen Sie das Handgelenk und nehmen die Maschine in einem kleinen Bogen vom Kopf, wie beim Schöpfen mit einem Löffel. Das Schneidblatt verlässt das Haar allmählich, das Haar am Endpunkt wird dadurch allmählich länger, und die Kante der Bahn wird weich." },
        { img: { src: img("hat-tong-do-ra-o-cho-dung"), alt: "Nahaufnahme der Kopfseite eines Kunden: eine Haarschneidemaschine mit schwarzem Aufsteckkamm am Ende ihrer Aufwärtsbewegung, die andere Hand des Barbiers hält das Deckhaar", caption: "Am Ende jeder Aufwärtsbewegung dreht das Handgelenk nach außen, sodass die Maschine den Kopf im Bogen verlässt." } },
        { p: "Halten Sie an und ziehen die Maschine gerade ab, wird alles Haar darunter auf genau einer Linie geschnitten: Diese Linie ist die Linie, die man sieht. Fester aufzudrücken, damit es sauberer wird, macht es noch schlimmer, denn dann bleiben eine Linie und ein Loch." },
        { note: "Die Bewegung kommt aus dem Handgelenk, nicht aus dem ganzen Arm. Ein lockeres Handgelenk verhindert, dass der Endpunkt eine Linie hinterlässt.", kind: "tip", title: "Handgelenk locker lassen" },
      ],
    },
    {
      id: "leitlinie-fade",
      title: "Die Leitlinie beim Fade: der Kopfform folgen, beide Seiten ausgleichen",
      blocks: [
        { p: "Die Leitlinie läuft in einer Höhe um den Kopf, folgt am Hinterkopf aber der Kopfform. Ist der Hinterkopf des Kunden flach, setzen Sie die Leitlinie dort etwas tiefer, damit er rund wirkt." },
        { img: { src: img("duong-chuan-fade-phia-sau-dau"), alt: "Von hinten gesehen: Ein Barbier fährt mit einer Maschine mit schwarzem Aufsteckkamm den Hinterkopf eines Kunden hinauf, die andere Hand liegt leicht an dessen Nacken", caption: "Am Hinterkopf: Die Maschine fährt vom Nackenansatz nach oben, die Leitlinie folgt der Kopfform." } },
        { p: "Ist die Linie einmal herum, halten Sie an und schauen: Ist die Leitlinie gerade, sind beide Seiten ausgeglichen? Diese Kontrolle lohnt sich. Sitzt später eine Seite des Fades höher als die andere, lässt sie sich nicht mehr senken, weil das Haar schon kurz ist. Es hilft nur, die tiefere Seite passend anzuheben, und dann sitzt der ganze Fade höher als geplant." },
      ],
    },
    {
      id: "fade-fehler",
      title: "Typische Fehler beim Fade und wie Sie Linien entfernen",
      blocks: [
        {
          table: {
            head: ["Was Sie sehen", "Ursache", "Abhilfe"],
            rows: [
              ["Eine schwache Linie zwischen zwei Bahnen", "Zwei benachbarte Längen noch nicht angeglichen", "Zwischenlänge nehmen, nur auf der Linie, dann herausdrehen"],
              ["Der Fade wandert immer höher", "Aus Angst vor Linien geht die Maschine immer weiter nach oben", "Anhalten, die Linie dort entfernen, wo sie ist, nicht nach oben schieben"],
              ["Im Salon glatt, in der Sonne Linien", "Lose Haare haben die Linie verdeckt oder das Licht war schwach", "Zwischen den Durchgängen abpinseln und bei gutem Licht prüfen"],
              ["Fleckige Stelle im Nacken", "Haar um einen Wirbel liegt in mehrere Richtungen", "Aus mehreren Richtungen mit leichter Hand scheren"],
              ["Beide Seiten unterschiedlich hoch", "Die Leitlinie war von Anfang an schief", "Die tiefere Seite passend anheben"],
              ["Kante zwischen Fade und Deckhaar", "Nicht angeglichen; kurzes Deckhaar kann sie nicht verdecken", "Schere über Kamm oder Maschine über Kamm, bis keine Kante mehr zu spüren ist"],
            ],
          },
        },
        { p: "Den Hinterkopf sieht man schlechter als die Seiten. Verlassen Sie sich nicht nur auf den Spiegel: Gehen Sie um den Kunden herum, stellen Sie sich hinter ihn und gehen Sie in die Hocke, um auf Augenhöhe zu schauen." },
      ],
    },
    {
      id: "rasur-sicherheit",
      title: "Sicher bis auf die Haut rasieren und Werkzeughygiene",
      blocks: [
        { p: "Im Bereich bis auf die Haut berühren die Werkzeuge die Haut des Kunden direkt, deshalb dürfen einige Regeln nicht wegfallen." },
        {
          ul: [
            "Ein Rasiermesser wird nur mit Einwegklingen benutzt, eine frische Klinge für jeden Kunden. Gebrauchte Klingen kommen in einen Abwurfbehälter für scharfe Gegenstände.",
            "Maschinen, Aufsätze, Kämme und Rasierer werden nach jedem Kunden nach Herstellerangabe gereinigt und desinfiziert. Scherfolie und Klingenblock eines Folienrasierers reinigen Sie nach der Anleitung des Herstellers.",
            "Rötet sich die Haut oder brennt es beim Kunden, hören Sie auf. Erzwingen Sie keine noch glattere Rasur.",
            "Eine Wunde oder Entzündung auf der Kopfhaut bedeutet: keine Rasur bis auf die Haut.",
          ],
        },
        { note: "Vorschriften zu Rasiermessern und zur Salonhygiene unterscheiden sich von Land zu Land; was für Sie gilt, erfahren Sie beim zuständigen Gesundheitsamt. Siehe auch [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu) und [Wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam).", kind: "warn", title: "Die Regeln sind nicht überall gleich" },
      ],
    },
    {
      id: "nach-dem-fade",
      title: "Was Sie dem Kunden sagen und was Sie nach einem Fade festhalten",
      blocks: [
        { p: "Bevor der Kunde aufsteht, sagen Sie das, was viele Barbiere vergessen: Der hautnahe Teil wird in ein paar Tagen weicher, und das ist normal. Ein Kunde, der das vorher weiß, denkt nicht, der Fade sei misslungen. Viele Kunden kommen nach etwa 2–3 Wochen wieder, um ihren Fade zu halten." },
        { p: "Schreiben Sie in VaraaAi „Mid Fade, Aufsätze, Hebel“ in die Notizen der [Kundenkartei](lesson:khach-hang), damit beim nächsten Mal jeder den Schnitt genau wiederholen kann. Buchen Sie den nächsten Termin gleich im [Terminkalender](lesson:lich-hen) des Salons. Für Kunden, die alle zwei bis drei Wochen kommen, kann der Salon außerdem die [Treuekarte](lesson:the-khach-quen) nutzen." },
      ],
    },
  ],
  howTo: {
    title: "Fade schneiden: ein Mid Skin Fade Schritt für Schritt",
    id: "fade-schritte",
    after: "hoehe-vereinbaren",
    lead: "Zehn Schritte in der Reihenfolge des Lektionsvideos. Aufsatzgrößen und Hebelrichtung unterscheiden sich je nach Marke, deshalb stehen hier keine bestimmten Größen: Probieren Sie es an Ihrer eigenen Maschine aus.",
    supplies: [
      "Haarschneidemaschine mit Hebel und einem Satz Aufsteckkämme, am besten mit Zwischengrößen",
      "Trimmer für die Konturen",
      "Folienrasierer oder Rasiermesser mit frischer Einwegklinge",
      "Kamm und Schere, gereinigt und desinfiziert",
      "Nackenpapier für den Einmalgebrauch und Umhang",
      "Nackenpinsel oder Föhn, Handspiegel",
      "Stylingprodukt; parfümfreie beruhigende Creme für empfindliche Haut",
      "Abwurfbehälter für scharfe Gegenstände",
    ],
    steps: [
      {
        name: "Werkzeug und frische Klinge vorbereiten",
        text: "Waschen Sie sich die Hände. Maschine, Aufsätze und Kämme sind seit dem letzten Kunden gereinigt und desinfiziert. Arbeiten Sie mit Rasiermesser, setzen Sie eine frische Klinge ein. Legen Sie dem Kunden ein Nackenpapier um den Hals, bevor Sie den Umhang schließen.",
      },
      {
        name: "Beraten und die Höhe am Kopf zeigen",
        text: "Fragen Sie, ob der Kunde einen Low, Mid oder High Fade möchte und ob er unten Haut sehen will. Zeigen Sie im Spiegel auf die Stelle am Kopf, an der der Fade beginnt. Ertasten Sie die Kopfform auf flache Stellen, Narben und Wirbel, bevor Sie die Maschine in die Hand nehmen.",
      },
      {
        name: "Die Leitlinie rundherum setzen",
        text: "Kämmen Sie das Haar nach unten; es sollte sauber und trocken sein. Stecken Sie den Aufsatz auf, den Sie für die Leitlinie gewählt haben, setzen Sie ihn am Haaransatz flach auf und fahren Sie gegen die Wuchsrichtung nach oben. In der vereinbarten Höhe drehen Sie die Maschine heraus. Arbeiten Sie eine Seite, den Hinterkopf und die andere Seite in derselben Höhe; am Ohr klappen Sie es sanft herunter.",
        image: { src: img("ke-duong-chuan-fade-bang-tong-do-co-cu"), alt: "Ein Barbier fährt mit einer Maschine mit schwarzem Aufsteckkamm seitlich am Kopf eines Kunden nach oben, die andere Hand hält das längere Deckhaar", caption: "Die Leitlinie: ein Aufsatz, eine Höhe, einmal rundherum." },
      },
      {
        name: "Den Bereich unter der Leitlinie bearbeiten",
        text: "Teilen Sie den Bereich unter der Leitlinie in zwei oder drei Bahnen. Für die unterste Bahn schließen Sie den Hebel oder nehmen einen kürzeren Aufsatz, dann keinen. Machen Sie eine kürzere Bewegung als bei der Leitlinie und drehen Sie auch hier am Endpunkt heraus. Entlang des Haaransatzes um Ohren und Nacken arbeiten Sie sehr sanft, Stück für Stück. Der Bereich bis auf die Haut bleibt ganz für Schritt sieben; jetzt muss die unterste Bahn nur sehr kurz und gleichmäßig sein.",
        image: { src: img("dai-duoi-cung-khong-cu-quanh-tai"), alt: "Ein Barbier klappt mit einem Finger das Ohr eines Kunden herunter, während seine andere Hand eine Maschine ohne Aufsatz sanft am Haaransatz hinter dem Ohr entlangführt" },
      },
      {
        name: "Jede Bahn von unten nach oben angleichen",
        text: "Zwischen den Bahnen gibt es jetzt Linien. Beginnen Sie mit der untersten: Öffnen Sie den Hebel halb für eine Länge zwischen den beiden Bahnen, gehen Sie genau auf die Linie und drehen Sie mit kurzen, leichten Bewegungen heraus. Für die nächste Linie öffnen Sie den Hebel weiter oder stecken einen Aufsatz in Zwischengröße auf, und so weiter bis zur Leitlinie und von der Leitlinie ins Deckhaar. Pinseln Sie zwischen den Durchgängen lose Haare ab oder föhnen Sie sie sanft weg, denn lose Haare auf dem Kopf verdecken die Linien.",
      },
      {
        name: "Verbleibende Linien im Licht entfernen",
        text: "Kämmen Sie das Haar nach unten und schauen Sie im Licht. Wo eine schwache Linie oder eine dunklere Stelle bleibt, nehmen Sie genau die Zwischenlänge, nur an dieser Stelle. Schieben Sie nicht den ganzen Fade höher. Einen Wirbel im Nacken bearbeiten Sie aus mehreren Richtungen mit leichter Hand.",
      },
      {
        name: "Den Bereich bis auf die Haut und die Konturen schneiden",
        text: "Spannen Sie die Haut leicht und säubern Sie den untersten Bereich mit dem Folienrasierer. Mit Rasiermesser nur mit frischer Klinge, mit der Wuchsrichtung, in einem Zug. Rötet sich die Haut oder brennt es, hören Sie auf. Dann schneiden Sie mit dem Trimmer die Konturen an Ohren, Koteletten und Nacken, entlang einer natürlichen Linie und nicht zu hoch.",
        image: { src: img("may-cao-luoi-lam-phan-sat-da-o-gay"), alt: "Ein Barbier spannt mit zwei Fingern die Haut im Nacken eines Kunden und hält einen kleinen schwarzen Folienrasierer flach hinter dem Ohr auf die Haut", caption: "Zwei Finger spannen die Haut, der Folienrasierer liegt flach auf dem untersten Bereich." },
      },
      {
        name: "Beide Seiten und den Hinterkopf bei gutem Licht prüfen",
        text: "Bringen Sie den Kunden ins gute Licht oder schalten Sie die Lampe ein. Er sitzt gerade und schaut in den Spiegel, Sie vergleichen beide Seiten: Fade in gleicher Höhe, Koteletten gleich lang. Dann schauen Sie von links, von rechts, gehen auf Augenhöhe in die Hocke und prüfen den Hinterkopf. Bitten Sie den Kunden, den Kopf leicht zu neigen, damit kleine Linien im Licht deutlicher werden, und korrigieren Sie sofort, was nicht glatt ist.",
      },
      {
        name: "Den Fade mit dem Deckhaar verbinden",
        text: "Schneiden Sie das Deckhaar nach einer Leitsträhne vorn, wie in der Lektion zum Herrenhaarschnitt. Gleichen Sie dann den Bereich, in dem der Fade auf das Deckhaar trifft, mit Schere über Kamm oder Maschine über Kamm an. Führen Sie den Kamm gleichmäßig nach oben, ohne anzuhalten, bis Sie beim Hochstreichen keine Kante mehr spüren. Je kürzer das Deckhaar, desto weicher muss dieser Übergang sein, denn es fällt kein langes Haar darüber.",
        image: { src: img("tong-do-tren-luoc-noi-fade-voi-phan-dinh"), alt: "Ein Barbier hebt mit einem schwarzen Kamm eine Haarlage des Kunden an, während seine andere Hand eine Maschine ohne Aufsatz am Kammrücken entlangführt", caption: "Maschine über Kamm dort, wo die Seiten auf das Deckhaar treffen." },
      },
      {
        name: "Fertigstellen, festhalten und aufräumen",
        text: "Pinseln Sie alle losen Haare ab. Hat der Kunde empfindliche Haut und ist einverstanden, geben Sie etwas parfümfreie beruhigende Creme auf den frisch rasierten Bereich. Stylen Sie das Deckhaar, zeigen Sie dem Kunden, wie er es zu Hause macht, und halten Sie den Handspiegel hoch, damit er Seiten und Nacken sieht. Notieren Sie Höhe, Aufsätze und Hebelstellung in der Kundenkartei. Ist der Kunde gegangen, bürsten Sie die Haare aus dem Schneidblatt, desinfizieren das Werkzeug, ölen das Schneidblatt und werfen die Rasierklinge in den Abwurfbehälter.",
        image: { src: img("vuot-san-pham-tao-kieu-sau-khi-cat-fade"), alt: "Ein Barbier arbeitet mit den Handflächen Stylingprodukt in das Deckhaar eines Kunden ein, die Seiten sind bereits kurz und sauber geschnitten" },
      },
    ],
  },
  faq: [
    {
      q: "Wo fängt man beim Fade schneiden an?",
      a: "Mit der Leitlinie: ein Aufsatz, vom Haaransatz bis zu der mit dem Kunden vereinbarten Höhe geführt, einmal rund um den Kopf in derselben Höhe. Der Bereich darunter wird dann in zwei oder drei Bahnen geteilt, die unterste am kürzesten, und erst danach werden die Bahnen angeglichen.",
    },
    {
      q: "Fade auf nassem oder trockenem Haar schneiden?",
      a: "Im Ablauf der Lektion ist das Haar sauber und trocken und wird nach unten gekämmt, bevor die Leitlinie gesetzt wird. Zwischen den Durchgängen pinseln Sie lose Haare ab oder föhnen sie sanft weg, denn lose Haare verdecken die Linien.",
    },
    {
      q: "Wie entfernt man eine Linie zwischen zwei Bahnen im Fade?",
      a: "Nehmen Sie die Länge zwischen diesen beiden Bahnen, mit halb geöffnetem Hebel oder einem Aufsatz in Zwischengröße, gehen Sie nur entlang der Linie und drehen Sie die Maschine dann heraus. Gehen Sie nicht über den ganzen Bereich oder weiter nach oben, sonst sitzt der ganze Fade höher, als der Kunde wollte.",
    },
    {
      q: "Warum dreht man die Maschine am Endpunkt heraus?",
      a: "Durch die Bogenbewegung verlässt das Schneidblatt das Haar allmählich, und der Endpunkt läuft aus. Wer anhält und die Maschine gerade abzieht oder fest aufdrückt, macht aus dem Endpunkt eine Linie und ein Loch. Die Bewegung kommt aus einem lockeren Handgelenk, nicht aus dem ganzen Arm.",
    },
    {
      q: "Eine Seite des Fades sitzt höher als die andere. Was tun?",
      a: "Es hilft nur, die tiefere Seite passend anzuheben, denn kurz geschnittenes Haar lässt sich nicht wieder nach unten bringen. Deshalb vergleichen Sie beide Seiten gleich nach dem Setzen der Leitlinie, solange sich ein Unterschied noch leicht ausgleichen lässt.",
    },
    {
      q: "Folienrasierer oder Rasiermesser für den Skin Fade?",
      a: "Beides geht. Der Folienrasierer ist schonender für die Haut. Ein Rasiermesser wird nur mit frischer Einwegklinge benutzt, mit der Wuchsrichtung, in einem Zug. Hören Sie auf, wenn sich die Haut rötet oder es brennt, und rasieren Sie eine Kopfhaut mit Wunde oder Entzündung nicht bis auf die Haut.",
    },
  ],
  related: ["cat-nam-fade-hieu-dung", "cat-nam-co-ban", "cat-nam-tao-kieu", "ve-sinh-dung-cu"],
};

export default article;

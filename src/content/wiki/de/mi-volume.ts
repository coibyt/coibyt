import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-volume/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "volumenfaecher-machen-anleitung",
  lesson: "mi-volume",
  category: "lash",
  title: "Volumenfächer machen: 10 Schritte, um Fächer von Hand zu formen und auf die Naturwimper zu setzen",
  metaTitle: "Volumenfächer machen: Anleitung in 10 Schritten",
  metaDescription:
    "Volumenwimpern mit handgemachten Fächern: Wimpern vom Streifen nehmen, Fächer öffnen, prüfen, nur den Ansatz in den Kleber, 0,5–1 mm vom Lid ansetzen.",
  keyword: "Volumenfächer machen",
  keywords: [
    "Volumenwimpern Anleitung",
    "handgemachte Volumenfächer",
    "Volumentechnik lernen",
    "Kleber für Volumenfächer",
    "Volumenpinzette",
    "Volumenwimpern für Anfängerinnen",
  ],
  excerpt: "Die zehn Schritte eines Volumen-Sets mit handgemachten Fächern: aufnehmen, öffnen, prüfen, Kleber, ansetzen und auf Stickies prüfen, dazu die Fächer, die in den Müll gehören.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-noi-mi-volume-cho-khach-trong-studio"),
    alt: "Eine Wimpernstylistin in cremefarbenem Oberteil beugt sich über eine Kundin, die unter einer Decke auf der Liege liegt, daneben ein kleiner Beistelltisch mit Goldrand und dem Tablett",
  },
  takeaways: [
    "Drei Dinge gelten für das ganze Set: Die Augen der Kundin bleiben geschlossen, **jeder Fächer kommt auf genau eine Naturwimper**, und Kleber berührt nie die Haut.",
    "Einen Fächer machen: einige Wimpern nahe den Spitzen leicht greifen, die Pinzette zum Ansatz schieben, damit sie sich öffnen, dann **die Pinzette am Ansatz schließen** für einen kleinen, sauberen Ansatz.",
    "Jeden Fächer vor dem Kleber prüfen. Schiefer Fächer, breiter Ansatz, paarweise verklebte Wimpern oder ein dicker Kleberklumpen: wegwerfen und neu machen.",
    "Nur **den Ansatz des Fächers an den Rand des Klebertropfens** tippen; der Ansatz umschließt die Naturwimper etwa 0,5–1 mm vom Lid entfernt.",
    "Die Zonen wechseln und nach jeder Zone mit der Pinzette durchfahren und die Wimpern aus mehreren Blickwinkeln auf Stickies prüfen.",
  ],
  intro: [
    "Volumenfächer machen ist der eine Arbeitsschritt, in dem sich Volumen von Classic unterscheidet: Bevor etwas angesetzt wird, formt die Wimpernstylistin den Fächer. Einige sehr feine Wimpern werden vom Streifen genommen, mit einer Bewegung der Pinzette geöffnet und am Ansatz geschlossen, erst dann kommen Kleber und Naturwimper. Der Rest, vom Isolieren bis zur Sticky-Kontrolle, sind Handgriffe, die Sie aus der Classic-Technik kennen.",
    "Dieser Artikel folgt der Lektion „Volume lashes: making fans step by step“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sehen Sie sich im Video unten an, wie sich die Pinzetten bewegen, lesen Sie dann jeden Schritt und üben Sie das Fächermachen auf einer Wimpernpalette, bis Ihre Hände gleichmäßig arbeiten, bevor Sie an Kundinnen gehen.",
  ],
  sections: [
    {
      id: "vor-dem-start",
      title: "Vor einem Volumen-Set: drei Dinge, die immer gelten",
      blocks: [
        { p: "Jedes Volumen-Set ruht auf drei Dingen, die sich nie ändern:" },
        {
          ul: [
            "Die Augen der Kundin bleiben vom Anfang bis zum Ende geschlossen.",
            "Jeder Fächer kommt auf genau eine Naturwimper.",
            "Kleber berührt nie die Haut.",
          ],
        },
        { p: "Die Vorbereitung ist dieselbe wie in der [Anleitung für Classic Wimpern](lesson:mi-classic): Beratung und Fragen zu Allergien, bequeme Lagerung, Reinigung, Augenpads und Bürsten. Sitzen diese Handgriffe noch nicht, gehen Sie zurück zu Classic, bevor Sie Volumen üben." },
        { p: "Warum Volumenwimpern so fein sein müssen und welche Kundin 2D oder 5D bekommt, erklärt der Theorieartikel [Was sind Volumenwimpern?](lesson:mi-volume-hieu-dung). Hier geht es nur um die Hände." },
      ],
    },
    {
      id: "faecher-behalten",
      title: "Handgemachte Volumenfächer: welche Sie behalten, welche Sie wegwerfen",
      blocks: [
        { p: "Wie weit ein Fächer geöffnet ist, verändert die Wirkung des ganzen Sets. Ein schmaler Fächer ergibt einen schärferen Look, ein breiter einen volleren, weicheren. Die Grenze ist die Nachbarwimper: Ein zu weit geöffneter Fächer berührt sie." },
        {
          table: {
            head: ["Was Sie sehen", "Warum das ein Problem ist", "Was Sie tun"],
            rows: [
              ["Schiefer Fächer, breiter Ansatz, paarweise verklebte Wimpern", "Der Fächer ist schwer und nimmt leicht die Nachbarwimper mit", "Wegwerfen und vor dem Kleber einen neuen machen"],
              ["Dicker Kleberklumpen am Ansatz", "Kleber kriecht zwischen die Wimpern und verklumpt den Fächer", "Diesen Fächer ohne Bedauern wegwerfen"],
              ["Fächer gesetzt, aber schief, umgeklappt oder verdreht", "Er umschließt die Naturwimper nicht", "Sofort abnehmen, bevor der Kleber greift, und einen neuen Fächer machen; nie korrigieren, wenn der Kleber schon trocken ist"],
              ["Der Klebertropfen auf dem Stein ist eingedickt", "Alter Kleber haftet schlecht", "Den Tropfen oft erneuern, wie der Kleberhersteller es empfiehlt"],
            ],
          },
        },
        { note: "Einen Fächer neu zu machen dauert ein paar Sekunden. Einen schlechten Fächer auf das Auge einer Kundin zu setzen, kostet viel mehr. Üben Sie jeden Tag auf der Palette, bis die Fächer gleichmäßig werden, und denken Sie erst dann an Tempo.", kind: "tip", title: "Erst auf der Palette üben" },
      ],
    },
    {
      id: "abstand-laenge",
      title: "Abstand zum Lid und Länge Zone für Zone",
      blocks: [
        { p: "Der Ansatz des Fächers sitzt etwa **0,5–1 mm** von der Lidhaut entfernt und berührt sie nie. Kleber auf der Haut verursacht Kratzen, Jucken, manchmal Reizungen, und zieht an der Wimper, während sie wächst. Sitzt der Fächer zu weit draußen, hält er locker und fällt früh ab." },
        { p: "Bei der Länge ist der innere Augenwinkel am kürzesten, zum äußeren Winkel hin werden die Wimpern allmählich länger. Auch die Zahl der Wimpern pro Fächer ändert sich je nach Zone:" },
        {
          table: {
            head: ["Zone", "Naturwimpern dort", "Passender Fächer"],
            rows: [
              ["Innerer Winkel", "Kurz und schwach", "Weniger Wimpern, kurz und leicht"],
              ["Mitte und äußerer Winkel", "Meist kräftiger", "Verträgt mehr Wimpern, immer im Rahmen dessen, was jede Wimper tragen kann"],
            ],
          },
        },
        { p: "Einen Stil für jede Augenform zu wählen ist Thema des Artikels zum [Wimpern-Mapping](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "stickies-pruefen",
      title: "Stickies im Volumen-Set finden",
      blocks: [
        { p: "Ein Fächer ist breiter als eine Classic-Extension, deshalb genügt eine einzige Nachbarwimper in der Nähe, damit der Kleber sie erwischt. Vorbeugen beginnt beim Isolieren: sauber isolieren, sodass die Naturwimper ganz für sich steht." },
        { p: "Fahren Sie nach jeder Zone mit der geraden Pinzette leicht von der Wurzel bis zur Spitze durch die Wimpern. Jeder Fächer muss auf seiner eigenen Naturwimper stehen. Finden Sie einen Sticky, trennen Sie ihn sofort und sehr behutsam. Sehen Sie sich die Wimpern auch von oben und von der Seite an, denn manche Stickies zeigen sich nur aus einem bestimmten Winkel." },
      ],
    },
    {
      id: "pflege-aufraeumen",
      title: "Pflegehinweise und Aufräumen nach dem Volumen-Set",
      blocks: [
        { p: "Die Pflegehinweise für eine Volumen-Kundin sind dieselben wie bei Classic:" },
        {
          ul: [
            "Die Wimpern so lange trocken halten, wie der Kleberhersteller angibt.",
            "Keine ölhaltigen Produkte am Wimpernansatz.",
            "Die Wimpern jeden Tag bürsten.",
            "Nicht reiben.",
            "Nach 2–3 Wochen zum Auffüllen kommen.",
          ],
        },
        { p: "Ist die Kundin gegangen, kommen gebrauchte Bürstchen, Wattestäbchen und Pads in einen Mülleimer mit Deckel. Pinzetten werden nach jeder Kundin gereinigt und desinfiziert, nach dem Ablauf im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu)." },
        { img: { src: img("lam-sach-nhip-noi-mi-sau-moi-khach"), alt: "Eine Hand in schwarzem Handschuh legt zwei Pinzetten in einen Glasbehälter mit Lösung auf einer Steinfläche, daneben ein Mülleimer mit Deckel und gebrauchten Wimpernbürstchen", caption: "Nach jeder Kundin: Einwegmaterial in den Mülleimer mit Deckel, Pinzetten zum Reinigen und Desinfizieren." } },
      ],
    },
    {
      id: "termine-planen",
      title: "Die ersten Volumen-Sets dauern: realistisch planen",
      blocks: [
        { p: "Anfangs dauert ein Volumen-Set sehr lange, viel länger als Classic. Das ist normal. Mit jedem Set arbeiten Ihre Hände gleichmäßiger und schneller." },
        { p: "Der Studiokalender sollte dieses echte Tempo abbilden. Stellen Sie in VaraaAi die Dauer der [Leistung](lesson:dich-vu) für Volumen auf das tatsächliche Tempo jeder Wimpernstylistin ein, damit der Kalender nicht überläuft, und buchen Sie den Auffülltermin im [Kalender](lesson:lich-hen), solange die Kundin noch im Studio ist. Wimpernzahl und Längen jeder Zone können ins [Kundenprofil](lesson:khach-hang), damit das nächste Set dazu passt." },
        { note: "Abstände, Stärken und Wimpern pro Fächer sind hier allgemeine Richtwerte aus dem Handwerk; halten Sie sich immer an die Tabelle des Wimpernherstellers und an die Anleitung des Kleberherstellers zu Luftfeuchtigkeit, Temperatur und Trockenzeit. Die Vorschriften für Kosmetikbehandlungen und -produkte unterscheiden sich von Land zu Land. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "info", title: "Hinweis" },
      ],
    },
  ],
  howTo: {
    title: "Volumenwimpern mit handgemachten Fächern: Schritt für Schritt",
    id: "volumen-schritte",
    after: "vor-dem-start",
    lead: "Zehn Schritte in der Reihenfolge des Lektionsvideos. Die Schritte drei bis sechs machen den Unterschied zu Classic aus: Fächer formen und Kleber aufnehmen.",
    supplies: [
      "Volumen-Wimpernpaletten mit sehr feinen Wimpern, nach Länge sortiert",
      "Wimpernkleber und Jadestein für den Tropfen",
      "Gerade Pinzette zum Isolieren",
      "Lange, abgewinkelte Volumenpinzette zum Formen und Ansetzen der Fächer",
      "Augenpads und Material zur Wimpernreinigung wie bei Classic",
      "Einweg-Wimpernbürstchen und kleine Wattestäbchen",
    ],
    steps: [
      {
        name: "Vorbereiten wie bei Classic",
        text: "Beratung und Fragen zu Allergien, bequeme Lagerung, Reinigung, Augenpads und Bürsten. Sehen Sie sich beim Bürsten die Naturwimpern in jeder Zone genau an, um zu entscheiden, wie viele Wimpern in jeden Fächer kommen: Kräftige Wimpern tragen mehr, schwache weniger und leichtere.",
        image: { src: img("chai-mi-va-quan-sat-mi-that-tung-vung"), alt: "Eine Hand in schwarzem Handschuh bürstet mit einem Einweg-Wimpernbürstchen die Naturwimpern einer Kundin, deren Augen geschlossen sind, unter dem Auge ein weißes Pad" },
      },
      {
        name: "Den Arbeitsplatz einrichten",
        text: "Legen Sie die Volumen-Wimpernpaletten nach Länge sortiert bereit, dazu einen Jadestein mit frischem Klebertropfen, die gerade Pinzette, die Volumenpinzette sowie Einweg-Bürstchen und Wattestäbchen. Verschließen Sie die Kleberflasche gleich nach der Entnahme.",
        image: { src: img("dung-cu-noi-mi-volume-tren-khay"), alt: "Ein weißes Steintablett mit Goldrand, darauf nach Länge sortierte Volumen-Wimpernstreifen, ein Jadestein mit Klebertropfen, zwei Pinzetten, eine schwarze Kleberflasche und ein Becher mit Wimpernbürstchen" },
      },
      {
        name: "Einige Wimpern vom Streifen nehmen",
        text: "Legen Sie die Spitzen der Volumenpinzette nahe den Wimpernspitzen quer über einige Wimpern auf dem Streifen. Nehmen Sie so viele, wie der Fächer haben soll; zählen Sie sie, solange Sie lernen. Greifen Sie so leicht, als hielten Sie einen Faden, und arbeiten Sie vom Rand des Streifens nach innen, damit die übrigen Wimpern ordentlich liegen bleiben.",
        image: { src: img("lay-vai-soi-mi-volume-tren-dai-bang-nhip"), alt: "Eine Hand in schwarzem Handschuh senkt die Volumenpinzette auf einen Streifen feiner Wimpern auf einer rosa Palette und greift einige Wimpern nahe den Spitzen" },
      },
      {
        name: "Mit der Pinzette den Fächer öffnen",
        text: "Halten Sie den leichten Griff und schieben Sie die Pinzette langsam zum Ansatz der Wimpern, dann öffnen sie sich von selbst. Manche Wimpernstylistinnen rollen oder kippen die Pinzette stattdessen; beides ist in Ordnung. Schließen Sie die Pinzette zum Schluss am Ansatz, damit er sehr klein und sauber wird, und heben Sie den Fächer vom Streifen. Öffnen Sie ihn nicht zu weit.",
        image: { src: img("truot-nhip-mo-fan-mi-volume"), alt: "Eine Volumenpinzette hebt einige feine Wimpern von einem Streifen auf einer rosa Palette, die Wimpern öffnen sich vom gegriffenen Ansatz aus zu einem Fächer" },
      },
      {
        name: "Den Fächer vor dem Kleber prüfen",
        text: "Achten Sie auf drei Dinge: Ist der Ansatz klein und geschlossen, sind die Wimpern gleichmäßig und symmetrisch verteilt, stimmt die Zahl der Wimpern? Ein schiefer Fächer, ein breiter Ansatz oder zwei zusammenklebende Wimpern kommen in den Müll, und Sie machen einen neuen.",
      },
      {
        name: "Den Ansatz an den Rand des Klebertropfens tippen",
        text: "Nur der Ansatz des Fächers berührt ganz leicht den Rand des Klebertropfens und kommt wieder heraus. Nicht tief eintauchen und den Kleber nicht zwischen die Wimpern kriechen lassen. Eine dünne Schicht, gerade genug. Ein Fächer mit einem dicken Kleberklumpen wird weggeworfen und neu gemacht.",
        image: { src: img("cham-chan-fan-vao-giot-keo-noi-mi"), alt: "Eine Volumenpinzette hält einen gleichmäßig geöffneten Fächer, dessen Ansatz leicht einen schwarzen Klebertropfen auf einem Jadestein in einer behandschuhten Hand berührt" },
      },
      {
        name: "Genau eine Naturwimper isolieren",
        text: "Halten Sie die gerade Pinzette in der nicht dominanten Hand und isolieren Sie eine einzelne Naturwimper, wie bei Classic. Isolieren Sie sauber: Der Fächer ist breit, und eine Nachbarwimper in der Nähe wird vom Kleber erfasst.",
      },
      {
        name: "Den Fächer so setzen, dass er die Wimper umschließt",
        text: "Setzen Sie den Ansatz des Fächers so auf die isolierte Naturwimper, dass er sie in Wuchsrichtung umschließt, etwa 0,5–1 mm von der Lidhaut entfernt. Sanft an der Wimper entlang andrücken, einen Moment still halten, bis der Kleber greift, dann loslassen. Der Fächer muss gleichmäßig sitzen, nicht umgeklappt und nicht verdreht; sitzt er schief, nehmen Sie ihn sofort ab, bevor der Kleber anzieht.",
        image: { src: img("gan-fan-volume-len-mot-soi-mi-that"), alt: "Zwei Hände in schwarzen Handschuhen mit zwei Pinzetten: Die gerade isoliert die Wimpern der Kundin, die Volumenpinzette senkt einen Fächer auf die isolierte Naturwimper" },
      },
      {
        name: "Zonen wechseln und auf Stickies prüfen",
        text: "Setzen Sie Fächer nicht nacheinander auf Wimpern, die direkt nebeneinander liegen. Einer im äußeren Winkel, dann in der Mitte, dann im inneren Winkel, dann zurück, damit der Kleber des vorigen Fächers aushärten kann. Fahren Sie nach jeder Zone mit der geraden Pinzette von der Wurzel bis zur Spitze durch und trennen Sie jeden Sticky sofort.",
      },
      {
        name: "Abschließen, Pflegehinweise geben, aufräumen",
        text: "Bürsten Sie die Wimpern noch einmal und vergleichen Sie beide Augen, damit sie zueinander passen. Nehmen Sie die Pads sehr behutsam ab, solange die Augen der Kundin noch geschlossen sind, und lassen Sie sie die Augen langsam öffnen; brennen oder tränen sie, lassen Sie die Kundin die Augen wieder schließen und kurz ruhen. Pflegehinweise geben, Auffüllen in 2–3 Wochen buchen, Einwegmaterial entsorgen und Pinzetten desinfizieren.",
        image: { src: img("go-mieng-lot-sau-khi-noi-mi"), alt: "Eine Fingerspitze in schwarzem Handschuh hebt behutsam den äußeren Rand des weißen Pads unter dem Auge einer Kundin an, das Auge mit dem fertigen Set ist noch geschlossen" },
      },
    ],
  },
  faq: [
    {
      q: "Wie macht man Volumenfächer von Hand?",
      a: "Legen Sie die Spitzen der Volumenpinzette nahe den Wimpernspitzen quer über einige Wimpern auf dem Streifen und greifen Sie ganz leicht. Schieben Sie die Pinzette langsam zum Ansatz, damit sich die Wimpern öffnen, schließen Sie sie dann am Ansatz für einen kleinen, sauberen Ansatz und heben Sie den Fächer ab. Manche rollen oder kippen die Pinzette zum Öffnen; jede Methode funktioniert, solange sich der Ansatz schließt.",
    },
    {
      q: "Wie viel Kleber kommt an einen Volumenfächer?",
      a: "Nur der Ansatz des Fächers berührt den Rand des Klebertropfens und wird sanft wieder herausgezogen, ohne tiefes Eintauchen. Kleber, der zwischen die Wimpern kriecht, macht den Fächer schwer, verklumpt ihn und führt zu Stickies. Ein Fächer mit einem dicken Kleberklumpen wird weggeworfen und neu gemacht.",
    },
    {
      q: "Wie weit vom Lid entfernt setzt man einen Volumenfächer?",
      a: "Etwa 0,5–1 mm, und nie mit Kontakt zur Haut. Kleber auf der Haut verursacht Kratzen, Jucken, manchmal Reizungen, und zieht an der wachsenden Wimper. Sitzt der Fächer zu weit draußen, hält er locker und fällt früh ab.",
    },
    {
      q: "Was tun, wenn ein Volumenfächer schief sitzt?",
      a: "Sofort abnehmen, bevor der Kleber greift, und einen neuen Fächer machen. Versuchen Sie nie, ihn zu richten, wenn der Kleber schon trocken ist. Ein schief sitzender Fächer oder einer, der zwei Naturwimpern umschließt, zieht an ihnen und lässt sie zu früh ausfallen.",
    },
    {
      q: "Wie lange dauert ein Volumen-Set?",
      a: "Die ersten Volumen-Sets dauern sehr lange, viel länger als Classic, weil jeder Fächer geformt und geprüft wird, bevor er gesetzt wird. Das Tempo wächst von Set zu Set, sobald die Fächer gleichmäßig werden. Ein Studio sollte die Dauer der Leistung auf das echte Tempo jeder Wimpernstylistin einstellen.",
    },
    {
      q: "Womit fängt man als Anfängerin bei Volumenwimpern an?",
      a: "Zuerst mit Classic, denn Vorbereitung, Isolieren und Sticky-Kontrolle sind bei Volumen genau gleich. Danach jeden Tag auf einer Wimpernpalette Fächer üben, bis sie gleichmäßig werden, und erst dann an Tempo und die Arbeit an Kundinnen denken.",
    },
  ],
  related: ["mi-volume-hieu-dung", "mi-classic", "mi-hybrid", "mi-mega-wispy"],
};

export default article;

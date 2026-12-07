import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dap-bot-acrylic/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "acrylnaegel-modellieren-schritt-fuer-schritt",
  lesson: "dap-bot-acrylic",
  category: "nail",
  title: "Acrylnägel modellieren auf Schablone: 12 Schritte mit der Drei-Perlen-Methode",
  metaTitle: "Acrylnägel modellieren: 12 Schritte, Drei-Perlen-Methode",
  metaDescription:
    "Acrylnägel modellieren Schritt für Schritt: Primer, Schablone anlegen, die Perle aufnehmen, Drei-Perlen-Methode, Schablone abnehmen, feilen und Pinselpflege.",
  keyword: "Acrylnägel modellieren",
  keywords: ["Acrylnägel Schritt für Schritt", "Drei-Perlen-Methode Acryl", "Acrylperle aufnehmen", "Acryl auf Schablone", "Acrylpinsel reinigen", "Acrylnägel für Anfänger", "wie lange braucht Acryl zum Aushärten"],
  excerpt: "Der Ablauf für Acrylverlängerungen auf Schablonen: zwölf Schritte, wie Sie die Perle aufnehmen, wohin die drei Perlen gehören, wann die Schablone abkommt und wie der Pinsel in Form bleibt.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-dap-bot-noi-mong-tai-ban-co-may-hut"),
    alt: "Eine Nageldesignerin mit schwarzen Handschuhen arbeitet an den Nägeln einer Kundin an einem weißen Steintisch mit runder Absaugöffnung, daneben ein Tiegel rosa Pulver und ein Schälchen Liquid",
  },
  takeaways: [
    "Drei Dinge gelten für den ganzen Termin: **eine Perle mit der richtigen Feuchte**, kein Acryl auf der Haut und der Apex an der richtigen Stelle.",
    "Schalten Sie die Absaugung am Tisch ein, **bevor Sie das Liquid öffnen**. Füllen Sie wenig Liquid in ein kleines Schälchen mit Deckel, fern von Flammen.",
    "Perle eins kommt an die Spitze auf die Schablone, Perle zwei auf die Stresszone für den Apex, Perle drei klein und dünn an die Nagelhaut.",
    "Acryl vor dem Abnehmen der Schablone aushärten lassen: Mit dem Pinselstiel antippen und auf ein **trockenes Klicken** hören.",
    "Den Pinsel im Liquid der Marke reinigen, nie in Aceton. Den Auffülltermin in 2–3 Wochen vereinbaren.",
  ],
  intro: [
    "Acrylnägel modellieren unterscheidet sich in einem Punkt von jeder Geltechnik: Das Produkt beginnt auszuhärten, sobald der Pinsel das Pulver berührt, und für jede Perle bleiben nur wenige Minuten. Deshalb korrigieren erfahrene Nageldesignerinnen bei Acryl nicht ständig nach. Sie setzen jede Perle gleich beim ersten Mal richtig, in einer festen Reihenfolge von drei.",
    "Dieser Artikel folgt der Lektion „Acrylic extensions: step-by-step practice“ aus dem Nagelkurs der VaraaAi Academy und behandelt Acrylverlängerungen auf Schablonen. Danach wissen Sie, wie Sie den Tisch vorbereiten, eine gute Perle aufnehmen, mit drei Perlen aufbauen, die Schablone im richtigen Moment abnehmen, in Form feilen und den Pinsel danach pflegen.",
  ],
  sections: [
    {
      id: "drei-regeln-und-tisch",
      title: "Drei Regeln, und was auf den Tisch gehört",
      blocks: [
        {
          ol: [
            "**Eine Perle mit der richtigen Feuchte.** Feucht glänzend, rund, weder tropfend noch trocken und krümelig. Darüber entscheidet die Menge Liquid im Pinsel.",
            "**Kein Acryl auf der Haut.** Dasselbe gilt für Primer. Gerät Acryl auf die Haut, nehmen Sie es sofort ab, solange es noch weich ist.",
            "**Der Apex an der richtigen Stelle.** Die zweite Perle kommt auf die Stresszone, wo der Nagel das Nagelbett verlässt.",
          ],
        },
        { img: { src: img("dung-cu-dap-bot-acrylic-can-chuan-bi"), alt: "Acrylmaterial auf einem cremefarbenen Handtuch: ein abgedecktes Glasschälchen, eine Flasche Liquid, ein Tiegel rosa Pulver, ein Pinsel, Primer, Schablonen, Feilen, ein Buffer, ein Staubpinsel und Handschuhe", caption: "Der Acryltisch: ein kleines abgedecktes Schälchen für das Liquid, Pulver, Pinsel, Primer, Schablonen, Feilen, Buffer und Staubpinsel." } },
        { note: "Schalten Sie die örtliche Absaugung am Tisch ein, bevor Sie das Liquid öffnen, und halten Sie das Liquid von Flammen fern. Mischverhältnis, Trockenzeit des Primers und Aushärtezeit des Acryls richten sich immer nach der Anleitung des Herstellers. Die Vorschriften zu Absaugung und Chemikalien unterscheiden sich von Land zu Land und von Stadt zu Stadt; fragen Sie bei Ihrem Gesundheitsamt nach, was für Ihr Studio gilt.", kind: "warn", title: "Bevor Sie das Liquid öffnen" },
        { p: "Warum eine zu nasse Perle zu Allergien führt, warum eine zu trockene Acryl abheben lässt und wie Sie ein Liquid auswählen, erklärt der Theorieartikel [Was sind Acrylnägel](lesson:dap-bot-hieu-dung)." },
      ],
    },
    {
      id: "drei-perlen-methode",
      title: "Die Drei-Perlen-Methode: Jede Perle hat eine Aufgabe",
      blocks: [
        { p: "Teilen Sie den Nagel in drei Zonen und geben Sie jeder Zone ihre eigene Perle. So müssen Sie Acryl nie über eine weite Strecke ziehen, was kaum noch gelingt, sobald es anzieht." },
        {
          table: {
            head: ["Perle", "Wohin sie kommt", "Ihre Aufgabe"],
            rows: [
              ["Perle eins", "Auf die Schablone, direkt vor die freie Kante des Naturnagels", "Legt Länge, Form der Spitze und gerade Seitenwälle fest"],
              ["Perle zwei", "In die Nagelmitte, auf die Stresszone", "Baut den Apex auf und geht in die Spitze über"],
              ["Perle drei", "An die Nagelhaut, eine kleinere Perle", "Wird zur Haut hin sehr dünn ausgestrichen, mit haarfeinem Abstand"],
            ],
          },
        },
        {
          ul: [
            "Drücken und streichen Sie mit dem **Pinselbauch**, den Pinsel fast flach gehalten.",
            "Zwischen den Perlen den Pinsel an einem Papiertuch abstreifen und wieder ins Liquid tauchen.",
            "Nach der dritten Perle leicht über die ganze Oberfläche von der Nagelhaut bis zur Spitze streichen, damit sie nahtlos und glatt wird.",
          ],
        },
        { note: "Solange Sie lernen, lassen sich kleine Perlen leichter kontrollieren als große. Üben Sie das Aufnehmen an Übungsnägeln, bis die Perlen jedes Mal gleich aussehen.", kind: "tip", title: "Für Einsteigerinnen" },
      ],
    },
    {
      id: "typische-fehler",
      title: "Typische Fehler beim Acryl und wie Sie sie beheben",
      blocks: [
        {
          table: {
            head: ["Was Sie sehen", "Ursache", "Was Sie tun"],
            rows: [
              ["Acryl läuft unter die freie Nagelkante", "Spalt zwischen Schablone und Nagelkante", "Die Schablone vor der ersten Perle eng anlegen"],
              ["Perle tropft und läuft in die Seitenwälle", "Zu viel Liquid im Pinsel", "Den Pinsel vor dem Pulver gründlicher am Schälchenrand abstreifen"],
              ["Perle trocken und krümelig, körnige Oberfläche", "Zu wenig Liquid im Pinsel", "Den Pinsel gleichmäßig tränken und nicht zu fest ausstreifen"],
              ["Die Spitze verzieht sich nach dem Abnehmen", "Schablone abgenommen, als das Acryl noch weich war", "Die Zeit der Marke abwarten, antippen, auf das trockene Klicken hören, dann abnehmen"],
              ["Kundin spürt beim Feilen ein Brennen", "Fester Druck erhitzt den Nagel", "Mit leichter Hand feilen, nie in den Naturnagel an der Nagelhaut"],
            ],
          },
        },
      ],
    },
    {
      id: "pflegetipps",
      title: "Was Sie der Kundin nach den Acrylnägeln sagen",
      blocks: [
        { img: { src: img("bo-mong-dap-bot-acrylic-hoan-thien"), alt: "Die Hände einer Kundin liegen übereinander auf einem cremefarbenen Kissen, zehn natürlich rosa Acrylnägel, glänzend und gleichmäßig" } },
        {
          ul: [
            "Nicht an den Nägeln knibbeln und sie nicht als Werkzeug benutzen.",
            "Beim Abwaschen und Putzen Handschuhe tragen.",
            "Jeden Tag Nagelöl rund um die Nägel einarbeiten.",
            "Wenn sich etwas löst, ins Studio kommen, nicht selbst kleben oder abziehen.",
            "Den Auffülltermin in etwa 2–3 Wochen vereinbaren.",
          ],
        },
      ],
    },
    {
      id: "acrylpinsel-reinigen",
      title: "Den Acrylpinsel reinigen und den Tisch aufräumen",
      blocks: [
        { p: "Ein Acrylpinsel nutzt sich sehr schnell ab, wenn er falsch gereinigt wird. Reinigen Sie ihn im Liquid der Marke. Aceton trocknet die Borsten aus und beschädigt sie. Danach den Pinsel abstreifen, die Spitze wieder in Form bringen und ihn liegend aufbewahren, oder so, wie die Marke es empfiehlt." },
        { img: { src: img("co-dap-bot-da-rua-sach-dat-nam-ngang"), alt: "Ein gereinigter Acrylpinsel mit cremefarbenen Borsten liegt flach auf einem Papiertuch, daneben ein abgedecktes Glasschälchen und ein Pulvertiegel" } },
        {
          ul: [
            "Schälchen und Liquidflasche fest verschließen.",
            "Liquidreste kommen nie in den Ausguss. Entsorgen Sie sie so, wie es das Sicherheitsdatenblatt des Produkts vorgibt.",
            "Einwegartikel kommen in einen Abfalleimer mit Deckel.",
            "Metallinstrumente gehen zur Sterilisation, nach dem Ablauf im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu).",
          ],
        },
      ],
    },
    {
      id: "acryl-buchung",
      title: "Acrylnägel in Kalender und Preisliste Ihres Studios",
      blocks: [
        { p: "Bei Acryl steht das Auffüllen schnell wieder an, also sollte der nächste Termin vorab gebucht sein. In VaraaAi [legen Sie Leistungen an](lesson:dich-vu) für eine Neumodellage in Acryl und für das Auffüllen, jeweils mit der tatsächlichen Dauer, tragen den Auffülltermin 2–3 Wochen im Voraus in den [Terminkalender](lesson:lich-hen) ein, sobald die Kundin bezahlt hat, und zeigen beide Preise in der [Preisliste](lesson:bang-gia) Ihres Studios." },
      ],
    },
  ],
  howTo: {
    title: "Acrylnägel modellieren auf Schablone, Schritt für Schritt",
    id: "acryl-schritte",
    after: "drei-regeln-und-tisch",
    lead: "Die zwölf Schritte folgen der Reihenfolge im Video. Ab Schritt 6 härtet das Acryl Minute für Minute aus, bis dahin muss also alles bereitliegen.",
    supplies: [
      "Acryl-Liquid und Acrylpulver derselben Marke, ein kleines Dappenglas mit Deckel",
      "Ein Acrylpinsel, Papiertücher, Holzstäbchen",
      "Dehydrator und Primer nach Vorgabe der Acrylmarke",
      "Nagelschablonen (oder Tips)",
      "Sterilisierter Nagelhautschieber, Feilen, feiner Buffer, Staubpinsel",
      "Örtliche Absaugung am Tisch, Maske, Handschuhe",
      "Glänzender Top Coat oder Farbe, Nagelöl",
    ],
    steps: [
      {
        name: "Beraten, prüfen, Absaugung einschalten",
        text: "Waschen und desinfizieren Sie Ihre Hände und die der Kundin und sehen Sie sich Nägel und Haut genau an. Ein Nagel, der sich vom Nagelbett löst, Verfärbungen, geschwollene gerötete Haut, Eiter oder eine offene Wunde bedeuten: keine Behandlung, sondern der Rat zum Arztbesuch. Fragen Sie, ob eine Nagelbehandlung schon einmal Juckreiz, Rötungen oder Bläschen ausgelöst hat, welche Länge und Form sie möchte, und sagen Sie gleich, dass alle 2–3 Wochen aufgefüllt wird. Schalten Sie die Absaugung ein, bevor Sie beginnen.",
      },
      {
        name: "Nägel trocken vorbereiten",
        text: "Arbeiten Sie wie beim [Gellack](lesson:son-gel): kein Handbad, die Nagelhaut sanft zurückschieben und das dünne Häutchen entfernen, das noch auf der Nagelplatte haftet. Die freie Kante kurz und sauber feilen, leicht mattieren, bis der Glanz weg ist, Staub abbürsten und die Nägel reinigen. Ab jetzt berühren Sie die Nagelplatte nicht mehr.",
      },
      {
        name: "Dehydrator und Primer auftragen",
        text: "Verwenden Sie den richtigen Typ und tragen Sie ihn so auf, wie die Marke es vorgibt. Nur eine hauchdünne Schicht, nur auf die Nagelplatte, mit deutlichem Abstand zu Haut und Seitenwällen, denn Primer kann die Haut verätzen. Lassen Sie ihn so lange trocknen, wie der Hersteller angibt.",
      },
      {
        name: "Die Schablone anlegen",
        text: "Die Schablone sitzt direkt unter der freien Nagelkante, eng und ohne Spalt. Von oben liegt sie in einer Linie mit dem Finger, von der Seite setzt sie die Nagellinie fort, ohne abzufallen oder anzusteigen. Bleibt ein Spalt, läuft Acryl darunter, und der Nagel wird unschön und schwach. Arbeiten Sie mit Tips, kleben Sie einen Tip auf, der genau zur Nagelbreite passt, kürzen ihn und feilen den Übergang dünn, bevor das Acryl kommt. Wie Sie Schablonen zuschneiden und prüfen, zeigt der Artikel [Nagelverlängerung mit Schablone](lesson:noi-mong-form).",
      },
      {
        name: "Liquid umfüllen und den Pinsel tränken",
        text: "Füllen Sie wenig Liquid in ein kleines Schälchen mit Deckel, gerade genug für eine Kundin, und öffnen Sie das Pulver. Tauchen Sie den Pinsel ins Liquid, damit er sich gleichmäßig vollsaugt, und streifen Sie ihn leicht am Rand des Schälchens ab. Wie viel Liquid im Pinsel bleibt, entscheidet genau darüber, ob die Perle nass oder trocken wird.",
        image: { src: img("gat-co-vao-thanh-chen-liquid"), alt: "Eine Hand im schwarzen Handschuh streift die Spitze eines Acrylpinsels am Rand eines kleinen Glasschälchens mit klarem Liquid ab, der Deckel liegt daneben" },
      },
      {
        name: "Eine Perle aufnehmen",
        text: "Setzen Sie die Pinselspitze auf die Oberfläche des Pulvers und halten Sie sie einen Moment still, damit das Liquid ins Pulver zieht und eine runde Perle entsteht, dann heben Sie den Pinsel an. Sehen Sie sich die Perle vor dem Setzen an: feucht glänzend, rund, weder tropfend noch krümelig. Stimmt sie nicht, streifen Sie den Pinsel ab und nehmen eine neue auf, statt sie auf den Nagel der Kundin zu setzen.",
      },
      {
        name: "Perle eins: die Spitze",
        text: "Setzen Sie die erste Perle auf die Schablone, direkt vor die Kante des Naturnagels. Warten Sie einen Moment, bis sie sich verteilt, drücken Sie dann leicht mit dem Pinselbauch an und streichen Sie sie zur verlängerten Spitze aus. Halten Sie die Seitenwälle gerade, als Fortsetzung der Seiten des Naturnagels. Länge und Form der Spitze entstehen mit dieser Perle.",
        image: { src: img("hat-bot-thu-nhat-tren-form-o-dau-mong"), alt: "Eine runde Perle rosa Acryl, eben auf eine Metallschablone direkt vor die Kante des Naturnagels gesetzt, darüber der Pinsel", caption: "Perle eins sitzt auf der Schablone, direkt an der freien Kante des Naturnagels." },
      },
      {
        name: "Perle zwei: die Stresszone",
        text: "Setzen Sie die zweite Perle in die Nagelmitte, auf die Stresszone, wo der Nagel das Nagelbett verlässt. Diese Perle baut den Apex auf. Leicht andrücken, so ausstreichen, dass sie glatt in die Spitze übergeht, und gleichmäßig zu beiden Seiten verteilen.",
        image: { src: img("hat-bot-thu-hai-o-vung-chiu-luc"), alt: "Eine bereits flach angedrückte rosa Acrylspitze auf der Schablone, eine zweite Perle liegt in der Nagelmitte und der Pinsel berührt die Spitze", caption: "Perle zwei kommt in die Nagelmitte und baut den Apex auf." },
      },
      {
        name: "Perle drei: an der Nagelhaut",
        text: "Die dritte Perle ist kleiner und kommt an die Nagelhaut. Streichen Sie sie sehr dünn aus, zur Haut hin immer dünner, und lassen Sie einen haarfeinen Abstand. Acryl darf nie die Haut berühren; passiert es doch, nehmen Sie es sofort mit der Pinselspitze oder einem Holzstäbchen ab, solange es weich ist. Zum Schluss leicht über die ganze Oberfläche von der Nagelhaut bis zur Spitze streichen.",
        image: { src: img("hat-bot-thu-ba-mong-gan-chan-mong"), alt: "Die Spitze eines kleinen Pinsels streicht eine sehr dünne Schicht rosa Acryl nahe der Nagelhaut aus, zwischen Acryl und Haut bleibt ein feiner Abstand" },
      },
      {
        name: "Aushärten lassen, Schablone abnehmen, prüfen",
        text: "Die Aushärtezeit hängt von der Marke ab, meist sind es nur wenige Minuten. Tippen Sie mit dem Pinselstiel leicht auf den Nagel: Ein trockenes, helles Klicken heißt, das Acryl ist ausgehärtet. Nehmen Sie die Schablone sanft ab, nach unten gezogen statt nach oben gebogen. Vor dem Feilen prüfen Sie von der Seite (dünn an der Nagelhaut, am höchsten über der Stresszone, zur Spitze dünner), von der Spitze (gleichmäßige C-Kurve) und von oben (gerade Seitenwälle, ausgewogene Spitze).",
        image: { src: img("mong-bot-da-cung-sau-khi-thao-form"), alt: "Eine natürlich rosa Acrylverlängerung mit Squoval-Spitze, die Oberfläche noch matt und ungefeilt, die Seitenwälle gerade und parallel", caption: "Nach dem Abnehmen der Schablone: matte Oberfläche, gerade Seitenwälle und kein Acryl auf der Haut." },
      },
      {
        name: "In Form feilen",
        text: "Mit laufender Absaugung und Maske feilen Sie mit leichter Hand. Formen Sie die Spitze, begradigen Sie die Seitenwälle und glätten Sie dann die Oberfläche gleichmäßig, ohne den Apex abzutragen. An der Nagelhaut feilen Sie das Acryl wirklich dünn, damit es in den Naturnagel übergeht, aber nicht in den Naturnagel hinein. Mit einem feinen Buffer nacharbeiten, den Staub abbürsten statt wegpusten und reinigen.",
        image: { src: img("dua-canh-ben-mong-bot-cho-thang"), alt: "Eine graue Feile liegt am Seitenwall eines eckigen rosa Acrylnagels an, die schwarzen Handschuhe der Nageldesignerin sind mit Feilstaub bedeckt" },
      },
      {
        name: "Top Coat oder Farbe, dann Öl",
        text: "Für einen natürlichen Look genügt ein glänzender Top Coat. Für Farbe tragen Sie sie dünn und gleichmäßig darüber auf, wie beim Gellack. Dann einen Tropfen Öl um jeden Nagel geben, sanft einmassieren, die Pflegetipps mitgeben und den Auffülltermin buchen.",
      },
    ],
  },
  faq: [
    {
      q: "Wohin kommen die drei Perlen bei Acrylnägeln?",
      a: "Perle eins kommt auf die Schablone direkt vor die freie Kante des Naturnagels und legt Länge und Form der Spitze fest. Perle zwei kommt in die Nagelmitte auf die Stresszone und baut den Apex auf. Perle drei ist kleiner, kommt an die Nagelhaut und wird sehr dünn ausgestrichen, ohne die Haut zu berühren.",
    },
    {
      q: "Wie nimmt man eine Acrylperle richtig auf?",
      a: "Den Pinsel ins Liquid tauchen, damit er sich gleichmäßig vollsaugt, leicht am Rand des Schälchens abstreifen, dann die Spitze auf das Pulver setzen und einen Moment stillhalten, bis eine runde Perle entsteht. Eine gute Perle ist feucht glänzend und rund, weder tropfend noch krümelig. Einsteigerinnen nehmen am besten kleine Perlen auf, die leichter zu kontrollieren sind.",
    },
    {
      q: "Woran erkennt man, dass Acryl ausgehärtet ist und die Schablone abkann?",
      a: "Warten Sie die Zeit ab, die der Hersteller angibt, meist wenige Minuten, und tippen Sie dann mit dem Pinselstiel leicht auf den Nagel. Ein trockenes, helles Klicken bedeutet, dass das Acryl ausgehärtet ist. Wird die Schablone abgenommen, solange das Acryl noch weich ist, verzieht sich die Spitze.",
    },
    {
      q: "Womit reinigt man einen Acrylpinsel?",
      a: "Mit dem Liquid der Marke. Aceton ist ungeeignet, weil es die Borsten austrocknet und beschädigt. Danach wird der Pinsel abgestreift, die Spitze in Form gebracht und der Pinsel liegend aufbewahrt, oder so, wie die Marke es empfiehlt.",
    },
    {
      q: "Kann man Acryl auch auf Tips statt auf Schablonen modellieren?",
      a: "Die Lektion arbeitet mit Schablonen: Die Schablone sitzt eng unter der freien Nagelkante, und das Acryl wird darauf aufgebaut. Mit Tips kleben Sie einen Tip auf, der genau zur Nagelbreite passt, kürzen ihn und feilen den Übergang dünn, bevor das Acryl kommt. Die weiteren Schritte sind dieselben.",
    },
    {
      q: "Was tun, wenn Acryl auf die Haut kommt?",
      a: "Sofort mit der Pinselspitze oder einem Holzstäbchen abnehmen, solange es noch weich ist. Liquid und nicht ausgehärtetes Acryl dürfen nicht auf der Haut bleiben, denn das ist eine Ursache für Allergien und zugleich die Stelle, an der sich das Acryl zuerst löst.",
    },
  ],
  related: ["dap-bot-hieu-dung", "noi-mong-form", "fill-mong", "builder-gel"],
};

export default article;

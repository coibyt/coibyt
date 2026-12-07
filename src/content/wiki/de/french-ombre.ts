import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/french-ombre/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "french-naegel-machen-babyboomer-anleitung",
  lesson: "french-ombre",
  category: "nail",
  title: "French Nägel machen: 12 Schritte zur gleichmäßigen Smile Line, dazu Babyboomer-Ombré",
  metaTitle: "French Nägel machen: 12 Schritte, dazu Babyboomer-Ombré",
  metaDescription:
    "French Nägel machen mit dem Liner-Pinsel und Babyboomer-Nägel verblenden: rosa Basis, Smile Line wählen, von der Ecke zur Mitte malen, Linie säubern.",
  keyword: "French Nägel machen",
  keywords: ["Babyboomer Nägel Anleitung", "Smile Line malen", "French mit Liner-Pinsel", "Ombré Nägel mit Schwamm", "French Gel Schritt für Schritt", "Babyboomer weißer Streifen", "French Nägel selber machen"],
  excerpt: "Eine klassische French mit dem Liner-Pinsel und danach ein Babyboomer-Ombré, Schritt für Schritt: Smile Line wählen, zwei gleiche Hälften malen, die Linie vor dem Aushärten säubern und ohne Streifen verblenden.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-ve-mong-french-cho-khach-tai-salon"),
    alt: "Eine Nageldesignerin mit kastanienbraunem Haar, cremefarbenem Oberteil und schwarzen Handschuhen lackiert die Nägel einer blonden Kundin an einem Marmortisch in einem Studio im Pariser Stil",
  },
  takeaways: [
    "Formen Sie die Nägel vor dem Malen, denn die Smile Line muss zur Form passen.",
    "Sehen Sie sich alle zehn Nägel an, bevor Sie die Smile Line wählen, und stellen Sie sich **drei Punkte** vor: zwei gleich tiefe Ecken und den flachsten Punkt in der Mitte.",
    "Malen Sie das Weiß von einer Ecke zur Mitte, dann von der anderen Ecke zur Mitte in derselben Tiefe. Das Weiß bleibt immer dünn.",
    "**Die Smile Line vor dem Aushärten säubern**, mit einem kleinen flachen Pinsel, der nur ganz leicht mit Cleaner befeuchtet ist. Einen ungleichen Nagel ebenfalls vor dem Aushärten korrigieren.",
    "Ombré: Weiß nur auf etwa das vordere Drittel des Nagels, einen Nagel nach dem anderen verblenden und sofort aushärten, meist in zwei bis drei dünnen Schichten.",
  ],
  intro: [
    "French Nägel machen mit dem Liner-Pinsel braucht keine Künstlerhand, sondern eine Reihenfolge: zuerst die Smile Line für das ganze Set wählen, dann jede Hälfte von der Ecke zur Mitte malen und die Linie schärfen, solange das Gel noch weich ist. Beim Ombré ist es umgekehrt: Es gibt keine Linie zu malen, nur eine dünne Schicht Weiß, die Stück für Stück nach oben verblendet wird.",
    "Dieser Artikel folgt der Lektion „French and ombré: step by step“ aus dem Nagelkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Die ersten acht Schritte ergeben eine klassische French, die letzten vier ein Babyboomer-Ombré. Sehen Sie sich im Video unten an, wie der Pinsel angesetzt wird, und üben Sie die Schritte dann einzeln auf Tips.",
  ],
  sections: [
    {
      id: "vor-dem-malen",
      title: "Vor dem Malen: die Vorbereitung ist dieselbe wie beim Gellack",
      blocks: [
        { p: "French und Ombré sind Gellack mit einem zusätzlichen Designschritt. Nagelvorbereitung, Base und Aushärten laufen genau so wie beim [Gellack auftragen](lesson:son-gel). Dieser Artikel fasst sie deshalb nur kurz zusammen und nimmt sich Zeit für Smile Line und Farbverlauf." },
        { p: "Eines ist in der Reihenfolge anders: Die Nagelform muss komplett fertig sein, bevor Sie malen. Auf einem eckigen Nagel ist die Smile Line flacher, auf einem mandelförmigen tiefer gebogen. Wer nach dem Malen nachformt, hat eine Smile Line, die nicht mehr zur Spitze passt." },
        { note: "Bevor der Pinsel den Nagel berührt, stellen Sie sich drei Punkte vor: je einen an jeder Ecke der Spitze, gleich tief, und einen in der Mitte, wo die Smile Line am flachsten ist. Sitzen die drei Punkte, gleicht sich die Smile Line fast von selbst aus.", kind: "tip", title: "Der Drei-Punkte-Trick" },
        { p: "Die Theorie einer guten Smile Line, wie tief das Weiß je nach Nagellänge sein darf, und die French-Varianten finden Sie im Artikel [French Maniküre: Smile Line und Varianten](lesson:french-ombre-hieu-dung)." },
      ],
    },
    {
      id: "pinsel-oder-schwamm",
      title: "Babyboomer verblenden: mit Pinsel oder Schwamm",
      blocks: [
        { p: "Beide Methoden ergeben ein schönes Ergebnis. Nehmen Sie die, mit der Ihre Hand vertrauter ist." },
        {
          table: {
            head: ["Methode", "So geht es", "Hinweis"],
            rows: [
              ["Sauberer flacher Pinsel, fast trocken", "Am Übergang von Weiß zu Rosa ansetzen und sehr kurze, sehr leichte Striche Richtung Nagelhaut ziehen", "Den Pinsel oft abwischen"],
              ["Kleiner Schwamm", "Viele Male leicht auf den Farbübergang tupfen, sodass das Weiß nach oben allmählich ausläuft", "Ein Schwamm pro Kundin, nach Gebrauch weggeworfen"],
            ],
          },
        },
        { img: { src: img("tan-mau-ombre-bang-mieng-mut"), alt: "Eine Nageldesignerin tupft mit einem kleinen weißen Schwamm leicht auf die Mitte des Nagels einer Kundin, wo das weiße Gel auf die rosa Basis trifft", caption: "Verblenden mit dem Schwamm: leicht tupfen, viele Male, über dem Farbübergang." } },
        { p: "Für das Weiß wählen viele Nageldesignerinnen ein leicht transparentes Milchweiß statt eines deckenden Weiß, weil es weicher wirkt und sich leichter verblenden lässt. Die rosa oder nudefarbene Basis ist die Farbe, die das fertige Ombré am Nagelansatz zeigt, wählen Sie also einen Ton, der zur Haut der Kundin passt." },
        { img: { src: img("bo-mong-ombre-baby-boomer-hoan-thien"), alt: "Die beiden Hände einer Kundin liegen übereinander auf einem cremefarbenen Kissen, zehn glänzende Ombré-Nägel gehen gleichmäßig von Rosa in Milchweiß über", caption: "Ein fertiges Ombré-Set: Der Farbverlauf sieht auf allen zehn Nägeln gleich aus." } },
      ],
    },
    {
      id: "fehler-und-korrektur",
      title: "Fehler bei French und Babyboomer und wie Sie sie beheben",
      blocks: [
        { p: "Fast jeder Fehler bei einer French lässt sich in Sekunden beheben, solange das Gel noch nicht unter der Lampe war. Nach dem Aushärten muss derselbe Fehler abgefeilt werden, was Zeit kostet und die Basis dünner macht." },
        {
          table: {
            head: ["Was Sie sehen", "Häufige Ursache", "Abhilfe"],
            rows: [
              ["Schiefe Smile Line", "Die beiden Ecken wurden nicht gleich tief angesetzt", "Vor dem Aushärten das Weiß dieses Nagels mit Cleaner auf einem Pinsel abwischen und neu malen"],
              ["Verschwommene Kante", "Linie nicht gesäubert, oder ein so nasser Pinsel, dass das Weiß verläuft", "Pinsel auf einem Tuch fast trocken tupfen, dann an der Innenkante entlangziehen"],
              ["Gel fest, bevor Sie säubern konnten", "Die Hand der Kundin lag beim Malen nahe an der Lampe, Streulicht hat es angehärtet", "Hand von der Lampe fernhalten; ein paar Nägel malen, dann aushärten"],
              ["Weiß nicht weiß genug", "Die erste Schicht ist dünn, genau wie sie sein soll", "Eine weitere dünne Schicht auf derselben Linie, säubern, dann aushärten"],
              ["Streifen oder Querband im Ombré", "Weiß zu dick oder nicht genug verblendet", "Dünne Schichten, in mehreren Runden leicht verblenden, jeden Nagel nach dem Verblenden aushärten"],
              ["Weiß im Ombré zu nah an der Nagelhaut", "Weiß zu hoch gesetzt, beim Verblenden noch weiter nach oben gewandert", "Weiß nur auf etwa das vordere Drittel des Nagels setzen"],
            ],
          },
        },
        { img: { src: img("loi-ombre-bi-vach-trang-ngang-mong"), alt: "Nahaufnahme eines fehlerhaften Ombré-Nagels, das Weiß endet in einem unruhigen Querstreifen in der Nagelmitte, statt weich auszulaufen", caption: "Beispiel für den Fehler: Dickes Weiß, hastig verblendet, hinterlässt einen Streifen quer über dem Nagel." } },
      ],
    },
    {
      id: "sicherheit-aufraeumen",
      title: "Sicher mit Gel arbeiten und danach den Tisch aufräumen",
      blocks: [
        {
          ul: [
            "Nicht ausgehärtetes Gel kommt nie auf die Haut. Geht doch etwas daneben, entfernen Sie es, bevor die Hand unter die Lampe kommt.",
            "Aushärtezeiten und Anwendung richten sich immer nach den Angaben des Herstellers.",
            "Gebrauchte Schwämme, Watte und Feilen kommen in einen Abfalleimer mit Deckel.",
            "Metallinstrumente werden gereinigt und sterilisiert, wie im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu) beschrieben.",
            "Pinsel abwischen und die Gelfläschchen fest verschließen.",
          ],
        },
        { note: "Seit dem 1. September 2025 ist TPO in Nagelprodukten in der EU verboten; prüfen Sie die Inhaltsstoffliste Ihrer Gele. Die Vorschriften für Nagelprodukte unterscheiden sich von Land zu Land, informieren Sie sich, was dort gilt, wo Sie arbeiten. Dieser Artikel ist eine Schulungshilfe und ersetzt keine Ausbildung.", kind: "warn", title: "Regeln sind nicht überall gleich" },
      ],
    },
    {
      id: "kundenkartei",
      title: "Die French der Kundin notieren, damit Sie sie genau wiederholen",
      blocks: [
        { p: "Kundinnen, die French tragen, kommen meist mit einem Wunsch wieder: genauso wie beim letzten Mal. In VaraaAi tragen Sie Variante, Tiefe und Basiston in die [Kundenkartei](lesson:khach-hang) ein, dann muss beim nächsten Mal niemand raten. Hat Ihr Studio French und Ombré noch nicht als eigene Leistungen angelegt, [legen Sie sie an](lesson:dich-vu), mit eigener Dauer, damit der Kalender genug Zeit für saubere Arbeit lässt, und setzen Sie die Preise auf Ihre [Preisliste](lesson:bang-gia)." },
      ],
    },
  ],
  howTo: {
    title: "French Nägel und Babyboomer machen: Schritt für Schritt",
    id: "french-babyboomer-schritte",
    after: "vor-dem-malen",
    lead: "Die Schritte 1 bis 8 ergeben eine klassische French mit dem Liner-Pinsel. Die Schritte 9 bis 12 sind das Ombré, das nach derselben Vorbereitung und Base wieder bei der Basisfarbe beginnt.",
    supplies: [
      "Nagelhautschieber, Feile, feiner Buffer, fusselfreie Zelletten und Cleaner",
      "Base Gel, Top Coat und die Lampe, die Ihr Gelhersteller vorschreibt",
      "Transparentes oder leicht deckendes Rosa oder Nude als Basisfarbe",
      "Weißes Gel für die Spitzen; Milchweiß für das Ombré",
      "Ein langer, dünner Liner-Pinsel und ein kleiner sauberer flacher Pinsel",
      "Ein kleiner Schwamm, einer pro Kundin",
      "Nagelöl",
    ],
    steps: [
      {
        name: "Nägel trocken vorbereiten und zuerst formen",
        text: "Hände waschen und desinfizieren und Nägel und Haut der Kundin genau ansehen. Trocken vorbereiten, ohne Handbad: Nagelhaut zurückschieben, das dünne Häutchen auf der Nagelplatte entfernen, leicht mattieren, bis der Glanz weg ist, und das Fett abwischen. Die Nagelform jetzt fertigstellen, denn die Smile Line folgt ihr.",
      },
      {
        name: "Base und eine dünne rosa Basisfarbe auftragen",
        text: "Eine dünne Base, freie Kante versiegelt, so lange ausgehärtet, wie der Hersteller angibt. Dann eine oder zwei dünne Schichten transparentes Rosa, jede für sich ausgehärtet. Ist die natürliche freie Kante der Kundin schief, wählen Sie eine etwas deckendere Basis, die sie kaschiert.",
      },
      {
        name: "Die Smile Line für das ganze Set wählen",
        text: "Sehen Sie sich alle zehn Nägel an, bevor Sie malen. Richten Sie die Tiefe nach dem kürzesten Nagel oder dem mit der schiefsten natürlichen Kante, damit das ganze Set zusammenpasst. Stellen Sie sich auf jedem Nagel drei Punkte vor: zwei gleich tiefe Ecken und den flachsten Punkt in der Mitte.",
        image: { src: img("nhin-ca-ban-tay-truoc-khi-chon-duong-cuoi"), alt: "Die Hand einer Kundin liegt flach auf einem cremefarbenen Kissen, die French-Nägel von oben gesehen mit gleich tiefen weißen Spitzen", caption: "Die Kundin legt die Hand flach hin, Sie sehen von oben: Die Tiefe muss auf allen Nägeln übereinstimmen." },
      },
      {
        name: "Die erste Hälfte von einer Ecke zur Mitte malen",
        text: "Nehmen Sie wenig weißes Gel auf den Liner-Pinsel, gerade genug. Setzen Sie ihn an einer Ecke der Spitze an, genau auf dem gewählten Punkt, und ziehen Sie ihn entlang des Bogens zur Nagelmitte. Halten Sie Ihre Hand ruhig und drehen Sie lieber den Finger der Kundin sanft mit dem Strich als Ihr eigenes Handgelenk.",
        image: { src: img("ve-mong-french-tu-mot-goc-vao-giua"), alt: "Ein feiner Liner-Pinsel in einer Hand mit schwarzem Handschuh liegt an einer Ecke der Nagelspitze, die erste Hälfte der weißen Smile Line ist frisch gemalt" },
      },
      {
        name: "Von der anderen Ecke spiegeln und auffüllen",
        text: "Setzen Sie den Pinsel an der gegenüberliegenden Ecke an, genauso tief wie die erste, und ziehen Sie ihn zur Mitte, sodass sich die Hälften in einem durchgehenden Bogen treffen. Füllen Sie das Weiß bis zur Kante auf und streichen Sie leicht über die freie Kante. Das Weiß bleibt dünn; ist es nicht weiß genug, kommt das mit der nächsten Schicht. Am kleinen Finger wird das Weiß mit dem Nagel kleiner, für das Auge muss die Tiefe aber zu den anderen passen.",
        image: { src: img("ve-nua-con-lai-cua-duong-cuoi-french"), alt: "Ein feiner Liner-Pinsel vollendet die zweite Hälfte der weißen Spitze, beide Hälften treffen sich in der Mitte zu einer ausgewogenen Smile Line über dem Rosa", caption: "Zwei Hälften, von zwei Ecken gemalt, treffen sich in der Mitte wie Spiegelbilder." },
      },
      {
        name: "Die Smile Line vor dem Aushärten säubern",
        text: "Tauchen Sie einen kleinen flachen Pinsel in Cleaner und tupfen Sie ihn auf einem Tuch ab, bis er fast trocken, nur noch leicht feucht ist. Ziehen Sie ihn an der Innenkante des Weiß entlang, um die Smile Line scharf und gleichmäßig zu schneiden, und wischen Sie ihn nach jedem Strich ab. Ist der Pinsel zu nass, lässt der Cleaner das Weiß verlaufen.",
        image: { src: img("lam-sach-duong-cuoi-bang-co-det"), alt: "Ein kleiner schräger Flachpinsel gleitet an der Innenkante der weißen Spitze eines French-Nagels entlang und schärft die Smile Line" },
      },
      {
        name: "Ungleiche Nägel korrigieren, dann aushärten",
        text: "Ist ein Nagel schief geworden, korrigieren Sie ihn jetzt: Weiß mit Cleaner auf einem Pinsel abwischen und neu malen. Nie einen schiefen Nagel aushärten mit dem Plan, ihn später zu richten. Malen Sie ein paar Nägel und härten Sie sie aus, statt die ganze Hand auf einmal, und halten Sie die Hand der Kundin beim Malen von der Lampe fern. Die volle Zeit aushärten; soll es weißer werden, eine weitere dünne Schicht auf derselben Linie, säubern, erneut aushärten.",
      },
      {
        name: "Top Coat auftragen und alle zehn Nägel prüfen",
        text: "Den ganzen Nagel mit Top Coat bedecken, über die freie Kante streichen und die volle Zeit aushärten. Hinterlässt Ihr Top Coat eine Schwitzschicht, wischen Sie sie ab. Dann bitten Sie die Kundin, die Hände flach hinzulegen, und sehen von oben: Ist die Tiefe gleich, sind beide Ecken ausgewogen? Korrigieren Sie jeden abweichenden Nagel, bevor sie geht.",
      },
      {
        name: "Ombré: Basisfarbe auftragen und das Weiß an die Spitze setzen",
        text: "Vorbereitung und Base genau wie bei der French. Eine sehr dünne Schicht Rosa oder Nude auftragen und aushärten. Das Weiß nur auf etwa das vordere Drittel des Nagels setzen, in dünner Schicht; schön aussehen muss es noch nicht. Bringen Sie das Weiß nicht in die Nähe der Nagelhaut, denn beim Verblenden wandert es weiter nach oben.",
        image: { src: img("dat-gel-trang-o-dau-mong-lam-ombre"), alt: "Nahaufnahme eines Nagels mit rosa Basis, auf dem vorderen Drittel frisch ein Streifen weißes Gel, dessen Innenkante noch eine gerade, unverblendete Linie ist", caption: "Vor dem Verblenden liegt das Weiß nur auf etwa dem vorderen Drittel des Nagels." },
      },
      {
        name: "Einen Nagel nach dem anderen verblenden",
        text: "Setzen Sie einen sauberen, fast trockenen flachen Pinsel am Übergang von Weiß zu Rosa an und ziehen Sie sehr kurze, sehr leichte Striche Richtung Nagelhaut. Oder tupfen Sie mit einem kleinen Schwamm viele Male leicht über den Farbübergang. In beiden Fällen arbeiten Sie einen Nagel nach dem anderen und härten aus, sobald er verblendet ist, damit die Farbe keine Zeit hat, wieder zu einem Streifen zusammenzulaufen.",
        image: { src: img("tan-mau-ombre-bang-co-det"), alt: "Ein kleiner flacher Pinsel in einer Hand mit schwarzem Handschuh zieht kurze Striche von der weißen Spitze nach oben Richtung Nagelhaut über eine rosa Basis" },
      },
      {
        name: "Aushärten, prüfen und bei Bedarf eine dünne Schicht ergänzen",
        text: "Prüfen Sie nach dem Aushärten, ob der Farbübergang weich und die Spitze weiß genug ist. Wenn nicht, eine weitere dünne Schicht auftragen, das Weiß etwas tiefer setzen als beim letzten Mal, verblenden und aushärten. Zwei bis drei dünne Schichten sehen meist schön aus. Ein Streifen oder Schlieren bedeuten, dass eine Schicht zu dick war oder nicht genug verblendet wurde.",
      },
      {
        name: "Top Coat, Nagelöl und Aufräumen",
        text: "Top Coat auftragen, die volle Zeit aushärten und zum Schluss Nagelöl rund um die Nägel geben. Prüfen Sie noch einmal alle zehn Nägel: Der Farbverlauf muss auf jedem gleich aussehen. Ist die Kundin gegangen, kommen gebrauchte Schwämme, Watte und Feilen in einen Eimer mit Deckel, Metallinstrumente gehen in die Aufbereitung und Sterilisation, Pinsel werden abgewischt, die Gelfläschchen fest verschlossen.",
      },
    ],
  },
  faq: [
    {
      q: "Wo fängt man beim Malen der French-Spitze an?",
      a: "Beginnen Sie an einer Ecke der Spitze und ziehen Sie den Pinsel entlang des Bogens zur Mitte. Dann setzen Sie den Pinsel an der gegenüberliegenden Ecke in derselben Tiefe an und ziehen ihn zur Mitte, sodass sich die Hälften treffen. So werden die beiden Hälften der Smile Line spiegelgleich.",
    },
    {
      q: "Wie bekommt man eine scharfe Smile Line?",
      a: "Säubern Sie die Smile Line vor dem Aushärten, solange das Gel noch weich ist. Einen kleinen flachen Pinsel in Cleaner tauchen, auf einem Tuch fast trocken tupfen, an der Innenkante des Weiß entlangziehen und nach jedem Strich abwischen. Ein zu nasser Pinsel lässt das Weiß verlaufen.",
    },
    {
      q: "Wie korrigiert man eine schiefe French-Spitze?",
      a: "Vor dem Aushärten: das Weiß dieses Nagels mit Cleaner auf einem Pinsel abwischen und neu malen. Ausgehärtetes Gel muss abgefeilt werden, was Zeit kostet und die Basis dünner macht. Härten Sie also nie einen schiefen Nagel aus, um ihn später zu richten.",
    },
    {
      q: "Wie viele Schichten Weiß braucht ein Babyboomer-Ombré?",
      a: "Meist zwei bis drei dünne Schichten. Jedes Mal setzen Sie das Weiß an die Spitze, verblenden es nach oben und härten aus; jede neue Schicht sitzt etwas tiefer als die vorige. Die Aushärtezeiten richten sich nach den Angaben des Gelherstellers.",
    },
    {
      q: "Warum hat mein Ombré einen weißen Streifen quer über dem Nagel?",
      a: "Das Weiß ist zu dick oder wurde nicht schrittweise genug verblendet. Ein gutes Ombré entsteht aus dünnem Weiß und mehreren leichten Runden Verblenden. Arbeiten Sie einen Nagel nach dem anderen und härten Sie direkt nach dem Verblenden aus, damit die Farbe nicht wieder zu einem Streifen zusammenläuft.",
    },
    {
      q: "Babyboomer besser mit Pinsel oder mit Schwamm verblenden?",
      a: "Beides funktioniert. Ein sauberer, fast trockener flacher Pinsel zieht kurze, leichte Striche Richtung Nagelhaut und muss oft abgewischt werden. Mit dem Schwamm tupfen Sie viele Male leicht über den Farbübergang, und jede Kundin bekommt einen neuen, der danach weggeworfen wird.",
    },
  ],
  related: ["french-ombre-hieu-dung", "son-gel", "dua-form-mong", "builder-gel"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-tao-kieu/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "seitenscheitel-schneiden-french-crop",
  lesson: "cat-nam-tao-kieu",
  category: "hair",
  title: "Seitenscheitel schneiden und French Crop schneiden: 12 Schritte vom natürlichen Scheitel bis zur matten Paste",
  metaTitle: "Seitenscheitel schneiden und French Crop: 12 Schritte",
  metaDescription:
    "Seitenscheitel und French Crop schneiden: natürlichen Scheitel finden, Deckhaar nach vorn länger, Point Cut, Hard Part, föhnen, Pony schneiden und stylen.",
  keyword: "Seitenscheitel schneiden",
  keywords: [
    "Seitenscheitel Herren Schritt für Schritt",
    "French Crop schneiden",
    "Seitenscheitel stylen",
    "Männerhaare mit matter Paste stylen",
    "Männerhaare föhnen",
    "natürlichen Scheitel finden",
    "Hard Part rasieren",
  ],
  excerpt: "Zwei gefragte Herrenfrisuren Schritt für Schritt: ein Seitenscheitel mit natürlichem Scheitel und längerer Front, dann ein French Crop mit kurzem, strukturiertem Deckhaar und Pony.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-chai-kieu-toc-side-part-cho-khach-nam"),
    alt: "Ein Barbier in violetter Weste kämmt einem lächelnden Kunden in einem Lederstuhl im Barbershop mit einem schwarzen Kamm einen Seitenscheitel",
  },
  takeaways: [
    "Legen Sie den Scheitel an den **natürlichen Scheitel**: Haar anfeuchten, nach hinten kämmen, Deckhaar nach vorn schieben und den Scheitel dort ziehen, wo sich das Haar teilt.",
    "Damit das Haar nach vorn länger wird, ziehen Sie jede Partie vor dem Schneiden **nach hinten** zur Leitsträhne am Oberkopf.",
    "Lassen Sie die Front etwas länger als geplant und korrigieren Sie nach dem Föhnen.",
    "Ein Hard Part nur, wenn der Kunde ihn möchte und versteht, dass er sich nicht verlegen lässt. Das Rasiermesser bekommt immer eine frische Einwegklinge.",
    "Beim Pony für den Crop schließt der Kunde die Augen, und die Schere bleibt unter Ihren Fingern, ohne die Haut zu berühren.",
  ],
  intro: [
    "Einen Seitenscheitel schneiden unterscheidet sich in zwei Punkten von einem gewöhnlichen Kurzhaarschnitt: Der Scheitel muss genau dort sitzen, wo sich das Haar von selbst teilt, und das Deckhaar muss nach vorn länger werden, damit es schön über den Scheitel fällt. Ein French Crop ist das Gegenteil: kurzes Deckhaar, nach vorn geschoben, mit einer Ponylinie auf der Stirn als Abschluss. Beide Frisuren teilen viele Techniken, deshalb lohnt es sich, sie zusammen zu lernen.",
    "Dieser Artikel folgt dem Ablauf der Lektion „Men's styles: step-by-step practice“ aus dem Friseurkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Die ersten acht Schritte ergeben einen Seitenscheitel, die letzten vier einen Crop an einem anderen Kunden. Wenn Sie ihnen folgen, können Sie beide Frisuren schneiden und stylen und dem Kunden erklären, wie er sie zu Hause stylt. Welche Frisur zu welchem Gesicht und Haar passt, beschreibt der Artikel [Männerfrisur nach Gesichtsform](lesson:cat-nam-tao-kieu-hieu-dung).",
  ],
  sections: [
    {
      id: "frisur-vereinbaren",
      title: "Vorbereitung und die Frisur vor dem Schneiden vereinbaren",
      blocks: [
        { p: "Die Vorbereitung ist dieselbe wie bei jedem Herrenschnitt: Hände waschen, desinfiziertes Werkzeug benutzen und ein Nackenpapier anlegen, bevor Sie den Umhang schließen, wie im Artikel [Männer Haare schneiden](lesson:cat-nam-co-ban). Was diese beiden Frisuren besonders macht, passiert in der Beratung." },
        {
          ul: [
            "Am trockenen Haar beraten und sich ein Beispielfoto zeigen lassen.",
            "Gesicht und Dichte vorn ansehen und nach einem Wirbel am vorderen Haaransatz suchen.",
            "Fragen, wie viele Minuten der Kunde morgens für sein Haar hat und ob er föhnt.",
            "Beides zusammen vereinbaren: die Seiten, Taper oder Fade und wie hoch; das Deckhaar, wie viel bleibt und wie lang vorn.",
          ],
        },
      ],
    },
    {
      id: "nach-hinten-verschieben",
      title: "Warum nach hinten verschobene Partien die Front länger machen",
      blocks: [
        { p: "Beim Seitenscheitel sitzt die Leitsträhne am Oberkopf, nicht an der Stirn. Wenn Sie sich zur Stirn vorarbeiten, schneiden Sie keine Partie dort, wo sie fällt. Sie ziehen sie nach hinten zur Leitsträhne und schneiden erst dann. Je weiter eine Partie von der Leitsträhne entfernt wächst, desto weiter muss sie gezogen werden und desto länger ist sie, wenn Sie sie loslassen. So wird das Haar nach vorn allmählich länger, die Front am längsten." },
        { p: "Die Front braucht diese Länge, damit sie, zur Seite gekämmt, schön über den Scheitel fällt. Haben Sie geschnitten, kämmen Sie das Haar zur Probe entlang des Scheitels hinüber, sehen, ob es gut fällt, und prüfen im Spiegel, ob beide Stirnseiten ausgewogen wirken." },
        { note: "Lang lässt sich immer kürzer schneiden; was einmal kurz ist, lässt sich nicht zurückholen. Lassen Sie die Front etwas länger als geplant und korrigieren Sie, wenn das Haar geföhnt ist.", kind: "tip", title: "Aus der Praxis" },
      ],
    },
    {
      id: "stylen",
      title: "Männerhaare nach dem Schnitt stylen: Seitenscheitel und Crop",
      blocks: [
        { p: "Die beiden Frisuren werden fast entgegengesetzt fertiggestellt. Die Tabelle ist zugleich das, was Sie dem Kunden sagen, bevor er aufsteht." },
        {
          table: {
            head: ["Arbeitsschritt", "Seitenscheitel", "Crop"],
            rows: [
              ["Föhnen", "Zuerst den Ansatz, vom Scheitel zur anderen Seite, die Finger heben den Ansatz vorn an", "Mit den Fingern das Haar nach vorn schieben"],
              ["Produkt", "Pomade für einen glänzenden, ordentlichen Look; matte Paste für ein natürlicheres Finish", "Matte Paste. Feines Haar: vor dem Föhnen etwas Meersalzspray"],
              ["Finish", "Von hinten nach vorn einarbeiten, dann entlang des Scheitels kämmen", "Kneten, jede Strähne leicht drehen und nach vorn schieben. Kein Kamm"],
            ],
          },
        },
        { p: "Bei beiden Frisuren nehmen Sie nur wenig Produkt und verreiben es gleichmäßig zwischen den Handflächen, bevor es ins Haar kommt. Beim Seitenscheitel muss der Ansatz trocken sein, damit die Form hält, und ein letzter Stoß kalter Luft fixiert sie. Ein Crop sieht am besten aus, wenn er etwas natürlich wirkt, mit getrennten Strähnen." },
      ],
    },
    {
      id: "typische-fehler",
      title: "Typische Fehler beim Seitenscheitel und beim French Crop",
      blocks: [
        {
          table: {
            head: ["Was Sie sehen", "Ursache", "So vermeiden Sie es"],
            rows: [
              ["Das Haar legt sich nicht entlang des Scheitels", "Der Scheitel wurde gegen den natürlichen gelegt", "Zuerst den natürlichen Scheitel finden; möchte der Kunde die andere Seite, ihn auf mehr Föhnaufwand am Morgen hinweisen"],
              ["Der Scheitel hat keinen Halt", "Die Seiten auf der Scheitelseite zu hoch geschnitten", "Die Seiten auf der Scheitelseite tiefer halten"],
              ["Die Front ist zu kurz, um über den Scheitel zu fallen", "Gleich auf die geplante Länge geschnitten", "Etwas länger lassen und nach dem Föhnen korrigieren"],
              ["Kurze Haare stehen entlang des Scheitels ab", "Nah am Ansatz am Scheitel effiliert", "Point Cut nur in den Spitzen"],
              ["Der Pony beim Crop legt sich nicht", "Starker Wirbel vorn und zu kurz geschnittener Pony", "Den Pony etwas länger lassen, damit er genug Gewicht hat"],
              ["Kante zwischen Fade und Deckhaar beim Crop sichtbar", "Beim Crop fällt kein langes Haar darüber, das sie verdeckt", "Den Fade wirklich weich ins Deckhaar übergehen lassen"],
            ],
          },
        },
      ],
    },
    {
      id: "sicherheit",
      title: "Sicherheit: Hard Part, Pony schneiden und Föhn",
      blocks: [
        {
          ul: [
            "**Hard Part.** Nur wenn der Kunde ihn möchte und versteht, dass er sich nicht auf die andere Seite verlegen lässt und beim Nachwachsen eine Zeit lang stoppelig aussieht. Das Rasiermesser wird nur mit Einwegklingen benutzt, eine frische für jeden Kunden; gebrauchte Klingen kommen in den Abwurfbehälter für scharfe Gegenstände.",
            "**Pony schneiden.** Bitten Sie den Kunden, die Augen zu schließen, damit keine abgeschnittenen Haare hineinfallen. Die Schere bleibt immer unter Ihren Fingern: Ihre Finger liegen zwischen Scherenblatt und Stirnhaut.",
            "**Föhn.** Halten Sie den Föhn mit etwas Abstand zum Kopf und lassen Sie die Hitze nicht lange auf eine Stelle blasen.",
          ],
        },
        { note: "Werkzeuge werden nach jedem Kunden nach Herstellerangabe gereinigt und desinfiziert, wie in der Lektion [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu). Vorschriften zu Rasiermessern und zur Salonhygiene unterscheiden sich von Land zu Land; was für Sie gilt, erfahren Sie beim zuständigen Gesundheitsamt.", kind: "warn", title: "Die Regeln sind nicht überall gleich" },
      ],
    },
    {
      id: "kundenkartei",
      title: "Festhalten, neu buchen und Produkte empfehlen",
      blocks: [
        { p: "Bevor der Kunde geht, notieren Sie fünf Dinge: welche Frisur, auf welcher Seite der Scheitel liegt, wie die Seiten geschnitten wurden, wie lang das Deckhaar ist und welches Produkt. Der nächste Termin liegt meist bei etwa 3–5 Wochen." },
        { p: "In VaraaAi stehen diese Notizen in der [Kundenkartei](lesson:khach-hang). Kommt der Kunde wieder, schlagen Sie dasselbe Produkt wie beim letzten Mal vor; verkauft der Salon Paste oder Pomade, verwalten Sie sie unter [Produkte und Bestellungen](lesson:san-pham-don-hang). Bietet der Salon Schnitt mit Styling als eigene Leistung an, geben Sie ihr in der [Leistungsliste](lesson:dich-vu) eine eigene Dauer, lang genug für das Föhnen und dafür, dem Kunden zu zeigen, was er tun muss." },
      ],
    },
  ],
  howTo: {
    title: "Seitenscheitel und French Crop schneiden: die Schritte",
    id: "seitenscheitel-crop-schritte",
    after: "frisur-vereinbaren",
    lead: "Schritt 1 gilt für beide Frisuren. Die Schritte 2 bis 8 ergeben den Seitenscheitel, die Schritte 9 bis 12 den Crop.",
    supplies: [
      "Haarschneidemaschine, Aufsteckkämme und Trimmer, gereinigt und desinfiziert",
      "Schere und Stielkamm für den Scheitel",
      "Sprühflasche mit feinem Sprühnebel",
      "Föhn",
      "Pomade, matte Paste, Meersalzspray",
      "Rasiermesser mit frischer Einwegklinge und Abwurfbehälter, falls der Kunde einen Hard Part möchte",
      "Nackenpapier für den Einmalgebrauch, Umhang, Handspiegel",
    ],
    steps: [
      {
        name: "Am trockenen Haar beraten und die Frisur wählen",
        text: "Sehen Sie sich das Beispielfoto des Kunden an, sein Gesicht, die Dichte vorn und einen möglichen Wirbel am vorderen Haaransatz. Fragen Sie nach seinem Morgen, um zu erfahren, ob er föhnt. Legen Sie Seiten und Deckhaar fest, bevor Sie das Haar anfeuchten.",
      },
      {
        name: "Den natürlichen Scheitel finden",
        text: "Feuchten Sie das Haar gleichmäßig an und kämmen Sie alles nach hinten. Schieben Sie das Deckhaar mit der Handfläche sanft nach vorn: Wo sich das Haar teilt, liegt der natürliche Scheitel. Ziehen Sie ihn mit dem Stielkamm sauber nach. Möchte der Kunde den Scheitel auf der anderen Seite, sagen Sie ihm vorher, dass das Haar dann vielleicht nicht flach liegt und jeden Morgen sorgfältiger geföhnt werden muss.",
        image: { src: img("tim-duong-ngoi-tu-nhien-bang-long-ban-tay"), alt: "Ein Barbier legt die Handfläche auf das nasse, nach hinten gekämmte Haar eines Kunden und schiebt das Deckhaar sanft nach vorn", caption: "Nasses Haar, nach hinten gekämmt, dann sanft nach vorn geschoben, damit es sich von selbst teilt." },
      },
      {
        name: "Die Seiten schneiden: Taper oder Fade",
        text: "Schneiden Sie die Seiten wie vereinbart, wie in den Lektionen zum Herrenhaarschnitt und zum Fade. Ein Taper ist dezent und passt ins Büro; ein Fade wirkt jünger und schärfer. Auf der Scheitelseite gehen Sie mit den Seiten nicht zu hoch, damit der Scheitel noch Halt hat.",
      },
      {
        name: "Das Deckhaar nach vorn länger schneiden",
        text: "Nehmen Sie die erste Partie am Oberkopf, heben Sie sie an und schneiden Sie die vereinbarte Länge: Das ist die Leitsträhne. Während Sie sich allmählich zur Stirn vorarbeiten, ziehen Sie jede Partie vor dem Schneiden nach hinten zur Leitsträhne. Das Haar wird nach vorn länger, die Front am längsten. Kämmen Sie es zur Probe entlang des Scheitels hinüber und prüfen Sie, ob beide Stirnseiten ausgewogen wirken.",
        image: { src: img("cat-duong-chuan-phan-dinh-kieu-re-ngoi"), alt: "Ein Barbier hebt eine Partie aus dem Deckhaar eines Kunden an, hält sie zwischen Zeige- und Mittelfinger und schneidet mit der Schere über den Fingern", caption: "Jede Partie wird angehoben, zwischen zwei Fingern gehalten und darüber geschnitten." },
      },
      {
        name: "Point Cut und Deckhaar an die Seiten angleichen",
        text: "Nehmen Sie jede Partie, richten Sie die Scherenspitzen direkt in die Haarspitzen und schneiden Sie kleine Kerben, damit die Spitzen weich werden, ohne harte Linie. Bei feinem Haar sparsam, dichtes Haar verträgt tieferen Point Cut. Nicht nah am Ansatz entlang des Scheitels effilieren, sonst stehen die kurzen Haare ab. Dann gegenkontrollieren und das Deckhaar mit Schere über Kamm an die Seiten angleichen.",
      },
      {
        name: "Einen Hard Part rasieren, nur auf Wunsch",
        text: "Sagen Sie dem Kunden vorher, dass sich ein Hard Part nicht auf die andere Seite verlegen lässt und beim Nachwachsen eine Zeit lang stoppelig aussieht. Setzen Sie eine frische Einwegklinge ein. Spannen Sie die Haut, halten Sie die Klinge fast flach daran und rasieren Sie langsam eine dünne Linie entlang des Scheitels. Gehen Sie nicht zu weit ins Deckhaar.",
        image: { src: img("cao-duong-ngoi-cung-bang-dao-cao"), alt: "Ein Barbier spannt mit zwei Fingern die Haut an der Schläfe eines Kunden und setzt mit der anderen Hand ein Rasiermesser am Scheitel des Seitenscheitels an", caption: "Eine Hand spannt die Haut, die andere zieht eine dünne Linie entlang des Scheitels." },
      },
      {
        name: "In Richtung des Scheitels föhnen",
        text: "Föhnen Sie zuerst den Ansatz, in Richtung der Frisur: vom Scheitel zur anderen Seite. Heben Sie den Ansatz vorn mit den Fingern sanft an, für Volumen. Ist der Ansatz trocken, hält die Form, und ein letzter Stoß kalter Luft fixiert sie. Halten Sie den Föhn mit Abstand zum Kopf und nie lange auf eine Stelle.",
        image: { src: img("say-toc-nam-theo-huong-duong-ngoi"), alt: "Ein Barbier hält einen schwarzen Föhn über das Deckhaar eines Kunden, während seine andere Hand vorn den Ansatz anhebt", caption: "Die Hand hebt den Ansatz an, der Luftstrom folgt der Richtung, in der das Haar liegen soll." },
      },
      {
        name: "Produkt einarbeiten und entlang des Scheitels kämmen",
        text: "Wählen Sie Pomade für einen glänzenden, ordentlichen Look oder matte Paste für einen natürlicheren. Nehmen Sie wenig, verreiben Sie es gleichmäßig zwischen den Handflächen, arbeiten Sie es von hinten nach vorn ein und kämmen Sie entlang des Scheitels. Zeigen Sie dem Kunden, wie er es zu Hause wiederholt, und halten Sie ihm den Handspiegel hin.",
      },
      {
        name: "Crop: die Seiten als Fade schneiden",
        text: "Die Seiten beim Crop sind meist ein Low oder Mid Fade, geschnitten wie in der Lektion zum Fade. Lassen Sie den Fade wirklich weich ins Deckhaar übergehen, denn beim Crop fällt kein langes Haar darüber, das den Übergang verdeckt.",
      },
      {
        name: "Crop: kurzes, strukturiertes Deckhaar schneiden",
        text: "Heben Sie jede Partie an und schneiden Sie die vereinbarte Länge, gleichmäßig vom Oberkopf bis nach vorn. Dann arbeiten Sie mehr und tiefer mit Point Cut als beim Seitenscheitel, damit das Deckhaar Struktur mit getrennten Strähnen bekommt.",
      },
      {
        name: "Crop: die Ponylinie schneiden",
        text: "Kämmen Sie den Pony gerade nach vorn und bitten Sie den Kunden, die Augen zu schließen. Halten Sie ihn zwischen zwei Fingern und schneiden Sie eine kurze Linie in der vereinbarten Höhe, meist etwa in der Mitte der Stirn; die Schere bleibt unter Ihren Fingern und berührt die Haut nie. Schauen Sie gerade in den Spiegel, um zu prüfen, ob die Linie von links nach rechts gleichmäßig ist, und machen Sie sie dann mit leichtem Point Cut weicher, außer der Kunde wünscht eine ganz gerade Linie. Bei einem starken Wirbel vorn lassen Sie den Pony etwas länger.",
        image: { src: img("cat-duong-mai-french-crop-khach-nham-mat"), alt: "Ein blonder Kunde sitzt mit geschlossenen Augen, während der Barbier hinter ihm den Pony zwischen den Fingern hält und darunter quer schneidet", caption: "Augen geschlossen, und die Schere bleibt unter den Fingern." },
      },
      {
        name: "Crop: mit matter Paste stylen",
        text: "Sie können zuerst föhnen und das Haar dabei mit den Fingern nach vorn schieben; bei feinem Haar lässt etwas Meersalzspray vor dem Föhnen es dichter wirken. Ist das Haar trocken, nehmen Sie etwas matte Paste, verreiben sie gleichmäßig zwischen den Händen, kneten das Deckhaar, drehen jede Strähne leicht und schieben sie nach vorn. Nicht kämmen. Geben Sie dem Kunden die Paste, damit er es einmal selbst versucht, und halten Sie dann den Handspiegel hoch.",
        image: { src: img("vo-sap-li-len-toc-french-crop"), alt: "Ein Barbier steht hinter einem blonden Kunden und knetet und dreht mit den Fingerspitzen beider Hände die kurzen Strähnen im Deckhaar", caption: "Matte Paste wird mit den Fingerspitzen eingearbeitet, jede Strähne nach vorn geschoben." },
      },
    ],
  },
  faq: [
    {
      q: "Auf welche Seite gehört der Seitenscheitel?",
      a: "An den natürlichen Scheitel des jeweiligen Menschen. Haar anfeuchten, alles nach hinten kämmen und das Deckhaar dann mit der Handfläche sanft nach vorn schieben: Wo sich das Haar von selbst teilt, kommt der Scheitel hin. Die andere Seite ist möglich, aber das Haar liegt dann vielleicht nicht flach und muss jeden Morgen sorgfältiger geföhnt werden.",
    },
    {
      q: "Wie schneidet man einen Seitenscheitel, damit die Front länger ist als hinten?",
      a: "Setzen Sie die Leitsträhne am Oberkopf und ziehen Sie dann, während Sie sich zur Stirn vorarbeiten, jede Partie vor dem Schneiden nach hinten zur Leitsträhne. Durch dieses Verschieben wird das Haar nach vorn allmählich länger. Lassen Sie die Front etwas länger als geplant und korrigieren Sie nach dem Föhnen.",
    },
    {
      q: "Wie stylt man einen Seitenscheitel zu Hause?",
      a: "Zuerst den Ansatz föhnen, vom Scheitel zur anderen Seite, den Ansatz vorn mit den Fingern sanft anheben, dann mit etwas kalter Luft die Form fixieren. Wenig Pomade oder matte Paste gleichmäßig zwischen den Handflächen verreiben, von hinten nach vorn einarbeiten und entlang des Scheitels kämmen. Trocknet das Haar an der Luft, fällt die Front meist flach.",
    },
    {
      q: "Sollte man sich einen Hard Part rasieren lassen?",
      a: "Nur wenn Sie ihn wirklich möchten. Ein Hard Part wirkt scharf, lässt sich aber nicht auf die andere Seite verlegen und sieht beim Nachwachsen eine Zeit lang stoppelig aus. Der Barbier rasiert ihn mit einem Rasiermesser mit frischer Einwegklinge, als eine dünne Linie entlang des Scheitels.",
    },
    {
      q: "Wie hoch schneidet man den Pony beim French Crop?",
      a: "Die Höhe des Ponys wird mit dem Kunden vereinbart, meist etwa in der Mitte der Stirn. Wer vorn am Haaransatz einen starken Wirbel hat, sollte den Pony etwas länger lassen, damit er genug Gewicht hat, um sich zu legen. Beim Schneiden schließt der Kunde die Augen, und die Schere bleibt unter den Fingern des Barbiers.",
    },
    {
      q: "Mit welchem Produkt stylt man einen French Crop?",
      a: "Zum Crop passt matte Paste: wenig nehmen, gleichmäßig zwischen den Händen verreiben, das Deckhaar kneten, jede Strähne leicht drehen und nach vorn schieben, ohne Kamm. Feines Haar verträgt vor dem Föhnen etwas Meersalzspray, damit es dichter wirkt.",
    },
  ],
  related: ["cat-nam-tao-kieu-hieu-dung", "cat-nam-fade", "cat-nam-co-ban", "say-tao-kieu"],
};

export default article;

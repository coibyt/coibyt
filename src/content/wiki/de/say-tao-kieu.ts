import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/say-tao-kieu/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "foehnen-mit-rundbuerste-anleitung",
  lesson: "say-tao-kieu",
  category: "hair",
  title: "Föhnen mit Rundbürste: Anleitung in 10 Schritten für glattes, glänzendes langes Haar mit Volumen",
  metaTitle: "Föhnen mit Rundbürste: Anleitung in 10 Schritten",
  metaDescription:
    "Langes Haar mit Rundbürste föhnen für Volumen am Ansatz, Glanz und weiche Spitzen: Handtuch, Hitzeschutz, Vortrocknen, Partien ab dem Nacken und die Kaltstufe.",
  keyword: "Föhnen mit Rundbürste",
  keywords: [
    "Haare föhnen für Volumen",
    "Föhnfrisur Schritt für Schritt",
    "Ansatzvolumen föhnen",
    "Spitzen nach innen föhnen",
    "lange Haare zu Hause föhnen",
    "Haare in Rundbürste verheddert",
    "Föhnfrisur fällt zusammen",
  ],
  excerpt: "Zehn Schritte, um langes gestuftes Haar glatt und glänzend zu föhnen, mit weichem Ansatzvolumen und leicht geschwungenen Spitzen, dazu die Fehler, durch die eine Föhnfrisur nach einer Stunde zusammenfällt.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-toc-say-tao-kieu-ghe-khach-vua-tam"),
    alt: "Eine Friseurin föhnt mit geradem Rücken das lange blonde Haar einer Kundin mit Rundbürste und Föhn, die Kundin sitzt auf einem violetten Samtstuhl in einem Salon im Pariser Stil",
  },
  takeaways: [
    "Trocknen Sie das Haar mit den Händen auf etwa **siebzig bis achtzig Prozent** vor, bevor Sie zur Rundbürste greifen.",
    "Teilen Sie das Haar ab und beginnen Sie mit der Lage im **Nacken**, jede Partie nicht breiter als die Bürste.",
    "Die Föhndüse liegt parallel zur Bürste, **zeigt nach unten**, ein paar Zentimeter entfernt, und folgt der Bürste vom Ansatz zur Spitze.",
    "Lassen Sie jede fertige Partie auf der Bürste und drücken Sie ein paar Sekunden die **Kaltstufe**, bevor Sie die Bürste lösen.",
    "Für Volumen oben die Partie hoch anheben und den Ansatz zuerst föhnen. Ansatz und Nacken müssen ganz trocken sein, damit die Frisur hält.",
  ],
  intro: [
    "Föhnen mit Rundbürste, sodass das Haar Volumen hat und trotzdem glatt bleibt, hängt nicht an einer teuren Bürste oder einem starken Föhn. Es hängt an der Reihenfolge: zuerst den Großteil des Wassers mit den Händen herausföhnen, das Haar in dünne Lagen teilen, die Luft am Haar entlang nach unten führen und jede Partie auf der Bürste abkühlen lassen, bevor Sie sie lösen. Fehlt einer dieser vier Punkte, wird das Haar kraus oder fällt nach einer Stunde zusammen.",
    "Der Artikel folgt der Lektion „Blow-drying and styling: step-by-step practice“ aus dem Friseurkurs der VaraaAi Academy; das Video ist auf Englisch kommentiert. Geföhnt wird hier langes gestuftes Haar: glatt und glänzend, mit weichem Volumen am Ansatz und leicht geschwungenen Spitzen. Mit den zehn Schritten föhnen Sie den ganzen Kopf und können der Kundin zeigen, wie sie es zu Hause selbst macht. Den Grund hinter jeder Bewegung erklärt der Theorieartikel [Haare föhnen ohne Schaden](lesson:say-tao-kieu-hieu-dung).",
  ],
  sections: [
    {
      id: "vier-grundsaetze",
      title: "Vier Grundsätze für die ganze Föhnfrisur",
      blocks: [
        { p: "Die zehn Schritte unten ändern sich von Bereich zu Bereich am Kopf, aber diese vier Dinge bleiben vom Einschalten bis zum Ausschalten des Föhns gleich." },
        {
          table: {
            head: ["Grundsatz", "Warum"],
            rows: [
              ["Föhndüse am Haar entlang nach unten", "Luft nach unten lässt das Haar glänzen; Luft von den Spitzen nach oben macht es sofort kraus"],
              ["Der Föhn ist immer in Bewegung", "Zu lange an einer Stelle versengt er das Haar und verbrennt die Kopfhaut"],
              ["Dünne Partien, nicht breiter als die Bürste", "Zu dick, und außen ist es trocken, innen noch feucht"],
              ["Ganz trocken, dann abgekühlt", "Haar, das feucht oder heiß gelöst wird, fällt zusammen"],
            ],
          },
        },
        { note: "Verwenden Sie Hitzeschutz und Serum nach Produktanleitung und den Föhn so, wie der Hersteller es angibt. Die Lektion ist eine Lernhilfe, keine Berufszulassung.", kind: "info", title: "Bevor Sie beginnen" },
      ],
    },
    {
      id: "typische-fehler",
      title: "Kraus, Föhnfrisur fällt zusammen, Haar in der Bürste: Fehler und Abhilfe",
      blocks: [
        {
          table: {
            head: ["Was passiert", "Ursache", "Abhilfe"],
            rows: [
              ["Das Haar wird beim Föhnen kraus", "Föhndüse zeigt nach oben, von den Spitzen zum Ansatz", "Föhn so drehen, dass die Luft vom Ansatz zur Spitze strömt"],
              ["Versengtes Haar, die Kundin sagt, die Kopfhaut brennt", "Föhn zu lange an einer Stelle", "In Bewegung halten; an Ohren und Nacken mehr Abstand zur Haut"],
              ["Die Frisur fällt nach einer Stunde zusammen", "Partien zu dick, innen noch feucht", "Dünnere Partien nehmen; Ansatz und Nacken mit der Hand prüfen"],
              ["Die Partie entspannt sich, sobald die Bürste heraus ist", "Bürste gelöst, solange das Haar noch heiß war", "Ein paar Sekunden Kaltstufe, erst abgekühlt lösen"],
            ],
          },
        },
        { note: "Verheddert sich Haar in der Rundbürste, reißen Sie nicht daran: Reißen bricht das Haar und tut der Kundin weh. Schalten Sie den Föhn aus, drehen Sie die Bürste langsam zurück und entwirren Sie das Haar Stück für Stück. Zusätzliche Hitze auf Haar, das schon unter Spannung steht, schadet nur noch mehr.", kind: "warn", title: "Wenn sich Haar in der Rundbürste verheddert" },
      ],
    },
    {
      id: "an-die-kundin-anpassen",
      title: "An die Kundin anpassen: ganz glatt, mehr Volumen, ein Pony",
      blocks: [
        {
          ul: [
            "**Sie möchte es ganz glatt mit wenig Volumen.** Tauschen Sie die Rundbürste gegen eine Paddle Brush. Bürsten Sie vom Ansatz zur Spitze, der Föhn folgt über der Bürste, die Föhndüse zeigt weiterhin nach unten.",
            "**Sie möchte oben mehr Volumen.** Nach der Kaltstufe die Partie aufrollen, locker am Kopf feststecken, warten, bis sie ganz abgekühlt ist, dann den Clip lösen und sanft mit der Hand glätten.",
            "**Dichtes Haar.** Nehmen Sie Partien, die schmaler sind als die Bürste breit ist, damit die Luft überall durchkommt.",
            "**Gefärbtes, blondiertes oder feines Haar.** Es braucht Hitzeschutz umso mehr, und eine noch niedrigere Hitzestufe.",
          ],
        },
        { h3: "Ein Pony wird zuerst geföhnt" },
        { p: "Ein Pony trocknet sehr schnell. Hat die Kundin einen, föhnen Sie ihn deshalb ganz zuerst, gleich nach dem Handtuch. Föhndüse nach unten, nach links und dann nach rechts kämmen, wie im Artikel [Curtain Bangs schneiden](lesson:cat-mai)." },
        { img: { src: img("say-toc-mai-truoc-tien"), alt: "Eine Friseurin föhnt den Pony einer blonden Kundin mit einer kleinen Rundbürste, der schwarze Föhn zeigt von oben nach unten, die Kundin hat die Augen geschlossen", caption: "Der Pony wird geföhnt, bevor er von allein in eine ungewollte Richtung trocknet." } },
      ],
    },
    {
      id: "zu-hause-foehnen",
      title: "Lange Haare zu Hause föhnen: was Sie der Kundin zeigen",
      blocks: [
        { p: "Zu Hause hat die Kundin nicht die ganze Ausstattung des Salons. Zeigen Sie ihr deshalb, wie sie mit dem Föhn und der Bürste föhnt, die sie wirklich besitzt. Diese Punkte funktionieren mit jedem Föhn:" },
        {
          ol: [
            "Das Haar mit dem Handtuch ausdrücken, nicht rubbeln.",
            "Zuerst mit den Händen föhnen, bis das Haar nur noch leicht feucht ist, erst dann die Bürste nehmen.",
            "Die Föhndüse nach unten richten und den Föhn in Bewegung halten.",
            "Den Ansatz zuerst föhnen, weil er am langsamsten trocknet.",
            "Vollständig trocknen. Bleibt am Ansatz oder im Nacken Feuchtigkeit, fällt die Frisur zusammen.",
          ],
        },
        { img: { src: img("toc-dai-co-tang-sau-khi-say-tao-kieu"), alt: "Eine Frau mit langem gestuftem honigblondem Haar nach dem Föhnen, das Haar glatt und glänzend mit weichem Ansatzvolumen, die Partien ums Gesicht nach außen gedreht", caption: "Das Ziel: glatt, glänzend, weiches Volumen am Ansatz, das Haar ums Gesicht öffnet es." } },
        { p: "Das Haar in dieser Lektion ist lang und gestuft, und Stufen machen langes Haar leichter und beim Föhnen einfacher in Form zu bringen. Klagt eine Kundin, dass ihr langes Haar immer flach am Kopf liegt, lesen Sie [Stufenschnitt erklärt](lesson:cat-nu-tang-hieu-dung)." },
      ],
    },
    {
      id: "sicherheit-und-hygiene",
      title: "Sicherheit beim Föhn und Bürstenhygiene",
      blocks: [
        {
          ul: [
            "Prüfen Sie den Föhn vor dem Gebrauch: Föhndüse fest aufgesetzt, Filtersieb sauber, Kabel nicht geknickt oder rissig.",
            "Drücken Sie die Föhndüse nie auf die Kopfhaut. An Ohren und Nacken arbeiten Sie behutsam und halten den Föhn etwas weiter von der Haut weg.",
            "Schützen Sie das Ohr der Kundin mit der Hand, wenn Sie direkt daneben föhnen, und fragen Sie, ob es zu heiß ist.",
            "Sprühen Sie Hitzeschutz vom Gesicht der Kundin weg.",
            "Ist die Kundin gegangen, entfernen Sie die Haare aus den Bürsten, waschen und desinfizieren Sie sie nach Produktanleitung, wie im Artikel [Instrumente desinfizieren](lesson:ve-sinh-dung-cu) beschrieben. Ziehen Sie den Stecker des Föhns und lassen Sie ihn abkühlen, bevor Sie ihn wegräumen.",
          ],
        },
        { note: "Hygienevorschriften und die Regeln für die Berufsausübung unterscheiden sich von Land zu Land. Erkundigen Sie sich, was dort gilt, wo Sie arbeiten, etwa beim örtlichen Gesundheitsamt.", kind: "warn", title: "Regeln sind unterschiedlich" },
      ],
    },
    {
      id: "kundenkartei",
      title: "Aufschreiben, damit jede Kollegin so föhnt, wie die Kundin es mag",
      blocks: [
        { p: "Stammkundinnen möchten meist dieselbe Föhnfrisur wie beim letzten Mal, auch an einem Tag, an dem ihre gewohnte Friseurin frei hat. Notieren Sie in VaraaAi drei Dinge in den Notizen der [Kundenkartei](lesson:khach-hang): welche Bürste, welche Produkte und ob sie Volumen oder glatt mag. Kommen in den Salon auch Kundinnen nur zum Föhnen, [legen Sie eine Leistung an](lesson:dich-vu), etwa „Nur Föhnen“, mit eigener Dauer neben „Schnitt + Föhnen“, damit der [Terminkalender](lesson:lich-hen) die echte Zeit jeder Kundin abbildet." },
      ],
    },
  ],
  howTo: {
    title: "Föhnen mit Rundbürste für Volumen: die Schritte",
    id: "rundbuerste-schritte",
    after: "vier-grundsaetze",
    lead: "Zehn Schritte in der Reihenfolge des Videos, an frisch gewaschenem langem, gestuftem Haar.",
    supplies: [
      "Rundbürste, Paddle Brush und Clips, seit der letzten Kundin gereinigt",
      "Grobzinkiger Kamm zum Entwirren",
      "Föhn mit Föhndüse und Kaltstufe",
      "Ein sauberes Handtuch",
      "Hitzeschutz und etwas Haaröl oder Serum für die Spitzen",
    ],
    steps: [
      {
        name: "Bürsten, Föhn und Stuhl vorbereiten",
        text: "Rundbürste, Paddle Brush und Clips sind seit der letzten Kundin gereinigt. Prüfen Sie den Föhn: Föhndüse fest aufgesetzt, Filtersieb sauber, Kabel nicht geknickt oder rissig. Stellen Sie den Stuhl der Kundin so hoch, dass Ihre Ellbogen unter den Schultern bleiben, denn diese Haltung halten Sie während des ganzen Föhnens.",
      },
      {
        name: "Mit dem Handtuch ausdrücken und entwirren",
        text: "Wickeln Sie das Haar in ein Handtuch und drücken Sie es sanft vom Ansatz bis zu den Spitzen aus, ohne zu rubbeln. Entwirren Sie es mit einem grobzinkigen Kamm von den Spitzen her, die andere Hand hält das Haar darüber, damit Sie nicht an der Kopfhaut der Kundin ziehen.",
        image: { src: img("go-roi-toc-uot-tu-ngon-len"), alt: "Eine Friseurin hält das lange nasse Haar einer Kundin in der Mitte mit einer Hand und kämmt mit der anderen die Spitzen darunter aus", caption: "Die obere Hand hält das Haar, der Kamm arbeitet nur in den Spitzen darunter." },
      },
      {
        name: "Hitzeschutz auftragen",
        text: "Sprühen Sie gleichmäßig aus etwas Abstand über Längen und Spitzen, in der Menge, die die Produktanleitung angibt. Die Spitzen sind der empfindlichste Teil, lassen Sie sie nicht aus. Sprühen Sie vom Gesicht der Kundin weg und kämmen Sie danach noch einmal durch, damit sich das Produkt gleichmäßig verteilt.",
        image: { src: img("xit-bao-ve-nhiet-len-than-va-ngon-toc"), alt: "Eine Friseurin sprüht ein Produkt über Längen und Spitzen des langen feuchten Haares einer Kundin, die andere Hand hält einen Kamm unter der Partie" },
      },
      {
        name: "Mit den Händen vortrocknen",
        text: "Noch keine Bürste. Halten Sie den Föhn in einer Hand, Föhndüse nach unten, etwa eine Handbreit vom Haar entfernt. Mit der anderen Hand fahren Sie in den Ansatz, heben das Haar an und schütteln es locker. Föhnen Sie zuerst den Ansatz und halten Sie den Föhn in Bewegung, bis das Haar zu etwa siebzig bis achtzig Prozent trocken ist. Zur Kontrolle fahren Sie mit der Hand an den Ansatz im Nacken und hinter den Ohren: Fühlt er sich noch kühl und nass an, föhnen Sie weiter; leicht feucht, mit leichtem, lockerem Haar, reicht.",
        image: { src: img("say-so-toc-bang-tay-dau-may-chia-xuong"), alt: "Eine Friseurin föhnt das lange feuchte Haar einer Kundin ohne Bürste vor, eine Hand im Ansatz auf dem Oberkopf, die andere hält den nach unten gerichteten Föhn", caption: "Vortrocknen: nur Hand und Föhn, noch keine Bürste." },
      },
      {
        name: "Abteilen, die Lage im Nacken bleibt unten",
        text: "Stecken Sie das ganze obere Haar auf dem Kopf hoch und lassen Sie nur eine dünne Lage im Nacken unten, etwa so breit wie die Bürste. Ordentliche Partien trocknen schneller, und keine wird vergessen.",
        image: { src: img("chia-vung-de-lai-lop-toc-o-gay"), alt: "Das lange blonde Haar einer Kundin von hinten, das obere Haar ordentlich auf dem Kopf festgesteckt, die Friseurin hält eine Bürste an die dünne Lage im Nacken" },
      },
      {
        name: "Die untere Lage mit der Rundbürste föhnen",
        text: "Setzen Sie die Rundbürste nah am Ansatz unter eine Partie. Die Föhndüse liegt parallel zur Bürste, zeigt nach unten und bleibt ein paar Zentimeter entfernt. Ziehen Sie die Bürste mit gleichmäßigem Zug langsam bis in die Spitzen, der Föhn folgt ihr. Wiederholen Sie das ein paarmal, bis die Partie ganz trocken ist und glänzt. An den Spitzen drehen Sie die Bürste leicht nach innen, damit sie sich weich biegen.",
        image: { src: img("luoc-tron-sat-chan-toc-dau-thu-gio-chia-xuong"), alt: "Von hinten: Eine Friseurin setzt eine Rundbürste unter die Haarlage im Nacken der Kundin, ein schwarzer Föhn mit Düse zeigt knapp über der Bürste nach unten", caption: "Bürste nah am Ansatz, die Föhndüse parallel dazu und nach unten gerichtet." },
      },
      {
        name: "Vor dem Lösen der Bürste die Kaltstufe nutzen",
        text: "Halten Sie die fertige Partie, noch auf die Bürste gewickelt, still. Drücken Sie ein paar Sekunden die Kaltstufe und ziehen Sie die Bürste erst, wenn das Haar abgekühlt ist, sanft heraus. Lassen Sie die nächste Lage herunter und machen Sie es genauso, Lage für Lage nach oben zum Oberkopf.",
      },
      {
        name: "Seiten und Gesichtsumrahmung föhnen",
        text: "Föhnen Sie Partie für Partie nach hinten, vom Gesicht weg, die Spitzen nach außen gedreht. Für die gesichtsumrahmenden Partien setzen Sie die Rundbürste an die Innenseite der Partie, nah am Gesicht, ohne die Haut zu berühren, und drehen die Bürste beim Föhnen nach außen und hinten. Am Ohr arbeiten Sie behutsam und schützen das Ohr der Kundin mit der Hand. Sind beide Seiten fertig, vergleichen Sie sie im Spiegel: Volumen und Schwung der Spitzen müssen übereinstimmen.",
      },
      {
        name: "Volumen am Oberkopf aufbauen",
        text: "Nehmen Sie oben eine Partie und heben Sie sie hoch, fast senkrecht, die Rundbürste nah am Ansatz. Föhnen Sie zuerst den Ansatz, die Föhndüse weiterhin am Haar entlang nach unten, und ziehen Sie dann die Bürste in die Spitzen. Vor dem Lösen die Kaltstufe. Am Scheitel föhnen Sie ein paarmal nach links und nach rechts, damit der Ansatz nicht flach anliegt.",
      },
      {
        name: "Abschließen",
        text: "Fühlen Sie mit der Hand, dass das Haar ganz trocken ist, auch am Ansatz und im Nacken. Geben Sie eine sehr kleine Menge Haaröl oder Serum in die Spitzen, so wie die Produktanleitung es angibt. Lassen Sie die Kundin das Ergebnis von vorn und von beiden Seiten sehen, fragen Sie, ob sie etwas geändert haben möchte, und zeigen Sie ihr dann, wie sie es zu Hause selbst föhnt. Notieren Sie Bürste, Produkte und den gewünschten Look in ihrer Kundenkartei.",
      },
    ],
  },
  faq: [
    {
      q: "Wie föhnt man Ansatzvolumen, das hält?",
      a: "Heben Sie die Partie auf dem Oberkopf hoch an, setzen Sie die Rundbürste nah am Ansatz an und föhnen Sie zuerst den Ansatz, die Föhndüse weiterhin nach unten. Nutzen Sie dann die Kaltstufe, damit das Haar auf der Bürste abkühlt, bevor Sie sie lösen. Für mehr Volumen die Partie aufrollen, locker am Kopf feststecken und den Clip erst lösen, wenn sie ganz abgekühlt ist.",
    },
    {
      q: "Wie trocken sollte das Haar vor der Rundbürste sein?",
      a: "Etwa siebzig bis achtzig Prozent trocken. Mit den Händen vorzutrocknen geht schneller, und das Haar bekommt weniger Hitze ab, während leicht feuchtes Haar sich mit der Bürste noch formen lässt. Zur Probe fahren Sie mit der Hand an den Ansatz im Nacken und hinter den Ohren: Leicht feucht, mit leichtem, lockerem Haar, ist richtig.",
    },
    {
      q: "Warum fällt meine Föhnfrisur so schnell zusammen?",
      a: "Meist, weil das Haar innen nicht ganz trocken war, da die Partien zu dick waren, oder weil die Bürste gelöst wurde, solange das Haar noch heiß war. Nehmen Sie dünnere Partien, prüfen Sie Ansatz und Nacken auf Feuchtigkeit und geben Sie jeder Partie auf der Bürste ein paar Sekunden Kaltstufe.",
    },
    {
      q: "Wie föhnt man die Spitzen mit der Rundbürste nach innen?",
      a: "Ziehen Sie die Rundbürste vom Ansatz bis in die Spitzen, der Föhn folgt darüber, die Föhndüse zeigt nach unten. An den Spitzen drehen Sie die Bürste leicht nach innen, damit sie sich weich biegen, halten sie still und drücken die Kaltstufe, bevor Sie die Bürste herausziehen.",
    },
    {
      q: "Wie bekommt man verheddertes Haar aus der Rundbürste?",
      a: "Schalten Sie den Föhn aus, drehen Sie die Bürste langsam zurück und entwirren Sie das Haar Stück für Stück. Reißen Sie nicht daran, denn das bricht das Haar und tut weh. Geben Sie auch keine weitere Hitze dazu, denn Hitze auf Haar, das unter Spannung steht, schadet nur noch mehr.",
    },
    {
      q: "Worauf achte ich, wenn ich meine Haare zu Hause selbst föhne?",
      a: "Das Haar mit dem Handtuch ausdrücken, mit den Händen föhnen, bis es nur noch leicht feucht ist, erst dann die Bürste nehmen und die Föhndüse am Haar entlang nach unten richten. Halten Sie den Föhn nicht zu lange an einer Stelle und drücken Sie ihn nicht auf die Kopfhaut, und föhnen Sie den Ansatz vollständig trocken, damit die Frisur hält.",
    },
  ],
  related: ["say-tao-kieu-hieu-dung", "cat-nu-tang", "cat-mai", "cat-nu-bang"],
};

export default article;

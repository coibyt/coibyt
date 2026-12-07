import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/say-tao-kieu-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "haare-foehnen-ohne-schaden",
  lesson: "say-tao-kieu-hieu-dung",
  category: "hair",
  title: "Haare föhnen ohne Schaden: warum Haar glänzt, die Form hält und die Hitze übersteht",
  metaTitle: "Haare föhnen ohne Schaden: Glanz, Halt und sichere Hitze",
  metaDescription:
    "Föhnen erklärt: warum die Föhndüse nach unten zeigt, Vortrocknen, Rundbürste oder Paddle Brush, die Kaltstufe, Locken mit Diffusor und Hitze ohne Schaden.",
  keyword: "Haare föhnen ohne Schaden",
  keywords: [
    "schadet Föhnen den Haaren",
    "Haare nach dem Föhnen kraus",
    "Kaltstufe Föhn wofür",
    "Rundbürste oder Paddle Brush",
    "Hitzeschutz vor dem Föhnen",
    "Locken föhnen mit Diffusor",
    "Föhnfrisur hält nicht",
  ],
  excerpt: "Haar hält eine Form erst, wenn es ganz trocken und abgekühlt ist, und es glänzt, wenn die Luft am Haar entlang nach unten strömt. Diese zwei Tatsachen erklären fast alles, was eine Friseurin mit Bürste und Föhn tut.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-toc-say-toc-dai-bang-luoc-tron-va-may-say"),
    alt: "Eine Friseurin hebt mit einer Rundbürste eine Partie auf dem Oberkopf einer Kundin an und föhnt sie mit einem schwarzen Föhn, die blonde Kundin mit langem Haar lächelt in einem goldgerahmten Spiegel",
  },
  takeaways: [
    "Nasses Haar lässt sich leicht umformen. Die neue Form hält es erst, wenn es **ganz trocken und abgekühlt** ist; deshalb ist die Kaltstufe ein echter Arbeitsschritt.",
    "Die Föhndüse zeigt immer **am Haar entlang nach unten**. Luft, die nach oben bläst, hebt die Schuppenschicht an und macht das Haar kraus und stumpf.",
    "Mit den Händen auf etwa siebzig bis achtzig Prozent vortrocknen, bevor die Bürste ins Spiel kommt: Das geht schneller, und das Haar bekommt weniger Hitze ab.",
    "Die Paddle Brush ist für glattes, geschmeidiges Haar, die Rundbürste für Volumen, geschwungene Spitzen und Locken. Naturlocken, die bleiben sollen, brauchen einen Diffusor und keine Bürste.",
    "Die Föhndüse nie auf die Kopfhaut drücken, nie zu lange an einer Stelle halten und die Kundin fragen, ob es zu heiß ist.",
  ],
  intro: [
    "Haare föhnen ohne Schaden beginnt nicht mit der Rundbürste. Es beginnt mit zwei kurzen Tatsachen über das Haar selbst: Nasses Haar lässt sich leicht umformen und hält eine Form erst, wenn es trocken und abgekühlt ist, und die Oberfläche jedes Haares ist mit Schuppen bedeckt, die vom Ansatz zur Spitze liegen. Wer diese beiden Tatsachen verstanden hat, kann selbst beantworten, warum Haar nach dem Föhnen kraus wird, warum eine Frisur nach einer Stunde zusammenfällt und wie man föhnt, ohne dem Haar zu schaden.",
    "Dieser Artikel folgt der Lektion „Blow-drying: understand it for smooth, shiny hair without damage“ aus dem Friseurkurs der VaraaAi Academy; das Video ist auf Englisch kommentiert. Föhnen ist der letzte Schritt jeder Friseurleistung, und Kundinnen beurteilen oft den ganzen Besuch nach diesen letzten Minuten: Ein schöner Schnitt, kraus geföhnt, sieht für sie trotzdem nicht schön aus. Danach verstehen Sie den Grund hinter jeder Bewegung. Den Ablauf Schritt für Schritt an langem Haar finden Sie im Artikel [Föhnen mit Rundbürste](lesson:say-tao-kieu).",
  ],
  sections: [
    {
      id: "warum-foehnen-formt",
      title: "Warum Föhnen dem Haar eine Form gibt und warum die Frisur zusammenfällt",
      blocks: [
        { p: "Ist das Haar nass, lockert das Wasser kleine Bindungen im Inneren jedes Haares. In diesem Moment lässt sich das Haar leicht in die gewünschte Form biegen. Beim Trocknen und Abkühlen schließen sich diese Bindungen wieder und halten das Haar in seiner neuen Form." },
        { p: "Daraus folgen zwei Dinge, mit denen eine Friseurin jeden Tag arbeitet:" },
        {
          ul: [
            "**Das Haar muss ganz trocken und abgekühlt sein, damit die Frisur hält.** Bleibt am Ansatz oder im Nacken Feuchtigkeit zurück, fällt die Frisur zusammen.",
            "**Wird das Haar wieder nass oder trifft auf feuchte Luft, löst sich die Frisur nach und nach.** Das liegt in der Natur des Haares und ist kein Fehler derjenigen, die es geföhnt hat.",
          ],
        },
      ],
    },
    {
      id: "haare-nach-dem-foehnen-kraus",
      title: "Warum sind die Haare nach dem Föhnen kraus: Schuppenschicht und Luftrichtung",
      blocks: [
        { p: "Die Oberfläche jedes Haares hat eine Schuppenschicht aus übereinanderliegenden Schuppen wie Dachziegel, die vom Ansatz zur Spitze zeigen. Die Richtung der Luft entscheidet, wie diese Ziegel liegen." },
        {
          table: {
            head: ["Luftstrom", "Die Schuppenschicht", "Wie das Haar aussieht"],
            rows: [
              ["Am Haar entlang, vom Ansatz zur Spitze", "Liegt flach an", "Das Licht wird gleichmäßig reflektiert, das Haar glänzt"],
              ["Gegen das Haar, von der Spitze zum Ansatz", "Stellt sich auf", "Kraus und stumpf"],
            ],
          },
        },
        { p: "Deshalb zeigt die Föhndüse immer am Haar entlang nach unten, auch wenn Sie das Haar für Volumen anheben. Blasen Sie von den Spitzen nach oben, wird das Haar sofort kraus, obwohl ihm nichts fehlt." },
      ],
    },
    {
      id: "vor-der-buerste",
      title: "Vor der Bürste: Handtuch, Hitzeschutz und Vortrocknen",
      blocks: [
        { p: "Gutes Föhnen beginnt, bevor der Föhn eingeschaltet wird. Drücken Sie das Haar mit dem Handtuch sanft aus, ohne zu rubbeln. Entwirren Sie es von den Spitzen aufwärts. Tragen Sie dann Hitzeschutz auf, gleichmäßig in Längen und Spitzen gesprüht oder eingearbeitet, in der Menge und auf die Weise, die die Produktanleitung angibt." },
        { img: { src: img("tham-khan-ep-toc-uot-truoc-khi-say"), alt: "Eine Friseurin hinter einer Kundin drückt deren nasses Haar sanft in einem cremefarbenen Handtuch aus, während die Kundin aufrecht vor dem Spiegel sitzt", caption: "Das Handtuch vom Ansatz zur Spitze andrücken, ohne zu rubbeln." } },
        { note: "Hitzeschutz verringert Schäden, ersetzt aber keine gute Technik. Bei zu hoher Hitze oder einem Föhn, der zu lange an einer Stelle bleibt, rettet kein Produkt das Haar.", kind: "warn", title: "Ein Produkt ersetzt keine Technik" },
        { h3: "Zuerst mit den Händen vortrocknen" },
        { p: "Greifen Sie nicht sofort zur Rundbürste. Trocknen Sie das Haar mit den Händen vor, bis es zu etwa siebzig bis achtzig Prozent trocken ist, und teilen Sie es erst dann ab und arbeiten mit der Bürste. Vortrocknen geht viel schneller, und das Haar bekommt weniger Hitze ab. Eine Bürste durch tropfnasses Haar zu führen dauert lange und zieht stark am Haar." },
        { p: "Das Haar wird wie für einen Schnitt abgeteilt, mit Beginn im Nacken und von dort nach oben. Jede Partie ist nicht breiter als die Bürste und nicht zu dick, damit die Luft überall durchkommt." },
      ],
    },
    {
      id: "buersten-foehnduese-kaltstufe",
      title: "Rundbürste oder Paddle Brush, die Föhndüse und die Kaltstufe",
      blocks: [
        {
          table: {
            head: ["Werkzeug", "Wofür", "Worauf achten"],
            rows: [
              ["Breite Paddle Brush", "Glattes, geschmeidiges Haar, schnell, wenig Volumen", "Der Föhn bewegt sich über der Bürste, Föhndüse nach unten"],
              ["Große Rundbürste", "Volumen und weich geschwungene Spitzen", "Viele haben einen Metall- oder Keramikkern, der heiß wird; von der Kopfhaut fernhalten"],
              ["Kleine Rundbürste", "Stärker gelockte Spitzen", "Dieselbe Warnung zum heißen Kern"],
              ["Föhndüse (Aufsatz)", "Bündelt die Luft auf einen schmalen Streifen, wo die Bürste arbeitet", "Beim Stylen immer aufgesetzt"],
            ],
          },
        },
        { img: { src: img("say-toc-thang-bang-luoc-det"), alt: "Eine Friseurin bürstet eine lange Partie des blonden Haares einer Kundin mit einer breiten Paddle Brush gerade nach unten, der schwarze Föhn darüber zeigt nach unten", caption: "Eine Paddle Brush ergibt glattes, geschmeidiges Haar mit wenig Volumen." } },
        { p: "Die Föhndüse liegt parallel zur Bürste, zeigt am Haar entlang nach unten und bleibt ein paar Zentimeter von ihr entfernt. Der Föhn folgt der Bürste vom Ansatz zur Spitze. Die Bürste braucht genug Zug, damit das Haar glatt und glänzend wird, aber Sie ziehen am Haar, nicht am Kopf der Kundin." },
        { note: "Geht der Kopf der Kundin mit der Bürste mit, ziehen Sie zu stark. Lassen Sie nach und nehmen Sie kleinere Partien.", kind: "tip", title: "Ein Zeichen für zu viel Zug" },
        { h3: "Wofür die Kaltstufe am Föhn da ist" },
        { p: "Viele Friseurinnen überspringen diese Taste. Ist eine Partie mit heißer Luft getrocknet, lassen Sie sie auf der Bürste, drücken ein paar Sekunden die Kaltstufe, um sie abzukühlen, und lösen erst dann die Bürste. Haar hält die Form, in der es abgekühlt ist, länger. Lösen Sie die Bürste, solange das Haar noch heiß ist, entspannt sich die Partie leicht und fällt zusammen." },
        { img: { src: img("giu-lon-toc-tren-luoc-tron-bam-gio-mat"), alt: "Nahaufnahme einer blonden Partie, die nahe den Spitzen um eine große Rundbürste gewickelt ist, die Föhndüse eines schwarzen Föhns ist auf das Haar auf der Bürste gerichtet", caption: "Die Partie bleibt auf der Bürste, bis sie abgekühlt ist." } },
      ],
    },
    {
      id: "volumen-glatt-locken",
      title: "Volumen, glatt, Spitzen nach innen und lockiges Haar föhnen",
      blocks: [
        { p: "Dieselbe Rundbürste ergibt unterschiedliche Ergebnisse, je nachdem, wo Sie die Partie im Verhältnis zum Kopf halten." },
        {
          table: {
            head: ["Sie möchten", "Haar halten", "So föhnen"],
            rows: [
              ["Volumen am Ansatz", "Partie hoch anheben, gegen die Fallrichtung", "Zuerst den Ansatz, damit er aufgerichtet trocknet"],
              ["Glatt, eng am Kopf", "Partie nach unten, dicht am Kopf führen", "Vom Ansatz zur Spitze nach unten"],
              ["Spitzen nach innen, wie beim Bob", "Rundbürste unter die Partie", "An den Spitzen die Bürste nach innen drehen"],
            ],
          },
        },
        { img: { src: img("say-cup-duoi-toc-bob-bang-luoc-tron"), alt: "Eine Friseurin föhnt den kinnlangen blonden Bob einer Kundin mit einer großen Rundbürste und dreht die Spitzen sanft nach innen, der Föhn zeigt von oben nach unten", caption: "Spitzen nach innen: Die Bürste liegt unter der Partie und dreht an den Spitzen nach innen." } },
        { h3: "Naturlocken sind anders" },
        { p: "Möchte die Kundin ihre Locken behalten, verwenden Sie keine Bürste und kämmen das Haar beim Trocknen nicht, denn sonst lösen sich die Locken in Frizz auf. Nehmen Sie einen Diffusor, den großen runden Aufsatz mit vielen Stiften, bei schwachem Luftstrom und mittlerer Hitze. Heben Sie das Haar in die Schale des Diffusors, halten Sie ihn eine Weile still und gehen Sie dann weiter. Berühren Sie das Haar so wenig wie möglich, bis es ganz trocken ist." },
        { img: { src: img("toc-xoan-tu-nhien-giu-lon-sau-khi-say"), alt: "Eine Frau mit trockenen kastanienbraunen Korkenzieherlocken, die Friseurin hebt eine federnde Locke behutsam mit den Fingerspitzen an", caption: "Die Locken behalten ihre Form, wenn das Haar ohne Bürste trocknet." } },
      ],
    },
    {
      id: "schadet-foehnen",
      title: "Schadet Föhnen den Haaren? Hitze, Abstand und die Kopfhaut",
      blocks: [
        { p: "Hitze schadet dem Haar, wenn sie für dieses Haar zu hoch ist oder an einer Stelle verweilt. Beides liegt in der Hand derjenigen, die den Föhn hält." },
        {
          ul: [
            "**Feines, empfindliches, gefärbtes oder blondiertes Haar:** mäßige Hitze.",
            "**Dickes, kräftiges Haar:** verträgt mehr Hitze, aber der Föhn bleibt ständig in Bewegung.",
            "**Jedes Haar:** die Föhndüse nie auf die Kopfhaut drücken, nie zu lange an einer Stelle halten.",
          ],
        },
        { note: "Kopfhaut, Ohren und Nacken verbrennen leicht. Fragen Sie die Kundin zwischendurch, ob es zu heiß ist, und verwenden Sie die Hitzestufen des Föhns so, wie der Hersteller es angibt. Was zu tun ist, wenn sich eine Kundin doch verbrennt, beschreibt der Artikel [Erste Hilfe im Kosmetikstudio](lesson:xu-ly-su-co).", kind: "warn", title: "Verbrennungen der Kopfhaut kommen vor" },
        { p: "Was dieser Artikel beschreibt, ist verbreitete Berufserfahrung zum Üben. Jedes Land und jede Schule hat ihre eigene Arbeitsweise, und die Lektion ist eine Lernhilfe, keine Berufszulassung." },
      ],
    },
    {
      id: "haltung-hygiene-notizen",
      title: "Die Haltung der Friseurin, Bürstenhygiene und Kundennotizen",
      blocks: [
        { p: "Ein Tag, an dem Sie viele Kundinnen föhnen, belastet Schultern und Handgelenke stark. Stellen Sie den Stuhl der Kundin so hoch, dass Ihre Ellbogen unter den Schultern bleiben. Stehen Sie mit geradem Rücken, die Füße leicht auseinander, die Handgelenke gerade. Wechseln Sie die Hand, wenn es geht, und wählen Sie einen leichten Föhn." },
        { p: "Entfernen Sie nach jeder Kundin alle Haare aus den Bürsten, waschen Sie die Bürsten und desinfizieren Sie sie nach Produktanleitung, wie im Artikel [Instrumente desinfizieren](lesson:ve-sinh-dung-cu) beschrieben; die Hygienevorschriften unterscheiden sich von Land zu Land, im Zweifel fragen Sie beim örtlichen Gesundheitsamt nach. Auch das Filtersieb hinten am Föhn muss regelmäßig gereinigt werden: Ist es mit Staub und Haaren zugesetzt, wird der Föhn heißer, verliert Luftstrom und verschleißt schneller." },
        { img: { src: img("go-toc-khoi-luoc-tron-sau-moi-khach"), alt: "Zwei Hände in schwarzen Handschuhen ziehen mit dem Stiel eines Kamms Haare aus einer Rundbürste auf einer Steinablage, daneben liegen eine Paddle Brush und eine Sprühflasche auf einem Handtuch" } },
        { p: "Föhnen ist eine Leistung, die ihre eigene Zeit braucht. [Legen Sie in VaraaAi getrennte Dauern fest](lesson:dich-vu), etwa für „Schnitt + Föhnen“ und „Nur Föhnen“, damit der [Terminkalender](lesson:lich-hen) nicht gequetscht wird. Notieren Sie in den Notizen der [Kundenkartei](lesson:khach-hang) die Bürste, die Produkte und den Look, den die Kundin mag, voluminös oder glatt, damit die nächste Kollegin es weiß." },
      ],
    },
  ],
  faq: [
    {
      q: "Wie föhnt man Haare ohne Schaden?",
      a: "Das Haar mit dem Handtuch ausdrücken, entwirren, Hitzeschutz nach Anleitung auftragen und mit den Händen auf etwa siebzig bis achtzig Prozent vortrocknen, bevor die Bürste kommt. Die Föhndüse zeigt am Haar entlang nach unten und bleibt in Bewegung, feines oder gefärbtes Haar bekommt mäßige Hitze, und jede Partie wird mit der Kaltstufe abgekühlt, bevor Sie die Bürste lösen.",
    },
    {
      q: "Warum sind meine Haare nach dem Föhnen kraus?",
      a: "Meist, weil die Luft von den Spitzen zum Ansatz nach oben geblasen hat. Die Schuppenschicht liegt wie Dachziegel vom Ansatz zur Spitze, und Luft in der falschen Richtung stellt sie auf, sodass das Haar kraus und stumpf wirkt. Richten Sie die Föhndüse am Haar entlang nach unten. Bei lockigem Haar macht auch Bürsten während des Trocknens die Locken kraus.",
    },
    {
      q: "Wofür ist die Kaltstufe am Föhn?",
      a: "Sie kühlt die gerade getrocknete Partie ab, solange sie noch auf der Bürste liegt. Haar hält seine Form, wenn es trocken und abgekühlt ist, deshalb hält die Frisur mit ein paar Sekunden kalter Luft vor dem Lösen der Bürste länger. Lösen Sie die Bürste, solange das Haar heiß ist, entspannt sich die Partie leicht und fällt zusammen.",
    },
    {
      q: "Schadet Föhnen den Haaren?",
      a: "Es kann schaden, wenn die Hitze zu hoch ist oder der Föhn zu lange an einer Stelle bleibt. Feines, empfindliches, gefärbtes oder blondiertes Haar sollte mäßige Hitze bekommen; dickes Haar verträgt mehr, aber der Föhn muss in Bewegung bleiben. Hitzeschutz verringert Schäden, ersetzt aber keine gute Technik.",
    },
    {
      q: "Rundbürste oder Paddle Brush: was ist besser?",
      a: "Die breite Paddle Brush ist für glattes, geschmeidiges Haar, schnell und mit wenig Volumen. Die Rundbürste ist für Volumen, geschwungene Spitzen oder Locken: Eine große ergibt einen weichen Schwung, eine kleine mehr Locke. Rundbürsten mit Metall- oder Keramikkern werden heiß, halten Sie sie deshalb von der Kopfhaut fern.",
    },
    {
      q: "Wie föhnt man Naturlocken, ohne dass sie verloren gehen?",
      a: "Mit einem Diffusor bei schwachem Luftstrom und mittlerer Hitze. Heben Sie das Haar in die Schale des Diffusors, halten Sie ihn eine Weile still und gehen Sie dann weiter. Berühren Sie das Haar so wenig wie möglich und bürsten Sie es nicht, bis es ganz trocken ist.",
    },
  ],
  related: ["say-tao-kieu", "cat-nu-tang-hieu-dung", "cat-mai-hieu-dung", "ve-sinh-dung-cu"],
};

export default article;

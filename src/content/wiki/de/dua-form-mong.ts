import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dua-form-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "naegel-richtig-feilen-anleitung",
  lesson: "dua-form-mong",
  category: "nail",
  title: "Nägel feilen: Anleitung in 10 Schritten für 7 Formen, von Eckig bis Stiletto",
  metaTitle: "Nägel feilen: Anleitung in 10 Schritten für 7 Nagelformen",
  metaDescription:
    "Nägel richtig feilen Schritt für Schritt: erst die Länge, dann Mittellinie und Stresspunkte, Feilwege für Eckig, Rund, Oval, Mandel, Coffin und Stiletto.",
  keyword: "Nägel feilen",
  keywords: ["Nägel richtig feilen", "Nägel feilen in eine Richtung", "Squoval feilen", "Mandelform feilen", "Nägel oval feilen", "Nägel gleichmäßig feilen", "Nägel feilen zu Hause"],
  excerpt: "Der komplette Ablauf beim Formen der Nägel: Länge vor Form, der Feilweg für sieben Formen und die Kontrollen, mit denen alle zehn Nägel gleich werden.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-dua-form-mong-cho-khach-tai-salon"),
    alt: "Eine Nageldesignerin mit kastanienbraunem Haar, cremefarbenem Oberteil und schwarzen Handschuhen feilt die Nägel einer blonden Kundin in einem Studio im Pariser Stil mit Kronleuchter",
  },
  takeaways: [
    "**Erst die Länge, dann die Form:** Alle zehn Nägel sind gleich lang, bevor das Formen beginnt.",
    "Jede Form beginnt an den beiden Stresspunkten und der Mittellinie: Die Seitenlinien laufen gerade nach vorn, die Spitze sitzt auf der Mittellinie.",
    "Naturnägel bekommen eine **feine Feile, in eine Richtung geführt**, mit leichter Hand. Gröbere Feilen sind nur für die Modellage.",
    "Halten Sie den Finger der Kundin gerade und den Feilwinkel auf beiden Seiten gleich, sonst wird der Nagel schief, ohne dass Sie es merken.",
    "Prüfen Sie jeden Nagel von oben und von der Spitze her, vergleichen Sie dann alle zehn und sehen Sie sie aus Sicht der Kundin an.",
  ],
  intro: [
    "Wer Nägel feilen lernt, fängt nicht mit der Form an, sondern mit der Länge: Erst sind alle zehn Nägel gleich lang, dann folgen die schrägen Feilstriche und die abgerundeten Ecken. Einsteigerinnen machen es oft umgekehrt und haben am Ende zehn Nägel in zehn leicht unterschiedlichen Formen.",
    "Dieser Artikel folgt der Lektion „Shaping nails: step by step“ aus dem Nagelkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sie gehen zehn Schritte durch, darunter den Feilweg für sieben Formen: Eckig, Squoval, Rund, Oval, Mandel, Coffin und Stiletto. Sehen Sie sich im Video unten an, wie die Feile gehalten wird, und nehmen Sie sich die Schritte dann beim Üben einzeln vor.",
  ],
  sections: [
    {
      id: "drei-grundregeln",
      title: "Drei Grundregeln, die beim Formen der Nägel immer gelten",
      blocks: [
        { p: "Egal welche Form, ob Naturnagel oder Modellage: Drei Dinge bleiben vom ersten bis zum zehnten Nagel gleich." },
        {
          ol: [
            "**Alle zehn Nägel gleich lang.** Nur gleich lange Nägel lassen sich in dieselbe Form feilen.",
            "**Die Spitze auf der Mittellinie.** Ihr Blick bleibt beim Feilen auf der Mittellinie des Nagels.",
            "**Nicht tief in die Seitenecken feilen.** Die Form entsteht an der Spitze; die Seitenlinien laufen weiterhin gerade von den Stresspunkten nach vorn.",
          ],
        },
        { p: "Wenn Sie noch nicht sicher sind, welche Form zur Hand und zu den Naturnägeln einer Kundin passt, lesen Sie zuerst den Theorieartikel [Nagelformen im Überblick](lesson:dua-form-mong-hieu-dung). In diesem hier geht es um die Hand, die die Feile führt." },
      ],
    },
    {
      id: "merkpunkte-nagelformen",
      title: "Was Sie sich für jede Nagelform merken sollten",
      blocks: [
        { p: "Die Feilwege stehen in den Schritten oben. Die Tabelle fasst die kurzen Merkpunkte zusammen, die Sie im Kopf haben sollten, bevor Sie an Kundinnen arbeiten." },
        {
          table: {
            head: ["Form", "Merken", "Gemacht auf"],
            rows: [
              ["Eckig", "Am schönsten auf kurzen bis mittellangen Nägeln; je länger der Nagel, desto leichter brechen die Ecken", "Naturnagel oder Modellage"],
              ["Squoval", "Beide Ecken gleich stark abgerundet", "Naturnagel oder Modellage"],
              ["Rund", "Ein gleichmäßiger Bogen an der Spitze ohne gerades Stück; passt zu Männern und zu Menschen, die viel mit den Händen arbeiten", "Kurze Naturnägel"],
              ["Oval", "Runde Spitze genau auf der Mittellinie; zu tief eingefeilte Seiten machen daraus Mandel", "Etwas längere Nägel"],
              ["Mandel", "Kurz bis mittellang auf dem Naturnagel am schönsten und haltbarsten", "Kräftige Naturnägel oder Modellage"],
              ["Coffin", "Beide schrägen Seiten gleich lang, kleines gerades Ende in der Mitte", "Braucht Länge, meist Modellage"],
              ["Stiletto", "Scharfe Spitze genau in der Mitte", "Nur Modellage oder sehr kräftige Naturnägel"],
            ],
          },
        },
        { note: "Auf einer Modellage arbeiten Sie mit einer gröberen Feile und nahe am Naturnagel vorsichtig. Wie Sie einen langen Nagel aufbauen, der sich zu Coffin oder Stiletto feilen lässt, zeigt der Artikel [Nagelverlängerung mit Schablone](lesson:noi-mong-form).", kind: "info", title: "Modellage feilen" },
      ],
    },
    {
      id: "fehler-beim-feilen",
      title: "Typische Fehler beim Nägelfeilen und wie Sie sie beheben",
      blocks: [
        { p: "Ein schiefer Nagel liegt selten an der Feile. Meist kommt er von der Haltung des Fingers der Kundin oder davon, dass die Nageldesignerin zwischen linker und rechter Seite den Winkel wechselt." },
        { img: { src: img("loi-mui-mong-lech-khoi-duong-giua"), alt: "Nahaufnahme eines milchig rosa Nagels, ungleich gefeilt: eine Seite gerade abgetragen, die andere noch voll, die Spitze deutlich neben der Mittellinie", caption: "Beispiel für den Fehler: Eine Seite wurde stärker gefeilt als die andere, die Spitze ist von der Mittellinie gerutscht." } },
        {
          table: {
            head: ["Was Sie sehen", "Häufige Ursache", "Abhilfe"],
            rows: [
              ["Nagel neigt sich zur Seite", "Der Finger der Kundin liegt schräg, die Feile kippt mit", "Finger gerade halten, Blick auf der Mittellinie"],
              ["Seiten ungleich", "Unterschiedlicher Feilwinkel links und rechts", "Einen Winkel halten; nach einer Seite von oben prüfen, dann die andere feilen"],
              ["Zehn Nägel, verschiedene Formen", "Formen begonnen, bevor die Längen gleich waren", "Zurück zur Länge, dann die Form korrigieren"],
              ["Spitze spaltet sich in Schichten", "Hin und her gesägt oder zu grobe Feile auf dem Naturnagel", "In eine Richtung mit feiner Feile feilen"],
              ["Aus Oval wird Mandel", "Seiten zu tief eingefeilt", "Früher aufhören; die Spitze als schmales Ende eines Eis vorstellen"],
              ["Nagel schwach, bricht an den Seiten", "Tief in die Seitenecken gefeilt", "Seitenlinien gerade von den Stresspunkten laufen lassen"],
            ],
          },
        },
        { note: "Machen Sie denselben Schritt an allen fünf Fingern, bevor Sie zum nächsten übergehen: erst die linke Seite aller fünf Nägel, dann die rechte Seite aller fünf, erst danach die Spitzen. So behält Ihre Hand einen Feilwinkel, und die Nägel werden gleichmäßiger.", kind: "tip", title: "Ein Trick, den viele Nageldesignerinnen nutzen" },
      ],
    },
    {
      id: "hygiene-sicherheit",
      title: "Hygiene der Arbeitsmittel und wann Sie nicht feilen",
      blocks: [
        { p: "Das Formen ist eine sanfte Leistung, und trotzdem berühren Ihre Arbeitsmittel Nägel und Haut der Kundin. Bei der Hygiene gibt es keine Abstriche." },
        {
          ul: [
            "Gemeinsam genutzte Instrumente wie die Nagelzange werden nach jeder Kundin gereinigt und desinfiziert, wie im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu) beschrieben.",
            "Einwegfeilen und Buffer sind für jede Kundin neu.",
            "Staub von der Modellage wird abgesaugt, nie weggepustet.",
            "Nägel mit Anzeichen einer Erkrankung oder gerötete, geschwollene Haut rund um den Nagel bedeuten: keine Behandlung. Die Anzeichen erklärt der Artikel [Kontraindikationen bei der Kosmetikbehandlung](lesson:khi-nao-khong-lam).",
          ],
        },
        { note: "Dieser Artikel ist eine Schulungshilfe und ersetzt keine Ausbildung oder Zulassung. Die Vorschriften zu Hygiene und Nagelarbeiten unterscheiden sich von Land zu Land; in Deutschland, Österreich und der Schweiz fragen Sie beim zuständigen Gesundheitsamt oder nach den Regeln Ihres Landes beziehungsweise Kantons.", kind: "warn", title: "Regeln sind nicht überall gleich" },
      ],
    },
    {
      id: "nachsorge-kundenkartei",
      title: "Rat bei einem eingerissenen Nagel und die gewählte Form notieren",
      blocks: [
        { img: { src: img("nho-dau-duong-sau-khi-dua-mong"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen gibt mit einer Pipette goldenes Nagelöl auf die Haut am Nagelansatz einer Kundin, deren Hand auf einem Kissen liegt" } },
        { p: "Der Rat, bevor die Kundin geht, ist kurz: Reißt ein Nagel ein oder bleibt er hängen, nicht daran knabbern und nichts abreißen. Mit einer feinen Feile leicht in eine Richtung nachfeilen oder ins Studio kommen." },
        { p: "Zum Schluss notieren Sie Form und Länge, die sie gewählt hat. In VaraaAi tragen Sie das direkt nach dem Termin in die [Kundennotizen](lesson:khach-hang) ein, damit niemand noch einmal fragen muss und die Kollegin beim nächsten Mal dieselben Nägel feilt. Möchte die Kundin ihre Form gleichmäßig halten, buchen Sie den nächsten Besuch gleich im [Terminkalender](lesson:lich-hen), bevor sie den Tisch verlässt." },
      ],
    },
  ],
  howTo: {
    title: "Nägel feilen Schritt für Schritt, Form für Form",
    id: "naegel-feilen-schritte",
    after: "drei-grundregeln",
    lead: "Zehn Schritte in der Reihenfolge des Videos. Die ersten vier sind bei jeder Form gleich, die mittleren vier zeigen den Feilweg jeder Form, die letzten beiden sind Kontrolle und Abschluss.",
    supplies: [
      "Nagelzange, gereinigt und desinfiziert",
      "Feine Feile für Naturnägel, meist 180er Körnung oder höher",
      "Gröbere Feile, wenn Sie an Modellagen arbeiten",
      "Feiner Buffer",
      "Weicher Staubpinsel, beim Feilen von Modellagen eine Absaugung",
      "Nagelöl",
      "Bilder der Nagelformen, aus denen die Kundin wählen kann",
    ],
    steps: [
      {
        name: "Nägel prüfen und die Form absprechen",
        text: "Waschen und desinfizieren Sie Ihre Hände und die der Kundin und sehen Sie sich Nägel und umgebende Haut genau an. Fragen Sie nach Wunschform und Länge und zeigen Sie Bilder der Formen. Sagen Sie ehrlich, welche Form zu ihren Nägeln passt, bevor Sie anfangen, denn ein gefeilter Nagel wächst nicht auf der Stelle nach.",
      },
      {
        name: "Alle zehn Nägel auf eine Länge bringen",
        text: "Viel zu lange Nägel kürzen Sie mit der Nagelzange, Stück für Stück, und lassen etwas Länge zum Feilen stehen. Ein nur wenig zu langer Nagel wird gerade quer gekürzt. Ist ein Nagel kurz abgebrochen, richtet sich die Gesamtlänge nach dem kürzesten Nagel, oder dieser Nagel bekommt eine eigene Verlängerung.",
        image: { src: img("cat-bot-do-dai-mong-truoc-khi-dua"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen kürzt mit der Nagelzange die Spitze des Zeigefingernagels einer Kundin, deren Hand auf einem cremefarbenen Kissen liegt", caption: "Stück für Stück kürzen und etwas Länge zum Feilen lassen. Geformt wird erst, wenn alle zehn Nägel gleich lang sind." },
      },
      {
        name: "Mittellinie und die beiden Stresspunkte finden",
        text: "Sehen Sie sich den Nagel von oben an, dann von der Spitze her. Suchen Sie die Mittellinie und dann die beiden Stresspunkte, an denen sich der Nagel an jeder Seite vom Nagelbett löst. Hier beginnt jede Form: Die Seitenlinien laufen gerade von den Stresspunkten nach vorn, die Spitze sitzt auf der Mittellinie.",
      },
      {
        name: "Feile locker halten und in eine Richtung feilen",
        text: "Halten Sie die Feile leicht schräg unter die freie Nagelkante. Auf Naturnägeln arbeiten Sie mit einer feinen Feile in eine Richtung, von der Seite zur Mitte; nicht hin und her sägen, denn der Nagel erwärmt sich und die Spitze spaltet sich in Schichten. Der Finger der Kundin liegt gerade: Kippt er, kippt die Feile mit, und der Nagel wird schief.",
        image: { src: img("dua-mong-mot-chieu-duoi-dau-mong"), alt: "Eine Nageldesignerin hält eine Feile leicht schräg unter die Spitze des Zeigefingernagels einer Kundin, auf ihrem schwarzen Handschuh liegt etwas feiner weißer Staub" },
      },
      {
        name: "Eckig und Squoval feilen",
        text: "Eckig: Halten Sie die Feile im rechten Winkel zum Finger, feilen Sie die Spitze gerade quer und dann die Seitenlinien gerade und parallel. Gleiten Sie leicht über die Ecken, nur um ihnen die Schärfe zu nehmen, damit sie nicht hängen bleiben. Für Squoval machen Sie zuerst genau dasselbe und runden dann beide Ecken mit ein paar kurzen Strichen im Bogen etwas stärker ab.",
        image: { src: img("dua-mong-vuong-bo-goc"), alt: "Nahaufnahme von oben auf einen milchig rosa Squoval-Nagel, die Spitze gerade, beide Ecken sanft abgerundet", caption: "Squoval: Die Spitze bleibt gerade, beide Ecken sind gleich stark abgerundet." },
      },
      {
        name: "Rund und Oval feilen",
        text: "Rund ist für kurze Nägel: Feilen Sie von einer Seite entlang der Rundung der Fingerkuppe bis zur Mitte, dann die andere Seite genauso. Oval braucht etwas mehr Länge: Beide Seiten biegen sich gleichmäßig nach innen und treffen sich in einer runden Spitze genau auf der Mittellinie. Feilen Sie die Seiten nicht zu tief ein, sonst wird aus dem Oval eine Mandel.",
        image: { src: img("dua-mong-o-van-dau-tron"), alt: "Nahaufnahme eines milchig rosa ovalen Nagels am Finger einer Kundin, beide Seiten gleichmäßig gebogen zu einer breiten, eiförmigen runden Spitze" },
      },
      {
        name: "Mandelform feilen",
        text: "Lassen Sie die Seitenlinien von den Stresspunkten gerade laufen und feilen Sie dann von jeder Seite schräg zur Mitte, bis der Nagel in einer weichen, runden Spitze zusammenläuft. Beenden Sie eine Seite und sehen Sie von oben noch einmal hin, bevor Sie die andere feilen, damit beide gleich werden. Auf kräftigen Naturnägeln ist eine kurze bis mittellange Mandel am schönsten und am haltbarsten.",
        image: { src: img("dua-mong-hanh-nhan-mui-tron-mem"), alt: "Nahaufnahme eines milchig rosa Nagels in Mandelform, beide Seiten laufen zu einer weichen, runden Spitze in der Mitte des Fingers zusammen", caption: "Mandel: eine weiche, runde Spitze genau auf der Mittellinie." },
      },
      {
        name: "Coffin und Stiletto feilen",
        text: "Coffin: Beide Seiten wie bei Mandel schräg feilen, aber früher aufhören, dann die Feile im rechten Winkel halten und die Spitze gerade quer feilen, sodass ein kleines gerades Ende in der Mitte bleibt. Stiletto: Beide Seiten noch steiler schräg feilen, bis zu einer scharfen Spitze genau in der Mitte. Coffin braucht Länge und wird meist modelliert; Stiletto nur auf Modellage oder sehr kräftigen Naturnägeln.",
        image: { src: img("dua-mong-coffin-dau-bang"), alt: "Nahaufnahme eines langen milchig rosa Coffin-Nagels, die Seiten laufen schräg zu, die Spitze ist zu einer kleinen geraden Kante gefeilt" },
      },
      {
        name: "Jeden Nagel auf Symmetrie prüfen",
        text: "Prüfen Sie von oben, ob die Spitze mittig sitzt und beide Seiten gleich sind. Drehen Sie den Finger und sehen Sie von der Spitze her, ob die Seitenwände ausgeglichen sind. Legen Sie beide Hände nebeneinander und vergleichen Sie alle zehn Nägel, dann drehen Sie die Hand der Kundin und sehen sie so an, wie sie selbst sie sehen wird. Was abweicht, korrigieren Sie sofort mit ein paar leichten Strichen.",
      },
      {
        name: "Kante glätten, Staub entfernen, Öl auftragen",
        text: "Führen Sie einen feinen Buffer ganz leicht unter der Kante der Spitze entlang, um feinste Fasern zu entfernen. Bürsten Sie den Staub mit einem weichen Pinsel ab; Staub von Modellagen wird abgesaugt, nicht gepustet. Zum Schluss einen Tropfen Nagelöl auf die Haut rund um die Nägel geben und sanft einmassieren.",
        image: { src: img("mai-min-mep-dau-mong-bang-phao"), alt: "Eine Nageldesignerin drückt einen weißen Buffer an die Kante des Zeigefingernagels einer Kundin, um sie zu glätten, die Hand liegt auf einem cremefarbenen Kissen" },
      },
    ],
  },
  faq: [
    {
      q: "Nägel in eine Richtung feilen oder hin und her?",
      a: "Auf Naturnägeln feilen Sie in eine Richtung, von der Seite zur Mitte, mit einer feinen Feile und leichter Hand. Hin- und Hersägen erhitzt den Nagel, und die Spitze spaltet sich in Schichten.",
    },
    {
      q: "Erst schneiden oder erst feilen?",
      a: "Erst die Länge, dann die Form. Viel zu lange Nägel kürzen Sie Stück für Stück mit der Nagelzange und lassen etwas Länge zum Feilen stehen; leicht zu lange Nägel feilen Sie gerade quer. Mit dem Formen beginnen Sie erst, wenn alle zehn Nägel gleich lang sind.",
    },
    {
      q: "Welche Körnung braucht eine Feile für Naturnägel?",
      a: "Je höher die Zahl auf der Feile, desto feiner ist sie. Für Naturnägel nehmen Sie eine feine Feile, meist 180er Körnung oder höher. Gröbere Feilen sind für Modellagen aus hartem Gel oder Acryl gedacht.",
    },
    {
      q: "Wie feilt man Nägel in Squoval-Form?",
      a: "Beginnen Sie wie bei der eckigen Form: Spitze gerade quer, Seitenlinien gerade und parallel. Dann runden Sie beide Ecken mit ein paar kurzen Strichen im Bogen ab und achten darauf, dass beide Ecken gleich stark gerundet sind.",
    },
    {
      q: "Wie feilt man beide Seiten eines Nagels gleichmäßig?",
      a: "Halten Sie den Finger der Kundin gerade, bleiben Sie mit dem Blick auf der Mittellinie und halten Sie auf beiden Seiten denselben Feilwinkel. Prüfen Sie nach einer Seite von oben, bevor Sie die andere feilen. Viele Nageldesignerinnen machen denselben Schritt an allen fünf Fingern, bevor sie weitergehen, damit die Hand einen Winkel behält.",
    },
    {
      q: "Was tun, wenn ein Nagel zu Hause einreißt?",
      a: "Nicht an der eingerissenen Stelle knabbern oder sie abreißen. Feilen Sie sie mit einer feinen Feile leicht in eine Richtung nach, bis nichts mehr hängen bleibt, oder lassen Sie die Form im Studio korrigieren.",
    },
  ],
  related: ["dua-form-mong-hieu-dung", "cham-soc-mong-co-ban", "son-gel", "noi-mong-form"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/rua-tay-gang-tay/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "haendehygiene-kosmetikstudio-handschuhe",
  lesson: "rua-tay-gang-tay",
  category: "safety",
  title: "Händehygiene im Kosmetikstudio: Hände waschen, desinfizieren und die richtigen Handschuhe wählen",
  metaTitle: "Händehygiene im Kosmetikstudio: Waschen und Handschuhe",
  metaDescription:
    "Händehygiene im Kosmetikstudio: Hände waschen und desinfizieren vor jedem Kunden, Nitril, Vinyl oder Latex, Handschuhwechsel, Ausziehen, Maske und Schutzbrille.",
  keyword: "Händehygiene im Kosmetikstudio",
  keywords: [
    "Nitril oder Vinyl Handschuhe",
    "Latexallergie Handschuhe",
    "Hände richtig waschen",
    "Handschuhe richtig ausziehen",
    "Händedesinfektion wie lange einreiben",
    "FFP2 Maske Nagelstudio Staub",
    "Handekzem Nageldesignerin",
  ],
  excerpt: "Handschuhe ersetzen das Händewaschen nicht. So waschen und desinfizieren Sie Ihre Hände, wählen und wechseln Handschuhe, ziehen sie richtig aus und schützen Ihre eigene Haut.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-lam-dep-deo-gang-tay-nitrile-ben-bon-rua-tay"),
    alt: "Eine Kosmetikerin in einem kurzärmeligen cremefarbenen Oberteil steht an einem weißen Steinwaschbecken und zieht einen schwarzen Nitrilhandschuh über die Hand",
  },
  takeaways: [
    "**Handschuhe ersetzen das Händewaschen nicht.** Ein Handschuh ist eine zusätzliche Schicht über Händen, die bereits gewaschen und desinfiziert sind.",
    "Waschen Sie die Hände etwa 40–60 Sekunden mit Seife, trocknen Sie sie gründlich mit einem Einweg-Papiertuch ab und desinfizieren Sie sie vor jedem Kunden und vor dem Anziehen der Handschuhe.",
    "Von den drei üblichen Handschuharten ist **Nitril** meist die beste Wahl: reißfester als Vinyl, beständiger gegen Chemikalien und frei von Naturkautschuklatex.",
    "Für jeden Kunden ein neues Paar. Sofort wechseln, wenn ein Handschuh reißt, Gel oder Aceton abbekommt oder Handy, Türklinke, Lampe oder Haare berührt hat.",
    "Trockene, rissige Hände sind der Anfang vieler Allergien: lauwarmes Wasser, Hände vor den Handschuhen ganz trocknen, parfümfreie Handcreme.",
  ],
  intro: [
    "Händehygiene im Kosmetikstudio sehen Kunden meist nur an den Handschuhen, und die gelten als Zeichen für ein sauberes Studio. Ein Paar, das morgens angezogen und dann von einer Kundin zur nächsten getragen wird, mit dem man telefoniert, die Tür öffnet und Bargeld annimmt, ist jedoch so schmutzig wie eine ungewaschene Hand. Handschuhe helfen nur, wenn die Hände darin sauber sind und wenn sie im richtigen Moment gewechselt werden.",
    "Dieser Artikel folgt der Lektion „Hand hygiene, gloves and protective wear“ aus dem Kurs Hygiene und Sicherheit der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach wissen Sie, wann und wie Sie Ihre Hände waschen, welche Handschuhe Sie kaufen sollten, wann Sie sie wechseln und wie Sie sie ausziehen, wann Maske und Schutzbrille nötig sind und wie die Haut Ihrer eigenen Hände über viele Berufsjahre gesund bleibt.",
  ],
  sections: [
    {
      id: "handschuhe-ersetzen-kein-waschen",
      title: "Warum Sie trotz Handschuhen die Hände waschen",
      blocks: [
        { p: "Ihre Hände sind das Werkzeug, das Sie in diesem Beruf am häufigsten benutzen, und zugleich einer der wichtigsten Wege, auf denen Keime von einem Kunden zum nächsten gelangen. Ein Handschuh unterbricht diesen Weg nicht, wenn die Hand darin nicht sauber ist oder wenn seine Außenseite schon alles Mögliche im Raum angefasst hat." },
        { p: "Ein weiterer Grund wird oft übersehen. Im Handschuh sind die Hände warm und feucht, dort vermehren sich Bakterien sehr schnell. Die Hände müssen also sauber sein, bevor die Handschuhe angezogen werden, und nach dem Ausziehen erneut gewaschen oder desinfiziert werden." },
        { h3: "Wann Sie die Hände waschen" },
        {
          ul: [
            "Vor und nach jedem Kunden.",
            "Vor dem Anziehen und nach dem Ausziehen der Handschuhe.",
            "Nach dem Toilettengang und nach dem Essen.",
            "Nachdem Sie Abfall oder benutzte Instrumente angefasst haben.",
          ],
        },
        { p: "Der Hygieneleitfaden der Stadt Helsinki in Finnland, aus dem die Lektion ihre Beispiele nimmt, formuliert es deutlich: Hände vor jeder Behandlung und vor dem Anziehen der Handschuhe mit Seife waschen und danach desinfizieren." },
        { img: { src: img("thao-nhan-dong-ho-truoc-khi-rua-tay"), alt: "Eine Frauenhand streift am Waschbecken einen goldenen Ring ab, Uhr und Armband liegen schon in einer kleinen Porzellanschale auf der Steinplatte", caption: "Ringe, Uhr und Armbänder kommen vor Arbeitsbeginn ab, nicht erst vor jedem Waschen." } },
        { note: "Legen Sie Ringe, Uhr und Armbänder vor der Arbeit ab. Darunter sammeln sich Bakterien, die Wasser und Seife nicht erreichen, und Ringe reißen Handschuhe leicht auf. Halten Sie Ihre eigenen Nägel kurz und sauber. Tragen Sie lange oder modellierte Nägel, bürsten Sie bei jedem Waschen gründlich darunter.", kind: "info", title: "Erst die Hände ansehen, dann waschen" },
      ],
    },
    {
      id: "handschuhe-waehlen",
      title: "Nitril, Vinyl oder Latex: welche Handschuhe ins Studio gehören",
      blocks: [
        { p: "Die drei Arten von Einmalhandschuhen, die man in Beauty-Studios findet, unterscheiden sich im Material. Das Material entscheidet über zwei Dinge: wie leicht der Handschuh eine Allergie auslöst und wie gut er Chemikalien zurückhält." },
        { img: { src: img("gang-tay-latex-vinyl-nitrile"), alt: "Drei Paar Einmalhandschuhe nebeneinander auf weißem Stein: cremefarbene Latexhandschuhe, durchsichtige Vinylhandschuhe und schwarze Nitrilhandschuhe", caption: "Von links: Latex-, Vinyl- und Nitrilhandschuhe." } },
        {
          table: {
            head: ["Handschuh", "Stärke", "Schwäche"],
            rows: [
              ["Latex (Naturkautschuk)", "Sitzt eng und genau", "Kann bei Behandelnden und Kunden Allergien auslösen, viele Studios verzichten darauf"],
              ["Vinyl", "Günstig", "Sitzt locker, reißt leicht, schützt schlecht vor Chemikalien"],
              ["Nitril", "Reißfester, besser gegen Chemikalien, ohne Naturkautschuk", "Schützt trotzdem nur kurze Zeit"],
            ],
          },
        },
        { p: "Für Nägel, Wimpern und jede Behandlung mit Chemikalien ist Nitril meist die beste Wahl. Doch kein Einmalhandschuh hält Chemikalien auf Dauer zurück. Gel, Acrylflüssigkeit und Kleber dringen innerhalb weniger Minuten bis einiger Dutzend Minuten langsam durch einen dünnen Handschuh, selbst wenn er völlig unbeschädigt ist. Aceton geht noch schneller hindurch. Auch der Helsinkier Leitfaden hält fest, dass Einmalhandschuhe nur kurze Zeit schützen." },
        { note: "Ein Handschuh mit Gel darauf oder mit Aceton durchnässt wird sofort gewechselt, nicht abgewischt und weitergetragen. Was durchgedrungen ist, liegt für den Rest der Behandlung auf Ihrer Haut, und genau dieser wiederholte Kontakt führt zur Allergie. Wie das geschieht, erklärt die Lektion [Allergien und Chemikalien](lesson:di-ung-hoa-chat).", kind: "warn", title: "Auch ein heiler Handschuh kann schon durchlässig sein" },
      ],
    },
    {
      id: "handschuhe-wechseln",
      title: "Wann Sie Handschuhe wechseln und wie Sie sie richtig ausziehen",
      blocks: [
        { p: "Die Grundregel lautet: ein neues Paar für jeden Kunden. Zusätzlich wechseln Sie die Handschuhe während der Behandlung, sobald:" },
        {
          ul: [
            "ein Handschuh reißt oder ein Loch bekommt;",
            "Gel, Kleber oder Acrylflüssigkeit daraufkommt oder er mit Aceton nass wird;",
            "Sie mit dem Handschuh etwas außerhalb des Arbeitsbereichs berührt haben, etwa Handy, Türklinke, Lampe oder Ihre eigenen Haare.",
          ],
        },
        { img: { src: img("deo-gang-tay-cam-dien-thoai-la-sai"), alt: "Eine Hand im schwarzen Nitrilhandschuh hält ein Handy, während die andere Hand noch auf der Hand der Kundin auf dem Armpolster liegt", caption: "So nicht: Ein Handschuh, der das Handy berührt hat, gilt als schmutzig und wird gewechselt, bevor es weitergeht." } },
        { p: "Der Helsinkier Leitfaden nennt dafür ein ganz alltägliches Beispiel: Wer während der Behandlung nach oben greift, um die Lampe zu verstellen, zieht danach frische Handschuhe an. Einmalhandschuhe werden nie gewaschen oder mit Alkohol eingesprüht, um sie weiterzuverwenden." },
        { h3: "Handschuhe ausziehen, ohne die schmutzige Seite zu berühren" },
        { p: "Die Außenseite eines benutzten Handschuhs ist die schmutzige Seite. Ziel ist, dass die nackte Haut nur die Innenseite berührt." },
        {
          ol: [
            "Die Außenseite eines Handschuhs am Handgelenk greifen und ihn so abziehen, dass er sich nach innen umstülpt.",
            "Den ausgezogenen Handschuh in der Hand halten, die noch einen Handschuh trägt.",
            "Mit einem nackten Finger in den Bund des zweiten Handschuhs fahren, nur die Innenseite berühren und ihn so abziehen, dass er den ersten umschließt.",
            "Beide in den Abfall werfen, dann die Hände waschen oder desinfizieren.",
          ],
        },
        { img: { src: img("cach-thao-gang-tay-nhum-mat-ngoai"), alt: "Zwei Hände in schwarzen Nitrilhandschuhen, eine greift die Außenseite des anderen Handschuhs direkt am Handgelenk, um ihn abzuziehen", caption: "Erster Schritt: die Außenseite am Handgelenk greifen und den Handschuh umgestülpt abziehen." } },
        { img: { src: img("cach-thao-gang-tay-luon-ngon-vao-mat-trong"), alt: "Eine nackte Hand schiebt zwei Finger in den Bund des verbliebenen schwarzen Handschuhs, die behandschuhte Hand hält den ersten Handschuh zusammengeknüllt", caption: "Dritter Schritt: Die nackten Finger berühren nur die Innenseite des Handschuhs." } },
      ],
    },
    {
      id: "maske-brille-kleidung",
      title: "Maske, Schutzbrille und Arbeitskleidung",
      blocks: [
        { p: "Beim Feilen und Fräsen steigt der Staub direkt vor Ihrem Gesicht auf. Am wichtigsten ist hier die **Absaugung am Arbeitstisch**, denn sie entfernt den Staub dort, wo er entsteht, bevor er aufsteigen kann. Eine Maske ist erst die zweite Schutzlinie, und jede Maskenart hält etwas anderes ab." },
        {
          table: {
            head: ["Was abgehalten werden soll", "Wie Sie sich schützen"],
            rows: [
              ["Spritzer und grober Staub", "Ein gewöhnlicher medizinischer Mund-Nasen-Schutz"],
              ["Feiner Staub vom Feilen und Fräsen", "Tischabsaugung plus eine eng anliegende Partikelfiltermaske (etwa FFP2)"],
              ["Chemische Dämpfe", "Lüftung. Eine Maske hält Dämpfe nicht ab"],
              ["Nagelstücke, Aceton oder Desinfektionsmittel im Auge", "Schutzbrille beim Fräsen, Nägelschneiden, Aceton-Umfüllen und Ansetzen von Desinfektionsmittel"],
            ],
          },
        },
        { img: { src: img("kinh-bao-ho-khau-trang-loc-bui-khi-mai-mong"), alt: "Eine Nageldesignerin mit Schutzbrille und Filtermaske bearbeitet den Nagel einer Kundin mit der Fräse direkt über der Staubabsaugung" } },
        { p: "Auch die Arbeitskleidung ist Schutzkleidung. Der Helsinkier Leitfaden verlangt glatten, leicht waschbaren Stoff, keine dicken oder porösen Strickstoffe und häufiges Wechseln. Bei Behandlungen, die die Haut verletzen können, wird die Arbeitskleidung nach Bedarf und mindestens täglich gewechselt. Haare zusammengebunden, Ärmel kurz." },
        { p: "Staub und Dämpfe betreffen den ganzen Raum, nicht nur einen Tisch. Lüftung und Reinigungsablauf behandelt der Artikel [Tägliche Reinigung im Studio und Eigenkontrollplan](lesson:ve-sinh-tiem)." },
      ],
    },
    {
      id: "eigene-haut",
      title: "Die Haut Ihrer eigenen Hände schützen",
      blocks: [
        { p: "Häufiges Waschen und lange Stunden in Handschuhen trocknen die Haut aus, sie rötet sich und reißt schließlich ein. Ärzte sprechen von einer irritativen Kontaktdermatitis. Das ist mehr als ein Schönheitsproblem: Durch rissige Haut dringen Chemikalien viel leichter ein, und Allergien beginnen oft genau dort." },
        {
          ul: [
            "Mit lauwarmem Wasser waschen, nie mit heißem.",
            "Die Hände vollständig trocknen, bevor Sie Handschuhe anziehen.",
            "In Pausen und nach der Arbeit eine parfümfreie Handcreme verwenden.",
            "Sind die Hände nicht sichtbar schmutzig, ist Händedesinfektion meist schonender für die Haut als ständiges Waschen mit Seife.",
          ],
        },
        { note: "Bleibt die Haut Ihrer Hände gerötet, juckend oder rissig und heilt nicht ab, gehen Sie früh zum Arzt. Gesunde Hände sind die Voraussetzung dafür, dass Sie diesen Beruf lange ausüben können.", kind: "warn", title: "Nicht aushalten, abklären lassen" },
      ],
    },
    {
      id: "vorschriften-und-ablauf",
      title: "Vorschriften unterscheiden sich, ein gemeinsamer Ablauf ist überall nötig",
      blocks: [
        { p: "Die Beispiele in diesem Artikel stammen aus dem Leitfaden der Stadt Helsinki in Finnland, der am Ende als Quelle genannt ist. Jedes Land und oft jede Stadt hat eigene Anforderungen. In Deutschland fragen Sie beim örtlichen Gesundheitsamt nach und lesen die Hygienevorschriften Ihres Bundeslandes; in Österreich und der Schweiz ist die Gesundheitsbehörde Ihres Standorts zuständig." },
        { p: "Händewaschen und Handschuhwechsel werden erst zur Gewohnheit, wenn das ganze Studio es gleich macht. Führen Sie Ihr Studio mit VaraaAi, können Sie im [Team-Bereich](lesson:tien-ich-nhom) Hinweise veröffentlichen und Ihr Personal in den gemeinsamen Regeln schulen, und Handschuhe, Papiertücher und Händedesinfektionsmittel im [Lager](lesson:kho-hang) im Blick behalten, damit niemand ein Paar weiterträgt, weil die Schachtel leer ist. Die andere Hälfte der Hygiene nach jedem Kunden, die Instrumente, beschreibt [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu)." },
      ],
    },
  ],
  howTo: {
    title: "Hände richtig waschen und vor jedem Kunden desinfizieren",
    id: "haende-waschen-schritte",
    after: "handschuhe-ersetzen-kein-waschen",
    lead: "Das Waschen dauert etwa 40 Sekunden bis eine Minute. Die Reihenfolge führt von den einfachen Stellen zu denen, die am häufigsten vergessen werden.",
    supplies: [
      "Waschbecken mit fließendem Wasser und Seife",
      "Einweg-Papiertücher",
      "Händedesinfektionsmittel",
    ],
    steps: [
      {
        name: "Hände anfeuchten und Seife nehmen",
        text: "Befeuchten Sie beide Hände und nehmen Sie Seife. Reiben Sie die Handflächen aneinander, bis die Seife schäumt, und danach die Handrücken.",
      },
      {
        name: "Zwischen den Fingern waschen",
        text: "Verschränken Sie die Finger und reiben Sie sie hin und her, damit die Seife in die Zwischenräume gelangt. Fließendes Wasser allein reinigt diese Stellen nicht.",
      },
      {
        name: "Jeden Daumen umfassen und drehen",
        text: "Umfassen Sie einen Daumen mit der anderen Hand und drehen Sie ihn, dann die Seite wechseln. Der Daumen wird am häufigsten vergessen, obwohl er Instrumente und Kunden genauso berührt wie jeder andere Finger.",
        image: { src: img("rua-tay-dung-cach-xoay-ngon-cai"), alt: "Zwei eingeseifte Hände über einem Waschbecken, eine Hand umschließt den Daumen der anderen und dreht ihn beim Waschen", caption: "Den Daumen in die andere Handfläche nehmen und drehen." },
      },
      {
        name: "Fingerkuppen und Nagelunterseiten reinigen",
        text: "Legen Sie die Fingerkuppen zusammen und reiben Sie sie kreisend in der anderen Handfläche, so werden Kuppen und Nagelunterseiten sauber. Wer lange oder modellierte Nägel trägt, nimmt sich für diesen Schritt mehr Zeit.",
      },
      {
        name: "Handgelenke waschen und abspülen",
        text: "Reiben Sie rund um jedes Handgelenk. Spülen Sie dann gründlich unter dem Wasserhahn ab, bis keine Seife mehr auf der Haut ist.",
      },
      {
        name: "Gründlich abtrocknen und den Hahn mit dem Tuch schließen",
        text: "Trocknen Sie die Hände mit einem Einweg-Papiertuch ab, denn nasse Hände übertragen mehr Bakterien als trockene. Schließen Sie den Hahn mit demselben Tuch, damit die sauberen Hände ihn nicht wieder berühren. Trocknen Sie die Hände nie an einem Stoffhandtuch ab, das das ganze Studio benutzt.",
        image: { src: img("khoa-voi-nuoc-bang-giay-lau-tay"), alt: "Eine Hand dreht mit einem weißen Papiertuch einen Messingwasserhahn zu, neben dem Becken liegt ein Stapel Einweg-Papiertücher" },
      },
      {
        name: "Desinfektionsmittel einreiben, bis die Hände trocken sind",
        text: "Nehmen Sie so viel Mittel, dass beide Hände vollständig benetzt sind, und reiben Sie mit denselben Bewegungen wie beim Waschen, bis die Hände ganz trocken sind. Das dauert meist etwa 30 Sekunden; maßgeblich ist die Zeit auf dem Etikett des Produkts. Sichtbar schmutzige Hände werden zuerst gewaschen, denn Desinfektionsmittel entfernt keinen Schmutz.",
        image: { src: img("sat-khuan-tay-xoa-den-khi-kho"), alt: "Zwei nackte Hände reiben Händedesinfektionsmittel über einer Steinplatte ein, daneben steht eine durchsichtige Pumpflasche ohne Etikett" },
      },
    ],
  },
  faq: [
    {
      q: "Muss man sich die Hände waschen, wenn man Handschuhe trägt?",
      a: "Ja. Handschuhe ersetzen das Händewaschen nicht, sie sind nur eine zusätzliche Schicht über sauberen Händen. Waschen und desinfizieren Sie die Hände vor dem Anziehen und waschen oder desinfizieren Sie sie nach dem Ausziehen erneut, weil sich in warmen, feuchten Händen im Handschuh Bakterien schnell vermehren.",
    },
    {
      q: "Nitril, Vinyl oder Latex: welche Handschuhe sind fürs Nagelstudio am besten?",
      a: "Meist Nitril: Es ist reißfester, hält Chemikalien besser zurück und enthält keinen Naturkautschuklatex. Latexhandschuhe können bei Behandelnden und Kunden Allergien auslösen. Vinylhandschuhe sind günstig, sitzen aber locker, reißen leicht und schützen schlecht vor Chemikalien.",
    },
    {
      q: "Kann man Einmalhandschuhe desinfizieren und wiederverwenden?",
      a: "Nein. Einmalhandschuhe werden weder gewaschen noch mit Alkohol eingesprüht, um sie weiterzuverwenden. Für jeden Kunden gibt es ein neues Paar, und gewechselt wird sofort, wenn ein Handschuh reißt, Gel oder Aceton abbekommt oder Handy, Türklinke, Lampe oder Haare berührt hat.",
    },
    {
      q: "Warum muss ein Handschuh mit Gel oder Aceton gewechselt werden, wenn er nicht kaputt ist?",
      a: "Weil Einmalhandschuhe nur kurze Zeit schützen. Gel, Acrylflüssigkeit, Kleber und vor allem Aceton dringen durch einen dünnen Handschuh bis auf die Haut, auch wenn er unbeschädigt ist. Abwischen entfernt nicht, was schon eingedrungen ist.",
    },
    {
      q: "Wie lange muss man Hände waschen und Desinfektionsmittel einreiben?",
      a: "Das Waschen mit Seife dauert etwa 40–60 Sekunden, damit Handflächen, Handrücken, Fingerzwischenräume, Daumen, Fingerkuppen und Handgelenke erfasst werden. Händedesinfektionsmittel wird eingerieben, bis die Hände ganz trocken sind, meist etwa 30 Sekunden und immer so lange, wie es auf dem Etikett steht.",
    },
    {
      q: "Schützt ein OP-Mundschutz vor Nagelstaub und Chemikaliendämpfen?",
      a: "Ein gewöhnlicher medizinischer Mund-Nasen-Schutz hält nur Spritzer und groben Staub ab. Gegen feinen Staub braucht es eine Absaugung am Tisch und eine eng anliegende Partikelfiltermaske wie FFP2. Chemische Dämpfe hält keine Maske ab, dagegen hilft nur Lüftung.",
    },
  ],
  related: ["ve-sinh-dung-cu", "di-ung-hoa-chat", "ve-sinh-tiem", "xu-ly-su-co"],
};

export default article;

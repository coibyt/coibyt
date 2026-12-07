import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mau-lich-hen/${name}.webp`;
const shot = (name: string) => `/wiki/mau-lich-hen/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "terminkalender-farben-online-buchungen-erkennen",
  lesson: "mau-lich-hen",
  category: "salon",
  title: "Terminkalender Farben ändern: Online-Buchungen und vom Salon eingetragene Termine auf einen Blick unterscheiden",
  metaTitle: "Terminkalender Farben ändern: Online- und Salonbuchungen",
  metaDescription:
    "Farben im Terminkalender in den VaraaAi-Einstellungen ändern, damit sich Online-Buchungen von Salonbuchungen abheben, und sehen, wann gebucht wurde.",
  keyword: "Terminkalender Farben ändern",
  keywords: [
    "Buchungsfarben bei VaraaAi",
    "Online-Buchungen im Kalender erkennen",
    "farbig markierter Salonkalender",
    "sehen, wann eine Kundin gebucht hat",
    "Kalenderfarben in den Einstellungen",
    "was bedeutet online gebucht",
  ],
  excerpt: "Einstellungen öffnen, die Karte „Booking colours“ suchen und für jede Art von Buchung eine Farbe wählen. Ein Tipp auf eine Buchung zeigt, wann sie entstanden ist.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-cat-toc-nam-cho-khach-trong-tiem-sang-trong"),
    alt: "Ein bärtiger Barbier in Weste schneidet einem lächelnden Mann im Ledersessel neben einem Fenster mit Messingrahmen die Haare mit Schere und Kamm",
  },
  takeaways: [
    "Im Kalender haben Buchungen **„Booked online by customers“** und Buchungen **„Added by the salon“** unterschiedliche Farben, und Sie wählen die Farbe für jede Art.",
    "Wo Sie sie ändern: **„Einstellungen“**, Abschnitt „Look & colours“, Karte **„Booking colours“**.",
    "Jede Art hat eine eigene Hintergrund- und Textfarbe. Tippen Sie eine fertige Farbe an oder wählen Sie mit „Background“ und „Text“ eigene.",
    "Haben beide Arten dieselbe Farbe, erinnert das System Sie daran, eine zu ändern.",
    "Tippen Sie eine Buchung an, um die Zeile „Booked online at …“ oder „Added by the salon at …“ zu lesen.",
  ],
  intro: [
    "Wer im Salon die Farben im Terminkalender ändern möchte, hat meist einen ganz alltäglichen Grund: Der Kalender ist voller Blöcke, und man erkennt nicht, welche die Kundschaft online gebucht hat und welche jemand im Salon nach einem Anruf eingetippt hat. Beide Arten sollten verschieden aussehen, denn sie zeigen Ihnen, auf welchem Weg die Kundschaft zu Ihnen findet.",
    "Diese Anleitung folgt der Lektion „Own colours for online bookings“ der VaraaAi Academy. Sie wählen für jede Art von Buchung eine Farbe, prüfen das Ergebnis, bevor Sie zum Kalender zurückgehen, und erfahren, wie Sie genau sehen, wann eine Buchung entstanden ist.",
  ],
  sections: [
    {
      id: "zwei-arten-von-buchungen",
      title: "Online gebucht oder vom Salon eingetragen: zwei Arten von Buchungen im selben Kalender",
      blocks: [
        { p: "Jede Buchung bei VaraaAi stammt aus einer von zwei Quellen. Die Karte „Booking colours“ beschreibt jede in einer kurzen Zeile:" },
        {
          table: {
            head: ["Art der Buchung", "Was sie ist", "Symbol am Block"],
            rows: [
              ["„Booked online by customers“", "Buchungen über die Buchungsseite oder die Website", "Ein Globus"],
              ["„Added by the salon“", "Buchungen, die Inhaberin oder Team eingetragen haben", "Eine Person mit Stift"],
            ],
          },
        },
        { img: { src: shot("two-kinds-of-bookings-two-colours"), alt: "Englische Tagesansicht mit drei Mitarbeiterinnen, violetten Buchungsblöcken und einem golden umrandeten grünen Block mit Globus-Symbol", caption: "Im Lektionsvideo sind Online-Buchungen grün und vom Salon eingetragene Buchungen violett." } },
        { p: "Vom Salon eingetragene Buchungen sind meist Anruferinnen oder Laufkundschaft, angelegt durch langes Drücken auf einen leeren Platz im Kalender. Wie das geht, zeigt die Anleitung zum [Terminkalender im Salon](lesson:lich-hen)." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutschen Seiten sind genauso aufgebaut. Die Karte für die Buchungsfarben und die Zeilen in den Buchungsdetails erscheinen auch in der deutschen Ansicht noch auf Englisch, deshalb stehen sie hier so in Anführungszeichen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "warum-farben",
      title: "Warum ein farbig markierter Salonkalender hilft",
      blocks: [
        { p: "Das Globus-Symbol zeigt zwar schon, woher eine Buchung kommt, aber Symbole sind klein. Auf dem Handy, mitten in einem vollen Tag, fängt das Auge zuerst die Farbe ein. Zwei deutlich verschiedene Farben verraten Ihnen drei Dinge, ohne dass Sie einen einzigen Block antippen:" },
        {
          ul: [
            "**Wie gut Ihre Online-Buchung läuft.** Ein Kalender voller „Added by the salon“ heißt: Die Kundschaft muss noch anrufen, und Ihr Buchungslink erreicht sie nicht.",
            "**Welche Buchungen jemand im Salon eingetragen hat.** Ist an einer solchen Buchung etwas unklar, fragen Sie zuerst im eigenen Team. Bei Online-Buchungen hat die Kundin Leistung und Uhrzeit selbst gewählt.",
            "**Wer im Team die meisten Online-Buchungen bekommt.** In der Tagesansicht hat jede Person eine Spalte, die Farben in jeder Spalte zeigen es Ihnen.",
          ],
        },
        { p: "Liegen die meisten Ihrer Buchungen noch in der Farbe für „Added by the salon“, ist der nächste Schritt, Ihren [Link zur Online-Buchung](lesson:chia-se-link) an mehr Stellen zu zeigen oder ein [QR-Code-Poster zum Buchen](lesson:poster-qr) für den Tresen zu drucken." },
      ],
    },
    {
      id: "farben-waehlen",
      title: "Buchungsfarben wählen, die gut lesbar sind",
      blocks: [
        { p: "Jede Zeile der Karte „Booking colours“ hat eine Reihe fertiger Farben, jede mit „Aa“ markiert, damit Sie sehen, wie Hintergrund und Text zusammen wirken. Im Lektionsvideo gibt es für jede Art acht davon. Darunter stehen „Background“ und „Text“ für alle, die eine ganz andere Farbe mischen möchten." },
        { img: { src: shot("ready-made-colours-booked-online"), alt: "Englische Zeile für Online-Buchungen mit acht golden umrandeten fertigen Farben, jeweils mit Aa markiert, darunter die Schaltflächen für Hintergrund und Text", caption: "Jede fertige Farbe ist ein abgestimmtes Paar aus Hintergrund- und Textfarbe." } },
        { p: "Ein paar Regeln aus dem täglichen Umgang mit dem Kalender:" },
        {
          ul: [
            "**Beide Arten deutlich unterscheiden.** Eine kühle und eine warme Farbe lassen sich leichter auseinanderhalten als zwei Töne derselben Farbe. Wählen Sie für beide dieselben Farben, warnt Sie das System.",
            "**Der Text muss auf dem Hintergrund lesbar sein.** Wählen Sie eigene Farben mit „Background“ und „Text“, prüfen Sie in „Preview“, ob Namen und Uhrzeiten noch klar zu lesen sind.",
            "**Das ganze Team nutzt denselben Code.** Farben helfen nur, wenn alle wissen, was sie bedeuten. Sagen Sie Ihrem Team nach einer Änderung Bescheid.",
          ],
        },
        { note: "Erledigte Buchungen und Buchungen mit Nichterscheinen behalten ihre eigenen Statusfarben. Die Farben, die Sie hier wählen, zeigen die Herkunft einer Buchung; die Statusfarben ersetzen sie nicht.", kind: "info", title: "Statusfarben bleiben gleich" },
      ],
    },
    {
      id: "wann-gebucht",
      title: "In den Buchungsdetails sehen, wann eine Kundin gebucht hat",
      blocks: [
        { p: "Die Farbe sagt Ihnen, woher eine Buchung kommt. Wann sie entstanden ist, sehen Sie, wenn Sie die Buchung im Kalender antippen. In den Details steht direkt unter Datum und Uhrzeit des Termins eine kleine Zeile:" },
        {
          table: {
            head: ["Art der Buchung", "Zeile in den Details", "Beispiel aus dem Lektionsvideo"],
            rows: [
              ["Online gebucht", "„Booked online at …“", "Booked online at 09:47, 16/11/2026"],
              ["Vom Salon eingetragen", "„Added by the salon at …“", "Added by the salon at 09:53, 16/11/2026"],
            ],
          },
        },
        { img: { src: shot("booked-online-at-in-booking-details"), alt: "Englische Details einer Buchung für eine Gel-Pediküre über 55 Euro mit der golden umrandeten Zeile, dass online um 09:47 am 16.11.2026 gebucht wurde, samt Globus-Symbol" } },
        { p: "Die Zeile nennt Uhrzeit und Datum, Sie wissen also genau, wann die Buchung angelegt wurde. Das hilft in ein paar konkreten Fällen:" },
        {
          ul: [
            "Sagt eine Kundin, sie habe schon vor Ewigkeiten gebucht, und im Salon erinnert sich niemand, öffnen Sie die Buchung und lesen den genauen Zeitpunkt ab.",
            "Müssen Sie mit der Frist in den [Stornierungsbedingungen des Salons](lesson:thanh-toan-chinh-sach) vergleichen, haben Sie einen klaren Zeitstempel statt einer Schätzung.",
            "Möchten Sie wissen, zu welcher Tageszeit die Kundschaft gern bucht, sehen Sie sich diese Zeile bei einigen aktuellen Online-Buchungen an.",
          ],
        },
        { img: { src: shot("added-by-the-salon-at-in-booking-details"), alt: "Englische Details einer Buchung für eine Entspannungsmassage über 70 Euro mit der golden umrandeten Zeile, dass der Salon sie um 09:53 am 16.11.2026 eingetragen hat, samt Personensymbol", caption: "Bei einer Buchung, die der Salon eingetragen hat, lautet die Zeile „Added by the salon at …“." } },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Ändern der Buchungsfarben",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Sie finden nicht, wo man die Farben ändert", "„Einstellungen“ öffnen, zum Abschnitt „Look & colours“ scrollen und die Karte „Booking colours“ suchen"],
              ["Das System verlangt, eine Farbe zu ändern", "Beide Arten haben dieselben Farben. In einer der beiden Zeilen eine andere Farbe wählen"],
              ["Keine der fertigen Farben gefällt Ihnen", "Mit „Background“ und „Text“ eigene Farben wählen"],
              ["Erledigte Buchungen haben die neue Farbe nicht übernommen", "Das ist so gewollt: Erledigte Buchungen und Nichterscheinen behalten ihre Statusfarben"],
              ["Sie möchten wissen, wer eine Buchung wann angelegt hat", "Die Buchung antippen und „Booked online at …“ oder „Added by the salon at …“ lesen"],
            ],
          },
        },
        { p: "Die Farben wählen Sie nur einmal. Danach lesen Sie bei jedem Blick in den Kalender ab, woher jede Buchung stammt, auch wenn Ihre Hände gerade bei einer Kundin sind." },
      ],
    },
  ],
  howTo: {
    title: "Terminkalender Farben ändern in den Einstellungen von VaraaAi: die Schritte",
    id: "buchungsfarben-schritte",
    after: "warum-farben",
    lead: "Die fünf Schritte folgen dem Lektionsvideo, von den Einstellungen bis zur Kontrolle im Kalender.",
    steps: [
      {
        name: "„Einstellungen“ öffnen und die Karte „Booking colours“ finden",
        text: "Öffnen Sie in der Verwaltung „Einstellungen“ und scrollen Sie zum Abschnitt „Look & colours“. Suchen Sie die Karte „Booking colours“. Sie hat zwei Zeilen: oben „Booked online by customers“, darunter „Added by the salon“.",
        image: { src: shot("booking-colours-card-in-settings"), alt: "Englische Karte für Buchungsfarben in den Einstellungen mit golden umrandeter Zeile für Online-Buchungen, darunter die Farbauswahl und die Zeile für vom Salon eingetragene Buchungen" },
      },
      {
        name: "Eine Farbe für „Booked online by customers“ wählen",
        text: "Tippen Sie in der Zeile „Booked online by customers“ eine der fertigen Farben an. Für etwas ganz anderes wählen Sie mit „Background“ und „Text“ eigene. Eine kräftige Farbe passt gut zu dieser Art, denn diese Buchungen kamen herein, ohne dass im Salon jemand etwas tippen musste.",
        image: { src: shot("background-and-text-colour-buttons"), alt: "Golden umrandete englische Schaltflächen für Hintergrund und Text unter der Farbauswahl der Zeile für Online-Buchungen, darunter die Zeile für Salonbuchungen" },
      },
      {
        name: "Eine Farbe für „Added by the salon“ wählen",
        text: "Machen Sie dasselbe in der Zeile „Added by the salon“: eine fertige Farbe antippen oder „Background“ und „Text“ nutzen. Wählen Sie einen anderen Ton als in der Zeile darüber. Landen beide Arten bei derselben Farbe, erinnert das System Sie daran, eine zu ändern.",
        image: { src: shot("colours-for-added-by-the-salon"), alt: "Englische Zeile für vom Salon eingetragene Buchungen mit fertigen Farben und golden umrandeten Schaltflächen für Hintergrund und Text, darunter die Vorschau" },
      },
      {
        name: "Das Ergebnis unter „Preview“ prüfen",
        text: "Die Vorschau „Preview“ direkt darunter zeigt zwei Beispielblöcke, einen für eine Online-Buchung und einen für eine Salonbuchung, in den gerade gewählten Farben. Prüfen Sie, ob sich beide deutlich unterscheiden und der Text gut lesbar ist.",
        image: { src: shot("preview-of-both-booking-colours"), alt: "Golden umrandete englische Vorschau mit einem grünen Beispielblock für eine Online-Buchung und einem hellvioletten Block für eine vom Salon eingetragene Buchung" },
      },
      {
        name: "Eine Buchung öffnen, um zu sehen, wann sie entstanden ist",
        text: "Gehen Sie zurück zu „Buchungen“ und tippen Sie eine beliebige Buchung an. In den Details sehen Sie die Zeile „Booked online at …“ oder „Added by the salon at …“ mit Uhrzeit und Datum, zu denen die Buchung angelegt wurde.",
      },
    ],
  },
  faq: [
    {
      q: "Wo ändere ich die Farben im Terminkalender von VaraaAi?",
      a: "Öffnen Sie „Einstellungen“, scrollen Sie zum Abschnitt „Look & colours“ und suchen Sie die Karte „Booking colours“. Dort hat jede Art von Buchung eine eigene Hintergrund- und Textfarbe zur Auswahl.",
    },
    {
      q: "Welche zwei Arten von Buchungen bekommen unterschiedliche Farben?",
      a: "„Booked online by customers“, also Buchungen über die Buchungsseite oder die Website, und „Added by the salon“, also Buchungen, die Inhaberin oder Team eingetragen haben. Die Farbe zeigt, woher eine Buchung kommt.",
    },
    {
      q: "Wie sehe ich, wann eine Buchung angelegt wurde?",
      a: "Tippen Sie die Buchung im Kalender an und lesen Sie die Zeile „Booked online at …“. Bei einer Buchung, die der Salon eingetragen hat, lautet sie „Added by the salon at …“. Beide nennen Uhrzeit und Datum der Buchung.",
    },
    {
      q: "Was passiert, wenn ich für beide Arten dieselbe Farbe wähle?",
      a: "Das System erinnert Sie daran, eine zu ändern. Wählen Sie in einer der beiden Zeilen eine andere fertige Farbe und prüfen Sie das Ergebnis unter „Preview“.",
    },
    {
      q: "Bekommen erledigte Buchungen und Nichterscheinen die neue Farbe?",
      a: "Nein. Erledigte Buchungen und Buchungen mit Nichterscheinen behalten ihre eigenen Statusfarben. Die Farben der Karte „Booking colours“ unterscheiden nur Online-Buchungen von denen, die der Salon eingetragen hat.",
    },
    {
      q: "Kann ich eine Farbe nehmen, die nicht zu den fertigen gehört?",
      a: "Ja. Wählen Sie in jeder Zeile mit „Background“ und „Text“ die gewünschten Farben und prüfen Sie das Ergebnis unter „Preview“.",
    },
  ],
  related: ["lich-hen", "thanh-toan-hoa-don", "chia-se-link", "khach-hang"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/kho-hang/${name}.webp`;
const shot = (name: string) => `/wiki/kho-hang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "lagerverwaltung-salon-handy-scannen",
  lesson: "kho-hang",
  category: "salon",
  title: "Lagerverwaltung im Salon mit dem Handy: Material einscannen, ausscannen und die Einkaufsliste drucken",
  metaTitle: "Lagerverwaltung im Salon: einscannen, ausscannen, einkaufen",
  metaDescription:
    "So verwalten Sie Salonbedarf mit VaraaAi: Artikel anlegen, Mindestbestand festlegen, Ware per Handy ein- und ausscannen, Inventur machen, Einkaufsliste drucken.",
  keyword: "Lagerverwaltung im Salon",
  keywords: [
    "Lagerverwaltung Kosmetikstudio",
    "Materialverwaltung Nagelstudio",
    "Gellack Bestand verwalten",
    "Mindestbestand festlegen",
    "Barcode mit dem Handy scannen",
    "Einkaufsliste für Salonbedarf",
    "monatliche Inventur im Salon",
  ],
  excerpt: "Wissen, was der Salon hat, in welchem Schrank es liegt und was nachgekauft werden muss, alles auf dem Handy: einscannen bei Lieferung, ausscannen bei Entnahme, zählen am Monatsende.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("salon-toc-dong-khach-can-quan-ly-vat-tu"),
    alt: "Ein großer Friseursalon mit hohen Decken und Bogenfenstern, in dem mehrere Friseurinnen an Kundinnen in einer Reihe von Stühlen vor Spiegeln arbeiten",
  },
  takeaways: [
    "Das Feld **„Minimum“** enthält die wichtigste Zahl jedes Artikels: Sinkt die Menge darauf, kommt der Artikel von selbst auf die Einkaufsliste.",
    "Kommt Ware an, drücken Sie **„Scan in“**; nehmen Sie etwas zur Arbeit heraus, drücken Sie **„Scan out“**. Ist Scannen umständlich, nehmen Sie „+1“ oder „−1“.",
    "Für etwas Neues, das noch nicht im Lager ist, **fotografieren Sie das Produkt**: Die KI liest Name, Marke und Farbe, Sie tragen nur die Menge ein.",
    "Am Monatsende zählen Sie, was im Schrank steht, tragen es unter „Count“ ein und drücken **„Update the count“**.",
    "Der Reiter **„To buy“** sammelt alles, was den Mindestbestand erreicht hat, mit geschätzten Kosten, bereit zum Kopieren oder Drucken.",
  ],
  intro: [
    "An die Lagerverwaltung im Salon denkt man meist im ungünstigsten Moment: mitten in der Behandlung, wenn der Gellack oder der Entferner leer ist. In den meisten Salons steckt der Überblick über das Material noch im Kopf einer einzigen Person, und die kann keine Schränke zählen, während sie Kundinnen betreut.",
    "Diese Anleitung folgt der Lektion „Inventory: scan in, scan out“ der VaraaAi Academy. Danach legen Sie das Material des Salons auf dem Handy an, geben jedem Artikel einen Mindestbestand, erfassen Zugänge und Entnahmen per Scan und bekommen vor jedem Einkauf beim Großhändler eine fertige Einkaufsliste.",
  ],
  sections: [
    {
      id: "warum-material-erfassen",
      title: "Warum Nagelstudio und Friseursalon ihr Material erfassen sollten",
      blocks: [
        { p: "Ein Nagelstudio verbraucht viele kleine Dinge: Gellack in allen Farben, Base, Top Coat, Entferner, Zelletten, Folie. Friseursalon und Kosmetikstudio sind mit Farbe, Shampoo und Wachs nicht anders. Jeder Artikel ist günstig, aber ein einziger fehlender Artikel bedeutet, eine Leistung abzusagen oder die Farbe zu wechseln, die die Kundin ausgesucht hatte." },
        { p: "Ohne Erfassung passieren meist drei Dinge. Ein beliebter Artikel geht aus, und niemand sagt Bescheid. Ein anderer wird doppelt gekauft, weil niemand sicher war, ob noch etwas da ist. Und Flaschen stehen hinten in der Schublade, bis man sie nach dem Ablaufdatum findet." },
        { p: "Das Lager in VaraaAi beantwortet drei Fragen: was der Salon hat, wo es steht und was gekauft werden muss, alles auf dem Handy. Oben auf der Seite „Stock“ stehen vier Kacheln: „Items“, „Running low“, „Out of stock“ und „Taken in 7 days“. Darunter folgt der Lagerwert." },
        { img: { src: shot("your-salons-supplies-items-running-low"), alt: "Englische Lagerseite des Salons mit den vier golden umrandeten Kacheln für Artikel, knappe Artikel, ausverkaufte Artikel und Entnahmen in 7 Tagen, darunter der Lagerwert", caption: "Die vier Kacheln oben auf „Stock“. „Running low“ und „Out of stock“ sind die beiden, die Sie jeden Morgen prüfen." } },
        { note: "Das Lager ist für Material, das der Salon bei der Arbeit verbraucht. Produkte, die Kunden für zu Hause kaufen, stehen an anderer Stelle; siehe die Anleitung [Salonprodukte online verkaufen](lesson:san-pham-don-hang).", kind: "info", title: "Verbrauchsmaterial, keine Verkaufsware" },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutsche Ansicht ist genauso aufgebaut. Das Lager zeigt seine Beschriftungen, vom Menüpunkt „Stock“ bis zu den Schaltflächen, auch in der deutschen Ansicht auf Englisch. Hier stehen sie so, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vorbereitung",
      title: "Was Sie vorbereiten, bevor Sie das Lager auf dem Handy einrichten",
      blocks: [
        {
          ul: [
            "**Ein Handy mit Kamera**, denn Zugänge und Entnahmen werden beide per Scan erfasst.",
            "**Eine Liste des Materials nach Art.** Gehen Sie die Schränke ab und notieren Sie, zum Beispiel Gellack, normaler Nagellack, Flüssigkeiten.",
            "**Eine Zähleinheit für jeden Artikel.** Im Video wird Gellack in Flaschen gezählt. Wählen Sie Einheiten, die das ganze Team gleich versteht.",
            "**Einen Mindestbestand für jeden Artikel**, also wie viele noch da sein sollen, wenn nachbestellt wird.",
            "**Namen für Schränke und Regale**, wenn Sie auch festhalten möchten, wo etwas steht.",
          ],
        },
        { p: "Sie müssen nicht das ganze Lager auf einmal eintragen. Beginnen Sie mit den Artikeln, ohne die die Arbeit stillsteht, und ergänzen Sie den Rest nach und nach, wenn neue Lieferungen kommen." },
      ],
    },
    {
      id: "mindestbestand",
      title: "Was ein Mindestbestand ist und wie hoch Sie ihn festlegen",
      blocks: [
        { p: "Der Mindestbestand ist die Warnlinie eines Artikels. Der Hinweis direkt unter dem Feld „Minimum“ sagt es deutlich: Bei diesem Wert oder darunter kommt der Artikel auf die Einkaufsliste. So kaufen Sie nach, bevor etwas ausgeht, und nicht erst, wenn eine Mitarbeiterin den Schrank öffnet und ein leeres Fach findet." },
        { img: { src: shot("set-minimum-level-for-item"), alt: "Englisches Formular für einen neuen Artikel mit der Zähleinheit Flaschen und dem golden umrandeten Mindestfeld mit dem Wert 2, darunter der Hinweis zur Einkaufsliste", caption: "Das Beispiel aus dem Video: ein Gellack-Farbton, in Flaschen gezählt, mit einem Mindestbestand von 2." } },
        { p: "Die Lektion nennt keine feste Zahl, denn jeder Artikel ist anders. Eine praktische Überlegung: Wie viel von diesem Artikel verbraucht der Salon zwischen Bestellung und Lieferung? Der Mindestbestand sollte diese Wartezeit abdecken." },
        {
          table: {
            head: ["Art des Materials", "Vorschlag für den Mindestbestand"],
            rows: [
              ["Täglich gebraucht, etwa Base, Top Coat, Entferner", "Höher ansetzen, denn fehlt er, steht der ganze Salon"],
              ["Farbtöne, die nur wenige Kundinnen wählen", "Niedrig ansetzen, damit Flaschen nicht bis zum Ablauf herumstehen"],
              ["Schwer zu bekommen, von weit her bestellt", "So hoch, dass er die ganze Lieferzeit abdeckt"],
            ],
          },
        },
        { p: "Die Tabelle ist ein Vorschlag dieser Anleitung, keine Regel der Software. Nach ein, zwei Monaten sehen Sie, welche Artikel zu spät im Reiter „To buy“ auftauchen, und heben ihren Mindestbestand an." },
      ],
    },
    {
      id: "scannen-foto-tippen",
      title: "Barcode scannen, fotografieren oder tippen: was wann",
      blocks: [
        { p: "Das Lager stimmt nur, wenn jeder Zugang und jede Entnahme erfasst wird. Deshalb gibt es mehrere Wege, damit immer einer schnell genug ist." },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Eine Lieferung kommt, der Artikel ist schon im Lager", "„Scan in“ drücken und den Barcode des Produkts vor die Kamera halten"],
              ["Eine Lieferung kommt, der Artikel ist neu", "Das Produkt fotografieren. Die KI liest Name, Marke und Farbe, Sie ergänzen die Menge"],
              ["Sie nehmen eine Flasche zur Arbeit heraus", "„Scan out“ drücken und den Code scannen"],
              ["Die Hände sind voll, Scannen ist umständlich", "Den Artikel in der Liste antippen, dann „−1“ oder „+1“"],
              ["Das Produkt hat keinen Barcode", "Unter „Cupboards & labels“ ein QR-Etikett dafür drucken und aufkleben"],
            ],
          },
        },
        { note: "Lesen Sie nach dem Foto eines neuen Artikels Name, Marke und Farbe, bevor Sie speichern. Ähnliche Farbtöne werden leicht verwechselt, und ein falscher Name begleitet den Artikel danach durch jede Liste.", kind: "tip", title: "Nach dem Foto prüfen" },
      ],
    },
    {
      id: "inventur-schraenke-ablauf",
      title: "Monatliche Inventur, Schränke und Ablaufdaten",
      blocks: [
        { p: "So sorgfältig das Team auch scannt, die Zahl auf dem Bildschirm und die Flaschen im Schrank laufen auseinander: Eine Flasche fällt um, ein Scan wird vergessen. Bei der Inventur korrigieren Sie das. Die Lektion schlägt das Monatsende vor: zählen, was wirklich im Schrank steht, die Zahl unter „Count“ eintragen und „Update the count“ drücken." },
        { p: "Auf demselben Bildschirm halten Sie für jeden Artikel fest, in welchem Schrank er liegt („Kept in“), und sein Ablaufdatum. Der Ort hilft neuen Mitarbeiterinnen, Dinge ohne Nachfragen zu finden. Mit dem Ablaufdatum verbrauchen Sie Flaschen, die bald ablaufen, zuerst und sortieren abgelaufene aus, statt es mitten in der Behandlung zu merken." },
        { img: { src: shot("cupboards-and-qr-labels"), alt: "Englischer Reiter für Schränke und Etiketten mit den Schränken dieser Filiale, einem Feld für den Schranknamen, der Schaltfläche zum Hinzufügen und den golden umrandeten Schaltflächen zum Drucken der QR-Etiketten", caption: "Der Reiter „Cupboards & labels“: Schränke und Regale anlegen und QR-Etiketten zum Aufkleben drucken." } },
        { p: "Im Reiter „Cupboards & labels“ legen Sie Schränke und Regale an und drucken QR-Etiketten dafür. Scannen Sie beim Einscannen zuerst das Etikett des Schranks, werden die Artikel automatisch diesem Schrank zugeordnet. Das geht viel schneller, als für jeden Artikel einzeln einen Ort zu wählen." },
      ],
    },
    {
      id: "einkaufsliste-und-verlauf",
      title: "Die Einkaufsliste für Salonbedarf und der Verlauf der Zu- und Abgänge",
      blocks: [
        { p: "Der Reiter „To buy“ sammelt alles, was den Mindestbestand erreicht oder unterschritten hat. Jede Zeile zeigt, wie viel noch da ist, den Mindestbestand und eine vorgeschlagene Kaufmenge. Oben steht eine Kostenschätzung, damit Sie ungefähr wissen, was der Einkauf beim Großhändler kostet." },
        { p: "Von hier aus gibt es zwei Schaltflächen. „Copy the list“ passt, wenn Sie per Nachricht oder E-Mail beim Lieferanten bestellen. „Print the list“ passt, wenn Sie selbst einkaufen und auf Papier Zeile für Zeile abhaken." },
        { img: { src: shot("stock-history-who-took-what"), alt: "Englischer Verlaufsreiter des Lagers mit zwei Zählungen von Gellack in Nude-Rosa und Weinrot, jeweils mit Datum, Uhrzeit, Name der Person und Mengenänderung", caption: "Der Reiter „History“ hält jede Änderung fest: welcher Artikel, wann, wer und um wie viel." } },
        { p: "Der Reiter „History“ zeigt, wer wann Ware eingebucht oder entnommen hat. Er ist nicht dazu da, Ihr Team zu überwachen. Sein Wert liegt darin, dass Sie bei einer falschen Zahl nachvollziehen können, was passiert ist, statt zu raten." },
        { p: "Das Lager funktioniert nur, wenn der ganze Salon eine Gewohnheit teilt: Wer etwas nimmt, scannt es. Sagen Sie das klar, wenn Sie [Mitarbeiter hinzufügen](lesson:nhan-vien), und nutzt der Salon schon die [Team-Werkzeuge](lesson:tien-ich-nhom), veröffentlichen Sie eine Mitteilung oder eine kurze Schulung zum Scannen. Salons mit mehreren Standorten lesen auch die Anleitung zu [mehreren Filialen](lesson:chi-nhanh), denn das Lager zeigt, was jede Filiale hat." },
      ],
    },
  ],
  howTo: {
    title: "Lagerverwaltung im Salon mit VaraaAi: die Schritte",
    id: "lager-schritte",
    after: "vorbereitung",
    lead: "Die sieben Schritte folgen dem Lektionsvideo: Lager einrichten, Zugänge erfassen, Entnahmen erfassen, zählen und einkaufen.",
    steps: [
      {
        name: "„Stock“ öffnen",
        text: "Tippen Sie im Unternehmens-Dashboard auf „Stock“. Oben stehen die Zahl der Artikel, was knapp wird, was ausverkauft ist, und der Lagerwert. Sehen Sie sich diese Zahlen an, bevor Sie im Lager etwas anderes tun.",
      },
      {
        name: "„Add an item“ drücken und ausfüllen",
        text: "Drücken Sie „Add an item“, tragen Sie Name, Farbe oder Farbton, Marke, Art, Zähleinheit und „Minimum“ ein und drücken Sie „Save“. Schreiben Sie beim Farbton die Farbnummer dazu, denn bei Gellack reicht der Farbname allein nicht, um Töne auseinanderzuhalten.",
      },
      {
        name: "Ware kommt an: „Scan in“ drücken",
        text: "Bei einer Lieferung drücken Sie „Scan in“ und halten den Barcode des Produkts vor die Kamera. Scannen Sie gleich beim Öffnen des Kartons, bevor die Sachen in den Schrank kommen. Wer bis zum Feierabend wartet, vergisst etwas.",
        image: { src: shot("scan-in-and-scan-out-buttons"), alt: "Englische Lagerseite mit der golden umrandeten grünen Schaltfläche zum Einscannen, daneben die rosa Schaltfläche zum Ausscannen und darunter die Schaltfläche zum Hinzufügen eines Artikels" },
      },
      {
        name: "Etwas Neues: das Produkt fotografieren",
        text: "Ist der gelieferte Artikel noch nicht im Lager, drücken Sie „Take a photo of the product“. Die KI liest Name, Marke und Farbe, Sie tragen nur die Menge ein. Öffnet sich die Kamera nicht, gibt es auf dem Scan-Bildschirm auch ein Feld, um den Barcode von Hand einzutippen.",
        image: { src: shot("scan-barcode-or-take-photo"), alt: "Englischer Scan-Bildschirm mit den Reitern zum Einscannen, Ausscannen und Zählen, dem golden umrandeten Kamerarahmen und darunter der Schaltfläche zum Fotografieren des Produkts" },
      },
      {
        name: "Entnahme: „Scan out“ oder „−1“",
        text: "Jedes Mal, wenn Sie etwas zur Arbeit herausnehmen, drücken Sie „Scan out“ und scannen den Code. Ist Scannen umständlich, tippen Sie den Artikel in der Liste an und dann „−1“. Legen Sie etwas Unbenutztes zurück, tippen Sie „+1“.",
        image: { src: shot("plus-one-minus-one-buttons"), alt: "Englischer Bildschirm eines weinroten Gellacks mit 6 verbleibenden Flaschen und einem Mindestbestand von 2, die Schaltflächen minus eins und plus eins golden umrandet" },
      },
      {
        name: "Zählen und „Update the count“ drücken",
        text: "Tippen Sie einen Artikel an, zählen Sie, was wirklich im Schrank steht, tragen Sie die Zahl unter „Count“ ein und drücken Sie „Update the count“. Direkt darunter halten Sie fest, in welchem Schrank er liegt und wann er abläuft.",
        image: { src: shot("count-and-update-the-count"), alt: "Englischer Zählbereich mit der Zahl 6 und der golden umrandeten Schaltfläche zum Aktualisieren, darunter die Felder für den Lagerort und das Ablaufdatum" },
      },
      {
        name: "Vor dem Einkauf „To buy“ öffnen",
        text: "Öffnen Sie den Reiter „To buy“, um alles zu sehen, was den Mindestbestand erreicht hat, mit geschätzten Kosten. Drücken Sie „Copy the list“ oder „Print the list“, und los geht es. Kommt die Ware an, geht es wieder beim Schritt zum Einscannen weiter.",
        image: { src: shot("to-buy-shopping-list"), alt: "Englischer Reiter mit der Einkaufsliste, geschätzten Kosten von 30,00 Euro und den golden umrandeten Schaltflächen zum Kopieren und Drucken der Liste, darunter zwei Artikel zum Nachkaufen" },
      },
    ],
  },
  faq: [
    {
      q: "Wofür ist der Mindestbestand im Lager da?",
      a: "Er zeigt an, wann nachgekauft werden muss. Sinkt die Menge eines Artikels auf seinen Mindestbestand, kommt er von selbst auf die Einkaufsliste, und Sie füllen nach, bevor etwas ausgeht.",
    },
    {
      q: "Wie lege ich etwas Neues am schnellsten im Lager an?",
      a: "Drücken Sie „Scan in“ und wählen Sie „Take a photo of the product“. Die KI liest Name, Marke und Farbe des Produkts, Sie tragen nur noch die Menge ein.",
    },
    {
      q: "Was, wenn das Scannen bei einer Entnahme umständlich ist?",
      a: "Tippen Sie den Artikel in der Liste an und dann „−1“, wenn Sie einen herausnehmen, oder „+1“, wenn Sie einen zurücklegen. Die Menge stimmt, ohne dass Sie den Barcode vor die Kamera halten.",
    },
    {
      q: "Wo sehe ich, welches Material nachgekauft werden muss?",
      a: "Im Reiter „To buy“ auf der Seite „Stock“. Er sammelt die Artikel, die ihren Mindestbestand erreicht haben, mit geschätzten Kosten. Mit „Copy the list“ oder „Print the list“ nehmen Sie die Liste mit.",
    },
    {
      q: "Wie oft sollte ein Salon Inventur machen?",
      a: "Die Lektion schlägt das Ende jedes Monats vor. Zählen Sie, was im Schrank steht, tragen Sie die Zahl bei jedem Artikel unter „Count“ ein und drücken Sie „Update the count“.",
    },
    {
      q: "Kann ich sehen, wer etwas aus dem Lager genommen hat?",
      a: "Ja. Der Reiter „History“ zeigt, wer wann Ware eingebucht oder entnommen hat. Stimmt eine Menge nicht, sehen Sie dort, woher die Änderung kommt.",
    },
    {
      q: "Wofür sind die QR-Etiketten für Schränke?",
      a: "Unter „Cupboards & labels“ legen Sie Schränke und Regale an und drucken QR-Etiketten zum Aufkleben. Scannen Sie beim Einscannen zuerst das Schranketikett, werden die Artikel dort abgelegt, und alle wissen, wo was steht.",
    },
  ],
  related: ["chi-nhanh", "tong-quan", "san-pham-don-hang", "nhan-vien"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/xuat-excel/${name}.webp`;
const shot = (name: string) => `/wiki/xuat-excel/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-umsatz-nach-excel-exportieren",
  lesson: "xuat-excel",
  category: "salon",
  title: "Salon-Umsatz nach Excel exportieren: Umsatztabelle, Kundenliste und Bestellungen herunterladen",
  metaTitle: "Salon-Umsatz nach Excel exportieren: Kunden und Bestellungen",
  metaDescription:
    "So laden Sie Umsatztabelle, Kundenliste und Produktbestellungen Ihres Salons aus VaraaAi als Excel-Datei für den Steuerberater und halten Kundendaten privat.",
  keyword: "Umsatz nach Excel exportieren",
  keywords: [
    "Umsatz Export Excel Salon",
    "Kundenliste nach Excel exportieren",
    "Bestellungen als CSV exportieren",
    "Salonzahlen für den Steuerberater",
    "Umsatz pro Mitarbeiter in Excel",
    "was steht in der Umsatztabelle",
  ],
  excerpt: "Drei Download-Schaltflächen auf drei Seiten: Umsatz, Kunden und Bestellungen. Wählen Sie zuerst Zeitraum und Gruppe, denn die Datei enthält genau das, was Sie gerade sehen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chu-salon-va-khach-ben-quay-da-cam-thach"),
    alt: "Ein Mann im Sakko und eine Frau in weißer Bluse lachen gemeinsam an einem Marmortresen mit einer großen Blumenvase, sie hält ihr Handy in der Hand",
  },
  takeaways: [
    "Den Umsatz laden Sie unter „Income management“ herunter: Zeitraum wählen, **„Spreadsheet“** drücken, dann **„Download (Excel)“**.",
    "Die Umsatzdatei hat **eine Zeile pro Buchung**, Bargeld, Bank, MobilePay, Gutschein und Trinkgeld in eigenen Spalten und unter jeder Mitarbeiterin eine Summenzeile.",
    "Die Kundendatei enthält **genau die gewählte Gruppe**. Für alle Kunden wählen Sie „All“, bevor Sie „Export to Excel (CSV)“ drücken.",
    "Auch die Seite mit den Produktbestellungen hat eine Schaltfläche „Export to Excel (CSV)“, sobald der Salon Bestellungen hat.",
    "Die Dateien enthalten Namen und Telefonnummern von Kunden. **Geben Sie sie nur an Personen weiter, die sie wirklich brauchen**, etwa Ihren Steuerberater.",
  ],
  intro: [
    "Am Monatsende wollen Salonbetreiber den Umsatz meist aus einem von zwei Gründen nach Excel exportieren: Das Steuerbüro fragt nach Zahlen, oder Sie möchten selbst nachrechnen, auf Ihre eigene Art. In VaraaAi lassen sich Umsatz, Kundenliste und Bestellungen herunterladen, und die Dateien öffnen sich direkt in Excel.",
    "Diese Anleitung folgt der Lektion „Excel exports: income, customers, orders“ der VaraaAi Academy. Danach wissen Sie, wo die drei Download-Schaltflächen liegen, was jede Datei enthält und was Sie vor dem Drücken auswählen, damit die Datei genau das enthält, was Sie brauchen.",
  ],
  sections: [
    {
      id: "wozu-exportieren",
      title: "Wann Sie die Zahlen Ihres Salons auf dem eigenen Computer brauchen",
      blocks: [
        { p: "Das Unternehmens-Dashboard zeigt Umsatz und Kunden schon auf dem Bildschirm. Manche Aufgaben kann der Bildschirm aber nicht für Sie erledigen." },
        {
          ul: [
            "**Zahlen zum Monatsende an den Steuerberater schicken.** Ihr Steuerbüro braucht keinen Zugang zu Ihrem Salon, sondern eine Datei mit jeder Zahlung, aufgeteilt nach Zahlungsart.",
            "**Selbst rechnen.** In Excel fügen Sie Spalten hinzu, filtern und summieren, wie Sie möchten, was eine feste Berichtsseite nicht erlaubt.",
            "**Eine Kopie jedes Zeitraums aufbewahren.** Laden Sie die Umsatztabelle einmal im Monat herunter und legen Sie sie in einem Ordner ab, dann ist sie da, wenn Sie später etwas prüfen möchten.",
          ],
        },
        { p: "Die Datei ist nur so genau wie die Zahlen im System. Der Umsatz stammt aus den Berichten, die Mitarbeiterinnen nach jeder Buchung abgeben, wie in der Anleitung zu den [Umsatzberichten der Mitarbeiter](lesson:doanh-thu-nhan-vien) beschrieben. Prüfen Sie deshalb die Berichte des Zeitraums, bevor Sie die Tabelle herunterladen und weitergeben." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutsche Ansicht ist genauso aufgebaut. Der Menüpunkt „Kunden“ ist auf Deutsch; die Umsatzseite, die Seite mit den Produktbestellungen und alle Schaltflächen zum Herunterladen zeigen ihre Beschriftungen auch in der deutschen Ansicht auf Englisch. Hier stehen sie so, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "drei-dateien",
      title: "Drei Dateien zum Herunterladen: Umsatz, Kundenliste und Bestellungen",
      blocks: [
        { p: "Jede Art von Daten liegt auf einer eigenen Seite des Dashboards und hat ihre eigene Download-Schaltfläche:" },
        {
          table: {
            head: ["Daten", "Wohin, was drücken", "Was in der Datei steht"],
            rows: [
              ["Umsatz", "„Income management“, Zeitraum wählen, „Spreadsheet“, dann „Download (Excel)“", "Eine Zeile pro Buchung, eine Summenzeile unter jeder Mitarbeiterin"],
              ["Kunden", "„Kunden“, Gruppe wählen, dann „Export to Excel (CSV)“", "Name, Telefonnummer, Zahl der Besuche und Umsatz der gewählten Gruppe"],
              ["Bestellungen", "Seite „Product orders“, dann „Export to Excel (CSV)“", "Die Produktbestellungen des Salons"],
            ],
          },
        },
        { note: "Auf den Seiten für Kunden und Bestellungen heißt die Schaltfläche „Export to Excel (CSV)“. CSV ist ein einfaches Tabellenformat, das Excel und andere Tabellenprogramme ohne Weiteres öffnen.", kind: "info", title: "Was CSV bedeutet" },
      ],
    },
    {
      id: "inhalt-umsatzdatei",
      title: "Was in der Umsatztabelle des Salons steht",
      blocks: [
        { p: "Sie sehen die Tabelle auf dem Bildschirm, bevor Sie sie herunterladen. Die Ansicht „Spreadsheet“ gruppiert die Buchungen nach Mitarbeiterin: oben der Name, dann eine Zeile pro Buchung mit Datum und Uhrzeit, Kundin und Leistung, am Ende eine Summenzeile „Total“. Eine kleine Zeile über der Tabelle erinnert daran, dass ein Tipp auf eine Zeile die Buchungen dieses Tages zeigt." },
        { img: { src: shot("income-spreadsheet-by-staff-member"), alt: "Englische Umsatztabelle der Mitarbeiterin Emma mit Spalten für Datum, Kundin und Leistung, einer Buchung für Gel-Maniküre und der golden umrandeten Summenzeile", caption: "Die Ansicht „Spreadsheet“: ein Block pro Mitarbeiterin, eine Zeile pro Buchung, am Ende jedes Blocks die Zeile „Total“." } },
        { p: "Die heruntergeladene Excel-Datei behält diesen Aufbau und ergänzt, was das Steuerbüro am meisten braucht: die Beträge, aufgeteilt nach Zahlungsart." },
        {
          table: {
            head: ["In der Datei", "Wofür es gut ist"],
            rows: [
              ["Eine Zeile pro Buchung", "Jede Zahlung mit Kasse oder Kontoauszug abgleichen"],
              ["Bargeld, Bank, MobilePay und Gutschein in eigenen Spalten", "Wissen, was in der Kasse liegt und was auf dem Konto angekommen ist"],
              ["Trinkgeld in eigener Spalte", "Am Monatsende das Trinkgeld jeder Person zusammenzählen"],
              ["Eine Summenzeile unter jeder Mitarbeiterin", "Sehen, wie viel jede Person im Zeitraum eingenommen hat"],
            ],
          },
        },
        { p: "Die Zahlungsart in der Datei ist die, die beim Bezahlen gewählt wurde. Wird am Tresen die falsche gewählt, stimmt auch die Datei nicht. Der Zahlungsschritt aus der Anleitung zum [Kassieren und zu Rechnungen am Tresen](lesson:thanh-toan-hoa-don) verdient deshalb Sorgfalt." },
        { note: "Welche Unterlagen Ihre Buchhaltung braucht und wie lange Sie sie aufbewahren müssen, klären Sie mit Ihrem Steuerberater. Die Excel-Datei ist eine Übersicht Ihrer Buchungen aus VaraaAi, die Sie dafür weitergeben können.", kind: "info", title: "Fragen Sie Ihr Steuerbüro" },
      ],
    },
    {
      id: "kundenliste-exportieren",
      title: "Kundenliste nach Excel exportieren: erst die Gruppe wählen",
      blocks: [
        { p: "Hier passiert der häufigste Fehler. Die Schaltfläche „Export to Excel (CSV)“ auf der Kundenseite lädt nicht automatisch alle Kunden herunter. Sie lädt **genau die Gruppe, die in der Reihe darüber ausgewählt ist**, zum Beispiel „All“, „New“ oder „Haven't been back“." },
        { p: "Das ist praktisch, wenn Sie nur eine Gruppe brauchen. Wählen Sie „Haven't been back“ und exportieren Sie, dann haben Sie eine Liste der Kunden, die sich einzuladen lohnt. Jede Zeile enthält Name, Telefonnummer, Zahl der Besuche und Umsatz." },
        { p: "Die Kundengruppen erklärt die Anleitung zur [digitalen Kundenkartei](lesson:khach-hang) genauer. Wollen Sie einer Gruppe nur ein Angebot schicken, brauchen Sie die Datei gar nicht: Neben der Export-Schaltfläche steht „Email this group“, und wie Sie die Nachricht schreiben, zeigt die Anleitung zu [Werbe-E-Mails](lesson:email-marketing)." },
        { note: "Schauen Sie vor dem Exportieren noch einmal auf die Gruppenschaltflächen. Die hervorgehobene Gruppe landet in der Datei. Für alle Kunden tippen Sie zuerst auf „All“.", kind: "tip", title: "Gewählte Gruppe prüfen" },
      ],
    },
    {
      id: "dateien-vertraulich",
      title: "Dateien mit Kundendaten vertraulich behandeln",
      blocks: [
        { p: "Im Dashboard liegen die Daten hinter der Anmeldung des Salons. Nach dem Herunterladen fällt dieser Schutz weg: Wer die Datei hat, kann Namen und Telefonnummern der Kunden lesen." },
        { note: "Diese Dateien enthalten Kundendaten. Geben Sie sie nur an Personen weiter, die sie wirklich brauchen, etwa Ihren Steuerberater. Stellen Sie sie nicht in soziale Netzwerke und schicken Sie sie nicht an Kunden.", kind: "warn", title: "Der Hinweis der Lektion" },
        { p: "Aus diesem Hinweis folgen ein paar Gewohnheiten:" },
        {
          ul: [
            "Braucht das Steuerbüro nur die Umsatztabelle, schicken Sie nur die Umsatztabelle und nicht die Kundenliste dazu.",
            "Schicken Sie die Datei an eine bestimmte Person, nicht in den Gruppenchat des Salons.",
            "Laden Sie auf einem gemeinsam genutzten Salon-Computer herunter, löschen Sie die Datei danach aus dem Download-Ordner.",
          ],
        },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Export nach Excel",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Sie finden „Download (Excel)“ nicht", "Die Schaltfläche liegt unter „Income management“ in derselben Reihe wie „Spreadsheet“ und „List“, unter den Zeitraum-Schaltflächen"],
              ["In der Umsatzdatei fehlen die ersten Tage des Monats", "Den gewählten Zeitraum prüfen, etwa „This month“, und erneut herunterladen"],
              ["In der Kundendatei stehen weniger Personen als erwartet", "Eine kleine Gruppe ist ausgewählt. Auf „All“ tippen und erneut exportieren"],
              ["Auf der Bestellseite gibt es nichts zu exportieren", "Die Bestelldatei hat erst Inhalt, wenn der Salon Produktbestellungen hat"],
            ],
          },
        },
        { img: { src: shot("orders-export-to-excel-csv"), alt: "Englische Seite der Produktbestellungen mit der golden umrandeten Schaltfläche zum Export nach Excel unter dem Suchfeld und über einer bestätigten Bestellung über 18,00 Euro", caption: "Auf der Bestellseite liegt „Export to Excel (CSV)“ direkt unter dem Suchfeld, über der Liste der Bestellungen." } },
        { p: "Verkauft der Salon noch keine Produkte, brauchen Sie die dritte Datei nicht. Möchten Sie auf Ihrer Salonseite einen kleinen Shop eröffnen, zeigt die Anleitung zum [Verkauf von Produkten im Salon](lesson:san-pham-don-hang), wie Sie Produkte anlegen und jede Bestellung bearbeiten." },
      ],
    },
  ],
  howTo: {
    title: "Salon-Umsatz, Kundenliste und Bestellungen nach Excel exportieren: die Schritte",
    id: "excel-export-schritte",
    after: "drei-dateien",
    lead: "Die sechs Schritte gehen nacheinander durch drei Seiten des Dashboards, in der Reihenfolge des Lektionsvideos.",
    steps: [
      {
        name: "„Income management“ öffnen und den Zeitraum wählen",
        text: "Tippen Sie im Unternehmens-Dashboard auf „Income management“. Wählen Sie in der oberen Reihe den Zeitraum, etwa „This month“. Die Datei enthält nur Buchungen aus diesem Zeitraum, wählen Sie ihn also vor dem nächsten Schritt.",
        image: { src: shot("choose-period-this-month"), alt: "Englische Umsatzseite mit der golden umrandeten Schaltfläche für diesen Monat in der Reihe der Zeiträume von heute bis zum letzten Monat" },
      },
      {
        name: "„Spreadsheet“ drücken",
        text: "Drücken Sie „Spreadsheet“. Der Bildschirm wechselt zu einer Tabelle, in der jede Buchung unter ihrer Mitarbeiterin steht, mit einer Summenzeile. Schauen Sie kurz, ob die Zahlen des Zeitraums vollständig sind.",
        image: { src: shot("press-spreadsheet"), alt: "Die Schaltflächen zum Herunterladen, für die Tabellenansicht und die Listenansicht auf der englischen Umsatzseite, die Tabellenansicht golden umrandet" },
      },
      {
        name: "„Download (Excel)“ drücken",
        text: "Drücken Sie „Download (Excel)“ links neben „Spreadsheet“. Die Datei wird sofort heruntergeladen und öffnet sich in Excel. Jede Buchung ist eine Zeile, unter jeder Mitarbeiterin steht eine Summenzeile.",
        image: { src: shot("download-excel-button"), alt: "Die golden umrandete Schaltfläche zum Herunterladen als Excel über der Umsatztabelle der Mitarbeiterin Emma mit einer Buchung für Gel-Maniküre" },
      },
      {
        name: "„Kunden“ öffnen und die Gruppe wählen",
        text: "Tippen Sie auf „Kunden“. Tippen Sie in der Reihe der Gruppen auf die Gruppe, die Sie herunterladen möchten, etwa „All“, „New“ oder „Haven't been back“. Die Datei enthält genau diese Gruppe, überspringen Sie den Schritt also nicht.",
        image: { src: shot("choose-customer-group-before-export"), alt: "Englische Kundenseite mit den golden umrandeten Gruppenschaltflächen für alle Kunden, VIP und Stammkunden, darunter Suchfeld und Export-Schaltfläche" },
      },
      {
        name: "„Export to Excel (CSV)“ drücken",
        text: "Drücken Sie „Export to Excel (CSV)“ unter dem Suchfeld. Die heruntergeladene Liste enthält Name, Telefonnummer, Zahl der Besuche und Umsatz jeder Person in der gewählten Gruppe.",
        image: { src: shot("customers-export-to-excel-csv"), alt: "Die golden umrandete Schaltfläche zum Export nach Excel auf der englischen Kundenseite, direkt über der goldenen Schaltfläche zum Anschreiben der Gruppe" },
      },
      {
        name: "Die Bestellungen öffnen und „Export to Excel (CSV)“ drücken",
        text: "Hat der Salon Produktbestellungen, öffnen Sie im Menü den Punkt für Bestellungen, direkt unter den Produkten. Es erscheint die Seite „Product orders“. Scrollen Sie zum Suchfeld und drücken Sie darunter „Export to Excel (CSV)“, um die Liste der Bestellungen herunterzuladen.",
        image: { src: shot("product-orders-page"), alt: "Englische Seite der Produktbestellungen, im Menü ist der Punkt für Bestellungen zwischen Produkten und Lager ausgewählt, darunter der Zeitraum von 30 Tagen und die Kachel für offene Bestellungen" },
      },
    ],
  },
  faq: [
    {
      q: "Wo ist in VaraaAi die Schaltfläche, um den Umsatz nach Excel herunterzuladen?",
      a: "Die Schaltfläche „Download (Excel)“ liegt unter „Income management“. Wählen Sie den Zeitraum, drücken Sie „Spreadsheet“, um jede Buchung pro Mitarbeiterin zu sehen, und dann „Download (Excel)“.",
    },
    {
      q: "Was steht in der Excel-Datei mit dem Salon-Umsatz?",
      a: "Jede Buchung ist eine Zeile. Die Beträge sind auf Bargeld, Bank, MobilePay, Gutschein und Trinkgeld aufgeteilt. Unter jeder Mitarbeiterin steht eine Summenzeile.",
    },
    {
      q: "Welche Kunden stehen in der exportierten Kundenliste?",
      a: "Genau die Gruppe, die auf der Kundenseite ausgewählt ist, wenn Sie „Export to Excel (CSV)“ drücken. Für alle Kunden wählen Sie vorher die Gruppe „All“.",
    },
    {
      q: "Welche Spalten hat die Kundenliste?",
      a: "Name, Telefonnummer, Zahl der Besuche und Umsatz jeder Person. Weil die Datei Kontaktdaten enthält, muss sie vertraulich bleiben.",
    },
    {
      q: "Kann ich meine Produktbestellungen exportieren?",
      a: "Ja. Sobald der Salon Produktbestellungen hat, öffnen Sie die Seite „Product orders“ und drücken „Export to Excel (CSV)“, um die Liste herunterzuladen.",
    },
    {
      q: "An wen darf ich die Excel-Dateien des Salons schicken?",
      a: "Nur an Personen, die sie wirklich brauchen, etwa an Ihren Steuerberater. Die Dateien enthalten Namen und Telefonnummern von Kunden, stellen Sie sie also nicht in soziale Netzwerke und verteilen Sie sie nicht weiter.",
    },
  ],
  related: ["doanh-thu-nhan-vien", "khach-hang", "thanh-toan-hoa-don", "san-pham-don-hang"],
};

export default article;

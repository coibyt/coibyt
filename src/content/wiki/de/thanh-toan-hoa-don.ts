import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thanh-toan-hoa-don/${name}.webp`;
const shot = (name: string) => `/wiki/thanh-toan-hoa-don/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "kassensoftware-friseur-salon-rechnung-qr-code",
  lesson: "thanh-toan-hoa-don",
  category: "salon",
  title: "Kassensoftware für Friseur und Salon: Zahlung an der Kasse erfassen und die Rechnung per E-Mail oder QR-Code senden",
  metaTitle: "Kassensoftware Friseur: Zahlung erfassen, Rechnung senden",
  metaDescription:
    "So kassieren Nagel-, Friseur- und Spa-Salons bei VaraaAi: Rechnungsangaben eintragen, Zahlungsart wählen, Rechnung per E-Mail senden oder als QR-Code zeigen.",
  keyword: "Kassensoftware Friseur",
  keywords: [
    "Kasse im Nagelstudio",
    "an der Kasse bezahlen im Salon",
    "Rechnung für Kundin im Kosmetikstudio",
    "Rechnung per E-Mail an Kundschaft",
    "Rechnung als QR-Code im Salon",
    "Barzahlung, Überweisung und Gutschein erfassen",
  ],
  excerpt: "Rechnungsangaben einmal eintragen, danach braucht jede Kundin nur ein paar Tipps: Buchung öffnen, „Pay at the counter“, Zahlungsart wählen, Rechnung senden.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-va-nhan-vien-cam-dien-thoai-tai-quay-salon"),
    alt: "Eine rothaarige Frau und ein blonder Mann im Anzug stehen zu beiden Seiten des Marmortresens eines Salons, beide halten ein Handy und lächeln",
  },
  takeaways: [
    "Einmal vorab: die **„Rechnungsangaben“** in den Einstellungen ausfüllen. Solange sie fehlen, lassen sich Zahlungen nicht bestätigen.",
    "Kommt eine Kundin zum Bezahlen: „Buchungen“ öffnen, ihre Buchung antippen und **„Pay at the counter“** drücken.",
    "Es gibt drei Zahlungsarten: **„Cash“, „Bank transfer“ und „Gift card“**. Wählen Sie die richtige, damit Ihre Einnahmenberichte stimmen.",
    "Nach „Confirm payment“ zeigt der Bildschirm „Payment confirmed“ mit der Rechnungsnummer.",
    "Drei Wege zur Kundin: „View / download invoice“, ihre E-Mail mit „Send“ oder „Show QR code“ zum Scannen.",
  ],
  intro: [
    "Wer als Salonbetreiberin nach Kassensoftware für den Friseursalon oder das Nagelstudio sucht, braucht selten eine komplizierte Kasse. An der Kasse sollen drei Dinge reibungslos laufen: wissen, wie viel die Kundin zahlt, festhalten, wie sie gezahlt hat, und eine ordentliche Rechnung übergeben. Liegt der Termin schon in VaraaAi, beginnen alle drei bei der Buchung der Kundin, denn Leistung und Preis stehen bereits darin.",
    "Diese Anleitung folgt der Lektion „Checkout and invoices“ der VaraaAi Academy. Sie tragen Ihre Rechnungsangaben ein, erfassen eine Zahlung von Anfang bis Ende und schicken jeder Kundin die Rechnung auf dem Weg, der ihr passt.",
  ],
  sections: [
    {
      id: "warum-an-der-kasse-erfassen",
      title: "Warum Sie Zahlungen direkt an der Kasse aus der Buchung erfassen",
      blocks: [
        { p: "In vielen Salons wird an der Kasse kassiert und die Abrechnung am Abend aus dem Gedächtnis geschrieben. In diesen paar Stunden schleichen sich Fehler ein: eine vergessene Überweisung, ein Gutschein, der als Bargeld in Erinnerung bleibt. Wer die Zahlung erfasst, während die Kundin noch am Tresen steht, legt die Zahlen fest, solange alles vor einem liegt." },
        { p: "Aus der Buchung heraus spart es auch Tipparbeit. Leistung, Preis und Name der Kundin stehen schon im Kalender. Sie prüfen den Betrag, wählen die Zahlungsart und bestätigen, alles mit wenigen Tipps." },
        { p: "Auch die Kundin hat etwas davon. Sie bekommt die Rechnung aufs Handy oder ins Postfach, mit Firmenname, Adresse und Steuernummer des Salons. Wer einen Beleg braucht, hat sofort eine klare Rechnung, statt auf eine handgeschriebene zu warten." },
        { note: "Dieser Artikel behandelt keine steuerlichen Anforderungen an Kassensysteme, etwa die Kassensicherungsverordnung (KassenSichV) mit technischer Sicherheitseinrichtung (TSE) in Deutschland oder vergleichbare Regeln in Österreich und der Schweiz. Ob und wie Sie die Kasse von VaraaAi in Ihrem Salon einsetzen dürfen, klären Sie bitte mit Ihrer Steuerberatung.", kind: "warn", title: "Steuerliche Kassenpflichten" },
      ],
    },
    {
      id: "rechnungsangaben",
      title: "Die Rechnungsangaben Ihres Salons: einmalig vor der ersten Zahlung",
      blocks: [
        { p: "Füllen Sie vor der ersten Zahlung die „Rechnungsangaben“ in den Einstellungen aus. Der Hinweis auf dem Bildschirm sagt es deutlich: Erst danach lässt sich an der Kasse eine Rechnung ausstellen. Es gibt vier Felder:" },
        {
          table: {
            head: ["Feld", "Was Sie eintragen", "Beispielsalon im Video"],
            rows: [
              ["„Firmenname“", "Der offizielle Name des Unternehmens, der vom Namen auf dem Schild abweichen kann", "Lumi Beauty SARL"],
              ["„Firmenadresse“", "Die eingetragene Anschrift des Unternehmens", "10 Rue de Rivoli, 75004 Paris"],
              ["„Handelsregister-/Steuernummer“", "Die Nummer, die Ihr Unternehmen bei Registrierung oder Finanzamt erhalten hat", "FR 00 000 000 000"],
              ["„MwSt. (%)“", "Der Mehrwertsteuersatz, der für Ihre Leistungen gilt", "20"],
            ],
          },
        },
        { img: { src: shot("invoice-details-company-name-address"), alt: "Englischer Bereich der Einstellungen für Rechnungsangaben mit dem Feld für den Firmennamen, dem golden umrandeten Feld für die Firmenadresse, Steuernummer, Mehrwertsteuer und der Schaltfläche zum Speichern" } },
        { p: "Diese vier Angaben stehen auf jeder Rechnung des Salons. Übernehmen Sie sie aus Ihren Unterlagen, statt sie aus dem Gedächtnis zu tippen. Drücken Sie zum Schluss „Rechnungsangaben speichern“." },
        { note: "Mehrwertsteuersätze und Pflichtangaben auf Rechnungen unterscheiden sich von Land zu Land. Die 20 im Video sind nur das Beispiel des Beispielsalons. Fragen Sie Ihre Steuerberatung oder das Finanzamt, welche Werte für Ihren Salon in Deutschland, Österreich oder der Schweiz richtig sind.", kind: "warn", title: "Steuerregeln sind je nach Land verschieden" },
        { p: "Dieser Teil kommt auch in der Anleitung zu den [Stornierungsbedingungen im Salon](lesson:thanh-toan-chinh-sach) vor, wo Sie außerdem die Stornofrist und die Bankdaten für Überweisungen einstellen." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutschen Seiten sind genauso aufgebaut. Die Rechnungsangaben in den Einstellungen sind auf Deutsch beschriftet, die Kasse in den Buchungsdetails erscheint noch auf Englisch. In dieser Anleitung steht jeweils die Beschriftung, die Sie in der deutschen Ansicht sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "zahlungsarten",
      title: "Barzahlung, Überweisung und Gutschein erfassen",
      blocks: [
        { p: "Die Kasse bietet unter „Payment method“ drei Möglichkeiten. Wählen Sie die, die dazu passt, wie die Kundin gerade bezahlt hat:" },
        {
          table: {
            head: ["Zahlungsart", "Wann Sie sie wählen"],
            rows: [
              ["„Cash“", "Die Kundin zahlt bar an der Kasse"],
              ["„Bank transfer“", "Die Kundin zahlt über die Bank, zum Beispiel per Überweisung"],
              ["„Gift card“", "Die Kundin zahlt mit einem Gutschein des Salons"],
            ],
          },
        },
        { img: { src: shot("payment-method-cash-bank-transfer-gift-card"), alt: "Englisches Kassenfenster mit einer Entspannungsmassage für 70 Euro, einer Summe von 70 Euro und den Zahlungsarten bar, Überweisung und Gutschein, die Überweisung golden umrandet" } },
        { p: "Die richtige Zahlungsart hält Ihre Einnahmenberichte genau. Am Abend sollte das Bargeld in der Kasse zur Summe aller Zahlungen mit „Cash“ passen. Eine einzige falsche Auswahl, und die Kasse stimmt nicht, ohne dass Sie wissen, warum." },
        { p: "Über der Zahlungsart stehen die Leistung mit Preis und die Zeile „Total“. Sie können den Preis bei Bedarf ändern, etwa wenn die Kundin gegenüber der Buchung etwas dazugenommen oder weggelassen hat. Darunter steht „Add info to the receipt“ für eine Notiz zu dieser Zahlung." },
        { p: "Verkauft der Salon noch keine Gutscheine, zeigt die Lektion zu [Gutscheinen im Salon](lesson:the-qua-tang-salon), wie Sie sie einrichten." },
      ],
    },
    {
      id: "rechnung-senden",
      title: "Drei Wege, die Rechnung zu übergeben: herunterladen, E-Mail oder QR-Code",
      blocks: [
        { p: "Nach „Confirm payment“ zeigt der Bildschirm „Payment confirmed“ mit Rechnungsnummer und Betrag. Direkt darunter gibt es drei Wege, die Rechnung zur Kundin zu bringen:" },
        {
          table: {
            head: ["Weg", "Was Sie tun", "Passt für"],
            rows: [
              ["Rechnung öffnen", "„View / download invoice“ drücken", "Die Rechnung prüfen oder die Datei herunterladen"],
              ["E-Mail", "Unter „Email the invoice“ die E-Mail der Kundin eintragen und „Send“ drücken", "Kundinnen, die die Rechnung im Postfach aufbewahren oder weiterleiten möchten"],
              ["QR-Code", "„Show QR code“ drücken und die Kundin den Bildschirm scannen lassen", "Kundinnen, die die Rechnung sofort aufs Handy möchten, ohne E-Mail"],
            ],
          },
        },
        { img: { src: shot("payment-confirmed-view-download-invoice"), alt: "Englischer Bildschirm mit bestätigter Zahlung, Rechnungsnummer und 70 Euro, der golden umrandeten Schaltfläche zum Ansehen oder Herunterladen der Rechnung, dem E-Mail-Feld und der Schaltfläche für den QR-Code" } },
        { p: "Der QR-Code ist am schnellsten, solange die Kundin vor Ihnen steht: Sie scannt, die Rechnung öffnet sich auf ihrem Handy, und Sie müssen keine E-Mail-Adresse erfragen und eintippen. Wie das Scannen und spätere Öffnen aus Sicht der Kundin aussieht, beschreibt die Anleitung zur [Salon-Rechnung per QR-Code](lesson:hoa-don)." },
        { img: { src: shot("show-qr-code-for-invoice"), alt: "Englischer Bildschirm mit bestätigter Zahlung und der golden umrandeten Schaltfläche für den QR-Code unter der Schaltfläche für die Rechnung und dem E-Mail-Feld" } },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen an der Kasse",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Sie wollen bestätigen, aber die Seite verlangt Rechnungsangaben", "In den Einstellungen die „Rechnungsangaben“ vervollständigen und „Rechnungsangaben speichern“ drücken. Dann zurückkehren und die Zahlung bestätigen"],
              ["Der kassierte Betrag weicht vom Buchungspreis ab", "Den Preis in der Kasse ändern, bevor Sie „Confirm payment“ drücken"],
              ["Die Kundin möchte keine E-Mail", "„Show QR code“ drücken, damit sie die Rechnung scannen und herunterladen kann"],
              ["Die Kundin zahlt mit Gutschein", "Unter „Payment method“ die Option „Gift card“ wählen"],
              ["Sie brauchen eine Notiz zu dieser Zahlung", "Sie in „Add info to the receipt“ eintragen"],
            ],
          },
        },
        { p: "Die Kasse hält fest, was die Kundin gezahlt hat. Hat der Salon mehrere Mitarbeiter und möchten Sie wissen, was jede Person eingenommen hat, Trinkgeld eingeschlossen, lesen Sie die Anleitung zum [Umsatz pro Mitarbeiter](lesson:doanh-thu-nhan-vien). Alles Weitere im Kalender, vom Eintragen von Terminen bis zum Markieren von Nichterscheinen, steht in der Anleitung zum [Terminkalender im Salon](lesson:lich-hen)." },
      ],
    },
  ],
  howTo: {
    title: "Kundin abkassieren und Rechnung senden bei VaraaAi: die Schritte",
    id: "kasse-schritte",
    after: "rechnungsangaben",
    lead: "Den ersten Schritt erledigen Sie einmal. Die nächsten fünf wiederholen sich bei jeder Kundin, die zum Bezahlen kommt, in der Reihenfolge des Lektionsvideos.",
    steps: [
      {
        name: "Die „Rechnungsangaben“ in den Einstellungen ausfüllen",
        text: "Öffnen Sie „Einstellungen“ und scrollen Sie zu „Rechnungsangaben“. Tragen Sie „Firmenname“, „Firmenadresse“, „Handelsregister-/Steuernummer“ und „MwSt. (%)“ ein und drücken Sie „Rechnungsangaben speichern“. Das machen Sie nur einmal.",
        image: { src: shot("vat-and-save-invoice-details"), alt: "Englische Felder für Firmenadresse, Steuernummer und Mehrwertsteuer, das Mehrwertsteuerfeld golden umrandet, darunter die Schaltfläche zum Speichern der Rechnungsangaben" },
      },
      {
        name: "„Buchungen“ öffnen und die Buchung der Kundin antippen",
        text: "Ist die Kundin bedient und kommt an die Kasse, öffnen Sie „Buchungen“ und tippen ihre Buchung an. Die Details zeigen Leistung, Uhrzeit und den zu kassierenden Betrag.",
        image: { src: shot("open-the-customers-booking"), alt: "Englische Tagesansicht mit drei Mitarbeiterinnen und der golden umrandeten Buchung einer Entspannungsmassage für Sofia Rossi von 10:45 bis 11:45 in der Spalte von Léa" },
      },
      {
        name: "„Pay at the counter“ drücken",
        text: "Drücken Sie in den Buchungsdetails „Pay at the counter“. Die Kasse öffnet sich mit Leistung und Preis aus der Buchung, Sie tippen also nichts neu ein.",
        image: { src: shot("pay-at-the-counter-in-booking-details"), alt: "Englische Buchungsdetails einer Entspannungsmassage mit 70 Euro zu kassieren und der golden umrandeten Schaltfläche zum Bezahlen an der Kasse neben der Schaltfläche für erledigt" },
      },
      {
        name: "Summe prüfen und die „Payment method“ wählen",
        text: "Sehen Sie sich die Zeile „Total“ an und ändern Sie den Preis, falls nötig. Wählen Sie dann unter „Payment method“ „Cash“, „Bank transfer“ oder „Gift card“, so wie die Kundin gerade bezahlt hat.",
        image: { src: shot("check-total-before-payment"), alt: "Englisches Kassenfenster mit der Zeile Entspannungsmassage zu 70 Euro und der golden umrandeten Gesamtsumme von 70 Euro, darunter die Zahlungsarten" },
      },
      {
        name: "„Confirm payment“ drücken",
        text: "Ergänzen Sie bei Bedarf eine Notiz in „Add info to the receipt“. Drücken Sie dann „Confirm payment“. Der Bildschirm zeigt „Payment confirmed“ mit der Rechnungsnummer.",
        image: { src: shot("add-info-to-receipt-confirm-payment"), alt: "Englisches Kassenfenster mit dem Feld für eine Notiz zum Beleg und der golden umrandeten schwarzen Schaltfläche zum Bestätigen der Zahlung neben Abbrechen" },
      },
      {
        name: "Die Rechnung an die Kundin senden",
        text: "Drücken Sie „View / download invoice“, um die Rechnung zu öffnen. Zum Versenden tragen Sie unter „Email the invoice“ die E-Mail der Kundin ein und drücken „Send“. Oder Sie drücken „Show QR code“: Die Kundin scannt, und die Rechnung öffnet sich auf ihrem Handy.",
        image: { src: shot("email-the-invoice-send"), alt: "Englischer Bildschirm mit bestätigter Zahlung, dem golden umrandeten Feld zum Mailen der Rechnung mit Senden-Schaltfläche, darunter QR-Code und Schließen" },
      },
    ],
  },
  faq: [
    {
      q: "Was muss ich tun, bevor ich bei VaraaAi die erste Zahlung bestätige?",
      a: "Füllen Sie in den Einstellungen die Rechnungsangaben aus: Firmenname, Firmenadresse, Register- oder Steuernummer und Mehrwertsteuer. Sie stehen auf der Rechnung. Solange sie fehlen, lassen sich Zahlungen nicht bestätigen, und die Seite erinnert Sie daran, sie zuerst in den Einstellungen einzutragen.",
    },
    {
      q: "Wie viele Zahlungsarten kann ich an der Kasse wählen?",
      a: "Drei: „Cash“, „Bank transfer“ und „Gift card“, also bar, Überweisung und Gutschein. Wählen Sie die, die dazu passt, wie die Kundin bezahlt hat, damit Ihre Einnahmenberichte stimmen.",
    },
    {
      q: "Wie bekommt die Kundin die Rechnung sofort aufs Handy?",
      a: "Drücken Sie nach dem Bestätigen der Zahlung „Show QR code“ und lassen Sie die Kundin scannen. Die Rechnung öffnet sich auf ihrem Handy. Sie können auch ihre E-Mail eintragen und „Send“ drücken.",
    },
    {
      q: "Kann ich den Preis an der Kasse ändern?",
      a: "Ja. Die Kasse zeigt die Summe aus der Buchung, und Sie können den Preis bei Bedarf ändern, bevor Sie „Confirm payment“ drücken.",
    },
    {
      q: "Erfüllt die Kasse von VaraaAi die KassenSichV mit TSE?",
      a: "Darauf geht dieser Artikel nicht ein. Er zeigt nur, wie Sie Zahlungen erfassen und Rechnungen senden. Welche steuerlichen Anforderungen an Kassensysteme für Ihren Salon gelten, in Deutschland, Österreich oder der Schweiz, klären Sie bitte mit Ihrer Steuerberatung.",
    },
    {
      q: "Welchen Mehrwertsteuersatz trage ich auf Salonrechnungen ein?",
      a: "Den Wert für „MwSt. (%)“ tragen Sie unter „Rechnungsangaben“ selbst ein. Die Sätze unterscheiden sich von Land zu Land, fragen Sie also Ihre Steuerberatung oder das Finanzamt, welcher für Ihren Salon gilt.",
    },
  ],
  related: ["lich-hen", "doanh-thu-nhan-vien", "thanh-toan-chinh-sach", "the-qua-tang-salon"],
};

export default article;

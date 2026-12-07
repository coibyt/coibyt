import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/thanh-toan-chinh-sach/${name}.webp`;
const shot = (name: string) => `/wiki/thanh-toan-chinh-sach/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "stornierungsbedingungen-salon-ueberweisung-rechnung",
  lesson: "thanh-toan-chinh-sach",
  category: "salon",
  title: "Stornierungsbedingungen im Salon: Frist festlegen, Überweisungen annehmen und Rechnungsangaben eintragen",
  metaTitle: "Stornierungsbedingungen Salon: Frist, Überweisung, Rechnung",
  metaDescription:
    "So legen Sie Stornierungsbedingungen für Ihren Salon bei VaraaAi fest: Frist wählen, kurzen Text schreiben, Bankdaten für Überweisungen und Rechnungsangaben.",
  keyword: "Stornierungsbedingungen Salon",
  keywords: [
    "Stornofrist Friseurtermin",
    "Ausfallgebühr Kosmetikstudio",
    "Stornierungsbedingungen Nagelstudio Beispiel",
    "Banküberweisung im Salon annehmen",
    "Rechnungsangaben für den Salon",
    "kurzfristige Absage im Salon",
    "Zahlungseinstellungen Salon",
  ],
  excerpt: "Drei kleine Aufgaben in den Einstellungen ersparen dem Salon viel Ärger: eine Stornofrist, Bankdaten für Überweisungen und die Angaben, die Ihre Rechnungen brauchen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chu-salon-kiem-tra-cai-dat-tren-may-tinh-bang"),
    alt: "Eine Salonbetreiberin mit lockigem Haar in pflaumenfarbener Seidenbluse hält ein Tablet neben einem Marmortresen in einem Salon mit Kronleuchtern",
  },
  takeaways: [
    "**„Kunden können stornieren bis“** ist die Frist: Danach kann die Kundschaft nicht mehr selbst online stornieren, nur noch der Salon.",
    "Die **„Stornierungsbedingungen“** sind der Text, den die Kundschaft direkt nach der Buchung und in der Bestätigungs-E-Mail liest.",
    "Mit Ihren Bankdaten sieht die Kundschaft beim Buchen, wohin sie **direkt an den Salon überweisen** kann.",
    "Die **„Rechnungsangaben“** müssen vollständig sein, bevor Sie an der Kasse Rechnungen ausstellen können.",
    "Jeder der drei Teile hat eine eigene Schaltfläche zum Speichern. Speichern Sie jeden Teil, sobald er fertig ist.",
  ],
  intro: [
    "Klare Stornierungsbedingungen im Salon schrecken die Kundschaft nicht ab. Im Gegenteil: Sie weiß vorher, bis wann sie absagen kann, und der Salon muss nicht bei jeder Absage in letzter Minute diskutieren. Ärgerlich ist eine Regel erst, wenn man nachträglich von ihr erfährt.",
    "Diese Anleitung folgt der Lektion „Payments, cancellation policy and invoice details“ der VaraaAi Academy. Sie legen die Stornofrist fest, schreiben ein paar Zeilen Bedingungen, tragen das Konto ein, auf das die Kundschaft zahlen kann, und füllen die Angaben für Ihre Rechnungen aus, alles auf der Seite „Einstellungen“.",
  ],
  sections: [
    {
      id: "warum-stornierungsbedingungen",
      title: "Warum ein Salon schriftliche Stornierungsbedingungen braucht",
      blocks: [
        { p: "Die Stunde einer Kosmetikerin lässt sich nicht lagern und später verkaufen. Sagt eine Kundin einen Tag vorher ab, hat der Salon noch Zeit, den Platz neu zu vergeben. Sagt sie zehn Minuten vorher ab oder kommt einfach nicht, ist diese Stunde verloren. Bei langen Leistungen wie einer Wimpernverlängerung oder einer Färbung kann ein einziger Ausfall einen halben Arbeitstag kosten." },
        { p: "Eine Stornofrist löst das meiste davon, ohne dass jemand laut werden muss. Die Kundschaft sieht die Regel beim Buchen, und wer einen Termin verschieben muss, tut es früh. Und weil alle dieselbe Regel lesen, machen Sie nicht für die eine Kundin eine Ausnahme und für die andere nicht." },
        { p: "Die beiden anderen Teile der Lektion erledigen Sie ebenfalls nur einmal. Sind die Bankdaten hinterlegt, muss niemand nach der Kontonummer fragen. Sind die Rechnungsangaben ausgefüllt, stellen Sie an der Kasse eine Rechnung aus, sobald eine Kundin danach fragt." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutschen Seiten sind genauso aufgebaut. Die Karten mit den Eingabefeldern sind auf Deutsch beschriftet, die Namen der Abschnitte im Menü der Einstellungen erscheinen noch auf Englisch. In dieser Anleitung steht jeweils die Beschriftung, die Sie in der deutschen Ansicht sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "frist-und-bedingungen",
      title: "Stornofrist und Stornierungsbedingungen: zwei verschiedene Dinge",
      blocks: [
        { p: "In der Karte „Salon-Einstellungen“ stehen zwei Zeilen direkt untereinander, die man leicht für eine hält. Sie haben ganz unterschiedliche Aufgaben:" },
        {
          table: {
            head: ["Zeile", "Was sie ist", "Was sie bewirkt"],
            rows: [
              ["„Kunden können stornieren bis“", "Eine Frist, die Sie wählen, zum Beispiel 24 Stunden vor dem Termin", "Nach der Frist kann die Kundschaft nicht mehr selbst online stornieren. Das kann dann nur noch der Salon in der Verwaltung"],
              ["„Stornierungsbedingungen“", "Ein kurzer Text, den Sie selbst schreiben", "Die Kundschaft liest ihn direkt nach der Buchung und in der Bestätigungs-E-Mail"],
            ],
          },
        },
        { p: "Vereinfacht gesagt ist die erste Zeile das Schloss und die zweite das Schild, das das Schloss erklärt. Die Frist setzt die Buchungsseite für Sie durch. Die Bedingungen sind das, was der Salon der Kundschaft mitteilt, zum Beispiel ob späte Absagen berechnet werden." },
        { note: "Beide Zeilen müssen dieselbe Zahl nennen. Wählen Sie 24 Stunden, sollte auch im Text 24 Stunden stehen. Ändern Sie die Frist, lesen Sie den Text darunter noch einmal und passen Sie ihn an.", kind: "tip", title: "Beides gleich halten" },
      ],
    },
    {
      id: "bedingungen-schreiben",
      title: "Kurze Stornierungsbedingungen schreiben, die jede Kundin sofort versteht",
      blocks: [
        { p: "Die Lektion schlägt vor, die Regeln Ihres Salons in wenigen Zeilen zu schreiben, zum Beispiel dass späte Absagen und Nichterscheinen berechnet werden. Brauchbare Bedingungen beantworten zwei Fragen: Bis wann kann die Kundin kostenlos absagen oder verschieben, und was passiert danach?" },
        { p: "Im Lektionsvideo schreibt der Beispielsalon, dass bis 24 Stunden vor dem Termin kostenlos storniert oder verschoben werden kann und dass der Salon bei späteren Absagen oder Nichterscheinen 50 % des Leistungspreises berechnen kann. Sie können denselben Aufbau aus zwei Sätzen übernehmen und die Zahlen einsetzen, für die sich Ihr Salon entscheidet." },
        {
          ul: [
            "**Freundlich und positiv formulieren.** Die Kundin liest den Text direkt nach der Buchung, wenn sie sich auf den Termin freut.",
            "**Eine konkrete Zahl nennen.** „Rechtzeitig absagen“ versteht jede anders, „24 Stunden vor Ihrem Termin“ lässt sich nur auf eine Weise lesen.",
            "**Nur schreiben, was der Salon wirklich tut.** Stammkundinnen merken schnell, wenn eine Regel nie angewendet wird.",
          ],
        },
        { note: "Ob und in welcher Höhe Sie eine Ausfallgebühr verlangen, entscheidet jeder Salon selbst, und die Regeln für Gebühren gegenüber Verbraucherinnen und Verbrauchern unterscheiden sich von Land zu Land. Dieser Artikel ist keine Rechtsberatung. Bevor Sie eine Gebühr nennen, klären Sie, was in Deutschland, Österreich oder der Schweiz für Ihren Salon gilt, zum Beispiel mit Ihrer Kammer oder einer Rechtsberatung.", kind: "warn", title: "Zu Ausfallgebühren" },
      ],
    },
    {
      id: "ueberweisung",
      title: "Banküberweisungen im Salon annehmen",
      blocks: [
        { p: "Die Karte „Zahlungen per Banküberweisung erhalten“ steht im Abschnitt „Payments & invoices“. Ihr Hinweis lautet: „Kunden sehen diese Angaben, um bei der Buchung direkt an deinen Salon zu überweisen.“ Das Geld geht direkt vom Konto der Kundin auf das Konto des Salons." },
        { img: { src: shot("receive-bank-transfer-payments"), alt: "Englische Karte für Zahlungen per Banküberweisung mit Feldern für Name der Bank, Kontonummer, Name des Kontoinhabers und optionalem BIC/SWIFT-Code", caption: "Die Zeile unter der Überschrift sagt, dass die Kundschaft diese Angaben beim Buchen sieht." } },
        { p: "Auszufüllen sind drei Felder: „Name der Bank“, „Kontonummer“ und „Name des Kontoinhabers“. Dazu kommt das Feld „BIC/SWIFT-Code“, das als optional gekennzeichnet ist. Kopieren Sie die Kontonummer aus Ihrer Banking-App, statt sie aus dem Gedächtnis zu tippen, und schreiben Sie den Namen des Inhabers genau so, wie ihn die Bank führt. Eine Überweisung, die wegen einer falschen Ziffer auf dem falschen Konto landet, kostet beide Seiten Zeit." },
        { p: "Besonders nützlich ist dieser Teil, wenn Sie [bei manchen Leistungen eine Anzahlung verlangen](lesson:dich-vu), denn dann kann die Kundschaft sofort zahlen." },
      ],
    },
    {
      id: "rechnungsangaben",
      title: "Die Rechnungsangaben Ihres Salons",
      blocks: [
        { p: "Die letzte Karte heißt „Rechnungsangaben“. Ihr Hinweis ist eindeutig: Erst wenn sie ausgefüllt ist, lässt sich an der Kasse eine Rechnung ausstellen, also über die Schaltfläche „Pay at the counter“ in einer Buchung. Firmenname, Adresse, Register- oder Steuernummer und Mehrwertsteuer erscheinen auf der Rechnung." },
        {
          table: {
            head: ["Feld", "Was Sie eintragen"],
            rows: [
              ["„Firmenname“", "Der offizielle Name des Unternehmens, der vom Namen auf Ihrem Schild abweichen kann"],
              ["„Firmenadresse“", "Die eingetragene Anschrift des Unternehmens"],
              ["„Handelsregister-/Steuernummer“", "Genau so, wie sie in Ihren Unterlagen steht"],
              ["„MwSt. (%)“", "Der Mehrwertsteuersatz, der für die Leistungen Ihres Salons gilt"],
            ],
          },
        },
        { p: "Sind Sie bei Steuernummer oder Mehrwertsteuersatz unsicher, fragen Sie vor dem Speichern Ihre Steuerberatung, denn diese Angaben stehen auf jeder Rechnung, und die Regeln zur MwSt. unterscheiden sich von Land zu Land. Wie Sie jeder Kundin eine Rechnung ausstellen, zeigt die Anleitung zur [Kasse und zu Rechnungen im Salon](lesson:thanh-toan-hoa-don)." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen: späte Absagen und andere Fragen",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Eine Kundin will nach Ablauf der Frist absagen", "Online geht das nicht mehr. Sie meldet sich beim Salon, und Sie stornieren in der Verwaltung, wenn Sie einverstanden sind"],
              ["Eine Kundin fragt, wo die Stornierungsbedingungen stehen", "Auf dem Bildschirm direkt nach der Buchung und in der Bestätigungs-E-Mail, die sie erhalten hat"],
              ["Eine Kundin fragt, auf welches Konto sie zahlen soll", "Die Bankdaten des Salons erscheinen beim Buchen"],
              ["An der Kasse lässt sich keine Rechnung ausstellen", "Prüfen, ob alle vier Felder der „Rechnungsangaben“ ausgefüllt sind und ob Sie „Rechnungsangaben speichern“ gedrückt haben"],
            ],
          },
        },
        { p: "Auf Kundenseite geschieht das Stornieren innerhalb der Frist unter „Meine Buchungen“, wie in der Anleitung [Salontermin online stornieren](lesson:lich-hen-cua-toi) beschrieben. Auf Salonseite bearbeiten Sie jeden Termin im [Terminkalender](lesson:lich-hen) der Verwaltung." },
      ],
    },
  ],
  howTo: {
    title: "Stornierungsbedingungen, Überweisung und Rechnungsangaben bei VaraaAi einrichten: die Schritte",
    id: "einstellungen-schritte",
    after: "frist-und-bedingungen",
    lead: "Die acht Schritte gehen die Einstellungen von oben nach unten durch: vier für die Stornierung, zwei für Überweisungen und zwei für Rechnungen.",
    steps: [
      {
        name: "„Einstellungen“ öffnen und „Salon-Einstellungen“ finden",
        text: "Öffnen Sie in der Verwaltung „Einstellungen“ und scrollen Sie zum Abschnitt „Booking & policies“ mit der Karte „Salon-Einstellungen“. Dort stehen Standardsprache, Standardwährung, Stornofrist und Stornierungsbedingungen des Salons beisammen.",
        image: { src: shot("salon-preferences-in-settings"), alt: "Englischer Abschnitt der Einstellungen zu Buchung und Bedingungen mit golden umrandeter Überschrift der Salon-Einstellungen, Standardsprache, Standardwährung und Stornofrist" },
      },
      {
        name: "Unter „Kunden können stornieren bis“ eine Frist wählen",
        text: "Öffnen Sie die Liste unter „Kunden können stornieren bis“ und wählen Sie eine Frist, zum Beispiel „24 Stunden vorher“. Danach kann die Kundschaft nicht mehr selbst online stornieren. Wählen Sie eine Frist, die dem Salon genug Zeit lässt, den frei gewordenen Platz neu zu vergeben.",
        image: { src: shot("customers-can-cancel-up-to-24-hours"), alt: "Englische Zeile zur Stornofrist mit der Einstellung 24 Stunden vorher, golden umrandet in der Karte der Salon-Einstellungen" },
      },
      {
        name: "Die „Stornierungsbedingungen“ schreiben",
        text: "Direkt darunter steht das Feld „Stornierungsbedingungen“. Schreiben Sie die Regeln Ihres Salons in wenigen Zeilen, zum Beispiel dass späte Absagen und Nichterscheinen berechnet werden. Die Kundschaft sieht diesen Text direkt nach der Buchung und in ihrer Bestätigungs-E-Mail.",
        image: { src: shot("cancellation-policy-text-box"), alt: "Golden umrandetes englisches Feld für die Stornierungsbedingungen mit einem Text über kostenloses Stornieren oder Verschieben bis 24 Stunden vor dem Termin" },
      },
      {
        name: "„Speichern“ drücken",
        text: "Drücken Sie die Schaltfläche „Speichern“ direkt unter dem Textfeld. Sie speichert die Frist und den geschriebenen Text zusammen.",
        image: { src: shot("save-cancellation-policy"), alt: "Golden umrandete schwarze Schaltfläche zum Speichern unter dem Feld für die Stornierungsbedingungen, darunter der Abschnitt zu Zahlungen und Rechnungen" },
      },
      {
        name: "„Zahlungen per Banküberweisung erhalten“ ausfüllen",
        text: "Scrollen Sie zum Abschnitt „Payments & invoices“. Tragen Sie in der Karte „Zahlungen per Banküberweisung erhalten“ den „Name der Bank“, die „Kontonummer“ und den „Name des Kontoinhabers“ ein. Lesen Sie die Kontonummer Ziffer für Ziffer gegen, bevor Sie weitermachen.",
        image: { src: shot("bank-name-account-number-holder"), alt: "Golden umrandete englische Felder für Name der Bank, Kontonummer und Name des Kontoinhabers in der Karte für Banküberweisungen" },
      },
      {
        name: "„Bankdaten speichern“ drücken",
        text: "Drücken Sie „Bankdaten speichern“. Ab jetzt sieht die Kundschaft beim Buchen die Überweisungsdaten des Salons.",
        image: { src: shot("save-bank-details"), alt: "Golden umrandete englische Schaltfläche zum Speichern der Bankdaten, darunter die Karte für Rechnungsangaben mit dem Feld für den Firmennamen" },
      },
      {
        name: "Die „Rechnungsangaben“ ausfüllen",
        text: "Tragen Sie unter „Rechnungsangaben“ den „Firmenname“, die „Firmenadresse“, die „Handelsregister-/Steuernummer“ und „MwSt. (%)“ ein. Alle vier müssen ausgefüllt sein, bevor Sie an der Kasse Rechnungen ausstellen können.",
        image: { src: shot("invoice-details-business-id-vat"), alt: "Englische Karte für Rechnungsangaben mit golden umrandeten Feldern für Firmenname, Firmenadresse, Register- oder Steuernummer und Mehrwertsteuer in Prozent" },
      },
      {
        name: "„Rechnungsangaben speichern“ drücken",
        text: "Drücken Sie „Rechnungsangaben speichern“, und Sie sind fertig. Diese Angaben erscheinen auf den Rechnungen des Salons.",
        image: { src: shot("save-invoice-details"), alt: "Golden umrandete englische Schaltfläche zum Speichern der Rechnungsangaben unter den Feldern für Steuernummer und Mehrwertsteuer in den Einstellungen" },
      },
    ],
  },
  faq: [
    {
      q: "Was bedeutet „Kunden können stornieren bis 24 Stunden vorher“?",
      a: "Die Kundschaft kann bis 24 Stunden vor ihrem Termin selbst online stornieren. Nach dieser Frist geht das nicht mehr, und nur noch der Salon kann den Termin in der Verwaltung stornieren.",
    },
    {
      q: "Wo sieht die Kundschaft die Stornierungsbedingungen des Salons?",
      a: "Den Text aus dem Feld „Stornierungsbedingungen“ sieht die Kundschaft direkt nach der Buchung und in der Bestätigungs-E-Mail. Deshalb sollte er so kurz sein, dass man ihn beim ersten Lesen versteht.",
    },
    {
      q: "Was sollte in den Stornierungsbedingungen eines Nagelstudios oder Friseursalons stehen?",
      a: "Zwei Dinge: bis wann die Kundin kostenlos absagen oder verschieben kann, und was danach oder bei Nichterscheinen passiert, zum Beispiel ob eine Gebühr berechnet wird. Die Zahl im Text sollte zur Frist unter „Kunden können stornieren bis“ passen. Ob eine Gebühr zulässig ist, hängt von den Regeln Ihres Landes ab.",
    },
    {
      q: "Wann sieht die Kundschaft die Bankdaten des Salons?",
      a: "Beim Buchen. Sobald Sie Name der Bank, Kontonummer und Name des Kontoinhabers eingetragen und „Bankdaten speichern“ gedrückt haben, sieht die Kundschaft diese Angaben und kann direkt an den Salon überweisen.",
    },
    {
      q: "Warum muss ich die Rechnungsangaben ausfüllen?",
      a: "Weil sich Rechnungen an der Kasse erst ausstellen lassen, wenn diese Angaben vollständig sind. Firmenname, Adresse, Register- oder Steuernummer und Mehrwertsteuersatz stehen auf der Rechnung.",
    },
    {
      q: "Was ist, wenn eine Kundin nach Ablauf der Frist absagen will?",
      a: "Selbst online stornieren kann sie dann nicht mehr, sie muss sich beim Salon melden. Der Salon kann den Termin weiterhin in der Verwaltung stornieren, und ob eine Gebühr anfällt, richtet sich nach den Bedingungen, die Sie veröffentlicht haben.",
    },
  ],
  related: ["gio-mo-cua", "dich-vu", "thanh-toan-hoa-don", "lich-hen"],
};

export default article;

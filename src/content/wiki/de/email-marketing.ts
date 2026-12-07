import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/email-marketing/${name}.webp`;
const shot = (name: string) => `/wiki/email-marketing/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "e-mail-marketing-friseur-salon",
  lesson: "email-marketing",
  category: "marketing",
  title: "E-Mail-Marketing für Friseur und Salon: in 7 Schritten eine Angebots-E-Mail an die richtigen Kundinnen senden",
  metaTitle: "E-Mail-Marketing Friseur: Angebots-E-Mail in 7 Schritten",
  metaDescription:
    "So senden Friseur-, Nagel-, Wimpern- und Spa-Salons Angebots-E-Mails bei VaraaAi: Zielgruppe wählen, Vorlage nutzen, Gutschein ergänzen, testen, senden.",
  keyword: "E-Mail-Marketing Friseur",
  keywords: [
    "Werbe-E-Mail an Salonkundinnen",
    "E-Mail-Marketing Kosmetikstudio",
    "Angebots-E-Mail Nagelstudio schreiben",
    "Newsletter Vorlage Salon",
    "verlorene Kundinnen zurückgewinnen Salon",
    "was sind Vara-Punkte",
    "Kundinnen anschreiben, die nicht wiederkommen",
  ],
  excerpt: "Die passende Kundengruppe wählen, eine fertige Vorlage antippen, einen Angebots-Gutschein und einen Buchen-Button ergänzen, Vorschau prüfen und senden. Jede E-Mail kostet 1 Vara-Punkt.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chu-salon-om-chao-khach-quen-quay-lai"),
    alt: "Zwei Frauen umarmen sich mitten in einem hellen Salon mit großen Fenstern, dahinter sitzen einige Kundinnen und trinken Kaffee",
  },
  takeaways: [
    "Der erste Schritt ist immer **die Wahl der Empfängerinnen**. Ein Comeback-Angebot wirkt an „Haven't been back“ besser als an alle.",
    "Tippen Sie eine **fertige Vorlage** an, dann sind Betreff und Nachricht ausgefüllt; passen Sie sie an Ihren Salon an.",
    "Die Schaltfläche **„Customer name“** setzt den Namen jeder Empfängerin ein, sodass jede Kundin persönlich begrüßt wird.",
    "**„Preview email“** und **„Send a test“** sind kostenlos. Punkte werden erst beim Versand an Kundinnen verbraucht.",
    "Jede gesendete E-Mail kostet **1 Vara-Punkt**. Mehr Punkte gibt es über „Einchecken“ oder indem Sie einen anderen Salon zu VaraaAi einladen.",
  ],
  intro: [
    "E-Mail-Marketing klingt für Friseur und Kosmetikstudio nach etwas für große Ketten mit eigener Marketingabteilung. Dabei hat jeder Salon denselben Bedarf: Stammkundinnen, die länger nicht da waren, und ein neues Angebot, von dem noch niemand weiß. Eine E-Mail an die richtigen Menschen, mit dem Namen der Kundin in der Anrede und einem Buchen-Button am Ende, ersetzt das einzelne Anschreiben von Hand.",
    "Diese Anleitung folgt der Lektion „Promotional emails and Vara points“ der VaraaAi Academy. Danach können Sie eine E-Mail-Kampagne aus einer Vorlage bauen, die passende Kundengruppe wählen, den Verbrauch der Vara-Punkte verstehen und die Ergebnisse nach dem Versand verfolgen.",
  ],
  sections: [
    {
      id: "warum-e-mail",
      title: "Warum ein Salon seinen Kundinnen E-Mails schreiben sollte",
      blocks: [
        { p: "Die meisten Kundinnen, die nicht wiederkommen, haben keine Beschwerde. Sie haben viel zu tun, vergessen es, oder ein anderer Salon in der Nähe hat sich zuerst gemeldet. In der Branche weiß jeder, dass eine Kundin zu halten weniger Mühe kostet, als eine neue zu finden. Mitten im Arbeitstag hat aber niemand Zeit, jede einzeln anzuschreiben." },
        { p: "Die E-Mail schließt diese Lücke. Sie schreiben einmal, wählen eine Gruppe, und jede Person bekommt eine Nachricht mit ihrem eigenen Namen. Sie wartet im Postfach, bis die Kundin sie öffnet, anders als ein Beitrag, der nach wenigen Stunden weggescrollt ist. Postet Ihr Salon Angebote schon auf der [Fanpage](lesson:fanpage), ergänzt die E-Mail das: Der Beitrag erreicht Ihre Follower, die E-Mail geht direkt an Kundinnen, die schon einmal gebucht haben." },
        { p: "In VaraaAi liegt das unter „Marketing“ im Salon-Dashboard. Die Empfängerinnen stammen aus den eigenen Kundinnen des Salons; Sie kopieren also keine E-Mail-Adressen in ein anderes Werkzeug." },
        { note: "Die Bildschirmfotos zeigen die englische Version. Der Kampagnen-Editor unter „Marketing“ erscheint auch in der deutschen Ansicht noch auf Englisch, der Bereich mit den Vara-Punkten auf Deutsch. In Anführungszeichen steht jeweils, was Sie in der deutschen Ansicht sehen. Auch die Texte der Vorlagen sind auf Englisch; schreiben Sie Betreff und Nachricht für deutschsprachige Kundinnen also selbst auf Deutsch.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vorbereitung",
      title: "Was Sie vor dem Versand einer Angebots-E-Mail vorbereiten",
      blocks: [
        { p: "Eine Kampagne dauert wenige Minuten, wenn drei Dinge vorher feststehen:" },
        {
          ul: [
            "**Für wen sie ist.** Kundinnen, die länger nicht da waren, neue Kundinnen und Stammkundinnen brauchen jeweils eine andere Nachricht.",
            "**Was das Angebot ist.** Eine kurze Zeile wie im Beispiel des Videos, 20 % auf alle Leistungen. Hat das Angebot ein Enddatum, legen Sie es jetzt fest.",
            "**Wohin die Kundin nach dem Lesen geht.** Meist zum Buchen-Button, damit sie einen Termin nimmt, solange das Interesse da ist.",
          ],
        },
        { p: "Hilfreich ist auch ein Foto vom Salon oder von aktuellen Arbeiten, denn die E-Mail hat einen Bereich „Picture“. Er ist freiwillig." },
        { note: "Prüfen Sie vor dem Schreiben Ihren „Vara-Punktestand“; er steht unter „Marketing“ unterhalb des Schritts „Send the campaign“. Jede gesendete E-Mail kostet 1 Punkt, der Stand zeigt also, wie viele Kundinnen Sie diesmal erreichen.", kind: "info", title: "Zuerst die Punkte prüfen" },
        { note: "Die Lektion sagt nichts dazu, welche Einwilligungen für Werbe-E-Mails nötig sind. Klären Sie das im Zweifel mit Ihrer Beratung, bevor Sie die erste Kampagne senden.", kind: "info", title: "Einwilligungen" },
      ],
    },
    {
      id: "zielgruppe-waehlen",
      title: "Wem Sie schreiben: die Kundengruppen und die passende Nachricht",
      blocks: [
        { p: "Die Zeile unter „Choose who receives it“ erklärt die Idee: Die richtige Nachricht an die richtigen Menschen gibt Kundinnen das Gefühl, die E-Mail sei für sie geschrieben. Jede Gruppe zeigt auf dem Bildschirm, wie viele Kundinnen sie enthält. Die dritte Spalte der Tabelle ist ein Vorschlag dieses Artikels; passen Sie ihn an Ihren Salon an." },
        {
          table: {
            head: ["Gruppe", "Wer dazugehört", "Vorgeschlagene Nachricht (Beispiel)"],
            rows: [
              ["„All customers“", "Alle, die gebucht haben", "Allgemeine Neuigkeiten, etwa eine neue Leistung"],
              ["„Recent customers“", "Besuch in den letzten 60 Tagen", "Erinnerung, dass Auffüllen oder Nachschnitt fällig ist"],
              ["„Haven't been back“", "Seit 90+ Tagen weg, nichts gebucht", "Ein Angebot, das zur Rückkehr einlädt"],
              ["„Loyal customers“", "3 Besuche oder mehr", "Ein Dankeschön mit einem Angebot nur für sie"],
              ["„New customers“", "Erster Besuch in den letzten 30 Tagen", "Begrüßung und Vorstellung weiterer Leistungen"],
              ["„Card members“", "Haben Ihre Treuekarte", "Neuigkeiten zu den Vorteilen ihrer Karte"],
            ],
          },
        },
        { img: { src: shot("new-customers-card-members-contact-list"), alt: "Die Zielgruppenkarten für neue Kundinnen und Kartenmitglieder mit ihrer Anzahl, darunter die Karte für die eigene Kontaktliste mit aus Excel importierten Kontakten", caption: "Weiter unten in Schritt 1 folgen weitere Gruppen. Das Video zeigt auch „Your contact list“ für aus Excel importierte oder von Hand angelegte Kontakte." } },
        { p: "Die Lektion betont ein Beispiel: Ein Comeback-Angebot an „Haven't been back“ wirkt besser als an alle. Der Grund ist einfach. Eine Kundin, die letzte Woche da war und eine E-Mail mit dem Tenor bekommt, man habe sie ewig nicht gesehen, erkennt die Massensendung und öffnet die nächste weniger gern." },
        { p: "Nutzt Ihr Salon [Treuekarten](lesson:the-tich-diem), lohnt sich „Card members“ als eigene Gruppe, denn das sind Menschen, die sich bewusst für Sie entschieden haben. Wie oft jede Kundin da war, sehen Sie in Ihrer [Kundenkartei](lesson:khach-hang)." },
      ],
    },
    {
      id: "e-mail-schreiben",
      title: "Eine Angebots-E-Mail schreiben: Betreff, Nachricht und Angebots-Gutschein",
      blocks: [
        { p: "„Email content“ beginnt mit „Start from a template“. Tippen Sie eine Vorlage an, etwa „Special offer“, und die Felder darunter füllen sich, bleiben aber bearbeitbar. Jedes Feld hat im Postfach der Kundin eine eigene Aufgabe:" },
        {
          table: {
            head: ["Feld", "Wo die Kundin es sieht", "Wie Sie es schreiben"],
            rows: [
              ["„Subject line“", "Die fette Zeile im Postfach, vor dem Öffnen", "Kurz, nennt das Angebot, enthält den Namen der Kundin"],
              ["„Preview text“", "Die hellere Zeile direkt nach dem Betreff", "Ein weiterer Grund zum Öffnen, etwa die Frist"],
              ["„Headline in the email“", "Die große Zeile oben nach dem Öffnen", "Ein Satz, der zum Betreff passt"],
              ["„Message“", "Der Text der E-Mail", "Ein paar Sätze, wie im Gespräch mit einer Stammkundin"],
            ],
          },
        },
        { img: { src: shot("customer-name-button"), alt: "Das Betrefffeld mit dem Platzhalter {ten} und einem englischen Text über 20 Prozent Rabatt, darüber die golden umrandete Schaltfläche für den Kundennamen", caption: "{ten} in Betreff oder Nachricht wird beim Versand durch den Namen jeder Kundin ersetzt." } },
        { p: "Die Schaltfläche „Customer name“ setzt {ten} an die Stelle, an der der Cursor steht. Beim Versand wird es durch den Namen jeder Kundin ersetzt. In der Vorschau des Videos wird aus dem Betreff mit {ten} eine Anrede mit dem Namen Anna. Ein Name am Zeilenanfang macht aus einer Werbung eine Einladung." },
        { h3: "Angebots-Gutschein und Button" },
        { p: "Schalten Sie „Add an offer coupon“ ein, und ein goldener Gutschein hebt sich in der Mitte der E-Mail ab. Tragen Sie das Angebot im Feld „Offer“ ein. „Offer code (optional)“ und „Valid until (optional)“ dürfen leer bleiben. Ein Gutschein mit Enddatum gibt Kundinnen einen Grund, bald zu buchen, statt es aufzuschieben." },
        { p: "Unter „Button“ gibt es drei Möglichkeiten: „Booking“, „Other link“ und „No button“. Für eine Angebots-E-Mail ist „Booking“ am sinnvollsten, denn ein Tipp führt zur Buchung, genau wie bei der [Online-Buchung](lesson:dat-lich-online), die Kundinnen schon kennen." },
        { img: { src: shot("button-booking-other-link-no-button"), alt: "Das Angebotsfeld mit einem englischen Text über 20 Prozent auf alle Leistungen, die freiwilligen Felder für Angebotscode und Gültigkeit und die Button-Optionen Buchung, anderer Link und kein Button mit einem Buchen-Text" } },
        { note: "Schreiben Sie so, wie Sie am Tresen mit einer Kundin sprechen: vertraut, kurze Sätze und ein einziges Angebot. Je mehr Ideen eine E-Mail enthält, desto schwerer merkt man sich, wozu sie einlädt.", kind: "tip", title: "Eine E-Mail, eine Einladung" },
      ],
    },
    {
      id: "vara-punkte",
      title: "Was Vara-Punkte sind und wie viele eine E-Mail kostet",
      blocks: [
        { p: "Mit Vara-Punkten versenden Sie in VaraaAi E-Mails. Die Regel ist kurz: Jede gesendete E-Mail kostet 1 Vara-Punkt. Ein Versand an 40 Kundinnen verbraucht 40 Punkte (40 ist nur ein Beispiel). „Send a test“ an die eigene Adresse ist kostenlos; Punkte werden erst beim Versand an Kundinnen verbraucht." },
        { p: "Der Schritt „Send the campaign“ zeigt drei Zahlen, die Sie vor dem Senden prüfen: „Recipients“, „Cost“ und „Points left“. Zusammen zeigen sie, wie viele Menschen die Kampagne erreicht und wie viele Punkte danach übrig sind." },
        { img: { src: shot("vara-points-balance-check-in"), alt: "Der Vara-Punktestand von 1000 und die golden umrandete Schaltfläche zum Einchecken mit plus 5, darunter der Empfehlungslink für Salonbesitzer und die letzte Punktehistorie", caption: "Unterhalb des Schritts „Send the campaign“: Punktestand, die Schaltfläche zum Einchecken und der Empfehlungslink des Salons." } },
        { p: "Die Lektion nennt zwei Wege zu mehr Punkten:" },
        {
          ul: [
            "**„Einchecken (+5)“.** Die Schaltfläche steht neben Ihrem „Vara-Punktestand“.",
            "**Einen anderen Salon zu VaraaAi einladen.** Darunter steht der „Empfehlungslink fürs Salonbesitzer-Programm“, den Sie kopieren und Inhaberinnen schicken können, die Sie kennen. Laut Hinweis im Video bekommen Sie Punkte, wenn sich jemand registriert und sein Salonprofil vervollständigt.",
          ],
        },
        { p: "Die „Letzte Punktehistorie“ direkt darunter zeigt, wann Punkte gutgeschrieben wurden, sodass Sie es bei Bedarf nachprüfen können." },
      ],
    },
    {
      id: "nach-dem-versand",
      title: "Nach dem Versand: Öffnungen und Klicks verfolgen und typische Situationen",
      blocks: [
        { p: "Eine gesendete Kampagne erscheint im Reiter „Campaigns“ neben „New campaign“. Dort verfolgen Sie Öffnungen und Klicks. Die beiden Zahlen beantworten verschiedene Fragen. Öffnungen zeigen, ob der Betreff neugierig gemacht hat. Klicks zeigen, ob Kundinnen nach dem Lesen auf den Button gedrückt haben, ob also Angebot und Nachricht überzeugt haben." },
        { p: "Viele Öffnungen, aber wenige Klicks: Behalten Sie beim nächsten Mal den Betreff und ändern Sie das Angebot. Wenige Öffnungen: Arbeiten Sie zuerst an Betreff und Vorschautext." },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Die gewählte Gruppe zeigt 0 Kundinnen", "Eine andere Gruppe wählen. Jede Gruppe zeigt ihre Anzahl, eine leere hat noch niemanden zum Anschreiben"],
              ["Die E-Mail soll an einem anderen Tag oder zu einer anderen Uhrzeit ankommen", "„Schedule“ statt „Send now“ wählen und Datum und Uhrzeit festlegen"],
              ["Sie wissen nicht, wie die E-Mail in einem echten Postfach aussieht", "Unter „Send a test to“ die eigene Adresse eintragen und „Send a test“ drücken. Es werden keine Punkte verbraucht"],
              ["Sie möchten die E-Mail auf einem größeren Bildschirm sehen", "In der Vorschau zwischen „Phone“ und „Desktop“ wechseln"],
              ["Sie möchten keinen Button in der E-Mail", "Unter „Button“ „No button“ wählen"],
            ],
          },
        },
        { p: "E-Mails wirken am besten zusammen mit einem Grund zum Wiederkommen. Zwei Werkzeuge passen gut dazu: [Treuekarten](lesson:the-tich-diem), für die es unter den E-Mail-Vorlagen die fertige Vorlage „Loyalty card gift“ gibt, und das [Empfehlungsprogramm](lesson:khach-dan-khach) für Stammkundinnen, die Sie gern Freundinnen empfehlen." },
      ],
    },
  ],
  howTo: {
    title: "E-Mail-Marketing für den Salon bei VaraaAi: die Schritte",
    id: "angebots-e-mail-schritte",
    after: "vorbereitung",
    lead: "Die sieben Schritte gehen von oben nach unten durch den Reiter „New campaign“, in derselben Reihenfolge wie im Video der Lektion.",
    steps: [
      {
        name: "„Marketing“ öffnen und die Empfängerinnen wählen",
        text: "Drücken Sie im Salon-Dashboard auf „Marketing“. Tippen Sie unter „Choose who receives it“ eine Gruppe an: All customers, Recent customers, Haven't been back, Loyal customers, New customers oder Card members. Schauen Sie vorher auf die Zahl auf jeder Karte, damit Sie wissen, wie viele Menschen die E-Mail erreicht.",
        image: { src: shot("choose-who-receives-it"), alt: "Der Reiter für eine neue Kampagne mit der golden umrandeten Überschrift zur Wahl der Empfänger und der ausgewählten Karte für alle Kunden neben den kürzlichen Kunden" },
      },
      {
        name: "Unter „Email content“ eine Vorlage antippen",
        text: "Scrollen Sie zu „Email content“ und tippen Sie eine Vorlage an, zum Beispiel „Special offer“. Betreff und Nachricht füllen sich. Das geht schneller als ein leeres Blatt, und Sie können trotzdem jedes Wort ändern.",
        image: { src: shot("start-from-a-template-subject-line"), alt: "Schritt 2 mit der Zeile zum Starten aus einer Vorlage und dem golden umrandeten Betrefffeld mit dem Platzhalter {ten} und einem englischen Text über 20 Prozent Rabatt" },
      },
      {
        name: "Betreff und Nachricht anpassen und den Namen einsetzen",
        text: "Ändern Sie Betreff und Nachricht passend zum Angebot Ihres Salons, für deutschsprachige Kundinnen auf Deutsch. Tippen Sie auf „Customer name“, damit die E-Mail jede Person mit Namen begrüßt. Haben Sie ein gutes Foto vom Salon, fügen Sie es unter „Picture“ ein.",
      },
      {
        name: "„Add an offer coupon“ einschalten",
        text: "Schalten Sie „Add an offer coupon“ ein, damit sich ein goldener Gutschein in der Mitte der E-Mail abhebt. Tragen Sie darunter das Angebot ein, im Video zum Beispiel 20 % auf alle Leistungen. Bieten Sie nur an, was der Salon beim Besuch auch wirklich einhält.",
        image: { src: shot("add-an-offer-coupon"), alt: "Schritt 3 für Angebot und Button mit dem eingeschalteten, golden umrandeten Schalter für den Angebots-Gutschein und dem Angebotsfeld mit einem englischen Text über 20 Prozent" },
      },
      {
        name: "Den Button „Booking“ wählen",
        text: "Wählen Sie unter „Button“ die Option „Booking“, damit Kundinnen mit einem Tipp buchen. Im Feld „Button text“ ändern Sie die Beschriftung des Buttons. Ohne Button muss eine Kundin, der das Angebot gefällt, Ihre Buchungsseite erst suchen.",
        image: { src: shot("email-customers-get-offer-coupon"), alt: "Die E-Mail, die eine Kundin bekommt: englische Überschrift zu einem besonderen Angebot, Anrede an Anna, ein goldener Gutschein über 20 Prozent auf alle Leistungen und der golden umrandete Buchen-Button" },
      },
      {
        name: "„Preview email“ und „Send a test“ drücken",
        text: "Drücken Sie „Preview email“, um die E-Mail genau so zu sehen wie auf dem Handy einer Kundin. Zur Sicherheit drücken Sie „Send a test“ und bekommen kostenlos eine Kopie ins eigene Postfach. Prüfen Sie jetzt Salonname, Angebot und Enddatum, denn eine gesendete E-Mail lässt sich nicht mehr ändern.",
        image: { src: shot("preview-email-and-send-a-test"), alt: "Empfänger 1, Kosten 1 und 999 verbleibende Punkte über der goldenen Senden-Schaltfläche, dazu Entwurf speichern, die golden umrandete Vorschau-Schaltfläche und das Feld für den Testversand" },
      },
      {
        name: "„Send now“ oder „Schedule“ wählen und senden",
        text: "Wählen Sie unter „Send the campaign“ „Send now“ oder „Schedule“, um zum gewünschten Tag und zur gewünschten Uhrzeit zu senden. Prüfen Sie die Zahl der Empfängerinnen und die verbleibenden Punkte und drücken Sie dann die goldene Senden-Schaltfläche. Danach verfolgen Sie im Reiter „Campaigns“ Öffnungen und Klicks.",
        image: { src: shot("send-now-or-schedule"), alt: "Schritt 4 zum Senden der Kampagne mit den golden umrandeten Optionen sofort senden und planen, den Feldern für Empfänger, Kosten und verbleibende Punkte und der goldenen Senden-Schaltfläche" },
      },
    ],
  },
  faq: [
    {
      q: "Was kostet es, bei VaraaAi eine Angebots-E-Mail an Kundinnen zu senden?",
      a: "Jede gesendete E-Mail kostet 1 Vara-Punkt. Eine Test-E-Mail an die eigene Adresse ist kostenlos, Punkte werden erst beim Versand an Kundinnen verbraucht. Vor dem Senden zeigt der Schritt „Send the campaign“ Empfängerinnen, Kosten und verbleibende Punkte.",
    },
    {
      q: "Wie bekomme ich mehr Vara-Punkte?",
      a: "Die Lektion nennt zwei Wege: „Einchecken (+5)“ drücken oder mit Ihrem Empfehlungslink einen anderen Salon zu VaraaAi einladen. Beides finden Sie im Bereich der Vara-Punkte unter „Marketing“.",
    },
    {
      q: "Sollte ein Salon allen Kundinnen schreiben oder in Gruppen aufteilen?",
      a: "In Gruppen aufteilen. Ein Comeback-Angebot an „Haven't been back“ wirkt besser als an alle, weil Kundinnen das Gefühl haben, die E-Mail sei für sie gemeint. „All customers“ passt für allgemeine Neuigkeiten des Salons.",
    },
    {
      q: "Wie begrüßt die E-Mail jede Kundin mit Namen?",
      a: "Drücken Sie beim Schreiben von Betreff oder Nachricht die Schaltfläche „Customer name“. Sie setzt {ten} ein, das beim Versand durch den Namen jeder Kundin ersetzt wird.",
    },
    {
      q: "Kann ich die E-Mail sehen, bevor sie an Kundinnen geht?",
      a: "Ja. „Preview email“ zeigt sie genau wie auf dem Handy einer Kundin. Mit „Send a test“ bekommen Sie außerdem eine Kopie ins eigene Postfach, ohne Punkte zu verbrauchen.",
    },
    {
      q: "Kann ich eine Angebots-E-Mail planen?",
      a: "Ja. Wählen Sie im Schritt „Send the campaign“ „Schedule“ statt „Send now“ und legen Sie Datum und Uhrzeit für den Versand fest.",
    },
    {
      q: "Woran sehe ich, ob Kundinnen die E-Mail des Salons geöffnet haben?",
      a: "Öffnen Sie unter „Marketing“ den Reiter „Campaigns“. Jede gesendete Kampagne zeigt dort ihre Öffnungen und Klicks.",
    },
  ],
  related: ["khach-hang", "the-tich-diem", "the-khach-quen", "fanpage"],
};

export default article;

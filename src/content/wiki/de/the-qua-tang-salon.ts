import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-qua-tang-salon/${name}.webp`;
const shot = (name: string) => `/wiki/the-qua-tang-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "gutscheine-verkaufen-salon",
  lesson: "the-qua-tang-salon",
  category: "marketing",
  title: "Gutscheine verkaufen im Salon: Vorlage anlegen, Gutschein per E-Mail senden und den Code beim Besuch prüfen",
  metaTitle: "Gutscheine verkaufen im Salon: Vorlage, QR-Code, Einlösen",
  metaDescription:
    "So verkaufen Nagel-, Friseur- und Spa-Salons Gutscheine bei VaraaAi: Vorlage anlegen, Gutscheinbild mit QR-Code mailen, Zahlung bestätigen, Einlösung erfassen.",
  keyword: "Gutscheine verkaufen Salon",
  keywords: [
    "Gutschein Nagelstudio",
    "Gutscheine erstellen Kosmetikstudio",
    "Geschenkgutschein Friseur",
    "Gutschein mit QR-Code",
    "Gutscheine online verkaufen Salon-Website",
    "Gutscheincode prüfen",
    "Gültigkeit und Anzahl der Einlösungen",
  ],
  excerpt: "Vorlage anlegen, der Kundin ein Gutscheinbild mit QR-Code mailen, beim Besuch den Code scannen und eine Einlösung erfassen. Online gekaufte Gutscheine bestätigen Sie nach Zahlungseingang.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("nhan-vien-spa-mang-tra-cho-khach-ben-ho-nuoc"),
    alt: "Eine Spa-Mitarbeiterin in schwarzer Kleidung bringt einem Gast im weißen Bademantel ein Teetablett an einen Innenpool mit Kerzen und Orchideen",
  },
  takeaways: [
    "Legen Sie zuerst **mindestens eine Gutscheinvorlage** an. Sie bestimmt Leistung, Rabatt, Gültigkeit, Zahl der Einlösungen und Preis.",
    "Zum Versenden brauchen Sie nur Name und E-Mail der Beschenkten. Das System erstellt ein **Gutscheinbild mit QR-Code** und mailt es direkt.",
    "Ein Gutschein funktioniert erst, wenn er **aktiviert** ist: beim Versenden den Haken für bezahlt setzen oder bei einem auf Ihrer Website gekauften Gutschein „Confirm payment“ drücken.",
    "Kommt die Kundin: QR-Code scannen oder Code eintippen, „Check code“ drücken, dann **„Record a use“**.",
    "In der Liste „Cards sold / sent“ sehen Sie jeden Gutschein, laden das Bild herunter und schicken die E-Mail erneut.",
  ],
  intro: [
    "Wer im Salon Gutscheine verkaufen kann, gewinnt zweimal. Der Salon wird bezahlt, bevor die Behandlung stattfindet, und er gewinnt neue Kundinnen: Menschen kaufen Gutscheine für Freundinnen und Familie, und die Beschenkte kommt zu Ihnen. Für Nagelstudio, Friseur oder Spa ist ein Gutschein außerdem eine sanfte Art, wie Stammkundinnen den Salon jemand anderem vorstellen.",
    "Diese Anleitung folgt der Lektion „Gift cards“ der VaraaAi Academy. Sie legen eine Gutscheinvorlage an, mailen einer Kundin einen Gutschein, aktivieren ihn nach der Zahlung und prüfen den Code, wenn die Beschenkte mit dem Gutschein kommt.",
  ],
  sections: [
    {
      id: "warum-gutscheine",
      title: "Warum Nagelstudio, Friseur oder Spa Gutscheine anbieten sollten",
      blocks: [
        { p: "Eine Maniküre oder eine Gesichtsbehandlung ist ein einfaches Geschenk: Wer schenkt, muss weder Größe noch Farbe erraten, und die Beschenkte hat einen Grund, sich etwas zu gönnen. Die Frage, ob der Salon Gutscheine verkauft, haben die meisten Inhaberinnen schon gehört. Lautet die Antwort ja, nimmt der Salon Geld für eine noch nicht erbrachte Behandlung ein und begrüßt eine Kundin, die noch nie da war." },
        { p: "Gutscheine bei VaraaAi müssen nicht gedruckt werden. Jeder Gutschein ist ein Bild mit QR-Code, das per E-Mail verschickt wird, und ob ein Gutschein noch gültig ist, prüfen Sie direkt im Salon-Dashboard. Ein handgeschriebenes Heft, welche Gutscheine schon eingelöst sind, brauchen Sie nicht." },
        { p: "Was Käuferin und Beschenkte sehen, beschreibt die Anleitung [Salon-Gutschein online kaufen](lesson:the-qua-tang). Dieser Artikel ist die Seite der Inhaberin." },
        { note: "Die Bildschirmfotos zeigen die englische Version. Der Menüpunkt heißt in der deutschen Ansicht „Geschenkgutscheine“; die Seite selbst erscheint dort noch auf Englisch, deshalb stehen ihre Beschriftungen hier auf Englisch.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "gutscheinvorlage",
      title: "Gutscheine für Kosmetikstudio und Salon erstellen: die sechs Felder einer Vorlage",
      blocks: [
        { p: "Bevor Sie einen Gutschein verschicken können, brauchen Sie mindestens eine Vorlage. Eine Vorlage ist das Muster: einmal angelegt, wählen Sie sie bei jedem Verkauf einfach wieder aus. Sie hat sechs Felder:" },
        {
          table: {
            head: ["Feld", "Was es bedeutet", "Beispiel im Video"],
            rows: [
              ["„Service“", "Die Leistung des Gutscheins, aus der Leistungsliste des Salons gewählt", "Gel manicure"],
              ["„Card name“", "Der Name auf dem Gutschein und in der Liste", "Gel manicure gift card"],
              ["„Discount (%)“", "Der Rabatt des Gutscheins in Prozent", "20"],
              ["„Valid for (days after activation)“", "Wie viele Tage der Gutschein ab Aktivierung gilt", "90"],
              ["„Times it can be used“", "Wie oft der Gutschein eingelöst werden kann", "1"],
              ["„Value / price“", "Was die Kundin für den Gutschein zahlt, mit Währung", "36 EUR"],
            ],
          },
        },
        { p: "Das Feld „Service“ übernimmt seine Optionen aus der Leistungsliste des Salons; die Liste muss also zuerst bestehen. Fehlt sie noch, lesen Sie die Anleitung zu den [Leistungen des Salons](lesson:dich-vu)." },
        { p: "Am meisten Überlegung verdienen Gültigkeit und Zahl der Einlösungen. Die Gültigkeit zählt ab dem Tag der Aktivierung, nicht ab dem Anlegen der Vorlage. Beschenkte buchen selten sofort; eine sehr kurze Frist kann also bedeuten, dass eine Kundin mit einem abgelaufenen Gutschein vor Ihnen steht, und das ist für alle unangenehm. Mehrere Einlösungen passen zu Gutscheinen, mit denen Kundinnen mehrmals wiederkommen sollen. Ob es in Ihrem Land Vorgaben zur Gültigkeit von Gutscheinen gibt, klären Sie im Zweifel mit Ihrer Steuer- oder Rechtsberatung; die Lektion macht dazu keine Angaben." },
        { img: { src: shot("times-it-can-be-used-value-price"), alt: "Die Vorlagenfelder mit 20 Prozent Rabatt und 90 Tagen Gültigkeit, das Feld für die Zahl der Einlösungen auf 1 golden umrandet über dem Preis von 36 EUR und der Schaltfläche zum Anlegen der Vorlage" } },
        { note: "Benennen Sie den Gutschein nach der Leistung und so, dass die Beschenkte sofort versteht, was sie bekommt. Der Name steht auf dem Bild, das die Kundin per E-Mail erhält.", kind: "tip", title: "Den Namen liest die Beschenkte zuerst" },
      ],
    },
    {
      id: "zwei-wege-zu-verkaufen",
      title: "Zwei Wege: aus dem Dashboard senden oder Gutscheine online auf der Salon-Website verkaufen",
      blocks: [
        { p: "Gutscheine erreichen Kundinnen auf zwei Wegen. Der entscheidende Unterschied ist, wer den Gutschein wann aktiviert." },
        {
          table: {
            head: ["Verkaufsweg", "Ablauf", "Aktivierung"],
            rows: [
              ["Sie senden den Gutschein", "Die Kundin kauft am Tresen oder fragt per Nachricht. Sie füllen „Send a gift card“ aus und mailen ihn", "Vor dem Senden den Haken für bezahlt setzen, der Gutschein ist sofort aktiv"],
              ["Die Kundin kauft auf der Salon-Website", "Die Kundin wählt einen Gutschein und bestellt ihn. Er erscheint in der Liste „Cards sold / sent“", "Sie drücken „Confirm payment“, sobald das Geld da ist"],
            ],
          },
        },
        { p: "Beim zweiten Weg bekommt die Kundin den Code gleich nach der Bestellung per E-Mail, der Gutschein funktioniert aber erst, wenn der Salon die Zahlung bestätigt. Diese Regel schützt den Salon: Niemand kann einen unbezahlten Gutschein einlösen." },
        { img: { src: shot("confirm-payment-button"), alt: "Ein als zahlungsausstehend markierter Gutschein in der Liste verkaufter und gesendeter Gutscheine mit Schaltflächen zum Ansehen, Herunterladen und erneuten Senden und der golden umrandeten schwarzen Schaltfläche zum Bestätigen der Zahlung", caption: "Ein auf der Website gekaufter Gutschein wartet als „Awaiting payment“, bis Sie „Confirm payment“ drücken." } },
        { note: "Schauen Sie täglich in die Liste „Cards sold / sent“. Ein Gutschein, den die Kundin bezahlt, Sie aber nicht bestätigt haben, funktioniert nicht, wenn die Beschenkte kommt, und das verdirbt das Geschenk.", kind: "warn", title: "Bezahlte Gutscheine nicht warten lassen" },
        { p: "Gutscheine auf der Website gibt es erst, wenn der Salon eine Website hat. Wie Sie eine erstellen, zeigt die Anleitung zur [kostenlosen Website für Ihren Salon](lesson:website-salon)." },
      ],
    },
    {
      id: "wenn-der-gutschein-kommt",
      title: "Den Gutscheincode prüfen, wenn die Kundin mit dem Gutschein kommt",
      blocks: [
        { p: "Wer einen Gutschein bringt, ist oft eine neue Kundin, die ihn geschenkt bekommen hat. Ihr erster Eindruck vom Salon beginnt in dem Moment, in dem Sie den Gutschein entgegennehmen; dieser Schritt muss also schnell und sicher gehen." },
        { p: "Scannen Sie unter „Check and redeem a card“ den QR-Code auf dem Gutschein mit der Handykamera oder tippen Sie den Code ein und drücken Sie „Check code“. Der Gutschein erscheint mit allem, was Sie vor der Behandlung wissen müssen:" },
        {
          ul: [
            "Name des Gutscheins, Leistung und Rabatt.",
            "Status, zum Beispiel „Active“.",
            "Name der Kundin, für die der Gutschein ausgestellt wurde.",
            "Verbleibende Einlösungen.",
            "Ablaufdatum.",
          ],
        },
        { img: { src: shot("check-and-redeem-card-code"), alt: "Das Feld zum Prüfen und Einlösen mit golden umrandetem Gutscheincode, der Schaltfläche zum Prüfen und einem aktiven Gutschein für eine Gel-Maniküre mit 1 von 1 verbleibenden Einlösungen" } },
        { p: "Ist der Gutschein gültig und hat noch Einlösungen, machen Sie die Behandlung und drücken „Record a use“. Eine Einlösung wird abgezogen. Prüfen Sie den Code gleich bei der Ankunft, vor Beginn der Behandlung, damit Fragen zum Ablaufdatum von Anfang an geklärt sind." },
        { p: "Beim Kassieren am Tresen ist der Gutschein eine der Zahlungsarten, wie die Anleitung zu [Kasse und Rechnungen](lesson:thanh-toan-hoa-don) zeigt. Mit der richtigen Zahlungsart bleiben Gutscheinzahlungen in Ihren Umsatzberichten getrennt." },
      ],
    },
    {
      id: "liste-verkaufter-gutscheine",
      title: "Die Liste „Cards sold / sent“: ansehen, herunterladen, erneut senden",
      blocks: [
        { p: "Weiter unten auf der Seite steht die Liste aller verkauften und gesendeten Gutscheine. Jeder Eintrag zeigt Name und E-Mail der Kundin, Gutscheincode, Vorlagenname, Preis, verbleibende Einlösungen und Ablaufdatum sowie den Status." },
        { img: { src: shot("cards-sold-sent-list"), alt: "Die Liste verkaufter und gesendeter Gutscheine mit einem golden umrandeten, als zahlungsausstehend markierten Gutschein für Nam mit Code, Gel-Maniküre-Gutschein, 36 Euro und den Schaltflächen", caption: "Jeder Gutschein hat die Schaltflächen „View card“, „Download“ und „Resend email“." } },
        {
          table: {
            head: ["Schaltfläche", "Wann Sie sie nutzen"],
            rows: [
              ["„View card“", "Sie möchten den Gutschein sehen, den die Kundin bekommen hat"],
              ["„Download“", "Sie möchten das Gutscheinbild als Datei, um es über einen anderen Weg zu schicken"],
              ["„Resend email“", "Die Kundin findet die E-Mail nicht oder hat sie gelöscht"],
              ["„Confirm payment“", "Bei einem auf Ihrer Website gekauften Gutschein, sobald das Geld da ist"],
            ],
          },
        },
        { p: "Käuferinnen überreichen das Geschenk oft gern selbst. Sie leiten die E-Mail mit dem Gutscheincode einfach an die Beschenkte weiter. Möchte eine Kundin das Geschenk auf eigene Art übergeben, laden Sie das Gutscheinbild herunter und schicken es ihr." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Gutscheinverkauf im Salon",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Beim Senden gibt es keine Vorlage zur Auswahl", "„New template“ drücken und zuerst mindestens eine anlegen"],
              ["Eine Kundin hat online gekauft und sagt, der Gutschein funktioniert nicht", "Prüfen, ob das Geld eingegangen ist, dann in der Liste „Confirm payment“ drücken"],
              ["Die Kundin hat die E-Mail mit dem Gutschein verloren", "Den Gutschein unter „Cards sold / sent“ suchen und „Resend email“ drücken"],
              ["Der QR-Code lässt sich nicht öffnen", "Den Gutscheincode von Hand eintippen und „Check code“ drücken"],
              ["Die Kundin fragt, wie viele Einlösungen übrig sind", "Code prüfen. Der Gutschein zeigt verbleibende Einlösungen und Ablaufdatum"],
            ],
          },
        },
        { p: "Ein Gutschein bringt eine neue Kundin einmal herein. Sie zu halten ist die Aufgabe dieses Besuchs und eines [Kundenbindungsprogramms](lesson:the-tich-diem): Aktivieren Sie der Beschenkten am Tag ihres Besuchs eine Treuekarte." },
      ],
    },
  ],
  howTo: {
    title: "Gutscheine im Salon bei VaraaAi anlegen, verschicken und einlösen: die Schritte",
    id: "gutschein-schritte",
    after: "gutscheinvorlage",
    lead: "Die sieben Schritte folgen dem Leben eines Gutscheins, in derselben Reihenfolge wie im Video der Lektion.",
    steps: [
      {
        name: "„Geschenkgutscheine“ öffnen und „New template“ drücken",
        text: "Drücken Sie im Salon-Dashboard auf „Geschenkgutscheine“. Drücken Sie unter „Gift card templates“ auf „New template“, um die Felder zu öffnen. Ohne mindestens eine Vorlage können Sie keinen Gutschein senden.",
        image: { src: shot("gift-card-templates-new-template"), alt: "Der Bereich der Gutscheinvorlagen mit der Schaltfläche für eine neue Vorlage oben, dem Leistungsfeld mit Gel-Maniküre und dem golden umrandeten Feld für den Gutscheinnamen" },
      },
      {
        name: "Vorlage ausfüllen und anlegen",
        text: "Wählen Sie „Service“, tragen Sie „Card name“ und „Discount (%)“ ein, dazu die Tage unter „Valid for (days after activation)“, „Times it can be used“ und „Value / price“. Lesen Sie alles einmal durch und drücken Sie dann „Create template“.",
      },
      {
        name: "Vorlage wählen und Beschenkte eintragen",
        text: "Wählen Sie unter „Send a gift card“ die Vorlage. Tragen Sie Name und E-Mail der Beschenkten und eine Nachricht für den Gutschein ein, etwa einen Geburtstagsgruß. Das Telefonfeld ist freiwillig.",
        image: { src: shot("send-a-gift-card-recipient-name-email"), alt: "Der Bereich zum Senden eines Gutscheins mit gewählter Vorlage für den Gel-Maniküre-Gutschein und den golden umrandeten Feldern für Name und E-Mail der Beschenkten" },
      },
      {
        name: "Haken für bezahlt setzen und Gutschein senden",
        text: "Hat die Kundin schon bezahlt, setzen Sie den Haken im Kästchen für bezahlt, der Gutschein wird damit sofort aktiviert. Drücken Sie dann „Create card image & email it“. Die Kundin bekommt ein Gutscheinbild mit QR-Code, und die Vorschau direkt darunter zeigt Ihnen, was sie erhält.",
        image: { src: shot("paid-box-and-create-card-image-button"), alt: "Das golden umrandete, angehakte Kästchen für bezahlt und sofort aktivieren über der schwarzen Schaltfläche zum Erstellen und Mailen des Gutscheinbilds und der Vorschau" },
      },
      {
        name: "Kommt die Kundin, „Check code“ drücken",
        text: "Gehen Sie zu „Check and redeem a card“. Scannen Sie den QR-Code auf dem Gutschein mit der Handykamera oder tippen Sie den Code ein und drücken Sie „Check code“. Der Gutschein erscheint und zeigt, ob er noch gilt und wie viele Einlösungen übrig sind.",
      },
      {
        name: "„Record a use“ drücken",
        text: "Löst die Kundin den Gutschein für eine Behandlung ein, drücken Sie „Record a use“. Eine Einlösung wird abgezogen. Überspringen Sie diesen Schritt nicht, sonst behält der Gutschein alle Einlösungen.",
        image: { src: shot("record-a-use-button"), alt: "Das Ergebnis einer Codeprüfung mit einem aktiven Gel-Maniküre-Gutschein für Claire und der golden umrandeten schwarzen Schaltfläche zum Erfassen einer Einlösung" },
      },
      {
        name: "Zahlung für online gekaufte Gutscheine bestätigen",
        text: "Gutscheine, die Kundinnen auf Ihrer Salon-Website kaufen, erscheinen ebenfalls in der Liste „Cards sold / sent“. Ist das Geld eingegangen, drücken Sie „Confirm payment“, um den Gutschein zu aktivieren.",
      },
    ],
  },
  faq: [
    {
      q: "Was muss ich zuerst tun, um bei VaraaAi Gutscheine im Salon zu verkaufen?",
      a: "Legen Sie mindestens eine Gutscheinvorlage an. Sie bestimmt Leistung, Rabatt, Gültigkeit, Zahl der Einlösungen und Preis. Erst dann können Sie Gutscheine an Kundinnen senden.",
    },
    {
      q: "Wie bekommt die Kundin den Gutschein?",
      a: "Sie wählen die Vorlage, tragen Name, E-Mail und eine Nachricht der Beschenkten ein und drücken „Create card image & email it“. Die Kundin bekommt ein Gutscheinbild mit QR-Code in ihr Postfach.",
    },
    {
      q: "Wann wird ein auf der Salon-Website gekaufter Gutschein aktiviert?",
      a: "Wenn Sie „Confirm payment“ drücken. Die Kundin bekommt den Code gleich nach der Bestellung per E-Mail, der Gutschein funktioniert aber erst, wenn der Salon die Zahlung bestätigt.",
    },
    {
      q: "Was tue ich, wenn eine Kundin mit einem Gutschein in den Salon kommt?",
      a: "Scannen Sie den QR-Code oder tippen Sie den Code ein und drücken Sie „Check code“, um zu sehen, ob der Gutschein gilt und wie viele Einlösungen übrig sind. Drücken Sie danach „Record a use“.",
    },
    {
      q: "Ab wann läuft die Gültigkeit eines Gutscheins?",
      a: "Das Gültigkeitsfeld zählt die Tage nach der Aktivierung. Die Frist beginnt also mit der Aktivierung, und das Ablaufdatum erscheint, wenn Sie den Code prüfen.",
    },
    {
      q: "Was, wenn eine Kundin die E-Mail mit ihrem Gutschein verliert?",
      a: "Suchen Sie den Gutschein in der Liste „Cards sold / sent“ und drücken Sie „Resend email“. Dort können Sie den Gutschein auch ansehen und sein Bild herunterladen.",
    },
  ],
  related: ["the-tich-diem", "khach-dan-khach", "thanh-toan-hoa-don", "the-qua-tang"],
};

export default article;

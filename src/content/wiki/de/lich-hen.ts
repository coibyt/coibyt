import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lich-hen/${name}.webp`;
const shot = (name: string) => `/wiki/lich-hen/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "terminkalender-salon-termine-eintragen-verschieben",
  lesson: "lich-hen",
  category: "salon",
  title: "Terminkalender im Salon: Buchungen nach Mitarbeiter sehen, Telefontermine eintragen und Termine verschieben",
  metaTitle: "Terminkalender Salon: Termine sehen, eintragen, verschieben",
  metaDescription:
    "So nutzen Nagel-, Friseur- und Spa-Salons den Buchungskalender von VaraaAi: eine Spalte pro Person, Tag, Woche, Monat, Telefontermine und Termine verschieben.",
  keyword: "Terminkalender Salon",
  keywords: [
    "Terminplaner Friseur online",
    "digitales Terminbuch Nagelstudio",
    "telefonische Buchung eintragen",
    "Termine nach Mitarbeiter anzeigen",
    "Kundentermin verschieben",
    "Kundin als No-Show markieren",
    "Salonkalender auf dem Handy",
  ],
  excerpt: "Eine Spalte pro Person im Team, ein Block pro Buchung. Leeren Platz gedrückt halten, um einen Termin anzulegen, antippen zum Aktualisieren, ziehen zum Verschieben.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("salon-toc-co-dien-tho-dang-lam-toc-cho-khach"),
    alt: "In einem klassischen Salon mit vergoldeten Spiegeln und Kronleuchter kämmt eine Friseurin das Haar einer blonden Kundin auf einem violetten Samtstuhl",
  },
  takeaways: [
    "Der Bereich **„Buchungen“** gibt jeder Person im Team eine Spalte und jeder Buchung einen Block, ein Blick zeigt den ganzen Tag.",
    "Ein Block mit **Globus-Symbol** wurde von der Kundschaft online gebucht. Die anderen hat der Salon eingetragen.",
    "Für Anrufe oder spontane Laufkundschaft **halten Sie einen leeren Platz etwa eine Sekunde gedrückt**, zur richtigen Zeit in der richtigen Spalte.",
    "Eine Buchung antippen, um sie zu aktualisieren: „Pay at the counter“, „Complete“, „No-show“ oder „Cancel“.",
    "Verschieben Sie einen Termin, indem Sie **seinen Block ziehen**. Vor dem Verschieben fragt das System nach.",
  ],
  intro: [
    "Ein Terminkalender im Salon ist nur dann nützlich, wenn er drei Fragen beantwortet, sobald das Telefon klingelt: Wer bedient heute wen, welche Zeiten sind frei, und zu wem soll die Anruferin kommen? Ein Terminbuch aus Papier schafft das mit einer Friseurin. Kommen eine zweite und dritte dazu und bucht die Kundschaft auch um Mitternacht online, füllt sich das Buch mit Streichungen und Doppelbuchungen.",
    "Diese Anleitung folgt der Lektion „Bookings: view, add and update“ der VaraaAi Academy. Sie lernen, den Bereich „Buchungen“ zu lesen, einen Telefontermin auf dem Handy einzutragen, nach jeder Kundin den Status zu aktualisieren und einen Termin auf eine andere Zeit zu verschieben.",
  ],
  sections: [
    {
      id: "kalender-lesen",
      title: "Termine nach Mitarbeiter anzeigen: was der Buchungskalender zeigt",
      blocks: [
        { p: "Im Bereich „Buchungen“ arbeiten Inhaberin und Team jeden Tag. Die Spalten sind die Personen im Team, die Zeilen die Stunden, und jede Buchung ist ein Block an der Stelle, wo sich beide treffen. Der Block zeigt Beginn und Ende, den Namen der Kundin und die Leistung." },
        { img: { src: shot("bookings-calendar-one-column-per-staff"), alt: "Englischer Buchungskalender auf dem Handy mit Spalten für Emma, Sofia und Léa, Blöcken mit Uhrzeit, Namen und Leistung sowie golden umrandeten Zählern für vier Termine, vier erledigte und 250 Euro", caption: "Die drei Zähler oben: Termine heute, davon erledigt, und der erwartete Umsatz." } },
        {
          table: {
            head: ["Element", "Bedeutung"],
            rows: [
              ["Drei Zähler oben", "Termine heute, wie viele erledigt sind und der erwartete Umsatz"],
              ["Block mit Globus-Symbol", "Von der Kundschaft online gebucht"],
              ["Block ohne Globus", "Vom Salon eingetragen"],
              ["Namen der Mitarbeiter oben", "Antippen blendet die Spalte dieser Person aus oder ein; „Alle ausblenden“ blendet alle Spalten aus"],
              ["Leiste unten", "Pfeile zum Tageswechsel, das Datum zur Wahl eines beliebigen Tages und die drei Ansichten „Tag“, „Woche“ und „Monat“"],
            ],
          },
        },
        { img: { src: shot("tap-staff-name-to-hide-column"), alt: "Englische Reihe von Schaltflächen über dem Kalender zum Ausblenden aller Spalten und mit den Namen Emma, Sofia und Léa, golden umrandet über den Zählern und den drei Tagesspalten", caption: "Tippen Sie auf einen Namen, um die Spalte dieser Person aus- oder einzublenden." } },
        { p: "Über dem Kalender steht eine kleine Zeile, die sagt, dass der Kalender in der Zeit des Salons angezeigt wird, mit der Zeitzone und Ihrer eigenen Ortszeit. Die Zeitzone folgt dem Land, das Sie bei der [Registrierung des Salons](lesson:dang-ky-salon) gewählt haben. Wer auf Reisen ist, sieht den Kalender also trotzdem in der Zeit des Salons." },
        { p: "Die beiden Arten von Buchungen haben außerdem zwei verschiedene Farben, so erkennen Sie auf einen Blick, welche die Kundschaft selbst gebucht hat. Die Farbe für jede Art können Sie selbst wählen; mehr dazu in der Anleitung zu den [Farben im Terminkalender](lesson:mau-lich-hen)." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutschen Seiten sind genauso aufgebaut. Im Buchungskalender sind Menüpunkt, Ansichten und das Ausblenden der Spalten auf Deutsch beschriftet, Formulare und Schaltflächen der Termine erscheinen noch auf Englisch. In dieser Anleitung steht jeweils die Beschriftung, die Sie in der deutschen Ansicht sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "tag-woche-monat",
      title: "Tag, Woche oder Monat: welche Ansicht wann passt",
      blocks: [
        { p: "Die drei Ansichten in der unteren Leiste beantworten drei verschiedene Fragen. So passen sie in eine gewöhnliche Arbeitswoche:" },
        {
          table: {
            head: ["Ansicht", "Was Sie sehen", "Gut für"],
            rows: [
              ["„Tag“", "Eine Spalte pro Person, jede Buchung nach Uhrzeit", "Den Tag steuern und Anruferinnen in freie Lücken setzen"],
              ["„Woche“", "Eine Spalte pro Tag mit allen Buchungen der Woche", "Sehen, welche Tage voll und welche ruhig sind, wenn Sie das Personal planen"],
              ["„Monat“", "Der ganze Monat mit der Zahl der Buchungen pro Tag", "Vorausschauen und einen freien Tag für Kundschaft finden, die weit im Voraus bucht"],
            ],
          },
        },
        { img: { src: shot("bookings-week-view"), alt: "Englischer Buchungskalender in der Wochenansicht mit Spalten für Montag, Dienstag und Mittwoch, violetten Buchungsblöcken und einem grünen Block mit dem Globus-Symbol einer Online-Buchung" } },
        { img: { src: shot("bookings-month-view"), alt: "Englischer Buchungskalender in der Monatsansicht mit den Tagen im November, der 16. ausgewählt, und kleinen Markierungen unter den Tagen mit Buchungen", caption: "In der Ansicht „Monat“ zeigt jeder Tag, wie viele Buchungen er hat." } },
        { note: "Bei einem größeren Team wird die Tagesansicht auf dem Handy eng. Tippen Sie die Namen der Personen an, die heute nicht arbeiten, um ihre Spalten auszublenden. Dann zeigt der Bildschirm nur, wer heute Kundschaft hat.", kind: "tip", title: "Spalten ausblenden, mehr sehen" },
      ],
    },
    {
      id: "telefontermine-eintragen",
      title: "Telefonische Buchungen und Laufkundschaft eintragen",
      blocks: [
        { p: "Online-Buchungen erscheinen von selbst im Kalender. Aber jeder Salon hat Kundschaft, die anruft, und Menschen, die spontan hereinkommen. Für sie tragen Sie den Termin selbst ein, damit niemand sonst denselben Platz bucht." },
        { p: "Halten Sie einen leeren Platz im Kalender etwa eine Sekunde gedrückt. Das Formular „Book for a customer“ öffnet sich zur gedrückten Uhrzeit und in der gedrückten Spalte, Datum und Uhrzeit müssen Sie also nicht noch einmal wählen. Das Formular hat diese Felder:" },
        {
          table: {
            head: ["Feld", "Hinweis"],
            rows: [
              ["„Service“", "Aus der Leistungsliste des Salons gewählt. Der Preis erscheint direkt darunter"],
              ["„Customer name“", "Der Name, mit dem die Friseurin die Kundin beim Ankommen begrüßt"],
              ["„Phone number“", "Damit der Salon die Kundin erreicht, wenn sich etwas ändert"],
              ["E-Mail", "Freiwillig. Nötig, wenn Sie eine Bestätigungs-E-Mail schicken möchten"],
              ["Notiz", "Freiwillig"],
            ],
          },
        },
        { img: { src: shot("book-for-a-customer-form"), alt: "Englisches Formular für eine Buchung im Namen einer Kundin mit Feldern für Leistung und Preis, dem golden umrandeten Namensfeld und darunter Telefonnummer, optionaler E-Mail und optionaler Notiz" } },
        { p: "Soll die Kundin eine Bestätigung und eine Erinnerung bekommen, tragen Sie ihre E-Mail ein und setzen den Haken bei „Send the customer a confirmation and reminder emails“. Wer telefonisch gebucht hat, hat sonst nichts zum Nachsehen, und eine Bestätigungs-E-Mail schließt diese Lücke." },
        { img: { src: shot("send-confirmation-and-reminder-emails"), alt: "Ende des englischen Buchungsformulars mit dem golden umrandeten Kästchen für Bestätigungs- und Erinnerungs-E-Mails, darunter die Schaltflächen zum Buchen und Abbrechen" } },
      ],
    },
    {
      id: "status-aktualisieren",
      title: "Den Status aktualisieren: erledigt, nicht erschienen, storniert",
      blocks: [
        { p: "Tippen Sie eine Buchung an, um die Details zu öffnen: Leistung, Uhrzeit, Mitarbeiterin und den zu kassierenden Betrag. Eine kleine Zeile sagt, wann die Buchung entstanden ist, entweder „Booked online at …“ oder „Added by the salon at …“." },
        { img: { src: shot("added-by-the-salon-at"), alt: "Englische Details einer Buchung für eine Entspannungsmassage über 70 Euro mit der golden umrandeten Zeile, dass der Salon sie um 09:53 am 16.11.2026 eingetragen hat, darunter Gesamtbetrag und Statusschaltflächen", caption: "Die Zeile „Added by the salon at …“ zeigt, dass der Salon diese Buchung eingetragen hat, und wann." } },
        { p: "Darunter stehen vier Schaltflächen. Drücken Sie nach jeder Kundin die passende, dann stimmt am Abend auch der Zähler für erledigte Termine oben auf der Seite:" },
        {
          table: {
            head: ["Schaltfläche", "Wann Sie sie drücken"],
            rows: [
              ["„Pay at the counter“", "Die Kundin ist bedient und kommt zum Bezahlen an die Kasse"],
              ["„Complete“", "Die Kundin war da und ist bedient, Sie markieren die Buchung als erledigt"],
              ["„No-show“", "Die Kundin ist nicht erschienen. Das wird festgehalten, so sehen Sie, wer öfter Termine versäumt"],
              ["„Cancel“", "Der Termin findet nicht mehr statt"],
            ],
          },
        },
        { p: "Löschen oder ignorieren Sie einen versäumten Termin nicht. Drücken Sie „No-show“, damit er festgehalten wird. Nach einigen solcher Fälle haben Sie etwas Konkretes, um mit dieser Kundin zu sprechen, und einen Anlass, die [Stornierungsbedingungen des Salons](lesson:thanh-toan-chinh-sach) zu überprüfen." },
        { p: "„Pay at the counter“ öffnet Kasse und Rechnung, wie in der Anleitung zur [Kasse und zu Rechnungen im Salon](lesson:thanh-toan-hoa-don) beschrieben. In den Details gibt es außerdem die Schaltfläche „Report income“, mit der Mitarbeiter eintragen, was sie kassiert haben; mehr dazu in der Anleitung zum [Umsatz pro Mitarbeiter](lesson:doanh-thu-nhan-vien)." },
      ],
    },
    {
      id: "verschieben-und-situationen",
      title: "Einen Kundentermin verschieben und andere Alltagssituationen",
      blocks: [
        { p: "Dass eine Kundin ihre Zeit ändern möchte, kommt jeden Tag vor. Sie müssen die Buchung dafür nicht stornieren und neu anlegen. Ziehen Sie den Block auf die neue Uhrzeit, das System fragt „Move this booking?“, und Sie bestätigen. Diese Rückfrage schützt Sie vor einem Finger, der auf dem Handy aus Versehen einen Block verschiebt." },
        { img: { src: shot("drag-booking-to-new-time"), alt: "Englische Tagesansicht mit dem golden umrandeten Block für Classic-Wimpern von Anna Müller von 13:15 bis 14:45 in der mittleren Spalte, bereit zum Ziehen auf eine andere Uhrzeit" } },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Eine Kundin ruft an, während Sie die Hände voll haben", "Den leeren Platz zur richtigen Zeit bei der richtigen Person etwa eine Sekunde gedrückt halten, Name und Telefonnummer eintragen und „Book“ drücken"],
              ["Eine Kundin möchte eine Stunde später kommen", "Den Block auf die neue Uhrzeit ziehen und die Rückfrage bestätigen"],
              ["Die Zeit ist vorbei, die Kundin ist nicht gekommen", "Die Buchung öffnen und „No-show“ drücken"],
              ["Sie möchten wissen, ob die Kundin oder der Salon gebucht hat", "Auf das Globus-Symbol am Block achten oder die Details öffnen und „Booked online at …“ beziehungsweise „Added by the salon at …“ lesen"],
              ["Sie brauchen einen anderen Tag", "Die Pfeile in der unteren Leiste nutzen oder auf das Datum tippen und einen beliebigen Tag wählen"],
            ],
          },
        },
        { p: "Der Kalender füllt sich erst, wenn die Kundschaft eine Möglichkeit zum Buchen hat. Trägt der Salon die meisten Termine noch selbst ein, verteilen Sie Ihren [Link zur Online-Buchung](lesson:chia-se-link) an mehr Stellen. Dann bucht die Kundschaft selbst, und Sie telefonieren weniger." },
      ],
    },
  ],
  howTo: {
    title: "Den Terminkalender im Salon mit VaraaAi nutzen: die Schritte",
    id: "buchungskalender-schritte",
    after: "kalender-lesen",
    lead: "Die sechs Schritte folgen dem Lektionsvideo, vom Lesen des Kalenders bis zum Eintragen, Aktualisieren und Verschieben von Buchungen. Alle funktionieren auf dem Handy.",
    steps: [
      {
        name: "„Buchungen“ öffnen",
        text: "Tippen Sie in der Verwaltung auf „Buchungen“. Jede Person im Team hat eine Spalte, jede Buchung ist ein Block. Oben sehen Sie die Termine von heute, wie viele erledigt sind und den erwarteten Umsatz.",
      },
      {
        name: "Online-Buchungen von Salonbuchungen unterscheiden",
        text: "Ein Block mit Globus-Symbol wurde von der Kundschaft online gebucht, die anderen hat der Salon eingetragen. Tippen Sie oben auf den Namen einer Person, um ihre Spalte aus- oder einzublenden, wenn Sie eine aufgeräumtere Ansicht möchten.",
        image: { src: shot("booked-online-globe-icon"), alt: "Englische Tagesansicht mit einem grünen Block von 15:00 bis 16:15 mit golden umrandetem Globus-Symbol, während die violetten Blöcke vom Salon eingetragen wurden" },
      },
      {
        name: "Tag und Ansicht in der unteren Leiste wechseln",
        text: "Tippen Sie in der unteren Leiste auf die Pfeile, um zu einem anderen Tag zu wechseln, oder auf das Datum, um einen beliebigen Tag zu wählen. Rechts stehen die drei Ansichten „Tag“, „Woche“ und „Monat“.",
        image: { src: shot("bottom-bar-day-week-month"), alt: "Englische untere Leiste des Buchungskalenders mit Pfeilen für den Tageswechsel, dem Datum Montag 16.11. und den golden umrandeten Schaltflächen für Tag, Woche und Monat" },
      },
      {
        name: "Einen leeren Platz gedrückt halten, um eine Buchung anzulegen",
        text: "Halten Sie einen leeren Platz zur richtigen Uhrzeit in der richtigen Spalte etwa eine Sekunde gedrückt. Wählen Sie in „Book for a customer“ den „Service“ und tragen Sie „Customer name“ und „Phone number“ ein. Für eine Bestätigung ergänzen Sie die E-Mail und setzen den Haken darunter, dann drücken Sie „Book“.",
        image: { src: shot("hold-empty-slot-to-add-booking"), alt: "Englische Tagesansicht mit einem golden umrandeten leeren Platz gegen 16 Uhr in der zweiten Spalte, der gedrückt gehalten wird, um eine Buchung anzulegen" },
      },
      {
        name: "Eine Buchung antippen und den Status aktualisieren",
        text: "Tippen Sie eine Buchung an, um Leistung, Uhrzeit und den zu kassierenden Betrag zu sehen. Ist die Kundin bedient, drücken Sie „Pay at the counter“ oder „Complete“. Ist sie nicht gekommen, drücken Sie „No-show“, und zum Stornieren „Cancel“.",
        image: { src: shot("pay-at-the-counter-complete-no-show-cancel"), alt: "Englische Buchungsdetails mit der golden umrandeten Schaltfläche zum Bezahlen an der Kasse neben den Schaltflächen für erledigt, nicht erschienen und stornieren, darunter die Leiste zum Melden der Einnahmen" },
      },
      {
        name: "Eine Buchung zum Verschieben ziehen",
        text: "Zum Verschieben ziehen Sie den Block auf die neue Uhrzeit und lassen los. Das System fragt vor dem Verschieben nach. Sagen Sie der Kundin die neue Zeit gleich, damit Sie beide dieselbe im Kopf haben.",
      },
    ],
  },
  faq: [
    {
      q: "Wie trage ich auf dem Handy einen Termin für eine Kundin ein, die anruft?",
      a: "Halten Sie im Bereich „Buchungen“ einen leeren Platz etwa eine Sekunde gedrückt. Das Formular „Book for a customer“ öffnet sich zur gedrückten Uhrzeit in der gedrückten Spalte. Leistung wählen, Name und Telefonnummer eintragen und „Book“ drücken.",
    },
    {
      q: "Was bedeutet das Globus-Symbol an einer Buchung?",
      a: "Es bedeutet, dass die Kundschaft online gebucht hat. Buchungen, die der Salon eingetragen hat, haben ein anderes Symbol und eine andere Farbe, so unterscheiden Sie beide im Kalender.",
    },
    {
      q: "Welche Schaltfläche drücke ich, wenn eine Kundin nicht erscheint?",
      a: "Öffnen Sie die Buchung der Kundin und drücken Sie „No-show“. Das wird festgehalten, so sehen Sie, welche Kundschaft öfter Termine versäumt.",
    },
    {
      q: "Wie verschiebe ich einen Kundentermin auf eine andere Uhrzeit?",
      a: "Ziehen Sie den Block der Buchung im Kalender auf die neue Uhrzeit. Das System fragt vor dem Verschieben nach, und sobald Sie bestätigen, ist die Buchung verschoben.",
    },
    {
      q: "Bekommt die Kundin eine Bestätigung, wenn ich den Termin selbst eintrage?",
      a: "Ja, wenn Sie in „Book for a customer“ ihre E-Mail eintragen und den Haken bei „Send the customer a confirmation and reminder emails“ setzen. Die E-Mail ist freiwillig; die Buchung entsteht auch, wenn Sie das Feld leer lassen.",
    },
    {
      q: "Wie sehe ich, wann eine Buchung angelegt wurde?",
      a: "Tippen Sie die Buchung an, um die Details zu öffnen. Eine kleine Zeile sagt „Booked online at …“ bei Buchungen, die die Kundschaft selbst gemacht hat, oder „Added by the salon at …“ bei Buchungen, die der Salon eingetragen hat.",
    },
  ],
  related: ["mau-lich-hen", "thanh-toan-hoa-don", "doanh-thu-nhan-vien", "khach-hang"],
};

export default article;

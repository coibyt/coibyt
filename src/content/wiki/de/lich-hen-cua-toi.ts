import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/lich-hen-cua-toi/${name}.webp`;
const shot = (name: string) => `/wiki/lich-hen-cua-toi/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salontermin-online-stornieren",
  lesson: "lich-hen-cua-toi",
  category: "booking",
  title: "Salontermin online stornieren und Ihre Buchungen bei VaraaAi prüfen: so geht es ohne Anruf",
  metaTitle: "Salontermin online stornieren: so geht es bei VaraaAi",
  metaDescription:
    "Salontermin unter „Meine Buchungen“ bei VaraaAi prüfen und stornieren: Buchungsdetails, Stornobedingungen des Salons und was gilt, wenn die Frist vorbei ist.",
  keyword: "Salontermin online stornieren",
  keywords: [
    "Friseurtermin absagen",
    "Kosmetiktermin stornieren",
    "Nageltermin absagen",
    "Stornobedingungen Salon",
    "Termin im Salon verschieben",
    "VaraaAi Meine Buchungen",
  ],
  excerpt: "Unter „Meine Buchungen“ Uhrzeit und Adresse des Salons nachsehen und innerhalb der Frist des Salons selbst stornieren, ohne anzurufen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-xem-lai-lich-hen-lam-dep-tren-dien-thoai"),
    alt: "Eine blonde Frau mit pflaumenfarbenem Schal sitzt am Fenster und schaut konzentriert auf ihr Handy, auf dem Tisch steht eine Tasse Kaffee",
  },
  takeaways: [
    "Alle Ihre Buchungen stehen unter **„Meine Buchungen“**; Sie öffnen den Bereich mit einem Tipp auf Ihren Namen oben.",
    "„View booking details“ zeigt Mitarbeiterin oder Mitarbeiter, Uhrzeit sowie **Adresse und Telefonnummer** des Salons.",
    "Zum Stornieren: „Buchung stornieren“ drücken, die „Cancellation policy“ lesen, dann „Confirm cancellation“ drücken.",
    "Jeder Salon legt seine eigene **Frist für die Selbststornierung** fest, zum Beispiel bis 24 Stunden vor dem Termin. Danach wenden Sie sich direkt an den Salon.",
    "Eine stornierte Buchung zeigt „Storniert“. Wer früh storniert, gibt dem Salon Zeit, den Termin an jemand anderen zu vergeben.",
  ],
  intro: [
    "Wenn etwas dazwischenkommt und Sie einen Salontermin online stornieren möchten oder einfach nachsehen wollen, wann und wo Sie gebucht haben, müssen Sie nicht im Salon anrufen und warten, bis jemand abnimmt. Bei VaraaAi erledigen Sie beides selbst unter „Meine Buchungen“.",
    "Diese Anleitung folgt der Lektion „See and cancel a booking“ der VaraaAi Academy. Sie erfahren, wo Ihre Buchungen stehen, wie Sie die Buchungsdetails lesen, wie Sie innerhalb der Frist des Salons richtig stornieren und was Sie tun, wenn die Frist abgelaufen ist.",
  ],
  sections: [
    {
      id: "was-meine-buchungen-zeigt",
      title: "Was Ihnen „Meine Buchungen“ verrät",
      blocks: [
        { p: "Hier steht jede Buchung, die Sie mit Ihrem Konto gemacht haben. Jede Buchung ist eine eigene Karte, und schon die Karte zeigt das Wichtigste, ohne dass Sie etwas öffnen müssen." },
        {
          table: {
            head: ["Sie möchten wissen", "Wo Sie nachsehen"],
            rows: [
              ["Welcher Salon und welche Leistung", "Die ersten beiden Zeilen der Karte: Salonname und Leistung"],
              ["Datum und Uhrzeit", "Die Zeile direkt unter der Leistung"],
              ["Der Preis", "Der Betrag neben den Schaltflächen der Karte"],
              ["Ob der Salon die Buchung angenommen hat", "Die Statusanzeige, zum Beispiel „Bestätigt“"],
              ["Wer die Behandlung macht, wo der Salon ist, welche Nummer Sie anrufen", "Auf „View booking details“ drücken"],
            ],
          },
        },
        { img: { src: shot("leave-a-review-button-after-visit"), alt: "Englische Ansicht der Buchungsliste mit Buchungskarten, Preisen, den Anzeigen für bestätigt und storniert, der Detail-Schaltfläche und einer hervorgehobenen Schaltfläche für eine Bewertung", caption: "Jede Buchung ist eine Karte mit Preis, Status und Schaltflächen. Die Bildschirmfotos zeigen die englische Version; die deutsche Ansicht ist genauso aufgebaut, einige Beschriftungen erscheinen dort noch auf Englisch." } },
        { p: "Für diesen Bereich müssen Sie angemeldet sein. Haben Sie bei Ihrer ersten Buchung im Schritt mit Ihren Daten eine E-Mail und ein Passwort eingegeben, gibt es Ihr Konto bereits. Wissen Sie nicht genau, wie Sie sich anmelden, oder haben Sie Ihr Passwort vergessen, hilft die Anleitung [Konto erstellen und anmelden](lesson:tai-khoan)." },
      ],
    },
    {
      id: "stornofrist",
      title: "Die Stornofrist und die Stornobedingungen des Salons",
      blocks: [
        { p: "VaraaAi legt nicht eine Stornofrist für alle Salons fest. Jeder Salon schreibt seine eigene in seine Stornobedingungen, und Sie sehen sie zweimal: wenn Sie die Buchung bestätigen und wenn Sie auf „Buchung stornieren“ drücken. Im Video der Lektion sagen die Bedingungen des Beispielsalons, dass Sie bis 24 Stunden vor dem Termin kostenlos stornieren oder verschieben können und dass spätere Absagen oder Nichterscheinen berechnet werden können." },
        { p: "Die Frist hat einen praktischen Grund. Ein Termin, der in letzter Minute frei wird, lässt sich kaum noch vergeben, und die eingeplante Person wartet umsonst. Je früher Sie stornieren, desto eher bekommt eine andere Kundin, die genau diese Zeit braucht, den Platz." },
        { note: "Ist die Frist für die Selbststornierung abgelaufen, wenden Sie sich direkt an den Salon. Der Salon kann die Buchung für Sie stornieren oder verschieben. Die Telefonnummer steht in „View booking details“.", kind: "warn", title: "Nach Ablauf der Frist" },
      ],
    },
    {
      id: "uhrzeit-aendern",
      title: "Lieber die Uhrzeit ändern als stornieren?",
      blocks: [
        { p: "Die Lektion zeigt die zwei Dinge, die Sie als Kundin oder Kunde in diesem Bereich tun: nachsehen und stornieren. Eine Buchung auf eine andere Zeit zu verschieben, übernimmt der Salon. Wenn Sie eine andere Uhrzeit möchten, sagen Sie dem Salon also am einfachsten, wann Sie stattdessen kommen möchten." },
        {
          ul: [
            "**Anrufen:** Die Telefonnummer des Salons steht in „View booking details“.",
            "**Nachricht schreiben:** Öffnen Sie die Seite des Salons und nutzen Sie den [Chat mit dem Salon](lesson:chat-voi-salon); der Salon antwortet im selben Chat.",
            "**Selbst neu buchen:** Sind Sie noch innerhalb der Frist, stornieren Sie die alte Buchung und [buchen Sie neu](lesson:dat-lich-online), zu einer passenderen Zeit.",
          ],
        },
        { note: "Wenn Sie selbst neu buchen, prüfen Sie zuerst, ob der Salon am gewünschten Tag noch eine freie Zeit hat, und stornieren Sie erst dann die alte Buchung. Wer zuerst storniert und dann einen ausgebuchten Tag vorfindet, hat am Ende keinen der beiden Termine.", kind: "tip", title: "Aus der Praxis" },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen mit einer gemachten Buchung",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Sie haben die Uhrzeit vergessen", "„Meine Buchungen“ öffnen: Datum und Uhrzeit stehen auf der Karte"],
              ["Sie wissen die Adresse des Salons nicht mehr", "Auf „View booking details“ drücken: Adresse und Telefonnummer stehen im Detailfenster"],
              ["Sie haben versehentlich „Buchung stornieren“ gedrückt", "Im Fenster mit den Bedingungen „Keep booking“ statt „Confirm cancellation“ drücken. Nichts ändert sich"],
              ["Die Frist für die Selbststornierung ist abgelaufen", "Den Salon direkt kontaktieren und um Stornierung oder Verschiebung bitten"],
              ["Sie haben storniert, möchten aber doch hin", "Auf der Seite des Salons neu buchen"],
              ["In der Liste erscheinen keine Buchungen", "Prüfen, ob Sie mit dem Konto angemeldet sind, mit dem Sie gebucht haben"],
            ],
          },
        },
      ],
    },
    {
      id: "nach-dem-besuch",
      title: "Nach dem Besuch: zurückkommen und bewerten",
      blocks: [
        { p: "„Meine Buchungen“ ist auch nach der Behandlung nützlich. Auf der Buchungskarte gibt es die Schaltfläche „Bewertung abgeben“. Damit vergeben Sie Sterne und schreiben ein paar Zeilen, wie der Besuch war. Die Lektion [Bewertung nach dem Besuch schreiben](lesson:viet-danh-gia) zeigt, wie es geht." },
        { p: "Gehen Sie regelmäßig in denselben Salon, fragen Sie nach einer [Treuekarte](lesson:the-thanh-vien): Jeder Besuch bringt einen Stempel, und eine volle Karte bringt einen Rabatt. Um Ihre Buchungen schneller zu öffnen, können Sie [die VaraaAi-App installieren](/app) und auf den Startbildschirm legen." },
      ],
    },
  ],
  howTo: {
    title: "Salontermin bei VaraaAi prüfen und online stornieren: die Schritte",
    id: "storno-schritte",
    after: "was-meine-buchungen-zeigt",
    lead: "Die ersten drei Schritte dienen zum Nachsehen, die letzten drei zum Stornieren. Brauchen Sie nur die Uhrzeit, hören Sie nach Schritt drei auf.",
    steps: [
      {
        name: "„Meine Buchungen“ öffnen",
        text: "Melden Sie sich bei VaraaAi an. Tippen Sie oben auf Ihren Namen und wählen Sie im Menü „Meine Buchungen“. Ihre Buchungen erscheinen als einzelne Karten.",
        image: { src: shot("open-my-bookings-from-account-menu"), alt: "Englische Ansicht der Buchungsseite auf einem Tablet mit hervorgehobener Konto-Schaltfläche oben rechts und zwei Buchungskarten darunter" },
      },
      {
        name: "Die Buchungskarte lesen",
        text: "Jede Karte zeigt Salon, Leistung, Datum und Uhrzeit, Preis und Status, zum Beispiel „Bestätigt“. Suchen Sie die richtige Buchung, bevor Sie etwas drücken, vor allem wenn Sie mehrere beim selben Salon haben.",
        image: { src: shot("booking-card-salon-service-time-price"), alt: "Golden hervorgehobene Buchungskarte mit Salon, einer Entspannungsmassage, Datum und Uhrzeit, 70 Euro und der Anzeige für bestätigt" },
      },
      {
        name: "Auf „View booking details“ drücken",
        text: "Es öffnet sich ein Fenster mit dem Namen der Mitarbeiterin oder des Mitarbeiters, der Uhrzeit sowie Adresse und Telefonnummer des Salons. Hier holen Sie sich die Adresse für den Weg oder die Nummer, wenn Sie anrufen müssen.",
        image: { src: shot("view-booking-details-staff-address-phone"), alt: "Englisches Detailfenster einer Buchung mit Salon, Leistung, der Mitarbeiterin Emma, Uhrzeit, Adresse, Telefonnummer und Preis" },
      },
      {
        name: "Auf „Buchung stornieren“ drücken",
        text: "Müssen Sie absagen, steht die Schaltfläche „Buchung stornieren“ unten im Fenster. Ein Druck darauf storniert noch nicht: Zuerst sehen Sie die Bedingungen des Salons.",
        image: { src: shot("press-cancel-booking"), alt: "Englisches Detailfenster einer Buchung bei VaraaAi mit der rot umrandeten Schaltfläche zum Stornieren, unten golden hervorgehoben" },
      },
      {
        name: "Die „Cancellation policy“ lesen und „Confirm cancellation“ drücken",
        text: "Die „Cancellation policy“ sagt, bis wann Sie selbst stornieren können, zum Beispiel bis 24 Stunden vor dem Termin. Haben Sie sie gelesen, drücken Sie „Confirm cancellation“. Überlegen Sie es sich anders, drücken Sie „Keep booking“.",
        image: { src: shot("cancellation-policy-confirm-cancellation"), alt: "Englischer Text der Stornobedingungen des Salons mit der hervorgehobenen roten Schaltfläche zum Bestätigen der Stornierung und daneben der Option, die Buchung zu behalten" },
      },
      {
        name: "Auf den Status „Storniert“ achten",
        text: "Zurück in der Liste zeigt die stornierte Buchung nun „Storniert“ statt „Bestätigt“. Sehen Sie diese Anzeige, ist die Stornierung erledigt und die Zeit für den Salon wieder frei.",
        image: { src: shot("booking-status-cancelled"), alt: "Englische Buchungsliste mit der golden hervorgehobenen Buchung der Entspannungsmassage, deren Statusanzeige jetzt storniert zeigt" },
      },
    ],
  },
  faq: [
    {
      q: "Wo storniere ich einen Salontermin bei VaraaAi?",
      a: "Melden Sie sich an, tippen Sie oben auf Ihren Namen und wählen Sie „Meine Buchungen“. Drücken Sie bei der Buchung auf „View booking details“, dann auf „Buchung stornieren“, lesen Sie die Bedingungen und drücken Sie „Confirm cancellation“.",
    },
    {
      q: "Wie lange vorher kann ich stornieren?",
      a: "Das hängt vom Salon ab. Jeder Salon legt seine eigene Frist für die Selbststornierung in seinen Stornobedingungen fest, die Sie sehen, wenn Sie „Buchung stornieren“ drücken. Im Beispiel der Lektion können Sie bis 24 Stunden vor dem Termin selbst stornieren.",
    },
    {
      q: "Was mache ich, wenn die Stornofrist abgelaufen ist?",
      a: "Wenden Sie sich direkt an den Salon. Der Salon kann die Buchung für Sie stornieren oder verschieben. Seine Telefonnummer finden Sie bei der Buchung unter „View booking details“.",
    },
    {
      q: "Wie ändere ich die Uhrzeit meines Termins?",
      a: "Bitten Sie den Salon per Telefon oder Nachricht, die Buchung zu verschieben. Sind Sie noch innerhalb der Stornofrist, können Sie auch die alte Buchung stornieren und zu einer anderen Zeit neu buchen.",
    },
    {
      q: "Woran sehe ich, dass die Stornierung geklappt hat?",
      a: "Nachdem Sie „Confirm cancellation“ gedrückt haben, zeigt die Buchung in der Liste „Storniert“. Steht auf der Karte noch „Bestätigt“, ist die Buchung nicht storniert.",
    },
    {
      q: "Wo sehe ich Adresse und Telefonnummer des gebuchten Salons?",
      a: "Drücken Sie unter „Meine Buchungen“ bei der Buchung auf „View booking details“. Das Fenster zeigt Mitarbeiterin oder Mitarbeiter, Uhrzeit sowie Adresse und Telefonnummer des Salons.",
    },
  ],
  related: ["chat-voi-salon", "viet-danh-gia", "dat-lich-online", "tai-khoan"],
};

export default article;

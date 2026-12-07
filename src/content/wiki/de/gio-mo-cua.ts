import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/gio-mo-cua/${name}.webp`;
const shot = (name: string) => `/wiki/gio-mo-cua/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-oeffnungszeiten-festlegen-mittagspause-feiertage",
  lesson: "gio-mo-cua",
  category: "salon",
  title: "Öffnungszeiten festlegen im Salon: Wochenplan, Mittagspause und Feiertage auf der Buchungsseite",
  metaTitle: "Öffnungszeiten festlegen: Wochenplan, Mittagspause, Feiertage",
  metaDescription:
    "So legen Sie die Öffnungszeiten Ihres Salons bei VaraaAi fest: Woche per Vorgabe füllen, einzelne Tage anpassen, Mittagspause als Schicht, Feiertage sperren.",
  keyword: "Öffnungszeiten festlegen",
  keywords: [
    "Öffnungszeiten Salon online",
    "Mittagspause in den Öffnungszeiten",
    "Feiertage im Salonkalender eintragen",
    "Betriebsferien für Online-Buchung sperren",
    "Wochenplan Nagelstudio",
    "Buchung außerhalb der Öffnungszeiten",
  ],
  excerpt: "Gebucht wird nur innerhalb Ihrer Öffnungszeiten. Eine Vorgabe füllt die Woche, eine zweite Schicht schafft die Mittagspause, und ein Feiertag ist mit einem Tipp gesperrt.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-thu-gian-trong-spa-sang-trong"),
    alt: "Eine Frau im weißen Bademantel entspannt an einem von Kerzen beleuchteten Spa-Becken, während eine Mitarbeiterin in Schwarz mit einem Tablett vorbeigeht",
  },
  takeaways: [
    "Die Kundschaft **kann nur innerhalb Ihrer Öffnungszeiten buchen**. Legen Sie sie fest, bevor Sie Online-Buchungen annehmen.",
    "Eine **Schnellvorgabe** füllt die ganze Woche, danach passen Sie einzelne Tage an.",
    "Schließt der Salon mittags, fügen Sie mit **„Add shift“** eine zweite Schicht hinzu. Die Lücke zwischen beiden Schichten ist die Pause.",
    "Tage unter **„Holidays & closed days“** können nicht gebucht werden, auch wenn sie normale Arbeitstage sind.",
    "Nach jeder Änderung „Save opening hours“ drücken, sonst bleiben die alten Zeiten aktiv.",
  ],
  intro: [
    "Öffnungszeiten festlegen ist die kürzeste Aufgabe, wenn Sie Ihren Salon online bringen, etwa eine Minute, und doch entscheidet sie, welche Zeiten die Kundschaft wählen kann. Die Buchungsseite lässt nur buchen, solange Sie geöffnet haben. Ist ein Tag falsch eingetragen, bucht jemand, wenn niemand da ist, oder der Salon ist offen und niemand kann buchen.",
    "Diese Anleitung folgt der Lektion „Opening hours and days off“ der VaraaAi Academy. Sie tragen den Wochenplan ein, teilen den Tag um eine Mittagspause und sperren die Tage, an denen der Salon geschlossen ist, rechtzeitig im Voraus.",
  ],
  sections: [
    {
      id: "warum-die-zeiten-stimmen-muessen",
      title: "Warum die Öffnungszeiten vor der ersten Online-Buchung stimmen müssen",
      blocks: [
        { p: "Ruft eine Kundin an, weiß die Person am Telefon, ob der Salon an dem Tag geöffnet hat. Eine Buchungsseite hat niemanden dazwischen. Sie verlässt sich ganz auf die eingetragenen Zeiten, um zu entscheiden, welche Uhrzeiten sie anzeigt." },
        { p: "Die Zeile oben im Bereich „Öffnungszeiten“ nennt die Regel: Customers can only book while you're open, also nur während der Öffnungszeiten. Sie fügt hinzu, dass sich die Online-Buchung sofort anpasst, wenn Sie Mittagspausen und Feiertage eintragen. Sie ändern die Zeiten an einer Stelle, und die Kundschaft sieht die Änderung überall, wo sie bucht." },
        { p: "Ein Termin an einem Ruhetag ärgert alle. Die Kundin steht vor verschlossener Tür, und Sie müssen anrufen, sich entschuldigen und neu planen. Eine Minute für richtige Zeiten kostet viel weniger als ein solcher Tag." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi. Die deutschen Seiten sind genauso aufgebaut; der Menüpunkt heißt „Öffnungszeiten“, die Beschriftungen auf der Seite selbst erscheinen noch auf Englisch und stehen hier so, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vorher-aufschreiben",
      title: "Bevor Sie anfangen: die echte Arbeitswoche des Salons aufschreiben",
      blocks: [
        { p: "Beantworten Sie vier Fragen zu Ihrem Salon, bevor Sie die Verwaltung öffnen:" },
        {
          ul: [
            "An welchen Wochentagen ist der Salon geöffnet, an welchen geschlossen?",
            "Von wann bis wann ist an jedem Tag geöffnet? Ist das Wochenende anders als die Werktage?",
            "Macht der Salon Mittagspause, und wenn ja, von wann bis wann?",
            "Stehen Feiertage, Betriebsferien oder andere Tage an, an denen geschlossen ist?",
          ],
        },
        { note: "Unter der Überschrift „Weekly schedule“ steht eine Zeile mit der Zeitzone des Salons, zum Beispiel Time zone: Europe/Berlin. Werfen Sie einen Blick darauf. Die Zeitzone richtet sich nach dem Land, das Sie bei der [Registrierung des Salons](lesson:dang-ky-salon) gewählt haben, und jede eingetragene Uhrzeit gilt in dieser Zeitzone.", kind: "info", title: "Zeitzone prüfen" },
      ],
    },
    {
      id: "vorgaben-und-einzelne-tage",
      title: "Schnellvorgaben und das Anpassen einzelner Tage",
      blocks: [
        { p: "Die „Quick presets“ sind gängige Wochenpläne zum sofortigen Gebrauch. Ein Druck darauf füllt alle Wochentage auf einmal. Das Lektionsvideo zeigt drei:" },
        {
          table: {
            head: ["Schnellvorgabe", "Bedeutung"],
            rows: [
              ["Mon–Fri · 9:00–18:00", "Montag bis Freitag, 9 bis 18 Uhr geöffnet"],
              ["Mon–Sat · 9:00–19:00", "Montag bis Samstag, 9 bis 19 Uhr geöffnet"],
              ["Every day · 10:00–20:00", "Alle sieben Tage, 10 bis 20 Uhr geöffnet"],
            ],
          },
        },
        { p: "Kaum ein Salon passt genau zu einer Vorgabe. Nehmen Sie die nächstliegende und ändern Sie die Tage, die abweichen. Jeder Tag hat einen Schalter zum Ein- und Ausschalten und zwei Zeitfelder für Öffnen und Schließen. Ein eingeschalteter Tag zeigt unter seinem Namen „Open“." },
        { note: "Schließt der Salon samstags früher, drücken Sie die Vorgabe und ändern danach nur die Schließzeit am Samstag. Die ganze Woche neu einzutragen ist nicht nötig.", kind: "tip", title: "Kleiner Tipp" },
      ],
    },
    {
      id: "mittagspause",
      title: "Eine Mittagspause in die Öffnungszeiten einbauen mit „Add shift“",
      blocks: [
        { p: "Jeder Tag kann zwei Schichten haben. Die Zeit zwischen der ersten und der zweiten Schicht ist eine Pause, in die niemand buchen kann. So sperren Sie die Mittagspause, ohne den ganzen Tag auszuschalten." },
        { p: "Angenommen, der Salon arbeitet morgens bis 12 Uhr, macht eine Stunde Pause und arbeitet dann bis zum Abend. Lassen Sie die erste Schicht um 12:00 enden, drücken Sie „Add shift“ und beginnen Sie die zweite Schicht um 13:00. Zwischen 12 und 13 Uhr kann dann nichts gebucht werden." },
        { p: "Am dringendsten braucht das ein Salon mit nur einer Person. Ohne Vertretung kann sich der Kalender sonst von morgens bis abends füllen, ohne einen Moment zum Essen." },
      ],
    },
    {
      id: "feiertage",
      title: "Feiertage eintragen und Tage für die Online-Buchung sperren",
      blocks: [
        { p: "Der Wochenplan wiederholt sich jede Woche. Ausnahmen gehören unter „Holidays & closed days“, unterhalb des Wochenplans. An diesen Tagen kann niemand buchen, auch wenn der Tag sonst ein Arbeitstag ist." },
        { img: { src: shot("closed-days-reason-and-add-button"), alt: "Englischer Bereich für Feiertage und Schließtage mit Datumsfeldern für Beginn und optionales Ende, dem golden umrandeten Feld für den Grund und der Schaltfläche zum Hinzufügen", caption: "„To (optional)“ darf leer bleiben. Für einen einzelnen freien Tag genügt „From“." } },
        { p: "Es gibt zwei Wege. Der erste: „From“ wählen, bei mehreren Tagen auch „To (optional)“, den Grund eintragen und „Add closed days“ drücken. Das Feld für den Grund schlägt Beispiele wie Weihnachtspause oder Renovierung vor. Der zweite: Tippen Sie direkt darunter unter „Upcoming holidays“ auf einen Vorschlag, und der Tag ist mit einem Tipp eingetragen." },
        { note: "Die Vorschläge sind eine kurze Liste fester Daten wie Neujahr und die Weihnachtsfeiertage, und nicht jedes vorgeschlagene Datum ist in Ihrem Land ein Feiertag. Prüfen Sie jeden Vorschlag, bevor Sie tippen. Bewegliche Feiertage wie Ostern oder Pfingsten und die Feiertage Ihres Bundeslandes oder Kantons tragen Sie selbst mit „From“ und „To (optional)“ ein.", kind: "warn", title: "Feiertage in Deutschland, Österreich und der Schweiz" },
        { note: "Tragen Sie Schließtage so früh ein, wie Sie sie kennen. Viele buchen Tage oder Wochen im Voraus, und ein Tag, der gesperrt ist, bevor jemand ihn bucht, erspart Ihnen Anrufe zum Verschieben.", kind: "tip", title: "Lieber früh" },
      ],
    },
    {
      id: "arbeitszeiten-mitarbeiter",
      title: "Öffnungszeiten des Salons und Arbeitszeiten der einzelnen Mitarbeiter",
      blocks: [
        { p: "Die Öffnungszeiten sind der Rahmen für den ganzen Salon. Innerhalb dieses Rahmens kann jede Person ihren eigenen Plan haben, etwa nur vormittags, nur nachmittags oder andere freie Tage. Das stellen Sie im Bereich „Mitarbeiter“ mit der Schaltfläche „Schedule“ auf der Karte jeder Person ein. Die Anleitung zur [Mitarbeiterverwaltung im Salon](lesson:nhan-vien) erklärt das." },
        { p: "Stimmen die Öffnungszeiten, hat Ihre Buchungsseite die drei Dinge, die die Kundschaft braucht: [Leistungen und Preise](lesson:dich-vu), Personen, die sie ausführen, und freie Zeiten. Bevor Sie die Kundschaft einladen, bleibt noch, [Stornierungsbedingungen festzulegen](lesson:thanh-toan-chinh-sach) und dann [den Buchungslink zu teilen](lesson:chia-se-link)." },
      ],
    },
  ],
  howTo: {
    title: "Öffnungszeiten im Salon festlegen bei VaraaAi: die Schritte",
    id: "oeffnungszeiten-schritte",
    after: "vorher-aufschreiben",
    lead: "Die ersten sechs Schritte betreffen den Wochenplan, die letzten zwei die freien Tage. Alles liegt in der Verwaltung unter „Öffnungszeiten“.",
    steps: [
      {
        name: "„Öffnungszeiten“ öffnen",
        text: "Tippen Sie in der Verwaltung im Menü auf „Öffnungszeiten“. Die Karte oben zeigt, ob der Salon gerade geöffnet ist, dazu die Öffnungsstunden pro Woche, die Arbeitstage und die kommenden Schließtage.",
        image: { src: shot("your-salons-opening-hours-card"), alt: "Englische Übersichtskarte der Öffnungszeiten: gerade geschlossen, 60 Stunden pro Woche geöffnet, 6 von 7 Arbeitstagen und keine kommenden Schließtage" },
      },
      {
        name: "Eine Schnellvorgabe drücken",
        text: "Drücken Sie unter „Weekly schedule“ eine der „Quick presets“, zum Beispiel Mon–Sat · 9:00–19:00. Alle Tage sind sofort ausgefüllt. Schneller kommen Sie nicht zu Zeiten für die ganze Woche.",
        image: { src: shot("quick-presets-fill-whole-week"), alt: "Englischer Wochenplan mit drei Schnellvorgaben und der Zeile zur Zeitzone, die Vorgabe Montag bis Samstag 9 bis 19 Uhr golden umrandet" },
      },
      {
        name: "Jeden Tag ein- oder ausschalten",
        text: "Jeder Tag hat links einen Schalter. Schalten Sie die Tage aus, an denen der Salon geschlossen ist, und die Tage ein, an denen er öffnet. Prüfen Sie den festen Ruhetag des Salons, bevor Sie weitermachen.",
        image: { src: shot("switch-day-on-or-off"), alt: "Englische Ansicht mit dem golden umrandeten Schalter für Montag, darunter der Hinweis auf geöffnet sowie die Öffnungs- und Schließzeit" },
      },
      {
        name: "Öffnungs- und Schließzeiten bearbeiten",
        text: "Tippen Sie auf die Zeitfelder eines Tages, um Öffnen und Schließen zu ändern. Gehen Sie die Tage durch, deren Zeiten von der Vorgabe abweichen, etwa das Wochenende.",
        image: { src: shot("edit-opening-and-closing-times"), alt: "Öffnungszeit 09:00 und Schließzeit 18:00 am Montag, golden umrandet im englischen Wochenplan des Salons" },
      },
      {
        name: "Bei Mittagspause „Add shift“ drücken",
        text: "Schließt der Salon mittags, drücken Sie an diesem Tag „Add shift“, um eine zweite Schicht zu bekommen. Lassen Sie die erste Schicht zu Beginn der Pause enden und die zweite beim Wiederöffnen beginnen. Die Lücke dazwischen ist die Pause.",
        image: { src: shot("add-shift-for-lunch-break"), alt: "Die golden umrandete englische Schaltfläche für eine weitere Schicht rechts neben Montag, mit der eine zweite Schicht am selben Tag entsteht" },
      },
      {
        name: "„Save opening hours“ drücken",
        text: "Sobald Sie etwas ändern, erscheint unten am Bildschirm die Leiste „You have unsaved changes“. Drücken Sie „Save opening hours“. Bis Sie speichern, nutzt die Buchungsseite die alten Zeiten.",
        image: { src: shot("save-opening-hours-button"), alt: "Englische Leiste unten am Bildschirm mit dem Hinweis auf ungespeicherte Änderungen, einer Schaltfläche zum Rückgängigmachen und der golden umrandeten Schaltfläche zum Speichern" },
      },
      {
        name: "Schließtage mit „From“ und „To“ eintragen",
        text: "Scrollen Sie zu „Holidays & closed days“. Wählen Sie „From“, bei mehreren Tagen auch „To (optional)“, tragen Sie den Grund ein und drücken Sie „Add closed days“. An diesen Tagen kann niemand buchen.",
        image: { src: shot("holidays-closed-days-from-to"), alt: "Englischer Bereich für Feiertage und Schließtage mit golden umrandeten Datumsfeldern für Beginn und optionales Ende, darunter das Feld für den Grund" },
      },
      {
        name: "Oder einen vorgeschlagenen Feiertag antippen",
        text: "Unter „Add closed days“ steht die Liste „Upcoming holidays“. Ein Tipp auf einen Vorschlag trägt den Tag sofort ein, ohne dass Sie das Datum von Hand wählen. Tippen Sie nur Vorschläge an, die in Ihrem Land und Ihrer Region wirklich Feiertage sind.",
        image: { src: shot("upcoming-holidays-suggestions"), alt: "Englische Vorschläge für kommende Feiertage, darunter der finnische Unabhängigkeitstag am 6. Dezember, Heiligabend, beide Weihnachtsfeiertage und Silvester, golden umrandet" },
      },
    ],
  },
  faq: [
    {
      q: "Kann die Kundschaft außerhalb der Öffnungszeiten buchen?",
      a: "Nein. Gebucht werden können nur Zeiten innerhalb der Öffnungszeiten, die Sie festgelegt haben, und nie an einem Schließtag. Deshalb müssen die Öffnungszeiten stimmen, bevor Sie Online-Buchungen annehmen.",
    },
    {
      q: "Wie lege ich eine Mittagspause in den Öffnungszeiten fest?",
      a: "Drücken Sie an diesem Tag „Add shift“, um eine zweite Schicht zu bekommen. Jeder Tag kann zwei Schichten haben, und die Zeit dazwischen ist eine Pause, die niemand buchen kann.",
    },
    {
      q: "Wie fülle ich die Öffnungszeiten für die ganze Woche am schnellsten aus?",
      a: "Drücken Sie unter „Weekly schedule“ eine der „Quick presets“, zum Beispiel Mon–Sat · 9:00–19:00. Die Vorgabe füllt jeden Tag, und einzelne Tage können Sie danach noch anpassen.",
    },
    {
      q: "Wo trage ich Feiertage und Betriebsferien für den Salon ein?",
      a: "Scrollen Sie unter „Öffnungszeiten“ zu „Holidays & closed days“. Wählen Sie „From“ und bei Bedarf „To (optional)“, tragen Sie den Grund ein und drücken Sie „Add closed days“, oder tippen Sie einen passenden Feiertagsvorschlag an.",
    },
    {
      q: "Kann ein Feiertag gebucht werden, der auf einen normalen Arbeitstag fällt?",
      a: "Nein. Tage unter „Holidays & closed days“ können nicht gebucht werden, auch wenn sie im Wochenplan Arbeitstage sind.",
    },
    {
      q: "Wo lege ich unterschiedliche Zeiten für einzelne Mitarbeiter fest?",
      a: "Die Öffnungszeiten gelten für den ganzen Salon. Die eigenen Arbeitszeiten einer Person legen Sie im Bereich „Mitarbeiter“ mit der Schaltfläche „Schedule“ auf ihrer Karte fest.",
    },
  ],
  related: ["nhan-vien", "dich-vu", "thanh-toan-chinh-sach", "chia-se-link"],
};

export default article;

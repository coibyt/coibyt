import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/dat-lich-online/${name}.webp`;
const shot = (name: string) => `/wiki/dat-lich-online/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "beauty-termin-online-buchen",
  lesson: "dat-lich-online",
  category: "booking",
  title: "Beauty-Termin online buchen: Salon finden und in einer Minute Nägel, Haare, Wimpern oder Spa buchen",
  metaTitle: "Beauty-Termin online buchen: Friseur, Nägel, Wimpern, Spa",
  metaDescription:
    "So buchen Sie Nägel, Haarschnitt, Wimpern oder Spa online bei VaraaAi: Salon in der Nähe finden, Leistung, Mitarbeiter und freie Zeit wählen, dann bestätigen.",
  keyword: "Beauty-Termin online buchen",
  keywords: ["Friseurtermin online buchen", "Nagelstudio Termin online buchen", "Wimpernverlängerung online buchen", "Kosmetikstudio online buchen", "Salon in der Nähe finden", "bei VaraaAi buchen"],
  excerpt: "Salons nach Leistung und Ort suchen, auswählen, wer die Behandlung macht, freien Tag und freie Uhrzeit wählen und bestätigen. Ohne Anruf, auch um Mitternacht.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-den-salon-sau-khi-dat-lich-online"),
    alt: "Eine Frau im hellen Trenchcoat wird am Empfangstresen eines eleganten Beauty-Salons von der Rezeptionistin begrüßt",
  },
  takeaways: [
    "Buchen bei VaraaAi ist für Kundinnen und Kunden **kostenlos** und dauert etwa eine Minute.",
    "Sie sehen die **echten freien Zeiten** des Salons, nach Vormittag, Nachmittag und Abend geordnet. Anrufen und Nachfragen entfällt.",
    "Noch kein Konto? Sie können trotzdem buchen: Name, Telefonnummer, E-Mail und ein Passwort eingeben, das Konto entsteht dabei automatisch.",
    "Die übliche Zahlungsart ist **„Im Salon bezahlen“**: Sie zahlen nach der Behandlung bar oder mit Karte.",
    "Kommt etwas dazwischen, stornieren Sie selbst unter „Meine Buchungen“, solange die Stornofrist des Salons noch nicht abgelaufen ist.",
  ],
  intro: [
    "Wer einen Beauty-Termin online buchen kann, spart sich den Anruf mit der Frage, ob morgen noch etwas frei ist. Sie öffnen das Handy, sehen, welche Salons Zeit haben, was die Leistung kostet und wer sie ausführt, und sichern sich Ihren Platz in etwa einer Minute, auch wenn der Salon längst geschlossen hat.",
    "Diese Anleitung zeigt Schritt für Schritt, wie Sie bei VaraaAi Nägel, einen Haarschnitt, eine Wimpernverlängerung oder eine Spa-Behandlung buchen. Sie folgt der ersten Lektion für Kundinnen und Kunden der VaraaAi Academy, „Find a salon and book online“. Das Video unten wurde auf den echten Bildschirmen aufgenommen und ist auf Englisch kommentiert; Sie können zusehen und gleichzeitig mitmachen.",
  ],
  sections: [
    {
      id: "vor-der-buchung",
      title: "Was Sie vor der Buchung brauchen",
      blocks: [
        { p: "Fast nichts. Ein Handy oder einen Computer mit Internetverbindung und eine Vorstellung davon, welche Leistung Sie möchten. Die Buchung kostet nichts, und Sie müssen nichts installieren. Wenn Sie VaraaAi lieber direkt vom Startbildschirm öffnen, können Sie [die VaraaAi-App installieren](/app)." },
        { p: "Haben Sie einen Rabattcode oder einen Gutschein des Salons, halten Sie den Code bereit. Sie geben ihn im Schritt mit Ihren Daten ein." },
        { note: "Die Bilder in dieser Anleitung zeigen die englische Version von VaraaAi. Die deutschen Seiten sind genauso aufgebaut. Die meisten Beschriftungen erscheinen auf Deutsch, einige wenige noch auf Englisch; in den Schritten unten steht jeweils die Beschriftung, die Sie in der deutschen Ansicht sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "salonseite",
      title: "Worauf Sie auf der Seite eines Salons achten",
      blocks: [
        { p: "Die Suchergebnisse zeigen die passenden Salons mit ihrer **Bewertung** und dem **günstigsten Preis**. Sie können zwischen Listen- und Kartenansicht wechseln und so einen Salon in der Nähe Ihrer Wohnung oder Ihres Arbeitsplatzes wählen." },
        { p: "Öffnen Sie einen Salon, sehen Sie Adresse, Telefonnummer und drei Bereiche:" },
        {
          ul: [
            "**Dienstleistungen:** Zu jeder Leistung stehen Dauer und Preis.",
            "**Bewertungen:** Kommentare von Kundinnen und Kunden, die tatsächlich gebucht haben und dort waren.",
            "**Öffnungszeiten:** die Tage und Uhrzeiten, an denen der Salon arbeitet.",
          ],
        },
        { img: { src: shot("salon-page-services-reviews-opening-hours"), alt: "Englische Ansicht einer Salonseite auf dem Handy mit den Schaltflächen zum Buchen und zum Chatten sowie den Bereichen Dienstleistungen, Bewertungen und Öffnungszeiten", caption: "Die Salonseite: oben „Book now“ und „Mit dem Salon chatten“, darunter die drei Bereiche." } },
        { note: "Schauen Sie auf die Dauer der Leistung, bevor Sie eine Uhrzeit wählen. Eine Wimpernverlängerung oder ein Färbetermin kann länger dauern als gedacht, planen Sie also genug Zeit bis zur nächsten Verabredung ein.", kind: "tip", title: "Kleiner Tipp" },
      ],
    },
    {
      id: "nach-der-buchung",
      title: "Nach der Buchung: Termin prüfen, ändern oder stornieren",
      blocks: [
        { p: "Sobald der Bildschirm Ihre Buchung bestätigt, ist auch eine Bestätigungs-E-Mail unterwegs. Über die Schaltfläche „View my bookings“ sehen Sie Datum, Uhrzeit, Leistung und Adresse des Salons jederzeit wieder; im Menü heißt derselbe Bereich „Meine Buchungen“." },
        { p: "Kommt etwas dazwischen, stornieren Sie den Termin unter „Meine Buchungen“ selbst, solange Sie innerhalb der Frist des Salons sind. Jeder Salon legt seine Frist in seinen Stornobedingungen fest, die Sie beim Bestätigen akzeptiert haben. Wer früh storniert, gibt dem Salon die Chance, die Zeit an jemand anderen zu vergeben." },
        { p: "Die nächste Lektion der Academy geht genauer darauf ein: [Buchung ansehen und stornieren](lesson:lich-hen-cua-toi). Möchten Sie dem Salon vor dem Besuch eine Frage stellen, können Sie direkt in VaraaAi [mit dem Salon chatten](lesson:chat-voi-salon)." },
      ],
    },
    {
      id: "haeufige-situationen",
      title: "Typische Situationen beim Online-Buchen",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Am gewählten Tag erscheinen keine Zeiten", "Der Salon ist an dem Tag ausgebucht oder geschlossen. Wählen Sie einen anderen Tag oder „Beliebiger verfügbarer Mitarbeiter“, um die freien Zeiten aller zu sehen"],
              ["Sie möchten zwei Leistungen bei einem Besuch", "Jede Leistung in der Liste ankreuzen und dann „Weiter“ drücken"],
              ["Es ist Ihnen egal, wer die Behandlung macht", "„Beliebiger verfügbarer Mitarbeiter“ ausgewählt lassen; der Salon teilt jemanden ein, der frei ist"],
              ["Sie haben schon ein Konto", "Auf „Anmelden“ drücken, statt Ihre Daten noch einmal einzutippen"],
              ["Sie möchten dem Salon etwas mitteilen", "Im Feld „Nachricht an den Salon (optional)“ im Schritt mit Ihren Daten eintragen"],
            ],
          },
        },
      ],
    },
    {
      id: "fuer-salonbetreiber",
      title: "Sie führen selbst einen Salon?",
      blocks: [
        { p: "Alles, was Kundinnen und Kunden in dieser Anleitung sehen, sehen auch Ihre eigenen, sobald Ihr Salon eine Buchungsseite bei VaraaAi hat: Leistungen, Preise, echte freie Zeiten und eine Buchen-Schaltfläche, die rund um die Uhr funktioniert. Für Salonbetreiber ist die Anmeldung kostenlos. Lesen Sie die Lektion [Salon registrieren und freischalten](lesson:dang-ky-salon) oder sehen Sie sich [VaraaAi für Salons](/business) an." },
      ],
    },
  ],
  howTo: {
    title: "Beauty-Termin bei VaraaAi online buchen: die Schritte",
    id: "buchung-schritte",
    after: "salonseite",
    lead: "Die sieben Schritte folgen den Bildschirmen der Reihe nach. Begriffe in Anführungszeichen sind die Beschriftungen, die Sie in der deutschen Ansicht sehen.",
    steps: [
      {
        name: "Nach Leistung und Ort suchen",
        text: "Öffnen Sie [varaaai.com](/). Geben Sie im Feld „Service or salon“ die gewünschte Leistung ein, zum Beispiel Nägel. Tragen Sie unter „Area“ Ihre Stadt ein oder drücken Sie „Near me“, um rund um Ihren Standort zu suchen, und dann „Suchen“. Sie können auch nach unten scrollen und unter „Nach Kategorie durchsuchen“ auswählen.",
        image: { src: shot("search-salon-by-service-and-area"), alt: "Englische Startseite von VaraaAi auf dem Handy mit dem Feld für Leistung oder Salon, dem Ortsfeld, der Schaltfläche für die Umgebungssuche und der Suchschaltfläche" },
      },
      {
        name: "Einen Salon aus den Ergebnissen wählen",
        text: "Sehen Sie sich die Ergebnisse als Liste oder auf der Karte an. Bei jedem Salon stehen Bewertung und günstigster Preis. Tippen Sie auf den Salon, der Ihnen gefällt, um seine Seite zu öffnen.",
        image: { src: shot("salon-search-results-list-and-map"), alt: "Suchergebnisse mit vier Salons in Finnland, dem Umschalter zwischen Liste und Karte und einer Salonkarte mit Bewertung und Ab-Preis" },
      },
      {
        name: "Die Leistung wählen",
        text: "Drücken Sie unter „Dienstleistungen“ neben der gewünschten Leistung auf „Buchen“. Für mehrere Leistungen bei einem Besuch kreuzen Sie jede an und drücken dann „Weiter“.",
        image: { src: shot("choose-service-and-press-book"), alt: "Leistungsliste eines Salons auf dem Handy, jede Leistung mit Dauer in Minuten, Preis und einer Schaltfläche zum Buchen" },
      },
      {
        name: "Auswählen, wer die Behandlung macht",
        text: "Wählen Sie unter „Mitarbeiter wählen“ die Person, die Sie kennen, oder lassen Sie „Beliebiger verfügbarer Mitarbeiter“ stehen, wenn es Ihnen gleich ist.",
        image: { src: shot("choose-staff-any-available"), alt: "Englische Ansicht der Mitarbeiterauswahl: die Option für beliebige verfügbare Mitarbeiter hervorgehoben neben zwei namentlich genannten Mitarbeitern, darunter der Kalender zur Datumswahl" },
      },
      {
        name: "Freien Tag und freie Uhrzeit wählen",
        text: "Tippen Sie unter „Datum wählen“ auf den gewünschten Tag. Unter „Uhrzeit wählen“ erscheinen dann die freien Zeiten, nach Vormittag, Nachmittag und Abend geordnet. Tippen Sie auf die Zeit, die Ihnen passt.",
        image: { src: shot("select-free-time-slot"), alt: "Englische Ansicht der Uhrzeitwahl mit freien Vormittagszeiten im Raster, eine Uhrzeit hervorgehoben, darunter beginnen die Nachmittagszeiten" },
      },
      {
        name: "Daten eingeben und Zahlungsart wählen",
        text: "Noch kein Konto: „Vollständiger Name“, „Telefonnummer“, „E-Mail“ und „Passwort“ ausfüllen, das Konto wird für Sie angelegt. Schon ein Konto: auf „Anmelden“ drücken. Unter „Zahlungsmethode wählen“ ist die übliche Wahl „Im Salon bezahlen“. Haben Sie einen Rabattcode oder Gutschein, geben Sie ihn im Feld „Discount code“ ein und drücken „Apply“.",
        image: { src: shot("pay-at-the-salon-and-discount-code"), alt: "Englische Ansicht des Zahlungsschritts mit der Option Im Salon bezahlen, dem Feld für eine Nachricht an den Salon und dem Feld für den Rabattcode mit Schaltfläche" },
      },
      {
        name: "Prüfen und bestätigen",
        text: "Prüfen Sie die Zusammenfassung „Your appointment“: richtige Leistung, Datum, Uhrzeit und Preis. Setzen Sie den Haken bei „I accept the Cancellation Policy and VaraaAi Terms of Use“, mit dem Sie Stornobedingungen und Nutzungsbedingungen akzeptieren, und drücken Sie „Buchung bestätigen“. Sobald der Bildschirm die Buchung bestätigt, ist Ihr Platz reserviert.",
        image: { src: shot("confirm-booking-summary"), alt: "Englische Zusammenfassung des Termins mit Datum, Uhrzeit, Mitarbeiterin und dem im Salon zu zahlenden Preis, darunter das Häkchenfeld und die Schaltfläche zum Bestätigen" },
      },
    ],
  },
  faq: [
    {
      q: "Kostet das Buchen bei VaraaAi etwas?",
      a: "Nein. Die Buchung ist für Kundinnen und Kunden völlig kostenlos. Sie bezahlen nur dem Salon die Leistung, und mit „Im Salon bezahlen“ zahlen Sie nach der Behandlung bar oder mit Karte.",
    },
    {
      q: "Kann ich außerhalb der Öffnungszeiten einen Termin buchen?",
      a: "Ja. Die Buchungsseite funktioniert Tag und Nacht, Sie können also auch um Mitternacht buchen. Wählen können Sie nur Zeiten, die innerhalb der Arbeitszeiten des Salons noch frei sind.",
    },
    {
      q: "Kann ich ohne Konto buchen?",
      a: "Ja. Im Schritt mit Ihren Daten geben Sie vollständigen Namen, Telefonnummer, E-Mail und ein Passwort ein. Das Konto entsteht während der Buchung, beim nächsten Mal melden Sie sich einfach an.",
    },
    {
      q: "Woran erkenne ich, dass meine Buchung geklappt hat?",
      a: "Nachdem Sie „Buchung bestätigen“ gedrückt haben, bestätigt der Bildschirm die Buchung, und Sie erhalten eine Bestätigungs-E-Mail. Außerdem sehen Sie den Termin unter „Meine Buchungen“.",
    },
    {
      q: "Wie storniere ich einen Termin im Salon?",
      a: "Öffnen Sie „Meine Buchungen“ und stornieren Sie den Termin dort. Das können Sie selbst tun, solange Sie innerhalb der Frist sind, die der Salon in seinen Stornobedingungen festgelegt hat.",
    },
    {
      q: "Wo gebe ich einen Rabattcode oder Gutschein ein?",
      a: "Im Schritt mit Ihren Daten, direkt unter der Zahlungsart, gibt es das Feld „Discount code“. Es nimmt Rabattcodes und Gutscheincodes an. Code eintippen und vor dem Bestätigen der Buchung auf „Apply“ drücken.",
    },
  ],
  related: ["lich-hen-cua-toi", "tai-khoan", "cai-app", "the-qua-tang"],
};

export default article;

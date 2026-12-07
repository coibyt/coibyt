import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-tich-diem/${name}.webp`;
const shot = (name: string) => `/wiki/the-tich-diem/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "kundenbindungsprogramm-salon-qr-treuekarte",
  lesson: "the-tich-diem",
  category: "marketing",
  title: "Kundenbindungsprogramm für den Salon: QR-Treuekarten einrichten, Tickets vergeben und Stammkundinnen Rabatt geben",
  metaTitle: "Kundenbindungsprogramm Salon: QR-Treuekarten einrichten",
  metaDescription:
    "Kundenbindungsprogramm für Nagel-, Friseur- oder Spa-Salon bei VaraaAi: Besuche bis zum Rabatt festlegen, QR-Karten aktivieren und bei jedem Besuch ein Ticket.",
  keyword: "Kundenbindungsprogramm Salon",
  keywords: [
    "Treueprogramm Kosmetikstudio",
    "Treuekarte Nagelstudio",
    "Stammkunden mit Rabatt belohnen",
    "Software für Treuekarten im Salon",
    "Stammkundschaft im Friseursalon halten",
    "QR-Code scannen Treuepunkte",
    "wie viel Rabatt für Stammkunden",
  ],
  excerpt: "Jeder Besuch bringt ein Ticket, genug Tickets bringen Rabatt. Drei Zahlen einmal festlegen, jeder Kundin eine QR-Karte mailen und beim Besuch „Add 1 ticket“ drücken.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("le-tan-don-khach-tai-quay-salon-sang-trong"),
    alt: "Eine lächelnde Rezeptionistin im pflaumenfarbenen Anzug begrüßt am Marmortresen des Salons eine Kundin im cremefarbenen Mantel, dahinter warten weitere Kundinnen",
  },
  takeaways: [
    "Das Programm folgt einer Regel: **Jeder Besuch bringt ein Ticket, genug Tickets bringen einen Rabatt**.",
    "Füllen Sie unter „Program settings“ drei Felder aus: „Visits needed for a discount“, „Discount (%)“ und „Card price (0 = free)“.",
    "Für eine Karte brauchen Sie nur Name und E-Mail der Kundin: Drücken Sie **„Activate and email the QR“**.",
    "Kommt die Kundin, scannen Sie den QR-Code oder tippen den auf der Karte aufgedruckten Code ein und drücken **„Add 1 ticket“**.",
    "Ein Ticket kommt nur hinzu, wenn die Kundin einen vergangenen, noch nicht gescannten Termin hat. So können Tickets nie mehr werden als echte Besuche.",
  ],
  intro: [
    "Ein Kundenbindungsprogramm für den Salon muss nicht so kompliziert sein wie das einer Fluglinie oder eines Supermarkts. Ein Beauty-Salon braucht ein einziges, leicht verständliches Versprechen: Wer eine bestimmte Zahl von Malen kommt, bekommt Rabatt. Ihre Stammkundinnen sind das Wertvollste, was Ihr Salon hat, und dieses Versprechen gibt ihnen einen Grund mehr, nicht woanders hinzugehen.",
    "Diese Anleitung folgt der Lektion „QR loyalty cards in the dashboard“ der VaraaAi Academy. Danach können Sie das Programm einrichten, einer Kundin eine Karte aktivieren, bei Besuchen Tickets vergeben und verfolgen, wer kurz vor dem Rabatt steht.",
  ],
  sections: [
    {
      id: "wie-das-programm-funktioniert",
      title: "Wie ein Treueprogramm für Kosmetik- oder Nagelstudio funktioniert",
      blocks: [
        { p: "Bei VaraaAi liegt das Kundenbindungsprogramm im Salon-Dashboard unter „Treuekarten“. Die Zeile oben auf der Seite fasst den Ablauf zusammen: Kundinnen eine Treuekarte geben, sie bei jedem Besuch scannen und Prämien anwenden." },
        {
          ol: [
            "Sie legen einmal die Regel fest: wie viele Besuche einen Rabatt bringen und wie viel Prozent er beträgt.",
            "Sie aktivieren eine Karte für die Kundin. Sie bekommt eine Karte mit QR-Code per E-Mail.",
            "Bei jedem Besuch scannen Sie den Code und vergeben ein Ticket.",
            "Hat die Kundin genug Tickets, zeigt ihre Karte eine wartende Prämie. Sie geben ihr den Rabatt und vergeben danach wie gewohnt weiter Tickets.",
          ],
        },
        { p: "Im Dashboard heißt die Einheit, die Kundinnen sammeln, **Ticket**, und der Scan-Bildschirm nennt die Karte der Kundin eine Mitgliedskarte. Was die Kundin selbst sieht, zeigt die Anleitung zur [Treuekarte im Salon](lesson:the-thanh-vien), die für ihre Seite geschrieben ist." },
        { note: "Die Bildschirmfotos zeigen die englische Version. Die Seite „Treuekarten“ erscheint in der deutschen Ansicht genauso, ihre Beschriftungen aber noch auf Englisch; deshalb stehen sie hier auf Englisch, so wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vorbereitung",
      title: "Wann sich „Treuekarten“ öffnet und was Sie vorbereiten",
      blocks: [
        { note: "„Treuekarten“ wird freigeschaltet, sobald Ihr Salonprofil zu mindestens 85 % vollständig ist. Die Zahl sehen Sie in den „Einstellungen“ auf der Karte „Profile completeness“. Fehlt noch etwas, zeigt die Anleitung zum [Salonprofil](lesson:ho-so-salon), wie Sie Beschreibung, Logo und Titelbild ergänzen.", kind: "info", title: "Profil zu mindestens 85 % vollständig" },
        { p: "Bevor Sie etwas eintragen, entscheiden Sie drei Dinge auf Papier:" },
        {
          ul: [
            "**Wie viele Besuche einen Rabatt bringen.** Das Video der Lektion nimmt 5 Besuche als Beispiel.",
            "**Wie hoch der Rabatt ist.** Das Beispiel im Video sind 15 %.",
            "**Ob die Karte kostenlos ist oder verkauft wird.** Für eine kostenlose Karte lassen Sie den Preis auf 0, sonst tragen Sie einen Preis ein.",
          ],
        },
        { p: "Zum Verschicken der Karte brauchen Sie außerdem die E-Mail-Adresse der Kundin. Gewöhnt sich Ihr Team an, beim Buchen oder Bezahlen nach der E-Mail zu fragen, geht das Aktivieren der Karten deutlich schneller." },
      ],
    },
    {
      id: "programmeinstellungen",
      title: "Wie viel Rabatt für Stammkundinnen: die drei Felder unter „Program settings“",
      blocks: [
        {
          table: {
            head: ["Feld", "Was es bedeutet", "Worauf Sie achten"],
            rows: [
              ["„Visits needed for a discount“", "Wie viele Tickets eine Kundin für die Prämie braucht", "So nah, dass eine regelmäßige Kundin das Ziel in Reichweite sieht"],
              ["„Discount (%)“", "Der Rabatt bei vollständigen Tickets", "Lohnend für die Kundin und tragbar für Sie, wenn viele ihn gleichzeitig erreichen"],
              ["„Card price (0 = free)“", "Preis der Karte mit Währung", "Auf 0 lassen, wenn möglichst viele Kundinnen eine Karte haben sollen"],
            ],
          },
        },
        { p: "Eine bestimmte Zahl empfiehlt die Lektion nicht, denn sie hängt von Ihren Preisen und davon ab, wie oft Ihre Kundinnen kommen. Eine Probe für sich selbst: Rechnen Sie aus, wie lange eine gewöhnliche Stammkundin für genug Tickets braucht. Dauert es so lange, dass sie das Sammeln vergisst, liegt die Prämie zu weit weg." },
        { p: "Nach dem Speichern fasst eine kurze Zeile unter „Program settings“ die Regel in wenigen Worten zusammen. Im Video lautet sie 5 Besuche, 15 % Rabatt und eine kostenlose Karte. Diese Zeile zu lesen ist der schnellste Weg, um sicherzugehen, dass Sie eingetragen haben, was Sie meinten." },
      ],
    },
    {
      id: "tickets-folgen-terminen",
      title: "Warum Tickets an stattgefundene Termine gebunden sind",
      blocks: [
        { p: "Eine Stempelkarte aus Papier hat eine bekannte Schwäche: Wer den Stempel hat, kann einen mehr setzen. Das Programm im Dashboard schließt diese Lücke mit einer Regel. Ein Ticket kommt nur hinzu, wenn die Kundin einen vergangenen Termin hat, der noch nicht gescannt wurde. Die Zahl der Tickets kann also nie höher sein als die Zahl echter Besuche." },
        { p: "Für den Salon heißt das: Der Besuch der Kundin muss im Kalender des Salons stehen. Wenn Sie Ihre [Termine schon bei VaraaAi verwalten](lesson:lich-hen), ist nichts weiter zu tun. Tragen Sie auch Laufkundschaft ohne Termin in den Kalender ein, denn das Ticket folgt dem Termin." },
        { img: { src: shot("scanned-plus-1-point-loyalty-member"), alt: "Die golden umrandete Mitgliedskarte von Nam unter der englischen Meldung, dass gescannt und ein Punkt gutgeschrieben wurde (2/5), mit einem Ring für 2 von 5 Tickets und dem Hinweis auf 3 weitere Tickets bis 15 % Rabatt", caption: "Nach dem Scan zeigt der Bildschirm die Karte der Kundin: wie viele Tickets sie hat und wie viele bis zum Rabatt fehlen." } },
      ],
    },
    {
      id: "karteninhaber-verfolgen",
      title: "Karteninhaberinnen verfolgen und den Rabatt geben, wenn die Karte voll ist",
      blocks: [
        { p: "Oben auf der Seite „Treuekarten“ stehen vier Zähler: „Cardholders“, „Total scans“, „Rewards given“ und „Rewards waiting“. Der letzte lohnt jeden Morgen einen Blick, denn er zeigt, wie viele Kundinnen einen Rabatt haben, den sie noch nicht genutzt haben." },
        { img: { src: shot("cardholders-total-scans-rewards-waiting"), alt: "Die vier golden umrandeten Zähler für Karteninhaber, Scans insgesamt, vergebene und wartende Prämien oben auf der Seite der Treuekarten, darunter das Feld zum Scannen", caption: "Die vier Zahlen des Programms, direkt über dem Feld zum Scannen einer Karte beim Besuch." } },
        { p: "Hat eine Kundin genug Tickets, zeigt ihre Karte eine wartende Prämie. Geben Sie ihr bei diesem Besuch den Rabatt und vergeben Sie danach wie gewohnt weiter Tickets. Sagen Sie der Kundin am Tresen, dass der heutige Besuch rabattiert ist: Das ist der Moment, in dem das Programm ihre Treue zurückzahlt, und daran erinnert sie sich." },
        { p: "Die Liste „Cardholders“ darunter zeigt, wie viele Tickets jede Kundin hat und wie oft ihre Karte gescannt wurde. Kundinnen, denen ein Ticket fehlt, sind die besten Kandidatinnen für eine Einladung. Die Anleitung zum [E-Mail-Marketing](lesson:email-marketing) hat eine fertige Gruppe für Mitglieder mit Treuekarte, sodass Sie genau den Sammlerinnen schreiben können." },
      ],
    },
    {
      id: "stempelkarte-oder-dashboard",
      title: "Kostenlose Stempelkarte und Kundenbindungsprogramm im Dashboard im Vergleich",
      blocks: [
        { p: "VaraaAi hat zwei Wege für eine Treuekarte, die in zwei verschiedenen Lektionen erklärt werden. Sie teilen die Idee, passen aber zu verschiedenen Situationen:" },
        {
          table: {
            head: ["Punkt", "Kostenlose Stempelkarte", "Programm im Dashboard"],
            rows: [
              ["Einstieg", "Unten auf der Startseite, sofort mit Test", "„Treuekarten“, freigeschaltet ab 85 % Profilvollständigkeit"],
              ["Einheit", "Stempel, mit „Add 1 stamp“ bei jedem Besuch", "Tickets, gebunden an stattgefundene Termine"],
              ["Prämie", "Eine Textzeile, die Sie selbst schreiben", "Ein Rabatt in Prozent"],
              ["Freundinnen einladen", "In der Lektion nicht behandelt", "Jede Karte hat einen eigenen Einladungslink"],
            ],
          },
        },
        { p: "Ein Salon ohne VaraaAi-Buchungsseite kann mit der [kostenlosen digitalen Stempelkarte](lesson:the-khach-quen) beginnen. Ein Salon, der schon über VaraaAi Buchungen annimmt, ist mit dem Programm im Dashboard besser bedient, weil Tickets dem Kalender folgen und Stammkundinnen über ihren Einladungslink neue Kundinnen bringen können, wie die Anleitung zum [Empfehlungsprogramm](lesson:khach-dan-khach) erklärt." },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Sie sehen „Treuekarten“ nicht", "In den „Einstellungen“ „Profile completeness“ prüfen. Die Seite öffnet sich ab 85 %"],
              ["Sie haben „Add 1 ticket“ gedrückt, aber die Zahl steigt nicht", "Ein Ticket gibt es nur für einen vergangenen, noch nicht gescannten Termin. Prüfen Sie die Termine der Kundin"],
              ["Die Kamera liest den QR-Code nicht", "Den auf der Karte aufgedruckten Code ins Feld tippen und dann „Add 1 ticket“ drücken"],
              ["Sie möchten die Karte verkaufen statt verschenken", "Einen Preis unter „Card price (0 = free)“ eintragen und speichern"],
            ],
          },
        },
      ],
    },
  ],
  howTo: {
    title: "Kundenbindungsprogramm für den Salon bei VaraaAi einrichten: die Schritte",
    id: "treueprogramm-schritte",
    after: "vorbereitung",
    lead: "Die sechs Schritte folgen dem Video der Lektion: einmal einrichten, dann die letzten Schritte bei jedem Besuch wiederholen.",
    steps: [
      {
        name: "„Treuekarten“ öffnen und „Program settings“ finden",
        text: "Drücken Sie im Salon-Dashboard auf „Treuekarten“ und suchen Sie „Program settings“. Tragen Sie unter „Visits needed for a discount“ ein, wie oft die Kundin kommen muss, dann unter „Discount (%)“ den Rabatt.",
        image: { src: shot("program-settings-visits-needed-for-a-discount"), alt: "Die golden umrandete Überschrift der Programmeinstellungen mit den Feldern für die nötigen Besuche auf 5, den Rabatt in Prozent auf 15 und den Kartenpreis" },
      },
      {
        name: "„Card price (0 = free)“ eintragen und speichern",
        text: "Lassen Sie den Preis auf 0, wenn die Karte kostenlos ist, oder tragen Sie einen Preis ein, wenn Sie sie verkaufen möchten. Drücken Sie auf die Schaltfläche zum Speichern. Lesen Sie die Zusammenfassung unter der Überschrift, um zu prüfen, ob die Regel stimmt.",
        image: { src: shot("card-price-0-free-and-save"), alt: "Programmeinstellungen mit 5 Besuchen, 15 Prozent Rabatt und einem Kartenpreis von 0 EUR, die schwarze Schaltfläche zum Speichern golden umrandet neben der zum Abbrechen" },
      },
      {
        name: "Eine Karte für die Kundin aktivieren",
        text: "Geben Sie unter „Activate a card for a customer“ Name und E-Mail der Kundin ein. „Phone (optional)“ darf leer bleiben. Drücken Sie „Activate and email the QR“, und die Kundin bekommt ihre Karte mit QR-Code sofort per E-Mail.",
        image: { src: shot("activate-and-email-the-qr"), alt: "Der ausgefüllte Bereich zum Aktivieren einer Karte mit dem Namen Nam und einer E-Mail-Adresse, die schwarze Schaltfläche zum Aktivieren und Versenden des QR-Codes golden umrandet" },
      },
      {
        name: "Karte beim Besuch scannen und „Add 1 ticket“ drücken",
        text: "Scannen Sie bei jedem Besuch den QR-Code auf der Karte mit der Handykamera oder tippen Sie den aufgedruckten Code in das Feld unter „Scan a card when a customer visits“. Drücken Sie dann „Add 1 ticket“.",
        image: { src: shot("add-1-ticket-at-each-visit"), alt: "Das Feld zum Scannen einer Karte beim Besuch mit eingetipptem Kartencode und der golden umrandeten orangen Schaltfläche für ein Ticket, darunter die Liste der Karteninhaber" },
      },
      {
        name: "Die Bestätigung des Scans prüfen",
        text: "Der Bildschirm bestätigt den Scan und zeigt die Karte der Kundin: wie viele Tickets sie hat und wie viele bis zum Rabatt fehlen. Nennen Sie der Kundin die Zahl, damit sie weiß, wie nah sie der Prämie ist.",
      },
      {
        name: "Den Rabatt geben, wenn die Karte voll ist",
        text: "Hat die Kundin genug Tickets, zeigt ihre Karte eine wartende Prämie. Geben Sie ihr den Rabatt und vergeben Sie danach weiter Tickets wie gewohnt. In der Liste „Cardholders“ sehen Sie, wie viele Tickets jede Kundin hat und wie oft ihre Karte gescannt wurde.",
        image: { src: shot("cardholders-list-tickets"), alt: "Die Liste der Karteninhaber mit der golden umrandeten Karte von Nam, 2 von 5 Tickets, 2 Scans und 0 Prämien, mit Schaltflächen für Zusammenfassung und Details" },
      },
    ],
  },
  faq: [
    {
      q: "Wie funktioniert ein Kundenbindungsprogramm für den Salon bei VaraaAi?",
      a: "Bei jedem Besuch vergeben Sie ein Ticket auf die QR-Treuekarte der Kundin. Erreicht sie die festgelegte Zahl an Tickets, bekommt sie den gewählten Rabatt in Prozent. Danach vergeben Sie wie gewohnt weiter Tickets.",
    },
    {
      q: "Warum sehe ich „Treuekarten“ nicht in meinem Dashboard?",
      a: "„Treuekarten“ wird freigeschaltet, sobald Ihr Salonprofil zu mindestens 85 % vollständig ist. Prüfen Sie in den „Einstellungen“ die Karte „Profile completeness“ und ergänzen Sie, was fehlt.",
    },
    {
      q: "Wie bekommt eine Kundin ihre Treuekarte?",
      a: "Tragen Sie unter „Activate a card for a customer“ Name und E-Mail der Kundin ein und drücken Sie „Activate and email the QR“. Die Kundin bekommt die Karte mit QR-Code sofort per E-Mail.",
    },
    {
      q: "Wie vergebe ich beim Besuch ein Ticket?",
      a: "Scannen Sie den QR-Code der Kundenkarte mit der Handykamera oder tippen Sie den aufgedruckten Code ein und drücken Sie „Add 1 ticket“. Der Bildschirm bestätigt den Scan und zeigt die Tickets der Kundin.",
    },
    {
      q: "Was bedeutet ein Kartenpreis von 0?",
      a: "Die Karte ist kostenlos. Möchten Sie die Karte verkaufen, tragen Sie unter „Card price (0 = free)“ einen Preis ein und speichern.",
    },
    {
      q: "Kann eine Kundin mehr Tickets sammeln, als sie Besuche hat?",
      a: "Nein. Ein Ticket kommt nur hinzu, wenn die Kundin einen vergangenen Termin hat, der noch nicht gescannt wurde. Deshalb kann die Zahl der Tickets nie höher sein als die Zahl echter Besuche.",
    },
  ],
  related: ["khach-dan-khach", "the-khach-quen", "the-qua-tang-salon", "email-marketing"],
};

export default article;

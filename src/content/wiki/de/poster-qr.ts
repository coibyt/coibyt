import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/poster-qr/${name}.webp`;
const shot = (name: string) => `/wiki/poster-qr/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "qr-code-plakat-terminbuchung-salon",
  lesson: "poster-qr",
  category: "marketing",
  title: "QR-Code-Plakat für die Terminbuchung: in wenigen Minuten ein kostenloses „Scannen & buchen“-Plakat für den Salon",
  metaTitle: "QR-Code-Plakat für die Terminbuchung im Salon erstellen",
  metaDescription:
    "QR-Code-Plakat zur Terminbuchung mit dem kostenlosen VaraaAi-Werkzeug erstellen: Link einfügen, Überschrift, Stil und Format wählen, PDF oder PNG laden.",
  keyword: "QR-Code Terminbuchung Plakat",
  keywords: [
    "QR-Code Plakat erstellen kostenlos",
    "QR-Code für Nagelstudio Terminbuchung",
    "Scannen und buchen Aufsteller",
    "QR-Code an der Salontür",
    "QR-Code drucken A4, A5 oder A6",
    "Tischaufsteller mit QR-Code",
    "wo QR-Code im Salon aufhängen",
  ],
  excerpt: "Link eingeben, Überschrift, Stil und Format wählen, dann PDF oder PNG herunterladen. Das Werkzeug ist kostenlos, ohne Anmeldung und ohne Gestaltungskenntnisse nutzbar.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-va-chu-tiem-ben-the-dung-tai-quay-salon"),
    alt: "Ein Mann und eine Frau lachen gemeinsam am Marmortresen eines Salons und schauen auf ein Handy neben einem goldgerahmten Tischaufsteller",
  },
  takeaways: [
    "Das QR-Plakat-Werkzeug von VaraaAi ist **kostenlos und ohne Anmeldung** nutzbar. Ein Salonkonto trägt Ihnen nur den Link automatisch ein.",
    "Der QR-Code öffnet genau den Link, den Sie einfügen: Buchungsseite, Website, Facebook oder Instagram.",
    "**„PDF herunterladen“** ist für den Druck, **„PNG herunterladen“** für Social Media.",
    "**Scannen Sie den Code mit dem eigenen Handy**, bevor Sie einen Stapel drucken lassen.",
    "Vier Orte, die funktionieren: Glastür, Kasse, Nageltisch und der Spiegel vor dem Kundenstuhl.",
  ],
  intro: [
    "Ein QR-Code-Plakat für die Terminbuchung erreicht zwei Momente, die ein Online-Link nicht erreicht: wenn jemand an Ihrer Tür vorbeigeht und wenn eine Kundin am Tresen wartet. Einmal das Handy darauf halten, und Ihre Buchungsseite öffnet sich, ohne jemanden zu fragen und ohne sich den Salonnamen für eine spätere Suche merken zu müssen.",
    "Diese Anleitung folgt der Lektion „Make a ‚Scan to book‘ QR poster“ der VaraaAi Academy. Sie erstellen in wenigen Minuten ein fertiges Plakat, wählen für jede Stelle im Salon das passende Format und prüfen den Code, bevor er in den Druck geht.",
  ],
  sections: [
    {
      id: "warum-qr-plakat",
      title: "Warum Ihr Salon ein „Scannen & buchen“-Plakat braucht",
      blocks: [
        { p: "Wer gerade schöne Nägel bekommen hat, bucht am ehesten den nächsten Termin. In diesem Moment steht die Kundin aber mit dem Portemonnaie am Tresen und wird keinen Browser öffnen, um eine Adresse einzutippen. Ein QR-Code direkt vor ihr macht aus der Absicht eine Buchung, bevor sie geht." },
        { p: "Ein Plakat arbeitet auch, wenn der Salon geschlossen ist. Wer spätabends vorbeikommt, sieht das Plakat an der Glastür, scannt den Code und bucht für einen anderen Tag." },
        { p: "Früher brauchte man für so ein Plakat eine Grafikerin. Das Werkzeug aus dieser Lektion übernimmt die Gestaltung: Sie geben Ihre Angaben ein und wählen einen Stil. Es ist kostenlos und funktioniert sofort, ohne Anmeldung." },
      ],
    },
    {
      id: "vorbereitung",
      title: "Was Sie bereithalten, bevor Sie den QR-Code für Ihren Salon erstellen",
      blocks: [
        {
          ul: [
            "**Den Link, den Kundinnen beim Scannen öffnen.** Am besten ist die Buchungsseite Ihres Salons; wo Sie sie finden, zeigt die Anleitung zum [Buchungslink teilen](lesson:chia-se-link). Ein eigener Link geht auch, etwa Ihre Website, Facebook oder Instagram.",
            "**Den Namen des Salons**, genau so geschrieben wie auf Ihrem Schild.",
            "**Die Logodatei**, falls Sie ein Logo haben.",
            "**Den Ort für das Plakat.** Tür, Tisch oder Instagram entscheiden über das Format.",
          ],
        },
        { note: "Haben Sie noch keine Online-Buchungsseite, legen Sie in wenigen Minuten kostenlos eine an. Lesen Sie dazu die Anleitung [Salon registrieren und freischalten](lesson:dang-ky-salon). Sind Sie mit einem Salonkonto angemeldet, kann das Werkzeug den Link für Sie eintragen.", kind: "info", title: "Noch kein Buchungslink" },
        { note: "Die Bildschirmfotos zeigen die englische Version des Werkzeugs. Die deutsche Seite ist genauso aufgebaut und vollständig auf Deutsch; in Anführungszeichen stehen hier die deutschen Beschriftungen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "text-auf-dem-plakat",
      title: "Was auf das Plakat gehört: Sprachen, Überschrift und Zusatzzeilen",
      blocks: [
        { p: "Der Bereich „Texte auf dem Poster“ hat drei Entscheidungen. Treffen Sie jede nach Ihren Kundinnen, nicht nach persönlichem Geschmack." },
        { h3: "Sprachen" },
        { p: "Ein Plakat kann bis zu drei Sprachen nebeneinander zeigen, die erste ist die Hauptsprache. Das passt zu Salons mit internationaler Kundschaft: Stellen Sie die Landessprache an den Anfang und ergänzen Sie die Sprachen Ihrer festen Kundengruppen." },
        { h3: "Überschrift" },
        { p: "Wählen Sie eine fertige „Überschrift“ wie „Scannen & buchen“ oder „Hier Termin buchen“. Die Überschrift lesen Kundinnen aus der Entfernung, deshalb sollte sie nur eines sagen: was das Scannen dieses Codes bewirkt." },
        { h3: "Zusatzzeilen" },
        { p: "Unter der Überschrift können Sie „Zusatzzeilen (optional)“ ergänzen: „Angebot“, „Öffnungszeiten“, „Telefon“ und „WLAN“. Keine davon ist Pflicht. Die WLAN-Zeile hat einen nützlichen Nebeneffekt: Wartende suchen oft nach dem WLAN-Passwort, und wer es auf dem Plakat findet, sieht dabei auch den QR-Code." },
        { note: "Füllen Sie nicht jede Zeile aus, nur weil das Feld da ist. Je weniger Text auf dem Plakat steht, desto stärker wirken QR-Code und Überschrift. Wählen Sie die ein oder zwei Zusatzzeilen, die am jeweiligen Ort am meisten helfen.", kind: "tip", title: "Weniger Text, leichteres Scannen" },
      ],
    },
    {
      id: "format-waehlen",
      title: "QR-Code drucken in A4, A5, A6 oder als Aufkleber: nach dem Ort wählen",
      blocks: [
        { p: "Im Bereich „Design“ gibt es vier Stile, „Minimalistisch“, „Luxus“, „Pastell“ und „Saisonal“, und eine Palette für die „Hauptfarbe“, damit das Plakat zu Ihrem Salon passt. Danach folgt das „Format“. Diese Größen stehen zur Wahl:" },
        {
          table: {
            head: ["Format", "Wofür"],
            rows: [
              ["„A4 Hochformat“ oder „A5 Hochformat“", "An die Tür"],
              ["„A6 (Tisch)“", "Auf einen Tisch"],
              ["„Gefalteter Tischaufsteller“", "Stehend auf Tresen oder Arbeitstisch"],
              ["„Runder Aufkleber 10 cm“", "Für kleine Flächen"],
              ["„Instagram 1080×1080“ und „Story 1080×1920“", "Zum Posten auf Instagram"],
            ],
          },
        },
        { p: "Sie müssen sich nicht für eines entscheiden. Ist das A4-Plakat für die Glastür fertig, stellen Sie das Format auf A6 um und laden eine zweite Version für den Nageltisch. Text und Stil bleiben gleich, und alles Gedruckte im Salon wirkt wie aus einem Guss." },
        { img: { src: shot("download-pdf-or-png"), alt: "Unter dem fertigen Plakat die lila Schaltfläche zum Herunterladen als PDF und die Schaltfläche für PNG, darunter die drei kurzen Schritte des Werkzeugs", caption: "„PDF herunterladen“ liefert eine Druckdatei, „PNG herunterladen“ ein Bild für Social Media." } },
      ],
    },
    {
      id: "wo-aufhaengen",
      title: "Wo Sie den QR-Code im Salon aufhängen",
      blocks: [
        { p: "Die Lektion nennt vier Orte: Glastür, Kasse, Nageltisch und den Spiegel vor dem Kundenstuhl. Jeder erreicht Kundinnen in einem anderen Moment:" },
        {
          table: {
            head: ["Ort", "Wann Kundinnen ihn sehen"],
            rows: [
              ["Glastür", "Im Vorbeigehen, auch nach Ladenschluss"],
              ["Kasse", "Nach der Behandlung beim Bezahlen, der leichteste Moment für den nächsten Termin"],
              ["Nageltisch", "Während der ganzen Behandlung, der Code liegt in Reichweite"],
              ["Spiegel vor dem Stuhl", "Beim Friseurtermin, wenn die Kundin in den Spiegel schaut"],
            ],
          },
        },
        { p: "Führt der QR-Code zu Ihrer VaraaAi-Buchungsseite, zählt die Seite [Übersicht](lesson:tong-quan) im Dashboard die Scans der letzten 30 Tage. An dieser Zahl erkennen Sie, ob das Plakat genutzt wird oder besser an einen anderen Platz wandert." },
      ],
    },
    {
      id: "vor-dem-druck",
      title: "Vor dem Druck prüfen, und typische Situationen",
      blocks: [
        { p: "Bevor Sie viele Exemplare drucken, scannen Sie den Code einmal mit Ihrem Handy und prüfen, ob die richtige Buchungsseite erscheint. Ein falsches Zeichen im Link, und der ganze Papierstapel landet im Müll." },
        { img: { src: shot("edit-and-preview-buttons"), alt: "Das QR-Plakat-Werkzeug auf dem Handy mit den golden umrandeten Schaltflächen zum Bearbeiten und für die Vorschau, darunter der Bereich mit den Salonangaben", caption: "Auf dem Handy hat das Werkzeug zwei Schaltflächen: „Bearbeiten“ für Ihre Angaben und „Vorschau“ für das Plakat." } },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Der Code öffnet die falsche Seite", "Link unter „QR-Code & Buchungslink“ prüfen, korrigieren und das Plakat neu herunterladen"],
              ["Sie sehen das Plakat auf dem Handy nicht", "Oben auf „Vorschau“ drücken"],
              ["Sie möchten das Plakat in Social Media posten", "Quadrat- oder Story-Format wählen, dann „PNG herunterladen“"],
              ["Sie sind mit einem Salonkonto angemeldet", "„Meine Buchungsseite auf VaraaAi“ wählen, dann steht der Link automatisch drin"],
            ],
          },
        },
        { p: "Braucht der Salon weitere Drucksachen mit QR-Code, lesen Sie die Anleitung zur [mehrsprachigen Preisliste](lesson:bang-gia); dort lässt sich der Buchungs-QR-Code ebenfalls auf die Preisliste setzen." },
      ],
    },
  ],
  howTo: {
    title: "QR-Code-Plakat für die Terminbuchung erstellen: die Schritte",
    id: "qr-plakat-schritte",
    after: "vorbereitung",
    lead: "Die acht Schritte folgen der Reihenfolge der Bereiche im Werkzeug und funktionieren auf Handy und Computer.",
    steps: [
      {
        name: "Das Plakat-Werkzeug öffnen",
        text: "Öffnen Sie varaaai.com, scrollen Sie ganz nach unten und tippen Sie auf „QR-Buchungsposter erstellen“, oder gehen Sie direkt zum [QR-Plakat-Werkzeug](/tools/qr-poster). Sie können sofort loslegen, ohne Anmeldung. Auf dem Handy sehen Sie zwei Schaltflächen, „Bearbeiten“ und „Vorschau“.",
        image: { src: shot("qr-booking-poster-maker-link-in-footer"), alt: "Unterer Teil der VaraaAi-Startseite auf dem Handy mit dem golden umrandeten Link zum QR-Buchungsposter in der Gruppe für Unternehmen" },
      },
      {
        name: "„Name des Salons“ eingeben und Logo hochladen",
        text: "Geben Sie unter „Salon-Angaben“ den „Name des Salons“ ein und laden Sie Ihr Logo hoch, falls vorhanden. Der Name steht über der Überschrift des Plakats; schreiben Sie ihn wie auf Ihrem Schild, damit Kundinnen ihn wiedererkennen.",
        image: { src: shot("salon-name-and-logo-on-qr-poster"), alt: "Bereich mit den Salonangaben im Plakat-Werkzeug, im Namensfeld steht Lumi Beauty Paris, das Feld zum Hochladen des Logos ist golden umrandet" },
      },
      {
        name: "Link unter „QR-Code & Buchungslink“ einfügen",
        text: "Fügen Sie den Link ein, den Kundinnen beim Scannen öffnen sollen. Das kann ein eigener Link sein, etwa Website, Facebook oder Instagram. Sind Sie mit Ihrem VaraaAi-Salonkonto angemeldet, wählen Sie „Meine Buchungsseite auf VaraaAi“, und der Link wird für Sie eingetragen.",
        image: { src: shot("paste-booking-link-for-qr-code"), alt: "Bereich für QR-Code und Buchungslink mit ausgewählter Option für den eigenen Link und dem golden umrandeten Feld mit der Adresse der Buchungsseite" },
      },
      {
        name: "Sprachen und Überschrift wählen",
        text: "Wählen Sie unter „Texte auf dem Poster“ eine bis drei Sprachen. Nehmen Sie dann eine fertige „Überschrift“, zum Beispiel „Scannen & buchen“ oder „Hier Termin buchen“.",
        image: { src: shot("headline-scan-to-book"), alt: "Feld für die Überschrift mit drei englischen Vorschlägen, der erste Vorschlag zum Scannen und Buchen ausgewählt und golden umrandet" },
      },
      {
        name: "Bei Bedarf Zusatzzeilen ergänzen",
        text: "Tragen Sie die Zusatzzeilen ein, die auf das Plakat sollen: „Angebot“, „Öffnungszeiten“, „Telefon“, „WLAN“. Sie sind freiwillig; füllen Sie nur die aus, die am vorgesehenen Ort wirklich helfen.",
        image: { src: shot("extra-lines-offer-opening-hours-wifi"), alt: "Die golden umrandeten freiwilligen Zusatzzeilen für Angebot, Öffnungszeiten, Telefon und WLAN, darunter der Bereich für das Design" },
      },
      {
        name: "Stil und „Hauptfarbe“ wählen",
        text: "Wählen Sie unter „Design“ einen der vier Stile: „Minimalistisch“, „Luxus“, „Pastell“ oder „Saisonal“. Nehmen Sie dann eine „Hauptfarbe“, die zu Wänden, Stühlen oder Logo Ihres Salons passt.",
        image: { src: shot("poster-style-and-main-color"), alt: "Die vier golden umrandeten Plakatstile, darunter die Farbpalette für die Hauptfarbe" },
      },
      {
        name: "Format wählen",
        text: "Wählen Sie das Format nach dem Einsatzort: A4 oder A5 für die Tür, A6 für den Tisch, einen gefalteten Tischaufsteller, einen runden Aufkleber oder die Quadrat- und Story-Größe für Instagram.",
        image: { src: shot("poster-format-a4-a5-a6-sticker-instagram"), alt: "Die golden umrandeten Formatoptionen von A4 und A5 im Hochformat über A6 für den Tisch, Tischaufsteller und runden Aufkleber bis zu Instagram und Story" },
      },
      {
        name: "„Vorschau“ drücken und herunterladen",
        text: "Drücken Sie „Vorschau“, um das fertige Plakat zu sehen. Gefällt es Ihnen, nehmen Sie „PDF herunterladen“ für den Druck oder „PNG herunterladen“ für Social Media. Scannen Sie den Code einmal mit dem Handy, bevor Sie viele Exemplare drucken.",
        image: { src: shot("scan-to-book-poster-preview"), alt: "Vorschau eines schwarzen Plakats mit Salonname, englischer Überschrift zum Scannen und Buchen, einer Zeile zur Online-Buchung rund um die Uhr und großem QR-Code im Goldrahmen" },
      },
    ],
  },
  faq: [
    {
      q: "Ist das QR-Plakat-Werkzeug von VaraaAi kostenlos, und muss ich mich anmelden?",
      a: "Es ist kostenlos, und eine Anmeldung ist nicht nötig. Das Werkzeug steht allen offen und funktioniert sofort. Ein Salonkonto trägt nur Ihren Buchungslink ein, wenn Sie „Meine Buchungsseite auf VaraaAi“ wählen.",
    },
    {
      q: "Wohin führt der QR-Code auf dem Plakat?",
      a: "Genau zu dem Link, den Sie unter „QR-Code & Buchungslink“ einfügen. Das kann die Buchungsseite Ihres Salons sein oder ein eigener Link wie Website, Facebook oder Instagram.",
    },
    {
      q: "Soll ich das Plakat als PDF oder als PNG herunterladen?",
      a: "„PDF herunterladen“ ist für den Druck, „PNG herunterladen“ für Social Media. Vom selben Plakat können Sie beides laden.",
    },
    {
      q: "Wo hänge ich ein QR-Code-Plakat im Salon am besten auf?",
      a: "Vier Orte funktionieren gut: die Glastür, die Kasse, der Nageltisch und der Spiegel vor dem Kundenstuhl. Dort sehen Kundinnen den Code im Vorbeigehen, beim Bezahlen und während der Behandlung.",
    },
    {
      q: "Kann ein QR-Plakat mehrere Sprachen zeigen?",
      a: "Ja. Sie wählen eine bis drei Sprachen, die nebeneinander auf dem Plakat erscheinen. Das passt zu Salons, deren Kundinnen verschiedene Sprachen sprechen.",
    },
    {
      q: "Wie sehe ich, wie oft mein QR-Code gescannt wurde?",
      a: "Führt der QR-Code zu Ihrer VaraaAi-Buchungsseite, zählt die Seite „Übersicht“ in Ihrem Dashboard die Scans der letzten 30 Tage.",
    },
    {
      q: "Was sollte ich tun, bevor ich viele Exemplare drucke?",
      a: "Scannen Sie den Code einmal mit dem Handy und prüfen Sie, ob die richtige Buchungsseite erscheint. Öffnet sich die falsche Seite, korrigieren Sie den Link im Werkzeug und laden das Plakat neu herunter.",
    },
  ],
  related: ["chia-se-link", "bang-gia", "website-salon", "tong-quan"],
};

export default article;

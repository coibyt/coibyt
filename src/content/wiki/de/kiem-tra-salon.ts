import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/kiem-tra-salon/${name}.webp`;
const shot = (name: string) => `/wiki/kiem-tra-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "online-sichtbarkeit-salon-pruefen",
  lesson: "kiem-tra-salon",
  category: "marketing",
  title: "Online-Sichtbarkeit des Salons prüfen: Website, Google, Facebook und Instagram kostenlos bewerten lassen",
  metaTitle: "Online-Sichtbarkeit Salon prüfen: kostenloser Check",
  metaDescription:
    "So nutzen Sie den kostenlosen Salon-Check von VaraaAi: Punktzahl für Website, Google-Profil, Facebook und Instagram und eine Liste, was Sie zuerst verbessern.",
  keyword: "Online-Sichtbarkeit Salon prüfen",
  keywords: [
    "wie wirkt mein Salon online",
    "Online-Präsenz Friseursalon verbessern",
    "Salon Marketing wo anfangen",
    "Google Unternehmensprofil Salon",
    "wie finden Kunden ein Nagelstudio bei Google",
    "Keywords für Friseur und Kosmetikstudio",
    "Salon-Website kostenlos prüfen",
  ],
  excerpt: "Name und Adresse des Salons eingeben und eine Punktzahl von 100 für Website, Google, Facebook und Instagram bekommen, dazu was zuerst zu tun ist. Ohne E-Mail, ohne Anmeldung.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-tim-salon-tren-dien-thoai-truoc-khi-den"),
    alt: "Eine junge Frau mit langen braunen Haaren sitzt auf einem Sofa am Fenster mit Topfpflanzen und lächelt auf das Handy in ihren Händen",
  },
  takeaways: [
    "Der Salon-Check von VaraaAi ist **kostenlos, ohne E-Mail und ohne Anmeldung**. Das Ergebnis erscheint direkt auf der Seite.",
    "Der Bericht nennt eine **Gesamtpunktzahl für die Online-Präsenz** von 100 und je eine Punktzahl für vier Kanäle: Website, Google-Profil, Facebook und Instagram.",
    "Jeder Kanal bekommt eine Einstufung wie **„Strong“** (stark) oder **„Weak“** (schwach). „View details“ zeigt den Grund.",
    "**„Your biggest opportunities“** sagt, was Sie zuerst tun sollten, und jeder Punkt hat einen Kasten „What to do“.",
    "Arbeiten Sie die Vorschläge einzeln ab und lassen Sie den Check danach erneut laufen, um die Punktzahl steigen zu sehen.",
  ],
  intro: [
    "Die Online-Sichtbarkeit des Salons zu prüfen ist ein besserer erster Schritt im Marketing als Anzeigen oder tägliches Posten: Sie sehen Ihren Salon so, wie eine Fremde ihn sieht, die ihn im Netz gefunden hat. Neue Kundinnen schauen sich einen Salon meist online an, bevor sie kommen, und sie sehen nur, was dort zu finden ist.",
    "Diese Anleitung folgt der Lektion „Check how your salon looks online“ der VaraaAi Academy. Sie nutzen den kostenlosen Check, verstehen den Bericht und wissen, welche Aufgabe Sie zuerst angehen, um mehr Kundinnen zu gewinnen.",
  ],
  sections: [
    {
      id: "warum-zuerst-pruefen",
      title: "Warum Sie vor dem Marketing prüfen, wie Ihr Salon online wirkt",
      blocks: [
        { p: "Sie sehen Ihren Salon von innen: Sie kennen Öffnungszeiten, Preise und den Weg dorthin. Eine neue Kundin sieht ihn von außen, auf einem Handybildschirm. Zeigt die Website weder Öffnungszeiten noch Preise, ruft sie nicht an, um nachzufragen. Sie geht zum nächsten Salon in den Suchergebnissen." },
        { p: "Bevor Sie also Mühe in irgendeinen Kanal stecken, finden Sie heraus, welche Kanäle schwach sind und wo genau. Das Werkzeug aus dieser Lektion bewertet Website, Google, Facebook und Instagram Ihres Salons und zeigt dann konkret, was Sie tun können, um mehr Kundinnen zu gewinnen. Das Ganze dauert etwa eine Minute." },
        { p: "Das Werkzeug steht allen offen. Auch ein Salon, der VaraaAi nicht nutzt, kann den Check machen, ebenso ein Salon ohne Website." },
        { note: "Die Bildschirmfotos zeigen die englische Version. Der Salon-Check erscheint auch in der deutschen Ansicht noch auf Englisch; deshalb stehen die Beschriftungen hier auf Englisch, so wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "was-geprueft-wird",
      title: "Was der Check auf Website, Google, Facebook und Instagram ansieht",
      blocks: [
        { p: "Direkt unter der Schaltfläche zum Starten steht eine kurze Liste „What we check“. Wer sie liest, hat zugleich eine Liste dessen, was ein Salon online braucht:" },
        {
          table: {
            head: ["Kanal", "Was geprüft wird"],
            rows: [
              ["Website", "Handytauglichkeit, Buchen-Button, Preise, Öffnungszeiten"],
              ["Google Unternehmensprofil", "Das Profil und die Bewertungen"],
              ["Facebook und Instagram", "Werden über die Website des Salons gefunden"],
              ["Keywords", "Suchbegriffe und Marketing-Ideen"],
            ],
          },
        },
        { img: { src: shot("check-for-free-now-button"), alt: "Die orange Schaltfläche zum kostenlosen Prüfen mit dem Hinweis, dass weder E-Mail noch Anmeldung nötig sind, darunter der Anfang der Liste der geprüften Punkte", caption: "Die Liste „What we check“ steht direkt unter der Schaltfläche „Check for free now“." } },
        { p: "Die Punkte zur Website entsprechen dem, was eine neue Kundin wissen will: Funktioniert die Seite auf dem Handy, wo buche ich, was kostet es und wann ist geöffnet." },
      ],
    },
    {
      id: "vorbereitung",
      title: "Was Sie für den kostenlosen Salon-Check bereithalten",
      blocks: [
        {
          ul: [
            "**Den Namen des Salons**, genau wie auf Ihrem Schild und im Netz.",
            "**Die Adresse des Salons.** Im Video schlägt das Werkzeug beim Tippen die vollständige Adresse vor, Sie wählen sie einfach aus.",
            "**Die Art des Salons**, zum Beispiel Nagelstudio, Friseursalon, Spa oder Wimpernstudio. Laut Hinweis auf dem Bildschirm dient sie für Keyword- und Marketing-Ideen.",
            "**Ihre Website-Adresse**, falls vorhanden. Das Feld ist freiwillig und darf leer bleiben. Tragen Sie sie ein, findet das Werkzeug darüber automatisch Ihr Facebook und Instagram.",
            "**Die Antwort auf eine Frage:** Hat der Salon ein Google Unternehmensprofil? Wissen Sie es nicht genau, wählen Sie „Not sure“.",
          ],
        },
        { note: "Sie brauchen kein Konto und hinterlassen keine E-Mail-Adresse. Die Zeile unter der Schaltfläche sagt es deutlich: keine E-Mail, keine Anmeldung, die Ergebnisse erscheinen direkt dort.", kind: "info", title: "Ohne Anmeldung" },
      ],
    },
    {
      id: "bericht-lesen",
      title: "So lesen Sie die Punktzahl für die Online-Präsenz Ihres Salons",
      blocks: [
        { p: "Der Bericht geht vom Gesamtbild zu den Einzelheiten. Oben steht die Gesamtpunktzahl von 100 mit einem kurzen Urteil. Darunter folgen die Punktzahlen der einzelnen Kanäle, ebenfalls von 100, jeweils mit einer Einstufung wie „Strong“ oder „Weak“." },
        { img: { src: shot("online-presence-score-out-of-100"), alt: "Oberer Teil eines Berichts zur Online-Präsenz mit golden umrandetem Punktering bei 45 von 100 und dem englischen Urteil, dass dringend Handlungsbedarf besteht, unter dem Salonnamen" } },
        { p: "Der Beispielsalon im Video der Lektion macht das anschaulich. Die Zahlen unten gehören nur zu diesem Beispielsalon und sind kein Richtwert:" },
        {
          table: {
            head: ["Kanal", "Punktzahl des Beispielsalons", "Einstufung"],
            rows: [
              ["Gesamt", "45/100", "Needs attention now (dringend angehen)"],
              ["Website", "0/100", "Weak"],
              ["Google-Profil", "90/100", "Strong"],
              ["Facebook", "Keine Punktzahl", "Not checked (nicht geprüft)"],
              ["Instagram", "Keine Punktzahl", "Not checked (nicht geprüft)"],
            ],
          },
        },
        { img: { src: shot("website-and-google-profile-scores"), alt: "Zwei Karten im Bericht: Website mit 0 von 100 und schwacher Einstufung golden umrandet, darunter das Google-Profil mit 90 von 100 und starker Einstufung" } },
        { p: "Der Beispielsalon hat keine Website, also fand das Werkzeug nichts, worüber es Facebook und Instagram hätte suchen können, und beide Kanäle stehen auf „Not checked“. Das zeigt gut, wie die Kanäle voneinander abhängen." },
        { img: { src: shot("facebook-instagram-not-checked"), alt: "Die Karten für Facebook und Instagram im Bericht, beide als nicht geprüft markiert, ohne Punktzahl und mit einem Link zu den Details" } },
        { p: "Bleiben Sie nicht bei den Zahlen stehen. Jede Karte hat einen Link „View details“, der erklärt, warum der Kanal so abgeschnitten hat. Die niedrigste Punktzahl ist nicht immer die erste Aufgabe; das beantwortet der nächste Teil des Berichts." },
      ],
    },
    {
      id: "groesste-chancen",
      title: "„Your biggest opportunities“: was Sie zuerst tun",
      blocks: [
        { p: "Das ist der wichtigste Teil des Berichts. Er listet die Dinge auf, die am stärksten beeinflussen, ob eine Kundin Ihren Salon wählt. Jeder Punkt ist nummeriert, trägt eine Angabe zur Wirkung und hat einen Kasten „What to do“." },
        { img: { src: shot("biggest-opportunity-what-to-do"), alt: "Punkt 1 der größten Chancen mit der Angabe hohe Wirkung, dem Hinweis, dass der Salon keine Website hat, und dem golden umrandeten Kasten mit der Empfehlung", caption: "Jeder Punkt hat eine Angabe zur Wirkung und einen Kasten „What to do“." } },
        { p: "Beim Beispielsalon im Video lautet der erste Punkt, dass er keine Website hat. Der Rat: ein kostenloses Profil mit Buchungsseite bei VaraaAi anlegen, ganz ohne Programmieren. Für Salons bei VaraaAi gibt es zu den Aufgaben, die ein Check oft aufwirft, jeweils eine eigene Anleitung:" },
        {
          table: {
            head: ["Aufgabe", "Anleitung"],
            rows: [
              ["Öffnungszeiten für jeden Tag zeigen", "[Öffnungszeiten des Salons einstellen](lesson:gio-mo-cua)"],
              ["Leistungen mit Preisen zeigen", "[Leistungen des Salons](lesson:dich-vu) und [Preisliste-Vorlage](lesson:bang-gia)"],
              ["Eine Website mit Buchen-Button haben", "[Kostenlose Website für den Salon](lesson:website-salon)"],
              ["Mehr Google-Bewertungen sammeln", "[Bewertungen und Google](lesson:danh-gia-google)"],
            ],
          },
        },
        { note: "Nehmen Sie sich eine Aufgabe vor, erledigen Sie sie und lassen Sie den Check erneut laufen. Wer einzeln vorgeht, sieht die Punktzahl nach jedem Schritt steigen und erkennt, welche Aufgaben wirklich etwas bewirken.", kind: "tip", title: "Eine Aufgabe nach der anderen" },
      ],
    },
    {
      id: "keywords",
      title: "Keywords für Friseur, Nagel- und Kosmetikstudio: was der Bericht vorschlägt",
      blocks: [
        { p: "Gegen Ende des Berichts steht „Keywords to target“. Das sind Begriffe, die eine Kundin eintippen könnte, wenn sie einen Salon wie Ihren sucht. Die Ideen beruhen auf Art und Lage Ihres Salons und sind für Website, Google, Facebook und YouTube gedacht." },
        { p: "Beim Beispiel-Nagelstudio im Video verbinden die Vorschläge die Salonart mit der Straßenadresse und mit Wörtern für in der Nähe, vertrauenswürdig, günstig, buchen und Bewertungen." },
        { p: "Am praktischsten setzen Sie diese Begriffe dort ein, wo Kundinnen lesen: in der Vorstellung auf Ihrer Website, in der Profilbeschreibung, in den Texten Ihrer Beiträge. Bauen Sie sie in natürliche Sätze ein, statt die ganze Liste an einer Stelle einzufügen." },
      ],
    },
    {
      id: "speichern-und-wiederholen",
      title: "Bericht speichern und nach den Änderungen erneut prüfen",
      blocks: [
        { p: "Mit „Print / Save PDF“ bewahren Sie den Bericht auf. Die gespeicherte Fassung ist Ihr Ausgangspunkt: Haben Sie einige Wochen später die vorgeschlagenen Aufgaben erledigt, prüfen Sie erneut und legen beide nebeneinander." },
        { img: { src: shot("print-save-pdf-report"), alt: "Die Zusammenfassung oben im Bericht mit der golden umrandeten Schaltfläche zum Drucken oder Speichern als PDF und darunter der Schaltfläche, um einen weiteren Salon zu prüfen" } },
        { p: "„Check another salon“ führt zurück zum Formular für einen weiteren Salon. Wer mehrere Standorte hat, sollte jede Adresse prüfen, denn jede Filiale hat online ein eigenes Profil und eine eigene Adresse. Wie Sie mehrere Standorte in VaraaAi führen, zeigt die Lektion zu [Filialen](lesson:chi-nhanh)." },
      ],
    },
  ],
  howTo: {
    title: "Online-Sichtbarkeit des Salons bei VaraaAi kostenlos prüfen: die Schritte",
    id: "salon-check-schritte",
    after: "vorbereitung",
    lead: "Die sechs Schritte folgen dem Video der Lektion. Vom Öffnen des Werkzeugs bis zum Lesen des Berichts vergeht etwa eine Minute.",
    steps: [
      {
        name: "Den Salon-Check öffnen",
        text: "Öffnen Sie varaaai.com, scrollen Sie ganz nach unten und tippen Sie in der Gruppe „Unternehmen“ auf „Free salon check“, oder gehen Sie direkt zum [Salon-Check](/salon-check). Eine Anmeldung ist nicht nötig.",
        image: { src: shot("free-salon-check-link-in-footer"), alt: "Unterer Teil der VaraaAi-Startseite auf dem Handy mit dem golden umrandeten Link zum kostenlosen Salon-Check in der Gruppe für Unternehmen" },
      },
      {
        name: "„Salon name“ und „Salon address“ eingeben",
        text: "Tippen Sie im Kasten „Check your salon“ den „Salon name“ und dann die „Salon address“ ein. Schreiben Sie den Namen so, wie Kundinnen ihn auf Ihrem Schild und im Netz sehen, damit das Werkzeug den richtigen Salon findet.",
        image: { src: shot("salon-name-and-address-to-check"), alt: "Der Kasten zum Prüfen des Salons mit ausgefülltem Salonnamen und dem golden umrandeten Adressfeld über einer vorgeschlagenen vollständigen Adresse" },
      },
      {
        name: "„Salon type“ wählen und gegebenenfalls „Website“ ergänzen",
        text: "Wählen Sie den „Salon type“, etwa Nagelstudio, Friseursalon, Spa oder Wimpernstudio. Haben Sie eine Website, tragen Sie sie im Feld „Website“ ein. Das ist freiwillig, macht den Bericht aber vollständiger, weil das Werkzeug darüber Facebook und Instagram findet.",
        image: { src: shot("salon-type-nail-salon"), alt: "Das golden umrandete Feld für die Salonart mit dem englischen Eintrag für Nagelstudio, darunter das freiwillige Website-Feld und die Frage zum Google-Profil" },
      },
      {
        name: "Die Google-Frage beantworten und „Check for free now“ drücken",
        text: "Wählen Sie bei „Does your salon have a Google Business Profile?“ eine der Antworten „Yes“, „Not sure“ oder „No“. Drücken Sie dann „Check for free now“. Weder E-Mail noch Anmeldung sind nötig, der Bericht erscheint wenige Sekunden später.",
        image: { src: shot("google-business-profile-question"), alt: "Die Frage nach dem Google Unternehmensprofil mit den golden umrandeten Antworten ja, nicht sicher und nein über der orangen Schaltfläche zum kostenlosen Prüfen" },
      },
      {
        name: "Gesamtpunktzahl und Kanäle lesen",
        text: "Schauen Sie oben im Bericht auf die Gesamtpunktzahl von 100 und scrollen Sie dann zu den Punktzahlen für Website, Google-Profil, Facebook und Instagram. Unter jedem Kanal zeigt „View details“, wie die Einstufung zustande kam.",
      },
      {
        name: "„Your biggest opportunities“ lesen, dann „Print / Save PDF“ drücken",
        text: "Scrollen Sie zu „Your biggest opportunities“ und lesen Sie bei jedem Punkt den Kasten „What to do“. Mit „Print / Save PDF“ bewahren Sie den Bericht auf, mit „Check another salon“ prüfen Sie einen weiteren Standort. Nach jeder erledigten Aufgabe lassen Sie den Check erneut laufen.",
      },
    ],
  },
  faq: [
    {
      q: "Muss ich mich für den Salon-Check von VaraaAi anmelden oder eine E-Mail angeben?",
      a: "Nein. Das Werkzeug ist kostenlos und steht allen offen, ohne E-Mail und ohne Anmeldung. Sie geben die Angaben zu Ihrem Salon ein, drücken „Check for free now“, und die Ergebnisse erscheinen direkt auf der Seite.",
    },
    {
      q: "Welche Kanäle bewertet der Salon-Check?",
      a: "Vier Kanäle: Website, Google-Profil, Facebook und Instagram. Jeder bekommt eine Punktzahl von 100 und eine Einstufung wie „Strong“ oder „Weak“, dazu kommt eine Gesamtpunktzahl für die Online-Präsenz.",
    },
    {
      q: "Kann ich meinen Salon auch ohne Website prüfen?",
      a: "Ja. Das Feld „Website“ ist freiwillig, Sie lassen es leer und starten den Check wie gewohnt. Tragen Sie eine Website ein, nutzt das Werkzeug sie, um Facebook und Instagram Ihres Salons zu finden.",
    },
    {
      q: "Welcher Teil des Berichts sagt mir, was ich zuerst tun soll?",
      a: "„Your biggest opportunities“. Dort stehen die Dinge, die am stärksten beeinflussen, ob eine Kundin Ihren Salon wählt, und jeder Punkt hat einen Kasten „What to do“, zum Beispiel eine Website mit Buchungsseite anzulegen.",
    },
    {
      q: "Wie speichere ich den Bericht des Salon-Checks?",
      a: "Drücken Sie oben im Bericht „Print / Save PDF“, um ihn zu drucken oder als PDF zu speichern. Mit der gespeicherten Fassung vergleichen Sie den nächsten Check, wenn Sie die vorgeschlagenen Aufgaben erledigt haben.",
    },
    {
      q: "Wie prüfe ich einen Salon mit mehreren Standorten?",
      a: "Haben Sie den Bericht für einen Standort gelesen, drücken Sie „Check another salon“ und geben Name und Adresse des nächsten ein. Jeder Standort bekommt einen eigenen Bericht.",
    },
  ],
  related: ["website-salon", "bang-gia", "chia-se-link", "danh-gia-google"],
};

export default article;

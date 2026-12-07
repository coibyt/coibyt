import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/bang-gia/${name}.webp`;
const shot = (name: string) => `/wiki/bang-gia/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "preisliste-friseur-vorlage-kostenlos",
  lesson: "bang-gia",
  category: "marketing",
  title: "Preisliste-Vorlage für Friseur, Nagelstudio und Spa: in 9 Schritten kostenlos, mehrsprachig und mit Buchungs-QR-Code",
  metaTitle: "Preisliste Friseur Vorlage: kostenlos in 9 Schritten",
  metaDescription:
    "Preisliste für Friseur, Nagel- oder Kosmetikstudio mit dem kostenlosen VaraaAi-Werkzeug: Leistungen eintragen, übersetzen, Buchungs-QR-Code, PDF oder PNG laden.",
  keyword: "Preisliste Friseur Vorlage",
  keywords: [
    "Preisliste Nagelstudio Vorlage",
    "Preisliste erstellen kostenlos",
    "Preisliste Kosmetikstudio gestalten",
    "mehrsprachige Preisliste Salon",
    "Preisliste mit QR-Code",
    "Ab-Preis auf der Preisliste",
    "Preisliste drucken A4, A5 oder A3",
  ],
  excerpt: "Leistungen und Preise eintragen, Sprachen wählen, Buchungslink einfügen, Stil und Papierformat wählen, dann PDF oder PNG laden. Kostenlos und ohne Gestaltungskenntnisse.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chuyen-vien-noi-mi-cho-khach-trong-spa"),
    alt: "Eine Kosmetikerin in cremefarbener Kleidung setzt mit der Pinzette Wimpernextensions bei einer Kundin auf einer Spa-Liege, daneben Ringlicht und goldenes Instrumententablett",
  },
  takeaways: [
    "Das Preislisten-Werkzeug von VaraaAi ist **kostenlos** und braucht keine Gestaltungskenntnisse. Anmelden müssen Sie sich nur, wenn Sie die Liste speichern und später bearbeiten möchten.",
    "Eine Preisliste kann **1–3 Sprachen nebeneinander** zeigen. Die erste ist die Hauptsprache, und **„Automatisch übersetzen“** übersetzt die Leistungsnamen.",
    "Ist ein Preis nur ein Startpreis, setzen Sie den Haken bei **„Ab“-Preis**, und auf der Liste steht „ab …“ vor dem Betrag.",
    "Fügen Sie unter „QR-Code zur Buchung“ den Link Ihrer Buchungsseite ein, damit Kundinnen die Preisliste scannen und buchen können.",
    "**„PDF herunterladen“** ist für den Ausdruck am Tresen, **„PNG herunterladen“** für Social Media.",
  ],
  intro: [
    "Wer eine Preisliste-Vorlage für den Friseur, das Nagelstudio oder das Kosmetikstudio sucht, braucht meist etwas sehr Konkretes: ein ansprechendes Blatt, das am Tresen gut lesbar ist, jede Leistung mit Preis zeigt und an einem Abend fertig wird. Eine Vorlage herunterzuladen und im Grafikprogramm anzupassen kostet Zeit, und jede Preisänderung bedeutet, wieder jemanden um Hilfe zu bitten. Schneller geht es mit einem Werkzeug, in dem das Layout schon steht und Sie nur Leistungen und Preise eintippen.",
    "Diese Anleitung folgt der Lektion „Make a multilingual price list“ der VaraaAi Academy. Sie erstellen eine vollständige Preisliste für Nagelstudio, Friseursalon oder Spa, in mehreren Sprachen und mit Buchungs-QR-Code, und laden sie zum Drucken oder Posten herunter.",
  ],
  sections: [
    {
      id: "warum-klare-preisliste",
      title: "Warum Ihr Salon eine klare, ansprechende Preisliste braucht",
      blocks: [
        { p: "Eine klare Preisliste hilft Kundinnen, schneller zu entscheiden. Sehen sie Leistung, Preis und Dauer auf dem Papier, wählen sie selbst, statt bei jedem Punkt verlegen nachzufragen. Und Ihr Team muss nicht mehr dieselbe Frage beantworten, während die Hände gerade bei einer anderen Kundin sind." },
        { p: "In Salons mit internationaler Kundschaft übernimmt die Preisliste außerdem einen Teil der Übersetzungsarbeit. Das Beispiel der Lektion ist eine Liste gleichzeitig auf Finnisch, Englisch und Vietnamesisch. Jede Kundin liest ihre eigene Sprache, und Kundin und Mitarbeiterin können auf dieselbe Zeile zeigen." },
        { p: "Die Preisliste in dieser Anleitung ist ein Blatt zum Drucken oder ein Bild zum Posten. Sie ist nicht dasselbe wie die Leistungsliste auf Ihrer Buchungsseite, die den Kalender steuert und im Dashboard gepflegt wird. Dafür gibt es eine eigene Anleitung zu den [Leistungen des Salons](lesson:dich-vu)." },
      ],
    },
    {
      id: "vorbereitung",
      title: "Was Sie bereithalten, bevor Sie die Preisliste erstellen",
      blocks: [
        { p: "Das Werkzeug arbeitet sich von oben nach unten durch seine Bereiche. Mit diesen Angaben füllen Sie es in einem Zug aus:" },
        {
          ul: [
            "**Name des Salons, Adresse und Telefonnummer**, genau wie auf Ihrem Schild.",
            "**Die Logodatei**, falls Sie ein Logo haben. Das Logofeld nimmt PNG, JPG oder SVG bis 2 MB an.",
            "**Ihre Leistungen**, nach Kategorien geordnet, jeweils mit Preis und Dauer in Minuten.",
            "**Die Sprachen, die Ihre Kundinnen lesen**, und die Währung, in der Sie abrechnen.",
            "**Den Link Ihrer Buchungsseite**, wenn ein QR-Code auf die Preisliste soll. Wo Sie ihn finden, zeigt die Anleitung zum [Buchungslink des Salons](lesson:chia-se-link).",
          ],
        },
        { note: "Im Bereich „QR-Code zur Buchung“ gibt es die Option „Kein QR-Code“. Sie können also auch ohne Online-Buchung eine Preisliste erstellen. Einen Link bekommen Sie mit der Anleitung [Salon registrieren und freischalten](lesson:dang-ky-salon), ebenfalls kostenlos.", kind: "info", title: "Noch kein Buchungslink" },
        { note: "Die Bildschirmfotos zeigen die englische Version des Werkzeugs. Die deutsche Seite ist genauso aufgebaut und auf Deutsch beschriftet; in Anführungszeichen stehen hier die deutschen Beschriftungen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "mehrsprachige-preisliste",
      title: "Mehrsprachige Preisliste für Salons mit internationaler Kundschaft",
      blocks: [
        { p: "Im Bereich „Sprachen & Währung“ wählen Sie eine bis drei Sprachen, die nebeneinander auf derselben Preisliste stehen. Die zuerst gewählte Sprache ist die Hauptsprache; überlegen Sie also die Reihenfolge und setzen Sie die Sprache an den Anfang, die die meisten Ihrer Kundinnen lesen." },
        { img: { src: shot("languages-and-currency-on-price-list"), alt: "Bereich für Sprachen und Währung mit golden umrandeter Sprachliste, Englisch als Hauptsprache markiert, einer Schaltfläche zum Hinzufügen von Sprachen und EUR als Währung", caption: "Der Hinweis im Werkzeug: 1–3 Sprachen nebeneinander, die erste ist die Hauptsprache." } },
        { p: "Möchten Sie nicht jeden Leistungsnamen in jeder Sprache eintippen, drücken Sie „Automatisch übersetzen“, und das Werkzeug übersetzt die Leistungsnamen. Lesen Sie die Übersetzungen vor dem Druck einmal durch, vor allem bei Namen, die es nur in Ihrem Salon gibt: Genau diese Wörter lesen Ihre Kundinnen." },
        { p: "Die Währung wählen Sie direkt darunter im Feld „Währung“. Die Beispielliste im Video verwendet EUR. Wählen Sie die Währung, in der Sie abrechnen, damit der Betrag auf der Liste mit dem an der Kasse übereinstimmt." },
      ],
    },
    {
      id: "preise-darstellen",
      title: "Preise richtig zeigen: Festpreis, Ab-Preis und Beschreibung",
      blocks: [
        { p: "Jede Leistungszeile hat drei Hauptfelder, Name, Preis und „Minuten“, und darunter zwei kleine Optionen. Wer die passende Option nutzt, erspart der Kundin Überraschungen an der Kasse." },
        {
          table: {
            head: ["Option", "Wann", "Was Kundinnen sehen"],
            rows: [
              ["Nur Preis", "Die Leistung hat einen festen Preis", "Den eingetragenen Betrag mit Währung"],
              ["Haken bei „Ab“-Preis", "Der Preis ist ein Startpreis, abhängig etwa von Haarlänge oder Aufwand des Designs", "„ab …“ vor dem Betrag"],
              ["„Beschreibung hinzufügen“", "Sie müssen kurz erklären, was enthalten ist", "Eine kurze Zeile unter dem Leistungsnamen"],
            ],
          },
        },
        { p: "Das Feld „Minuten“ sagt Kundinnen, wie viel Zeit sie einplanen sollten. Im Video der Lektion stehen in der Kategorie Nägel zum Beispiel eine Gel-Maniküre mit 60 Minuten, eine Gel-Pediküre mit 75 Minuten und Nail Art mit 30 Minuten. Das sind nur Beispiele; tragen Sie die echten Zeiten Ihres Salons ein." },
        { note: "Eine Leistung, nach deren Preis Kundinnen oft fragen, verdient eine Beschreibung. Eine Zeile, ob zum Beispiel das Entfernen des alten Materials im Preis enthalten ist, erspart ein unangenehmes Gespräch am Tresen.", kind: "tip", title: "Kurze Beschreibungen an der richtigen Stelle" },
      ],
    },
    {
      id: "stil-und-format",
      title: "Gestaltung und Papierformat nach dem Einsatzort wählen",
      blocks: [
        { p: "Der Bereich „Design“ bietet drei Stile: „Minimalistisch“, „Luxus“ und „Farbenfroh“. Darunter folgen die Palette für die „Hauptfarbe“ und dann das „Format“. Diese vier Formate zeigt das Video, dazu Vorschläge für den Einsatz:" },
        {
          table: {
            head: ["Format", "Vorschlag"],
            rows: [
              ["„A4 Hochformat“", "Für den Tresen oder in einer Preismappe"],
              ["„A5 Hochformat“", "Am Arbeitsplatz, nah bei der Kundin"],
              ["„A3-Poster“", "An der Wand oder Glastür, aus der Entfernung lesbar"],
              ["„Instagram 1080×1080“", "Quadratisches Bild für Social Media"],
            ],
          },
        },
        { img: { src: shot("main-color-and-paper-format"), alt: "Der Designbereich mit golden umrandeter Farbpalette für die Hauptfarbe, darunter die Formate A4 und A5 im Hochformat, A3-Poster und Instagram" } },
        { p: "Die Vorschläge oben sind übliche Salonpraxis, keine Regeln des Werkzeugs. Dieselbe Preisliste können Sie in mehreren Formaten laden: ein A4-Exemplar für den Tresen und ein quadratisches für Ihre Social-Media-Seite." },
        { p: "Direkt unter den Formaten steht ein Kästchen für die kleine Zeile „Kostenlos erstellt mit VaraaAi.com“. Laut Hinweis auf dem Bildschirm können bei VaraaAi registrierte Salons diese Zeile ausblenden." },
      ],
    },
    {
      id: "nach-dem-download",
      title: "Nach dem Download: drucken, posten und bei Preisänderungen aktualisieren",
      blocks: [
        { p: "Lesen Sie vor dem Druck vieler Exemplare jede Preiszeile noch einmal und scannen Sie den QR-Code mit dem Handy. Ein Tippfehler auf einem Blatt, das schon am Tresen liegt, wird zur Erklärung für jede einzelne Kundin." },
        { p: "Ihre Preise werden sich ändern. Damit Sie beim nächsten Mal nicht alles neu tippen, melden Sie sich an und drücken „Im Konto speichern“. Die Preisliste bleibt erhalten, und Sie öffnen und bearbeiten sie, wann immer es nötig ist." },
        { img: { src: shot("save-price-list-to-my-account"), alt: "Die Zeile mit dem Hinweis, sich zum Speichern der Preislisten anzumelden, mit dem golden umrandeten Link zum Speichern im Konto über den Schaltflächen zum Bearbeiten und für die Vorschau", caption: "„Im Konto speichern“ steht über den Schaltflächen „Bearbeiten“ und „Vorschau“." } },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Der Preis ist von Kundin zu Kundin verschieden", "Haken bei „Ab“-Preis setzen, damit „ab …“ erscheint"],
              ["Sie möchten Leistungsnamen nicht in mehreren Sprachen tippen", "In „Sprachen & Währung“ auf „Automatisch übersetzen“ drücken, dann die Übersetzungen prüfen"],
              ["Der Salon hat noch keine Buchungsseite", "„Kein QR-Code“ wählen oder eine Buchungsseite anlegen und den Link später einfügen"],
              ["Sie möchten die Preisliste später ändern", "Anmelden und „Im Konto speichern“ drücken"],
            ],
          },
        },
        { p: "Brauchen Sie zusätzlich ein Schild, das nur zum Scannen und Buchen einlädt, lesen Sie die Anleitung zum [QR-Code-Plakat für die Terminbuchung](lesson:poster-qr). Beide Werkzeuge haben die Stile Minimalistisch und Luxus und eine Palette für die Hauptfarbe. Wählen Sie denselben Stil und dieselbe Farbe, und Preisliste und Plakat wirken nebeneinander wie ein Set." },
      ],
    },
  ],
  howTo: {
    title: "Preisliste für den Salon kostenlos bei VaraaAi erstellen: die Schritte",
    id: "preisliste-schritte",
    after: "vorbereitung",
    lead: "Die neun Schritte folgen der Reihenfolge der Bereiche im Werkzeug, von oben nach unten wie im Video der Lektion.",
    steps: [
      {
        name: "Das Preislisten-Werkzeug öffnen",
        text: "Öffnen Sie varaaai.com, scrollen Sie ganz nach unten und tippen Sie in der Gruppe „Unternehmen“ auf „Kostenlose Preisliste erstellen“, oder gehen Sie direkt zum [Preislisten-Werkzeug](/tools/price-list). Sie können sofort mit dem Tippen beginnen.",
        image: { src: shot("free-price-list-maker-link-in-footer"), alt: "Unterer Teil der VaraaAi-Startseite auf dem Handy mit dem golden umrandeten Link zum kostenlosen Preislisten-Werkzeug in der Gruppe für Unternehmen" },
      },
      {
        name: "„Salon-Angaben“ ausfüllen",
        text: "Tragen Sie unter „Salon-Angaben“ Name des Salons, Adresse und Telefonnummer ein. Haben Sie ein Logo, laden Sie es im Feld „Logo“ direkt darunter hoch. Der Salonname steht oben auf der Preisliste; schreiben Sie ihn so wie auf Ihrem Schild.",
        image: { src: shot("salon-details-name-address-phone"), alt: "Bereich mit den Salonangaben, im golden umrandeten Namensfeld steht Lumi Beauty Paris, darunter die Felder für Adresse, Telefon und Logo" },
      },
      {
        name: "Sprachen und Währung wählen",
        text: "Drücken Sie unter „Sprachen & Währung“ auf „Sprache hinzufügen“, um die Sprachen der Preisliste zu wählen, im Beispiel der Lektion Finnisch, Englisch und Vietnamesisch, und wählen Sie dann die Währung. Wer nicht jede Sprache tippen möchte, drückt „Automatisch übersetzen“.",
      },
      {
        name: "Kategorie wählen und „Leistung hinzufügen“ drücken",
        text: "Tippen Sie unter „Leistungen & Preise“ auf eine fertige Kategorie, etwa für Nägel, Friseur oder Spa und Massage. Drücken Sie dann für jede Zeile „Leistung hinzufügen“. Die Ordnung nach Kategorien hilft Kundinnen, ihren Bereich zu finden, ohne das ganze Blatt zu lesen.",
        image: { src: shot("add-a-category-nails-hair-spa"), alt: "Das golden umrandete Feld zum Hinzufügen einer Kategorie mit Schaltflächen für Nägel, Friseur, Barber, Brauen und Wimpern, Spa und Massage, Hautpflege, Make-up, Wellness und andere Kategorie" },
      },
      {
        name: "Name, Preis und „Minuten“ eintragen",
        text: "Tippen Sie für jede Leistung Name, Preis und Minutenzahl ein. Verwenden Sie die Namen, die Kundinnen tatsächlich benutzen. Die Minuten sollten der echten Behandlungsdauer entsprechen, damit Kundinnen ihren Besuch planen können.",
        image: { src: shot("service-name-price-and-minutes"), alt: "Kategorie Nägel mit golden umrandeter Zeile für eine Gel-Maniküre, im Preisfeld 45, im Minutenfeld 60, darunter die Gel-Pediküre" },
      },
      {
        name: "Bei Bedarf „Ab“-Preis ankreuzen und Beschreibung ergänzen",
        text: "Ist der Preis nur ein Startpreis, setzen Sie unter dieser Leistung den Haken bei „Ab“-Preis. Für eine Erklärung drücken Sie „Beschreibung hinzufügen“ und schreiben eine kurze Zeile. Beide Optionen stellen Sie für jede Leistung einzeln ein.",
        image: { src: shot("from-price-and-add-description"), alt: "Das golden umrandete Häkchenfeld für den Ab-Preis unter der Gel-Maniküre, darunter der Link zum Hinzufügen einer Beschreibung und weiter unten die Gel-Pediküre" },
      },
      {
        name: "Link unter „QR-Code zur Buchung“ einfügen",
        text: "Fügen Sie unter „QR-Code zur Buchung“ den Link der Buchungsseite Ihres Salons in das Linkfeld ein. Der QR-Code auf der Preisliste führt Kundinnen dann direkt dorthin, ein Scan genügt zum Buchen. Nehmen Sie noch keine Online-Buchungen an, wählen Sie „Kein QR-Code“.",
        image: { src: shot("booking-qr-code-link-for-price-list"), alt: "Bereich für den Buchungs-QR-Code mit den Optionen für einen eigenen Link und keinen QR-Code, das Feld mit der Adresse der Buchungsseite golden umrandet" },
      },
      {
        name: "Stil, „Hauptfarbe“ und Format wählen",
        text: "Wählen Sie unter „Design“ einen der drei Stile: „Minimalistisch“, „Luxus“ oder „Farbenfroh“. Wählen Sie dann eine „Hauptfarbe“ und das Format. Stimmen Sie Stil und Farbe auf Einrichtung und Logo ab, dann wirkt die Preisliste wie ein Teil des Tresens.",
        image: { src: shot("price-list-style-minimal-luxury-colorful"), alt: "Designbereich mit den drei golden umrandeten Stilen, der luxuriöse Stil ausgewählt, darunter die Farbpalette für die Hauptfarbe" },
      },
      {
        name: "„Vorschau“ drücken und herunterladen",
        text: "Drücken Sie „Vorschau“, um die fertige Preisliste mit Salonname, Kategorien, Preisen, Minuten und dem QR-Code unten zu sehen. Gefällt sie Ihnen, nehmen Sie „PDF herunterladen“ für den Ausdruck am Tresen oder „PNG herunterladen“ für Social Media.",
        image: { src: shot("price-list-preview-with-qr-code"), alt: "Vorschau einer schwarzen A4-Preisliste im Hochformat für Lumi Beauty Paris mit Nagelleistungen und Preisen und einem QR-Code zum Scannen und Buchen unten" },
      },
    ],
  },
  faq: [
    {
      q: "Kostet es etwas, bei VaraaAi eine Preisliste für das Nagelstudio zu erstellen?",
      a: "Nein. Das Preislisten-Werkzeug ist vollständig kostenlos, und Gestaltungskenntnisse brauchen Sie nicht. Wenn Sie sich anmelden, können Sie die Preisliste zusätzlich in Ihrem Konto speichern und später bearbeiten.",
    },
    {
      q: "Wie viele Sprachen kann eine Preisliste gleichzeitig zeigen?",
      a: "Sie wählen eine bis drei Sprachen, die nebeneinander auf derselben Preisliste stehen, zum Beispiel Finnisch, Englisch und Vietnamesisch. Die zuerst gewählte Sprache ist die Hauptsprache.",
    },
    {
      q: "Was macht „Automatisch übersetzen“ im Preislisten-Werkzeug?",
      a: "Die Funktion steht im Bereich „Sprachen & Währung“ und übersetzt die Leistungsnamen in die gewählten Sprachen. Sie müssen nicht jeden Namen in jeder Sprache selbst eintippen; lesen Sie die Übersetzungen vor dem Druck trotzdem einmal durch.",
    },
    {
      q: "Wann setze ich den Haken bei „Ab“-Preis?",
      a: "Wenn der Preis nur ein Startpreis ist und je nach Kundin höher ausfallen kann. Die Preisliste zeigt dann „ab …“ vor dem Betrag, und Kundinnen verstehen, dass es nicht der Endpreis ist.",
    },
    {
      q: "Warum gehört ein Buchungs-QR-Code auf die Preisliste?",
      a: "Der QR-Code führt Kundinnen direkt zur Buchungsseite Ihres Salons. Wer die Preisliste anschaut, muss ihn nur mit dem Handy scannen, um zu buchen, ohne anzurufen oder den Salon online zu suchen.",
    },
    {
      q: "Soll ich die Preisliste als PDF oder als PNG herunterladen?",
      a: "„PDF herunterladen“, wenn Sie die Preisliste für den Tresen drucken möchten. „PNG herunterladen“, wenn Sie sie in Social Media posten möchten.",
    },
  ],
  related: ["poster-qr", "chia-se-link", "website-salon", "dich-vu"],
};

export default article;

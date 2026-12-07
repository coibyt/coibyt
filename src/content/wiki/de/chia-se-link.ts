import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chia-se-link/${name}.webp`;
const shot = (name: string) => `/wiki/chia-se-link/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "buchungslink-salon-teilen",
  lesson: "chia-se-link",
  category: "marketing",
  title: "Buchungslink für den Salon: Link, QR-Code und Einbettungscode holen, damit Kundinnen überall buchen können",
  metaTitle: "Buchungslink Salon: Link, QR-Code und Einbettungscode",
  metaDescription:
    "Wo Sie den Buchungslink Ihres Salons bei VaraaAi finden, wie Sie ihn auf Facebook, Instagram und per Nachricht teilen, den QR-Code laden und Buchung einbetten.",
  keyword: "Buchungslink Salon",
  keywords: [
    "Buchungslink in Instagram Bio",
    "Online-Terminbuchung auf Facebook-Seite",
    "Buchungslink für Nagelstudio",
    "QR-Code Terminbuchung Salon",
    "Buchungsseite auf Website einbinden",
    "Buchen-Button für die Salon-Website",
    "öffentliche Buchungsseite",
  ],
  excerpt: "Eine Buchungsseite, drei Wege zur Kundin: Link für Social Media und Nachrichten kopieren, QR-Code für Gedrucktes laden, Einbettungscode für die eigene Website holen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-mo-link-dat-lich-tren-dien-thoai"),
    alt: "Eine blonde Frau mit lila Schal sitzt mit einer Tasse Kaffee am Fenster eines Cafés und schaut auf ihr Handy",
  },
  takeaways: [
    "Ihr Buchungslink steht **ganz oben in den „Einstellungen“**, im Feld „Public booking page“.",
    "Mit dem **Kopiersymbol** kopieren Sie den Link und fügen ihn auf Ihrer Facebook-Seite, in Ihrer Instagram-Bio oder in eine Nachricht an eine Kundin ein.",
    "Mit dem **QR-Symbol** laden Sie den QR-Code Ihres Salons für Visitenkarten, Flyer oder den Empfangstresen herunter.",
    "Mit eigener Website legen Sie den Link über „Link kopieren“ hinter einen Button oder holen sich mit **„Einbettungscode holen“** die Buchung direkt auf Ihre Seite.",
    "Bevor Sie etwas teilen, öffnen Sie mit „View page“ Ihre Salonseite so, wie Kundinnen sie sehen.",
  ],
  intro: [
    "Ein Buchungslink für den Salon bringt erst dann Termine, wenn Kundinnen und Kunden ihm auch begegnen. Leistungen, Preise und Öffnungszeiten können vollständig eingetragen sein: Bleibt der Link im Dashboard versteckt, schreiben die Leute weiter und fragen, ob morgen noch etwas frei ist.",
    "Diese Anleitung folgt der Lektion „Share your booking link“ der VaraaAi Academy. Sie erfahren, wo der Link steht, wie Sie den QR-Code herunterladen, wie Sie die Buchung auf Ihrer eigenen Website einbauen und an welchen Stellen jedes dieser Werkzeuge tatsächlich gesehen wird.",
  ],
  sections: [
    {
      id: "warum-teilen",
      title: "Warum der Buchungslink überall stehen sollte, wo Kundinnen hinschauen",
      blocks: [
        { p: "Niemand sucht gezielt nach Ihrer Buchungsseite. Eine Kundin scrollt durch Instagram und sieht Nägel, die ihr gefallen, oder sie schaut auf Ihrer Facebook-Seite nach den Öffnungszeiten. Genau dort entsteht der Wunsch zu buchen, und er verfliegt schnell, wenn sie dafür erst eine Telefonnummer heraussuchen muss." },
        { p: "Die Lektion fasst das in einer einfachen Regel zusammen: Je mehr Stellen Ihren Link zeigen, desto leichter fällt das Buchen. Von Facebook und Instagram über Google und die eigene Website bis zum Tresen sollte jeder Ort, an dem Ihr Salon auftaucht, direkt zur Buchungsseite führen." },
        { p: "Kosten entstehen dabei keine. VaraaAi ist für Salonbetreiber und für Kundinnen kostenlos, und alles, was Sie brauchen, liegt bereits auf der Seite „Einstellungen“." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi. Die deutschen Seiten sind genauso aufgebaut. Ein Teil der Beschriftungen erscheint auf Deutsch, einige Bereiche der Einstellungen noch auf Englisch; in Anführungszeichen steht jeweils, was Sie in der deutschen Ansicht sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "link-qr-einbettung",
      title: "Buchungslink, QR-Code oder Einbettungscode: was wohin gehört",
      blocks: [
        { p: "Alle vier Werkzeuge führen zur selben Buchungsseite. Sie unterscheiden sich nur darin, wo Sie sie einsetzen:" },
        {
          table: {
            head: ["Werkzeug", "Wo Sie es finden", "Wofür"],
            rows: [
              ["Buchungslink", "Kopiersymbol unter „Public booking page“", "Facebook-Seite, Instagram-Bio, Nachrichten an Kundinnen"],
              ["QR-Code", "QR-Symbol direkt daneben", "Visitenkarten, Flyer, Empfangstresen"],
              ["Link für die Website", "„Link kopieren“ im Feld „Buchungsseite einbetten“", "Hinter einem Button auf Ihrer Website"],
              ["Einbettungscode", "„Einbettungscode holen“ im selben Feld", "In die Website einfügen, damit dort gebucht wird"],
            ],
          },
        },
        { p: "Der Link gehört an Stellen, an denen man tippen kann. Der QR-Code ist für alles Gedruckte gedacht: Dort tippt niemand, man hält einfach das Handy darüber. Die beiden letzten Werkzeuge brauchen Sie erst, wenn Sie eine eigene Website haben." },
      ],
    },
    {
      id: "seite-pruefen",
      title: "Die öffentliche Buchungsseite zuerst mit den Augen der Kundin prüfen",
      blocks: [
        { p: "Die Schaltfläche „View page“ öffnet Ihre Salonseite genau so, wie Kundinnen sie sehen. Drücken Sie sie, bevor Sie den Link irgendwohin schicken, und betrachten Sie die Seite wie jemand, der Ihren Salon noch nie besucht hat." },
        { img: { src: shot("salon-page-as-customers-see-it"), alt: "Öffentliche Salonseite auf einem Tablet mit Name, 5,0-Sterne-Bewertung, Adresse, Telefonnummer, kurzer Beschreibung und den Schaltflächen zum Buchen und zum Chatten", caption: "So sieht Ihre Seite aus, wenn jemand den Link öffnet: Name, Adresse, Beschreibung und die Schaltfläche zum Buchen." } },
        {
          ul: [
            "**Name, Adresse und Telefonnummer** stimmen. Falls nicht, korrigieren Sie sie in Ihrem [Salonprofil](lesson:ho-so-salon).",
            "**Leistungen und Preise** sind vollständig und richtig. Mehr dazu in der Anleitung zu [Leistungen und Preisen](lesson:dich-vu).",
            "**Öffnungszeiten** entsprechen der Wirklichkeit, denn gebucht werden kann nur innerhalb Ihrer [Öffnungszeiten](lesson:gio-mo-cua).",
          ],
        },
        { p: "Eine halb fertige Seite zu teilen verschenkt die Mühe. Wer einmal tippt und eine leere Seite findet, tippt beim nächsten Mal selten wieder." },
      ],
    },
    {
      id: "facebook-instagram-nachrichten",
      title: "Den Buchungslink auf Facebook, in die Instagram-Bio und in Nachrichten setzen",
      blocks: [
        { p: "Die Lektion nennt drei Orte, an denen der Link zuerst stehen sollte: die Facebook-Seite des Salons, die Instagram-Bio und Nachrichten direkt an Kundinnen." },
        {
          ul: [
            "**Facebook-Seite:** Den Link in die Seiteninformationen setzen und in Beiträgen über neue Looks oder Angebote wiederholen.",
            "**Instagram-Bio:** Hier schauen Kundinnen nach, wenn sie nach einem schönen Foto Ihr Profil öffnen.",
            "**Nachrichten:** Fragt jemand nach einem freien Termin, schicken Sie den Link statt einer Liste von Uhrzeiten. Die Kundin sieht selbst, was frei ist, und wählt.",
          ],
        },
        { img: { src: shot("copy-booking-link-on-overview"), alt: "Übersichtsseite des Salon-Dashboards, die Schaltfläche zum Kopieren des Buchungslinks golden umrandet neben den Schaltflächen für Salonseite, Kalender und Nachrichten", caption: "Auch die „Übersicht“ hat eine Schaltfläche „Copy booking link“, praktisch für den schnellen Versand." } },
        { note: "Wenn Sie gerade einer Kundin antworten, müssen Sie nicht in die „Einstellungen“. Öffnen Sie die „Übersicht“, drücken Sie „Copy booking link“ und fügen Sie den Link in den Chat ein.", kind: "tip", title: "Schnell verschicken" },
      ],
    },
    {
      id: "qr-code-salon",
      title: "QR-Code für die Terminbuchung: wo Sie ihn drucken",
      blocks: [
        { p: "Wer den QR-Code scannt, landet direkt auf Ihrer Buchungsseite. Die Lektion schlägt drei Stellen vor: Visitenkarten, Flyer und den Empfangstresen. Eine Kundin, die gerade fertig ist und am Tresen bezahlt, ist in der besten Lage, gleich den nächsten Termin zu buchen." },
        { p: "Der QR-Code aus den „Einstellungen“ passt gut in Visitenkarten oder Flyer, für die Sie schon eine Gestaltung haben. Möchten Sie ein fertiges Plakat mit der Überschrift zum Scannen und Buchen, ohne selbst zu gestalten, lesen Sie die Anleitung zum [QR-Code-Plakat für die Terminbuchung](lesson:poster-qr). Auch das Werkzeug für die [mehrsprachige Preisliste](lesson:bang-gia) kann Ihren Buchungs-QR-Code auf die Preisliste setzen." },
      ],
    },
    {
      id: "eigene-website",
      title: "Buchungsseite auf der Website einbinden oder einen Buchen-Button setzen",
      blocks: [
        { p: "Weiter unten auf der Seite „Einstellungen“ folgt der Bereich „Website & booking widget“. Darin hat das Feld „Buchungsseite einbetten“ zwei Schaltflächen für zwei verschiedene Wege:" },
        { img: { src: shot("website-and-booking-widget-section"), alt: "Bereich für Website und Buchungs-Widget mit golden umrandetem Feld zum Einbetten der Buchungsseite, einer Einbettungsadresse und drei Schaltflächen", caption: "Im Feld „Buchungsseite einbetten“: „Seite ansehen“, „Link kopieren“ und „Einbettungscode holen“." } },
        {
          ul: [
            "**„Link kopieren“:** Sie erhalten eine Adresse, die Sie hinter einen Button auf Ihrer Website legen, etwa hinter „Termin buchen“. Wer darauf drückt, kommt zu Ihrer Buchungsseite.",
            "**„Einbettungscode holen“:** Sie erhalten ein Stück Code. Fügen Sie es in Ihre Website ein, erscheint die Buchungsseite genau dort, und Kundinnen buchen, ohne Ihre Seite zu verlassen.",
          ],
        },
        { p: "Hat jemand anderes Ihre Website gebaut, kopieren Sie Link oder Code und schicken ihn dieser Person. Haben Sie noch keine Website, lesen Sie die Anleitung zur [eigenen Salon-Website](lesson:website-salon)." },
        { p: "Ist der Link auf Ihren Kanälen verteilt, zeigt Ihnen der [Online-Salon-Check](/salon-check), wie Ihr Salon auf Website, Google, Facebook und Instagram wirkt." },
      ],
    },
  ],
  howTo: {
    title: "Buchungslink des Salons bei VaraaAi holen und teilen: die Schritte",
    id: "buchungslink-schritte",
    after: "link-qr-einbettung",
    lead: "Die ersten fünf Schritte gelten für jeden Salon. Die letzten beiden brauchen Sie nur mit eigener Website.",
    steps: [
      {
        name: "„Einstellungen“ öffnen und „Public booking page“ finden",
        text: "Öffnen Sie im Dashboard die „Einstellungen“. Ganz oben, unter dem Salonnamen, steht das Feld „Public booking page“ mit der Adresse Ihres Salons und drei Schaltflächen darunter.",
        image: { src: shot("public-booking-page-in-settings"), alt: "Oberer Teil der Einstellungsseite mit dem Salonnamen und dem golden umrandeten Feld der öffentlichen Buchungsseite mit der Buchungsadresse des Salons" },
      },
      {
        name: "Mit dem Kopiersymbol den Link kopieren",
        text: "Tippen Sie auf das Kopiersymbol, die erste Schaltfläche links. Der Buchungslink liegt dann in der Zwischenablage Ihres Handys oder Computers und kann eingefügt werden.",
        image: { src: shot("copy-icon-booking-link"), alt: "Das golden umrandete Kopiersymbol unter der Adresse der öffentlichen Buchungsseite, daneben das QR-Symbol und die Schaltfläche zum Ansehen der Seite" },
      },
      {
        name: "Link in Facebook, Instagram oder eine Nachricht einfügen",
        text: "Öffnen Sie die Facebook-Seite des Salons, Ihre Instagram-Bio oder den Chat mit einer Kundin und fügen Sie den Link ein. Tippen Sie danach einmal selbst darauf, um sicherzugehen, dass sich Ihre Salonseite öffnet.",
      },
      {
        name: "Mit dem QR-Symbol den QR-Code laden",
        text: "Tippen Sie auf das QR-Symbol daneben, um den QR-Code Ihres Salons herunterzuladen. Die Datei können Sie auf Visitenkarten und Flyer drucken lassen oder für den Tresen ausdrucken.",
        image: { src: shot("qr-code-icon-download"), alt: "Das golden umrandete QR-Symbol zwischen dem Kopiersymbol und der Schaltfläche zum Ansehen der Seite im Feld der öffentlichen Buchungsseite" },
      },
      {
        name: "„View page“ drücken",
        text: "Mit „View page“ sehen Sie Ihre Salonseite so, wie Kundinnen sie sehen. Prüfen Sie Name, Adresse, Leistungen und die Schaltfläche zum Buchen, bevor Sie den Link breiter streuen.",
        image: { src: shot("view-page-button"), alt: "Die golden umrandete Schaltfläche zum Ansehen der Seite im Feld der öffentlichen Buchungsseite oben auf der Einstellungsseite des Salons" },
      },
      {
        name: "Mit eigener Website: „Link kopieren“ drücken",
        text: "Scrollen Sie nach unten zu „Website & booking widget“. Drücken Sie im Feld „Buchungsseite einbetten“ auf „Link kopieren“ und legen Sie diese Adresse hinter einen Button Ihrer Website.",
        image: { src: shot("copy-link-for-website-button"), alt: "Feld zum Einbetten der Buchungsseite mit golden umrandeter Schaltfläche zum Kopieren des Links und der schwarzen Schaltfläche für den Einbettungscode darunter" },
      },
      {
        name: "Oder „Einbettungscode holen“ drücken",
        text: "Sollen Kundinnen direkt auf Ihrer Website buchen, drücken Sie „Einbettungscode holen“ und fügen den Code in Ihre Webseite ein. Die Buchungsseite erscheint dann genau an der Stelle, an der Sie den Code eingefügt haben.",
        image: { src: shot("get-embed-code-button"), alt: "Die schwarze, golden umrandete Schaltfläche für den Einbettungscode im Feld zum Einbetten der Buchungsseite im Bereich Website und Buchungs-Widget" },
      },
    ],
  },
  faq: [
    {
      q: "Wo finde ich den öffentlichen Buchungslink meines Salons?",
      a: "Ganz oben auf der Seite „Einstellungen“, im Feld „Public booking page“. Dort gibt es ein Kopiersymbol, ein QR-Symbol und die Schaltfläche „View page“. Auch die Seite „Übersicht“ hat eine Schaltfläche „Copy booking link“.",
    },
    {
      q: "Wo sollte ich den Buchungslink meines Salons platzieren?",
      a: "Beginnen Sie mit der Facebook-Seite des Salons, Ihrer Instagram-Bio und Nachrichten an Kundinnen. Haben Sie eine Website, setzen Sie den Link dort hinter einen Button. Je mehr Stellen den Link zeigen, desto leichter fällt Kundinnen das Buchen.",
    },
    {
      q: "Wofür ist der QR-Code des Salons gedacht?",
      a: "Zum Drucken auf Visitenkarten und Flyer oder zum Aufstellen am Empfangstresen. Die Kundin scannt ihn mit dem Handy, und Ihre Buchungsseite öffnet sich direkt, ohne dass sie eine Adresse eintippen muss.",
    },
    {
      q: "Wie können Kundinnen direkt auf meiner eigenen Website buchen?",
      a: "Scrollen Sie in den „Einstellungen“ zum Bereich „Website & booking widget“ und drücken Sie im Feld „Buchungsseite einbetten“ auf „Einbettungscode holen“. Fügen Sie diesen Code in Ihre Website ein, erscheint die Buchungsseite dort.",
    },
    {
      q: "Was ist der Unterschied zwischen „Link kopieren“ und „Einbettungscode holen“?",
      a: "„Link kopieren“ liefert eine Adresse für einen Button auf Ihrer Website; wer darauf drückt, kommt zu Ihrer Buchungsseite. „Einbettungscode holen“ liefert Code zum Einfügen in die Website, sodass Kundinnen auf Ihrer eigenen Seite buchen.",
    },
    {
      q: "Wie sehe ich meine Salonseite so, wie Kundinnen sie sehen?",
      a: "Drücken Sie „View page“ im Feld „Public booking page“ oben in den „Einstellungen“. Die Salonseite öffnet sich genau so, wie Kundinnen sie sehen, wenn sie auf Ihren Link tippen.",
    },
  ],
  related: ["poster-qr", "bang-gia", "website-salon", "kiem-tra-salon"],
};

export default article;

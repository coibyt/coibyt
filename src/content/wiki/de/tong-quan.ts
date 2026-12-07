import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tong-quan/${name}.webp`;
const shot = (name: string) => `/wiki/tong-quan/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-kennzahlen-uebersicht-umsatz",
  lesson: "tong-quan",
  category: "salon",
  title: "Salon-Kennzahlen jeden Morgen im Blick: so lesen Sie die Übersichtsseite mit Umsatz, Buchungen und Top-Leistungen",
  metaTitle: "Salon-Kennzahlen jeden Morgen: die Übersichtsseite lesen",
  metaDescription:
    "So lesen Sie die Übersicht in VaraaAi: erwarteter Umsatz heute, vier Monatszahlen im Vergleich zum Vormonat, offene Aufgaben, die nächsten 7 Tage, Top-Leistungen.",
  keyword: "Salon-Kennzahlen",
  keywords: [
    "Kennzahlen Friseursalon",
    "Umsatz im Salon täglich verfolgen",
    "Salon Dashboard Übersicht",
    "Umsatz mit dem Vormonat vergleichen",
    "beliebteste Leistungen im Salon",
    "Umsatzentwicklung über 6 Monate",
    "was Salonbetreiber jeden Morgen prüfen",
  ],
  excerpt: "Umsatz, Buchungen, offene Aufgaben und die gefragtesten Leistungen auf einer Seite. Einmal morgens scrollen, und Sie wissen, wie es dem ganzen Salon geht.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chu-salon-xem-trang-tong-quan-tren-may-tinh-bang"),
    alt: "Eine Frau mit lockigem Haar in lila Seidenbluse lehnt lächelnd mit einem Tablet an einem Marmortresen, hinter ihr ein Salon mit Kronleuchtern",
  },
  takeaways: [
    "Die Übersicht ist die erste Seite des Dashboards: Oben stehen die Termine von heute, **„Expected revenue today“** und **„Next up“**.",
    "Die vier Monatszahlen sind Umsatz, Buchungen, Neukunden und Durchschnittsbewertung, jeweils **mit dem gleichen Zeitraum im Vormonat verglichen**.",
    "**„Needs attention“** erinnert an Dinge, die warten, etwa ungelesene Nachrichten oder offene Bestellungen.",
    "Weiter unten folgen **„Next 7 days“**, **„Revenue, last 6 months“** und **„Top services this month“**.",
    "Die Seite zählt außerdem, wie oft die QR-Codes auf Ihrer Preisliste und Ihren Plakaten in 30 Tagen gescannt wurden.",
  ],
  intro: [
    "Salon-Kennzahlen helfen am meisten, wenn Sie sie beim ersten Kaffee lesen können, bevor die erste Kundin kommt. Eine Inhaberin braucht keine Stapel von Diagrammen. Sie muss wissen, wie viele Kunden heute kommen, wie der Umsatz läuft und was auf sie wartet.",
    "Diese Anleitung folgt der Lektion „The overview page“ der VaraaAi Academy. Sie gehen die Seite von oben nach unten durch, verstehen, welche Frage jede Zahl beantwortet, und wissen, was zu tun ist, wenn eine Zahl sinkt.",
  ],
  sections: [
    {
      id: "jeden-morgen",
      title: "Was Salonbetreiber jeden Morgen prüfen sollten",
      blocks: [
        { p: "Ein voller Salon ist nicht immer ein gesunder. In manchen Wochen ist jeder Stuhl besetzt, und der Umsatz liegt trotzdem unter dem Vormonat, weil Kundinnen zu günstigeren Leistungen gewechselt haben. In manchen Monaten sieht der Umsatz gut aus, aber es kommen kaum Neukunden. Vom Empfang aus sieht man das nicht. Es zeigt sich erst, wenn die Zahlen nebeneinanderstehen." },
        { p: "Genau das macht die Übersichtsseite von VaraaAi. Öffnen Sie morgens das Dashboard, wissen Sie sofort drei Dinge: wie viele Kunden heute kommen, wie der Umsatz läuft und was auf Sie wartet. Eintragen oder einrichten müssen Sie dafür nichts. Die Seite sammelt alles aus den Buchungen, Bewertungen und Nachrichten des Salons." },
        { p: "Die Seite ist so geordnet, wie eine Inhaberin sie braucht. Oben steht der heutige Tag, dann dieser Monat, dann die offenen Aufgaben und zum Schluss die längeren Entwicklungen. Je nachdem, wie viele Minuten Sie haben, hören Sie an einer beliebigen Stelle auf." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutsche Ansicht ist genauso aufgebaut. Der Menüpunkt heißt auf Deutsch „Übersicht“; Karten, Diagramme und Schaltflächen auf der Seite zeigen ihre Beschriftungen auch in der deutschen Ansicht auf Englisch. Hier stehen sie so, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "vier-monatszahlen",
      title: "Die vier Monatszahlen und der Vergleich mit dem Vormonat",
      blocks: [
        { p: "Direkt unter dem heutigen Bereich stehen die vier Karten des Monats. Jede trägt die Zeile „vs. same period last month“. Die Zahl dieses Monats kommt also immer mit einem Maßstab, und Sie sehen, ob der Salon zulegt oder nachlässt, ohne die Unterlagen des Vormonats aufzuschlagen." },
        {
          table: {
            head: ["Karte", "Welche Frage sie beantwortet", "Wenn sie unter dem Vormonat liegt"],
            rows: [
              ["„Revenue this month“", "Wie viel der Salon in diesem Monat eingenommen hat", "Unter „Top services this month“ nachsehen, welche Leistung nachgelassen hat"],
              ["„Bookings this month“", "Wie viele Buchungen Kunden gemacht haben", "Unter „Next 7 days“ leere Tage suchen und füllen"],
              ["„New customers“", "Ob neue Menschen den Salon entdecken", "Die Wege prüfen, auf denen Ihr Buchungslink neue Leute erreicht"],
              ["„Average rating“", "Wie viele Sterne Kunden Ihnen geben", "Neue Bewertungen lesen und Kunden antworten"],
            ],
          },
        },
        { img: { src: shot("new-customers-and-average-rating"), alt: "Die golden umrandeten Karten für Neukunden mit der Zahl 4 und für die Durchschnittsbewertung mit 5,0 aus einer Bewertung, jeweils mit der Vergleichszeile zum Vormonat", caption: "Unter der Bewertungskarte stehen außerdem die Seitenaufrufe der letzten 30 Tage." } },
        { p: "Die dritte Spalte der Tabelle ist ein Vorschlag dieser Anleitung, kein automatischer Hinweis der Software. Wichtig ist vor allem, keine Zahl allein zu lesen. Sinkt der Umsatz bei gleichbleibenden Buchungen, geht es um Preise und die Mischung der Leistungen. Sinken beide, geht es um die Zahl der Kunden." },
        { p: "Den Umsatz nach Mitarbeiterin aufteilen zeigt die Anleitung zu den [Umsatzberichten der Mitarbeiter](lesson:doanh-thu-nhan-vien). Für eine Tabelle an den Steuerberater lesen Sie [Salon-Umsatz nach Excel exportieren](lesson:xuat-excel). Zur Bewertungskarte: Wie Sie Bewertungen freigeben und beantworten, steht in [Bewertungen und Google](lesson:danh-gia-google)." },
      ],
    },
    {
      id: "heute-und-offene-aufgaben",
      title: "„Today's appointments“ und „Needs attention“: die beiden Teile für den Arbeitstag",
      blocks: [
        { p: "„Today's appointments“ listet jede Kundin nach Uhrzeit. Jede Zeile zeigt Beginn und Ende, den Namen, die Leistung und die Mitarbeiterin. Wer das zu Tagesbeginn liest, weiß, welche Stunden eng sind, welche frei, und wer was vorbereiten muss. Für mehr Details drücken Sie „View all“ oder öffnen den Kalender, um [Termine nach Mitarbeiterin zu sehen und telefonische Buchungen einzutragen](lesson:lich-hen)." },
        { img: { src: shot("needs-attention-unread-messages-orders"), alt: "Der golden umrandete englische Bereich für offene Aufgaben mit zwei ungelesenen Nachrichten, einer offenen Bestellung und einem Gutschein, der auf Aktivierung wartet, darunter der Bereich für die nächsten 7 Tage", caption: "„Needs attention“ zeigt, was wartet, jeweils mit einer Zahl." } },
        { p: "„Needs attention“ ist Ihr Eingangskorb. Er erinnert an Dinge, die warten, etwa ungelesene Nachrichten oder offene Bestellungen; im Video auch Gutscheine, die auf Aktivierung warten. Wartet nichts, meldet er, dass alles erledigt ist. Eine Preisfrage, die über Nacht liegen bleibt, ist am Morgen oft eine Kundin, die woanders gebucht hat. Erledigen Sie diesen Teil also vor allem anderen. Stapeln sich die Nachrichten, zeigt die Anleitung zum [KI-Chatbot für Salons](lesson:tin-nhan-ai), wie die KI antwortet, während Ihre Hände beschäftigt sind." },
      ],
    },
    {
      id: "entwicklungen",
      title: "Die nächsten 7 Tage, der Umsatz über 6 Monate und die beliebtesten Leistungen",
      blocks: [
        { p: "Der untere Teil der Seite beantwortet Fragen, die über einen Tag hinausgehen. Jedes Diagramm gehört zu einer konkreten Entscheidung." },
        { h3: "„Next 7 days“" },
        { p: "Das Balkendiagramm zeigt, wie viele Buchungen jeder Tag der kommenden Woche schon hat. Ein hoher Balken ist ein Tag, der genug Personal braucht. Ein niedriger Balken ist ein Tag mit Luft, und Sie haben noch Zeit, ihn mit einem Beitrag oder einer [Werbe-E-Mail](lesson:email-marketing) an Ihre Stammkunden zu füllen." },
        { h3: "„Revenue, last 6 months“" },
        { img: { src: shot("revenue-last-6-months-chart"), alt: "Englisches Balkendiagramm zum Umsatz der letzten sechs Monate von Juni bis November, nur der November zeigt 295 Euro, darunter die Terminergebnisse der letzten 90 Tage", caption: "Sechs Balken für die letzten sechs Monate. Der Beispielsalon im Video hat nur Zahlen für den letzten Monat." } },
        { p: "Das Beauty-Geschäft hat Saisons: In manchen Monaten strömen die Kundinnen vor den Feiertagen herein, andere sind ruhig. Wer sechs Monate nebeneinander sieht, unterscheidet einen Monat, der wegen der Saison schwach ist, von einem Rückgang, der weitergeht, und das verlangt jeweils eine andere Reaktion." },
        { h3: "„Top services this month“" },
        { img: { src: shot("top-services-this-month"), alt: "Englische Rangliste der Top-Leistungen des Monats mit Gel-Maniküre für 90 Euro bei zwei Buchungen, Classic-Wimpern, Entspannungsmassage und Gel-Pediküre, jeweils mit farbigem Balken", caption: "Jede Leistung zeigt ihren Umsatz und die Zahl der Buchungen in diesem Monat." } },
        { p: "Die Rangliste zeigt, wie viel jede Leistung in diesem Monat eingebracht hat und wie oft sie gebucht wurde. Die Leistung ganz oben gehört an den Anfang Ihrer [Leistungsliste](lesson:dich-vu), denn danach suchen Kunden am häufigsten. Eine Leistung, die Monat für Monat unten steht, verdient einen neuen Blick auf Namen, Preis oder Dauer." },
      ],
    },
    {
      id: "qr-scans",
      title: "Wie oft die QR-Codes auf Preisliste und Plakaten gescannt werden",
      blocks: [
        { p: "Die Übersichtsseite zählt auch, wie oft die QR-Codes auf Ihrer Preisliste und Ihren Plakaten in 30 Tagen gescannt wurden. Die Zahl sagt Ihnen, ob das Papier an Ihrer Tür tatsächlich etwas bewirkt." },
        { p: "Haben Sie gerade ein [QR-Plakat zum Buchen](lesson:poster-qr) aufgehängt oder eine [Preisliste mit QR-Code](lesson:bang-gia) gedruckt, notieren Sie das Datum und schauen Sie ein paar Wochen später auf die Scans. Sind es wenige, hängen Sie das Plakat an eine andere Stelle, bevor Sie schließen, dass Kunden den Code nicht nutzen." },
      ],
    },
    {
      id: "rhythmus",
      title: "Umsatz im Salon täglich, wöchentlich und monatlich verfolgen",
      blocks: [
        { p: "Eine Seite voller Zahlen hilft nur, wenn Sie wissen, wann Sie auf welchen Teil schauen. Der folgende Rhythmus ist ein Vorschlag dieser Anleitung; passen Sie ihn an Ihren Salon an:" },
        {
          table: {
            head: ["Wann", "Welcher Teil", "Wofür"],
            rows: [
              ["Jeden Morgen", "Der heutige Bereich, „Today's appointments“, „Needs attention“", "Den Tag vorbereiten und beantworten, was wartet"],
              ["Wochenbeginn", "„Next 7 days“", "Personal planen und ruhige Tage füllen"],
              ["Monatsende", "Die vier Monatszahlen, „Revenue, last 6 months“, „Top services this month“", "Den Monat auswerten und Angebot, Preise und Aktionen anpassen"],
            ],
          },
        },
        { note: "Reagieren Sie nicht auf die Zahlen eines einzelnen Tages. Ein ruhiger Tag kann am Wetter oder an einem Feiertag liegen. Warten Sie, bis der Vergleich mit dem Vormonat und das Sechs-Monats-Diagramm dasselbe zeigen, bevor Sie Preise oder Angebot ändern.", kind: "tip", title: "Auf die Entwicklung achten, nicht auf den Tag" },
      ],
    },
  ],
  howTo: {
    title: "Salon-Kennzahlen auf der Übersichtsseite lesen: die Schritte",
    id: "uebersicht-lesen",
    after: "jeden-morgen",
    lead: "Die fünf Schritte gehen die Seite von oben nach unten durch, in der Reihenfolge des Lektionsvideos.",
    steps: [
      {
        name: "Das Dashboard öffnen und den oberen Bereich lesen",
        text: "Öffnen Sie das Dashboard, dann erscheint zuerst die „Übersicht“. Oben stehen Ihre Begrüßung, die Zahl der heutigen Termine, „Expected revenue today“ und „Next up“ mit Uhrzeit, Kundin und Leistung. Das Wort „expected“ erinnert daran, dass es die Schätzung des Tages ist, kein Geld, das schon eingenommen wurde.",
        image: { src: shot("expected-revenue-today-and-next-up"), alt: "Der obere Teil der englischen Übersichtsseite mit der golden umrandeten Karte für den erwarteten Umsatz heute von 250 Euro und der Karte für den nächsten Termin" },
      },
      {
        name: "„Open calendar“, „View salon page“ und „Copy booking link“ nutzen",
        text: "Diese Schaltflächen sind Abkürzungen zu den häufigsten Aufgaben. „Open calendar“ führt zu den Buchungen. „View salon page“ öffnet die Seite, die Kunden sehen. „Copy booking link“ kopiert den Link, den Sie bei Facebook, Instagram oder in eine Nachricht einfügen, damit Kunden selbst buchen. Daneben gibt es noch die Schaltfläche „Messages“.",
        image: { src: shot("open-calendar-view-salon-page-copy-booking-link"), alt: "Englische Abendbegrüßung auf der Übersichtsseite mit den golden umrandeten Schaltflächen für Kalender, Nachrichten, Salonseite und das Kopieren des Buchungslinks" },
      },
      {
        name: "Die vier Monatszahlen prüfen",
        text: "Scrollen Sie etwas nach unten zu den vier Karten: Umsatz, Buchungen, Neukunden und Durchschnittsbewertung. Lesen Sie auch die Zeile „vs. same period last month“ unter jeder Karte, denn eine Zahl sagt erst etwas, wenn sie verglichen wird.",
        image: { src: shot("revenue-and-bookings-this-month"), alt: "Die golden umrandeten Karten für den Umsatz des Monats mit 295 Euro und die Buchungen des Monats mit 5, jeweils mit der Vergleichszeile zum Vormonat" },
      },
      {
        name: "„Today's appointments“ und „Needs attention“ lesen",
        text: "„Today's appointments“ listet jede Kundin nach Uhrzeit. „Needs attention“ erinnert an das, was wartet, etwa ungelesene Nachrichten oder offene Bestellungen. Erledigen Sie diesen Teil vor Arbeitsbeginn, damit keine Kundin auf eine Antwort wartet.",
        image: { src: shot("todays-appointments-by-time"), alt: "Der golden umrandete englische Bereich mit den heutigen Terminen, vier Buchungen nach Uhrzeit mit Name der Kundin, Leistung und Mitarbeiterin" },
      },
      {
        name: "Zu „Next 7 days“, „Revenue, last 6 months“ und „Top services this month“ scrollen",
        text: "Die letzten drei Teile zeigen die Entwicklung: wie voll die nächste Woche schon ist, ob der Umsatz über sechs Monate gestiegen oder gefallen ist und welche Leistungen am meisten einbringen. Täglich brauchen Sie sie nicht. Einmal pro Woche reicht, um rechtzeitig gegenzusteuern.",
        image: { src: shot("next-7-days-bookings-chart"), alt: "Das golden umrandete englische Balkendiagramm der nächsten 7 Tage mit fünf gebuchten Terminen und dem höchsten Balken am Montag, darunter die Überschrift zum Umsatz der letzten sechs Monate" },
      },
    ],
  },
  faq: [
    {
      q: "Was zeigt die Übersichtsseite von VaraaAi?",
      a: "Die Zahl der heutigen Termine, den erwarteten Umsatz des Tages, den nächsten Termin, vier Monatszahlen, die heutigen Termine und offene Aufgaben. Weiter unten folgen die nächsten 7 Tage, ein Umsatzdiagramm der letzten 6 Monate und die Top-Leistungen des Monats.",
    },
    {
      q: "Womit werden die vier Monatszahlen verglichen?",
      a: "Mit dem gleichen Zeitraum im Vormonat. Die Karten für Umsatz, Buchungen, Neukunden und Durchschnittsbewertung tragen jeweils die Zeile „vs. same period last month“, so sehen Sie, ob der Salon zulegt oder nachlässt.",
    },
    {
      q: "Woran erinnert „Needs attention“?",
      a: "An Dinge, die auf Sie warten, etwa ungelesene Nachrichten oder offene Bestellungen. Wartet nichts, meldet der Bereich, dass alles erledigt ist.",
    },
    {
      q: "Mit welcher Schaltfläche bekomme ich schnell den Buchungslink für Kunden?",
      a: "Drücken Sie oben auf der Übersichtsseite „Copy booking link“. Fügen Sie den Link dann bei Facebook, Instagram oder in eine Nachricht ein, damit Kunden selbst buchen.",
    },
    {
      q: "Wo sehe ich, welche Leistungen meines Salons am besten laufen?",
      a: "Ganz unten auf der Übersichtsseite unter „Top services this month“. Die Leistungen sind nach ihrem Umsatz in diesem Monat geordnet, mit der Zahl der Buchungen.",
    },
    {
      q: "Woher weiß ich, wie oft der QR-Code auf Plakat und Preisliste gescannt wurde?",
      a: "Die Übersichtsseite zählt die Scans der gedruckten QR-Codes auf Preisliste und Plakaten über 30 Tage. An dieser Zahl sehen Sie, ob Ihre Drucksachen genutzt werden.",
    },
  ],
  related: ["chi-nhanh", "doanh-thu-nhan-vien", "xuat-excel", "lich-hen"],
};

export default article;

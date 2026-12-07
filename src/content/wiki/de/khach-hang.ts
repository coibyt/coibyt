import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-hang/${name}.webp`;
const shot = (name: string) => `/wiki/khach-hang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "digitale-kundenkartei-salon",
  lesson: "khach-hang",
  category: "salon",
  title: "Digitale Kundenkartei im Salon: Kundengruppen, interne Notizen und die Historie jeder Kundin",
  metaTitle: "Digitale Kundenkartei im Salon: Gruppen, VIPs und Notizen",
  metaDescription:
    "So nutzen Sie die Kundenkartei von VaraaAi im Friseur-, Nagel-, Wimpern- oder Kosmetikstudio: Kennzahlen lesen, Gruppen filtern, interne Notizen führen.",
  keyword: "digitale Kundenkartei",
  keywords: [
    "Kundenkartei Friseur",
    "Kundenkartei Kosmetikstudio",
    "Kundennotizen Allergien und Vorlieben",
    "Stammkunden erkennen",
    "Kunden zurückgewinnen Salon",
    "Wiederkehrrate Kunden",
    "Terminhistorie einer Kundin",
  ],
  excerpt: "Die Kundenkartei entsteht aus Ihren Buchungen. Nach sechs Gruppen filtern, die richtige Gruppe exportieren oder anschreiben und im Profil Historie und Notizen lesen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("hai-nguoi-phu-nu-om-chao-nhau-trong-salon"),
    alt: "Zwei lächelnde Frauen umarmen sich zur Begrüßung in einem hellen Salon, dahinter sitzen zwei Kundinnen mit Kaffeetassen auf Stühlen",
  },
  takeaways: [
    "Die Kundenkartei **entsteht aus den Buchungen Ihres Salons**. Von Hand eintippen müssen Sie nichts.",
    "Oben stehen die Kennzahlen: Anzahl der Kunden, Neukunden der letzten 30 Tage, die **Wiederkehrrate** und der durchschnittliche Umsatz pro Kunde.",
    "Sechs Gruppen zum Filtern: „All“, „VIP“, „Regulars“, „New“, „Booked ahead“ und „Haven't been back“.",
    "Die **„Private note“** sieht nur der Salon. Die Kundin oder der Kunde sieht sie nie.",
    "Die Gruppe „Haven't been back“ zusammen mit der Schaltfläche „Email this group“ ist der schnellste Weg, verlorene Kunden zurückzuholen.",
  ],
  intro: [
    "Eine digitale Kundenkartei beantwortet drei Fragen aus dem Salonalltag: Wer sind Ihre Stammkunden, wer war lange nicht mehr da, und wer gibt am meisten aus? In einem kleinen Salon stehen die Antworten meist im Kopf der Inhaberin, und ein Gedächtnis lässt sich keiner neuen Mitarbeiterin übergeben. Die Kundenkartei von VaraaAi hält diese Antworten fest, direkt aus den Buchungen des Salons.",
    "Diese Anleitung folgt der Lektion „Customer book“ der VaraaAi Academy. Danach lesen Sie die Kennzahlen oben auf der Seite, filtern die Kundengruppe, die Sie gerade brauchen, öffnen das Profil einer einzelnen Kundin und wissen, was in die interne Notiz gehört.",
  ],
  sections: [
    {
      id: "entsteht-von-selbst",
      title: "Eine Kundenkartei für Friseur und Kosmetikstudio, die sich selbst füllt",
      blocks: [
        { p: "Die Karteikarten oder das Buch am Empfang haben zwei Schwächen. Sie sind nur vollständig, wenn jemand die Zeit findet, alles einzutragen, und sie zählen nicht, wie oft eine Kundin schon da war. Eine selbst gebaute Tabelle ist besser, aber auch sie muss nach jedem Arbeitstag jemand pflegen." },
        { p: "Die Kundenkartei im Unternehmens-Dashboard von VaraaAi entsteht aus den Buchungen. Jede Person, die im Salon gebucht hat, steht darin, zusammen mit dem, was ihre Buchungen über sie festgehalten haben. Ihre Aufgabe ist, den Kalender so zu führen, wie es wirklich gelaufen ist, wie in der Anleitung zum [Terminkalender](lesson:lich-hen) beschrieben: Kommt die Kundin, wird die Buchung abgeschlossen; sagt sie ab, wird die Buchung storniert." },
        { p: "Die Zeile unter dem Seitentitel sagt, wofür die Kartei da ist: wissen, wer Ihre Kunden sind, wie oft sie wiederkommen, was ihnen gefällt und wer schon länger nicht mehr da war." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutsche Ansicht ist genauso aufgebaut. Der Menüpunkt heißt auf Deutsch „Kunden“; die Seite selbst mit Kennzahlen, Gruppen, Schaltflächen und Profil zeigt ihre Beschriftungen auch in der deutschen Ansicht auf Englisch. Deshalb stehen sie hier so in Anführungszeichen, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "kennzahlen",
      title: "Die Kennzahlen: Kunden, Neukunden, Wiederkehrrate und Umsatz pro Kunde",
      blocks: [
        { p: "Oben auf der Kundenseite steht eine Reihe von Zahlenkacheln. Sie geben Ihnen einen schnellen Überblick über den Salon, bevor Sie sich einzelne Kundinnen ansehen." },
        { img: { src: shot("customer-book-key-numbers"), alt: "Die golden umrandeten Zahlenkacheln der Kundenkartei mit Kunden, Neukunden der letzten 30 Tage, Wiederkehrrate, Umsatz pro Kunde und Kunden, die nicht wiederkamen", caption: "Die Kennzahlen stehen direkt unter dem Titel „Your salon's customer book“." } },
        {
          table: {
            head: ["Kachel", "Was sie Ihnen sagt"],
            rows: [
              ["„Customers“", "Wie viele Personen in der Kartei des Salons stehen"],
              ["„New, 30 days“", "Wie viele Neukunden in den letzten 30 Tagen dazukamen"],
              ["„Return rate“", "Ob Kundinnen, die einmal da waren, wiederkommen"],
              ["„Avg. spend / customer“", "Wie viel eine Kundin im Durchschnitt im Salon ausgibt"],
              ["„Haven't been back“", "Wie viele Kunden gerade in dieser Gruppe stehen"],
            ],
          },
        },
        { p: "Lesen Sie die Zahlen zusammen. Viele Neukunden bei niedriger Wiederkehrrate heißt: Der Salon zieht Menschen an, hält sie aber noch nicht. Die Arbeit liegt dann beim Erlebnis auf dem Stuhl oder beim Einladen zum nächsten Termin. Eine gute Wiederkehrrate bei wenigen Neukunden zeigt dagegen, dass sich Zeit für Werbung lohnt." },
      ],
    },
    {
      id: "sechs-gruppen",
      title: "Sechs Kundengruppen: Stammkunden erkennen, Neukunden begleiten",
      blocks: [
        { p: "Unter den Zahlen liegt eine Reihe von Gruppenschaltflächen. Tippen Sie auf eine Gruppe, zeigt die Liste darunter nur noch deren Kunden. Jede Gruppe beantwortet eine andere Frage:" },
        {
          table: {
            head: ["Gruppe", "Nutzen Sie sie, wenn Sie"],
            rows: [
              ["„All“", "die ganze Kartei sehen oder die vollständige Liste herunterladen möchten"],
              ["„VIP“", "Ihre wichtigsten Kunden kennen und persönlich betreuen möchten"],
              ["„Regulars“", "die Stammkunden sehen möchten, die regelmäßig kommen und denen ein Dankeschön gebührt"],
              ["„New“", "Erstkunden begleiten und sehen möchten, ob sie ein zweites Mal buchen"],
              ["„Booked ahead“", "vorab wissen möchten, wer demnächst kommt"],
              ["„Haven't been back“", "Kunden finden möchten, die weggeblieben sind, um sie wieder einzuladen"],
            ],
          },
        },
        { p: "Die Lektion sagt nicht, ab wie vielen Besuchen oder welchem Umsatz jemand bei „VIP“ oder „Regulars“ landet. Sie sortieren niemanden selbst: Die Kartei entsteht aus den Buchungen, und die kleine Zahl neben jedem Gruppennamen zeigt, wie viele Kunden gerade darin sind." },
        { p: "Suchen Sie eine bestimmte Person, ist das Suchfeld schneller als jeder Filter. Tippen Sie Name, E-Mail oder Telefonnummer ein." },
        { img: { src: shot("search-customers-by-name-email-or-phone"), alt: "Das golden umrandete Suchfeld für Name, E-Mail oder Telefon unter den Gruppenschaltflächen, darunter die Schaltflächen zum Exportieren und zum Anschreiben der Gruppe", caption: "Ruft eine Kundin an, tippen Sie hier ihren Namen oder ihre Nummer ein und öffnen ihr Profil." } },
      ],
    },
    {
      id: "interne-notiz",
      title: "Kundennotizen: was in die „Private note“ gehört",
      blocks: [
        { p: "Im Profil jeder Kundin gibt es ein hellgelbes Feld mit dem Titel „Private note“. Die Zeile direkt darunter stellt klar: Nur Ihr Salon sieht diese Notiz, nie die Kundin. Erst dieses Feld macht aus einer Namensliste eine Kartei, die der Person am Behandlungsplatz wirklich hilft." },
        { p: "Die Lektion nennt drei Arten von Angaben: Allergien, Vorlieben und Buchungsgewohnheiten. Der Beispieltext im leeren Feld liest sich wie eine echte Notiz: Acetonallergie, mag Nude-Töne, bucht meist samstags am Nachmittag." },
        {
          ul: [
            "**Allergien und was zu vermeiden ist.** Das ist die wichtigste Notiz, denn sie schützt die Kundin beim nächsten Termin, auch wenn eine Kollegin die Behandlung übernimmt. Warum das schriftlich festgehalten werden muss, erklärt der Beitrag über [Allergien gegen Gel, Wimpernkleber und Haarfarbe](lesson:di-ung-hoa-chat).",
            "**Vorlieben.** Die übliche Farbe, die gewohnte Nagelform, der Wimpernschwung, den sie mag, das Getränk, das sie gern nimmt. Kundinnen merken, wenn man sich an sie erinnert, ohne dass sie alles wiederholen müssen.",
            "**Buchungsgewohnheiten.** Zum Beispiel eine Kundin, die nur am Wochenende Zeit hat. Wer das weiß, hält ihr diesen Platz frei oder lädt sie zum richtigen Zeitpunkt ein.",
          ],
        },
        { note: "Schreiben Sie kurz und sachlich, als würde eine neue Kollegin die Notiz in zehn Sekunden lesen, bevor die Kundin Platz nimmt. Persönliche Urteile über die Kundin gehören nicht hinein: Die Notiz ist dazu da, sie besser zu bedienen.", kind: "tip", title: "Für die nächste Kollegin schreiben" },
      ],
    },
    {
      id: "zurueckgewinnen",
      title: "Kunden zurückgewinnen: die Gruppe „Haven't been back“",
      blocks: [
        { p: "Eine bestehende Kundin zu halten ist meist leichter, als eine neue zu finden. Sie kennt den Weg zu Ihnen und war schon einmal zufrieden. Die Gruppe „Haven't been back“ sammelt genau diese Menschen für Sie." },
        { p: "Direkt unter dem Suchfeld stehen zwei Schaltflächen, und beide arbeiten mit **der Gruppe, die Sie gerade ansehen**:" },
        {
          ul: [
            "**„Export to Excel (CSV)“** lädt die Liste dieser Gruppe herunter. Mehr zur Datei steht in der Anleitung zum [Export von Umsatz und Kundenlisten nach Excel](lesson:xuat-excel).",
            "**„Email this group“** schickt genau dieser Gruppe ein Angebot. Wie Sie die Nachricht schreiben, zeigt die Anleitung zu [Werbe-E-Mails](lesson:email-marketing).",
          ],
        },
        { img: { src: shot("email-this-group-button"), alt: "Die golden umrandete Schaltfläche zum Anschreiben der Gruppe unter der Export-Schaltfläche und über der Kundenliste", caption: "Erst die Gruppe wählen, dann „Email this group“ drücken." } },
        { p: "Ein Angebot zum Wiederkommen passt nur zu Menschen, die weggeblieben sind. Geht es an die ganze Kartei, bekommt es auch die Kundin, die letzte Woche da war, und sie fragt sich vielleicht, warum sie den vollen Preis bezahlt hat. Wählen Sie also die Gruppe, bevor Sie drücken. Einen dauerhaften Grund zum Wiederkommen gibt die [Treuekarte](lesson:the-tich-diem)." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen mit der Kundenkartei",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Eine Kundin ruft an, und Sie wissen nicht mehr, was sie zuletzt hatte", "Namen oder Nummer ins Suchfeld tippen, das Profil öffnen und „Favourite service“ und „Booking history“ ansehen"],
              ["Eine neue Mitarbeiterin bekommt gleich eine Stammkundin", "Vorher im Profil die „Private note“ und „Usual staff“ lesen"],
              ["Sie möchten ein Angebot schicken, aber nicht die Falschen erreichen", "Erst die passende Gruppe antippen, die Liste prüfen, dann „Email this group“ drücken"],
              ["In der Kartei stehen erst wenige Kunden", "Sie füllt sich mit den Buchungen. Tragen Sie die Termine des Salons ins System ein, dann wächst die Kartei von selbst"],
            ],
          },
        },
        { p: "Die Kundenkartei ersetzt nicht, Gesichter wiederzuerkennen und nachzufragen, wie es der Kundin geht. Sie sorgt dafür, dass sich der ganze Salon an dieselben Dinge erinnert, und das Wissen bleibt, wenn eine Mitarbeiterin geht oder die Inhaberin nicht mehr selbst am Empfang steht." },
      ],
    },
  ],
  howTo: {
    title: "Digitale Kundenkartei nutzen: die Schritte",
    id: "kundenkartei-schritte",
    after: "kennzahlen",
    lead: "Die sieben Schritte gehen die Kundenseite von oben nach unten durch und führen dann in das Profil einer einzelnen Kundin.",
    steps: [
      {
        name: "„Kunden“ öffnen",
        text: "Tippen Sie im Unternehmens-Dashboard im Menü auf „Kunden“. Es öffnet sich die Seite „Your salon's customer book“ mit den Kennzahlen oben: Kunden, Neukunden der letzten 30 Tage, Wiederkehrrate und Umsatz pro Kunde.",
        image: { src: shot("open-customers-your-salons-customer-book"), alt: "Englisches Menü des Unternehmens-Dashboards mit dem golden umrandeten Punkt für Kunden, darunter der Titel der Kundenkartei und die ersten Zahlenkacheln" },
      },
      {
        name: "Nach Gruppe filtern oder eine Kundin suchen",
        text: "Tippen Sie auf eine der Gruppen „All“, „VIP“, „Regulars“, „New“, „Booked ahead“ oder „Haven't been back“, um die Liste zu filtern. Für eine bestimmte Person tippen Sie Name, E-Mail oder Telefonnummer ins Suchfeld.",
        image: { src: shot("filter-customers-by-group-all-vip-regulars"), alt: "Die golden umrandeten Gruppenschaltflächen für alle Kunden, VIP und Stammkunden, die erste ausgewählt mit der Zahl 4, darunter Suchfeld und Kundenliste" },
      },
      {
        name: "Die angezeigte Gruppe exportieren oder anschreiben",
        text: "„Export to Excel (CSV)“ lädt die Liste der Gruppe auf dem Bildschirm herunter. „Email this group“ nutzen Sie, wenn diese Gruppe ein Angebot bekommen soll. Beide Schaltflächen folgen der gewählten Gruppe, also zuerst filtern.",
      },
      {
        name: "Eine Kundin antippen, um das Profil zu öffnen",
        text: "Tippen Sie in der Liste auf die Zeile einer Kundin. Schon die Zeile zeigt Namen, Telefonnummer oder E-Mail, Zahl der Besuche und Umsatz. Das vollständige Profil öffnet sich mit dem Tipp.",
        image: { src: shot("tap-a-customer-to-open-profile"), alt: "Kundenliste mit der golden umrandeten Zeile von Anna Müller, bei jeder Person Telefonnummer, Zahl der Besuche und ausgegebener Betrag" },
      },
      {
        name: "Die Zahlen im Profil lesen",
        text: "Das Profil beginnt mit Namen und Telefonnummer, danach folgen Kacheln wie „Completed visits“ und „Total spent“. Darunter stehen „Favourite service“ und „Usual staff“. Lesen Sie das vor dem Termin, dann wissen Sie, was die Kundin meist bucht und bei wem.",
        image: { src: shot("customer-profile-completed-visits-total-spent"), alt: "Profil von Anna Müller mit golden umrandeten Kacheln für abgeschlossene Besuche, Gesamtumsatz, Durchschnitt pro Besuch und Absagen, darunter Lieblingsleistung und übliche Mitarbeiterin" },
      },
      {
        name: "Eine „Private note“ schreiben",
        text: "Scrollen Sie zur „Private note“ und tragen Sie ein, was sich der ganze Salon über diese Kundin merken soll, etwa eine Allergie oder eine Lieblingsfarbe. Die Notiz sieht nur der Salon, nie die Kundin selbst.",
        image: { src: shot("private-note-only-your-salon-sees"), alt: "Das golden umrandete hellgelbe Notizfeld im Profil einer Kundin mit Beispieltext zu Acetonallergie und Nude-Tönen, darunter die Terminhistorie" },
      },
      {
        name: "Die „Booking history“ prüfen",
        text: "Ganz unten im Profil steht die „Booking history“. Jede Buchung zeigt Leistung, Datum, Mitarbeiterin und Betrag. Möchte eine Kundin genau das, was sie beim letzten Mal hatte, finden Sie die Antwort hier.",
        image: { src: shot("customer-booking-history"), alt: "Der golden umrandete Bereich mit der Terminhistorie im Profil einer Kundin, darin eine abgeschlossene Buchung für Classic-Wimpern über 80,00 Euro bei Sofia" },
      },
    ],
  },
  faq: [
    {
      q: "Muss ich meine Kundenliste in die Kundenkartei eintippen?",
      a: "Nein. Die Kundenkartei von VaraaAi entsteht aus den Buchungen des Salons. Jede Person, die im Salon einen Termin gebucht hat, erscheint dort ohne manuelle Eingabe.",
    },
    {
      q: "Können Kunden die Notizen sehen, die der Salon über sie schreibt?",
      a: "Nein. Die „Private note“ im Kundenprofil sieht nur der Salon, nie die Kundin oder der Kunde. Sie ist für Allergien, Vorlieben und Buchungsgewohnheiten gedacht.",
    },
    {
      q: "Wie finde ich Kunden, die lange nicht mehr im Salon waren?",
      a: "Tippen Sie auf der Kundenseite auf die Gruppe „Haven't been back“. Die Liste zeigt dann nur Kunden, die weggeblieben sind. Mit „Email this group“ schicken Sie ihnen ein Angebot, das sie wieder einlädt.",
    },
    {
      q: "Welche Kundengruppen hat die Kundenkartei?",
      a: "Es gibt sechs: „All“, „VIP“, „Regulars“, „New“, „Booked ahead“ und „Haven't been back“, also alle Kunden, VIPs, Stammkunden, Neukunden, Kunden mit kommendem Termin und Kunden, die nicht wiederkamen. Ein Tipp auf die Gruppe filtert die Liste.",
    },
    {
      q: "Was zeigt das Profil einer Kundin?",
      a: "Abgeschlossene Besuche, den Gesamtumsatz, die Lieblingsleistung und die Mitarbeiterin, bei der sie meist ist. Darunter stehen die interne Notiz des Salons und die Terminhistorie der Kundin.",
    },
    {
      q: "Wie lade ich die Kundenliste meines Salons herunter?",
      a: "Wählen Sie die gewünschte Gruppe und drücken Sie „Export to Excel (CSV)“. Die Datei enthält genau die Gruppe, die Sie gerade ansehen. Für die vollständige Liste wählen Sie vorher „All“.",
    },
  ],
  related: ["xuat-excel", "lich-hen", "email-marketing", "the-tich-diem"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/khach-dan-khach/${name}.webp`;
const shot = (name: string) => `/wiki/khach-dan-khach/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "empfehlungsprogramm-salon-kunden-werben-kunden",
  lesson: "khach-dan-khach",
  category: "marketing",
  title: "Empfehlungsprogramm für den Salon: Stammkundinnen teilen einen Einladungslink, die Freundin kommt, es gibt 2 Tickets",
  metaTitle: "Empfehlungsprogramm Salon: Einladungslink und 2 Tickets",
  metaDescription:
    "So funktioniert ein Empfehlungsprogramm im Salon bei VaraaAi: der Einladungslink auf jeder Treuekarte, 60 Tage zum Buchen und 2 Tickets beim ersten Besuch.",
  keyword: "Empfehlungsprogramm Salon",
  keywords: [
    "Kunden werben Kunden Salon",
    "Neukunden gewinnen Nagelstudio",
    "Einladungslink für Freundinnen",
    "Kundinnen für Empfehlungen belohnen",
    "Mundpropaganda Kosmetikstudio",
    "Empfehlungsprämie Friseur",
    "Freundin werben und belohnt werden",
  ],
  excerpt: "Jede Treuekarte hat schon ihren eigenen Einladungslink. Bucht eine Freundin darüber und kommt zum ersten Mal, bekommt die Empfehlende automatisch 2 Tickets, ohne zusätzliche Einrichtung.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("hai-nguoi-ban-om-chao-nhau-trong-salon"),
    alt: "Zwei Frauen umarmen sich herzlich in einem hellen Salon, dahinter sitzen zwei Kundinnen mit Kaffeetassen auf lila Stühlen",
  },
  takeaways: [
    "Jede Treuekarte einer Kundin **hat schon einen eigenen Einladungslink**. Einzurichten gibt es nichts.",
    "Die Kundin öffnet die Karte, scrollt zu „Invite a friend“ und drückt „Copy my invite link“ oder die Schaltfläche zum Teilen.",
    "Der Link wird **60 Tage lang gemerkt**; eine Freundin, die etwas später bucht, zählt also noch.",
    "Die Empfehlende bekommt **2 Tickets**, wenn die Freundin tatsächlich zum ersten Mal kommt, nicht schon beim Verschicken des Links.",
    "Es zählen nur neue Kundinnen bei ihrem ersten Besuch, und niemand kann sich selbst einladen.",
  ],
  intro: [
    "Ein Empfehlungsprogramm für den Salon beantwortet eine Frage, die sich jede Inhaberin schon gestellt hat: Was ist die wirksamste Werbung, die fast nichts kostet? Die Antwort sind Stammkundinnen, die Sie Freundinnen empfehlen. Was meist fehlt, ist ein einfacher Weg dafür und ein Dankeschön, wenn sie es tun.",
    "Diese Anleitung folgt der Lektion „Referrals: regulars bring new customers“ der VaraaAi Academy. Sie sehen, wo der Einladungslink liegt, was die Freundin beim Öffnen sieht, wann die Bonus-Tickets gutgeschrieben werden und wie Sie Kundinnen darauf ansprechen, damit das Programm wirklich läuft.",
  ],
  sections: [
    {
      id: "warum-empfehlungen",
      title: "Warum Empfehlungen von Stammkundinnen der lohnendste Kanal sind",
      blocks: [
        { p: "Nägel, Haare und Wimpern werden am eigenen Körper gemacht, deshalb wiegt das Wort einer Freundin mehr als jede Anzeige. Eine Freundin, die sagt, dort arbeiten sie wirklich sorgfältig, hat die größte Sorge einer neuen Kundin schon beantwortet." },
        { p: "Das Empfehlungsprogramm von VaraaAi passt aus zwei Gründen zu einem kleinen Salon:" },
        {
          ul: [
            "**Sie belohnen nur echte Kundinnen.** Die Bonus-Tickets kommen erst hinzu, wenn die Freundin da war. Keine neue Kundin, keine Kosten für den Salon.",
            "**Niemand muss von Hand mitzählen.** Das System weiß über den Link, wer wen eingeladen hat, schreibt die Tickets gut und benachrichtigt die Empfehlende selbst per E-Mail.",
          ],
        },
        { p: "Die Belohnung sind Tickets auf derselben Treuekarte. Empfehlungen sind also ein Zweig Ihres bestehenden Kundenbindungsprogramms und kein eigenes System, das Sie verwalten müssen." },
        { note: "Die Bildschirmfotos zeigen die englische Version. Treuekarte und Einladungsseite erscheinen auch in der deutschen Ansicht noch auf Englisch; deshalb stehen die Beschriftungen hier auf Englisch, so wie Ihre Kundinnen sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "was-sie-brauchen",
      title: "Was Sie zum Start brauchen: Treuekarten eingeschaltet und aktiviert",
      blocks: [
        { p: "Für die Empfehlungen selbst gibt es nichts einzurichten. Sie brauchen zwei Dinge, die Sie vielleicht schon haben:" },
        {
          ol: [
            "Das Treuekarten-Programm im Salon-Dashboard ist eingeschaltet.",
            "Für die Kundin ist eine Karte aktiviert.",
          ],
        },
        { p: "Ist beides erledigt, steckt der Einladungslink schon in der Karte jeder Kundin. Wie Sie das Programm einrichten und Karten aktivieren, zeigt Schritt für Schritt die Anleitung zum [Kundenbindungsprogramm für den Salon](lesson:the-tich-diem)." },
        { note: "Je mehr Kundinnen eine Karte haben, desto mehr Menschen tragen einen Einladungslink mit sich. Die erste Aufgabe ist also, Karten für Ihre treuesten Stammkundinnen zu aktivieren, die gern gut über Sie sprechen.", kind: "tip", title: "Mit den besten Stammkundinnen beginnen" },
      ],
    },
    {
      id: "regeln-der-praemie",
      title: "Kundinnen für Empfehlungen belohnen: 2 Tickets, 60 Tage und wer zählt",
      blocks: [
        { p: "Kundinnen werden nach den Regeln fragen, und das ganze Team sollte gleich antworten. Alles passt in diese Tabelle:" },
        {
          table: {
            head: ["Frage", "Regel"],
            rows: [
              ["Was bekommt die Empfehlende?", "2 Tickets, automatisch auf ihrer Treuekarte gutgeschrieben"],
              ["Wann kommen die Tickets hinzu?", "Wenn die Freundin tatsächlich zum ersten Mal im Salon war. Nicht beim Verschicken und nicht beim Öffnen des Links"],
              ["Wie lange hat die Freundin zum Buchen Zeit?", "Der Link wird 60 Tage lang gemerkt, etwas späteres Buchen zählt also noch"],
              ["Wer gilt als geworbene Kundin?", "Nur neue Kundinnen bei ihrem ersten Besuch"],
              ["Können Kundinnen sich selbst einladen?", "Nein"],
              ["Wie erfährt die Empfehlende davon?", "Das System schickt ihr eine E-Mail mit der guten Nachricht, sobald die Tickets gutgeschrieben sind"],
            ],
          },
        },
        { p: "Ob zwei Tickets viel sind, hängt von Ihrem Programm ab. Gibt es Ihren Rabatt zum Beispiel nach 5 Besuchen, bringt eine erfolgreiche Empfehlung die Kundin fast bis zur Hälfte. Das ist ein Dankeschön, das groß genug ist, damit sich das Teilen des Links lohnt." },
      ],
    },
    {
      id: "was-die-freundin-sieht",
      title: "Der Einladungslink: was die Freundin beim Öffnen sieht",
      blocks: [
        { p: "Die Freundin landet nicht auf einer kalten Registrierungsseite. Der Link öffnet eine Einladung mit dem Namen Ihrer Stammkundin, Namen und Adresse des Salons und einer Zeile, die erklärt, dass der Salon beim Buchen über diesen Link erfährt, wer sie geschickt hat." },
        { img: { src: shot("invitation-page-with-referrer-name"), alt: "Die englische Einladungsseite, auf der Nam zu Lumi Beauty Paris einlädt, mit golden umrandeter Adresse und Nachricht von Nam über der goldenen Schaltfläche zum Buchen", caption: "Die Einladung trägt den Namen der Empfehlenden; die Freundin weiß sofort, wer sie geschickt hat und wo der Salon liegt." } },
        { p: "Direkt unter der Schaltfläche „Book now“ stehen die beliebten Leistungen des Salons, jeweils mit Dauer und Preis. Die Freundin sieht, was der Salon macht und was es kostet, bevor sie sich entscheidet." },
        { img: { src: shot("popular-services-on-invitation-page"), alt: "Die Liste beliebter Leistungen auf der Einladungsseite mit Gel-Maniküre, Gel-Pediküre, Classic-Wimpern sowie Wimpernlifting mit Färben, jeweils mit Minuten und Preis in Euro", caption: "Die beliebten Leistungen kommen aus der Leistungsliste des Salons." } },
        { p: "Die Einladung nutzt Namen, Adresse und Leistungen, die Sie für Ihren Salon eingetragen haben. Eine klare Liste mit richtigen Preisen, wie in der Anleitung zu den [Leistungen des Salons](lesson:dich-vu), und ein [Salonprofil](lesson:ho-so-salon) mit guten Fotos machen die Einladung Ihrer Stammkundin deutlich überzeugender." },
      ],
    },
    {
      id: "am-tresen-ansprechen",
      title: "Mundpropaganda für Kosmetik- und Nagelstudio: wann Sie es ansprechen und was Sie sagen",
      blocks: [
        { p: "Dass der Einladungslink da ist, heißt nicht, dass Kundinnen davon wissen. Die meisten öffnen ihre Karte nur, um den QR-Code zum Scannen zu zeigen, und haben vielleicht nie weiter nach unten gescrollt. Die Aufgabe des Salons ist, es ihnen einmal zu zeigen." },
        { p: "Die Lektion rät, es am Tresen direkt nach der Behandlung anzusprechen, wenn die Kundin am zufriedensten ist. Dann bewundert sie im Spiegel ihre neuen Nägel oder Haare, und eine Freundin, die den Salon ausprobieren sollte, fällt ihr am leichtesten ein." },
        {
          ul: [
            "**Persönlich zeigen.** Wenn Sie die Karte für ein Ticket scannen, bitten Sie die Kundin, zu „Invite a friend“ zu scrollen und „Copy my invite link“ auszuprobieren.",
            "**Die Prämie nennen.** Ein kurzer Satz genügt, etwa: „Schicken Sie den Link einer Freundin. Wenn sie zum ersten Mal kommt, bekommt Ihre Karte zwei Tickets dazu.“",
            "**Ein kleines Schild am Tresen** mit dem Hinweis, dass es für eine geworbene Freundin 2 Tickets gibt, damit Kundinnen es lesen können, auch wenn das Team gerade beschäftigt ist.",
          ],
        },
        { p: "Schicken Sie Kundinnen gern auch die Anleitung zur [Treuekarte im Salon](lesson:the-thanh-vien), die für ihre Seite geschrieben ist und den Teil über das Einladen von Freundinnen enthält." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Empfehlungsprogramm",
      blocks: [
        {
          table: {
            head: ["Situation", "Erklärung"],
            rows: [
              ["Die Kundin hat den Link geschickt, aber keine neuen Tickets", "Tickets kommen erst hinzu, wenn die Freundin tatsächlich zum ersten Mal da war, nicht beim Verschicken"],
              ["Die Freundin hat den Link letzten Monat geöffnet und bucht erst jetzt", "Der Link wird 60 Tage gemerkt. Eine Buchung in dieser Zeit zählt noch"],
              ["Die Kundin hat jemanden geworben, der schon Kundin war", "Das zählt nicht. Nur neue Kundinnen bei ihrem ersten Besuch zählen"],
              ["Die Kundin findet ihren Einladungslink nicht", "Sie öffnet ihre Treuekarte und scrollt nach unten zu „Invite a friend“"],
              ["Die Kundin hat noch keine Karte", "Zuerst eine Karte aktivieren. Der Einladungslink steckt in der Karte"],
            ],
          },
        },
        { p: "Aktivieren Sie auch für eine geworbene Kundin gleich beim ersten Besuch eine Karte. Sie hat gerade gesehen, wie ihre Freundin belohnt wurde, versteht das Programm schneller als alle anderen und wird vielleicht Ihre nächste Empfehlerin. Einen weiteren Weg zu neuen Kundinnen über Menschen, die sie kennen, zeigt die Anleitung zum [Verkauf von Salon-Gutscheinen](lesson:the-qua-tang-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Empfehlungsprogramm im Salon durchführen: die Schritte",
    id: "empfehlung-schritte",
    after: "was-sie-brauchen",
    lead: "Die fünf Schritte begleiten eine Einladung, von der Karte Ihrer Stammkundin bis zu dem Moment, in dem die Bonus-Tickets gutgeschrieben werden.",
    steps: [
      {
        name: "Treuekarten einschalten und für die Kundin eine Karte aktivieren",
        text: "Richten Sie im Salon-Dashboard das Treuekarten-Programm ein und aktivieren Sie eine Karte für die Kundin. Eine zusätzliche Funktion müssen Sie nicht einschalten: Der Einladungslink liegt schon auf jeder Kundenkarte.",
        image: { src: shot("customer-card-in-cardholders-list"), alt: "Die Liste der Karteninhaber im Dashboard mit der Karte von Nam, 2 von 5 Tickets, 2 Scans und 0 Prämien, darunter der Bereich zum Aktivieren einer Karte" },
      },
      {
        name: "Der Kundin den Bereich „Invite a friend“ zeigen",
        text: "Bitten Sie die Kundin, ihre Karte zu öffnen und nach unten zu „Invite a friend“ zu scrollen. Der Bereich sagt es klar: Bucht eine Freundin über den Link und kommt zum ersten Mal, bekommt die Kundin automatisch 2 Tickets.",
        image: { src: shot("invite-a-friend-section-on-card"), alt: "Der golden umrandete Bereich zum Einladen einer Freundin auf der Kundenkarte mit einem Hinweis auf 2 Tickets, der goldenen Schaltfläche zum Kopieren des Einladungslinks und einer runden Teilen-Schaltfläche" },
      },
      {
        name: "Die Kundin drückt „Copy my invite link“ oder Teilen",
        text: "Die Kundin drückt „Copy my invite link“, um den Link einzufügen, wo sie möchte, oder die Schaltfläche zum Teilen, um ihn per Nachricht oder in Social Media zu schicken. Jede Kundin hat ihren eigenen Link, deshalb weiß das System, wer empfohlen hat.",
        image: { src: shot("share-button-invite-link"), alt: "Die golden umrandete runde Teilen-Schaltfläche neben der Schaltfläche zum Kopieren des Einladungslinks im Bereich zum Einladen einer Freundin" },
      },
      {
        name: "Die Freundin öffnet den Link und drückt „Book now“",
        text: "Die Freundin öffnet den Link und sieht eine Einladung mit dem Namen Ihrer Stammkundin und den beliebten Leistungen des Salons. Sie drückt „Book now“ und wählt Leistung und Uhrzeit. Der Link wird 60 Tage gemerkt, etwas späteres Buchen zählt also noch.",
        image: { src: shot("friend-presses-book-now"), alt: "Die Einladung zu Lumi Beauty Paris mit der golden umrandeten goldenen Schaltfläche zum Buchen unter der Nachricht von Nam an die Freundin" },
      },
      {
        name: "Die Freundin kommt, die Empfehlende bekommt 2 Tickets",
        text: "Kommt die Freundin zum ersten Mal in den Salon, schreibt das System der Empfehlenden 2 Tickets gut und schickt ihr eine E-Mail mit der Nachricht. Sie müssen nichts drücken. Ein persönliches Dankeschön beim nächsten Besuch Ihrer Stammkundin macht Lust auf die nächste Empfehlung.",
      },
    ],
  },
  faq: [
    {
      q: "Braucht ein Empfehlungsprogramm für den Salon bei VaraaAi eine eigene Einrichtung?",
      a: "Nein. Sie brauchen nur das eingeschaltete Treuekarten-Programm und eine aktivierte Karte für die Kundin. Der Einladungslink steckt schon in der Karte jeder Kundin.",
    },
    {
      q: "Was bekommt die Empfehlende, wenn eine Freundin in den Salon kommt?",
      a: "Sie bekommt 2 Tickets auf ihre Treuekarte. Das System schreibt sie automatisch gut und benachrichtigt die Empfehlende per E-Mail.",
    },
    {
      q: "Wann werden die Bonus-Tickets gutgeschrieben?",
      a: "Wenn die Freundin tatsächlich zum ersten Mal im Salon war. Nicht beim Verschicken und nicht beim Öffnen des Links; der Salon gibt also nur etwas, wenn wirklich eine neue Kundin kommt.",
    },
    {
      q: "Wie lange gilt ein Einladungslink?",
      a: "Der Link wird 60 Tage lang gemerkt. Bucht eine Freundin später, aber innerhalb dieser 60 Tage, zählt es noch für die Empfehlende.",
    },
    {
      q: "Kann sich eine Kundin selbst einladen, um Tickets zu sammeln?",
      a: "Nein. Es zählen nur neue Kundinnen bei ihrem ersten Besuch, und niemand kann sich selbst einladen.",
    },
    {
      q: "Wo findet eine Kundin ihren Einladungslink?",
      a: "Sie öffnet ihre Treuekarte, scrollt nach unten zu „Invite a friend“ und drückt „Copy my invite link“ oder die Schaltfläche zum Teilen, um den Link an Freundinnen zu schicken.",
    },
  ],
  related: ["the-tich-diem", "the-khach-quen", "the-qua-tang-salon", "the-thanh-vien"],
};

export default article;

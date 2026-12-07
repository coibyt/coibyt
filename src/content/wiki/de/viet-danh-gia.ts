import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/viet-danh-gia/${name}.webp`;
const shot = (name: string) => `/wiki/viet-danh-gia/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-bewerten-bewertung-schreiben",
  lesson: "viet-danh-gia",
  category: "booking",
  title: "Salon bewerten nach der Behandlung: Sterne vergeben und ein paar ehrliche Worte bei VaraaAi schreiben",
  metaTitle: "Salon bewerten nach dem Besuch: so geht es bei VaraaAi",
  metaDescription:
    "Salon bei VaraaAi bewerten: aus der Einladungs-E-Mail oder „Meine Buchungen“ öffnen, 1 bis 5 Sterne geben, kurz schreiben, abschicken. Was hineingehört.",
  keyword: "Salon bewerten",
  keywords: [
    "Nagelstudio bewerten",
    "Friseur Bewertung schreiben",
    "Bewertung Kosmetikstudio",
    "Spa bewerten",
    "Bewertung nach der Behandlung",
    "sind VaraaAi Bewertungen echt",
  ],
  excerpt: "Über die Einladungs-E-Mail oder „Meine Buchungen“ Sterne vergeben und ein paar Worte zum Besuch schreiben. Das dauert etwa eine halbe Minute.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-noi-mi-lam-cho-khach-truoc-khi-khach-viet-danh-gia"),
    alt: "Eine Wimpernstylistin in cremefarbener Kleidung setzt einer Kundin auf der Behandlungsliege in einem eleganten Salon mit Ringlicht eine Wimpernverlängerung",
  },
  takeaways: [
    "Es gibt zwei Wege: die Schaltfläche in der **Einladungs-E-Mail zur Bewertung** oder „Bewertung abgeben“ bei Ihrer Buchung unter „Meine Buchungen“.",
    "Unter „Qualität der Dienstleistung“ wählen Sie **1 bis 5 Sterne**, schreiben ein paar Zeilen und drücken „Bewertung abschicken“.",
    "Das Ganze dauert etwa **eine halbe Minute**.",
    "Nur wer bei einem Salon **gebucht** hat, kann diesen Salon bewerten.",
    "Ihre Bewertung erscheint auf der Salonseite, sobald der Salon sie gelesen und veröffentlicht hat.",
  ],
  intro: [
    "Einen Salon bewerten, kurz und brauchbar, ist eine kleine Sache, von der beide Seiten etwas haben: Der Salon erfährt, was gut läuft und was er verbessern kann, und wer nach Ihnen kommt, kann besser wählen. Bei VaraaAi dauert das nach jedem Termin etwa eine halbe Minute.",
    "Diese Anleitung folgt der Lektion „Leave a review after your visit“ der VaraaAi Academy. Sie erfahren, wo Sie das Bewertungsfenster öffnen, wie Sie Sterne vergeben und abschicken, was Sie schreiben können und wann Ihre Bewertung auf der Salonseite erscheint.",
  ],
  sections: [
    {
      id: "warum-bewerten",
      title: "Warum sich eine Bewertung nach der Behandlung lohnt",
      blocks: [
        { p: "Fachkräfte im Salon bekommen selten ehrliche Rückmeldungen. Wer zufrieden ist, bedankt sich und geht; wer unzufrieden ist, kommt einfach nicht wieder. Ein paar Zeilen in einer Bewertung sind für einen Salon der einfachste Weg zu erfahren, was funktioniert und was angepasst werden sollte." },
        { p: "Wer einen Salon sucht, liest zuerst die Bewertungen. Die Suchergebnisse von VaraaAi zeigen die Bewertung jedes Salons, und jede Salonseite hat ihren eigenen Bereich **Bewertungen**. Was Sie heute schreiben, hilft nächste Woche einer anderen Person bei der Entscheidung." },
        { note: "Bei VaraaAi können nur Kundinnen und Kunden einen Salon bewerten, die dort gebucht haben. Wer nie gebucht hat, kann es nicht. Deshalb stammen die Bewertungen auf einer Salonseite alle von echten Kundinnen und Kunden.", kind: "info", title: "Wer bewerten kann" },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi. Die deutschen Seiten sind genauso aufgebaut, und das Bewertungsfenster erscheint dort auf Deutsch; die Beschriftungen in dieser Anleitung sind die der deutschen Ansicht.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "was-schreiben",
      title: "Was in eine Salonbewertung gehört",
      blocks: [
        { p: "Das Textfeld braucht nur ein paar Sätze. Im Video der Lektion schreibt die Kundin, dass die Arbeit schön und sorgfältig war, das Team freundlich und sie auf jeden Fall wiederkommt. So eine kurze Bewertung genügt. Soll Ihre Bewertung anderen mehr helfen, fügen Sie ein oder zwei konkrete Details hinzu." },
        {
          table: {
            head: ["Erwähnenswert", "Warum es hilft"],
            rows: [
              ["Die Leistung, die Sie hatten", "Leser wissen, ob Sie Gellack, Wimpernverlängerung oder einen Haarschnitt meinen"],
              ["Können und Sorgfalt", "Das ist neuen Kundinnen am wichtigsten und auf Fotos schwer zu beurteilen"],
              ["Umgang und Beratung", "Zeigt, ob der Salon zuhört und verständlich erklärt"],
              ["Pünktlich oder Wartezeit", "Hilft Menschen mit vollem Kalender beim Planen"],
              ["Was Ihnen nicht gefallen hat, konkret benannt", "Der Salon weiß genau, was er ändern sollte, und Leser sehen eine faire Bewertung"],
            ],
          },
        },
        { note: "Sterne und Text sollten zusammenpassen. Fünf Sterne mit einem Text voller Beschwerden oder ein Stern ganz ohne Begründung machen eine Bewertung wenig glaubwürdig. Bewerten Sie die Qualität so, wie Sie sie ehrlich empfunden haben, und sagen Sie in ein paar Sätzen, warum.", kind: "tip", title: "Sterne und Worte im Einklang" },
        { p: "War etwas nicht in Ordnung, lohnt sich die Bewertung trotzdem, ruhig und bei den Tatsachen bleibend. Bei Dingen, die der Salon schnell beheben kann, etwa einem Nagel, der früh abhebt, können Sie dem Salon auch zuerst [eine Nachricht schreiben](lesson:chat-voi-salon), damit er die Chance hat, es zu richten." },
      ],
    },
    {
      id: "nach-dem-abschicken",
      title: "Nach dem Abschicken: wann die Bewertung auf der Salonseite erscheint",
      blocks: [
        { img: { src: shot("thanks-for-your-review"), alt: "Englisches Fenster mit Dank für die Bewertung, fünf orangefarbenen Sternen und einer schwarzen OK-Schaltfläche über der Buchungsliste", caption: "„Danke für deine Bewertung!“ bestätigt, dass die Bewertung abgeschickt ist." } },
        { p: "Eine Bewertung ist nicht in dem Moment online, in dem Sie abschicken. Der Salon liest sie zuerst und veröffentlicht sie dann auf seiner Seite. Danach stehen die Bewertung und die Zahl der Bewertungen direkt unter dem Namen des Salons, wo jede Besucherin der Seite sie sieht." },
        { img: { src: shot("rating-shown-on-salon-page"), alt: "Englische Seite des Salons Lumi Beauty Paris bei VaraaAi mit der golden hervorgehobenen Bewertung 5,0 und der Zahl der Bewertungen direkt unter dem Salonnamen", caption: "Die Bewertung steht direkt unter dem Namen des Salons." } },
        { p: "Sehen Sie Ihre Bewertung noch nicht auf der Seite, wartet sie noch darauf, dass der Salon sie liest und veröffentlicht. Sie müssen sie nicht noch einmal schicken." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Bewerten",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Die Einladungs-E-Mail ist nicht gekommen", "Nicht darauf warten. Anmelden, „Meine Buchungen“ öffnen, die Buchung suchen und „Bewertung abgeben“ drücken"],
              ["Sie möchten einen Salon bewerten, bei dem Sie nie über VaraaAi gebucht haben", "Das geht nicht. Nur wer bei diesem Salon gebucht hat, kann ihn bewerten"],
              ["Sie wissen nicht, was Sie schreiben sollen", "Erst die Sterne vergeben, dann zwei Sätze: welche Leistung Sie hatten und woran Sie sich beim Besuch am meisten erinnern"],
              ["Abgeschickt, aber nicht auf der Salonseite", "Bewertungen erscheinen, sobald der Salon sie gelesen und veröffentlicht hat"],
            ],
          },
        },
      ],
    },
    {
      id: "bewertungen-lesen",
      title: "Mit den Bewertungen anderer einen Salon auswählen",
      blocks: [
        { p: "Die Bewertungen anderer nützen auch Ihnen. Wenn Sie [einen Salon suchen](/search), schauen Sie auf die Bewertung in den Ergebnissen, öffnen dann die Salonseite und lesen die Bewertungen, bevor Sie [einen Beauty-Termin online buchen](lesson:dat-lich-online). Ein Salon mit mehreren konkreten Kommentaren zu genau der Leistung, die Sie möchten, sagt mehr als eine Zahl allein." },
        { p: "Nach dem Termin führt alles zurück zu [Meine Buchungen](lesson:lich-hen-cua-toi): Dort sehen Sie Ihre vergangenen Buchungen und drücken gleich „Bewertung abgeben“." },
        { note: "Salons lesen Bewertungen, veröffentlichen sie auf ihrer Seite und antworten Kundinnen und Kunden im Dashboard. Mehr dazu in der Lektion [Bewertungen und Google](lesson:danh-gia-google).", kind: "info", title: "Sie führen einen Salon?" },
      ],
    },
  ],
  howTo: {
    title: "Salon bei VaraaAi bewerten: die Schritte",
    id: "bewertung-schritte",
    after: "warum-bewerten",
    lead: "Fünf kurze Schritte, die Sie gleich nach dem Salonbesuch auf dem Handy erledigen können.",
    steps: [
      {
        name: "Buchung über die E-Mail oder „Meine Buchungen“ öffnen",
        text: "Nach jedem Termin schickt Ihnen VaraaAi eine E-Mail mit der Einladung zur Bewertung; drücken Sie die Schaltfläche in dieser E-Mail. Oder melden Sie sich an, tippen Sie oben auf Ihren Namen und wählen Sie selbst „Meine Buchungen“.",
        image: { src: shot("open-my-bookings"), alt: "Englische Ansicht der Buchungsseite auf einem Tablet mit golden hervorgehobener Überschrift und Buchungskarten darunter" },
      },
      {
        name: "Bei der Buchung „Bewertung abgeben“ drücken",
        text: "Suchen Sie die Buchung des Besuchs, den Sie bewerten möchten, und drücken Sie dort „Bewertung abgeben“. Es öffnet sich ein kleines Fenster mit der Überschrift „Bewerte deine Erfahrung“.",
        image: { src: shot("press-leave-a-review-on-booking"), alt: "Englische Buchungskarte für eine Entspannungsmassage in der Buchungsliste mit golden hervorgehobener Schaltfläche für eine Bewertung" },
      },
      {
        name: "Unter „Qualität der Dienstleistung“ die Sterne wählen",
        text: "Tippen Sie in der Zeile „Qualität der Dienstleistung“ auf den Stern, der Ihrer Bewertung entspricht, von 1 bis 5.",
        image: { src: shot("choose-stars-service-quality"), alt: "Englisches Bewertungsfenster mit der golden hervorgehobenen Reihe aus fünf Sternen unter der Zeile zur Qualität der Leistung" },
      },
      {
        name: "Ein paar Zeilen schreiben",
        text: "Tippen Sie unter den Sternen in das Feld „Teile deine Erfahrung mit...“ und schreiben Sie ein paar Zeilen zum Besuch: was gemacht wurde und was Ihnen gefallen hat oder nicht. Lang muss es nicht sein; konkret genügt.",
        image: { src: shot("write-share-your-experience"), alt: "Bewertungsfenster bei VaraaAi mit golden hervorgehobenem Textfeld, darin zwei Sätze, die sorgfältige Arbeit und ein freundliches Team loben" },
      },
      {
        name: "„Bewertung abschicken“ drücken und die Dankesnachricht prüfen",
        text: "Lesen Sie Sterne und Text noch einmal und drücken Sie unten im Fenster „Bewertung abschicken“. Der Bildschirm zeigt „Danke für deine Bewertung!“ mit Ihren Sternen; mit „OK“ schließen Sie das Fenster. Danach liest der Salon Ihre Bewertung und veröffentlicht sie auf seiner Seite.",
        image: { src: shot("press-submit-review"), alt: "Englisches Bewertungsfenster mit fünf Sternen und ausgefülltem Kommentar, die schwarze Schaltfläche zum Abschicken golden hervorgehoben" },
      },
    ],
  },
  faq: [
    {
      q: "Wer kann einen Salon bei VaraaAi bewerten?",
      a: "Nur Kundinnen und Kunden, die bei diesem Salon gebucht haben. Wer nie gebucht hat, kann keine Bewertung schreiben; deshalb stammen die Bewertungen bei VaraaAi von echten Kundinnen und Kunden.",
    },
    {
      q: "Wo schreibe ich eine Bewertung für einen Salon?",
      a: "Es gibt zwei Wege. Drücken Sie die Schaltfläche in der Einladungs-E-Mail, die VaraaAi nach dem Termin schickt, oder öffnen Sie „Meine Buchungen“, suchen Sie die Buchung und drücken Sie „Bewertung abgeben“.",
    },
    {
      q: "Wie lange dauert eine Bewertung?",
      a: "Etwa eine halbe Minute. Sie wählen unter „Qualität der Dienstleistung“ 1 bis 5 Sterne, schreiben ein paar Zeilen und drücken „Bewertung abschicken“.",
    },
    {
      q: "Erscheint meine Bewertung sofort auf der Salonseite?",
      a: "Nicht sofort. Der Salon liest die Bewertung zuerst und veröffentlicht sie dann auf seiner Seite. Danach stehen die Bewertung und die Zahl der Bewertungen unter dem Namen des Salons.",
    },
    {
      q: "Was mache ich, wenn keine Einladungs-E-Mail gekommen ist?",
      a: "Sie können trotzdem bewerten. Melden Sie sich an, tippen Sie oben auf Ihren Namen, öffnen Sie „Meine Buchungen“, suchen Sie die Buchung und drücken Sie „Bewertung abgeben“.",
    },
    {
      q: "Kann ich den Bewertungen bei VaraaAi vertrauen?",
      a: "Jede Bewertung gehört zu einer Kundin oder einem Kunden, die beim Salon gebucht haben, denn wer nie gebucht hat, kann keine schreiben. Das unterscheidet VaraaAi von Seiten, auf denen jeder einen Kommentar hinterlassen kann.",
    },
  ],
  related: ["lich-hen-cua-toi", "chat-voi-salon", "dat-lich-online", "the-thanh-vien"],
};

export default article;

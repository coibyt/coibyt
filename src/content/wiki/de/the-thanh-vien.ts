import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-thanh-vien/${name}.webp`;
const shot = (name: string) => `/wiki/the-thanh-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "treuekarte-salon-stempel-sammeln",
  lesson: "the-thanh-vien",
  category: "booking",
  title: "Treuekarte im Salon bei VaraaAi: Stempel sammeln, Freundinnen einladen und den Rabatt bekommen",
  metaTitle: "Treuekarte im Salon: Stempel sammeln, einladen, sparen",
  metaDescription:
    "So funktioniert die Treuekarte im Salon bei VaraaAi: QR-Code bei jedem Besuch zeigen, Freunde für 2 Extra-Stempel einladen, Rabatt bei voller Karte bekommen.",
  keyword: "Treuekarte im Salon",
  keywords: [
    "Treuekarte Friseur",
    "Treuekarte Nagelstudio",
    "Stempelkarte Kosmetikstudio",
    "Freunde werben Salon Belohnung",
    "wie funktioniert eine Kundenkarte im Salon",
    "Treuekarte QR-Code",
  ],
  excerpt: "Jeder Besuch im Stammsalon bringt einen Stempel, eine volle Karte bringt Rabatt, und der erste Besuch einer Freundin bringt zwei Stempel extra. Die Karte liegt in Ihrem VaraaAi-Konto.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-quen-lam-mong-tai-salon-co-the-thanh-vien"),
    alt: "Eine blonde Nageldesignerin im cremefarbenen Pullover lackiert in einem hellen Salon am Holztisch die Nägel einer Kundin mit kastanienbraunem Haar",
  },
  takeaways: [
    "Die Karte wird **vom Salon aktiviert** und Ihnen per E-Mail geschickt. Sie sehen sie, wenn Sie oben auf Ihren Namen tippen und „Treuekarten“ wählen.",
    "Zeigen Sie bei jedem Besuch den **QR-Code Ihrer Karte**, damit das Team ihn scannt und 1 Stempel gutschreibt.",
    "Die Karte zeigt, wie viele Stempel Sie haben und wie viele Ihnen bis zum Rabatt noch fehlen.",
    "Schicken Sie Freundinnen und Freunden Ihren Einladungslink: Bucht jemand darüber und **besucht den Salon zum ersten Mal**, bekommen Sie 2 Stempel extra.",
    "Ist die Karte voll, sagen Sie es beim nächsten Besuch dem Team, um Ihren Rabatt zu bekommen.",
  ],
  intro: [
    "Eine Treuekarte im Salon ist das Dankeschön des Salons an Kundinnen und Kunden, die wiederkommen: Jede Behandlung bringt einen Stempel, und genug Stempel bringen einen Rabatt. Bei VaraaAi ist die Karte keine Papierkarte, die zu Hause liegt. Sie steckt in Ihrem Konto, hat einen eigenen QR-Code und zählt die Stempel für Sie.",
    "Diese Anleitung folgt der Lektion „Member card: collect stamps, invite friends“ der VaraaAi Academy. Sie erfahren, wie Sie zu einer Karte kommen, wie Sie sie öffnen, was Sie am Empfang tun, um einen Stempel zu bekommen, und wie Sie Freunde für Extra-Stempel einladen.",
  ],
  sections: [
    {
      id: "was-die-karte-ist",
      title: "Was eine Treuekarte im Salon ist und für wen sie sich lohnt",
      blocks: [
        { p: "Es ist eine Treuekarte für genau einen Salon. Sie können eine Karte im Nagelstudio und eine beim Friseur haben, und jede zählt ihre eigenen Stempel. Kommen Sie alle paar Wochen zum Auffüllen, zum Wimpern-Refill oder zum Haarschnitt an denselben Ort, macht die Karte aus diesen Besuchen einen Rabatt." },
        { p: "Auf der Karte lohnt sich der Blick auf vier Dinge. Die Karte ist in der deutschen Ansicht noch englisch beschriftet, Stempel heißen dort „Tickets“:" },
        {
          ul: [
            "**Salonname und Belohnung:** Die kleine Zeile unter dem Salonnamen sagt, wie viele Stempel Sie brauchen und was Sie bekommen. Im Video der Lektion steht dort „Collect 5 tickets, get 15% off“, also 5 Stempel für 15 % Rabatt.",
            "**Ihr eigener QR-Code:** den scannt das Team bei jedem Besuch.",
            "**Tickets:** wie viele Stempel Sie von der Gesamtzahl haben, darunter eine Zeile, wie viele bis zum Rabatt noch fehlen.",
            "**Die Schaltfläche „Open card & invite friends (+2 tickets)“:** öffnet die vollständige Kartenseite.",
          ],
        },
        { img: { src: shot("member-card-qr-code-and-tickets"), alt: "Englische Ansicht der golden hervorgehobenen Treuekarte von Lumi Beauty Paris mit QR-Code, einem von fünf Stempeln und der Schaltfläche zum Öffnen der Karte und Einladen", caption: "Die Bildschirmfotos zeigen die englische Version; die deutsche Ansicht ist genauso aufgebaut." } },
        { note: "Jeder Salon legt die Zahl der Stempel und den Rabatt selbst fest, die Zahlen auf Ihrer Karte können also vom Beispiel im Video abweichen. Lesen Sie die Belohnungszeile direkt unter dem Salonnamen auf Ihrer eigenen Karte.", kind: "info", title: "Jeder Salon hat seine eigene Belohnung" },
      ],
    },
    {
      id: "karte-bekommen",
      title: "Wie Sie zu einer Treuekarte kommen",
      blocks: [
        { p: "Die Karte legen Sie nicht selbst an. Der Salon aktiviert sie für Sie, und sie wird Ihnen per E-Mail geschickt. Der Weg ist also einfach: Fragen Sie beim nächsten Besuch in Ihrem Stammsalon, ob es dort Treuekarten bei VaraaAi gibt, und bitten Sie, eine für Sie zu aktivieren." },
        { p: "Nennen Sie dem Salon die E-Mail-Adresse, mit der Sie sich bei VaraaAi anmelden, damit die Karte im richtigen Postfach landet und in Ihrem eigenen Konto erscheint. Haben Sie noch kein Konto, dauert [Konto erstellen und anmelden](lesson:tai-khoan) etwa eine Minute." },
      ],
    },
    {
      id: "freunde-einladen",
      title: "Freunde einladen für Extra-Stempel: die Bedingungen",
      blocks: [
        { p: "Jede Karte hat im Bereich „Invite a friend“ ihren eigenen Einladungslink. Kopieren Sie den Link und schicken Sie ihn Bekannten über eine beliebige Messenger-App. Wer ihn öffnet, sieht eine Seite, die sagt, wer eingeladen hat und zu welchem Salon, mit einer Schaltfläche zum Buchen. Dort steht auch, dass der Salon bei einer Buchung über den Link erfährt, wer die Empfehlung gegeben hat." },
        { img: { src: shot("friend-invite-page-book-now"), alt: "Englische Einladungsseite, die eine Freundin erhält, mit dem Namen der einladenden Person und Lumi Beauty Paris sowie einer goldenen Schaltfläche zum Buchen", caption: "Das sieht Ihre Freundin, wenn sie Ihren Einladungslink öffnet." } },
        { p: "Die Extra-Stempel sind an zwei Bedingungen geknüpft, und beide müssen erfüllt sein:" },
        {
          ol: [
            "Ihre Freundin oder Ihr Freund **bucht über Ihren Link** und sucht den Salon nicht selbst heraus.",
            "Mit dieser Buchung **besucht sie oder er den Salon zum ersten Mal**.",
          ],
        },
        { note: "Extra-Stempel werden erst gutgeschrieben, wenn die eingeladene Person tatsächlich in den Salon kommt, nicht wenn Sie den Link verschicken. Den Link an viele zu senden ändert nichts, solange niemand kommt. Sind beide Bedingungen erfüllt, kommen die 2 Stempel automatisch dazu; Sie müssen niemandem Bescheid sagen.", kind: "warn", title: "Link schicken allein reicht nicht" },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen mit der Treuekarte",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Unter „Treuekarten“ erscheint keine Karte", "Vielleicht hat der Salon noch keine für Sie aktiviert. Fragen Sie im Salon und schauen Sie im Postfach nach der E-Mail mit Ihrer Karte"],
              ["Sie haben vergessen, den Code scannen zu lassen", "Einen Stempel gibt es nur, wenn das Team den Code scannt. Öffnen Sie die Karte schon, während Sie aufs Bezahlen warten"],
              ["Sie möchten prüfen, ob ein Stempel dazugekommen ist", "„Open card & invite friends“ drücken und in der „Ticket history“ nachsehen: jeder Salonbesuch ist eine Zeile"],
              ["Sie haben den Link geschickt, aber kein Extra-Stempel ist da", "Extra-Stempel kommen erst, wenn die Person über den Link gebucht hat und zum ersten Mal da war"],
              ["Ihre Karte ist voll", "Beim nächsten Besuch dem Team Bescheid sagen, um den Rabatt zu bekommen"],
              ["Sie haben Karten bei mehreren Salons", "Jeder Salon hat unter „Treuekarten“ seine eigene Karte mit eigenem QR-Code und eigener Stempelzahl"],
            ],
          },
        },
      ],
    },
    {
      id: "mit-online-buchung",
      title: "Die Treuekarte zusammen mit der Online-Buchung nutzen",
      blocks: [
        { p: "Treuekarte und Vorausbuchung passen gut zusammen. Sie [buchen den Termin online](lesson:dat-lich-online) in Ihrem Stammsalon, gehen hin, zeigen am Empfang den QR-Code, und die Stempel sammeln sich Besuch für Besuch. Um die Karte am Empfang schnell zu öffnen, ohne eine Adresse einzutippen, [installieren Sie die VaraaAi-App](lesson:cai-app) auf dem Startbildschirm." },
        { p: "Möchten Sie jemandem lieber eine Behandlung schenken, statt zum Buchen einzuladen, lesen Sie [Gutschein kaufen und einlösen](lesson:the-qua-tang). Die beiden Karten sind verschieden: Die Treuekarte sammelt Stempel für Sie, ein Gutschein ist ein im Voraus gekauftes Geschenk für jemand anderen." },
        { note: "Salons richten das Programm im Dashboard ein, aktivieren Karten und schreiben Stempel gut. Mehr dazu in den Lektionen [QR-Treuekarten im Dashboard](lesson:the-tich-diem) und [Kunden werben Kunden](lesson:khach-dan-khach).", kind: "info", title: "Sie führen einen Salon?" },
      ],
    },
  ],
  howTo: {
    title: "Die Treuekarte im Salon bei VaraaAi nutzen: die Schritte",
    id: "karten-schritte",
    after: "karte-bekommen",
    lead: "Sobald der Salon Ihre Karte aktiviert hat, läuft alles Weitere über Ihr Handy. Die Kartenseiten erscheinen in der deutschen Ansicht noch auf Englisch, deshalb stehen ihre Beschriftungen hier auf Englisch.",
    steps: [
      {
        name: "„Treuekarten“ im Konto öffnen",
        text: "Melden Sie sich bei VaraaAi an, tippen Sie oben auf Ihren Namen und wählen Sie „Treuekarten“. Die Seite „My member cards“ zeigt Ihre Karten, eine pro Salon.",
        image: { src: shot("open-my-member-cards-from-account-menu"), alt: "Englische Seite mit den Treuekarten bei VaraaAi, die Konto-Schaltfläche hervorgehoben, darunter die Karte von Lumi Beauty Paris mit QR-Code und einem von fünf Stempeln" },
      },
      {
        name: "Nachsehen, wie viele Stempel Sie haben",
        text: "Die Zeile „Tickets“ zeigt, wie viele Stempel Sie von der Gesamtzahl haben. Direkt darunter steht, wie viele bis zum Rabatt noch fehlen. Ein kurzer Blick auf diese zwei Zeilen vor jedem Termin, und Sie wissen, ob dieser Besuch der mit dem Rabatt ist.",
        image: { src: shot("tickets-left-to-unlock-discount"), alt: "Englische Treuekarte bei VaraaAi mit einem von fünf Stempeln und der golden hervorgehobenen Zeile, dass noch vier Stempel bis zum Rabatt fehlen" },
      },
      {
        name: "Dem Team im Salon den QR-Code zeigen",
        text: "Öffnen Sie am Empfang die Karte und zeigen Sie dem Team den Bildschirm mit dem QR-Code. Sobald er gescannt ist, haben Sie 1 Stempel. Machen Sie das bei jedem Besuch, denn ohne Scan kein Stempel.",
        image: { src: shot("show-qr-code-to-staff"), alt: "Der golden hervorgehobene QR-Code auf der Treuekarte von Lumi Beauty Paris, bereit zum Scannen durch das Salonteam" },
      },
      {
        name: "Mit „Open card & invite friends“ den Fortschritt sehen",
        text: "Diese Schaltfläche öffnet die vollständige Kartenseite. Ein Fortschrittsring zeigt, wie weit Sie vom Rabatt entfernt sind, mit einem Hinweis, wie viele Stempel noch fehlen.",
        image: { src: shot("open-card-and-invite-friends-button"), alt: "Die golden hervorgehobene schwarze Schaltfläche zum Öffnen der Karte und Einladen von Freunden mit plus 2 Stempeln unten auf der Treuekarte" },
      },
      {
        name: "„How to collect tickets“ und die „Ticket history“ lesen",
        text: "Weiter unten wiederholt „How to collect tickets“ die Regeln der Karte, und die „Ticket history“ listet jeden erhaltenen Stempel mit Datum auf. Hier prüfen Sie, wenn Sie nicht sicher sind, ob Ihr letzter Besuch gescannt wurde.",
        image: { src: shot("how-to-collect-tickets-and-ticket-history"), alt: "Englischer Bereich mit den Regeln zum Stempelsammeln und dem Stempelverlauf, golden hervorgehoben, mit einer Zeile für einen Salonbesuch plus 1" },
      },
      {
        name: "„Copy my invite link“ drücken und an Freunde schicken",
        text: "Drücken Sie im Bereich „Invite a friend“ auf „Copy my invite link“ und fügen Sie den Link in eine Nachricht an Bekannte ein. Bucht jemand darüber und besucht den Salon zum ersten Mal, kommen automatisch 2 Stempel auf Ihre Karte.",
        image: { src: shot("copy-my-invite-link"), alt: "Englischer Einladungsbereich der Treuekarte mit der golden hervorgehobenen Schaltfläche zum Kopieren des Einladungslinks und einer Anzeige plus 2" },
      },
      {
        name: "Karte voll: dem Team Bescheid sagen und den Rabatt bekommen",
        text: "Zeigt die Karte alle Stempel, sprechen Sie es beim nächsten Besuch beim Team an. Der Salon zieht den Rabatt, der auf Ihrer Karte steht, bei diesem Besuch ab.",
        image: { src: shot("tickets-away-from-discount"), alt: "Fortschrittsring bei einem von fünf Stempeln mit der golden hervorgehobenen englischen Zeile, dass nur noch vier Stempel bis zu 15 Prozent Rabatt fehlen" },
      },
    ],
  },
  faq: [
    {
      q: "Wie bekomme ich die Treuekarte eines Salons bei VaraaAi?",
      a: "Fragen Sie in Ihrem Stammsalon. Der Salon aktiviert die Karte, und Sie bekommen sie per E-Mail. Danach sehen Sie sie, wenn Sie oben auf Ihren Namen tippen und „Treuekarten“ wählen.",
    },
    {
      q: "Wie viele Stempel bekomme ich pro Besuch?",
      a: "Einen. Sie öffnen die Karte, zeigen dem Team den QR-Code, und sobald er gescannt ist, kommt 1 Stempel für diesen Besuch dazu.",
    },
    {
      q: "Wie viele Stempel brauche ich für einen Rabatt?",
      a: "Das hängt vom Salon ab. Die Zahl der Stempel und der Rabatt stehen auf Ihrer Karte direkt unter dem Salonnamen. Im Video der Lektion bringen 5 Stempel 15 % Rabatt auf den nächsten Besuch.",
    },
    {
      q: "Was bekomme ich, wenn ich Freunde einlade, und wann?",
      a: "Sie bekommen 2 Stempel extra. Sie werden automatisch gutgeschrieben, wenn die eingeladene Person über Ihren Link bucht und den Salon zum ersten Mal besucht, nicht schon beim Verschicken des Links.",
    },
    {
      q: "Wo sehe ich meine Treuekarte und meine Stempel?",
      a: "Melden Sie sich bei VaraaAi an, tippen Sie oben auf Ihren Namen und wählen Sie „Treuekarten“. Jede Karte zeigt ihren eigenen QR-Code, Ihre Stempel und wie viele bis zum Rabatt noch fehlen.",
    },
    {
      q: "Wird der Rabatt bei voller Karte automatisch abgezogen?",
      a: "Sagen Sie beim nächsten Besuch dem Team Bescheid, um Ihren Rabatt zu bekommen. Öffnen Sie beim Bezahlen Ihre Karte und zeigen Sie Ihre Stempel.",
    },
  ],
  related: ["the-qua-tang", "theo-doi-salon", "hoa-don", "lich-hen-cua-toi"],
};

export default article;

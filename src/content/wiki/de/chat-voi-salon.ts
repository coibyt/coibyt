import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/chat-voi-salon/${name}.webp`;
const shot = (name: string) => `/wiki/chat-voi-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-online-kontaktieren-chat",
  lesson: "chat-voi-salon",
  category: "booking",
  title: "Salon online kontaktieren: bei VaraaAi nach Preisen und freien Zeiten fragen, ohne anzurufen",
  metaTitle: "Salon online kontaktieren: Preise und freie Zeiten erfragen",
  metaDescription:
    "Salon bei VaraaAi per Chat kontaktieren: Chat-Schaltfläche drücken, Frage tippen, Foto vom Wunschlook anhängen, Antwort lesen und alles im Posteingang finden.",
  keyword: "Salon online kontaktieren",
  keywords: [
    "mit dem Salon chatten",
    "Nagelstudio Preis anfragen",
    "freien Termin im Salon erfragen",
    "Foto vom Nageldesign an den Salon schicken",
    "alte Nachrichten mit dem Salon finden",
    "VaraaAi Posteingang",
  ],
  excerpt: "Auf der Salonseite „Mit dem Salon chatten“ drücken, nach Preis oder freier Zeit fragen, ein Foto vom Wunschlook anhängen und die Antworten im „Posteingang“ finden.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-nhan-tin-cho-salon-lam-dep-tren-dien-thoai"),
    alt: "Eine junge Frau mit langen welligen Haaren im cremefarbenen Pullover sitzt am Fenster auf dem Sofa und tippt lächelnd auf ihrem Handy",
  },
  takeaways: [
    "Die Schaltfläche **„Mit dem Salon chatten“** steht auf jeder Salonseite, direkt neben „Book now“.",
    "Tippen Sie Ihre Frage in das Feld „Type a message...“ und drücken Sie auf Senden. Der Salon antwortet im selben Chatfenster.",
    "Sie können **ein Foto anhängen**, etwa ein Nageldesign, das Ihnen gefällt, damit der Salon genauer beraten und den Preis nennen kann.",
    "Jede Unterhaltung bleibt im **„Posteingang“**: Tippen Sie oben auf Ihren Namen, um ihn zu öffnen.",
    "Der Chat ist für Fragen da. Einen Platz reservieren Sie weiterhin mit „Book now“ und der Wahl einer Uhrzeit.",
  ],
  intro: [
    "Viele Fragen vor einem Beauty-Termin sind keinen Anruf wert: ob am Samstagnachmittag noch etwas frei ist, was dieses Nageldesign kostet, ob der alte Gellack vorher runter muss. Bei VaraaAi können Sie den Salon online kontaktieren, direkt auf seiner Seite, ein Foto vom Wunschlook anhängen und die Antwort lesen, wann es Ihnen passt.",
    "Diese Anleitung folgt der Lektion „Chat with the salon“ der VaraaAi Academy. Sie erfahren, wo die Chat-Schaltfläche ist, wie Sie eine Nachricht schreiben, die der Salon sofort beantworten kann, und wo Sie alte Unterhaltungen im „Posteingang“ wiederfinden.",
  ],
  sections: [
    {
      id: "wann-schreiben",
      title: "Wann eine Nachricht besser ist als ein Anruf",
      blocks: [
        { p: "Ein Anruf hat zwei Nachteile. Wer gerade eine Kundin behandelt, kann schlecht abnehmen, und den gewünschten Look können Sie am Telefon nicht zeigen. Eine Nachricht löst beides: Der Salon antwortet, sobald die Hände frei sind, und ein Bild sagt mehr als mehrere Sätze." },
        { p: "Die Lektion nennt die Anliegen, um die es in Nachrichten am häufigsten geht:" },
        {
          ul: [
            "**Freie Zeiten:** ob der Salon Sie am gewünschten Tag zur gewünschten Uhrzeit nehmen kann.",
            "**Preise:** was ein bestimmtes Design, ein Haarschnitt oder eine Behandlung kostet.",
            "**Hinweise vor dem Besuch:** alles, was der Salon vor dem Termin wissen soll.",
          ],
        },
        { note: "Melden Sie sich an, bevor Sie schreiben. Der „Posteingang“, in dem die Unterhaltungen liegen, gehört zu Ihrem Konto. Haben Sie noch keins, hilft die Anleitung [Konto erstellen und anmelden](lesson:tai-khoan); das dauert etwa eine Minute und ist kostenlos.", kind: "info", title: "Bevor Sie anfangen" },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi. Die deutschen Seiten sind genauso aufgebaut; einige Beschriftungen, etwa „Book now“ und das Nachrichtenfeld, erscheinen dort noch auf Englisch.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "gute-nachricht-schreiben",
      title: "So schreiben Sie eine Nachricht, die der Salon gleich beantworten kann",
      blocks: [
        { p: "Eine Nachricht wie „Was kostet das?“ ohne Bild bringt meist drei oder vier Rückfragen. Sie sparen beiden Seiten Zeit, wenn die wichtigsten Angaben schon in der ersten Nachricht stehen." },
        {
          table: {
            head: ["Sie möchten fragen", "Schreiben Sie dazu"],
            rows: [
              ["Ob eine Zeit frei ist", "Die Leistung, den Tag und ungefähr, wann Sie kommen können"],
              ["Den Preis eines Nageldesigns", "Ein Foto des Designs und Ihre Nägel jetzt: Naturnagel oder mit altem Gel oder Acryl, das entfernt werden muss"],
              ["Den Preis für Schnitt oder Farbe", "Ein Foto der Frisur, die Ihnen gefällt, und Ihrer Haare jetzt, und ob sie schon blondiert oder gefärbt wurden"],
              ["Wimpernverlängerung oder Wimpernlifting", "Ein Foto des Looks, der Ihnen gefällt, und ob Sie noch alte Extensions tragen"],
              ["Hinweise vor dem Besuch", "Was der Salon wissen sollte: empfindliche Haut oder Augen, Sie kommen mit kleinem Kind, Sie müssen zu einer bestimmten Zeit fertig sein"],
            ],
          },
        },
        { note: "Ein Bild vom Wunschlook anzuhängen ist der wichtigste Tipp der Lektion. Hinter demselben Begriff, etwa „Cat-Eye-Nägel“ oder „Stufenschnitt“, können sich zwei Menschen ganz Verschiedenes vorstellen; ein Foto lässt sich nur auf eine Weise lesen. Mit Bild berät der Salon genauer und nennt einen genaueren Preis.", kind: "tip", title: "Ein Foto statt vieler Worte" },
      ],
    },
    {
      id: "posteingang",
      title: "Der Posteingang: hier liegen Ihre Nachrichten mit Salons",
      blocks: [
        { p: "Um eine Antwort zu finden, müssen Sie nicht zur Seite jedes Salons zurück. Tippen Sie oben auf Ihren Namen und wählen Sie „Posteingang“: Dort steht jede Unterhaltung mit jedem Salon, eine Zeile pro Salon, mit der letzten Nachricht." },
        { img: { src: shot("inbox-conversations-with-salons"), alt: "Englische Ansicht des Posteingangs bei VaraaAi mit der golden hervorgehobenen Unterhaltung mit Lumi Beauty Paris und deren letzter Nachricht zu einem Termin am Samstag um 14 Uhr", caption: "Jeder Salon, dem Sie geschrieben haben, ist eine Zeile im „Posteingang“." } },
        { p: "Am nützlichsten ist der Posteingang am Tag des Besuchs. Öffnen Sie die Unterhaltung noch einmal, und Sie haben den genannten Preis, die vorgeschlagene Uhrzeit und das geschickte Foto parat, um es der Fachkraft zu zeigen." },
      ],
    },
    {
      id: "chat-notiz-oder-anruf",
      title: "Chat, Buchungsnotiz oder Anruf: was wann passt",
      blocks: [
        {
          table: {
            head: ["Situation", "Am besten"],
            rows: [
              ["Sie wissen noch nicht, ob Sie buchen, und möchten erst nach Preis oder Zeiten fragen", "Auf der Salonseite „Mit dem Salon chatten“ drücken"],
              ["Leistung und Uhrzeit stehen fest, Sie möchten nur eine Zeile ergänzen", "Im Schritt mit Ihren Daten in „Nachricht an den Salon (optional)“ schreiben"],
              ["Der Salon soll ein Design sehen, bevor er einen Preis nennt", "Chatten und ein Foto anhängen"],
              ["Etwas Dringendes am Termintag, etwa eine Verspätung", "Die Nummer auf der Salonseite oder in „View booking details“ anrufen"],
              ["Die Stornofrist ist abgelaufen, und Sie müssen absagen oder verschieben", "Den Salon direkt kontaktieren, per Telefon oder Nachricht"],
            ],
          },
        },
        { p: "Wie schnell ein Salon antwortet, hängt vom Salon ab und davon, wie viel gerade los ist. Für alles, was in Minuten zählt, ist das Telefon weiterhin die sicherere Wahl." },
      ],
    },
    {
      id: "nach-der-antwort",
      title: "Wenn der Salon geantwortet hat",
      blocks: [
        { p: "Eine Nachricht reserviert keinen Platz. Sagt der Salon, dass eine Zeit frei ist, schließen Sie den Chat und drücken direkt daneben „Book now“, um Leistung, Mitarbeiter, Datum und Uhrzeit zu wählen, wie in der Anleitung [Beauty-Termin online buchen](lesson:dat-lich-online). Die Buchung erscheint dann unter [Meine Buchungen](lesson:lich-hen-cua-toi), wo Sie sie nachsehen oder selbst stornieren können." },
        { p: "Ist es ein Salon, zu dem Sie wieder gehen möchten, können Sie [dem Salon folgen](lesson:theo-doi-salon), damit seine Angebote und neuen Looks in Ihrem Feed erscheinen." },
        { note: "Salons beantworten Nachrichten im Nachrichtenbereich ihres Dashboards, mit gespeicherten Antworten und einem KI-Assistenten, der antworten kann, während niemand Zeit hat. Mehr dazu in der Lektion [Nachrichten und KI-Assistent](lesson:tin-nhan-ai).", kind: "info", title: "Sie führen einen Salon?" },
      ],
    },
  ],
  howTo: {
    title: "Salon bei VaraaAi online kontaktieren: die Schritte",
    id: "nachricht-schritte",
    after: "wann-schreiben",
    lead: "Sechs Schritte, davon ist das Foto freiwillig. Begriffe in Anführungszeichen sind die Beschriftungen, die Sie in der deutschen Ansicht sehen.",
    steps: [
      {
        name: "Salonseite öffnen und „Mit dem Salon chatten“ drücken",
        text: "Suchen Sie den Salon auf der [Suchseite](/search) und öffnen Sie seine Seite. Unter Name, Adresse und Telefonnummer steht eine Reihe Schaltflächen: „Mit dem Salon chatten“ direkt neben „Book now“. Drücken Sie darauf, und das Chatfenster öffnet sich.",
        image: { src: shot("chat-with-salon-button-next-to-book-now"), alt: "Englische Seite des Salons Lumi Beauty Paris bei VaraaAi mit der golden hervorgehobenen Chat-Schaltfläche neben der schwarzen Schaltfläche zum Buchen" },
      },
      {
        name: "Die Frage in „Type a message...“ tippen",
        text: "Schreiben Sie so genau wie möglich: welche Leistung, welcher Tag, ungefähr welche Uhrzeit. Im Video der Lektion fragt die Kundin, ob am Samstagnachmittag eine Zeit für eine Gel-Maniküre frei ist.",
        image: { src: shot("type-your-question-in-message-box"), alt: "Chatfenster auf einer Salonseite mit golden hervorgehobenem Nachrichtenfeld, in das gerade eine Frage zu einem Wimpernlifting getippt wird" },
      },
      {
        name: "Bei Bedarf ein Foto anhängen",
        text: "Die Schaltfläche zum Anhängen steht links neben dem Nachrichtenfeld. Damit schicken Sie ein Nageldesign, eine Frisur oder einen Wimpernlook, der Ihnen gefällt. Mit Bild nennt der Salon den Preis genauer, und Sie müssen nichts umständlich beschreiben.",
        image: { src: shot("attach-photo-button-chat"), alt: "Chatfenster mit der golden hervorgehobenen Büroklammer zum Anhängen links neben dem Nachrichtenfeld" },
      },
      {
        name: "Auf Senden drücken",
        text: "Die Senden-Schaltfläche ist der runde Knopf mit dem Pfeil rechts neben dem Nachrichtenfeld. Einmal drücken, und Ihre Nachricht erscheint im Chat.",
        image: { src: shot("press-send-message-to-salon"), alt: "Chatfenster bei VaraaAi mit dem golden hervorgehobenen runden Senden-Knopf mit Pfeil rechts neben dem Nachrichtenfeld" },
      },
      {
        name: "Die Antwort des Salons lesen",
        text: "Antwortet der Salon, erscheint die Nachricht sofort im Chat unter Ihrer. Bleibt etwas offen, fragen Sie einfach im selben Fenster nach.",
        image: { src: shot("salon-reply-in-chat-window"), alt: "Chat mit Lumi Beauty Paris, die golden hervorgehobene Antwort sagt, dass die Kundin Samstag um 14 Uhr buchen kann" },
      },
      {
        name: "Später im „Posteingang“ wiederfinden",
        text: "Um die Unterhaltung später zu lesen, tippen Sie oben auf Ihren Namen und wählen „Posteingang“. Ein Tipp auf die Zeile des Salons öffnet die ganze Unterhaltung wieder.",
        image: { src: shot("open-inbox-page"), alt: "Englische Ansicht des Posteingangs bei VaraaAi mit golden hervorgehobener Überschrift und der Liste der Unterhaltungen darunter" },
      },
    ],
  },
  faq: [
    {
      q: "Wo ist die Schaltfläche zum Chatten mit dem Salon?",
      a: "Auf der Seite jedes Salons bei VaraaAi, direkt neben „Book now“; in der deutschen Ansicht heißt sie „Mit dem Salon chatten“. Jeder Salon hat seine eigene Schaltfläche, öffnen Sie also die Seite des Salons, den Sie fragen möchten.",
    },
    {
      q: "Kostet es etwas, einem Salon bei VaraaAi zu schreiben?",
      a: "Nein. VaraaAi ist für Kundinnen und Kunden kostenlos, auch Salons suchen, buchen und Salons Nachrichten schreiben.",
    },
    {
      q: "Kann ich dem Salon ein Foto von meinem Wunschlook schicken?",
      a: "Ja. Links neben dem Feld „Type a message...“ gibt es eine Schaltfläche zum Anhängen eines Fotos. Ein Bild von Nageldesign, Frisur oder Wimpernlook hilft dem Salon, genauer zu beraten und den Preis zu nennen.",
    },
    {
      q: "Wo sehe ich meine alten Nachrichten mit einem Salon?",
      a: "Tippen Sie oben auf der Seite auf Ihren Namen und wählen Sie „Posteingang“. Dort liegen alle Ihre Unterhaltungen mit Salons.",
    },
    {
      q: "Ich habe per Nachricht nach einer freien Zeit gefragt. Muss ich trotzdem buchen?",
      a: "Ja. Nachrichten dienen nur zum Fragen und Abstimmen. Um einen Platz zu reservieren, drücken Sie auf der Salonseite „Book now“, wählen Leistung, freies Datum und Uhrzeit und bestätigen.",
    },
    {
      q: "Wo sehe ich die Antwort des Salons?",
      a: "Die Antwort erscheint direkt im geöffneten Chatfenster. Haben Sie die Seite verlassen, lesen Sie sie im „Posteingang“ Ihres Kontos.",
    },
  ],
  related: ["lich-hen-cua-toi", "viet-danh-gia", "dat-lich-online", "theo-doi-salon"],
};

export default article;

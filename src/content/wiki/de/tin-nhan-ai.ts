import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/tin-nhan-ai/${name}.webp`;
const shot = (name: string) => `/wiki/tin-nhan-ai/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "ki-chatbot-fuer-salons-kundennachrichten",
  lesson: "tin-nhan-ai",
  category: "salon",
  title: "KI-Chatbot für Salons: ein Posteingang für Kundennachrichten, Schnellantworten und ein KI-Assistent, wenn Sie keine Zeit haben",
  metaTitle: "KI-Chatbot für Salons: Posteingang und automatische Antwort",
  metaDescription:
    "So nutzen Sie den Posteingang von VaraaAi im Friseur-, Nagel- oder Kosmetikstudio: ungelesene Nachrichten filtern, Schnellantworten, KI-Assistent, Hinweise.",
  keyword: "KI-Chatbot für Salons",
  keywords: [
    "KI-Assistent Friseur",
    "automatische Antwort Kundennachrichten",
    "Textvorlagen für Kundenanfragen Salon",
    "Terminanfragen schnell beantworten",
    "Kundennachrichten in einem Posteingang",
    "Chat für die Salon-Website",
  ],
  excerpt: "Der Posteingang sammelt alle Kundennachrichten an einem Ort. Schnellantworten sparen das Tippen, und der KI-Assistent antwortet aus Ihren Leistungen und Produkten.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chu-tiem-va-khach-noi-chuyen-ben-quay"),
    alt: "Ein blonder Mann im Pullover spricht lächelnd mit einer Frau, die ein Handy hält, an einem Holztresen neben einem hohen Fenster",
  },
  takeaways: [
    "Die Seite „Nachrichten“ sammelt alle Kundennachrichten an einem Ort und zeigt die Zahl der **ungelesenen** und der **auf Sie wartenden** Nachrichten.",
    "Fünf Schnellantworten sind vorbereitet: „Welcome“, „How to book“, „Available“, „Fully booked“ und „Thank you“. Sie können sie vor dem Senden ändern und eigene anlegen.",
    "Setzen Sie den Haken bei **„Enable AI assistant“**, dann antwortet die KI in Ihrer Abwesenheit, und zwar anhand **der Leistungen und Produkte des Salons**.",
    "Kunden können jederzeit „Talk to the owner“ antippen und landen so bei einem Menschen.",
    "Drücken Sie „Enable notifications on this device“, damit Ihnen keine Nachricht mehr entgeht.",
  ],
  intro: [
    "Salonbetreiber suchen einen KI-Chatbot für Salons aus einem ganz praktischen Grund: Wenn eine Kundin schreibt, halten Sie gerade Pinsel oder Schere in der Hand. Eine Nachricht, auf die niemand antwortet, ist eine verlorene Kundin. Der Posteingang von VaraaAi bündelt die Nachrichten Ihrer Kunden an einem Ort, bringt fertige Antworten mit und hat einen KI-Assistenten, der einspringt, wenn Sie beschäftigt sind.",
    "Diese Anleitung folgt der Lektion „Messages and the AI assistant“ der VaraaAi Academy. Danach lesen Sie die Zahlen im Posteingang, antworten einer Kundin selbst oder mit einer Schnellantwort, schalten den KI-Assistenten ein und wissen, worauf er seine Antworten stützt.",
  ],
  sections: [
    {
      id: "langsame-antworten",
      title: "Warum langsame Antworten einen Salon Kunden kosten",
      blocks: [
        { p: "Wer fragt, ob am Samstagnachmittag noch etwas frei ist, entscheidet sich meist genau in diesem Moment. Bleibt der Salon still, schreibt die Person dem nächsten. Und kaum ein Beruf macht schnelles Antworten so schwer wie die Arbeit an Nägeln oder Wimpern: Mitten in einem Set legt man die Hände nicht ab, um zum Handy zu greifen." },
        { img: { src: shot("reply-sent-to-customer"), alt: "Englische Ansicht eines Chats mit dem Kunden Nam, der nach einem freien Termin für Gelnägel am Samstagnachmittag fragt, darunter die golden umrandete Antwort mit 14 Uhr am Samstag", caption: "Eine typische Frage mit Antwort. Die Zeile oben zeigt, ob der KI-Assistent für den Salon aus- oder eingeschaltet ist." } },
        { p: "Es gibt drei Wege, die Wartezeit einer Kundin zu verkürzen, und die Seite „Nachrichten“ bietet alle drei. Die Nachrichten liegen an einem Ort, also geht keine verloren. Schnellantworten verkürzen das Tippen auf einen Tipp. Der KI-Assistent antwortet, wenn Sie es nicht können." },
        { p: "Was die Kundin auf ihrer Seite sieht, wenn sie dem Salon schreibt, zeigt die Anleitung [Salon online kontaktieren](lesson:chat-voi-salon)." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi, die deutsche Ansicht ist genauso aufgebaut. Der Menüpunkt heißt auf Deutsch „Nachrichten“; Posteingang, Schnellantworten und die Einstellungen zum KI-Assistenten zeigen ihre Beschriftungen auch in der deutschen Ansicht auf Englisch. Hier stehen sie so, wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "posteingang",
      title: "Kundennachrichten in einem Posteingang verwalten",
      blocks: [
        { p: "Oben auf der Seite „Nachrichten“ stehen Zahlenkacheln. Ein Blick genügt, um zu wissen, wie viel Arbeit der Posteingang heute macht:" },
        {
          table: {
            head: ["Kachel", "Bedeutung", "Was Sie tun"],
            rows: [
              ["„Conversations“", "Zahl der Unterhaltungen mit Kunden", "Nur zur Übersicht"],
              ["„Unread messages“", "Nachrichten, die Sie noch nicht geöffnet haben", "Zuerst lesen, auch wenn Sie nicht sofort antworten können"],
              ["„Waiting for you“", "Unterhaltungen, in denen die Kundin auf Ihre Antwort wartet", "Diese Zahl zuerst auf null bringen"],
              ["„AI replies (30 days)“", "Antworten des KI-Assistenten in 30 Tagen", "Zeigt, wie viel Arbeit er Ihnen abnimmt"],
            ],
          },
        },
        { p: "Darunter folgen das Suchfeld „Search customers…“ und die Liste der Kunden. Die Filter „Unread“ und „Waiting“ grenzen die Liste auf die Unterhaltungen ein, die Sie brauchen. Eine gute Gewohnheit: zwischen zwei Kundinnen „Waiting“ öffnen und alle in einem Durchgang beantworten." },
      ],
    },
    {
      id: "schnellantworten",
      title: "Textvorlagen für Kundenanfragen: fünf fertige und eigene",
      blocks: [
        { p: "Die meisten Kundennachrichten drehen sich um dieselben wenigen Fragen. Deshalb steht direkt unter dem Nachrichtenfeld die Reihe „Quick replies“ mit fünf vorbereiteten Antworten:" },
        {
          table: {
            head: ["Schnellantwort", "Wann Sie sie nutzen"],
            rows: [
              ["„Welcome“", "Zur Begrüßung einer Kundin, die gerade geschrieben hat"],
              ["„How to book“", "Die Kundin fragt, wie sie buchen kann"],
              ["„Available“", "Die Kundin fragt nach einem freien Platz, und Sie haben einen"],
              ["„Fully booked“", "Die gefragte Zeit ist schon vergeben"],
              ["„Thank you“", "Zum Abschluss der Unterhaltung"],
            ],
          },
        },
        { p: "Ein Tipp auf eine Schnellantwort setzt den Text ins Feld, und Sie können ihn vor dem Senden noch ändern. Nutzen Sie das: Ergänzen Sie eine konkrete Uhrzeit oder den Namen der Leistung, dann fühlt sich die Kundin persönlich angesprochen. Im Video der Lektion erfährt der Kunde, dass noch Platz ist, und bekommt Samstag um 14 Uhr angeboten." },
        { img: { src: shot("quick-replies-welcome-how-to-book"), alt: "Englische Ansicht der Schnellantworten mit den golden umrandeten Vorlagen zur Begrüßung und zur Buchung direkt unter dem Nachrichtenfeld, in dem eine Antwort zu Samstag 14 Uhr steht", caption: "Die Schnellantworten liegen direkt unter dem Nachrichtenfeld." } },
        { p: "Mit „Add reply“ legen Sie eigene Vorlagen an. Machen Sie eine für alles, was Sie merklich immer wieder tippen. Typisch im Beauty-Salon: Anfahrt und Parken, was vor einem Wimperntermin zu beachten ist und wie im Salon bezahlt wird." },
        { note: "Die fünf vorbereiteten Texte erscheinen in der deutschen Ansicht auf Englisch. Schreiben Sie Kundinnen auf Deutsch, passen Sie den Text vor dem Senden an oder legen Sie mit „Add reply“ eigene deutsche Vorlagen an. Eine gute Vorlage beantwortet die Frage und nennt den nächsten Schritt, etwa den [Buchungslink des Salons](lesson:chia-se-link), damit die Zeit gleich reserviert ist.", kind: "tip", title: "Vorlagen auf Deutsch" },
      ],
    },
    {
      id: "worauf-die-ki-antwortet",
      title: "Worauf der KI-Assistent im Salon seine Antworten stützt",
      blocks: [
        { p: "Unter „Message settings“ steht der Bereich „AI assistant while you're away“. Der Text auf dem Bildschirm sagt zwei Dinge. Ist der Assistent eingeschaltet, antwortet er Kunden automatisch anhand der aktuellen Leistungen und Produkte des Salons. Und Kunden können jederzeit „Talk to the owner“ antippen, um direkt nach Ihnen zu fragen." },
        { img: { src: shot("ai-assistant-while-youre-away"), alt: "Englische Nachrichteneinstellungen mit dem golden umrandeten Bereich zum KI-Assistenten, seinem Erklärtext und dem Kästchen zum Einschalten, darunter die Einstellung für Benachrichtigungen" } },
        { p: "Der erste Punkt entscheidet über die Qualität der Antworten. Der KI-Assistent gibt wieder, was auf Ihrer Salonseite steht. Ein falscher Preis in der Leistungsliste wird zu einem falschen Preis in der Antwort, und eine Leistung, die Sie nicht mehr anbieten, wird weiter vorgeschlagen, solange sie in der Liste steht. Prüfen Sie deshalb vor dem Einschalten zwei Stellen:" },
        {
          ul: [
            "**Die Leistungsliste:** Namen, Dauer und Preise, die der Wirklichkeit entsprechen. Siehe die Anleitung zur [Preisliste und den Leistungen des Salons](lesson:dich-vu).",
            "**Produkte**, falls Sie welche verkaufen: Namen, Preise und ob sie vorrätig sind. Siehe die Anleitung zum [Verkauf von Produkten und zu Bestellungen](lesson:san-pham-don-hang).",
          ],
        },
        { p: "Der zweite Punkt sorgt dafür, dass niemand an einer Maschine hängen bleibt. Manche Fragen kann nur jemand aus dem Salon beantworten, etwa ein besonderer Nageldesign-Wunsch oder eine Beschwerde. Tippt eine Kundin auf „Talk to the owner“, werden Sie benachrichtigt und antworten selbst." },
        { note: "Der KI-Assistent vertritt Sie, wenn Sie nicht können; er ersetzt Sie nicht. Öffnen Sie den Posteingang weiterhin jeden Tag, lesen Sie, was die KI geantwortet hat, und übernehmen Sie, wo eine Kundin einen Menschen braucht.", kind: "warn", title: "Jemand muss trotzdem mitlesen" },
      ],
    },
    {
      id: "benachrichtigungen-und-chat",
      title: "Benachrichtigungen einschalten und einen Chat auf der Salon-Website einbinden",
      blocks: [
        { p: "Direkt unter dem KI-Bereich steht „Alerts when a customer wants you directly“. Drücken Sie „Enable notifications on this device“, dann bekommt das Handy oder Tablet in Ihrer Hand zusätzlich zur E-Mail eine Push-Benachrichtigung, sobald eine Kundin „Talk to the owner“ antippt. Benachrichtigungen werden pro Gerät eingeschaltet, also drücken Sie die Schaltfläche auf dem Gerät, das Sie bei sich tragen." },
        { p: "Auf derselben Einstellungsseite gibt es einen Bereich, mit dem Sie eine Chatbox in Ihre eigene Website einbinden. Laut seiner Beschreibung können Kunden Ihnen dann direkt von Ihrer Website aus schreiben, ohne ein Konto zu brauchen, und die Unterhaltung erscheint in diesem Posteingang. Dazu gehören die Schaltflächen „Seite ansehen“, „Link kopieren“ und „Einbettungscode holen“. Hat der Salon noch keine eigene Website, lesen Sie die Anleitung zur [kostenlosen Salon-Website](lesson:website-salon)." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Beantworten von Kundennachrichten",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Eine Kundin fragt während der Arbeit nach einem freien Termin", "„Available“ oder „Fully booked“ antippen, eine konkrete Uhrzeit ergänzen und senden"],
              ["Nachrichten kommen außerhalb der Öffnungszeiten", "Den KI-Assistenten einschalten, damit Kunden sofort eine Antwort zu Leistungen und Produkten bekommen"],
              ["Die KI nennt einen falschen Preis", "Den Preis in der Leistungsliste korrigieren. Die KI antwortet aus den aktuellen Leistungen und Produkten"],
              ["Eine Kundin möchte mit einem Menschen sprechen", "Sie tippt „Talk to the owner“, Sie werden benachrichtigt und antworten selbst"],
              ["Ihnen entgehen immer wieder Nachrichten", "„Enable notifications on this device“ auf dem Gerät drücken, das Sie täglich nutzen"],
            ],
          },
        },
      ],
    },
  ],
  howTo: {
    title: "Kundennachrichten beantworten und den KI-Chatbot einschalten: die Schritte",
    id: "antworten-und-ki-schritte",
    after: "posteingang",
    lead: "Die sieben Schritte führen vom Posteingang über eine Unterhaltung bis zu den Einstellungen, in der Reihenfolge des Lektionsvideos.",
    steps: [
      {
        name: "„Nachrichten“ öffnen",
        text: "Tippen Sie im Unternehmens-Dashboard auf „Nachrichten“. Oben sehen Sie die Zahl der Unterhaltungen, der ungelesenen und der auf Sie wartenden Nachrichten. Schauen Sie zuerst dorthin, dann wissen Sie, ob jemand wartet.",
        image: { src: shot("inbox-conversations-unread-waiting-for-you"), alt: "Die golden umrandeten Zahlenkacheln des englischen Posteingangs: eine Unterhaltung, zwei ungelesene Nachrichten, eine wartende und null KI-Antworten in 30 Tagen" },
      },
      {
        name: "Nach „Unread“ oder „Waiting“ filtern",
        text: "Tippen Sie unter dem Suchfeld auf „Unread“ oder „Waiting“, dann zeigt die Liste nur die Kunden, die Sie gerade brauchen. Sobald viele Unterhaltungen im Posteingang liegen, verhindern die Filter, dass Sie jemanden übersehen.",
        image: { src: shot("filter-messages-unread-waiting"), alt: "Die golden umrandete Filterreihe mit allen, ungelesenen, wartenden und von der KI beantworteten Unterhaltungen über der Kundenliste" },
      },
      {
        name: "Eine Kundin antippen, um die Unterhaltung zu öffnen",
        text: "Tippen Sie in der Liste auf den Namen. Die Unterhaltung öffnet sich mit dem Namen oben und den Nachrichten darunter. Lesen Sie die ganze Frage, bevor Sie antworten.",
        image: { src: shot("tap-customer-to-open-conversation"), alt: "Liste im Posteingang mit der golden umrandeten Zeile des Kunden Nam und seiner letzten Nachricht zur Buchung am Samstag um 14 Uhr" },
      },
      {
        name: "Antwort tippen und senden",
        text: "Schreiben Sie Ihre Antwort in das Nachrichtenfeld unten auf dem Bildschirm und drücken Sie rechts daneben die Senden-Schaltfläche. Beantworten Sie genau, was gefragt wurde, und nennen Sie eine konkrete Uhrzeit, wenn es um freie Termine geht.",
        image: { src: shot("type-reply-and-press-send"), alt: "Das Nachrichtenfeld mit einer englischen Antwort zum Samstag um 14 Uhr und daneben die golden umrandete runde Senden-Schaltfläche" },
      },
      {
        name: "Mit einer Schnellantwort schneller sein",
        text: "Direkt unter dem Nachrichtenfeld stehen „Welcome“, „How to book“, „Available“, „Fully booked“ und „Thank you“. Antippen, anpassen und senden. Mit „Add reply“ legen Sie eigene Vorlagen für das an, was Sie am häufigsten tippen.",
      },
      {
        name: "Den Haken bei „Enable AI assistant“ setzen",
        text: "Scrollen Sie zu „Message settings“ und setzen Sie den Haken bei „Enable AI assistant“. Ab dann antwortet die KI in Ihrer Abwesenheit anhand der Leistungen und Produkte des Salons. Kunden können weiterhin „Talk to the owner“ antippen, wenn sie Sie selbst sprechen möchten.",
        image: { src: shot("enable-ai-assistant-checkbox"), alt: "Das golden umrandete Kästchen zum Einschalten des KI-Assistenten im englischen Bereich der Nachrichteneinstellungen" },
      },
      {
        name: "„Enable notifications on this device“ drücken",
        text: "Gleich darunter drücken Sie „Enable notifications on this device“. Das Gerät meldet sich dann, wenn eine Kundin direkt mit Ihnen sprechen möchte, auch wenn das Dashboard geschlossen ist.",
        image: { src: shot("enable-notifications-on-this-device"), alt: "Die golden umrandete Schaltfläche zum Einschalten der Benachrichtigungen auf diesem Gerät, darunter der Bereich zum Einbinden der Chatbox mit den Schaltflächen für Seite und Link" },
      },
    ],
  },
  faq: [
    {
      q: "Worauf stützt der KI-Assistent von VaraaAi seine Antworten?",
      a: "Er antwortet anhand der aktuellen Leistungen und Produkte des Salons. Halten Sie Namen, Preise und Produkte korrekt, denn die KI gibt genau das wieder, was auf Ihrer Salonseite steht.",
    },
    {
      q: "Wie erreicht eine Kundin einen Menschen, wenn der KI-Assistent eingeschaltet ist?",
      a: "Sie tippt jederzeit auf „Talk to the owner“. Sie bekommen eine Benachrichtigung und antworten selbst.",
    },
    {
      q: "Wie schalte ich automatische KI-Antworten auf Kundennachrichten ein?",
      a: "Öffnen Sie „Nachrichten“, scrollen Sie zu „Message settings“ und setzen Sie den Haken bei „Enable AI assistant“. Die KI antwortet Kunden dann, solange Sie nicht da sind.",
    },
    {
      q: "Kann ich eine Schnellantwort vor dem Senden ändern?",
      a: "Ja. Die Schnellantworten liegen direkt unter dem Nachrichtenfeld, und Sie können den Text vor dem Senden bearbeiten. Mit „Add reply“ legen Sie außerdem eigene Vorlagen an, zum Beispiel auf Deutsch.",
    },
    {
      q: "Wie beantworte ich die Frage nach einem freien Termin am schnellsten?",
      a: "Tippen Sie unter dem Nachrichtenfeld auf die Schnellantwort „Available“, ergänzen Sie bei Bedarf eine Uhrzeit und senden Sie. Ist die Zeit vergeben, nehmen Sie „Fully booked“.",
    },
    {
      q: "Wie verpasse ich keine Kundennachricht mehr?",
      a: "Drücken Sie in „Message settings“ auf dem Gerät, das Sie täglich nutzen, „Enable notifications on this device“. Im Posteingang filtern Sie nach „Unread“ oder „Waiting“ und sehen sofort, wer wartet.",
    },
  ],
  related: ["khach-hang", "danh-gia-google", "dich-vu", "chat-voi-salon"],
};

export default article;

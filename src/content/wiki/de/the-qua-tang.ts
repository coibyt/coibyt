import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-qua-tang/${name}.webp`;
const shot = (name: string) => `/wiki/the-qua-tang/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-gutschein-online-kaufen",
  lesson: "the-qua-tang",
  category: "booking",
  title: "Salon-Gutschein online kaufen: auf der Website des Salons bestellen und im Salon einlösen",
  metaTitle: "Salon-Gutschein online kaufen und im Salon einlösen",
  metaDescription:
    "Salon-Gutschein auf der Website des Salons kaufen: Karte wählen, Code und QR-Code per E-Mail erhalten, wann der Gutschein aktiv ist und wie Sie ihn einlösen.",
  keyword: "Salon-Gutschein online kaufen",
  keywords: [
    "Gutschein Kosmetikstudio",
    "Spa-Gutschein online kaufen",
    "Gutschein Nagelstudio",
    "Salon-Gutschein einlösen",
    "Gutscheincode Salon",
    "Beauty-Gutschein für Mama",
  ],
  excerpt: "Auf der Website des Salons einen Gutschein wählen, in einer Minute kaufen, Code und QR-Code per E-Mail erhalten und an die beschenkte Person weiterleiten.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("nguoi-nhan-the-qua-tang-lam-dep-qua-email"),
    alt: "Eine junge Frau mit kurzen Haaren im cremefarbenen Pullover sitzt in einem Salon und lächelt erfreut auf ihr Handy, darüber ein leuchtendes goldenes Geschenksymbol",
  },
  takeaways: [
    "Gutscheine werden im Bereich **„Gift cards“** auf der Website des Salons verkauft. Jede Karte zeigt Leistung, Rabatt, Gültigkeit und Preis.",
    "„Buy this card“ drücken, Name und E-Mail eintragen, dann auf die Kaufen-Schaltfläche drücken. Gutscheincode und QR-Code kommen sofort per E-Mail.",
    "Der Gutschein gilt erst, **wenn der Salon Ihre Zahlung bestätigt** hat.",
    "Zum Verschenken **leiten Sie die E-Mail** mit dem Code an die beschenkte Person weiter.",
    "Im Salon zeigen Sie den QR-Code oder lesen den Gutscheincode vor. Das Team prüft ihn und bucht eine Nutzung ab.",
  ],
  intro: [
    "Einen Salon-Gutschein online zu kaufen ist ein einfaches Geschenk zum Geburtstag einer Freundin oder als Dankeschön an die Mutter: Die Beschenkte bekommt eine Behandlung im Salon, und Sie müssen weder Kleidergröße noch Lippenstiftfarbe erraten. Bei Salons, die VaraaAi nutzen, kaufen Sie den Gutschein direkt auf der Website des Salons und haben den Code in etwa einer Minute per E-Mail.",
    "Diese Anleitung folgt der Lektion „Buy and use a gift card“ der VaraaAi Academy. Sie erfahren, wo Sie die Gutscheine finden, was Sie vor dem Kauf lesen sollten, warum der Gutschein nicht immer sofort mit dem Code funktioniert und was die beschenkte Person im Salon tut.",
  ],
  sections: [
    {
      id: "was-ein-gutschein-ist",
      title: "Was ein Salon-Gutschein ist",
      blocks: [
        { p: "Es ist eine Karte, die der Salon selbst ausgibt und auf seiner eigenen Website verkauft. Jeder Gutschein gehört zu einer Leistung des Salons und zu einem Rabatt auf diese Leistung. Eine Plastikkarte braucht niemand: Wer den Gutschein hat, hat einen Gutscheincode und einen QR-Code in einer E-Mail." },
        { p: "Weil jeder Gutschein zu einem Salon gehört, wird er in dem Salon eingelöst, bei dem er gekauft wurde. Wählen Sie für ein Geschenk also einen Salon, der für die beschenkte Person gut erreichbar ist, und eine Leistung, die ihr wirklich gefällt." },
        { img: { src: img("khach-thu-gian-o-spa-voi-the-qua-tang-lam-dep"), alt: "Eine Frau im weißen Bademantel entspannt an einem von Kerzen beleuchteten Spa-Becken, während eine Mitarbeiterin in schwarzer Kleidung ein Tablett mit Tee bringt", caption: "Eine Behandlung im Salon ist ein Geschenk, das sich sofort genießen lässt." } },
        { note: "Die Bildschirmfotos zeigen die englische Version. Die Gutscheinseiten der Salon-Websites erscheinen auch in der deutschen Ansicht noch auf Englisch, deshalb stehen die Beschriftungen in dieser Anleitung auf Englisch.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "gutschein-lesen",
      title: "Vor dem Kauf den Gutschein genau lesen",
      blocks: [
        { p: "Der Tipp der Lektion: Prüfen Sie vor dem Kauf, wie lange der Gutschein gilt und wie oft er genutzt werden kann. Jede Karte im Bereich „Gift cards“ zeigt die folgenden Angaben." },
        {
          table: {
            head: ["Auf der Karte", "Was es bedeutet"],
            rows: [
              ["Leistung", "Für welche Leistung des Salons der Gutschein gilt, zum Beispiel eine Gel-Maniküre"],
              ["Rabatt", "Wie viel Prozent auf diese Leistung es gibt"],
              ["Gültigkeit", "Wie lange der Gutschein genutzt werden kann. Im Video der Lektion gilt die Beispielkarte 90 Tage ab Aktivierung"],
              ["Anzahl der Nutzungen", "Wie oft der Gutschein eingelöst werden kann. Die Beispielkarte im Video erlaubt 1 Nutzung"],
              ["Preis", "Was Sie dem Salon für den Gutschein zahlen"],
            ],
          },
        },
        { note: "Die Gültigkeit übersehen Schenkende am häufigsten. Ist die beschenkte Person viel unterwegs oder wohnt weiter weg, wählen Sie einen Gutschein, der lange genug gilt, und nennen Sie beim Überreichen das Ablaufdatum.", kind: "tip", title: "Aus der Praxis" },
      ],
    },
    {
      id: "aktivierung",
      title: "Code da, aber der Gutschein funktioniert noch nicht: die Aktivierung",
      blocks: [
        { p: "Nach dem Kauf kommt der Gutscheincode sofort per E-Mail. Den Code zu haben heißt aber noch nicht, dass der Gutschein schon gilt. Er wird aktiviert, sobald der Salon Ihre Zahlung bestätigt; das sagt auch der Dankesbildschirm nach dem Kauf." },
        { p: "Die sinnvolle Reihenfolge ist deshalb: kaufen, an den Salon zahlen, auf die Bestätigung warten und erst dann den Gutschein weitergeben. Wissen Sie nicht, wie der Salon die Zahlung annimmt, fragen Sie direkt im [Chat mit dem Salon](lesson:chat-voi-salon) oder rufen Sie die Nummer auf seiner Seite an." },
        { note: "Leiten Sie die E-Mail nicht kurz vor dem Termin der beschenkten Person weiter, wenn der Salon Ihre Zahlung noch nicht bestätigt hat. Ein nicht aktivierter Gutschein lässt sich nicht einlösen, und die Beschenkte steht ratlos am Empfang.", kind: "warn", title: "Erst verschenken, wenn er aktiv ist" },
      ],
    },
    {
      id: "verschenken-und-einloesen",
      title: "Den Gutschein verschenken und im Salon einlösen",
      blocks: [
        { p: "Verschenken heißt hier: eine E-Mail weiterleiten. Die E-Mail nach dem Kauf enthält Gutscheincode und QR-Code. Leiten Sie die ganze E-Mail mit ein paar eigenen Worten an die beschenkte Person weiter, und sie hat alles, was sie im Salon braucht." },
        { p: "Im Salon zeigen Sie oder die beschenkte Person den QR-Code zum Scannen oder lesen den Gutscheincode vor. Das Team prüft den Code auf dem Salonbildschirm: welcher Gutschein es ist, ob er aktiv ist, wie viele Nutzungen übrig sind und wann er abläuft. Dann wird eine Nutzung erfasst und vom Gutschein abgezogen." },
        { img: { src: shot("staff-record-a-use-on-gift-card"), alt: "Englischer Salonbildschirm zum Prüfen und Einlösen eines Gutscheins mit einem aktiven Gutschein für eine Gel-Maniküre, verbleibenden Nutzungen, Ablaufdatum und der Schaltfläche zum Erfassen einer Nutzung", caption: "Das sieht das Team, nachdem es den Gutscheincode geprüft hat." } },
        { p: "Die beschenkte Person sollte vor dem Besuch buchen. Sie kann bei genau diesem Salon [einen Beauty-Termin online buchen](lesson:dat-lich-online): Im Schritt mit den Daten gibt es das Feld „Discount code“, das Rabatt- und Gutscheincodes annimmt, und daneben „Apply“." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen mit einem Salon-Gutschein",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Die Website des Salons hat keinen Bereich „Gift cards“", "Dieser Salon verkauft noch keine Gutscheine auf seiner Website. Fragen Sie im Salon oder wählen Sie einen anderen"],
              ["Nach dem Kauf kommt keine E-Mail", "Spam-Ordner und die eingegebene E-Mail-Adresse prüfen. Der Gutscheincode steht auch auf dem Dankesbildschirm, notieren Sie ihn"],
              ["Im Salon heißt es, der Gutschein sei nicht aktiv", "Der Salon hat die Zahlung noch nicht bestätigt. Schließen Sie die Zahlung mit dem Salon ab, damit er aktiviert werden kann"],
              ["Die beschenkte Person kann den QR-Code nicht öffnen", "Den Gutscheincode mit Buchstaben und Zahlen vorlesen, damit das Team ihn eintippt"],
              ["Sie möchten keine Telefonnummer angeben", "Das Telefonfeld ist freiwillig. Name und E-Mail genügen"],
              ["Der Gutschein soll für eine andere Leistung gelten", "Auf dem Gutschein steht, für welche Leistung er gilt. Fragen Sie den Salon vor dem Besuch, wenn Sie tauschen möchten"],
            ],
          },
        },
        { p: "Geht die beschenkte Person regelmäßig in denselben Salon, kann sie dort auch nach der [Treuekarte](lesson:the-thanh-vien) fragen und nach jedem Besuch Stempel sammeln. Ein Gutschein ist ein Geschenk für einen Anlass; eine Treuekarte begleitet die Kundin auf Dauer." },
        { note: "Salons legen Gutscheinvorlagen an, bestätigen Zahlungen und prüfen Codes im Dashboard. Mehr dazu in der Lektion für Salonbetreiber [Gutscheine](lesson:the-qua-tang-salon).", kind: "info", title: "Sie führen einen Salon?" },
      ],
    },
  ],
  howTo: {
    title: "Salon-Gutschein online kaufen und einlösen: die Schritte",
    id: "gutschein-schritte",
    after: "gutschein-lesen",
    lead: "Die ersten vier Schritte passieren auf der Website des Salons, die letzten zwei sind das Weitergeben und das Einlösen.",
    steps: [
      {
        name: "Website des Salons öffnen und „Gift cards“ suchen",
        text: "Öffnen Sie die Website des Salons, bei dem Sie kaufen möchten, und scrollen Sie zu „Gift cards“. Jede Karte zeigt Leistung, Rabatt, Gültigkeit und Preis. Lesen Sie alles und wählen Sie dann den Gutschein, der Ihnen gefällt.",
        image: { src: shot("choose-gift-card-on-salon-website"), alt: "Englischer Gutscheinbereich einer Salon-Website mit hervorgehobenem Gutschein für eine Gel-Maniküre: 20 Prozent Rabatt, 90 Tage gültig, 36 Euro und eine Kaufen-Schaltfläche" },
      },
      {
        name: "Auf „Buy this card“ drücken",
        text: "Die Schaltfläche „Buy this card“ steht direkt unter dem Preis. Ein Druck darauf öffnet in der Karte die Felder für Ihre Daten.",
        image: { src: shot("press-buy-this-card"), alt: "Gutschein für eine Gel-Maniküre auf der Salon-Website mit der golden hervorgehobenen englischen Kaufen-Schaltfläche unter dem Preis" },
      },
      {
        name: "Daten eintragen und kaufen",
        text: "Geben Sie Name und E-Mail ein. Die Telefonnummer ist freiwillig, das Feld heißt „Phone (optional)“. Tippen Sie die E-Mail sorgfältig, denn dorthin geht der Gutscheincode, und drücken Sie dann die Kaufen-Schaltfläche.",
        image: { src: shot("fill-in-name-email-and-buy"), alt: "Englisches Kaufformular für den Gutschein mit den golden hervorgehobenen Feldern für Name, E-Mail und freiwillige Telefonnummer über der Kaufen-Schaltfläche" },
      },
      {
        name: "Gutscheincode notieren und die E-Mail öffnen",
        text: "Der Bildschirm zeigt „Thanks for buying a gift card!“ und Ihren Gutscheincode. Gleichzeitig kommen Code und QR-Code per E-Mail. Der Gutschein wird aktiv, sobald der Salon die Zahlung bestätigt.",
        image: { src: shot("thanks-for-buying-a-gift-card-code"), alt: "Englische Dankesnachricht nach dem Gutscheinkauf mit dem Gutscheincode und dem Hinweis, dass der Gutschein nach Bestätigung der Zahlung durch den Salon aktiv wird" },
      },
      {
        name: "Die E-Mail an die beschenkte Person weiterleiten",
        text: "Ist der Gutschein ein Geschenk, leiten Sie die E-Mail mit dem Code an die beschenkte Person weiter. Sagen Sie ihr, für welche Leistung und welchen Salon er gilt und wann er abläuft.",
      },
      {
        name: "Im Salon: QR-Code zeigen oder Gutscheincode vorlesen",
        text: "Im Salon zeigt die Person mit dem Gutschein dem Team den QR-Code oder liest den Code vor. Das Team prüft den Code und erfasst eine Nutzung auf dem Gutschein.",
        image: { src: shot("staff-check-gift-card-code"), alt: "Englischer Salonbildschirm zum Prüfen und Einlösen eines Gutscheins mit dem golden hervorgehobenen Feld für den Gutscheincode über der Prüfen-Schaltfläche" },
      },
    ],
  },
  faq: [
    {
      q: "Wo kaufe ich den Gutschein eines Salons?",
      a: "Im Bereich „Gift cards“ auf der Website des Salons. Gutschein wählen, „Buy this card“ drücken, Name und E-Mail eintragen und kaufen. Das dauert etwa eine Minute.",
    },
    {
      q: "Wie wird ein Salon-Gutschein im Salon eingelöst?",
      a: "Wer den Gutschein hat, zeigt dem Team den QR-Code oder liest den Gutscheincode vor. Das Team prüft den Code und erfasst eine Nutzung, die vom Gutschein abgezogen wird.",
    },
    {
      q: "Kann ich den Gutschein gleich nach dem Kauf nutzen?",
      a: "Nicht unbedingt. Gutscheincode und QR-Code kommen direkt nach dem Kauf per E-Mail, aktiviert wird der Gutschein aber erst, wenn der Salon Ihre Zahlung bestätigt hat.",
    },
    {
      q: "Wie verschenke ich einen Gutschein an jemand anderen?",
      a: "Leiten Sie die E-Mail mit Gutscheincode und QR-Code an die beschenkte Person weiter. Im Salon zeigt sie den QR-Code oder liest den Code vor, genau wie Sie es tun würden.",
    },
    {
      q: "Läuft ein Salon-Gutschein ab?",
      a: "Ja. Jeder Gutschein zeigt, wie lange er gilt und wie oft er genutzt werden kann, so wie der Salon es festgelegt hat. Prüfen Sie beides vor dem Kauf, besonders bei einem Geschenk.",
    },
    {
      q: "Muss ich für den Gutscheinkauf eine Telefonnummer angeben?",
      a: "Nein. Sie tragen Name und E-Mail ein; die Telefonnummer ist freiwillig. Am wichtigsten ist die E-Mail, denn dorthin wird der Gutscheincode geschickt.",
    },
  ],
  related: ["the-thanh-vien", "theo-doi-salon", "hoa-don", "dat-lich-online"],
};

export default article;

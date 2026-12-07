import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/theo-doi-salon/${name}.webp`;
const shot = (name: string) => `/wiki/theo-doi-salon/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-folgen-angebote-produkte-kaufen",
  lesson: "theo-doi-salon",
  category: "booking",
  title: "Einem Salon folgen für Angebote: neue Looks im Feed sehen und Pflegeprodukte des Salons kaufen",
  metaTitle: "Salon folgen für Angebote, neue Looks und Produkte",
  metaDescription:
    "So folgen Sie bei VaraaAi einem Salon, um Angebote und neue Looks im Feed zu sehen, und kaufen seine Produkte: Warenkorb, Zahlungsarten, Abholung im Salon.",
  keyword: "Salon folgen für Angebote",
  keywords: [
    "Angebote vom Stammsalon",
    "Neuigkeiten vom Kosmetikstudio",
    "Salonprodukte online kaufen",
    "Nagelöl im Nagelstudio kaufen",
    "einem Salon nicht mehr folgen",
    "Produkte im Salon abholen",
  ],
  excerpt: "„Folgen“ drücken, damit Angebote und neue Looks Ihres Stammsalons in Ihrem Feed erscheinen, und Pflegeprodukte zur Abholung im Salon bestellen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-xem-bang-tin-salon-tren-dien-thoai"),
    alt: "Eine junge Frau mit langen welligen Haaren im cremefarbenen Pullover sitzt am Fenster auf dem Sofa und schaut lächelnd auf ihr Handy",
  },
  takeaways: [
    "Die Schaltfläche **„Folgen“** steht auf der Salonseite unter „Book now“. Nach dem Drücken zeigt sie „Gefolgt“.",
    "Neue Beiträge der Salons, denen Sie folgen, erscheinen in Ihrem **Feed**: Tippen Sie oben auf Ihren Namen und wählen Sie „Neuigkeiten“.",
    "Verkauft der Salon Produkte, hat seine Seite eine Schaltfläche **„Products“**, die den Shop des Salons öffnet.",
    "Bei der Bestellung wählen Sie eine von drei Zahlungsarten: im Salon, per Überweisung oder nach Absprache mit dem Salon.",
    "Produkte werden **im Salon abgeholt**. Der Salon meldet sich, um eine Zeit zu vereinbaren.",
  ],
  intro: [
    "Haben Sie einen Lieblingssalon, möchten Sie früh wissen, wenn es ein Angebot, einen neuen Look oder Neuigkeiten gibt. Einem Salon folgen, um solche Angebote nicht zu verpassen, kostet bei VaraaAi nur einen Tipp, und für Sie ändert sich nur eins: Von da an erscheinen die neuen Beiträge des Salons von selbst in Ihrem Feed.",
    "Diese Anleitung folgt der Lektion „Follow salons, your feed and the shop“ der VaraaAi Academy. Sie erfahren, wo Sie auf Folgen drücken, wie Sie Ihren Feed lesen und wie Sie die Pflegeprodukte eines Salons bestellen, vom Warenkorb bis zur Abholung im Salon.",
  ],
  sections: [
    {
      id: "warum-folgen",
      title: "Warum es sich lohnt, einem Salon zu folgen",
      blocks: [
        { p: "Folgen verpflichtet Sie zu nichts. Es bucht nichts für Sie und kostet nichts. Es ändert nur Ihren Feed: Was der Salon veröffentlicht, kommt zu Ihnen, ohne dass Sie die Seite jedes Salons einzeln besuchen müssen." },
        { p: "Das passt zu drei Arten von Kundinnen und Kunden:" },
        {
          ul: [
            "Wer einen **Stammsalon** hat und dessen Rabatte nicht verpassen will.",
            "Wer **einige Salons vergleicht** und vor der Wahl sehen möchte, was jeder veröffentlicht.",
            "Wer im Salon oft **Pflegeprodukte kauft** und wissen will, wenn etwas Neues da ist.",
          ],
        },
        { note: "Wenn Sie [die VaraaAi-App installieren](lesson:cai-app), haben Sie Ihren Feed direkt in der App. Öffnen, und Sie sehen Angebote, neue Looks und Neuigkeiten der Salons, denen Sie folgen.", kind: "tip", title: "Schneller zum Feed" },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi. Die deutschen Seiten sind genauso aufgebaut. „Folgen“, „Gefolgt“ und die Menüpunkte erscheinen auf Deutsch, Feed und Shop noch auf Englisch; hier steht jeweils die Beschriftung der deutschen Ansicht.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "was-im-feed-steht",
      title: "Was Sie in Ihrem Feed finden",
      blocks: [
        { p: "Die Feed-Seite zeigt die neuesten Beiträge der Salons, denen Sie folgen. Oben steht eine Reihe mit der Überschrift „Salons you follow“ und den Logos der Salons. Darunter folgen die Beiträge, jeweils mit Salonname und dem Zeitpunkt der Veröffentlichung." },
        { p: "Die Beiträge gehören meist zu den drei Arten, die die Lektion nennt: Angebote, neue Looks und Neuigkeiten aus dem Salon. Der Angebotsbeitrag im Video der Lektion trägt die Markierung „Offer“, einen kurzen Text und ein Foto, direkt darunter die Schaltfläche „Book now“." },
        { img: { src: shot("salon-offer-post-in-feed"), alt: "Englischer Angebotsbeitrag von Lumi Beauty Paris im Feed, golden hervorgehoben, mit einem Text zu einem Gel-Rabatt im Dezember, einem Spa-Foto und einer Schaltfläche zum Buchen darunter", caption: "Ein Angebotsbeitrag eines Salons im Feed." } },
        { p: "Diese Schaltfläche macht den Feed nützlicher als eine gewöhnliche Nachrichtenseite. Salonangebote sind oft befristet, und Sie können in dem Moment buchen, in dem Sie das Angebot lesen, statt es liegen zu lassen und zu vergessen. Die Schritte danach sind dieselben wie beim [Beauty-Termin online buchen](lesson:dat-lich-online)." },
      ],
    },
    {
      id: "produkte-kaufen",
      title: "Produkte des Salons kaufen: Zahlung und Abholung",
      blocks: [
        { p: "Viele Salons verkaufen auch Pflegeprodukte für zu Hause zwischen den Terminen, etwa Nagelöl. Bei VaraaAi liegen sie im Shop des Salons, den Sie mit der Schaltfläche „Products“ auf seiner Seite öffnen. Sie bestellen online und holen im Salon ab; einen Versand gibt es nicht." },
        { p: "Bei der Bestellung wählen Sie eine von drei Zahlungsarten:" },
        {
          table: {
            head: ["Zahlung", "So funktioniert es", "Passt, wenn"],
            rows: [
              ["„Pay at the salon“", "Bar oder mit Karte bei der Abholung", "Sie bald im Salon sind, zum Beispiel am Termintag"],
              ["„Bank transfer“", "Die Kontodaten kommen direkt nach der Bestellung", "Sie im Voraus zahlen möchten oder jemand anderes abholt"],
              ["„Talk to the salon“", "Die Zahlung im Chat mit dem Salon absprechen", "Sie vorher einen besonderen Wunsch klären möchten"],
            ],
          },
        },
        { note: "Im Feld „Note for the salon“ sagen Sie am besten, wann Sie abholen möchten. Im Video der Lektion schreibt die Kundin, dass sie am Samstagnachmittag vorbeikommt. Eine solche Notiz hilft dem Salon, die Bestellung bereitzulegen, und erspart eine Rückfrage.", kind: "tip", title: "Bei der Bestellung eine Notiz dazuschreiben" },
        { p: "Nach der Bestellung meldet sich der Salon, um sie zu bestätigen und die Abholung zu vereinbaren. Am einfachsten ist meist, die Produkte beim nächsten Beauty-Termin mitzunehmen." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Folgen und Bestellen",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Sie möchten die Beiträge eines Salons nicht mehr sehen", "Oben auf Ihren Namen tippen, „Gefolgt“ öffnen und neben dem Salon auf „Unfollow“ drücken"],
              ["Ihr Feed ist leer", "Sie folgen noch keinem Salon, oder Ihre Salons haben noch nichts veröffentlicht. Salonseite öffnen und „Folgen“ drücken"],
              ["Sie wissen nicht, ob Sie einem Salon schon folgen", "Seine Seite öffnen: „Gefolgt“ heißt ja, „Folgen“ heißt nein"],
              ["Auf der Salonseite gibt es keine Schaltfläche „Products“", "Der Salon hat vielleicht keinen Shop bei VaraaAi eröffnet. Fragen Sie im Salon, wenn Sie etwas kaufen möchten"],
              ["Sie haben vor dem Kauf eine Frage zu einem Produkt", "Auf der Salonseite „Mit dem Salon chatten“ nutzen"],
              ["Sie haben bestellt, wissen aber nicht, wann Sie abholen", "Warten, bis der Salon sich mit einer Abholzeit meldet"],
            ],
          },
        },
        { p: "Bei Fragen zu Inhaltsstoffen, zur Anwendung oder dazu, welches Produkt zu Ihren Nägeln oder Haaren passt, [schreiben Sie dem Salon](lesson:chat-voi-salon) vor der Bestellung. Wer Sie behandelt, weiß am besten, was Sie verwenden sollten." },
      ],
    },
    {
      id: "stammkundin",
      title: "Folgen, Treuekarte und Bewertung: drei Gewohnheiten von Stammkunden",
      blocks: [
        { p: "Folgen bringt Ihnen die Neuigkeiten des Salons. Die beiden anderen Gewohnheiten bringen Belohnung und eine Stimme. Mit einer [Treuekarte](lesson:the-thanh-vien) bringt jeder Besuch einen Stempel, und eine volle Karte bringt Rabatt. Nach jedem Termin können Sie [eine Bewertung schreiben](lesson:viet-danh-gia), damit der Salon weiß, was Ihnen gefallen hat." },
        { note: "Salons eröffnen ihren Shop, bestätigen Bestellungen und benachrichtigen Kundinnen und Kunden per E-Mail aus dem Dashboard. Mehr dazu in der Lektion [Produkte verkaufen und Bestellungen verwalten](lesson:san-pham-don-hang).", kind: "info", title: "Sie führen einen Salon?" },
      ],
    },
  ],
  howTo: {
    title: "Einem Salon folgen, den Feed lesen und Produkte kaufen: die Schritte",
    id: "folgen-schritte",
    after: "warum-folgen",
    lead: "Die ersten vier Schritte sind Folgen und Feed lesen. Die letzten vier brauchen Sie nur, wenn Sie Produkte des Salons kaufen möchten.",
    steps: [
      {
        name: "Salonseite öffnen und „Folgen“ drücken",
        text: "Suchen Sie den Salon auf der [Suchseite](/search) und öffnen Sie seine Seite. Die Schaltfläche „Folgen“ mit dem Herz steht direkt unter „Book now“. Ein Druck genügt.",
        image: { src: shot("press-follow-on-salon-page"), alt: "Englische Seite von Lumi Beauty Paris bei VaraaAi mit der golden hervorgehobenen Folgen-Schaltfläche mit Herz unter der Schaltfläche zum Buchen" },
      },
      {
        name: "Prüfen, ob die Schaltfläche jetzt „Gefolgt“ zeigt",
        text: "Nach dem Drücken wechselt die Schaltfläche zu „Gefolgt“. Sehen Sie das, folgen Sie dem Salon, und seine neuen Beiträge erscheinen ab jetzt in Ihrem Feed.",
        image: { src: shot("button-changes-to-following"), alt: "Englische Salonseite nach dem Folgen mit der golden hervorgehobenen Schaltfläche für gefolgt neben der Produkte-Schaltfläche und über der Fanpage" },
      },
      {
        name: "Den Feed öffnen",
        text: "Tippen Sie oben auf Ihren Namen und wählen Sie „Neuigkeiten“. Diese Seite sammelt die neuesten Beiträge aller Salons, denen Sie folgen, an einem Ort.",
        image: { src: shot("open-feed-from-account-menu"), alt: "Englische Feed-Seite bei VaraaAi mit hervorgehobener Konto-Schaltfläche, der Reihe der gefolgten Salons und dem ersten Salonbeitrag darunter" },
      },
      {
        name: "Beiträge lesen und direkt darunter buchen",
        text: "Scrollen Sie durch Angebote, neue Looks und Neuigkeiten. Passt ein Angebot, drücken Sie unter dem Beitrag „Book now“ und buchen gleich, ohne zur Salonseite zurückzugehen.",
        image: { src: shot("book-now-under-feed-post"), alt: "Salonbeitrag im Feed mit der golden hervorgehobenen lila Schaltfläche zum Buchen über den englischen Schaltflächen zum Liken, Kommentieren und Teilen" },
      },
      {
        name: "Auf der Salonseite „Products“ drücken",
        text: "Für Pflegeprodukte öffnen Sie die Salonseite und drücken „Products“. Der Shop des Salons öffnet sich, mit Foto, Name und Preis für jeden Artikel.",
        image: { src: shot("press-products-salon-shop"), alt: "Englische Seite von Lumi Beauty Paris mit der golden hervorgehobenen Produkte-Schaltfläche neben der Schaltfläche für gefolgt" },
      },
      {
        name: "Auf das Taschensymbol beim gewünschten Produkt tippen",
        text: "Jedes Produkt hat auf seinem Foto ein Taschensymbol. Ein Tipp darauf legt den Artikel in den Warenkorb. Haben Sie alles, tippen Sie unten im Bildschirm auf die Tasche, um die Auswahl zu prüfen.",
        image: { src: shot("tap-bag-icon-on-product"), alt: "Englischer Shop des Salons mit hervorgehobenem Nagelöl Lumi 15 ml für 18 Euro und dem Taschensymbol in der Ecke des Produktfotos" },
      },
      {
        name: "„Continue to checkout“ drücken und die Zahlungsart wählen",
        text: "Drücken Sie im Warenkorb „Continue to checkout“. Wählen Sie eine der drei Zahlungsarten: im Salon bei der Abholung, per Überweisung oder nach Absprache im Chat mit dem Salon. Schreiben Sie bei Bedarf etwas in „Note for the salon“.",
        image: { src: shot("choose-how-to-pay-for-order"), alt: "Englischer Bestellschritt mit drei golden hervorgehobenen Zahlungsarten: im Salon zahlen, Überweisung und Absprache mit dem Salon" },
      },
      {
        name: "„Place order“ drücken",
        text: "Prüfen Sie die Bestellung und drücken Sie „Place order“. Der Bildschirm zeigt „Order placed!“ mit Übersicht und Gesamtbetrag. Der Salon meldet sich, um die Abholung zu vereinbaren.",
        image: { src: shot("order-placed-collect-at-salon"), alt: "Golden hervorgehobene englische Bestätigung der Bestellung mit dem Hinweis, dass der Salon sich zur Bestätigung und Abholung meldet, darunter Bestellung und Gesamtbetrag" },
      },
    ],
  },
  faq: [
    {
      q: "Was bringt es, bei VaraaAi einem Salon zu folgen?",
      a: "Die neuen Beiträge des Salons erscheinen in Ihrem Feed, darunter Angebote, neue Looks und Neuigkeiten. Sie erfahren von einer Aktion Ihres Stammsalons, ohne seine Seite zu besuchen.",
    },
    {
      q: "Wo ist die Schaltfläche zum Folgen?",
      a: "Auf der Salonseite direkt unter „Book now“; in der deutschen Ansicht heißt sie „Folgen“. Nach dem Drücken wechselt sie zu „Gefolgt“.",
    },
    {
      q: "Wie folge ich einem Salon nicht mehr?",
      a: "Tippen Sie oben auf Ihren Namen, öffnen Sie „Gefolgt“ und drücken Sie neben dem Salon, dessen Beiträge Sie nicht mehr sehen möchten, auf „Unfollow“.",
    },
    {
      q: "Wo hole ich Produkte aus dem Shop eines Salons ab?",
      a: "Im Salon. Sie bestellen online, und der Salon meldet sich danach, um eine Abholzeit zu vereinbaren.",
    },
    {
      q: "Wie kann ich Produkte eines Salons bezahlen?",
      a: "Auf drei Arten: im Salon bei der Abholung, per Überweisung oder nach Absprache mit dem Salon im Chat. Sie wählen beim Bestellen, was für Sie am einfachsten ist.",
    },
    {
      q: "Kostet das Folgen etwas oder bucht es automatisch Termine?",
      a: "Nein. VaraaAi ist für Kundinnen und Kunden kostenlos, und Folgen bringt nur die Beiträge des Salons in Ihren Feed. Ein Termin entsteht erst, wenn Sie selbst buchen und bestätigen.",
    },
  ],
  related: ["the-thanh-vien", "the-qua-tang", "hoa-don", "chat-voi-salon"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/hoa-don/${name}.webp`;
const shot = (name: string) => `/wiki/hoa-don/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "salon-rechnung-per-qr-code-handy",
  lesson: "hoa-don",
  category: "booking",
  title: "Salon-Rechnung per QR-Code: den Beleg an der Kasse oder per E-Mail aufs Handy holen",
  metaTitle: "Salon-Rechnung per QR-Code: Ihr Beleg auf dem Handy",
  metaDescription:
    "So bekommen Sie die Salon-Rechnung per QR-Code: Code am Salonbildschirm scannen, Leistungen, MwSt. und Summe lesen, Link speichern oder Rechnung per E-Mail.",
  keyword: "Salon-Rechnung per QR-Code",
  keywords: [
    "digitale Rechnung vom Friseur",
    "Quittung per QR-Code scannen",
    "Rechnung Kosmetikbehandlung für den Arbeitgeber",
    "Salon-Rechnung per E-Mail",
    "Friseurrechnung speichern",
    "elektronische Rechnung Kosmetikstudio",
  ],
  excerpt: "Beim Bezahlen den QR-Code am Bildschirm des Salons scannen, und die Rechnung öffnet sich auf dem Handy. Nicht mehr an der Kasse? Lassen Sie sie per E-Mail schicken.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-thanh-toan-tai-quay-salon-va-nhan-hoa-don-tren-dien-thoai"),
    alt: "Eine Frau mit Handy in der Hand steht am Empfangstresen eines Salons, ihr gegenüber eine lächelnde blonde Rezeptionistin, auf dem Tresen ein Kartenterminal",
  },
  takeaways: [
    "Bitten Sie beim Bezahlen an der Kasse das Team, auf dem Bildschirm des Salons **„Show QR code“** zu drücken.",
    "Öffnen Sie die Handykamera und scannen Sie den Code: Die Rechnung öffnet sich sofort im Browser.",
    "Die Rechnung zeigt Salonname, Rechnungsnummer, Datum und Uhrzeit, Leistungen, Steuer, Gesamtbetrag und Zahlungsart.",
    "**Machen Sie einen Screenshot** oder **speichern Sie den Link**, um sie jederzeit wieder anzusehen.",
    "Nicht mehr an der Kasse? Lassen Sie sich die Rechnung vom Team per E-Mail schicken und tippen Sie auf den Link in der E-Mail.",
  ],
  intro: [
    "Ein Papierbeleg vom Beauty-Termin steckt ein paar Tage in der Manteltasche und ist dann weg, genau wenn Sie Ihre Ausgaben prüfen oder ihn beim Arbeitgeber einreichen möchten. In Salons, die VaraaAi nutzen, bekommen Sie die Salon-Rechnung per QR-Code: einmal an der Kasse scannen, und die Rechnung ist auf Ihrem Handy.",
    "Diese Anleitung folgt der Lektion „Open your invoice with a QR code“ der VaraaAi Academy. Sie erfahren, welche Schaltfläche das Team drückt, wie Sie den Code scannen, was die einzelnen Teile der Rechnung bedeuten, wie Sie sie aufbewahren, damit Sie sie wiederfinden, und was zu tun ist, wenn Sie nicht mehr an der Kasse stehen.",
  ],
  sections: [
    {
      id: "wofuer-die-rechnung",
      title: "Wofür eine Rechnung auf dem Handy gut ist",
      blocks: [
        { p: "Die Lektion nennt zwei Gründe, warum Kundinnen und Kunden die Rechnung behalten möchten: um sie später zu prüfen und um sie beim Arbeitgeber einzureichen. Das Erste kennt jeder, der seine Ausgaben im Blick behält: was beim letzten Mal gemacht wurde, was es gekostet hat, wie bezahlt wurde. Das Zweite betrifft alle, deren Arbeitgeber einen Teil der Kosten übernimmt und dafür einen Beleg braucht." },
        { p: "Beides ist einfacher, wenn die Rechnung ein Link ist und kein Zettel. Ein Link knittert nicht und verblasst nicht, und weiterleiten dauert Sekunden." },
        { note: "Für die Rechnung brauchen Sie keine eigene App. In der Lektion scannt die normale Handykamera den Code, und die Rechnung öffnet sich im Browser.", kind: "info", title: "Was Sie brauchen" },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi. Der Bildschirm des Salons ist in der deutschen Ansicht genauso aufgebaut und noch englisch beschriftet, deshalb stehen seine Beschriftungen hier auf Englisch.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "rechnung-lesen",
      title: "Die Rechnung lesen: was die einzelnen Teile zeigen",
      blocks: [
        { p: "Die Rechnung liest sich von oben nach unten: wer verkauft hat, an wen, was und zu welchem Preis. Die Tabelle folgt der Beispielrechnung im Video der Lektion." },
        {
          table: {
            head: ["Teil der Rechnung", "Was er zeigt"],
            rows: [
              ["Salonname", "Name und Adresse des Ortes, an dem Sie behandelt wurden"],
              ["Rechnungsnummer, Datum und Uhrzeit", "Die Kennung der Rechnung und wann sie ausgestellt wurde. Nennen Sie diese Nummer, wenn Sie beim Salon zu einer Zahlung nachfragen"],
              ["Kleiner QR-Code oben", "Ein Code, mit dem Sie genau diese Rechnung später wieder öffnen"],
              ["Leistungen", "Jede Leistung mit Menge, Einzelpreis und Summe"],
              ["Steuer und Gesamtbetrag", "Zwischensumme, Mehrwertsteuer und der gezahlte Gesamtbetrag"],
              ["Zahlungsart", "Wie Sie bezahlt haben, zum Beispiel bar"],
            ],
          },
        },
        { img: { src: shot("vat-total-and-payment-method"), alt: "Englisches Ende der Rechnung auf dem Handy, golden hervorgehoben, mit Zwischensumme, 20 Prozent Mehrwertsteuer, Gesamtbetrag und der Zahlungsart bar", caption: "Steuer, Gesamtbetrag und Zahlungsart stehen am Ende der Rechnung." } },
        { p: "Überfliegen Sie die Rechnung, solange Sie noch an der Kasse stehen. Fehlt eine Leistung oder weicht der Betrag von dem ab, was Sie gerade bezahlt haben, lässt sich das jetzt viel leichter klären als ein paar Tage später." },
      ],
    },
    {
      id: "scannen-oder-e-mail",
      title: "An der Kasse scannen oder die Rechnung per E-Mail bekommen",
      blocks: [
        { p: "Die Rechnung erreicht Sie auf zwei Wegen, und beide führen zur selben Rechnungsseite." },
        {
          table: {
            head: ["Weg", "Was Sie tun", "Passt, wenn"],
            rows: [
              ["QR-Code an der Kasse scannen", "Das Team bitten, „Show QR code“ zu drücken, und mit der Handykamera scannen", "Sie mit dem Handy in der Hand an der Kasse stehen"],
              ["Per E-Mail", "Das Team bitten, die Rechnung per E-Mail zu schicken, E-Mail öffnen und auf den Link tippen", "Sie schon gegangen sind, der Akku leer ist oder jemand anderes für Sie bezahlt hat"],
            ],
          },
        },
        { note: "Wenn Sie die Rechnung per E-Mail möchten, buchstabieren Sie Ihre Adresse langsam und lassen Sie sie sich vorlesen. Ein falsches Zeichen, und die Rechnung landet woanders.", kind: "tip", title: "E-Mail-Adresse deutlich buchstabieren" },
      ],
    },
    {
      id: "rechnung-aufbewahren",
      title: "Die Rechnung so aufbewahren, dass Sie sie wiederfinden",
      blocks: [
        { p: "Die Lektion schlägt zwei Wege vor: einen Screenshot oder den gespeicherten Link. Beide haben ihre Stärken." },
        {
          ul: [
            "**Screenshot:** am schnellsten und auch ohne Internetverbindung lesbar. Bei einer langen Rechnung brauchen Sie eventuell zwei Screenshots, damit Leistungen und Gesamtbetrag drauf sind.",
            "**Gespeicherter Link:** öffnet die vollständige Rechnung wieder. Legen Sie ein Lesezeichen im Browser an oder schicken Sie sich den Link selbst in einer Messenger-App.",
            "**Der QR-Code auf der Rechnung:** Die Rechnung trägt ihren eigenen Code zum erneuten Ansehen. Haben Sie den oberen Teil der Rechnung fotografiert, scannen Sie beim nächsten Mal einfach den Code auf diesem Bild.",
          ],
        },
        { img: { src: shot("services-and-prices-on-invoice"), alt: "Englische Rechnung auf dem Handy mit der golden hervorgehobenen Zeile für eine Gel-Maniküre mit Menge, Einzelpreis und Summe", caption: "Achten Sie beim Screenshot darauf, dass Leistungen und Gesamtbetrag zu sehen sind." } },
        { note: "Welche Belege ein Arbeitgeber zur Erstattung annimmt, hängt vom Unternehmen und vom Land ab. Fragen Sie vor dem Einreichen in der Buchhaltung nach, ob ein Link oder ein Screenshot der Rechnung genügt oder ob weitere Angaben vom Salon nötig sind.", kind: "warn", title: "Rechnung beim Arbeitgeber einreichen" },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen bei der Salon-Rechnung",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Das Team bietet den Code nicht an", "Sagen Sie, dass Sie die Rechnung möchten, und bitten Sie, auf dem Salonbildschirm „Show QR code“ zu drücken"],
              ["Die Kamera erkennt den Code nicht", "Das Handy etwas näher und ruhig halten, Spiegelungen auf dem Bildschirm vermeiden"],
              ["Es fällt Ihnen erst nach dem Gehen ein", "Den Salon kontaktieren und um die Rechnung per E-Mail bitten"],
              ["Sie haben die Rechnungsseite versehentlich geschlossen", "Den gespeicherten Link öffnen oder den QR-Code in Ihrem Screenshot der Rechnung scannen"],
              ["Eine Leistung fehlt oder ist falsch", "Sofort an der Kasse Bescheid sagen, damit der Salon es prüfen kann"],
            ],
          },
        },
        { p: "Um den Salon von zu Hause zu erreichen, können Sie bei VaraaAi [dem Salon schreiben](lesson:chat-voi-salon) oder seine Telefonnummer unter [Meine Buchungen](lesson:lich-hen-cua-toi) nachsehen. Dort stehen auch Datum, Uhrzeit und Preis jedes Termins." },
        { p: "Zahlen Sie mit einem [Gutschein](lesson:the-qua-tang) oder sammeln Sie Stempel auf einer [Treuekarte](lesson:the-thanh-vien), ist die Kasse auch der Moment, dem Team den Code dieser Karte zu zeigen." },
        { note: "Salons kassieren an der Kasse, schicken Rechnungen per E-Mail oder lassen Kundinnen und Kunden den QR-Code aus dem Dashboard scannen. Mehr dazu in der Lektion [Kasse und Rechnungen](lesson:thanh-toan-hoa-don).", kind: "info", title: "Sie führen einen Salon?" },
      ],
    },
  ],
  howTo: {
    title: "Salon-Rechnung per QR-Code öffnen: die Schritte",
    id: "rechnung-schritte",
    after: "wofuer-die-rechnung",
    lead: "Die ersten drei Schritte passieren an der Kasse und dauern weniger als eine Minute. Die übrigen gelten, wenn Sie nicht an der Kasse sind oder die Rechnung wieder öffnen möchten.",
    steps: [
      {
        name: "Das Team bitten, „Show QR code“ zu drücken",
        text: "Nach der Zahlung zeigt der Bildschirm des Salons „Payment confirmed“ mit Rechnungsnummer und Betrag. Bitten Sie das Team, „Show QR code“ zu drücken. Auf dem Bildschirm erscheint ein QR-Code zum Scannen.",
        image: { src: shot("salon-screen-payment-confirmed"), alt: "Englischer Salonbildschirm mit der Bestätigung der Zahlung, Rechnungsnummer und 45 Euro, darunter die Optionen zum Ansehen der Rechnung und das Feld für den E-Mail-Versand" },
      },
      {
        name: "Den Code mit der Handykamera scannen",
        text: "Öffnen Sie die Kamera Ihres Handys und richten Sie sie auf den QR-Code. Tippen Sie auf den Link, den das Handy vorschlägt. Die Rechnung öffnet sich sofort im Browser.",
        image: { src: shot("invoice-qr-code-on-salon-screen"), alt: "Golden hervorgehobener QR-Code auf dem Salonbildschirm mit der englischen Zeile darunter, dass die Kundin scannt, um die Rechnung herunterzuladen" },
      },
      {
        name: "Die Rechnung lesen",
        text: "Prüfen Sie oben Salonname, Rechnungsnummer, Datum und Uhrzeit. Weiter unten stehen Ihre Leistungen, die Steuer, der Gesamtbetrag und die Zahlungsart. Wirkt etwas falsch, fragen Sie gleich beim Team nach.",
        image: { src: shot("invoice-opens-on-phone-after-scan"), alt: "Golden hervorgehobener oberer Teil der Rechnung auf dem Handy mit Salonname, Adresse, Rechnungsnummer, Datum und Uhrzeit und einem kleinen QR-Code" },
      },
      {
        name: "Screenshot machen oder den Link speichern",
        text: "Machen Sie einen Screenshot der Rechnung oder speichern Sie den Link der Seite, damit Sie sie jederzeit wieder ansehen können. Müssen Sie sie beim Arbeitgeber einreichen, lässt sich der Link am einfachsten weiterleiten.",
      },
      {
        name: "Nicht an der Kasse: die Rechnung per E-Mail anfordern",
        text: "Sind Sie nicht an der Kasse, kann das Team Ihnen die Rechnung im Feld „Email the invoice“ per E-Mail schicken. Öffnen Sie die E-Mail und tippen Sie auf den Link, und die Rechnung öffnet sich genauso wie nach dem Scannen.",
        image: { src: shot("email-the-invoice-to-customer"), alt: "Englischer Salonbildschirm mit golden hervorgehobenem Feld für den E-Mail-Versand der Rechnung und der Senden-Schaltfläche, darunter die Schaltfläche für den QR-Code" },
      },
      {
        name: "Beim nächsten Mal den QR-Code auf der Rechnung scannen",
        text: "Die Rechnung trägt neben der Rechnungsnummer ihren eigenen kleinen QR-Code. Brauchen Sie sie wieder, scannen Sie diesen Code, statt nach dem alten Link zu suchen.",
        image: { src: shot("scan-to-view-this-invoice-qr"), alt: "Rechnung des Salons auf dem Handy mit dem golden hervorgehobenen kleinen QR-Code neben der Rechnungsnummer" },
      },
    ],
  },
  faq: [
    {
      q: "Wie bekomme ich die Rechnung an der Salonkasse aufs Handy?",
      a: "Bitten Sie das Team, auf dem Bildschirm des Salons „Show QR code“ zu drücken, öffnen Sie dann die Handykamera und scannen Sie den Code. Die Rechnung öffnet sich sofort im Browser.",
    },
    {
      q: "Was steht auf der Salon-Rechnung?",
      a: "Salonname, Rechnungsnummer, Datum und Uhrzeit, Ihre Leistungen, die Steuer, der Gesamtbetrag und die Zahlungsart. Das genügt, um sie aufzubewahren oder beim Arbeitgeber einzureichen.",
    },
    {
      q: "Ich bin schon aus dem Salon gegangen. Wie bekomme ich die Rechnung?",
      a: "Bitten Sie das Team, Ihnen die Rechnung per E-Mail zu schicken. Die E-Mail enthält einen Link; ein Tipp darauf zeigt die Rechnung, ohne dass Sie zurück in den Salon müssen.",
    },
    {
      q: "Wie finde ich eine alte Rechnung wieder?",
      a: "Öffnen Sie den Screenshot oder den gespeicherten Link. Die Rechnung trägt außerdem ihren eigenen QR-Code, den Sie beim nächsten Mal einfach scannen können.",
    },
    {
      q: "Brauche ich eine App, um den Rechnungscode zu scannen?",
      a: "In der Lektion scannt die normale Handykamera den Code, und die Rechnung öffnet sich im Browser. Sie brauchen nur Ihr Handy.",
    },
    {
      q: "Kann ich diese Rechnung beim Arbeitgeber einreichen?",
      a: "Die Rechnung zeigt Salonname, Rechnungsnummer, Leistungen, Steuer, Gesamtbetrag und Zahlungsart, und Sie können sie als Link oder Screenshot weiterleiten. Welche Belege Ihr Arbeitgeber annimmt, regelt er selbst; fragen Sie in der Buchhaltung nach.",
    },
  ],
  related: ["the-qua-tang", "the-thanh-vien", "theo-doi-salon", "lich-hen-cua-toi"],
};

export default article;

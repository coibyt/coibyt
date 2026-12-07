import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/doanh-thu-nhan-vien/${name}.webp`;
const shot = (name: string) => `/wiki/doanh-thu-nhan-vien/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "umsatz-pro-mitarbeiter-salon-trinkgeld-erfassen",
  lesson: "doanh-thu-nhan-vien",
  category: "salon",
  title: "Umsatz pro Mitarbeiter im Salon: das Team meldet nach jeder Kundin, die Inhaberin gibt frei und sieht Summen und Trinkgeld",
  metaTitle: "Umsatz pro Mitarbeiter im Salon erfassen, mit Trinkgeld",
  metaDescription:
    "Einnahmenberichte bei VaraaAi für Nagel-, Friseur- und Spa-Salons: Das Team meldet nach jeder Kundin, die Inhaberin gibt frei und sieht die Summe pro Person.",
  keyword: "Umsatz pro Mitarbeiter Salon",
  keywords: [
    "Einnahmenbericht Mitarbeiter",
    "Provision Nageldesignerin berechnen",
    "Trinkgeld im Salon erfassen",
    "Kassenabgleich bar und Karte am Abend",
    "Umsatzkontrolle im Nagelstudio",
    "Mitarbeiter an Berichte erinnern",
  ],
  excerpt: "Das Team meldet nach jeder Kundin mit „Report income“, was es kassiert hat. Die Inhaberin vergleicht in „Income management“ mit dem fälligen Betrag und gibt frei.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-tra-tien-tai-quay-salon-voi-nhan-vien"),
    alt: "Ein blonder Mann im Pullover und eine brünette Frau mit Handy lachen gemeinsam an einem hellen Holztresen neben einem großen Salonfenster",
  },
  takeaways: [
    "Das Team meldet direkt nach jeder Kundin: Buchung unter „Buchungen“ öffnen und **„Report income“** drücken.",
    "Der Betrag kommt ins passende Feld: bar, Bank oder Karte, MobilePay, online vorab bezahlt oder Gutschein. **„Fill in“** trägt den vollen Betrag ein.",
    "**Trinkgeld gehört der Mitarbeiterin**: Es wird nicht zum Umsatz des Salons gezählt, nur zur monatlichen Trinkgeldsumme.",
    "Die Inhaberin öffnet **„Income management“**, vergleicht jeden Bericht mit dem fälligen Betrag und drückt „Approve“ oder „Don't approve“, damit nachgebessert wird.",
    "Der Abschnitt **„By staff member“** zeigt, wie viel jede Person im gewählten Zeitraum eingenommen hat.",
  ],
  intro: [
    "Den Umsatz pro Mitarbeiter im Salon festzuhalten wird am Abend bei einer Frage am schwierigsten: Wie viel hat jede Nageldesignerin eingenommen, und war es bar oder mit Karte? Kassieren drei oder vier Personen, stimmen Bargeld in der Kasse, Geld auf dem Konto und das Gedächtnis jeder Einzelnen selten von allein überein. Die Lösung: Jede Zahlung wird erfasst, wenn sie passiert, von der Person, die sie gerade angenommen hat.",
    "Diese Anleitung folgt der Lektion „Staff income reports“ der VaraaAi Academy. Sie sehen, wie Mitarbeiter eine Buchung melden, wie die Inhaberin freigibt, wo Trinkgeld gezählt wird und wie Sie die Einnahmen jeder Person für einen Zeitraum ablesen.",
  ],
  sections: [
    {
      id: "warum-nach-jeder-kundin",
      title: "Warum das Team nach jeder Kundin die Einnahmen melden sollte",
      blocks: [
        { p: "In vielen Salons setzen sich zum Feierabend alle zusammen, jede liest ihre Zahlen vor, und die Inhaberin rechnet auf Papier zusammen. Das hängt nach einem langen Tag ganz am Gedächtnis. Eine Kundin, die halb bar und halb mit Karte zahlt, oder eine, die einen Gutschein einlöst, genügt, und die Summe stimmt nicht mehr." },
        { p: "Hängt der Bericht an der jeweiligen Buchung, wird die Kontrolle einfach. Die Buchung enthält den fälligen Betrag schon. Die Mitarbeiterin trägt nur ein, was die Kundin tatsächlich gezahlt hat und wie. Die Inhaberin muss niemanden nachfragen; sie sieht hin und gibt frei." },
        { p: "Fair ist es auch fürs Team. Trinkgeld wird für jede Person getrennt erfasst, und was jede im Zeitraum eingenommen hat, steht auf dem Bildschirm. Über ein Notizbuch muss niemand streiten." },
        { note: "Die Bildschirmfotos zeigen die englische Version von VaraaAi. Die deutschen Seiten sind genauso aufgebaut, und die Einnahmenberichte erscheinen auch in der deutschen Ansicht noch auf Englisch. Deshalb stehen die Beschriftungen hier auf Englisch in Anführungszeichen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "berichtsformular",
      title: "Was im Einnahmenbericht einer Mitarbeiterin steht",
      blocks: [
        { p: "Das Formular öffnet sich, wenn eine Mitarbeiterin in den Buchungsdetails „Report income“ drückt. Oben stehen Name der Kundin, Leistung und die Zeile „Due for this booking“ mit dem fälligen Betrag. Darunter folgen Felder für jede Art, wie die Kundin gezahlt haben kann:" },
        {
          table: {
            head: ["Feld", "Was eingetragen wird"],
            rows: [
              ["„Cash payment“", "Das Bargeld, das die Kundin übergeben hat"],
              ["„Bank / card payment“", "Was die Kundin per Bank oder Karte gezahlt hat"],
              ["„MobilePay payment“", "Was die Kundin mit MobilePay gezahlt hat"],
              ["„Paid online in advance“", "Was die Kundin vorab online gezahlt hat, mit dem Feld „Channel“ für den Zahlungsweg"],
              ["„Gift card 1“, „Gift card 2“", "Beträge, die per Gutschein bezahlt wurden. Der Gutscheincode ist freiwillig"],
              ["„Tip“", "Zusätzliches Geld der Kundin, das der Mitarbeiterin gehört"],
              ["„Note“", "Alles, was eine Erklärung braucht, etwa der Rabatt einer Stammkundin"],
            ],
          },
        },
        { img: { src: shot("cash-bank-card-mobilepay-payment"), alt: "Englischer Einnahmenbericht mit fälligen 70 Euro oben und golden umrandeten Feldern für Barzahlung, Bank- oder Kartenzahlung und MobilePay, jedes mit einer Schaltfläche zum Ausfüllen", caption: "Jedes Feld hat eine Schaltfläche „Fill in“, die den vollen fälligen Betrag einträgt." } },
        { p: "Hat die Kundin auf zwei Wegen gezahlt, füllt die Mitarbeiterin zwei Felder aus. Die Zeile „Total collected“ rechnet selbst zusammen, und wenn die Summe dem fälligen Betrag entspricht, steht dort „Matches the amount due“. So findet das Team eigene Tippfehler, bevor es den Bericht abschickt." },
        { img: { src: shot("paid-online-in-advance-and-gift-cards"), alt: "Unterer Teil des englischen Berichts mit dem Feld für Vorauszahlungen online samt Feld für den Zahlungsweg und den Feldern für zwei Gutscheine mit optionalen Codes und Rabattauswahl" } },
      ],
    },
    {
      id: "trinkgeld",
      title: "Trinkgeld im Salon erfassen: getrennt und nicht im Umsatz",
      blocks: [
        { p: "Hat die Kundin Trinkgeld gegeben, trägt die Mitarbeiterin es unter „Tip“ ein. Die Zeile unter dem Feld nennt die Regel: Es ist ihr eigenes Trinkgeld, es wird nicht zum Umsatz des Salons gezählt und dient der monatlichen Trinkgeldsumme." },
        { img: { src: shot("tip-not-added-to-salon-income"), alt: "Englische Zeile mit 70 Euro gesamt eingenommen und dem Hinweis, dass der fällige Betrag passt, darunter das golden umrandete Trinkgeldfeld mit dem Hinweis, dass Trinkgeld nicht zum Umsatz des Salons zählt" } },
        { p: "Trinkgeld vom Umsatz zu trennen hilft doppelt. Der Umsatz des Salons wird nicht durch Geld aufgebläht, das dem Salon nicht gehört. Und jede Mitarbeiterin hat eine klare monatliche Trinkgeldsumme, ohne eigenes Notizbuch. Auf der Seite der Inhaberin hat Trinkgeld ebenfalls ein eigenes Feld neben den Umsatzsummen." },
        { note: "Wie Trinkgeld erfasst und versteuert wird, ist von Land zu Land verschieden. Die Lektion zeigt nur, wie es in der App gezählt wird. Für die steuerliche Seite in Deutschland, Österreich oder der Schweiz fragen Sie Ihre Steuerberatung.", kind: "warn", title: "Regeln für Trinkgeld hängen vom Land ab" },
      ],
    },
    {
      id: "inhaberin-gibt-frei",
      title: "Die Inhaberin prüft und gibt Berichte in „Income management“ frei",
      blocks: [
        { p: "Die Seite der Inhaberin heißt „Income management“. Oben stehen die Summen für den angezeigten Zeitraum, darunter jeder Bericht, den das Team geschickt hat." },
        {
          table: {
            head: ["Feld", "Bedeutung"],
            rows: [
              ["Total collected", "Die Summe aller Berichte, mit der Zahl der Berichte"],
              ["Approved", "Der Betrag, den Sie geprüft und angenommen haben"],
              ["Waiting", "Der gemeldete Betrag, der noch auf Sie wartet"],
              ["Not approved, to fix", "Der Betrag in Berichten, die Sie zur Korrektur zurückgeschickt haben"],
              ["Tips", "Das gesamte erfasste Trinkgeld, nicht als Umsatz gezählt"],
            ],
          },
        },
        { img: { src: shot("income-management-totals"), alt: "Oberer Teil der englischen Einnahmenverwaltung mit golden umrandeten Feldern für 115 Euro gesamt, 45 Euro freigegeben, 70 Euro wartend und nicht freigegeben, darunter Trinkgeld 0 Euro" } },
        { p: "Jeder Bericht zeigt Kundin, Leistung, Mitarbeiterin, den eingenommenen Betrag je Zahlungsart und den fälligen Betrag unter „Due“. Vergleichen Sie beides, und wenn es passt, drücken Sie „Approve“. Der Betrag wandert von „Waiting“ zu „Approved“." },
        {
          table: {
            head: ["Schaltfläche", "Wann Sie sie nutzen"],
            rows: [
              ["„Approve“", "Der gemeldete Betrag passt zum fälligen Betrag und zum Geld, das tatsächlich da ist"],
              ["„Don't approve“", "Der Betrag stimmt nicht. Der Bericht geht zur Korrektur an die Mitarbeiterin zurück"],
              ["„Approve all … waiting“", "Sie haben alles durchgesehen, und alle wartenden Berichte stimmen"],
            ],
          },
        },
        { img: { src: shot("dont-approve-report"), alt: "Englischer Bericht mit dem Status wartet auf Freigabe, die Schaltfläche zum Ablehnen golden umrandet neben der Schaltfläche zum Ändern und der grünen Schaltfläche zum Freigeben", caption: "„Don't approve“ schickt den Bericht zur Korrektur an die Mitarbeiterin zurück." } },
        { note: "Alles auf einmal freizugeben ist zum Feierabend praktisch, aber erst, nachdem Sie das Bargeld gezählt und das Konto geprüft haben. Die Freigabe ist Ihre Bestätigung als Inhaberin, dass die Zahl stimmt.", kind: "tip", title: "Erst zählen, dann freigeben" },
      ],
    },
    {
      id: "umsatz-pro-person",
      title: "Umsatz pro Mitarbeiterin und die Grundlage für die Provision",
      blocks: [
        { p: "Der Abschnitt „By staff member“ führt jede Person mit der Zahl ihrer Berichte und der Summe auf, die sie im gewählten Zeitraum eingenommen hat. Diese Zahl brauchen viele Inhaberinnen am dringendsten, denn in vielen Nagelstudios hängt die Bezahlung einer Mitarbeiterin am Umsatz, den sie bringt." },
        { img: { src: shot("income-by-staff-member"), alt: "Golden umrandeter englischer Abschnitt nach Mitarbeitern mit Léa bei 70 Euro und Emma bei 45 Euro, je ein Bericht, darunter die Karte zum Erinnern an Berichte" } },
        { p: "Eine automatische Berechnung von Lohn oder Provision zeigt die Lektion nicht. Diese Seite liefert eine verlässliche Ausgangszahl: die Summe, die jede Person im Zeitraum eingenommen hat, sobald Sie die Berichte geprüft und freigegeben haben. Darauf wenden Sie die Aufteilung an, die Salon und Mitarbeiterin vereinbart haben. Trinkgeld gehört nicht zu dieser Zahl, denn es wird getrennt erfasst." },
        { p: "Die Zahl stimmt nur, wenn jede Buchung gemeldet wird. Schalten Sie deshalb „Remind staff to report“ ein. Ist der Schalter an und endete eine Buchung vor mehr als 24 Stunden ohne Bericht, erinnert die App die Mitarbeiterin daran." },
        { p: "Für Lohnabrechnung oder Steuerberatung können Sie die Einnahmentabelle in „Income management“ als Excel-Datei herunterladen, mit einer Summenzeile unter jeder Person. Wie das geht, zeigt die Lektion zum [Excel-Export](lesson:xuat-excel)." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Erfassen des Umsatzes pro Mitarbeiterin",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Die Kundin zahlt teils bar, teils mit Karte", "Die Mitarbeiterin trägt zwei Beträge in zwei Felder ein. „Total collected“ rechnet zusammen"],
              ["Die Kundin hat schon online bezahlt", "Unter „Paid online in advance“ eintragen"],
              ["Die Kundin hat Trinkgeld gegeben", "Unter „Tip“ eintragen, nicht in die Zahlungsfelder"],
              ["Der Bericht passt nicht zum eingenommenen Geld", "Die Inhaberin drückt „Don't approve“, und die Mitarbeiterin korrigiert"],
              ["Das Team vergisst die Berichte immer wieder", "„Remind staff to report“ einschalten"],
              ["Sie brauchen einen Nachweis für eine Überweisung", "Die Mitarbeiterin fotografiert den Beleg und hängt ihn an den Bericht"],
            ],
          },
        },
        { p: "Einnahmenbericht und Kasse sind zwei verschiedene Aufgaben an derselben Buchung. Die Kasse erfasst die Zahlung und stellt der Kundin die Rechnung aus; siehe die Anleitung zur [Kassensoftware für Friseur und Salon](lesson:thanh-toan-hoa-don). Der Einnahmenbericht ist die Bestätigung der Mitarbeiterin gegenüber der Inhaberin, welches Geld sie angenommen hat. Damit Mitarbeiter ihre Buchungen öffnen und Berichte schicken können, braucht jede Person einen Login mit passenden Rechten, wie in der Anleitung zur [Mitarbeiterverwaltung im Salon](lesson:nhan-vien) beschrieben." },
        { p: "Beides beginnt im Kalender. Arbeitet der Salon noch nicht täglich damit, lesen Sie zuerst die Anleitung zum [Terminkalender im Salon](lesson:lich-hen). Das große Bild des Salons über die Zeit finden Sie auf der Seite [Übersicht](lesson:tong-quan)." },
      ],
    },
  ],
  howTo: {
    title: "Umsatz pro Mitarbeiter bei VaraaAi melden und freigeben: die Schritte",
    id: "melden-und-freigeben-schritte",
    after: "warum-nach-jeder-kundin",
    lead: "Die ersten drei Schritte erledigt die Mitarbeiterin nach jeder Kundin, die letzten drei die Inhaberin, in der Reihenfolge des Lektionsvideos.",
    steps: [
      {
        name: "Mitarbeiterin öffnet die Buchung und drückt „Report income“",
        text: "Ist die Kundin fertig, öffnet die Mitarbeiterin diese Buchung unter „Buchungen“ und drückt „Report income“. Der Bericht öffnet sich mit dem fälligen Betrag der Buchung oben. Weil der Bericht zu dieser Buchung gehört, lässt er sich leicht prüfen.",
        image: { src: shot("report-income-button-in-booking"), alt: "Englische Buchungsdetails mit 70 Euro zu kassieren und der golden umrandeten Schaltfläche zum Melden der Einnahmen neben der Zeile mit der Bitte, das Kassierte einzutragen" },
      },
      {
        name: "Den gezahlten Betrag ins passende Feld eintragen",
        text: "Tragen Sie den Betrag ins passende Feld ein: bar, Bank oder Karte oder MobilePay. „Fill in“ trägt den vollen Betrag auf einmal ein. Für Vorauszahlung online und Gutschein gibt es eigene Felder. Prüfen Sie, ob „Total collected“ meldet, dass der fällige Betrag passt.",
        image: { src: shot("total-collected-matches-amount-due"), alt: "Englische Zeile gesamt eingenommen mit 70 Euro und dem Hinweis, dass der fällige Betrag passt, unter dem zweiten Gutscheinfeld und über dem Trinkgeldfeld" },
      },
      {
        name: "„Tip“ und Notiz ergänzen, dann „Send report“ drücken",
        text: "Hat die Kundin Trinkgeld gegeben, tragen Sie es unter „Tip“ ein. Eine Notiz und ein Foto des Belegs lassen sich ebenfalls anhängen. Drücken Sie dann „Send report“. Der Bericht wartet jetzt auf die Freigabe der Inhaberin.",
        image: { src: shot("send-income-report"), alt: "Ende des englischen Einnahmenberichts mit Gesamtsumme, den Feldern für Trinkgeld und Notiz und der golden umrandeten Schaltfläche zum Absenden neben Schließen" },
      },
      {
        name: "Die Inhaberin öffnet „Income management“",
        text: "Tippen Sie im Menü auf „Income management“. Oben stehen gesamt eingenommen, freigegeben, wartend und Trinkgeld. Darunter folgt jeder Bericht, den Ihr Team geschickt hat.",
      },
      {
        name: "Vergleichen, dann „Approve“ oder „Don't approve“ drücken",
        text: "Vergleichen Sie den Betrag in jedem Bericht mit dem fälligen Betrag und drücken Sie „Approve“. Stimmt der Betrag nicht, drücken Sie „Don't approve“, damit die Mitarbeiterin ihn korrigiert. Schneller geht es mit der Schaltfläche, die alle wartenden Berichte freigibt. Freigegebene Beträge wandern zu „Approved“.",
        image: { src: shot("compare-report-with-amount-due"), alt: "Golden umrandeter englischer Bericht mit dem Status wartet auf Freigabe für Sofia Rossi, Entspannungsmassage, Barzahlung 70 Euro, fällig 70 Euro, mit den Schaltflächen zum Freigeben und Ablehnen" },
      },
      {
        name: "„By staff member“ ansehen und „Remind staff to report“ einschalten",
        text: "Scrollen Sie zu „By staff member“, um zu sehen, wie viel jede Person im Zeitraum eingenommen hat. Schalten Sie direkt darunter „Remind staff to report“ ein: Endete eine Buchung vor mehr als 24 Stunden ohne Bericht, erinnert die App die Mitarbeiterin.",
        image: { src: shot("remind-staff-to-report"), alt: "Golden umrandete englische Karte zum Erinnern an Berichte mit ausgeschaltetem Schalter und dem Hinweis auf Buchungen, die vor über 24 Stunden ohne Bericht endeten" },
      },
    ],
  },
  faq: [
    {
      q: "Wo meldet eine Mitarbeiterin das eingenommene Geld?",
      a: "Sie öffnet die Buchung der Kundin unter „Buchungen“ und drückt „Report income“. Der Bericht hängt an dieser Buchung, so kann die Inhaberin ihn leicht mit dem fälligen Betrag vergleichen.",
    },
    {
      q: "Zählt Trinkgeld zum Umsatz des Salons?",
      a: "Nein. Trinkgeld gehört der Mitarbeiterin und wird nicht zum Umsatz des Salons gezählt. Es wird nur für die monatliche Trinkgeldsumme erfasst. Wie es steuerlich behandelt wird, hängt von Ihrem Land ab.",
    },
    {
      q: "Was tut die Inhaberin, wenn der Betrag in einem Bericht falsch ist?",
      a: "Sie drückt bei diesem Bericht „Don't approve“. Ein nicht freigegebener Bericht geht zur Korrektur an die Mitarbeiterin zurück, danach prüfen Sie ihn erneut und geben ihn frei.",
    },
    {
      q: "Wie sehe ich, wie viel jede Nageldesignerin diesen Monat eingenommen hat?",
      a: "Öffnen Sie „Income management“ und sehen Sie sich „By staff member“ an. Dort steht, wie viel jede Person im gewählten Zeitraum eingenommen hat, mit der Zahl ihrer Berichte.",
    },
    {
      q: "Wie meldet eine Mitarbeiterin eine Kundin, die halb bar und halb mit Karte zahlt?",
      a: "Sie trägt jeden Betrag in sein eigenes Feld ein, den Baranteil unter „Cash payment“ und den Rest unter „Bank / card payment“. „Total collected“ rechnet zusammen und zeigt an, wenn die Summe zum fälligen Betrag passt.",
    },
    {
      q: "Was, wenn das Team vergisst, die Einnahmen zu melden?",
      a: "Schalten Sie in „Income management“ „Remind staff to report“ ein. Ist der Schalter an und endete eine Buchung vor mehr als 24 Stunden ohne Bericht, erinnert die App die Mitarbeiterin daran.",
    },
  ],
  related: ["thanh-toan-hoa-don", "lich-hen", "xuat-excel", "nhan-vien"],
};

export default article;

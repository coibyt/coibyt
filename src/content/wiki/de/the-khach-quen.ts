import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/the-khach-quen/${name}.webp`;
const shot = (name: string) => `/wiki/the-khach-quen/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "digitale-stempelkarte-salon-kostenlos",
  lesson: "the-khach-quen",
  category: "marketing",
  title: "Digitale Stempelkarte für den Salon kostenlos: QR-Karte erstellen, an Kundinnen geben und jeden Besuch stempeln",
  metaTitle: "Digitale Stempelkarte für Salons kostenlos erstellen",
  metaDescription:
    "Kostenlose QR-Stempelkarte für Nagelstudio, Friseur, Wimpern oder Spa: Stempel und Prämie festlegen, Karte per E-Mail senden, jeden Besuch stempeln und einlösen.",
  keyword: "digitale Stempelkarte",
  keywords: [
    "digitale Treuekarte Salon",
    "Stempelkarte mit QR-Code",
    "Stempelkarte für Stammkundinnen",
    "Treuekarte ohne Druck",
    "Stempelkarte Nagelstudio",
    "wie kommen Kundinnen wieder in den Salon",
    "Treuekarte ohne App",
  ],
  excerpt: "Keine Papierkarten drucken, keine App für Kundinnen. Stempel und Prämie festlegen, Karte per E-Mail schicken und bei jedem Besuch „Add 1 stamp“ drücken.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-dua-the-tich-diem-tren-dien-thoai-de-quet"),
    alt: "Eine Frau mit kupferroten Haaren hält ihren Handybildschirm hin, während ein junger Mann gegenüber ihn mit seinem Handy scannt, in einem Salon mit Produktregalen",
  },
  takeaways: [
    "Die QR-Stempelkarte von VaraaAi ist **kostenlos**: keine Papierkarten zum Drucken, und Kundinnen müssen keine App installieren.",
    "Richten Sie zuerst die Karte ein: Wählen Sie unter **„Stamps for a reward“** die Zahl der Stempel und schreiben Sie unter **„Reward“** die Prämie. Die Einstellungen gelten für alle Karten, auch für bereits ausgegebene.",
    "Kundinnen mit E-Mail-Adresse bekommen die Karte ins Postfach. Kundinnen ohne E-Mail fotografieren einfach den QR-Code auf Ihrem Bildschirm.",
    "Drücken Sie bei jedem Besuch **„Add 1 stamp“**. „Redeem reward“ drücken Sie nur, wenn die Kundin die Prämie einlöst.",
    "Haben Sie mit dem Test begonnen, geben Sie Ihre E-Mail ein und drücken **„Save my salon“**, damit die Karten beim Handywechsel oder Löschen der Browserdaten nicht verloren gehen.",
  ],
  intro: [
    "Eine digitale Stempelkarte für den Salon löst das Problem, das jede Inhaberin von Papierkarten kennt: Kundinnen lassen sie zu Hause liegen, und der Salon weiß nicht, wer wie viele Stempel hat. Früher hieß das ein Stapel gedruckter Karten und ein Stempel am Tresen. Diese Anleitung zeigt den anderen Weg: eine Stempelkarte mit QR-Code, die auf dem Handy der Kundin liegt und bei VaraaAi in etwa dreißig Sekunden erstellt ist.",
    "Die Anleitung folgt der Lektion „A free stamp card in 30 seconds“ der VaraaAi Academy. Danach können Sie die Stempelkarte einrichten, Ihrer ersten Kundin eine Karte geben, bei jedem Besuch stempeln und die Prämie einlösen, wenn die Karte voll ist.",
  ],
  sections: [
    {
      id: "warum-stempelkarten-wirken",
      title: "Warum eine Stempelkarte Kundinnen in den Salon zurückbringt",
      blocks: [
        { p: "Eine Kundin kommt einmal und dann nie wieder. Das kennt jeder Salon. Meist war gar nichts falsch: Beim nächsten Mal ging sie einfach dorthin, wo sie gerade vorbeikam. Eine Stempelkarte gibt ihr einen konkreten Grund, wieder Sie zu wählen. Jeder Besuch bringt einen Stempel, und genug Stempel bringen eine Prämie." },
        { p: "Eine Karte auf dem Handy beseitigt die üblichen Probleme von Papierkarten:" },
        {
          ul: [
            "**Nichts zu drucken.** Die Karte ist eine Seite mit QR-Code, fertig in dem Moment, in dem Sie sie erstellen.",
            "**Kundinnen vergessen sie nicht.** Sie öffnet sich direkt aus der E-Mail auf dem Handy, ohne App.",
            "**Sie wissen, wer wie viele Stempel hat.** Jede Karte hat einen eigenen Code und steht in der Liste des Salons.",
          ],
        },
        { p: "Die Karte in dieser Anleitung ist ein eigenständiges Werkzeug, das auch funktioniert, wenn Ihr Salon noch keine Buchungsseite bei VaraaAi hat. Salons, die ihre Buchungen schon im VaraaAi-Dashboard führen, haben ein Kundenbindungsprogramm, das mit den Terminen verbunden ist: siehe die Anleitung zum [Kundenbindungsprogramm im Salon-Dashboard](lesson:the-tich-diem)." },
        { note: "Die Bildschirmfotos zeigen die englische Version. Das Stempelkarten-Werkzeug erscheint auch in der deutschen Ansicht noch auf Englisch; deshalb stehen die Beschriftungen hier auf Englisch, so wie Sie sie sehen.", kind: "info", title: "Zu den Bildschirmfotos" },
      ],
    },
    {
      id: "stempel-und-praemie",
      title: "Vor dem Start: Zahl der Stempel und Prämie festlegen",
      blocks: [
        { p: "Eine Stempelkarte besteht aus zwei Entscheidungen, und beide sollten feststehen, bevor Sie die Seite öffnen." },
        { h3: "Stempel bis zur Prämie" },
        { p: "Auf dem Bildschirm wählen Sie zwischen 3 und 20 Stempeln. Das Video der Lektion nimmt 10 als Beispiel. Richten Sie die Zahl danach, wie oft Ihre Kundinnen kommen. Für eine Leistung, die häufig gebucht wird, darf die Karte mehr Stempel haben. Für eine Behandlung, die Kundinnen nur ab und zu buchen, wählen Sie weniger, sonst wirkt die Prämie zu weit weg, um sich das Sammeln zu lohnen." },
        { img: { src: shot("stamps-for-a-reward"), alt: "Der Bereich der Stempelkarte mit dem golden umrandeten Raster für die Stempelzahl von 3 bis 20, die Zahl 10 ausgewählt", caption: "Wählen Sie zwischen 3 und 20 Stempeln. Das Beispiel der Lektion sind 10." } },
        { h3: "Prämie" },
        { p: "Das Feld „Reward“ ist frei beschreibbar. Das Beispiel der Lektion lautet 15 % Rabatt auf den nächsten Besuch. Formulieren Sie so, dass die Kundin auf einen Blick weiß, was sie bekommt und wann sie es nutzen kann. Ein vages Versprechen wie eine schöne Überraschung bringt niemanden zurück. Da das Werkzeug auf Englisch läuft, schreiben Sie die Prämie in der Sprache Ihrer Kundinnen; sie erscheint so, wie Sie sie eintippen." },
        { note: "Die Karteneinstellungen gelten für alle Karten, auch für bereits ausgegebene. Das ist praktisch, wenn Sie etwas anpassen möchten, bedeutet aber auch: Eine geänderte Stempelzahl betrifft Kundinnen, die ihre Karte schon halb gefüllt haben. Wählen Sie am Anfang sorgfältig und ändern Sie möglichst wenig.", kind: "warn", title: "Eine Änderung gilt für jede Karte" },
      ],
    },
    {
      id: "zwei-wege-zum-start",
      title: "Stempelkarte online erstellen: erst testen oder gleich mit E-Mail starten",
      blocks: [
        { p: "Die Seite für kostenlose Treuekarten hat zwei Einstiege. Bei keinem müssen Sie ein Passwort festlegen." },
        {
          table: {
            head: ["Einstieg", "Was Sie tun", "Passt, wenn"],
            rows: [
              ["Test", "„Try it now“ drücken, ganz ohne E-Mail", "Sie sich erst umsehen und mit einer Beispielkarte üben möchten"],
              ["Mit E-Mail", "„Salon name“ und „Your email“ eingeben, dann „Create free cards“ drücken", "Sie sich entschieden haben und der Salon sofort gespeichert sein soll"],
            ],
          },
        },
        { p: "Kommen Sie über den Test, ist der Salon noch nicht gespeichert. Er existiert nur in dem Browser, den Sie gerade nutzen; ein Gerätewechsel oder das Löschen der Browserdaten kostet Sie die Karten Ihrer Kundinnen. Das Karten-Studio erinnert Sie daran mit dem Kasten „Your salon isn't saved yet“, einem E-Mail-Feld und der Schaltfläche „Save my salon“. Im Video zeigt der Kasten außerdem, wie viele Testkarten ausgegeben wurden, als 0/3." },
        { note: "Wenn Sie echten Kundinnen Karten geben möchten, speichern Sie den Salon mit Ihrer E-Mail, bevor Sie die erste ausgeben. Der Test ist zum Umsehen gedacht, nicht für den Dauerbetrieb.", kind: "tip", title: "Vor echten Karten speichern" },
      ],
    },
    {
      id: "karte-der-kundin",
      title: "So sieht die QR-Stempelkarte der Kundin aus",
      blocks: [
        { p: "Hat eine Kundin eine Karte, bekommt sie eine eigene Kartenseite. Darauf stehen Salonname, Name der Kundin, QR-Code, die Reihe der Stempel, der Kartencode und die Prämie, die Sie eingetragen haben. Unter der Karte steht, wie viele Stempel noch bis zur Prämie fehlen." },
        { img: { src: shot("customers-vip-card-qr-code"), alt: "Eine tiefrosa VIP-Stempelkarte auf dem Handy mit Salonname, der Beispielkundin Anna, großem QR-Code und einer Stempelreihe mit 3 von 10", caption: "Die Karte der Kundin: in der Mitte der QR-Code, darunter die Stempel." } },
        { p: "Kundinnen mit E-Mail bekommen die Karte ins Postfach und öffnen sie mit einem Tipp. Die Kartenseite schlägt außerdem einen Screenshot vor, damit sie im Salon schnell zur Hand ist. Kundinnen ohne E-Mail bekommen trotzdem eine Karte: Sie fotografieren den QR-Code auf Ihrem Bildschirm." },
        { p: "Schicken Sie Kundinnen gern die Anleitung zur [Treuekarte im Salon](lesson:the-thanh-vien), die für ihre Seite geschrieben ist, damit sie verstehen, wie sie Stempel sammeln und die Karte nutzen." },
      ],
    },
    {
      id: "stempeln-und-einloesen",
      title: "Karten von Stammkundinnen stempeln und die Prämie einlösen",
      blocks: [
        { p: "Zwei Schaltflächen auf der Karte haben zwei verschiedene Aufgaben, und sie zu verwechseln ist der häufigste Fehler neuer Mitarbeiterinnen:" },
        {
          table: {
            head: ["Schaltfläche", "Wann drücken", "Was passiert"],
            rows: [
              ["„Add 1 stamp“", "Bei jedem Besuch", "Die Karte bekommt einen Stempel mehr. Eine Kundin mit E-Mail wird automatisch benachrichtigt"],
              ["„Redeem reward“", "Wenn die Karte voll ist und die Kundin die Prämie nutzt", "Die Karte beginnt eine neue Runde"],
            ],
          },
        },
        { p: "Verbinden Sie das Stempeln mit einem festen Moment, etwa dem Bezahlen. Gehört es zum Kassieren dazu, vergisst es kaum jemand im Team, und Kundinnen halten ihr Handy bald von selbst hin." },
        { p: "Der Bereich „Scan a card at a visit“ findet eine Karte auf zwei Wegen: QR-Code mit der Kamera scannen oder den Kartencode ins Feld tippen. Im Video gibt es außerdem einen Hinweis für Browser, die nicht innerhalb der Seite scannen können. Dann öffnen Sie die Kamera-App Ihres Handys und halten sie auf den QR-Code; die Kartenseite der Kundin zeigt die Schaltfläche „Add 1 stamp“." },
        { img: { src: shot("customers-list-search-cards"), alt: "Der Kundenbereich des Karten-Studios mit Suchfeld für Name, E-Mail oder Kartencode und einer Beispielkarte mit golden umrandeter Schaltfläche zum Stempeln", caption: "Unter „Customers“ stehen alle ausgegebenen Karten. Suchen Sie nach Name, E-Mail oder Kartencode." } },
        { p: "Unter „Customers“ sehen Sie alle Karten, durchsuchen sie nach Name, E-Mail oder Kartencode und können sogar direkt aus der Liste stempeln." },
      ],
    },
    {
      id: "wenn-karten-laufen",
      title: "Wenn Ihr Salon eine Stempelkarte hat",
      blocks: [
        { p: "Eine Karte wirkt nur, wenn Kundinnen davon wissen. Bieten Sie sie beim ersten Besuch an und setzen Sie den ersten Stempel vor ihren Augen. Eine Karte mit schon einem Stempel fühlt sich an wie etwas Angefangenes." },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Die Kundin hat keine E-Mail", "Karte trotzdem ausgeben. Die Kundin fotografiert den QR-Code auf dem Bildschirm"],
              ["Die Kundin hat ihr Handy vergessen oder kann die Karte nicht öffnen", "Kartencode ins Suchfeld tippen oder ihren Namen unter „Customers“ suchen"],
              ["Die Kundin hat die E-Mail mit der Karte gelöscht", "Sie unter „Customers“ suchen und die Karte erneut schicken"],
              ["Jemand hat „Redeem reward“ statt „Add 1 stamp“ gedrückt", "Im Team klären: „Redeem reward“ nur, wenn die Kundin die Prämie wirklich einlöst"],
              ["Sie haben während des Tests Karten ausgegeben", "Sofort E-Mail eingeben und „Save my salon“ drücken, damit die Karten erhalten bleiben"],
            ],
          },
        },
        { p: "Haben Ihre Stammkundinnen Karten, ist der nächste Schritt, dass sie neue Kundinnen mitbringen. Die Anleitung zum [Empfehlungsprogramm](lesson:khach-dan-khach) erklärt den Einladungslink, der zur Treuekarte im Salon-Dashboard gehört." },
        { p: "Das Karten-Studio verweist auch auf das vollständige VaraaAi für Salons mit Online-Buchung und Erinnerungen. Laut Text auf dem Bildschirm ziehen Karten und Stempel Ihrer Kundinnen automatisch mit um, wenn Sie sich mit derselben E-Mail registrieren. Wie das geht, zeigt die Anleitung [Salon registrieren und freischalten](lesson:dang-ky-salon)." },
      ],
    },
  ],
  howTo: {
    title: "Digitale Stempelkarte für den Salon kostenlos bei VaraaAi erstellen: die Schritte",
    id: "stempelkarte-schritte",
    after: "stempel-und-praemie",
    lead: "Die neun Schritte folgen dem Video der Lektion. Sie erledigen alles am Handy am Empfang.",
    steps: [
      {
        name: "Die Seite für kostenlose Treuekarten öffnen",
        text: "Öffnen Sie varaaai.com, scrollen Sie ganz nach unten und drücken Sie bei den Links für Unternehmen auf „Free loyalty cards“. Sie können auch direkt zur [kostenlosen Stempelkarte](/loyalty-lite) gehen.",
        image: { src: shot("free-loyalty-cards-link-in-footer"), alt: "Unterer Teil der VaraaAi-Startseite auf dem Handy mit dem golden umrandeten Link zu den kostenlosen Treuekarten in der Gruppe für Unternehmen" },
      },
      {
        name: "Einstieg wählen",
        text: "Drücken Sie „Try it now“, um ohne E-Mail mit einer Beispielkarte direkt ins Karten-Studio zu kommen. Oder geben Sie „Salon name“ und „Your email“ ein und drücken „Create free cards“. Bei keinem Weg brauchen Sie ein Passwort.",
        image: { src: shot("try-it-now-or-create-free-cards"), alt: "Das Begrüßungsfenster von VaraaAi mit der golden umrandeten rosa Schaltfläche zum sofortigen Ausprobieren und darunter der Möglichkeit, die Karten mit E-Mail zu erstellen" },
      },
      {
        name: "„Stamps for a reward“ wählen",
        text: "Suchen Sie im Karten-Studio den Bereich „Your stamp card“. Tippen Sie unter „Stamps for a reward“ auf eine Zahl, zum Beispiel 10. So viele Besuche braucht eine Kundin bis zur Prämie.",
      },
      {
        name: "„Reward“ schreiben und „Save“ drücken",
        text: "Tippen Sie die Prämie in das Feld „Reward“, etwa 15 % Rabatt auf den nächsten Besuch, und drücken Sie „Save“. Die Einstellung gilt für alle Karten, auch für bereits ausgegebene; formulieren Sie die Prämie also von Anfang an klar.",
        image: { src: shot("reward-and-save"), alt: "Das Prämienfeld mit einem englischen Text über 15 Prozent Rabatt beim nächsten Besuch, darunter die rosa Schaltfläche zum Speichern und weiter unten die Reiter für Kunden, Anleitung und Profil" },
      },
      {
        name: "Der Kundin eine Karte geben",
        text: "Tragen Sie unter „Give a customer a card“ „Customer's name“ und „Customer's email“ ein. Mit E-Mail schickt die Schaltfläche die Karte direkt ins Postfach der Kundin. Bleibt das E-Mail-Feld leer, heißt die Schaltfläche „Create card“: Die Karte entsteht trotzdem, und die Kundin fotografiert den QR-Code auf dem Bildschirm.",
        image: { src: shot("give-a-customer-a-card"), alt: "Bereich zum Ausgeben einer Karte mit den golden umrandeten Feldern für Name und E-Mail der Kundin und der Schaltfläche zum Erstellen der Karte darunter" },
      },
      {
        name: "Die Karte beim Besuch scannen",
        text: "Gehen Sie bei jedem Besuch zu „Scan a card at a visit“, öffnen Sie die Kamera Ihres Handys und halten Sie sie auf den QR-Code der Kundenkarte. Lässt sich der Code nicht scannen, tippen Sie den Kartencode ins Feld.",
        image: { src: shot("scan-a-card-at-a-visit"), alt: "Der golden umrandete Bereich zum Scannen einer Karte beim Besuch mit einem Hinweis zum Scannen mit der Handykamera und dem Feld für den Kartencode darunter" },
      },
      {
        name: "„Add 1 stamp“ drücken",
        text: "Die Karte der Kundin öffnet sich. Drücken Sie im Kasten „For the salon“ auf „Add 1 stamp“. Die Karte bekommt einen Stempel mehr, und eine Kundin mit E-Mail wird automatisch über den neuen Stempel informiert.",
        image: { src: shot("add-1-stamp-for-the-salon"), alt: "Unterer Teil der Kundenkarte mit der golden umrandeten Schaltfläche zum Stempeln im Kasten für den Salon und darunter dem Hinweis, dass noch 7 Stempel bis zur Prämie fehlen" },
      },
      {
        name: "„Redeem reward“ drücken, wenn die Kundin einlöst",
        text: "Der letzte Stempel der Karte ist ein Stern. Erreicht die Kundin ihn, hat sie die Prämie auf der Karte verdient. Löst sie sie ein, drücken Sie „Redeem reward“. Die Karte beginnt eine neue Runde, und die Kundin sammelt wieder von vorn.",
      },
      {
        name: "E-Mail eingeben und „Save my salon“ drücken",
        text: "Haben Sie mit dem Test begonnen, ist der Salon noch nicht gespeichert. Geben Sie im Kasten „Your salon isn't saved yet“ Ihre E-Mail ein und drücken Sie „Save my salon“, damit die Karten Ihrer Kundinnen beim Handywechsel oder Löschen der Browserdaten nicht verloren gehen.",
        image: { src: shot("save-my-salon"), alt: "Der Kasten mit dem Hinweis, dass der Salon noch nicht gespeichert ist, mit Salonname, E-Mail-Feld und golden umrandeter rosa Schaltfläche zum Speichern des Salons" },
      },
    ],
  },
  faq: [
    {
      q: "Kostet eine digitale Stempelkarte für meinen Salon bei VaraaAi etwas?",
      a: "Nein. Die QR-Stempelkarte ist kostenlos. Sie drucken keine Papierkarten, und Kundinnen installieren keine App, denn die Karte öffnet sich direkt aus der E-Mail auf dem Handy.",
    },
    {
      q: "Wie bekommt eine Kundin ohne E-Mail eine Stempelkarte?",
      a: "Die Karte wird trotzdem erstellt. Die Kundin fotografiert den QR-Code auf Ihrem Bildschirm und zeigt dieses Foto bei jedem Besuch, damit der Salon es scannen kann.",
    },
    {
      q: "Welche Schaltfläche drücke ich bei jedem Besuch?",
      a: "„Add 1 stamp“. „Redeem reward“ ist nur für den Moment, in dem die Karte voll ist und die Kundin die Prämie nutzt. Nach dem Einlösen beginnt die Karte eine neue Runde.",
    },
    {
      q: "Wie viele Stempel sollte eine Stempelkarte im Salon haben?",
      a: "Auf dem Bildschirm wählen Sie zwischen 3 und 20 Stempeln, das Beispiel der Lektion sind 10. Richten Sie sich danach, wie oft Kundinnen kommen: Bei einer Behandlung, die nur ab und zu gebucht wird, nehmen Sie weniger Stempel, damit die Prämie nicht zu weit weg wirkt.",
    },
    {
      q: "Warum muss ich nach dem Test „Save my salon“ drücken?",
      a: "Ein Testsalon existiert nur im aktuell genutzten Browser, bis Sie ihn mit einer E-Mail speichern. Ohne Speichern können Sie die Karten Ihrer Kundinnen verlieren, wenn Sie das Handy wechseln oder die Browserdaten löschen.",
    },
    {
      q: "Ändern sich bereits ausgegebene Karten, wenn ich Stempel oder Prämie ändere?",
      a: "Ja. Die Einstellungen unter „Your stamp card“ gelten für alle Karten, auch für bereits ausgegebene. Deshalb lohnt es sich, Stempelzahl und Prämie am Anfang sorgfältig zu wählen.",
    },
  ],
  related: ["the-tich-diem", "khach-dan-khach", "the-qua-tang-salon", "the-thanh-vien"],
};

export default article;

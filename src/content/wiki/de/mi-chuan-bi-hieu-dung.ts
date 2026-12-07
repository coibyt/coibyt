import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-chuan-bi-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpernverlaengerung-patch-test-beratung",
  lesson: "mi-chuan-bi-hieu-dung",
  category: "lash",
  title: "Wimpernverlängerung Patch-Test und Beratung: was Sie fragen, wann Sie nicht arbeiten und was der Test nicht verspricht",
  metaTitle: "Wimpernverlängerung Patch-Test und Beratung im Studio",
  metaDescription:
    "Wimpernverlängerung Patch-Test und Beratung: Fragen zu Allergien und Augen, wann Sie nicht arbeiten, Kleberdämpfe, Test 24–48 Stunden vorher und seine Grenzen.",
  keyword: "Wimpernverlängerung Patch-Test",
  keywords: ["Beratung vor Wimpernverlängerung Fragen", "Patch-Test Wimpernkleber wie lange vorher", "Allergie gegen Wimpernkleber", "Wimpernverlängerung Kontraindikationen", "Wimpernverlängerung in der Schwangerschaft", "Cyanacrylat Wimpernkleber Dämpfe"],
  excerpt: "Die ersten zehn Minuten eines Wimperntermins entscheiden über Haltbarkeit und Sicherheit: was Sie fragen, wann Sie den Termin verschieben und was ein Patch-Test wirklich aussagt.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-noi-mi-chuan-bi-khay-dung-cu-truoc-buoi-lam"),
    alt: "Eine Wimpernstylistin mit dunklem, hochgestecktem Haar und cremefarbenem Oberteil ordnet vor dem Termin Wimpernpaletten, Jadestein und Pinzetten auf einem Marmortisch",
  },
  takeaways: [
    "Jeder Wimperntermin beginnt mit einer **Beratung**, auch bei Stammkundinnen. Zuerst kommen die Fragen zur Sicherheit, danach die zum Look.",
    "Rote oder tränende Augen, ein Gerstenkorn, geschwollene oder verkrustete Lidränder oder eine kürzlich erfolgte Augen-OP: heute nicht.",
    "Wimpernkleber ist Cyanacrylat und gibt beim Aushärten Dämpfe ab, deshalb bleiben die Augen der Kundin die ganze Zeit geschlossen. Eine Kleberallergie kann sich **mit der Zeit aufbauen**, auch nach vielen problemlosen Sets.",
    "Patch-Test vor dem ersten Set, meist 24 bis 48 Stunden vorher, genau nach Anleitung des Kleberherstellers. **Ein Patch-Test ist keine Garantie.**",
    "Rötung, Juckreiz oder Schwellung nach dem Test bedeuten: kein Set, kein Wechsel auf einen anderen Kleber, und der Rat, ärztlich abklären zu lassen.",
  ],
  intro: [
    "Den Wimpernverlängerung Patch-Test kennen die meisten Kundinnen, doch er ist nur ein Teil der ersten zehn Minuten eines Termins: fragen, schauen, testen, sauber machen, dokumentieren. Diese zehn Minuten fotografiert niemand, und niemand lobt sie. Trotzdem entscheiden sie, ob das Set hält, und vor allem, ob die Kundin sicher ist.",
    "Dieser Artikel folgt der Lektion „Lash preparation: understand it to be safe from the first minute“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach wissen Sie, was Sie in der Beratung fragen, erkennen die Tage, an denen ein Termin verschoben werden muss, verstehen, warum Wimpernkleber so viel Sorgfalt verlangt, und können einer Kundin erklären, was ein Patch-Test aussagt und was nicht.",
  ],
  sections: [
    {
      id: "warum-beratung",
      title: "Warum jeder Wimperntermin mit einer Beratung beginnt",
      blocks: [
        { p: "Eine Szene, die oft vorkommt: Im Studio ist viel los, die Wimpernstylistin ist spät dran, begrüßt die Kundin und bittet sie gleich auf die Liege. Keine Fragen, kein genauer Blick auf die Augen. Ein paar Tage später schreibt die Kundin: Ihre Lider sind geschwollen, jucken und sind gerötet. Erst auf Nachfrage stellt sich heraus, dass sie in einem anderen Studio schon einmal auf Wimpernkleber reagiert hat." },
        { p: "Eine einzige Frage zu Beginn hätte das verhindert. Deshalb gilt die Beratung nicht nur für Neukundinnen. Auch Stammkundinnen werden jedes Mal wieder gefragt, denn Gesundheit, Medikamente und sogar die Reaktion auf Kleber können sich zwischen zwei Terminen ändern." },
        { img: { src: img("tu-van-khach-truoc-khi-noi-mi-bang-may-tinh-bang"), alt: "Eine Wimpernstylistin in cremefarbenem Oberteil sitzt neben einer Kundin auf einem Sofa, beide schauen auf einen Beratungsbogen auf einem Tablet in einem eleganten Wimpernstudio", caption: "Die Beratung findet statt, solange die Kundin noch sitzt und die Augen offen hat, also bevor sie sich hinlegt." } },
      ],
    },
    {
      id: "beratung-fragen",
      title: "Beratung vor der Wimpernverlängerung: die Fragen",
      blocks: [
        { p: "Die Reihenfolge zählt: zuerst die Sicherheit, dann der Look. Zeigen schon die Antworten zur Sicherheit, dass heute nicht der richtige Tag ist, müssen Sie über Stile gar nicht mehr sprechen." },
        {
          table: {
            head: ["Thema", "Die Frage", "Warum Sie es wissen müssen"],
            rows: [
              ["Allergien", "Frühere Reaktion auf Wimpernkleber, Wimpern- oder Augenbrauenfarbe oder Kosmetik rund um die Augen", "Hat sie schon reagiert: aufhören und nicht weitermachen, bevor das geklärt ist"],
              ["Augen", "Trockene oder rote Augen, entzündeter Lidrand; kürzlich eine Augen-OP oder Augenbehandlung", "Augen mit einem Problem heute: heute nicht"],
              ["Kontaktlinsen", "Trägt sie welche", "Die Linsen kommen vor dem Termin heraus"],
              ["Medikamente", "Nimmt sie etwas ein", "Manche Mittel, etwa bestimmte Allergie- oder Aknemedikamente, können die Augen austrocknen"],
              ["Schwangerschaft", "Ist sie schwanger", "Grund, genauer nachzufragen und sich an die Anleitung des Kleberherstellers zu halten"],
            ],
          },
        },
        { note: "Bei einer schwangeren Kundin fragen Sie genauer nach und halten sich an die Anleitung des Kleberherstellers und an die Empfehlungen, die dort gelten, wo Sie arbeiten. Wimpernstylistinnen sind keine Ärztinnen: Geben Sie nie selbst medizinischen Rat. Hat die Kundin eine gesundheitliche Frage, raten Sie ihr, eine Ärztin oder einen Arzt zu fragen.", kind: "warn", title: "Sie sind nicht die Ärztin" },
        { p: "Erst danach geht es um den Look. Möchte sie natürliche Wimpern oder etwas Volleres? Was arbeitet sie? Geht sie oft schwimmen oder in die Sauna, reibt sie sich die Augen, schläft sie auf dem Bauch? Sagen Sie ihr dann ehrlich, wie viel ihre Naturwimpern tragen können. Wie Sie einen Stil passend zur Augenform wählen, steht im Artikel zum [Wimpern-Mapping](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "kontraindikationen",
      title: "Kontraindikationen: wann Sie heute keine Wimpern machen",
      blocks: [
        { p: "Nach dem Fragen kommt das Schauen. Sehen Sie sich die Augen der Kundin bei gutem Licht an, solange sie noch aufrecht sitzt und die Augen offen hat." },
        { img: { src: img("kiem-tra-mat-khach-duoi-anh-sang-tot"), alt: "Eine Wimpernstylistin mit schwarzen Handschuhen betrachtet die Augen einer sitzenden Kundin durch eine Lupe, gleichmäßig beleuchtet von einer Ringleuchte", caption: "Die Augen bei gutem Licht prüfen, bevor die Kundin sich hinlegt." } },
        { p: "Trifft einer dieser Punkte zu, gibt es heute keine Wimpern:" },
        {
          ul: [
            "Rote oder tränende Augen.",
            "Ein Gerstenkorn.",
            "Geschwollene oder verkrustete Lidränder.",
            "Eine kürzlich erfolgte Augenoperation.",
          ],
        },
        { img: { src: img("mat-do-chay-nuoc-chua-nen-noi-mi"), alt: "Nahaufnahme einer Frau, die auf einer cremefarbenen Liege liegt, ein Auge ist rund um das Lid gerötet und leicht tränend", caption: "Zur Veranschaulichung: ein rotes, tränendes Auge. In diesem Fall bekommt die Kundin einen neuen Termin an einem anderen Tag." } },
        { p: "Die vollständige Liste und wie Sie freundlich ablehnen, finden Sie im Artikel [wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam)." },
      ],
    },
    {
      id: "kleber-allergie",
      title: "Cyanacrylat-Wimpernkleber und Allergie gegen Wimpernkleber",
      blocks: [
        { p: "Der Kleber ist der Hauptgrund für all diese Sorgfalt. Wimpernkleber ist Cyanacrylat und härtet mit der Feuchtigkeit in der Luft aus. Dabei gibt er Dämpfe ab. Sie brennen in den Augen und reizen sie, deshalb bleiben die Augen der Kundin während des ganzen Termins vollständig geschlossen." },
        { img: { src: img("giot-keo-noi-mi-cyanoacrylate-tren-da-ngoc"), alt: "Eine Hand in schwarzem Handschuh hält eine gebogene Pinzette mit einer einzelnen Extension über einen kleinen Tropfen schwarzen Kleber auf einem Jadestein", caption: "Ein kleiner Tropfen Kleber auf dem Jadestein. Weil der Kleber beim Aushärten Dämpfe abgibt, liegt der Tropfen nie direkt unter der Nase der Kundin." } },
        { p: "Der wichtigste Punkt: Eine Allergie gegen den Kleber kann sich nach und nach aufbauen. Manche Kundinnen haben zehn Sets ohne Probleme und reagieren beim elften. Dasselbe gilt für Wimpernstylistinnen, die die Dämpfe an jedem Arbeitstag einatmen. Ausführlich geht der Artikel über [Allergien und Chemikalien im Studio](lesson:di-ung-hoa-chat) darauf ein." },
        { img: { src: img("mi-mat-do-sung-do-di-ung-keo-noi-mi"), alt: "Nahaufnahme einer ungeschminkten Frau mit leicht geschwollenen, geröteten Oberlidern, ein Zeichen für eine Reaktion rund um die Augen", caption: "Zur Veranschaulichung einer Reaktion rund um die Augen: geschwollene, gerötete Lider. Eine Kundin mit solchen Anzeichen sollte das ärztlich abklären lassen." } },
      ],
    },
    {
      id: "patch-test",
      title: "Patch-Test für Wimpernkleber: wie lange vorher und warum er keine Garantie ist",
      blocks: [
        { p: "Weil sich eine Allergie so entwickeln kann, empfehlen viele Kleberhersteller und Studios einen Patch-Test vor dem ersten Set, meist 24 bis 48 Stunden vor dem Termin. Halten Sie sich an die Methode des Herstellers. Üblich ist, ein paar Wimpern im äußeren Augenwinkel zu setzen oder einen winzigen Punkt Kleber nahe am Wimpernkranz aufzutragen und die Kundin nach Hause zu schicken. Sie achtet auf Rötung, Juckreiz oder Schwellung und meldet sich im Studio." },
        { img: { src: img("thu-keo-noi-mi-vai-soi-o-duoi-mat"), alt: "Nahaufnahme eines geschlossenen Auges einer Kundin mit weißem Pad darunter und ein paar längeren Extensions im äußeren Augenwinkel als Patch-Test", caption: "Eine übliche Art zu testen: ein paar Wimpern im äußeren Augenwinkel." } },
        { h3: "Das Ergebnis richtig lesen" },
        { p: "Keine Reaktion auf den Test heißt nicht, dass später nie eine Reaktion kommt. Ein Patch-Test hilft nur, Kundinnen zu erkennen, die schon empfindlich sind. Fragen Sie deshalb bei jedem weiteren Besuch: „Waren Ihre Augen nach dem letzten Mal in Ordnung?“ Lautet die Antwort nein, hören Sie auf und machen erst weiter, wenn das geklärt ist." },
        { h3: "Wenn die Kundin eine Reaktion meldet" },
        {
          ol: [
            "An diesem Tag keine Wimpern. Sagen Sie es ihr behutsam.",
            "Raten Sie ihr, das ärztlich abklären zu lassen.",
            "Halten Sie das Ergebnis fest, damit niemand im Studio die Behandlung versehentlich macht.",
          ],
        },
        { note: "Wechseln Sie nicht auf einen anderen Kleber und machen trotzdem weiter, nur weil Sie die Kundin nicht verlieren möchten. Sie wissen nicht, auf welchen Inhaltsstoff sie reagiert, und die nächste Reaktion kann stärker ausfallen.", kind: "warn", title: "Kein Kleberwechsel, um doch zu arbeiten" },
        { note: "Wie und wann Sie testen, richtet sich immer nach der Anleitung des Kleberherstellers. Die Vorschriften für Kosmetikbehandlungen und -produkte unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten, in Deutschland etwa beim zuständigen Gesundheitsamt. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "info", title: "Herstelleranleitung und örtliche Regeln" },
      ],
    },
    {
      id: "raum-hygiene",
      title: "Der Raum: Luftfeuchtigkeit, Temperatur und Hygiene",
      blocks: [
        { p: "Auch der Raum gehört zur Vorbereitung. Jeder Kleberhersteller nennt einen Bereich für Luftfeuchtigkeit und Temperatur, und in diesem Bereich halten Sie den Raum. Er ist gut belüftet, und die Kleberflasche wird gleich nach dem Entnehmen eines Tropfens wieder verschlossen." },
        { img: { src: img("phong-noi-mi-giu-do-am-va-nhiet-do"), alt: "Eine leere Ecke eines Wimpernstudios, in der ein kleiner Luftbefeuchter auf einer Steinablage am Fenster neben einer Vase mit weißen Blumen Nebel abgibt" } },
        {
          table: {
            head: ["Was", "Wie damit umgegangen wird"],
            rows: [
              ["Liege", "Für jede Kundin abgewischt"],
              ["Bezug und Kopfteilauflage", "Für jede Kundin gewechselt"],
              ["Wimpernbürstchen, Microbrushes, Augenpads", "Einweg"],
              ["Pinzetten", "Nach jeder Kundin gereinigt und desinfiziert"],
            ],
          },
        },
        { img: { src: img("khu-khuan-nhip-va-bo-do-dung-mot-lan"), alt: "Eine Hand in schwarzem Handschuh legt zwei Pinzetten in einen Behälter mit Desinfektionslösung, daneben ein Mülleimer mit Deckel und gebrauchten Wimpernbürstchen", caption: "Nach jeder Kundin: Einwegmaterial wird entsorgt, Pinzetten werden gereinigt und desinfiziert." } },
        { p: "Die Kundin liegt zwei Stunden lang dicht an Ihrem Gesicht. Einen sauberen Arbeitsplatz sieht sie auf den ersten Blick, und er beruhigt sie. Wie Sie Pinzetten aufbereiten, steht im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "kundenkartei",
      title: "Kundenkartei: nur mit Einwilligung und vertraulich",
      blocks: [
        { p: "Die letzte Aufgabe der ersten zehn Minuten ist das Aufschreiben: die Antworten der Kundin, Datum und Ergebnis des Patch-Tests, der verwendete Kleber, Längen und Biegungen. Viele Studios lassen die Kundin vor dem ersten Set außerdem eine Einverständniserklärung lesen und unterschreiben." },
        { img: { src: img("ghi-ho-so-khach-va-ngay-thu-keo"), alt: "Eine Wimpernstylistin in cremefarbenem Oberteil sitzt an einem Steintisch am Fenster und tippt Kundennotizen in ein Tablet, neben ihr eine Tasse Tee" } },
        { p: "In VaraaAi tragen Sie das in die internen Notizen im [Kundenprofil](lesson:khach-hang) ein, die nur das Studio sehen kann. Beim nächsten Mal öffnet, wer auch immer die Wimpern macht, das Profil und weiß sofort Bescheid. Es handelt sich um Gesundheitsdaten, also um Privates: Halten Sie sie nur mit Einwilligung der Kundin fest und behandeln Sie sie streng vertraulich." },
        { p: "Bei einer Neukundin können Sie im [Kalender](lesson:lich-hen) zwei Termine eintragen: den Patch-Test und das Set, mit dem Abstand, den der Kleberhersteller empfiehlt. Die praktische Arbeit an der Liege, von der Wimpernreinigung bis zum Anlegen der Pads, beschreibt der Praxisartikel zur [Vorbereitung der Wimpernverlängerung](lesson:mi-chuan-bi)." },
      ],
    },
  ],
  faq: [
    {
      q: "Braucht man vor einer Wimpernverlängerung einen Patch-Test?",
      a: "Viele Kleberhersteller und Studios empfehlen vor dem ersten Set einen Patch-Test, meist 24 bis 48 Stunden vor dem Termin und genau nach Anleitung des Herstellers. Die Kundin achtet danach auf Rötung, Juckreiz oder Schwellung und meldet sich im Studio.",
    },
    {
      q: "Der Patch-Test war unauffällig. Kann ich trotzdem gegen Wimpernkleber allergisch sein?",
      a: "Ja. Ein Patch-Test ist keine Garantie, denn eine Kleberallergie kann sich durch wiederholten Kontakt aufbauen. Der Test hilft nur, Menschen zu erkennen, die schon empfindlich sind. Deshalb fragt die Wimpernstylistin bei jedem Besuch, ob die Augen nach dem letzten Mal in Ordnung waren.",
    },
    {
      q: "Wann sollte man keine Wimpernverlängerung machen lassen?",
      a: "Nicht an einem Tag, an dem die Augen gerötet sind oder tränen, bei einem Gerstenkorn, bei geschwollenen oder verkrusteten Lidrändern oder nach einer kürzlich erfolgten Augenoperation. Wer auf einen Patch-Test reagiert hat, bekommt ebenfalls kein Set und sollte das ärztlich abklären lassen.",
    },
    {
      q: "Ist eine Wimpernverlängerung in der Schwangerschaft möglich?",
      a: "Medizinischen Rat dazu gibt eine Wimpernstylistin nicht. Bei einer schwangeren Kundin fragt sie genauer nach und hält sich an die Anleitung des Kleberherstellers und an die Empfehlungen, die dort gelten, wo sie arbeitet. Wer gesundheitliche Bedenken hat, fragt vorher die Ärztin oder den Arzt.",
    },
    {
      q: "Warum muss man bei der Wimpernverlängerung die Augen geschlossen halten?",
      a: "Wimpernkleber ist Cyanacrylat. Er härtet mit Feuchtigkeit aus und gibt dabei Dämpfe ab, die in den Augen brennen und sie reizen. Deshalb bleiben die Augen während des ganzen Termins geschlossen; offene Augen bekommen die Dämpfe direkt ab.",
    },
    {
      q: "Darf die Wimpernstylistin nach einer Reaktion auf den Patch-Test einen anderen Kleber nehmen?",
      a: "Nein. Sie weiß nicht, welcher Inhaltsstoff die Reaktion ausgelöst hat, und die nächste kann stärker sein. An diesem Tag gibt es keine Wimpern, die Kundin bekommt den Rat, ärztlich abklären zu lassen, und das Ergebnis wird festgehalten, damit das ganze Studio Bescheid weiß.",
    },
  ],
  related: ["mi-chuan-bi", "mi-classic-hieu-dung", "di-ung-hoa-chat", "khi-nao-khong-lam"],
};

export default article;

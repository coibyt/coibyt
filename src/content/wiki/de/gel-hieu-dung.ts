import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/gel-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "was-ist-gellack",
  lesson: "gel-hieu-dung",
  category: "nail",
  title: "Was ist Gellack? Warum er 2–3 Wochen hält, warum er sich löst und ob er den Nägeln schadet",
  metaTitle: "Was ist Gellack? Haltbarkeit, Ablösung und Risiken",
  metaDescription:
    "Was ist Gellack, wie haftet er am Nagel, warum braucht er Lampe und dünne Schichten, wie lange hält er, drei Arten der Ablösung, Allergie und TPO-Verbot.",
  keyword: "Was ist Gellack",
  keywords: [
    "Wie lange hält Gellack",
    "Gellack schädlich für die Nägel",
    "Warum löst sich Gellack",
    "Gellack brennt unter der Lampe",
    "Schwitzschicht Gellack",
    "TPO im Gellack",
  ],
  excerpt: "Gel zieht nicht in den Nagel ein, es haftet nur an der Oberfläche. Wer das versteht, versteht auch, warum Gellack hält, warum er sich löst und wie er den Nägeln nicht schadet.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("thay-day-nail-giang-ve-son-gel-cho-tho-tre"),
    alt: "Eine grauhaarige Nagelausbilderin in einer Leinenschürze sitzt an einem Steintisch und erklärt zwei jungen Nageldesignerinnen in cremefarbenen Oberteilen etwas",
  },
  takeaways: [
    "Gel **zieht nicht in den Nagel ein**, es haftet nur an der Oberfläche der Nagelplatte. Diese Oberfläche muss frei von abgestorbener Haut, frei von Fett und trocken sein.",
    "Gel härtet nur unter der Lampe aus, die sein Hersteller vorschreibt, mit der vollen Zeit und nur, wenn die Schicht so dünn ist, dass das Licht hindurchkommt.",
    "Sauber gearbeitet, sieht Gellack **2–3 Wochen** gut aus. Bleibt er länger, wächst der Nagel heraus, bricht leichter und der Lack hebt sich.",
    "Wo sich Gellack löst, verrät den Grund: am Nagelansatz Haut auf der Nagelplatte, an der Spitze eine nicht versiegelte Kante, flächig Fett, Feuchtigkeit oder nicht durchgehärtetes Gel.",
    "Den Nägeln und den Menschen schaden starkes Mattieren, Abziehen des Gels und nicht ausgehärtetes Gel auf der Haut.",
  ],
  intro: [
    "Was ist Gellack, dass eine Nageldesignerin mit demselben Fläschchen drei Wochen Halt erreicht, während er sich bei einer anderen nach drei Tagen hebt? Die kurze Antwort: Gellack ist ein Nagellack, der nicht an der Luft trocknet. Er wird erst unter der richtigen Lampe fest, und er haftet an der Oberfläche des Nagels, statt einzuziehen. Ob er hält oder sich löst, ob er sicher bleibt oder eine Allergie auslöst, folgt alles aus diesen beiden Tatsachen.",
    "Dieser Artikel folgt der Lektion „Gel polish: understand it to make it last“ aus dem Nagelkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist; sie ist der Theorieteil zum Thema Gellack. Pinseltechnik lernen Sie hier nicht. Der Artikel erklärt, warum jeder Schritt so ausgeführt wird, wie er ausgeführt wird, damit Sie selbst herausfinden können, was schiefgelaufen ist, wenn eine Kundin mit einem Problem zurückkommt. Den praktischen Ablauf finden Sie unter [Gellack auftragen: Anleitung](lesson:son-gel).",
  ],
  sections: [
    {
      id: "worauf-gel-haftet",
      title: "Aufbau des Nagels: worauf Gellack eigentlich haftet",
      blocks: [
        { p: "Der harte Teil, den wir lackieren, ist die **Nagelplatte**. Sie besteht aus Keratin in vielen dünnen Schichten. Der Nagel wächst aus der **Nagelmatrix**, die verborgen unter der Haut am Nagelansatz liegt. Wer über diesem Bereich zu fest feilt oder drückt, riskiert, dass der Nagel mit Rillen herauswächst, manchmal dauerhaft." },
        { img: { src: img("cau-tao-mong-tay-mat-cat-dau-ngon"), alt: "Zeichnung einer Fingerkuppe im Längsschnitt: oben die Nagelplatte, die Nagelwurzel verborgen unter einer Hautfalte, in der Mitte der Knochen", caption: "Die Nagelplatte ist der sichtbare Teil. Die Matrix, in der der Nagel gebildet wird, liegt verborgen unter der Hautfalte am Ansatz." } },
        { p: "Am Nagelansatz gibt es zwei Arten von Haut, die Einsteigerinnen oft verwechseln:" },
        {
          table: {
            head: ["Haut", "Ihre Aufgabe", "Was die Nageldesignerin tut"],
            rows: [
              ["Die lebende Hautfalte über dem Nagelansatz", "Dichtet die Matrix ab, damit keine Bakterien eindringen", "Nie schneiden"],
              ["Das dünne, durchsichtige Häutchen auf der Nagelplatte", "Abgestorbene Haut, schützt nichts mehr", "Vor dem Lackieren entfernen"],
            ],
          },
        },
        { h3: "Drei Voraussetzungen, damit Gel haftet" },
        { p: "Weil Gel nur an der Oberfläche haftet, muss die Nagelplatte drei Bedingungen erfüllen:" },
        {
          ul: [
            "**Frei von abgestorbener Haut.** Bleibt das Häutchen auf dem Nagel, haftet das Gel an der Haut statt am Nagel und löst sich nach wenigen Tagen.",
            "**Frei von Fett.** Hautfett von den Händen lässt das Gel abgleiten.",
            "**Trocken.** Die Nagelplatte saugt Wasser auf wie ein Schwamm: Sie quillt auf und zieht sich beim Trocknen wieder zusammen. Das Gel kann diese Bewegung nicht mitmachen.",
          ],
        },
        { img: { src: img("ngam-tay-trong-nuoc-truoc-khi-son-gel"), alt: "Die Fingerspitzen einer Kundin liegen in einer weißen Porzellanschale mit warmem Wasser und Rosenblättern, daneben ein cremefarbenes Handtuch auf einem Steintisch", caption: "Im Handbad nimmt der Nagel Wasser auf und quillt. Viele gute Nageldesignerinnen lassen es vor dem Gellack weg." } },
        { p: "Deshalb arbeiten viele gute Nageldesignerinnen vor dem Gellack trocken, ohne Handbad. Und weil Gel nur eine Oberfläche zum Haften braucht, dient das Mattieren allein dazu, den Glanz zu nehmen. Starkes Mattieren lässt Gel nicht besser halten. Es macht den Nagel nur dünner, und beim nächsten Termin brennt es unter der Lampe." },
      ],
    },
    {
      id: "aushaerten",
      title: "Warum Gellack eine Lampe und dünne Schichten braucht",
      blocks: [
        { p: "Gel enthält einen Stoff, der Photoinitiator heißt. Trifft das passende Licht auf ihn, startet er eine Reaktion, die das Gel von flüssig in fest verwandelt. Im Fachjargon sagt man, das Gel ist ausgehärtet." },
        { p: "Jeder Hersteller stimmt sein Gel auf eine bestimmte Lampe und eine bestimmte Zeit ab. Mit der Lampe einer anderen Marke oder mit einer alten, schwach gewordenen Lampe fühlt sich die Oberfläche vielleicht hart an, während das Gel darunter noch nicht durchgehärtet ist. Nicht durchgehärtetes Gel löst sich leicht und gehört zu den Hauptursachen für Allergien." },
        { img: { src: img("den-led-ho-gel-va-den-cu"), alt: "Eine weiße, kuppelförmige LED-Gellampe leuchtet violettblau auf einem Steintisch, dahinter steht eine alte, vergilbte Lampe", caption: "Eine alte, schwache Lampe leuchtet noch, härtet das Gel aber womöglich nicht mehr vollständig durch." } },
        { h3: "Dicke Schichten werfen Falten" },
        { p: "Licht dringt nicht durch eine dicke Gelschicht, schon gar nicht bei einer dunklen Farbe. Die Oberfläche härtet zuerst aus, zieht sich zusammen und legt die noch flüssige Schicht darunter in Falten. Zwei dünne Schichten sind immer besser als eine dicke." },
        { img: { src: img("son-gel-bi-nhan-do-son-qua-day"), alt: "Nahaufnahme eines dunkelroten Gelnagels mit faltiger, gewellter Oberfläche, von unten gestützt von einer Hand im schwarzen Handschuh", caption: "Eine zu dicke Schicht: Die Oberfläche hat Falten geworfen, das Gel darunter ist nicht ausgehärtet." } },
        { h3: "Wenn es der Kundin unter der Lampe brennt" },
        { p: "Gel gibt beim Aushärten Wärme ab. Sagt eine Kundin, dass es unter der Lampe brennt, sagen Sie ihr nicht, sie solle es aushalten. Lassen Sie sie die Hand für ein paar Sekunden herausnehmen und dann wieder hineinlegen, und lackieren Sie beim nächsten Mal dünner." },
        { h3: "Die klebrige Schicht nach dem Aushärten ist kein Produktfehler" },
        { p: "Nach dem Aushärten bleibt oft eine klebrige Schicht auf der Oberfläche, die Schwitzschicht. Das ist ein hauchdünner Gelfilm, der nicht aushärten kann, weil er mit der Luft in Kontakt ist. Er ist also noch nicht ausgehärtetes Gel, wird mit Cleaner abgewischt und darf weder die Haut der Kundin noch Ihre eigene berühren." },
      ],
    },
    {
      id: "haltbarkeit-abloesung",
      title: "Wie lange hält Gellack, und warum löst er sich",
      blocks: [
        { p: "Sauber gearbeitet, sieht Gellack zwei bis drei Wochen gut aus, und genau diese Zahl sollten Sie Kundinnen von Anfang an ehrlich nennen. Bleibt er länger drauf, wächst der Nagel heraus, der Belastungspunkt verschiebt sich, und der Lack bricht und hebt sich leichter." },
        { p: "Löst sich Gellack schon nach wenigen Tagen, wechseln Sie nicht gleich die Marke und geben Sie nicht der Kundin die Schuld. Sehen Sie nach, wo er sich gelöst hat. Jede Art der Ablösung weist auf eine Ursache hin." },
        {
          table: {
            head: ["Wo er sich löst", "Übliche Ursache"],
            rows: [
              ["Am Nagelansatz", "Das dünne Häutchen ist auf der Nagelplatte geblieben"],
              ["An der Spitze", "Die freie Kante wurde nicht versiegelt, oder die Nägel wurden als Werkzeug zum Hebeln und Öffnen benutzt"],
              ["Flächig", "Fett oder Feuchtigkeit auf der Nagelplatte oder nicht durchgehärtetes Gel"],
            ],
          },
        },
        { img: { src: img("son-gel-bong-o-chan-mong"), alt: "Nahaufnahme eines roten Gelnagels, dessen Rand am Nagelansatz sich gelöst hat und von der Nagelplatte absteht", caption: "Ablösung am Nagelansatz: meist Haut, die auf der Nagelplatte geblieben ist." } },
        { img: { src: img("son-gel-bong-o-dau-mong"), alt: "Nahaufnahme eines dunkelroten Gelnagels, an der Ecke der Spitze ist ein Stück abgeplatzt und der Naturnagel kommt darunter zum Vorschein", caption: "Ablösung an der Spitze: eine nicht versiegelte Kante oder ein Nagel, mit dem gehebelt wurde." } },
        { note: "Jede Art der Ablösung erinnert daran, den richtigen Schritt zu korrigieren. Eine Nageldesignerin mit schöner Pinselführung kann trotzdem immer wieder Kundinnen mit Ablösungen am Ansatz zurückbekommen, erfolglos Gelmarke und Lampe wechseln und das Problem erst lösen, wenn sie sich noch einmal ansieht, wie sie das dünne Häutchen entfernt.", kind: "tip", title: "Erst den Nagel lesen, dann das Produkt wechseln" },
        { img: { src: img("khach-quay-lai-vi-son-gel-bi-bong"), alt: "Eine Kundin in dunkelgrüner Bluse zeigt einer jungen Nageldesignerin einen roten Gelnagel an ihrer Hand" } },
      ],
    },
    {
      id: "ist-gellack-schaedlich",
      title: "Ist Gellack schädlich für die Nägel? Dünne Nägel, Allergie und TPO",
      blocks: [
        { p: "Vollständig ausgehärtetes Gel liegt einfach auf dem Nagel. Die Risiken entstehen durch die Art, wie es aufgetragen und wie es entfernt wird, und drei davon sollten Sie kennen." },
        { h3: "Dünne Nägel durch starkes Mattieren und Abziehen" },
        { p: "Starkes Mattieren bei jedem Termin trägt Schichten der Nagelplatte ab. Noch schlimmer ist es, Gel zu Hause abzuziehen: Es reißt Schichten des Naturnagels mit. Der Nagel wird dünner, der nächste Lack hält schlechter, und die Kundin schließt daraus, dass die Nageldesignerin nicht gut arbeitet. Gel muss richtig entfernt werden; mehr dazu in [Gellack ablösen, ohne den Nagel zu schädigen](lesson:thao-gel-hieu-dung)." },
        { img: { src: img("khach-tu-cay-son-gel-bang-tay"), alt: "Nahaufnahme zweier Frauenhände, der Nagel der einen Hand hebelt roten Gellack von einem Nagel der anderen Hand", caption: "So nicht: Wer Gel abzieht, reißt Schichten des Naturnagels mit ab." } },
        { h3: "Eine Gelallergie kommt langsam" },
        { p: "Eine Gelallergie zeigt sich nicht sofort. Sie kommt nach vielen Monaten, manchmal Jahren mit Kontakt. Zuerst juckt es rund um die Nägel, die Haut rötet sich, kleine Bläschen entstehen, und manchmal löst sich der Nagel vom Nagelbett. Wer einmal allergisch ist, bleibt es meist lebenslang, und manche Nageldesignerinnen mussten den Beruf aufgeben, weil sie kein Gel mehr anfassen können. Hautärzte warnen außerdem, dass diese Allergie später bei Zahnbehandlungen oder einem Gelenkersatz Probleme machen kann, weil diese Materialien zur selben Stofffamilie gehören wie Gel." },
        { p: "Die Regel zur Vorbeugung ist kurz: **Nicht ausgehärtetes Gel berührt nie die Haut.**" },
        {
          ul: [
            "Nitrilhandschuhe tragen und wechseln, wenn Gel daraufkommt.",
            "Pinselstiele und Flaschenhälse sauber wischen.",
            "Überschüssiges Gel nie mit dem Finger abwischen.",
            "Ist Gel auf die Haut der Kundin geraten, vor dem Aushärten entfernen.",
            "Immer die volle Zeit aushärten.",
          ],
        },
        { img: { src: img("gel-tran-ra-da-quanh-mong"), alt: "Nahaufnahme eines frisch lackierten, noch feuchten roten Gelnagels, bei dem Gel am Ansatz und an beiden Seiten auf die Haut gelaufen ist", caption: "Ein Fehler, den Sie vermeiden sollten: Gel auf der Haut. Entfernen Sie es, bevor die Hand unter die Lampe kommt." } },
        { note: "Bekommen Sie oder eine Kundin Juckreiz, Rötungen oder Bläschen rund um die Nägel, beenden Sie den Kontakt mit Gel und gehen Sie zum Hautarzt. Anzeichen und Vorbeugung behandelt ausführlicher [Gelallergie und Chemikalien im Studio](lesson:di-ung-hoa-chat).", kind: "warn", title: "Bei Anzeichen einer Allergie" },
        { h3: "TPO und die Herkunft Ihres Gels" },
        { p: "In der Europäischen Union ist der Photoinitiator TPO seit dem 1. September 2025 in Nagelprodukten verboten. Studios dürfen ihn nicht weiter verwenden, auch keine früher gekauften Bestände; prüfen Sie also die Inhaltsstoffe jedes Gelfläschchens, das Sie haben. Kaufen Sie Gel bei Lieferanten innerhalb Europas, mit klarem Etikett und Inhaltsstoffliste. Bei billigen Produkten unbekannter Herkunft tragen Sie und Ihre Kundinnen das Risiko. Die Vorschriften unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten." },
      ],
    },
    {
      id: "mit-kundinnen",
      title: "Vier Gewohnheiten im Umgang mit Gellack-Kundinnen",
      blocks: [
        {
          ol: [
            "**Vor Beginn hinsehen und fragen.** Verfärbte, verdickte oder bröckelnde Nägel oder gerötete, geschwollene Haut: keine Behandlung, sondern der Rat, zum Arzt zu gehen. Eine Kundin heute abzulehnen schützt den Ruf des ganzen Studios. Mehr dazu in [Kontraindikationen: wann Sie nicht behandeln](lesson:khi-nao-khong-lam).",
            "**Ehrlich sagen, wie lange er hält.** Gellack sieht zwei bis drei Wochen gut aus, dann muss er abgelöst und neu gemacht werden.",
            "**Kundinnen sagen, dass sie ihn nicht abziehen sollen.** Erklären Sie, dass dabei Schichten des Naturnagels mitgehen und der nächste Lack schlechter hält.",
            "**Kommt eine Kundin mit Ablösungen zurück, nicht gleich ihr die Schuld geben.** Sehen Sie nach, wo sich der Lack gelöst hat, und korrigieren Sie diesen Schritt.",
          ],
        },
        { p: "Diese Ratschläge lassen sich leichter umsetzen, wenn das Studio feste Abläufe hat. In VaraaAi [legen Sie die Leistung Gellack an](lesson:dich-vu), mit genug Zeit für eine gründliche Nagelvorbereitung, und notieren in der [Kundenkartei](lesson:khach-hang), was Sie sich zu den Nägeln jeder Kundin merken müssen, damit der nächste Termin nicht bei null beginnt." },
      ],
    },
  ],
  faq: [
    {
      q: "Was ist Gellack und was unterscheidet ihn von normalem Nagellack?",
      a: "Gellack ist ein Nagellack mit einem Photoinitiator. Er trocknet nicht an der Luft, sondern wird erst fest, wenn er unter der vom Hersteller vorgeschriebenen Lampe die volle Zeit ausgehärtet wird. Er haftet an der Oberfläche der Nagelplatte, statt einzuziehen, und sieht sauber aufgetragen zwei bis drei Wochen gut aus.",
    },
    {
      q: "Wie viele Wochen hält Gellack?",
      a: "Sauber aufgetragen, sieht Gellack 2–3 Wochen gut aus. Danach ist der Nagel herausgewachsen und der Belastungspunkt hat sich verschoben, sodass der Lack leichter bricht und sich hebt; dann wird er abgelöst und neu gemacht. Löst er sich schon nach wenigen Tagen, liegt die Ursache meist in der Nagelvorbereitung oder in nicht durchgehärtetem Gel.",
    },
    {
      q: "Warum löst sich Gellack am Nagelansatz, an der Spitze oder flächig?",
      a: "Eine Ablösung am Nagelansatz bedeutet meist, dass ein dünnes Häutchen auf der Nagelplatte geblieben ist. An der Spitze wurde meist die freie Kante nicht versiegelt, oder die Nägel wurden zum Hebeln und Öffnen benutzt. Flächige Ablösung kommt meist von Fett oder Feuchtigkeit auf dem Nagel oder von nicht durchgehärtetem Gel.",
    },
    {
      q: "Ist Gellack schädlich für die Nägel?",
      a: "Die Risiken kommen vor allem von der Art des Auftragens und Entfernens. Starkes Mattieren macht den Nagel dünn, Abziehen reißt Schichten des Naturnagels mit, und wiederholter Kontakt von nicht ausgehärtetem Gel mit der Haut kann zu einer Allergie führen. Bei Juckreiz, Rötungen oder Bläschen rund um die Nägel den Kontakt mit Gel beenden und zum Hautarzt gehen.",
    },
    {
      q: "Warum brennt Gellack unter der Lampe?",
      a: "Gel gibt beim Aushärten Wärme ab. Je dicker die Schicht, desto heißer wird es, und ein dünn mattierter Nagel spürt es stärker. Brennt es, die Hand für ein paar Sekunden herausnehmen, wieder hineinlegen und beim nächsten Mal dünnere Schichten auftragen.",
    },
    {
      q: "Ist die klebrige Schicht nach dem Aushärten nicht ausgehärtetes Gel?",
      a: "Sie ist kein Produktfehler. Die klebrige Schwitzschicht ist ein hauchdünner Gelfilm, der nicht aushärten kann, weil er mit der Luft in Kontakt ist. Sie ist also noch nicht ausgehärtetes Gel, wird mit Cleaner abgewischt und darf die Haut nicht berühren.",
    },
  ],
  related: ["son-gel", "thao-gel-hieu-dung", "thao-gel", "builder-gel-hieu-dung"],
};

export default article;

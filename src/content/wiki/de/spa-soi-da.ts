import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-soi-da/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "hautanalyse-kosmetik-anleitung",
  lesson: "spa-soi-da",
  category: "spa",
  title: "Hautanalyse in der Kosmetik: Anleitung in 10 Schritten vom Anamnesebogen bis zur Behandlungswahl",
  metaTitle: "Hautanalyse Kosmetik: Anleitung in 10 Schritten",
  metaDescription:
    "Hautanalyse in der Kosmetik Schritt für Schritt: Anamnesebogen, Reinigung, Zonen unter der Lupenleuchte, Test mit Blotting-Papier, Notizen und Behandlung.",
  keyword: "Hautanalyse Kosmetik",
  keywords: [
    "Hautanalyse Ablauf",
    "Hautanalyse mit Lupenleuchte",
    "Hauttyp bestimmen Test",
    "Hautanalyse vor der Gesichtsbehandlung",
    "Kosmetik Beratungsgespräch",
    "Hauttyp Test mit Papier",
  ],
  excerpt: "Hautanalyse und Beratung für eine neue Kundin: erst fragen, dann reinigen, fünf Zonen in fester Reihenfolge prüfen, mit Blotting-Papier testen und alles aufschreiben.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("soi-da-bang-den-lup-cho-khach-tai-spa"),
    alt: "Eine Kosmetikerin beugt sich über eine leuchtende runde Lupenleuchte und betrachtet das Gesicht einer Kundin, die mit Wattepads auf den Augen neben einem Bogenfenster liegt",
  },
  takeaways: [
    "Drei Regeln gelten für die ganze Sitzung: **erst fragen, dann arbeiten**, **gereinigte Haut** bei gutem Licht analysieren und **keine Diagnose stellen**.",
    "Decken Sie die Augen der Kundin mit Wattepads ab, bevor die Lupenleuchte nah herankommt, denn sie ist sehr hell.",
    "Arbeiten Sie immer in derselben Reihenfolge: Stirn, T-Zone, Wangen, Kieferlinie und Kinn, Hals.",
    "Drücken Sie Blotting-Papier auf Stirn, Nase und Wangen: Wo das Papier durchscheinend wird, ist mehr Talg.",
    "Notieren Sie, was Sie sehen, nie den Namen einer Krankheit, und nur mit Zustimmung der Kundin.",
  ],
  intro: [
    "Eine gute Hautanalyse in der Kosmetik beginnt nicht mit der Lupenleuchte, sondern mit Fragen. Bevor Sie die Haut ansehen, müssen Sie wissen, worauf die Kundin allergisch reagiert, welche Medikamente sie nimmt und was sie zu Hause verwendet. Danach wird die Haut gereinigt, Zone für Zone in einer Reihenfolge geprüft, die sich nie ändert, mit Blotting-Papier und Fingerspitzen getestet, und alles wird aufgeschrieben. Von diesem Ablauf hängt ab, ob die anschließende Behandlung zur Haut passt.",
    "Dieser Artikel folgt der Lektion „Skin analysis and consultation: step by step“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist und eine neue Kundin zeigt. Mit den zehn Schritten unten analysieren Sie die Haut, bestimmen Hauttyp und Hautzustand und erklären der Kundin, was heute sinnvoll ist. Ist Ihnen der Unterschied zwischen Hauttyp und Hautzustand noch nicht klar, lesen Sie zuerst den Artikel [Hauttypen im Gesicht und Hautzustand](lesson:spa-soi-da-hieu-dung).",
  ],
  sections: [
    {
      id: "drei-regeln",
      title: "Drei Regeln für jede Hautanalyse",
      blocks: [
        {
          table: {
            head: ["Regel", "Warum"],
            rows: [
              ["Erst fragen, dann arbeiten", "Medikamente, Pflegeprodukte und frühere Behandlungen verändern, was die Haut verträgt, und man sieht sie nicht"],
              ["Gereinigte Haut bei gutem Licht analysieren", "Haut mit Make-up oder Creme wird von Anfang an falsch gelesen"],
              ["Keine Diagnose stellen", "Die Kosmetikerin beschreibt, was sie sieht. Eine Krankheit zu benennen ist Aufgabe der Ärztin oder des Arztes"],
            ],
          },
        },
        { note: "Die Lektion ist eine Lernhilfe, kein Befähigungsnachweis. Was eine Kosmetikerin tun darf und welche Hygienevorschriften gelten, ist von Land zu Land verschieden. Fragen Sie beim örtlichen Gesundheitsamt nach oder informieren Sie sich über die Regeln Ihres Landes.", kind: "info", title: "Bevor Sie anfangen" },
      ],
    },
    {
      id: "zone-fuer-zone",
      title: "Hautanalyse mit der Lupenleuchte: worauf Sie in jeder Zone achten",
      blocks: [
        { p: "Eine feste Reihenfolge hat zwei Vorteile: Kein Bereich wird übersehen, und beim nächsten Termin lässt sich die Haut leicht mit den alten Notizen vergleichen. Jede Zone hat ihre eigenen Merkmale." },
        {
          table: {
            head: ["Zone", "Worauf Sie achten"],
            rows: [
              ["Stirn", "Talg, Poren, waagerechte Linien"],
              ["T-Zone (Stirnmitte, Nase, Kinn)", "Meist der fettigste Bereich mit den meisten Mitessern"],
              ["Wangen", "Rötungen, kleine Äderchen, braune Flecken, Trockenheit"],
              ["Kieferlinie und Kinn", "Kleine Unreinheiten, Knötchen unter der Haut"],
              ["Hals", "Die Haut ist dort dünn und braucht dieselbe Sorgfalt wie das Gesicht"],
            ],
          },
        },
        { note: "Betrachten Sie die Haut aus mehreren Winkeln. Kippen Sie die Leuchte, sodass das Licht flach über die Haut streift, dann sehen Sie Struktur, Poren und feine Linien deutlich. Von vorn betrachtet sehen Sie die Farbe: Rötungen, braune Flecken, dunkle Stellen.", kind: "tip", title: "Schräg für die Struktur, gerade für die Farbe" },
        { p: "Drei Stellen werden leicht vergessen: rund um die Ohren, entlang des Haaransatzes und unter dem Kinn. Dort sitzen oft kleine Unreinheiten, die kaum jemand bemerkt." },
      ],
    },
    {
      id: "auswertung",
      title: "Hauttyp bestimmen: was Ihre Beobachtungen bedeuten",
      blocks: [
        { p: "Was Sie unter der Leuchte gesehen und mit den Fingerspitzen gefühlt haben, ergibt zusammen eine Einschätzung. Diese Situationen begegnen Ihnen am häufigsten." },
        {
          table: {
            head: ["Sie sehen", "Einschätzung", "Beachten Sie"],
            rows: [
              ["Glanz in der T-Zone, trockene Wangen", "Mischhaut", "Jeder Bereich braucht womöglich eine andere Pflege"],
              ["Mitesser auf Nase und Kinn", "Verstopfte Poren", "Ausreinigen nur mit Ausbildung und wenn das Studio es erlaubt"],
              ["Rötungen auf den Wangen, sichtbare Äderchen", "Haut ist gerade empfindlich", "Sehr sanft arbeiten, milde Produkte wählen"],
              ["Braune Flecken auf den Wangenknochen", "Pigmentflecken", "Hängt eng mit der Sonne zusammen"],
              ["Blotting-Papier wird durchscheinend", "Dieser Bereich ist fettig", "Erst testen, wenn die Haut nach der Reinigung kurz geruht hat"],
              ["Rötet sich bei leichter Berührung", "Sensible Haut", "Notieren und sanfte Produkte wählen"],
            ],
          },
        },
        { img: { src: img("luot-dau-ngon-tay-tren-ma-de-cam-nhan-da"), alt: "Eine Kundin mit weißem Haarband liegt mit geschlossenen Augen, während eine Kosmetikerin die Fingerspitzen beider Hände leicht auf ihre Wangen legt", caption: "Mit den Fingerspitzen leicht über die Wangen gleiten und fühlen, ob die Haut glatt, rau oder gespannt ist." } },
        { p: "Diese Einschätzung betrifft Hauttyp und Hautzustand, keine Krankheit. Eine Haut kann gleichzeitig Mischhaut sein, leicht feuchtigkeitsarm und auf der Nase verstopft, und alle drei Punkte werden notiert." },
      ],
    },
    {
      id: "nicht-behandeln",
      title: "Wann Sie nicht behandeln und wie Sie es der Kundin sagen",
      blocks: [
        { p: "Manches zeigt sich schon im Beratungsgespräch oder sobald die Haut gereinigt ist, und es ändert den Plan für die ganze Sitzung:" },
        {
          ul: [
            "Sonnenbrand.",
            "Kratzer oder verletzte Haut.",
            "Fieberbläschen.",
            "Eine Stelle, die geschwollen, gerötet und schmerzhaft ist.",
          ],
        },
        { p: "Sehen Sie eines davon, behandeln Sie diese Stelle nicht. Sprechen Sie ruhig, beschreiben Sie, was Sie sehen, und empfehlen Sie der Kundin, eine Ärztin oder einen Arzt zu fragen. Kann die gewünschte Behandlung deshalb heute nicht stattfinden, sagen Sie das klar und bieten Sie eine sanftere Behandlung oder einen neuen Termin an." },
        { note: "Eine Kosmetikerin stellt keine Diagnosen und verspricht nicht, ein Hautproblem zu heilen. Die Lektion [Wann Sie eine Kundin nicht behandeln](lesson:khi-nao-khong-lam) beschreibt die Warnzeichen und wie Sie taktvoll ablehnen.", kind: "warn", title: "Im Zweifel zum Arzt schicken" },
      ],
    },
    {
      id: "hygiene-handschuhe",
      title: "Händewaschen, Handschuhe und den Raum nach jeder Kundin vorbereiten",
      blocks: [
        { p: "Bevor Sie die Kundin berühren, waschen Sie die Hände mit Seife und trocknen sie ab, wie in der Lektion [Händehygiene und Handschuhe](lesson:rua-tay-gang-tay) beschrieben. Für den Test mit den Händen arbeiten Sie mit sauberen Händen oder mit Handschuhen. Ob Sie beim Berühren der Haut Handschuhe tragen, richtet sich nach den Regeln Ihres Studios und den Vorschriften dort, wo Sie arbeiten." },
        { p: "Ist die Kundin gegangen, wechseln Sie Handtücher und Liegenbezug, wischen Liege und Lupenleuchte ab und waschen sich erneut die Hände. Die Leuchte wird oft vergessen, weil sie die Kundin nie berührt, dabei fassen Ihre Hände sie während der ganzen Sitzung an." },
      ],
    },
    {
      id: "notieren-und-termin",
      title: "Die Hautanalyse im Kundenprofil speichern und den nächsten Termin buchen",
      blocks: [
        { p: "Eine Hautanalyse ist auf Dauer nur etwas wert, wenn sie aufgeschrieben wird. In VaraaAi speichern Sie die Ergebnisse als interne Notiz im Kundenprofil Ihrer [Kundenliste](lesson:khach-hang). Diese Notizen sieht nur das Studio, und sie werden nur mit Zustimmung der Kundin angelegt. Wollen Sie die Haut fotografieren, um beim nächsten Mal zu vergleichen, fragen Sie die Kundin ebenfalls vorher." },
        { p: "Solange die Kundin noch am Empfang steht, buchen Sie den nächsten [Termin](lesson:lich-hen), damit Sie gemeinsam sehen, wie sich die Haut verändert. Sollen Kundinnen Hautanalyse und Beratung selbst online buchen können, [legen Sie sie als Leistung an](lesson:dich-vu), mit genug Zeit für Fragen und Notizen. Die Schritte der Gesichtsbehandlung, die auf die Analyse folgt, beschreibt der Artikel [Gesichtsbehandlung: Ablauf in 14 Schritten](lesson:spa-facial)." },
      ],
    },
  ],
  howTo: {
    title: "Hautanalyse: der Ablauf vom Beratungsgespräch bis zum aufgeräumten Raum",
    id: "hautanalyse-schritte",
    after: "drei-regeln",
    lead: "Zehn Schritte in der Reihenfolge der Lektion, vom Eintreffen der Kundin bis zu dem Moment, in dem der Raum für die nächste bereit ist.",
    supplies: [
      "Bademantel, weiches Stoffhaarband, Handtücher und eine Decke für die Kundin",
      "Anamnesebogen und Stift",
      "Augen-Make-up-Entferner, Reinigungsprodukt und Wattepads",
      "Lupenleuchte und Wattepads für die Augen",
      "Blotting-Papier (Löschpapier für Talg)",
      "Handschuhe, wenn die Regeln Ihres Studios sie verlangen",
    ],
    steps: [
      {
        name: "Kundin empfangen und Hände waschen",
        text: "Begrüßen Sie die Kundin, bieten Sie ihr einen Platz und ein Glas Wasser an und zeigen Sie ihr einen ungestörten Ort, an dem sie in einen Bademantel schlüpfen kann. Trägt sie Kontaktlinsen, bitten Sie sie, diese vorher herauszunehmen: Die Lupenleuchte ist sehr hell, und Sie reinigen eventuell rund um die Augen. Ein weiches Stoffhaarband hält die Haare aus dem Gesicht. Waschen Sie sich die Hände mit Seife und trocknen Sie sie ab, bevor Sie die Kundin berühren.",
        image: { src: img("deo-bang-do-cho-khach-truoc-khi-soi-da"), alt: "Eine Kosmetikerin legt einer Kundin im weißen Bademantel, die auf der Kante der Behandlungsliege sitzt, ein weißes Stoffhaarband an" },
      },
      {
        name: "Den Anamnesebogen durchgehen",
        text: "Setzen Sie sich auf Augenhöhe mit der Kundin und fragen Sie in Ruhe: Allergien und frühere Reaktionen auf Kosmetik, aktuelle Medikamente, Produkte, die sie zu Hause verwendet (vor allem Retinoide oder Säuren), ob sie Isotretinoin nimmt, Behandlungen in letzter Zeit und wie viel Sonne sie abbekommt. Ist sie schwanger, fragen Sie genauer nach und wählen Produkte nach Herstellerangabe. Fragen Sie auch, was sie sich wünscht und wo sich ihre Haut unangenehm anfühlt. Erklären Sie, warum Sie fragen: um die passenden Produkte zu wählen und Risiken zu vermeiden. Auch Stammkundinnen fragen Sie jedes Mal neu.",
        image: { src: img("khach-dua-san-pham-dang-dung-khi-tu-van-da"), alt: "Eine Kundin im cremefarbenen Bademantel sitzt auf der Liege und zeigt der Kosmetikerin eine weiße Cremetube ohne Etikett in ihrer Handfläche", caption: "Fragen Sie genau nach, was die Kundin zu Hause verwendet, vor allem nach Retinoiden oder Säuren." },
      },
      {
        name: "Aufhören, wenn Ihnen etwas Sorgen macht",
        text: "Sonnenbrand, ein Kratzer, ein Fieberbläschen, eine geschwollene, gerötete und schmerzhafte Stelle: Diese Stelle behandeln Sie nicht. Sprechen Sie ruhig, beschreiben Sie, was Sie sehen, und empfehlen Sie einen Arztbesuch. Nennen Sie keine Krankheit.",
      },
      {
        name: "Reinigen, um die echte Haut zu sehen",
        text: "Die Kundin liegt unter Handtuch und Decke auf der Liege, nur Gesicht, Hals und Schultern sind frei. Entfernen Sie Augen- und Lippen-Make-up ganz sanft und reinigen Sie dann das Gesicht. Make-up und Creme verdecken die echte Haut; wer vor der Reinigung analysiert, liest sie von Anfang an falsch.",
        image: { src: img("lam-sach-da-mat-truoc-khi-soi-da"), alt: "Eine Kundin mit weißem Haarband liegt mit geschlossenen Augen, während die Hände der Kosmetikerin weiße Reinigungsmilch auf beiden Wangen verteilen" },
      },
      {
        name: "Augen abdecken und unter der Lupenleuchte analysieren",
        text: "Legen Sie zuerst Wattepads auf die Augen der Kundin und holen Sie dann die Leuchte heran. Gehen Sie das Gesicht Bereich für Bereich durch, jedes Mal in derselben Reihenfolge: Stirn, T-Zone, Wangen, Kieferlinie und Kinn, zuletzt der Hals. Kippen Sie die Leuchte für die Struktur, schauen Sie gerade für die Farbe, und vergessen Sie Ohren, Haaransatz und den Bereich unter dem Kinn nicht.",
        image: { src: img("che-mat-khach-va-soi-da-duoi-den-lup"), alt: "Eine Kundin liegt mit zwei weißen Wattepads auf den Augen, während eine Kosmetikerin ihre Wange durch eine leuchtende runde Lupenleuchte betrachtet", caption: "Erst kommen die Wattepads auf die Augen, dann rückt die Leuchte heran." },
      },
      {
        name: "Mit Blotting-Papier und Fingerspitzen testen",
        text: "Der Test ist erst aussagekräftig, wenn die Haut nach der Reinigung eine Weile geruht hat. Drücken Sie ein Blatt Blotting-Papier sanft auf Stirn, Nase und Wangen: Wo es durchscheinend wird, ist mehr Talg. Gleiten Sie dann mit den Fingerspitzen leicht über die Wangen und fühlen Sie, ob die Haut glatt, rau oder gespannt ist. Jede Stelle, die sich bei der ersten Berührung rötet, notieren Sie als empfindlich. Testen Sie mit sauberen Händen oder Handschuhen, wie es Ihr Studio vorsieht.",
        image: { src: img("thu-da-bang-giay-tham-dau-tren-tran"), alt: "Die Hände einer Kosmetikerin drücken ein weißes Blatt Blotting-Papier sanft auf die Stirn einer Kundin, die mit geschlossenen Augen liegt" },
      },
      {
        name: "Aufschreiben, was Sie gesehen haben",
        text: "Notieren Sie den Hauttyp, den Zustand jeder Zone, was die Kundin Ihnen erzählt hat und was Sie bewusst nicht gemacht haben und warum. Schreiben Sie Ihre Beobachtung auf, nie den Namen einer Krankheit. Es sind private Angaben, die nur mit Zustimmung der Kundin festgehalten werden.",
        image: { src: img("ghi-ket-qua-soi-da-vao-ho-so-khach"), alt: "Eine Kosmetikerin sitzt an einem kleinen Steintisch neben einem Bogenfenster und tippt Notizen in ein Tablet, hinter ihr eine leere Behandlungsliege" },
      },
      {
        name: "Behandlung wählen und erklären",
        text: "Die Wahl stützt sich auf Ihre Notizen. Bei Mischhaut, leicht feuchtigkeitsarm, mit ein paar Mitessern auf der Nase: sanfte Reinigung, leichtes Peeling, passende Maske, und Ausreinigen nur, wenn Sie dafür ausgebildet sind und das Studio es erlaubt. Sagen Sie der Kundin, was Sie tun, wie es sich anfühlt und welches Ergebnis realistisch ist.",
      },
      {
        name: "Pflegeplan mitgeben und den nächsten Termin buchen",
        text: "Ein kurzer Plan: morgens und abends mild reinigen, eine Feuchtigkeitspflege für ihren Hauttyp, jeden Morgen Sonnenschutz. Schreiben Sie ihn der Kundin zum Mitnehmen auf. Sagen Sie ihr, dass sie ein neues Produkt absetzen und dem Studio Bescheid geben soll, wenn sich ihre Haut damit unangenehm anfühlt. Buchen Sie dann gleich am Empfang den nächsten Termin.",
        image: { src: img("dat-lich-hen-lan-sau-tai-quay-spa"), alt: "An einem Empfangstresen aus Stein in einem Spa zeigt eine Mitarbeiterin einer Kundin im cremefarbenen Pullover ein Tablet, beide lächeln" },
      },
      {
        name: "Den Raum aufräumen, wenn die Kundin gegangen ist",
        text: "Wechseln Sie Handtücher und Bezüge, wischen Sie Liege und Lupenleuchte ab und waschen Sie sich die Hände. Erst wenn das erledigt ist, ist der Raum für die nächste Kundin bereit.",
      },
    ],
  },
  faq: [
    {
      q: "Wie läuft eine Hautanalyse in der Kosmetik ab?",
      a: "Zuerst wird der Anamnesebogen durchgegangen, dann die Haut gereinigt. Danach werden die Augen der Kundin abgedeckt und jede Zone unter der Lupenleuchte geprüft, mit Blotting-Papier und Fingerspitzen getestet und alles notiert. Erst dann wählt die Kosmetikerin die Behandlung, erklärt sie und gibt einen Pflegeplan für zu Hause mit.",
    },
    {
      q: "Warum wird die Haut vor der Hautanalyse gereinigt?",
      a: "Weil Make-up und Creme die echte Haut verdecken. Wer ungereinigte Haut analysiert, liest sie von Anfang an falsch und wählt danach die falschen Produkte und die falsche Behandlung.",
    },
    {
      q: "Wie bestimmt man den Hauttyp mit Blotting-Papier?",
      a: "Lassen Sie die Haut nach der Reinigung eine Weile ruhen und drücken Sie dann ein Blatt Blotting-Papier sanft auf Stirn, Nase und Wangen. Wo das Papier durchscheinend wird, ist mehr Talg. Glanz in der T-Zone bei trockenen Wangen spricht für Mischhaut.",
    },
    {
      q: "In welcher Reihenfolge wird die Haut unter der Lupenleuchte geprüft?",
      a: "Stirn, T-Zone, Wangen, Kieferlinie und Kinn, danach der Hals. Bleiben Sie jedes Mal bei derselben Reihenfolge, damit kein Bereich übersehen wird und sich die Ergebnisse mit dem letzten Besuch vergleichen lassen. Decken Sie die Augen der Kundin mit Wattepads ab, bevor die Leuchte nah herankommt, denn sie ist sehr hell.",
    },
    {
      q: "Was tun, wenn bei der Hautanalyse ein Fieberbläschen oder eine geschwollene, gerötete Stelle auffällt?",
      a: "Behandeln Sie diese Stelle nicht. Sprechen Sie ruhig, beschreiben Sie, was Sie sehen, ohne eine Krankheit zu nennen, und empfehlen Sie der Kundin, eine Ärztin oder einen Arzt zu fragen. Sie können eine sanftere Behandlung an anderen Hautpartien oder einen neuen Termin anbieten.",
    },
    {
      q: "Was gehört nach der Hautanalyse in die Kundenkartei?",
      a: "Der Hauttyp, der Zustand jeder Zone, was die Kundin erzählt hat und was Sie bewusst nicht gemacht haben und warum. Schreiben Sie Ihre Beobachtung auf, nicht den Namen einer Krankheit. Es sind private Angaben: Halten Sie sie nur mit Zustimmung der Kundin fest und fragen Sie, bevor Sie die Haut fotografieren.",
    },
  ],
  related: ["spa-soi-da-hieu-dung", "spa-facial", "khi-nao-khong-lam", "rua-tay-gang-tay"],
};

export default article;

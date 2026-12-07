import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/son-gel/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "gellack-auftragen-anleitung",
  lesson: "son-gel",
  category: "nail",
  title: "Gellack auftragen: Anleitung in 10 Schritten von der Nagelvorbereitung bis zum Top Coat",
  metaTitle: "Gellack auftragen: Anleitung in 10 Schritten für 2–3 Wochen",
  metaDescription:
    "Gellack auftragen Schritt für Schritt: Nagelcheck, trockene Nagelhautpflege, Base, zwei Farbschichten, Top Coat, Aushärtezeiten und warum sich Gellack löst.",
  keyword: "Gellack auftragen",
  keywords: ["Gellack Anleitung", "Gellack Schritt für Schritt", "Gellack löst sich an der Nagelhaut", "Gellack aushärten wie lange", "Gellack wirft Falten", "Gelnägel selber machen"],
  excerpt: "Der komplette Ablauf für Nageldesignerinnen und für zu Hause: zehn Schritte, Aushärtezeiten und die kleinen Fehler in der Vorarbeit, durch die sich Gellack nach wenigen Tagen löst.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-son-gel-cho-khach-tai-salon"),
    alt: "Eine Nageldesignerin mit schwarzen Handschuhen lackiert die Nägel einer Kundin an einem Marmortisch in einem eleganten Studio mit rotem Gellack",
  },
  takeaways: [
    "Gellack löst sich meist wegen der **Nagelvorbereitung**, vor allem wegen des dünnen Häutchens, das am Nagelansatz auf der Nagelplatte zurückbleibt, und nicht wegen des Produkts.",
    "Trocken arbeiten, ohne Handbad: Ein Nagel, der Wasser aufnimmt, quillt auf, zieht sich nach dem Lackieren wieder zusammen und hebt den Gellack mit an.",
    "Jede Schicht wird **dünn** aufgetragen, berührt die Haut nicht und wird an der freien Nagelkante versiegelt, bevor sie unter die Lampe kommt.",
    "Aushärtezeit und Lampentyp nach Herstellerangabe: LED meist 30–60 Sekunden, UV etwa 2 Minuten.",
    "Sauber gearbeitet, glänzt eine Gellack-Maniküre 2 bis 3 Wochen.",
  ],
  intro: [
    "Gellack auftragen sieht auf dem Papier einfach aus: Base, Farbe, Top, Lampe. Und doch trägt die eine Kundin dasselbe Produkt drei Wochen lang, während es sich bei der anderen schon nach vier Tagen am Nagelansatz abhebt. Der Unterschied entsteht in den Arbeitsschritten, die vor dem Öffnen des Fläschchens liegen.",
    "Diese Anleitung folgt der Lektion „Gel polish: step-by-step practice from A to Z“ aus dem Nagelkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sie führt vom Moment, in dem die Kundin Platz nimmt, bis zum letzten Tropfen Nagelöl, mit den Aushärtezeiten und den Korrekturen für die Fehler, die Einsteigerinnen am häufigsten machen. Sehen Sie sich das Video unten an und gehen Sie dann die Schritte einzeln durch.",
  ],
  sections: [
    {
      id: "nagelvorbereitung",
      title: "Warum die Nagelvorbereitung über die Haltbarkeit entscheidet",
      blocks: [
        { p: "Gel haftet auf einer Nagelplatte, die sauber, trocken und leicht angeraut ist. Auf Haut haftet es nicht, auf Fett ebenso wenig, und auf einem frisch gebadeten Nagel nur schlecht. Diese drei Punkte erklären fast jede Ablösung, mit der Einsteigerinnen zu tun haben." },
        {
          ul: [
            "**Das dünne Häutchen auf der Nagelplatte.** Am Nagelansatz haftet immer eine hauchdünne, durchsichtige Hautschicht auf dem Nagel, mit bloßem Auge kaum zu erkennen. Wird darüber lackiert, löst sich der Gellack nach ein paar Tagen genau an dieser Stelle.",
            "**Ein Nagel voller Wasser.** Im Handbad quillt der Nagel auf. Nach dem Lackieren trocknet er und zieht sich wieder zusammen, die Gelschicht macht diese Bewegung nicht mit. Deshalb wird die Nagelhaut bei Gellack trocken bearbeitet.",
            "**Fett von der Haut.** Ist der Nagel einmal gereinigt, genügt eine einzige Berührung mit der Fingerkuppe, um wieder Fett aufzubringen. Die Nageldesignerin fasst die Nagelplatte nicht mehr an und bittet auch die Kundin darum.",
          ],
        },
        { note: "Kommt eine Kundin immer wieder mit Ablösungen am Nagelansatz, wechseln Sie nicht gleich die Marke. Prüfen Sie zuerst, wie gründlich Sie das Häutchen entfernen und wie nah Sie am Nagelhautbereich mattieren.", kind: "tip", title: "Aus der Praxis" },
      ],
    },
    {
      id: "aushaertezeit",
      title: "Gellack aushärten: wie lange unter LED und UV",
      blocks: [
        { p: "Gel trocknet nicht an der Luft wie normaler Nagellack. Es härtet erst aus, wenn es lange genug unter der Lampe war, und zwar unter dem Lampentyp, den der Hersteller vorschreibt. Die Werte unten sind die üblichen; maßgeblich für Ihr Gel ist die Angabe auf dem Produkt." },
        {
          table: {
            head: ["Lampe", "Übliche Zeit pro Schicht", "Hinweis"],
            rows: [
              ["LED", "30–60 Sekunden", "Der Top Coat braucht meist die vollen 60 Sekunden"],
              ["UV", "Etwa 2 Minuten", "Langsamer als LED, die Zeit trotzdem voll einhalten"],
            ],
          },
        },
        { p: "Nicht vollständig ausgehärtetes Gel ist innen nicht durchgehärtet. Die Oberfläche fühlt sich vielleicht fest an, doch die Schicht löst sich leicht, und gerade das nicht ausgehärtete Gel begünstigt Allergien. Eine längere Zeit unter der falschen Lampe gleicht das nicht aus." },
        { img: { src: img("ho-den-led-son-gel"), alt: "Die Hand einer Kundin liegt flach in einer LED-Lampe für Gellack, vier Finger nebeneinander im violetten Licht", caption: "Erst vier Finger lackieren und aushärten. Die Daumen kommen einzeln dran, damit sie flach in der Lampe liegen." } },
      ],
    },
    {
      id: "typische-fehler",
      title: "Warum Gellack sich löst, Falten wirft oder verläuft",
      blocks: [
        { p: "Fast jedes Problem bei einer Gellack-Maniküre lässt sich auf einen Arbeitsschritt zurückführen, der zu schnell erledigt wurde. Die Tabelle zeigt die häufigsten Fehler und den Schritt, den Sie sich noch einmal ansehen sollten." },
        {
          table: {
            head: ["Was Sie sehen", "Häufige Ursache", "Abhilfe"],
            rows: [
              ["Ablösung am Nagelansatz", "Häutchen auf der Nagelplatte geblieben oder Gel auf der Haut", "Häutchen bei der Nagelhautpflege entfernen; haarfeinen Abstand zur Nagelhaut lassen"],
              ["Ablösung an der Spitze", "Freie Nagelkante nicht versiegelt", "Bei Base, Farbe und Top mit dem Pinsel über die Kante streichen"],
              ["Falten, darunter weich", "Schicht zu dick, das Licht härtet sie nicht durch", "Dünn auftragen; bei fleckiger Farbe eine weitere dünne Schicht"],
              ["Gel läuft zur Seite", "Daumen lag schräg in der Lampe", "Erst vier Finger, dann jeden Daumen einzeln und flach"],
              ["Gel haftet nicht, platzt flächig ab", "Glanz, Staub oder Fett durch Berührung auf dem Nagel", "Leicht mattieren, reinigen, danach den Nagel nicht mehr berühren"],
            ],
          },
        },
      ],
    },
    {
      id: "sicherheit-allergie",
      title: "Sicherheit beim Gellack: Allergien und TPO",
      blocks: [
        { p: "Die wichtigste Regel bei der Arbeit mit Gel lautet: **Nicht ausgehärtetes Gel gehört nicht auf die Haut.** Gel auf der Haut lässt den Lack abheben, und wiederholter Kontakt kann später zu einer Allergie führen, bei der Kundin wie bei der Nageldesignerin. Gerät etwas auf die Haut, entfernen Sie es mit einem Holzstäbchen, bevor die Hand unter die Lampe kommt. Niemals erst aushärten und dann abknibbeln." },
        {
          ul: [
            "Fragen Sie vor Beginn, ob Gel bei der Kundin schon einmal Juckreiz, Rötungen oder sich ablösende Nägel ausgelöst hat. Wenn ja, kann das auf eine Allergie hindeuten, und Sie sollten die Behandlung nicht durchführen.",
            "Bekommt die Kundin während der Behandlung Juckreiz, Rötungen oder Schwellungen rund um die Nägel, brechen Sie ab.",
            "Tragen Sie Handschuhe zum Schutz Ihrer eigenen Haut, denn Sie arbeiten an jedem Arbeitstag mit Gel.",
            "Grünlich oder gelblich verfärbte, verdickte oder bröckelnde Nägel, gerötete und geschwollene Haut, Eiter oder eine offene Wunde: keine Behandlung, sondern der Rat, das ärztlich abklären zu lassen.",
          ],
        },
        { note: "Seit dem 1. September 2025 ist TPO in Nagelprodukten in der Europäischen Union verboten. Prüfen Sie die Inhaltsstoffliste der Gele, die Sie verwenden. Die Vorschriften unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten.", kind: "warn", title: "Inhaltsstoffe Ihrer Gele prüfen" },
        { p: "Mehr zu Allergien durch Chemikalien im Studio finden Sie in der Lektion [Allergien und Chemikalien](lesson:di-ung-hoa-chat) aus dem Kurs Hygiene und Sicherheit." },
      ],
    },
    {
      id: "pflege-danach",
      title: "Nach dem Gellack: was Sie der Kundin mitgeben",
      blocks: [
        { p: "Schöne Nägel, wenn die Kundin aufsteht, sind nur die halbe Arbeit. Die andere Hälfte sind drei kurze Ratschläge, die Sie geben, während Sie das Öl einmassieren:" },
        { img: { src: img("nho-dau-duong-quanh-mong-sau-khi-son-gel"), alt: "Eine Nageldesignerin gibt einen Tropfen goldenes Nagelöl auf die Haut am Ansatz eines rot lackierten Gelnagels" } },
        {
          ol: [
            "Beim Abwaschen und Putzen Handschuhe tragen.",
            "Jeden Tag Nagelöl rund um die Nägel einarbeiten.",
            "Den Gellack nie selbst abziehen. Nach 2–3 Wochen zum Ablösen und Neumachen ins Studio kommen.",
          ],
        },
        { img: { src: img("bo-mong-son-gel-do-hoan-thien"), alt: "Beide Hände einer Kundin mit zehn glänzend roten Gelnägeln und einer sauberen, gleichmäßigen Linie am Nagelansatz", caption: "Fertige Gellack-Maniküre: glatte, spiegelnde Oberfläche, gleichmäßige Linie am Nagelansatz, kein Gel auf der Haut." } },
        { p: "Ist die Kundin gegangen, wartet der Arbeitsplatz noch auf Sie. Metallinstrumente werden gereinigt, desinfiziert und sterilisiert, Einwegmaterial kommt in den Müll, Tisch und Lampe werden abgewischt, bevor die nächste Kundin Platz nimmt. Den Ablauf beschreibt der Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "online-buchung",
      title: "Gellack-Maniküre auf die Buchungsseite Ihres Studios bringen",
      blocks: [
        { p: "Sitzt der Ablauf, lassen Sie Ihre Kundinnen die Gellack-Maniküre online buchen, statt Nachrichten hin- und herzuschicken. In VaraaAi [legen Sie die Leistung an](lesson:dich-vu), mit genau der Dauer, die eine Maniküre bei Ihnen braucht, das Aufräumen des Tisches eingerechnet, und [erstellen eine Preisliste](lesson:bang-gia) zum Aushängen im Studio. Für Salonbetreiber ist die Software kostenlos: [VaraaAi für Salons ansehen](/business)." },
      ],
    },
  ],
  howTo: {
    title: "Gellack auftragen: die Schritte im Überblick",
    id: "gellack-schritte",
    after: "nagelvorbereitung",
    lead: "Die zehn Schritte folgen der Reihenfolge im Video. Die ersten sechs sind Vorbereitung, und genau dort lohnt es sich, langsam zu arbeiten.",
    supplies: [
      "Nagelhautschieber und Hautzange, sterilisiert und noch im verschlossenen Beutel",
      "Feile mit 180er Körnung und feiner Buffer, für jede Kundin neu",
      "Fusselfreie Zelletten und Cleaner",
      "Base Gel, Farbgel und Top Coat",
      "LED- oder UV-Lampe des Typs, den der Gelhersteller vorschreibt",
      "Holzstäbchen, Nagelöl, Handschuhe",
    ],
    steps: [
      {
        name: "Hände reinigen, desinfizieren und Nägel prüfen",
        text: "Waschen und desinfizieren Sie Ihre eigenen Hände und die der Kundin und sehen Sie sich dann Nägel und umgebende Haut genau an. Grünlich oder gelblich verfärbte, verdickte oder bröckelnde Nägel, gerötete und geschwollene Haut, Eiter oder eine offene Wunde bedeuten: keine Behandlung, stattdessen der Rat zum Arztbesuch. Fragen Sie außerdem, ob Gel schon einmal Juckreiz, Rötungen oder sich lösende Nägel verursacht hat.",
      },
      {
        name: "Arbeitsmaterial bereitlegen",
        text: "Legen Sie alles auf den Tisch, bevor Sie anfangen, damit Sie nicht mitten in der Behandlung mit gelverschmierten Handschuhen aufstehen müssen. Die Metallinstrumente bleiben bis jetzt im Sterilisationsbeutel; Feile und Buffer sind für jede Kundin neu.",
        image: { src: img("dung-cu-son-gel-can-chuan-bi"), alt: "Arbeitsmaterial für Gellack auf einem Marmortisch: Sterilisationsbeutel mit Hautzange und Schieber, Feile, Buffer, Base, Farbgel, Top Coat, LED-Lampe, Öl und Handschuhe" },
      },
      {
        name: "Nägel in Form feilen",
        text: "Halten Sie die Feile leicht schräg unter die freie Nagelkante und feilen Sie in eine Richtung, von der Seite zur Mitte. Nicht hin und her sägen: Der Nagel erwärmt sich und kann sich in Schichten spalten. Feilen Sie alle zehn Nägel gleichmäßig in die Form, die die Kundin gewählt hat.",
      },
      {
        name: "Nagelhaut trocken bearbeiten",
        text: "Setzen Sie den Nagelhautschieber im Winkel von etwa 45 Grad an, schieben Sie die Haut am Nagelansatz sanft zurück und entfernen Sie dann das dünne, durchsichtige Häutchen, das noch auf der Nagelplatte haftet. Mit der Hautzange schneiden Sie nur abgelöste, abgestorbene Haut, den weißen, trockenen Teil. Niemals in lebende Haut schneiden: Ein zu tiefer Schnitt blutet und öffnet Infektionen den Weg.",
        image: { src: img("day-da-chan-mong-truoc-khi-son-gel"), alt: "Eine Nageldesignerin hält den Nagelhautschieber im 45-Grad-Winkel und schiebt die Nagelhaut am Naturnagel einer Kundin sanft zurück", caption: "Der Schieber bleibt schräg und bewegt sich sanft Richtung Fingergelenk, ohne auf die Nagelplatte zu drücken." },
      },
      {
        name: "Ganz leicht mattieren",
        text: "Führen Sie den feinen Buffer locker über die gesamte Nagelplatte, nur bis der Glanz weg ist. Achten Sie auf den Bereich direkt an der Nagelhaut und auf beide Seitenwälle, die leicht vergessen werden. Nicht fest mattieren: Ein zu dünn abgetragener Nagel ist schwächer und schmerzt.",
        image: { src: img("cha-nham-mat-mong-bang-phao-min"), alt: "Eine Nageldesignerin drückt die flache Seite eines weißen Buffers auf einen Naturnagel, um den Glanz abzunehmen" },
      },
      {
        name: "Nagelplatte reinigen",
        text: "Bürsten Sie den Staub ab und wischen Sie jeden Nagel gründlich mit einer fusselfreien Zellette und Cleaner ab, auch die Seiten und die freie Kante. Ab jetzt berührt niemand mehr die Nagelplatte. Gehört zu Ihrem Gelsystem ein Haftvermittler (Bonder oder Primer), tragen Sie ihn jetzt auf, genau nach Herstellerangabe.",
      },
      {
        name: "Base Gel hauchdünn auftragen",
        text: "Nehmen Sie sehr wenig Gel auf den Pinsel. Setzen Sie ihn in der Nagelmitte an, schieben Sie ihn nah an die Haut heran, sodass ein haarfeiner Abstand bleibt, und ziehen Sie ihn gerade zur Spitze. Dann die Seiten, zum Schluss mit dem Pinsel über die freie Kante streichen und sie so versiegeln. Gel auf der Haut wird vor dem Aushärten mit einem Holzstäbchen entfernt.",
        image: { src: img("son-lop-base-gel-mong"), alt: "Ein Pinsel mit klarem Base Gel liegt in der Nagelmitte nahe dem Ansatz; der lackierte Teil glänzt feucht, der Rest ist noch matt" },
      },
      {
        name: "Richtig lange aushärten",
        text: "Ab unter die Lampe: LED meist 30–60 Sekunden, UV etwa 2 Minuten, und immer so lange, wie auf dem Produkt angegeben. Lackieren und härten Sie zuerst vier Finger, danach die Daumen einzeln, damit sie flach in der Lampe liegen. Liegt ein Daumen schräg, läuft das Gel zur Seite.",
      },
      {
        name: "Zwei dünne Farbschichten auftragen",
        text: "Pro Schicht drei Pinselstriche: Mitte, links, rechts. Kante versiegeln, aushärten. Eine fleckige erste Schicht ist normal, versuchen Sie also nicht, sie mit einer dicken Schicht abzudecken: Dickes Gel wirft Falten und härtet nicht durch. Die zweite Schicht entsteht genauso. Sehr dunkle oder sehr helle Töne brauchen manchmal eine dünne dritte Schicht.",
        image: { src: img("son-lop-mau-gel-ba-duong-co"), alt: "Eine Nageldesignerin zieht einen roten Gelstreifen über die Nagelmitte, die Seiten sind noch frei und am Nagelansatz bleibt ein schmaler Abstand", caption: "Der erste Strich geht durch die Mitte, die beiden nächsten decken die Seiten ab." },
      },
      {
        name: "Mit Top Coat versiegeln und mit Öl abschließen",
        text: "Decken Sie die gesamte Farbe mit Top Coat ab, die freie Kante eingeschlossen, damit die Farbe versiegelt ist. Der Top Coat darf etwas dicker sein als die Farbschichten, so wird die Oberfläche glatt und spiegelnd. Die volle Zeit aushärten, unter LED meist 60 Sekunden. Hinterlässt Ihr Top Coat eine Schwitzschicht, wischen Sie sie mit Cleaner ab; ein No-Wipe-Top braucht das nicht. Zum Schluss einen Tropfen Nagelöl um jeden Nagel geben und sanft einmassieren.",
        image: { src: img("phu-lop-top-gel-bong"), alt: "Eine Nageldesignerin trägt klaren Top Coat auf einen rot lackierten Gelnagel auf, der frisch versiegelte Nagel glänzt wie ein Spiegel" },
      },
    ],
  },
  faq: [
    {
      q: "Wie lange hält Gellack?",
      a: "Mit dem vollständigen Ablauf aufgetragen, bleibt eine Gellack-Maniküre 2 bis 3 Wochen glänzend und intakt. Danach ist der Nagel herausgewachsen und der Ansatz sichtbar. Die Kundin kommt dann zum Ablösen und Neumachen ins Studio, statt den Lack zu Hause abzuziehen.",
    },
    {
      q: "Warum löst sich Gellack nach wenigen Tagen an der Nagelhaut?",
      a: "Die häufigste Ursache ist ein dünnes, durchsichtiges Häutchen, das auf der Nagelplatte geblieben ist, oder Gel, das beim Auftragen die Haut berührt hat. Auf Haut haftet Gel nicht. Entfernen Sie das Häutchen bei der Nagelhautpflege und lassen Sie beim Lackieren einen haarfeinen Abstand zur Nagelhaut.",
    },
    {
      q: "Wie lange muss Gellack unter der LED-Lampe aushärten?",
      a: "Unter LED meist 30–60 Sekunden pro Schicht, unter UV etwa 2 Minuten. Die Hersteller unterscheiden sich, deshalb gilt die Zeit auf dem Produkt, mit dem Lampentyp, den der Hersteller vorschreibt. Nicht vollständig ausgehärtetes Gel löst sich leicht und löst eher Allergien aus.",
    },
    {
      q: "Warum wirft Gellack Falten?",
      a: "Die Schicht ist zu dick. Das Licht der Lampe erreicht das Gel darunter nicht, also zieht sich die Oberfläche zusammen und wirft Falten, während das Innere weich bleibt. Tragen Sie dünne Schichten auf und ergänzen Sie bei fleckiger Farbe lieber eine weitere dünne Schicht als eine dicke.",
    },
    {
      q: "Sollte man die Nägel vor dem Gellack im Handbad einweichen?",
      a: "Nein. Ein Nagel, der Wasser aufnimmt, quillt auf und zieht sich nach dem Lackieren wieder zusammen, sodass sich der Gellack leicht löst. Bei Gellack wird die Nagelhaut trocken mit Schieber und Hautzange bearbeitet.",
    },
    {
      q: "Ist Gellack selbst zu Hause auftragen etwas anderes als im Nagelstudio?",
      a: "Die Schritte sind genau dieselben. Wer selbst lackiert, sollte vor allem darauf achten, dass kein nicht ausgehärtetes Gel auf die Haut kommt, die vom Hersteller vorgeschriebene Lampe zu verwenden und jede Schicht die volle Zeit auszuhärten. Treten Juckreiz, Rötungen oder Schwellungen rund um die Nägel auf, verwenden Sie das Produkt nicht weiter.",
    },
  ],
  related: ["gel-hieu-dung", "thao-gel", "builder-gel", "ve-sinh-dung-cu"],
};

export default article;

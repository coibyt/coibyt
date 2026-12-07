import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/fill-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "gelnaegel-auffuellen-anleitung",
  lesson: "fill-mong",
  category: "nail",
  title: "Gelnägel auffüllen und Acryl auffüllen: 10 Schritte vom Wegfeilen der Ablösung bis zum neuen Apex",
  metaTitle: "Gelnägel auffüllen und Acryl: Anleitung in 10 Schritten",
  metaDescription:
    "Gelnägel und Acrylnägel auffüllen Schritt für Schritt: Ablösungen finden, altes Produkt dünner feilen, Übergang angleichen, Haftschicht auf den Nachwuchs, Apex.",
  keyword: "Gelnägel auffüllen",
  keywords: ["Acrylnägel auffüllen", "Aufbaugel auffüllen Schritt für Schritt", "Auffüllen Anleitung", "Ablösung wegfeilen vor dem Auffüllen", "Nägel auffüllen für Anfänger", "Auffüllen mit elektrischer Feile"],
  excerpt: "So füllen Sie eine Modellage aus Aufbaugel oder Acryl nach einigen Wochen auf: zehn Schritte, die Unterschiede zwischen Gel und Acryl, versteckte Ablösungen finden und Fehler vermeiden.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-dam-mong-cho-khach-tai-salon"),
    alt: "Eine Nageldesignerin mit dunklem, tief gebundenem Dutt und schwarzen Handschuhen arbeitet an den Nägeln einer blonden Kundin an einem weißen Steintisch unter einem Kristalllüster",
  },
  takeaways: [
    "Drei Dinge gelten beim ganzen Auffüllen: **nie über eine Ablösung auffüllen**, nie in Naturnagel oder Haut feilen und den Apex an der richtigen Stelle neu aufbauen.",
    "Prüfen Sie jeden Nagel bei gutem Licht und kippen Sie ihn hin und her. Eine kleine Ablösung ist oft nur **eine feine Linie am Rand**.",
    "Das alte Produkt vor dem Aufbauen dünner feilen, vor allem den alten Apex, der nach vorn gewandert ist.",
    "Die Haftschicht (Base, Bonder oder Primer) kommt **nur auf den Nachwuchs**, mit feinem Abstand zur Haut.",
    "Den nächsten Auffülltermin vereinbaren, bevor die Kundin geht: bei Gel etwa 3–4 Wochen, bei Acryl etwa 2–3 Wochen.",
  ],
  intro: [
    "Wer Gelnägel auffüllen will, fängt mit der Feile an, nicht mit dem Gel oder dem Acryl. Die Modellage, mit der die Kundin kommt, ist einige Wochen herausgewachsen: Am Ansatz ist neuer Nagel zu sehen, der Apex ist nach vorn gewandert, und irgendwo gibt es vielleicht eine gelöste Kante, die kaum zu erkennen ist. Diese drei Dinge werden zuerst erledigt, erst dann kommt neues Produkt.",
    "Dieser Artikel folgt der Lektion „Builder gel and acrylic infills: step-by-step practice“ aus dem Nagelkurs der VaraaAi Academy. Das Vorgehen ist bei Aufbaugel und Acryl dasselbe, die Stellen, an denen sie sich unterscheiden, sind markiert. Danach können Sie ein komplettes Auffüllen durchführen, von der ersten Kontrolle bis zum nächsten Termin.",
  ],
  sections: [
    {
      id: "drei-regeln",
      title: "Drei Regeln, und welche Modellagen nicht aufgefüllt werden",
      blocks: [
        {
          ol: [
            "**Nie über eine Ablösung auffüllen.** Alles Gelöste wird zuerst weggefeilt.",
            "**Nie in Naturnagel oder Haut feilen.** Der Nachwuchs am Ansatz ist noch dünn und weich.",
            "**Den Apex an der richtigen Stelle neu aufbauen.** Der höchste Punkt kommt wieder über die Stresszone, wie am Tag der Neumodellage.",
          ],
        },
        { p: "Nicht jede Modellage, die zum Termin kommt, lässt sich auffüllen. Großflächige Ablösungen, Lufteinschlüsse, Verfärbungen oder ein Nagel, der schmerzt oder gerötet und geschwollen ist, bedeuten: kein Auffüllen. Entweder wird alles abgelöst, oder Sie raten der Kundin zum Arztbesuch." },
        { img: { src: img("mong-ho-mang-lon-co-tui-khi-khong-dam"), alt: "Nahaufnahme eines herausgewachsenen Gelnagels mit einem großen silbrig-weißen Lufteinschluss unter dem Gel, der fast die halbe Nagelfläche bedeckt", caption: "Eine großflächige Ablösung mit Lufteinschluss: Diese Modellage muss komplett herunter und neu gemacht werden, nicht aufgefüllt." } },
        { p: "Die Gründe hinter jeder Regel und woran Sie erkennen, welche Modellagen aufgefüllt werden können und welche herunter müssen, erklärt der Theorieartikel [Nägel auffüllen: wie oft](lesson:fill-mong-hieu-dung). Muss alles ab, folgen Sie dem Artikel [Gel richtig entfernen](lesson:thao-gel)." },
      ],
    },
    {
      id: "gel-oder-acryl",
      title: "Wie sich das Auffüllen bei Aufbaugel und bei Acryl unterscheidet",
      blocks: [
        { p: "Die ersten sechs Schritte sind genau gleich. Erst bei der Haftschicht und beim Aufbau gehen die beiden Systeme getrennte Wege." },
        {
          table: {
            head: ["Arbeitsschritt", "Aufbaugel", "Acryl"],
            rows: [
              ["Haftschicht auf dem Nachwuchs", "Base oder Bonder der Marke; aushärten oder nicht laut Anleitung", "Primer, hauchdünn getupft, nur auf den Naturnagel"],
              ["Aufbau", "Eine hauchdünne Schicht über den ganzen Nagel, dann eine Perle in die Mitte, zur Nagelhaut, zu den Seiten und zur Spitze geführt", "Eine kleine, etwas nassere Perle an der Nagelhaut; danach eine Perle auf die Stresszone"],
              ["Apex formen", "Den Finger ein paar Sekunden umdrehen, damit sich das Gel sammelt", "Die zweite Perle andrücken und in das alte Produkt ausstreichen"],
              ["Aushärten", "Die volle Zeit nach Herstellerangabe unter der Lampe", "Die Zeit der Marke abwarten; mit dem Pinselstiel antippen und auf ein trockenes Klicken hören"],
              ["Nächstes Auffüllen", "Etwa 3–4 Wochen", "Etwa 2–3 Wochen"],
            ],
          },
        },
        { p: "Die Perlentechnik jedes Systems zeigen die jeweiligen Praxisartikel: [Aufbaugel auftragen](lesson:builder-gel) und [Acrylnägel modellieren](lesson:dap-bot-acrylic). Beim Auffüllen machen Sie genau dieselben Bewegungen auf einer kleineren Fläche." },
      ],
    },
    {
      id: "abloesungen-finden",
      title: "Versteckte Ablösungen finden, und ein Wort zur elektrischen Feile",
      blocks: [
        { p: "Eine kleine Ablösung übersieht man leicht, weil sie oft nur eine feine Linie am Rand des Produkts ist. Sehen Sie sich den Nagelansatz und beide Seitenwälle bei gutem Licht an und kippen Sie den Finger hin und her, damit das Licht über den Nagel gleitet." },
        { note: "Kippen Sie den Nagel nach dem Wegfeilen noch einmal unter dem Licht. Eine feine weiße Linie am Rand heißt: Er ist noch gelöst. Weiterfeilen, nicht überdecken.", kind: "tip", title: "Noch einmal unter dem Licht prüfen" },
        { p: "Feilen Sie weiter und es löst sich immer noch, oder ist eine ganze Fläche locker, hören Sie auf. Diese Modellage muss komplett abgelöst und neu gemacht werden. Nicht daran knibbeln und den gelösten Teil nicht abziehen, denn dabei reißen Schichten des Naturnagels mit." },
        { note: "Verwenden Sie eine elektrische Feile erst, wenn Sie richtig geschult sind: mittlere Drehzahl, der Aufsatz immer auf dem Produkt, nie in der Nähe von Nagelhaut oder Haut. Bis dahin arbeiten Sie mit der Handfeile.", kind: "warn", title: "Elektrische Feile" },
      ],
    },
    {
      id: "typische-fehler",
      title: "Typische Fehler beim Auffüllen und wie Sie sie vermeiden",
      blocks: [
        {
          table: {
            head: ["Fehler", "Folge", "So machen Sie es besser"],
            rows: [
              ["Über eine Ablösung aufbauen", "Feuchtigkeit und Schmutz werden eingeschlossen, die neue Schicht löst sich sehr schnell", "Die Ablösung wegfeilen, bis die Kante fest haftet und bündig abschließt"],
              ["Altes Produkt nicht dünner feilen", "Kein Platz für den neuen Apex; die Modellage wird mit jedem Auffüllen dicker und schwerer", "Die Masse reduzieren, vor allem den nach vorn gewanderten alten Apex"],
              ["Die Stufe zwischen altem Produkt und Nachwuchs stehen lassen", "Eine Kante zeichnet sich durch die neue Schicht ab", "Die Stufe leicht feilen, bis sie dünn und flach ist und sich keine Kante mehr fühlen lässt"],
              ["Bonder auf der Haut oder auf dem ganzen Nagel", "Produkt berührt die Haut, löst sich leichter und kann Allergien auslösen", "Nur auf den Nachwuchs; auf das alte Produkt nur, wenn die Marke es vorsieht"],
              ["Eine große, dicke Acrylperle an der Nagelhaut", "Eine dicke Kante, die leicht aufspringt", "Eine kleine Perle, zur Haut hin sehr dünn ausgestrichen, ohne sie zu berühren"],
            ],
          },
        },
      ],
    },
    {
      id: "nach-dem-auffuellen",
      title: "Nach dem Auffüllen: Pflegetipps, Aufräumen und der nächste Termin",
      blocks: [
        { p: "Bevor die Kundin geht, vereinbaren Sie den nächsten Auffülltermin: bei Gel etwa 3–4 Wochen, bei Acryl etwa 2–3 Wochen. Sagen Sie ihr, dass sie bei einer Ablösung nicht knibbeln oder abziehen, sondern früher ins Studio kommen soll." },
        {
          ul: [
            "Benutzte Feilen, Buffer und Zelletten kommen in einen Abfalleimer mit Deckel.",
            "Metallinstrumente werden gereinigt und sterilisiert, nach dem Ablauf im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu).",
            "Gelfläschchen und das Acrylschälchen werden fest verschlossen.",
          ],
        },
        { note: "Base, Bonder, Primer, Aushärtezeiten und die Abbindezeit von Acryl richten sich immer nach der Anleitung des Herstellers. Seit dem 1. September 2025 ist TPO in Nagelprodukten in der EU verboten. Die Vorschriften unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten.", kind: "warn", title: "Herstellerangaben und Vorschriften" },
        { p: "In VaraaAi [legen Sie getrennte Leistungen an](lesson:dich-vu), etwa „Gel auffüllen“ und „Acryl auffüllen“, mit der tatsächlichen Dauer in Ihrem Studio, damit sich im Kalender nichts überschneidet, wenn Kundinnen ihre Auffülltermine selbst buchen. Den nächsten Termin tragen Sie am Empfang in den [Terminkalender](lesson:lich-hen) ein. Nägel, die sich gern lösen oder brechen, notieren Sie in der [Kundenkartei](lesson:khach-hang), damit Sie beim nächsten Mal wissen, was Sie anpassen." },
      ],
    },
  ],
  howTo: {
    title: "Gelnägel und Acrylnägel auffüllen, Schritt für Schritt",
    id: "auffuellen-schritte",
    after: "drei-regeln",
    lead: "Die zehn Schritte folgen der Reihenfolge im Video. Die ersten sechs kommen nur mit Feilen, Buffer und Zelletten aus, und sie entscheiden, ob die Modellage hält.",
    supplies: [
      "Sterilisierter Nagelhautschieber",
      "Feilen, feiner Buffer, Staubpinsel",
      "Fusselfreie Zelletten und Cleaner",
      "Die passende Haftschicht: Base oder Bonder der Gelmarke oder Primer der Acrylmarke",
      "Aufbaugel und Lampe oder Acryl-Liquid, Acrylpulver und Acrylpinsel",
      "Absaugung am Tisch, Maske, Handschuhe",
      "Farbgel nach Wunsch, Top Coat, Nagelöl",
    ],
    steps: [
      {
        name: "Beraten und prüfen",
        text: "Waschen und desinfizieren Sie Ihre Hände und die der Kundin. Fragen Sie, ob in den letzten Wochen ein Nagel gebrochen ist, sich gelöst oder geschmerzt hat, und sehen Sie sich dann jeden Nagel bei gutem Licht an, während Sie den Finger hin und her kippen. Großflächige Ablösungen, Lufteinschlüsse, Verfärbungen, Schmerzen oder gerötete, geschwollene Haut bedeuten: kein Auffüllen. Notieren Sie Nägel, die sich gern lösen oder brechen, damit Sie beim nächsten Mal nachjustieren können.",
        image: { src: img("kiem-tra-mong-da-moc-duoi-anh-den"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen hebt die Hand einer Kundin unter eine Schreibtischlampe aus Messing und kippt die herausgewachsenen Gelnägel, um sie zu prüfen", caption: "Jeden Nagel unter der Lampe kippen: Eine kleine Ablösung zeigt sich nur als feine Linie am Rand." },
      },
      {
        name: "Den Nachwuchs vorbereiten",
        text: "Behandeln Sie den Nachwuchs wie einen frischen Nagel und bereiten Sie ihn vor wie beim [Gellack](lesson:son-gel): trocken arbeiten ohne Handbad, sanft zurückschieben und das dünne Häutchen entfernen, das am neuen Nagel haftet. Führen Sie den Buffer ganz leicht nur über den Nachwuchs, gerade so, dass der Glanz weg ist. Den Nagel nicht dünner machen.",
        image: { src: img("day-da-tren-phan-mong-moi-moc"), alt: "Ein Nagelhautschieber aus Stahl liegt schräg auf dem Streifen neuen Naturnagels am Ansatz, davor die alte Gelschicht" },
      },
      {
        name: "Ablösungen wegfeilen",
        text: "Suchen Sie die Kante des Produkts am Nagelansatz und an beiden Seitenwällen. Wo es sich gelöst hat, feilen Sie vorsichtig, bis die Ablösung weg ist und die verbleibende Kante fest haftet und bündig mit dem Nagel abschließt. Dann noch einmal genau unter der Lampe prüfen. Nicht knibbeln und den gelösten Teil nicht abziehen.",
      },
      {
        name: "Das alte Produkt dünner feilen",
        text: "Legen Sie die Feile flach auf den Nagel und reduzieren Sie die Masse, vor allem den alten Apex, der nach vorn gewandert ist. Sind die Nägel zu lang geworden, kürzen und feilen Sie sie in der Form, die die Kundin gewählt hat. Ziel ist eine gleichmäßig dünne, saubere alte Schicht, die Platz lässt, damit die neue Schicht den Apex wieder aufbauen kann. Feilen Sie nicht durch die alte Schicht bis auf den Naturnagel.",
      },
      {
        name: "Den Übergang angleichen",
        text: "Wo das alte Produkt auf den Nachwuchs trifft, ist meist eine kleine Stufe. Feilen Sie sie vorsichtig, bis sie dünn ausläuft, flach und bündig mit dem neuen Nagel, sodass keine Kante mehr zu fühlen ist. Flach feilen, mit leichter Hand, und die Feile von der Haut an der Nagelhaut fernhalten.",
        image: { src: img("duong-noi-lop-cu-va-mong-moi-da-dua-lien"), alt: "Nahaufnahme eines Nagels, dessen altes Gel dünn und matt gefeilt ist, die Kante geht ohne Stufe glatt in den Streifen neuen Naturnagels über", caption: "Nach Schritt 5: Das alte Produkt ist dünn und gleichmäßig matt, ohne Stufe zum Nachwuchs." },
      },
      {
        name: "Reinigen",
        text: "Bei laufender Absaugung bürsten Sie den ganzen Staub ab, statt ihn wegzupusten, und wischen den ganzen Nagel mit einer fusselfreien Zellette und Cleaner ab. Ab jetzt berühren Sie die Nagelplatte nicht mehr.",
        image: { src: img("lau-sach-mong-bang-bong-khong-xo"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen legt eine kleine gefaltete fusselfreie Zellette um die Zeigefingerspitze einer Kundin, um den Nagel zu reinigen" },
      },
      {
        name: "Die Haftschicht auf den Nachwuchs geben",
        text: "Die Haftschicht kommt nur auf den neuen Naturnagel, mit feinem Abstand zur Haut. Auf das alte Produkt streichen Sie sie nur, wenn die Marke es vorsieht. Bei Gel ist das die Base oder der Bonder der Marke, ausgehärtet oder nicht laut Anleitung. Bei Acryl ist es Primer, hauchdünn getupft und nur auf den Naturnagel.",
        image: { src: img("lop-bam-chi-tren-phan-mong-moi-moc"), alt: "Die Spitze eines kleinen Pinsels legt einen glänzenden, nassen Streifen Bonder auf den neuen Naturnagel am Ansatz, während das alte Gel matt bleibt", caption: "Nur der Streifen Nachwuchs glänzt. Zwischen Bonder und Haut bleibt ein feiner Abstand." },
      },
      {
        name: "Aufbauen und den Apex neu formen",
        text: "Aufbaugel: eine hauchdünne Schicht über den ganzen Nagel, damit sich neues und altes Gel verbinden, dann eine Perle in die Mitte, sanft zur Nagelhaut geführt und eine Haarbreite vor der Haut gestoppt, danach zu den Seiten und zur Spitze. Den Finger ein paar Sekunden umdrehen, damit sich das Gel zum Apex sammelt, zurückdrehen, prüfen und die volle Zeit aushärten; spürt die Kundin Hitze, nimmt sie die Hand ein paar Sekunden heraus, dann geht es weiter. Acryl: eine kleine, etwas nassere erste Perle auf den Nachwuchs an der Nagelhaut, zur Haut hin sehr dünn ausgestrichen, ohne sie zu berühren. Eine zweite Perle kommt auf die Stresszone und wird in das alte Produkt ausgestrichen, um den Apex neu aufzubauen; dann aushärten lassen.",
        image: { src: img("hat-builder-gel-o-giua-mong-khi-dam"), alt: "Ein flacher Pinsel hat eben eine runde Perle Aufbaugel in die Mitte eines mattierten Nagels gesetzt, der Nachwuchs am Ansatz glänzt von der Base" },
      },
      {
        name: "In Form feilen",
        text: "Feilen Sie die Oberfläche glatt, ohne den eben aufgebauten Apex abzutragen. Seitenwälle sauber nacharbeiten und die Spitze angleichen. An der Nagelhaut, wo die neue Schicht dünn ausläuft, lassen Sie sie in den Naturnagel übergehen, ohne den Naturnagel anzufeilen oder die Haut zu berühren. Staub abbürsten, reinigen und von oben, von der Seite und von der Spitze prüfen: dünn an der Nagelhaut, mäßig hoch über der Stresszone, dünn an der Spitze.",
      },
      {
        name: "Farbe, Top Coat und Öl",
        text: "Farbe und Top Coat tragen Sie auf wie beim Gellack: dünne Schichten, die freie Kante versiegelt, die volle Zeit ausgehärtet. Einen Tropfen Öl auf die Haut rund um jeden Nagel geben, sanft einmassieren und den nächsten Auffülltermin buchen.",
      },
    ],
  },
  faq: [
    {
      q: "Welche Schritte hat das Auffüllen von Gelnägeln?",
      a: "Zehn Schritte: beraten und prüfen, den Nachwuchs vorbereiten, Ablösungen wegfeilen, das alte Produkt dünner feilen, den Übergang angleichen, reinigen, die Haftschicht auf den Nachwuchs geben, aufbauen und den Apex neu formen, in Form feilen, dann Farbe, Top Coat und Öl. Der nächste Termin wird vereinbart, bevor die Kundin geht.",
    },
    {
      q: "Wohin kommt beim Auffüllen die Base oder der Primer?",
      a: "Nur auf den neuen Naturnagel, der nachgewachsen ist, mit feinem Abstand zur Haut. Auf das alte Produkt kommt sie nur, wenn die Marke es vorsieht. Die Haftschicht darf nie die Haut berühren.",
    },
    {
      q: "Muss das alte Gel oder Acryl vor dem Auffüllen abgefeilt werden?",
      a: "Ja, das alte Produkt wird dünner gefeilt, vor allem der alte Apex, der nach vorn gewandert ist, damit die neue Schicht Platz hat, den Apex über der Stresszone wieder aufzubauen. Durch die alte Schicht bis auf den Naturnagel wird aber nie gefeilt.",
    },
    {
      q: "Wie unterscheidet sich das Auffüllen von Acryl und von Gel?",
      a: "Bei der Haftschicht und beim Aufbau. Bei Acryl wird Primer hauchdünn auf den Naturnagel getupft, dann folgen eine kleine Perle an der Nagelhaut und eine Perle auf der Stresszone, und das Acryl härtet an der Luft aus. Bei Gel kommen Base oder Bonder der Marke, eine Perle in die Mitte, ein umgedrehter Finger für den Apex und das Aushärten unter der Lampe.",
    },
    {
      q: "Was tun, wenn sich die Stelle nach dem Feilen immer noch löst?",
      a: "Aufhören. Eine großflächige Ablösung lässt sich nicht auffüllen, die Modellage muss komplett herunter und neu gemacht werden. Versiegeln Sie die Stelle nicht mit neuem Produkt und hebeln Sie den gelösten Teil nicht ab, denn das schädigt den Naturnagel.",
    },
    {
      q: "Darf man zum Auffüllen eine elektrische Feile benutzen?",
      a: "Nur nach einer richtigen Schulung. Arbeiten Sie mit mittlerer Drehzahl, halten Sie den Aufsatz immer auf dem Produkt und nie in der Nähe von Nagelhaut oder Haut. Bis dahin nehmen Sie die Handfeile.",
    },
  ],
  related: ["fill-mong-hieu-dung", "builder-gel", "dap-bot-acrylic", "thao-gel"],
};

export default article;

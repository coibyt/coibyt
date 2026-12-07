import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/builder-gel-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "was-ist-biab-aufbaugel",
  lesson: "builder-gel-hieu-dung",
  category: "nail",
  title: "Was ist BIAB? Aufbaugel im Vergleich zu Gellack, für wen es passt und warum es einen Apex braucht",
  metaTitle: "Was ist BIAB? Aufbaugel vs. Gellack, Apex und Auffüllen",
  metaDescription:
    "Was ist BIAB: Unterschied zwischen Aufbaugel und Gellack, Soak-off-Gel und Hartgel, für wen es passt, der Apex, warum es sich löst und wann aufgefüllt wird.",
  keyword: "Was ist BIAB",
  keywords: ["Aufbaugel oder Gellack", "BIAB Nägel", "Aufbaugel schädlich für Nägel", "Apex Aufbaugel", "Aufbaugel löst sich am Nagelansatz", "BIAB auffüllen wie oft", "Rubber Base Gel"],
  excerpt: "BIAB ist ein dickflüssiges Aufbaugel, das dem Naturnagel ein stützendes Gerüst gibt. Unterschied zu Gellack, für wen es passt, die richtige Form und warum es sich löst.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("bo-mong-builder-gel-hong-sua-tu-nhien"),
    alt: "Zwei Hände einer Kundin auf einem cremefarbenen Kissen, zehn kurze Nägel mit glänzendem, natürlich milchig-rosa Aufbaugel überzogen",
  },
  takeaways: [
    "Gellack ist der Anstrich, **Aufbaugel ist das Gerüst**: ein dickflüssiges Gel, das von selbst verläuft und zu einer Schicht aushärtet, die den Naturnagel stützt.",
    "Aufbaugel passt zu dünnen, weichen Nägeln, die leicht brechen. Es lässt Nägel **nicht schneller wachsen** und behandelt sie nicht.",
    "Die Schicht ist an der Nagelhaut dünn, an der Spitze dünn und am **Apex** am dicksten, der über der Stresszone liegt.",
    "Ablösungen am Nagelansatz entstehen meist durch hastige Vorarbeit, Gel auf der Haut, eine dicke Kante am Rand oder eine Modellage ohne Apex.",
    "**Auffüllen alle 3–4 Wochen** ist üblich, um den Apex neu aufzubauen. Haftet die alte Schicht noch gut, muss sie nicht ganz herunter.",
  ],
  intro: [
    "Was ist BIAB, und warum fragt fast jede Kundin mit schwachen Nägeln danach? BIAB steht für „Builder in a Bottle“, also Aufbaugel aus dem Fläschchen: ein dickflüssiges Gel, das auf dem Naturnagel ein Gerüst bildet. Der Nagel wird stabil und sieht trotzdem natürlich aus. Dieselbe Behandlung, ohne Verständnis für das Material gemacht, löst sich, bricht, und die Kundin kommt nicht wieder.",
    "Dieser Artikel folgt der Lektion „Builder gel: understand it for strong, beautiful nails“ aus dem Nagelkurs der VaraaAi Academy. Danach können Sie Aufbaugel von Gellack unterscheiden, wissen, für welche Kundinnen es passt und wer besser noch wartet, verstehen, warum das Gel eine Form braucht, und können einer Kundin erklären, warum regelmäßiges Auffüllen dazugehört.",
  ],
  sections: [
    {
      id: "aufbaugel-oder-gellack",
      title: "Aufbaugel (BIAB) oder Gellack: der Unterschied",
      blocks: [
        { p: "Beides kommt aus dem Fläschchen, beides härtet unter der Lampe aus, also halten viele Kundinnen es für dasselbe. Die Aufgaben sind aber verschieden. Gellack ist dünnflüssig und dient vor allem der Farbe. Er ist flexibel und biegt sich mit dem Nagel, macht ihn aber kein bisschen steifer. Aufbaugel ist viel dicker, ungefähr wie Honig. Auf den Nagel gesetzt, verläuft es von selbst zu einer glatten Fläche, man nennt das selbstnivellierend. Unter der Lampe ausgehärtet, wird daraus ein Gerüst, das den Naturnagel stützt." },
        { img: { src: img("builder-gel-dac-sanh-nhu-mat-ong"), alt: "Eine Hand im Handschuh hebt einen Pinsel aus dem Fläschchen, das dicke, klare rosa Aufbaugel läuft in einem schweren Strang langsam zurück", caption: "Aufbaugel ist zähflüssig und fließt langsam. Genau diese Konsistenz erlaubt es, der Schicht eine Form zu geben." } },
        {
          table: {
            head: ["Vergleich", "Gellack", "Aufbaugel"],
            rows: [
              ["Konsistenz", "Dünnflüssig", "Dick wie Honig, verläuft von selbst"],
              ["Aufgabe", "Farbe", "Ein Gerüst, das den Naturnagel stützt"],
              ["Ausgehärtet", "Flexibel, biegt sich mit, versteift nicht", "Eine feste Schicht, die das Biegen verhindert"],
              ["Dicke und Wärme", "Dünne Schicht", "Dickere Schicht; Kundinnen spüren in den ersten Sekunden oft Wärme"],
            ],
          },
        },
        { p: "Die kürzeste Merkhilfe: Lack ist der Anstrich, Aufbaugel ist das Gerüst. Eine Modellage kann beides haben, das Gerüst darunter und die Farbe darüber. Wenn Sie beim Farbteil noch unsicher sind, lesen Sie zuerst, [was Gellack ist und warum er hält](lesson:gel-hieu-dung)." },
      ],
    },
    {
      id: "soak-off-und-hartgel",
      title: "Zwei Familien: Soak-off-Gel und Hartgel",
      blocks: [
        { p: "Bevor Sie ein neues Fläschchen öffnen, klären Sie, zu welcher Familie es gehört. Die beiden werden auf völlig verschiedene Weise entfernt." },
        {
          table: {
            head: ["Familie", "Was dazugehört", "Entfernen"],
            rows: [
              ["Soak-off", "Die meisten Aufbaugele im Fläschchen, die als BIAB verkauft werden, dazu dicke Base- und Rubber-Base-Gele", "Löst sich in Aceton"],
              ["Hartgel", "Aufbaugel, das sich in Aceton nicht löst", "Wird abgefeilt"],
            ],
          },
        },
        { img: { src: img("tho-nail-doc-huong-dan-tren-chai-gel"), alt: "Eine Nageldesignerin in cremefarbenem Oberteil steht an einem Steinregal voller Gelfläschchen und liest das Etikett auf der Rückseite einer kleinen Flasche" } },
        { note: "Drei Dinge lesen Sie in der Herstelleranleitung, bevor Sie ein Produkt verwenden: wie es entfernt wird, wie lange es aushärtet und unter welcher Lampe. Übertragen Sie nie die Werte einer Marke auf das Fläschchen einer anderen.", kind: "info", title: "Herstellerangaben lesen" },
        { p: "Wie Sie beide Arten entfernen, ohne den Naturnagel dünn zu feilen, steht im Artikel [Gel richtig entfernen](lesson:thao-gel)." },
      ],
    },
    {
      id: "fuer-wen",
      title: "Für wen BIAB-Nägel passen und wer besser wartet",
      blocks: [
        { p: "Die ideale Kundin hat dünne, weiche Nägel, die sich leicht biegen, an der Spitze in Schichten aufspalten und brechen, sobald sie ein wenig länger werden. Das Gerüst verhindert, dass sich der Nagel jeden Tag verbiegt, und die Kundin kann die Länge ihrer eigenen Nägel behalten." },
        { img: { src: img("mong-mong-tach-lop-o-dau-mong"), alt: "Nahaufnahme eines dünnen Naturnagels, dessen Spitze sich in Schichten gespalten hat und in durchsichtigen Schuppen abblättert", caption: "Dünne Nägel, die an der Spitze splittern: Genau solche Nägel schützt ein Gerüst aus Aufbaugel am besten." } },
        { note: "Aufbaugel lässt Nägel nicht schneller wachsen und behandelt sie nicht. Es schützt sie, damit sie beim Wachsen nicht brechen. Versprechen Sie keiner Kundin, dass Gel ihre Nägel gesünder macht.", kind: "warn", title: "Ehrlich bleiben" },
        { p: "In drei Fällen machen Sie es nicht, oder noch nicht:" },
        {
          ul: [
            "**Nägel, die ein Arzt sehen sollte.** Ein Nagel, der sich vom Nagelbett löst, verfärbt oder verdickt ist, oder Haut rund um den Nagel, die geschwollen, gerötet oder eitrig ist. Keine Behandlung; raten Sie der Kundin zum Arztbesuch.",
            "**Eine Kundin, die schon einmal auf Gel reagiert hat.** Anzeichen sind Juckreiz, Rötungen oder Bläschen rund um die Nägel nach früheren Behandlungen.",
            "**Bis aufs Nagelbett abgekaute Nägel.** Gel muss am Naturnagel haften. Ist kaum Nagel da, findet es wenig Halt und kommt der Haut sehr nahe. Bei diesen Kundinnen ist es oft besser, die Nägel eine Zeit lang zu pflegen, bis sie nachgewachsen sind, und die Modellage danach zu machen.",
          ],
        },
        { img: { src: img("mong-can-sat-chua-nen-lam-builder-gel"), alt: "Zwei Hände auf einem cremefarbenen Handtuch, die Nägel sehr kurz abgekaut, mit ausgefransten Rändern und trockener Haut ringsum" } },
        { p: "Woran Sie erkennen, dass Sie besser ablehnen, beschreibt die Lektion [Wann Sie nicht behandeln](lesson:khi-nao-khong-lam) aus dem Kurs Hygiene und Sicherheit." },
      ],
    },
    {
      id: "apex-aufbaugel",
      title: "Was ist der Apex, und wie ist eine Aufbaugel-Modellage aufgebaut",
      blocks: [
        { p: "Eine gute Modellage mit Aufbaugel ist nicht gleichmäßig dick wie ein Brett. Sie hat eine Form: dünn direkt an der Nagelhaut, dünn an der Spitze und am dicksten an einem Punkt, den man **Apex** nennt." },
        { p: "Der Grund liegt darin, wie ein Nagel belastet wird. Jeden Tag tippt die Kundin, öffnet Deckel, schließt Knöpfe. Der Nagel wird nach oben gedrückt und bricht meist an derselben Stelle: dort, wo er das Nagelbett verlässt und die freie Nagelkante beginnt. Das ist die Stresszone. Der Apex liegt genau über ihr, ein kleines Stück dahinter. Dort ist das Gel am dicksten und wirkt wie ein Stützbalken, sodass sich der Nagel nicht biegt. Eine völlig flache Schicht bewirkt das Gegenteil: Der Nagel federt weiter jeden Tag auf und ab, und das Gel löst sich nach und nach." },
        { img: { src: img("diem-apex-builder-gel-nhin-tu-canh-ben"), alt: "Ein Finger von der Seite gesehen, das klare rosa Aufbaugel bildet einen sanften Bogen, der etwa in der Nagelmitte am höchsten ist", caption: "Von der Seite: dünn am Ansatz und an der Spitze, am höchsten am Apex." } },
        { p: "Von der Spitze aus betrachtet hat der Nagel eine Wölbung wie ein C. Das Gel folgt dieser C-Kurve auf beiden Seiten gleichmäßig. An den Seitenwällen bleibt es schmal und sauber, gerade entlang der Nagelkante, ohne Wulst und ohne auf die Haut zu laufen." },
        { img: { src: img("do-cong-chu-c-nhin-tu-dau-mong"), alt: "Eine Fingerspitze zeigt direkt in die Kamera, die mit Gel überzogene Nagelkante bildet auf beiden Seiten einen gleichmäßigen C-förmigen Bogen" } },
        { note: "Gewöhnen Sie sich an, jeden Nagel aus drei Blickwinkeln zu prüfen: von oben, von der Seite und von der Spitze. Nur von oben ist eine flache oder schief liegende Schicht kaum zu erkennen.", kind: "tip", title: "Drei Blickwinkel" },
      ],
    },
    {
      id: "aufbaugel-loest-sich",
      title: "Warum sich Aufbaugel nach einer Woche am Nagelansatz löst",
      blocks: [
        { p: "Die Kundin kommt nach einer Woche wieder, und das Gel hat sich an der Nagelhaut abgehoben: eines der häufigsten Probleme bei dieser Behandlung. Meist steckt einer von vier Gründen dahinter." },
        {
          table: {
            head: ["Ursache", "Was passiert", "So vermeiden Sie es"],
            rows: [
              ["Hastige Vorarbeit", "Fett, Feuchtigkeit oder Glanz auf dem Nagel, oder ein Häutchen auf der Nagelplatte; das Gel haftet nicht", "Trocken arbeiten, Häutchen entfernen, Glanz abnehmen, reinigen, Nagel nicht mehr berühren"],
              ["Gel auf der Haut", "Gel läuft in die Ecken oder auf die Nagelhaut; die Haut wächst und schiebt es hoch", "Einen haarfeinen Abstand zwischen Gel und Haut lassen"],
              ["Ränder zu dick", "Am Rand entsteht eine Kante, die beim kleinsten Hängenbleiben abplatzt", "Gel am Ansatz und an den Seitenwällen dünn halten"],
              ["Kein Apex", "Der Nagel biegt sich jeden Tag, bis das Gel nachgibt", "Den höchsten Punkt über der Stresszone aufbauen"],
            ],
          },
        },
        { img: { src: img("loi-gel-tran-vao-da-o-chan-mong"), alt: "Nahaufnahme eines roten Gelnagels, bei dem das Gel am Nagelansatz und in den Ecken über den Nagel hinaus auf die Haut gelaufen ist", caption: "Das Bild zeigt einen Fehler: Gel ist am Nagelansatz auf die Haut geflossen. So eine Schicht hebt sich ab, wenn die Haut nachwächst, und nicht ausgehärtetes Gel auf der Haut kann außerdem eine Allergie auslösen." } },
      ],
    },
    {
      id: "waerme-und-allergie",
      title: "Aufbaugel brennt unter der Lampe: Wärme und Allergierisiko",
      blocks: [
        { p: "Gel gibt beim Aushärten Wärme ab, und je dicker die Schicht, desto mehr. Aufbaugel ist dicker als Gellack, deshalb spüren Kundinnen in den ersten Sekunden oft ein Brennen. Viele Lampen haben einen Modus mit geringer Hitze, und manche Hersteller empfehlen, das Gel ein paar Sekunden kurz zu fixieren, bevor es voll aushärtet. Halten Sie sich an die Anleitung Ihrer Marke." },
        { img: { src: img("den-led-ho-builder-gel"), alt: "Eine weiße, kuppelförmige LED-Nagellampe auf einem Steintisch, im Inneren leuchten die Dioden violettblau" } },
        {
          ul: [
            "Spürt die Kundin Hitze, darf sie die Hand für ein paar Sekunden herausnehmen; danach kommt sie wieder hinein, und die volle Zeit wird trotzdem ausgehärtet. Lassen Sie eine Kundin nie Schmerzen aushalten: Zu viel Hitze kann das Nagelbett schädigen.",
            "Arbeiten Sie lieber mit zwei mittleren Schichten als mit einer sehr dicken. Eine dünnere Schicht wird weniger heiß und härtet gleichmäßiger aus.",
            "Brechen Sie das Aushärten nicht ab. Nicht vollständig ausgehärtetes Gel löst sich leicht und löst eher Allergien aus.",
          ],
        },
        { h3: "Drei Regeln gegen Allergien" },
        {
          ol: [
            "Nicht ausgehärtetes Gel berührt nie die Haut der Kundin und nie Ihre eigene.",
            "Das Gel härtet vollständig aus: unter dem Lampentyp, den der Hersteller empfiehlt, die volle Zeit, ohne zu dicke Schichten.",
            "Feilstaub wird abgesaugt, nie weggepustet, denn auch Staub von nicht ganz ausgehärtetem Gel kann Allergien auslösen.",
          ],
        },
        { note: "In der EU müssen Nagelprodukte mit HEMA die Hinweise „nur für gewerbliche Verwendung“ und „kann allergische Reaktionen hervorrufen“ tragen ([Verordnung (EU) 2020/1682](https://eur-lex.europa.eu/eli/reg/2020/1682/oj/eng)). Seit dem 1. September 2025 ist TPO in Nagelprodukten in der EU verboten; prüfen Sie den Bestand in Ihrem Studio. Die Vorschriften unterscheiden sich von Land zu Land, informieren Sie sich, was dort gilt, wo Sie arbeiten.", kind: "warn", title: "Regeln zu Inhaltsstoffen" },
        { p: "Mehr dazu finden Sie in der Lektion [Allergien und Chemikalien](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "biab-auffuellen",
      title: "Wie oft BIAB aufgefüllt wird und was Sie der Kundin sagen",
      blocks: [
        { p: "Während der Nagel wächst, wandert das Gel langsam Richtung Spitze und nimmt den Apex mit. Das Gerüst verschiebt sich nach vorn, der Nagel wird kopflastig und bricht oder löst sich leichter. Deshalb kommt die Kundin üblicherweise alle 3–4 Wochen zum Auffüllen: Die alte Schicht wird dünner gefeilt, der nachgewachsene Bereich am Ansatz wird bedeckt und der Apex an der richtigen Stelle neu aufgebaut." },
        { img: { src: img("builder-gel-moc-ra-can-dam-lai"), alt: "Nahaufnahme eines herausgewachsenen Aufbaugel-Nagels, an dem nahe der Nagelhaut ein Streifen Naturnagel ohne Gel zu sehen ist", caption: "Nach einigen Wochen ist der Nachwuchs am Ansatz sichtbar, und der Apex ist Richtung Spitze gewandert." } },
        { p: "Haftet die alte Schicht noch gut, können Sie viele Male auffüllen, ohne sie ganz zu entfernen. So bleibt dem Naturnagel ein Ablösen nach dem anderen erspart." },
        { p: "Der Rest ist ein ehrliches Gespräch. Ein Satz genügt: „Diese Schicht schützt Ihre Nägel vor dem Brechen, damit sie länger werden können. Schneller wachsen sie davon nicht.“ Dazu kommt:" },
        {
          ul: [
            "Wenn sich etwas löst, nicht abziehen oder abhebeln, sondern ins Studio kommen.",
            "Beim Abwaschen und Putzen Handschuhe tragen.",
            "Jeden Tag Nagelöl rund um die Nägel einarbeiten.",
          ],
        },
        { p: "Eine Kundin, die das versteht, hilft Ihnen, ihre Nägel zu pflegen. Ist die Theorie klar, geht es mit dem Praxisartikel weiter: [Aufbaugel auf Naturnägel auftragen](lesson:builder-gel), Schritt für Schritt." },
      ],
    },
    {
      id: "auffuelltermine",
      title: "Auffülltermine in den Buchungskalender Ihres Studios",
      blocks: [
        { p: "Aufbaugel lebt vom Auffüllrhythmus, deshalb sollte das Studio das Auffüllen als eigene Leistung anbieten. In VaraaAi [legen Sie eine Leistung an](lesson:dich-vu), zum Beispiel „Aufbaugel auffüllen“, mit der Dauer, die sie bei Ihnen wirklich braucht, und tragen den nächsten Termin in den [Terminkalender](lesson:lich-hen) ein, bevor die Kundin geht. Wer schon einen Termin hat, lässt das Gel selten überfällig werden und knibbelt seltener zu Hause daran herum." },
      ],
    },
  ],
  faq: [
    {
      q: "Ist BIAB dasselbe wie Aufbaugel?",
      a: "BIAB steht für „Builder in a Bottle“ und ist die Bezeichnung, die viele Studios für Aufbaugel aus dem Fläschchen verwenden. Die meisten dieser Gele sind Soak-off-Gele, also dieselbe Familie wie dicke Base- und Rubber-Base-Gele. Daneben gibt es Hartgel, das sich nicht in Aceton löst und abgefeilt werden muss.",
    },
    {
      q: "Was ist der Unterschied zwischen Aufbaugel und Gellack?",
      a: "Gellack ist dünnflüssig, dient vor allem der Farbe und macht den Nagel nicht steifer. Aufbaugel ist viel dicker, verläuft von selbst und härtet zu einem Gerüst aus, das den Naturnagel stützt. Gellack kann auf eine Schicht Aufbaugel lackiert werden.",
    },
    {
      q: "Werden Nägel mit Aufbaugel stärker oder wachsen sie schneller?",
      a: "Nein. Aufbaugel lässt Nägel nicht schneller wachsen und behandelt sie nicht. Es schützt den Nagel vor dem Biegen und Brechen, während er wächst, und so behält die Kundin die Länge ihrer Naturnägel.",
    },
    {
      q: "Wo sitzt der Apex beim Aufbaugel?",
      a: "Der Apex ist die dickste Stelle der Gelschicht. Er liegt über der Stresszone, wo der Nagel das Nagelbett verlässt und die freie Nagelkante beginnt, ein kleines Stück dahinter. Der Bereich an der Nagelhaut und die Spitze bleiben dünn.",
    },
    {
      q: "Warum brennt Aufbaugel unter der Lampe?",
      a: "Gel gibt beim Aushärten Wärme ab, umso mehr, je dicker die Schicht ist, und Aufbaugel ist dicker als Gellack. Brennt es, nimmt die Kundin die Hand ein paar Sekunden heraus, legt sie wieder hinein, und das Gel härtet die volle Zeit aus. Ein Modus mit geringer Hitze, kurzes Fixieren, wenn der Hersteller es empfiehlt, und zwei mittlere statt einer dicken Schicht helfen ebenfalls.",
    },
    {
      q: "Wie oft muss BIAB aufgefüllt werden?",
      a: "Üblich sind 3–4 Wochen. Mit dem Wachstum wandert der Apex nach vorn, der Nagel wird kopflastig und bricht oder löst sich leichter. Beim Auffüllen wird die alte Schicht dünner gefeilt, der Nachwuchs bedeckt und der Apex neu aufgebaut. Haftet die alte Schicht noch gut, muss sie nicht ganz entfernt werden.",
    },
  ],
  related: ["builder-gel", "gel-hieu-dung", "thao-gel-hieu-dung", "fill-mong-hieu-dung"],
};

export default article;

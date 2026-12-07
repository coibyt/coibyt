import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/noi-mong-form/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "nagelverlaengerung-mit-schablone-anleitung",
  lesson: "noi-mong-form",
  category: "nail",
  title: "Nagelverlängerung mit Schablone: 10 Schritte vom Anlegen der Schablone bis zum Feilen",
  metaTitle: "Nagelverlängerung mit Schablone: Anleitung in 10 Schritten",
  metaDescription:
    "Nagelverlängerung mit Schablone Schritt für Schritt: Länge wählen, Schablone zuschneiden und anlegen, aus drei Richtungen prüfen, Apex aufbauen, Schablone lösen.",
  keyword: "Nagelverlängerung mit Schablone",
  keywords: ["Nagelschablone anlegen", "Gelnägel mit Schablone Anleitung", "Papierschablone anpassen", "Schablone abnehmen", "Gel-Verlängerung feilen", "Schablonenmodellage für Anfänger"],
  excerpt: "Der komplette Ablauf für Verlängerungen aus Aufbaugel auf Schablonen: zehn Schritte, die Kontrolle aus drei Richtungen, das Abnehmen der Schablone und die Fehler, die Sie am Tisch beheben.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-noi-mong-bang-form-tai-salon"),
    alt: "Eine Nageldesignerin mit Dutt und schwarzen Handschuhen verlängert die Nägel einer Kundin an einem weißen Steintisch in einem Studio mit Kronleuchter und vergoldetem Spiegel",
  },
  takeaways: [
    "Drei Dinge gelten für den ganzen Termin: **die Schablone eng und gerade**, kein Gel auf der Haut und der Apex an der richtigen Stelle.",
    "Die freie Kante des Naturnagels kurz feilen, aber **ein wenig stehen lassen**, damit die Schablone Halt hat.",
    "Sitzt die Schablone, prüfen Sie sie von oben, von der Spitze und von der Seite, bevor Gel daraufkommt.",
    "Die Verlängerungsschicht auf der Schablone ist nur **eine dünne Grundlage**. Die Stabilität kommt von der Deckschicht mit dem Apex über der Stresszone.",
    "Die Schablone lösen Sie, indem Sie die Enden lockern und sie **nach unten abziehen**, nie nach oben biegen.",
  ],
  intro: [
    "Eine Nagelverlängerung mit Schablone besteht aus zwei Aufgaben nacheinander: zuerst eine genaue Form unter die freie Nagelkante legen, dann darauf Aufbaugel aufbauen. Der Gel-Teil wird Ihnen von der Aufbaugel-Schicht auf dem Naturnagel vertraut vorkommen. Neu ist die Schablone, und sie entscheidet über die Form des Nagels.",
    "Dieser Artikel folgt der Lektion „Extensions on forms: step-by-step practice“ aus dem Nagelkurs der VaraaAi Academy. Danach können Sie den ganzen Ablauf durchführen: die Länge mit der Kundin festlegen, die Schablone zuschneiden und anlegen, die Verlängerung aufbauen, den Apex formen, die Schablone abnehmen, in Form feilen und den Auffülltermin vereinbaren.",
  ],
  sections: [
    {
      id: "drei-regeln",
      title: "Drei Regeln für jede Verlängerung mit Schablone",
      blocks: [
        {
          ol: [
            "**Die Schablone eng und gerade.** Sie liegt ohne Spalt dicht unter der freien Nagelkante und setzt die Linie des Naturnagels fort. Das Gel folgt nur der Schablone.",
            "**Kein Gel auf der Haut.** Nicht an der Nagelhaut, nicht in den seitlichen Ecken und nicht am Rand der Schablone, wo Gel auf die Fingerkuppe laufen kann.",
            "**Der Apex an der richtigen Stelle.** Der höchste Punkt des Gels liegt über der Stresszone, wo der Naturnagel das Nagelbett verlässt, damit er den langen Teil davor tragen kann.",
          ],
        },
        { p: "Warum eine leicht verrutschte Schablone die ganze Modellage verdirbt und wie Sie zur Länge beraten, erklärt der Theorieartikel [Nagelschablonen für Gelnägel](lesson:noi-mong-form-hieu-dung). Hier geht es um die Handgriffe." },
      ],
    },
    {
      id: "schablone-pruefen",
      title: "Die Schablone vor dem Gel aus drei Richtungen prüfen",
      blocks: [
        { p: "Das sind die wertvollsten Sekunden des ganzen Termins. Eine verdrehte oder geneigte Schablone baut den Fehler in die ganze Struktur des Nagels ein, und Feilen kann ihn danach kaum beheben. Prüfen Sie, solange noch kein Gel auf der Schablone ist." },
        {
          table: {
            head: ["Blickrichtung", "So sieht eine richtig sitzende Schablone aus"],
            rows: [
              ["Von oben", "In einer Linie mit dem Finger, mittig zum Nagel"],
              ["Von der Spitze", "Waagerecht, zu keiner Seite gekippt"],
              ["Von der Seite", "Setzt die Nagellinie fort, ohne abzufallen oder anzusteigen"],
            ],
          },
        },
        { img: { src: img("kiem-tra-form-noi-mong-tu-dau-mong"), alt: "Eine Fingerspitze zeigt direkt in die Kamera, eine Metallschablone sitzt waagerecht und eng unter der freien Nagelkante, auf beiden Seiten gleichmäßig", caption: "Von der Spitze: Die Schablone liegt waagerecht und kippt zu keiner Seite." } },
        { img: { src: img("kiem-tra-form-noi-mong-tu-canh-ben"), alt: "Ein Finger von der Seite, eine dünne Metallschablone verläuft gerade aus der freien Nagelkante heraus, als wäre der Nagel länger gewachsen", caption: "Von der Seite: Die Schablone setzt die Nagellinie fort, ohne abzufallen oder anzusteigen." } },
        { p: "Erst wenn alle drei Ansichten stimmen, drücken Sie die Enden der Schablone unter dem Finger zusammen, damit sie nicht verrutscht." },
      ],
    },
    {
      id: "finger-fuer-finger",
      title: "Finger für Finger, und warum die Verlängerungsschicht dünn bleibt",
      blocks: [
        { p: "Eine Schablone pro Finger. Solange Sie lernen, arbeiten Sie einen Finger nach dem anderen: Schablone anlegen, Verlängerung aufbauen, aushärten, dann erst weiter. Mit etwas Übung können Sie mehrere Schablonen auf einmal anlegen. Der Daumen wird meist einzeln gemacht, weil er schräg zu den anderen Fingern steht und sich schlecht gleichzeitig in die Lampe legen lässt." },
        { p: "Einsteigerinnen häufen oft Gel auf die Schablone, aus Sorge, die Verlängerung könnte zu schwach werden. Dadurch lässt sich die Form schwer kontrollieren, und Gel läuft leichter über den Rand der Schablone. Die Verlängerungsschicht muss nur dünn sein, wie ein Fundament. Die Stabilität kommt von der Deckschicht danach, mit dem Apex genau über der Stresszone." },
        { img: { src: img("up-tay-khach-cho-gel-don-ve-giua"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen hält die umgedrehte Hand einer Kundin auf einem Kissen, die Verlängerungen noch auf den Schablonen und nach unten zum Tisch gerichtet", caption: "Nach der Deckschicht wird die Hand ein paar Sekunden umgedreht, damit sich das Gel zu einem sanften Bogen in der Mitte sammelt." } },
        { note: "Spürt die Kundin unter der Lampe ein Brennen, darf sie die Hand für ein paar Sekunden herausnehmen; danach kommt sie wieder hinein, und das Aushärten wird zu Ende gebracht. Aushärtezeit, Lampenmodus und der Umgang mit der Basisschicht (aushärten oder nicht) richten sich immer nach der Herstelleranleitung. Seit dem 1. September 2025 ist TPO in Nagelprodukten in der EU verboten; die Vorschriften unterscheiden sich von Land zu Land.", kind: "warn", title: "Unter der Lampe" },
      ],
    },
    {
      id: "typische-fehler",
      title: "Typische Fehler bei der Verlängerung mit Schablone und was hilft",
      blocks: [
        {
          table: {
            head: ["Was Sie sehen", "Ursache", "Was Sie tun"],
            rows: [
              ["Gelwulst unter der Verlängerung oder Gel auf der Haut unter der Nagelkante", "Schablone lag nicht eng an, Gel lief in den Spalt", "Vorsichtig sauber feilen. Nächstes Mal die Rundung zuschneiden und enger anlegen"],
              ["Verlängerung reißt oder löst sich beim Abnehmen", "Schablone nach oben gebogen oder vor dem vollständigen Aushärten abgenommen", "Volle Zeit aushärten, Enden lockern, Schablone nach unten abziehen"],
              ["Apex zu niedrig oder eine Seite dicker", "Perle nicht mittig gesetzt oder höchsten Punkt weggefeilt", "Mit der Feile korrigieren oder dünn nachlegen, aushärten, erneut feilen"],
              ["Gel auf der Haut an der Nagelhaut oder auf der Fingerkuppe", "Gel zu nah an die Haut geführt oder über den Schablonenrand gelaufen", "Eine Haarbreite vor der Haut stoppen; Übergelaufenes vor dem Aushärten entfernen"],
              ["Dünn an der Nagelhaut, Schmerz beim Feilen", "Feile ist in den Naturnagel geraten", "An der Nagelhaut das Gel nur leicht ausdünnen, damit es übergeht"],
            ],
          },
        },
      ],
    },
    {
      id: "pflegetipps",
      title: "Was Sie der Kundin nach der Verlängerung sagen",
      blocks: [
        { p: "Die Kundin hat jetzt eine Länge, an die ihre Hände nicht gewöhnt sind. Ein paar Worte, während Sie das Öl einmassieren, helfen über die ersten Tage:" },
        {
          ul: [
            "In den ersten Tagen beim Öffnen von Autotüren, beim Tippen und beim Zuknöpfen auf die neue Länge achten.",
            "Nicht an den Nägeln knibbeln und sie nicht als Werkzeug benutzen.",
            "Beim Abwaschen und Putzen Handschuhe tragen.",
            "Wenn sich etwas löst oder einreißt, ins Studio kommen, nicht selbst abziehen oder kleben.",
            "Den Auffülltermin in etwa 3–4 Wochen vereinbaren.",
          ],
        },
        { p: "Ist die Kundin gegangen, kommen benutzte Papierschablonen in einen Abfalleimer mit Deckel. Metallschablonen werden zusammen mit den anderen Metallinstrumenten gereinigt und desinfiziert, bevor sie wieder zum Einsatz kommen, nach dem Ablauf im Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu)." },
      ],
    },
    {
      id: "auffuelltermin-und-notizen",
      title: "Auffülltermin buchen und die Nagelform der Kundin festhalten",
      blocks: [
        { p: "Verlängerungen halten nur, wenn die Kundin pünktlich zum Auffüllen kommt. In VaraaAi tragen Sie den Auffülltermin 3–4 Wochen im Voraus in den [Terminkalender](lesson:lich-hen) ein, während die Kundin bezahlt. Notieren Sie die gewählte Länge und Form in ihrer [Kundenkartei](lesson:khach-hang), damit beim nächsten Mal jede Nageldesignerin im Studio genau daran anknüpfen kann. Stehen Verlängerungen noch nicht auf Ihrer Buchungsseite, [legen Sie die Leistung an](lesson:dich-vu), mit der Zeit, die sie bei Ihnen wirklich braucht." },
      ],
    },
  ],
  howTo: {
    title: "Nagelverlängerung mit Schablone, Schritt für Schritt",
    id: "schablone-schritte",
    after: "drei-regeln",
    lead: "Die zehn Schritte folgen der Reihenfolge im Video. Schritt 3 und 4 machen den Unterschied zur Modellage auf dem Naturnagel, nehmen Sie sich dafür Zeit.",
    supplies: [
      "Papier- oder Metallschablonen, eine kleine Schere zum Zuschneiden der Papierschablonen",
      "Sterilisierter Nagelhautschieber, Feile mit 180er Körnung, feiner Buffer",
      "Fusselfreie Zelletten und Cleaner",
      "Aufbaugel und Gelpinsel",
      "Die Lampe, die der Gelhersteller vorschreibt",
      "Staubabsaugung, Maske, Staubpinsel",
      "Farbgel, wenn die Kundin Farbe möchte, Top Coat, Nagelöl, Handschuhe",
    ],
    steps: [
      {
        name: "Beraten, prüfen und die Länge wählen",
        text: "Waschen und desinfizieren Sie Ihre Hände und die der Kundin und sehen Sie sich Nägel und Haut genau an. Ein Nagel, der sich vom Nagelbett löst, Verfärbungen, geschwollene gerötete Haut, Eiter oder eine offene Wunde bedeuten: keine Behandlung, sondern der Rat zum Arztbesuch. Fragen Sie, ob Gel schon einmal Juckreiz, Rötungen oder Bläschen verursacht hat. Wählen Sie Länge und Form gemeinsam, passend zu den Naturnägeln und ihrem Alltag; bei der ersten Modellage eine mittlere Länge. Sagen Sie gleich, dass sie in etwa 3–4 Wochen zum Auffüllen kommen muss.",
      },
      {
        name: "Nägel trocken vorbereiten",
        text: "Arbeiten Sie wie beim [Gellack](lesson:son-gel) und beim [Aufbaugel auf Naturnägeln](lesson:builder-gel): Nagelhaut zurückschieben, leicht mattieren, Staub abbürsten, reinigen und die Nagelplatte danach nicht mehr berühren. Die freie Kante des Naturnagels feilen Sie kurz und sauber, lassen aber ein wenig stehen. Ohne freie Kante hat die Schablone keinen Halt.",
      },
      {
        name: "Schablone anprobieren und zuschneiden",
        text: "Lösen Sie die Schablone vom Trägerpapier und probieren Sie sie unter der freien Nagelkante an. Passt die Rundung nicht zur Nagelkante, schneiden Sie sie zu, bis die Schablone ohne Spalt an der Unterseite des Nagels anliegt. Jeder Nagel hat eine andere Wölbung, also schneiden Sie ruhig für jeden Finger neu zu.",
        image: { src: img("cat-form-giay-cho-khop-dau-mong"), alt: "Zwei Hände in schwarzen Handschuhen schneiden mit einer kleinen goldenen Schere die Aussparung einer gelben Papierschablone zu", caption: "Die Rundung der Papierschablone wird für jeden Finger an die freie Nagelkante angepasst." },
      },
      {
        name: "Schablone anlegen und aus drei Richtungen prüfen",
        text: "Schieben Sie die Schablone unter die freie Nagelkante, bis sie ohne Spalt eng anliegt. Schauen Sie von oben, von der Spitze und von der Seite. Stimmen alle drei Ansichten, drücken Sie die Enden der Schablone unter dem Finger zusammen, damit sie hält.",
        image: { src: img("kiem-tra-form-noi-mong-tu-tren-xuong"), alt: "Ein Finger von oben mit einer Metallschablone unter der freien Nagelkante, die Schablone liegt in einer Linie mit dem Finger und mittig zum Nagel", caption: "Von oben: Die Schablone liegt in einer Linie mit dem Finger und mittig zum Nagel." },
      },
      {
        name: "Eine hauchdünne Basisschicht auftragen",
        text: "Nehmen Sie wenig Gel auf, arbeiten Sie es sanft in die Nagelplatte ein, streifen Sie den Überschuss ab und lassen Sie einen feinen Abstand zur Haut. Aushärten oder nass weiterarbeiten, genau so, wie es die Gelmarke vorschreibt, die Sie verwenden.",
      },
      {
        name: "Die Verlängerung auf der Schablone aufbauen",
        text: "Setzen Sie Gel direkt vor die Kante des Naturnagels und ziehen Sie es dünn über die Schablone, sodass der lange Teil entsteht, verbunden mit der freien Kante des Naturnagels. Länge und Form der Spitze legen Sie jetzt fest, die Seitenwälle gerade als Fortsetzung der natürlichen. Das Gel darf nicht über den Rand der Schablone laufen. Halten Sie diese Schicht dünn und härten Sie sie so lange aus, wie der Hersteller angibt.",
        image: { src: img("dung-phan-noi-bang-gel-tren-form"), alt: "Ein flacher Pinsel zieht klares rosa Aufbaugel von der Kante des Naturnagels über eine Metallschablone und formt den langen Teil des Nagels" },
      },
      {
        name: "Deckschicht auftragen und den Apex formen",
        text: "Setzen Sie eine Gelperle über die Stresszone, dort, wo der Naturnagel das Nagelbett verlässt. Führen Sie sie sanft Richtung Nagelhaut und stoppen Sie eine Haarbreite vor der Haut, dann zu den Seitenwällen und über die ganze Verlängerung, die Spitze wird versiegelt. Drehen Sie die Hand der Kundin um und halten Sie sie ein paar Sekunden ruhig, damit sich das Gel in der Mitte sammelt. Zurückdrehen, von der Seite und von der Spitze prüfen und korrigieren, solange das Gel nass ist. Die volle Zeit aushärten und eine eventuelle Schwitzschicht abwischen.",
        image: { src: img("dat-hat-gel-o-vung-chiu-luc-tao-apex"), alt: "Die Pinselspitze setzt eine Perle Aufbaugel in die Mitte eines Nagels, dessen Verlängerung schon auf einer Metallschablone aufgebaut ist, nahe dem Ende des Naturnagels", caption: "Die Perle für die Deckschicht kommt über die Stresszone, nicht direkt an die Nagelhaut." },
      },
      {
        name: "Die Schablone abnehmen",
        text: "Lockern Sie die Enden der Schablone ein wenig und ziehen Sie sie dann nach unten, weg von der freien Nagelkante. Biegen Sie sie nicht nach oben, sonst kann die Verlängerung reißen oder sich lösen. Prüfen Sie die Unterseite: Sie sollte glatt und sauber sein und nahtlos in den Naturnagel übergehen. Ist ein Gelwulst entstanden, feilen Sie ihn vorsichtig weg.",
        image: { src: img("go-form-noi-mong-keo-xuong-duoi"), alt: "Eine Hand im schwarzen Handschuh zieht eine Metallschablone nach unten von einer ausgehärteten, mandelförmigen Verlängerung in Milchrosa ab" },
      },
      {
        name: "In Form feilen",
        text: "Schalten Sie die Absaugung ein, setzen Sie eine Maske auf und nehmen Sie eine 180er Feile. Formen Sie die Spitze und feilen Sie die Seitenwälle gerade und parallel. Dann legen Sie die Feile flach auf den Nagel und glätten die Oberfläche, ohne den Apex abzutragen. An der Nagelhaut feilen Sie nur leicht, damit das Gel in den Naturnagel übergeht, ohne in den Nagel selbst zu feilen. Staub abbürsten statt wegpusten, reinigen und erneut aus drei Richtungen prüfen: gleiche Länge, gleiche Form und ein mäßig hoher Apex über der Stresszone.",
        image: { src: img("dua-dau-mong-noi-bang-dua-180"), alt: "Eine graue Feile liegt an der Spitze einer mandelförmigen Verlängerung, um sie zu formen, der Finger der Kundin wird von einer Hand im schwarzen Handschuh gehalten" },
      },
      {
        name: "Farbe, Top Coat und Öl",
        text: "Für einen natürlichen Look genügt ein glänzender Top Coat. Für Farbe tragen Sie Farbgel sehr dünn auf. Der Top Coat versiegelt die freie Kante und härtet die volle Zeit aus. Zum Schluss einen Tropfen Öl auf die Haut rund um jeden Nagel geben und sanft einmassieren, die Pflegetipps mitgeben und den Auffülltermin buchen.",
      },
    ],
  },
  faq: [
    {
      q: "Was braucht man für eine Nagelverlängerung mit Schablone?",
      a: "Papier- oder Metallschablonen, Aufbaugel und einen Pinsel, die Lampe, die der Hersteller vorschreibt, eine 180er Feile, einen feinen Buffer, fusselfreie Zelletten mit Cleaner, eine Staubabsaugung, eine Maske und einen Staubpinsel. Zum Abschluss kommen Top Coat, Nagelöl und, wenn die Kundin möchte, Farbgel dazu.",
    },
    {
      q: "Muss vor dem Anlegen der Schablone etwas vom Naturnagel stehen bleiben?",
      a: "Ja. Die freie Kante des Naturnagels wird kurz und sauber gefeilt, aber ein wenig muss stehen bleiben, damit die Schablone Halt hat. Die Schablone wird unter diese Kante geschoben, bis sie eng anliegt.",
    },
    {
      q: "Woran erkenne ich, dass die Nagelschablone richtig sitzt?",
      a: "Prüfen Sie aus drei Richtungen, bevor Gel daraufkommt. Von oben liegt die Schablone in einer Linie mit dem Finger und mittig zum Nagel. Von der Spitze aus liegt sie waagerecht. Von der Seite setzt sie die Nagellinie fort, ohne abzufallen oder anzusteigen.",
    },
    {
      q: "Wie nimmt man die Schablone ab, ohne dass die Verlängerung reißt?",
      a: "Erst wenn das Gel vollständig ausgehärtet ist. Lockern Sie die Enden der Schablone ein wenig und ziehen Sie sie dann nach unten, weg von der freien Nagelkante. Biegen Sie die Schablone nie nach oben, sonst kann die Verlängerung reißen oder sich lösen.",
    },
    {
      q: "Woher kommt ein Gelwulst unter der Verlängerung?",
      a: "Die Schablone lag nicht eng an, und Gel ist in den Spalt unter der freien Nagelkante gelaufen. Feilen Sie den Wulst vorsichtig weg. Probieren Sie die Schablone beim nächsten Mal sorgfältiger an und schneiden Sie die Rundung so zu, dass sie an der Unterseite des Nagels anliegt.",
    },
    {
      q: "Sollten Anfängerinnen Schablonen an der ganzen Hand oder Finger für Finger anlegen?",
      a: "Finger für Finger: Schablone anlegen, Verlängerung aufbauen, aushärten, dann weiter. Mit etwas Übung können Sie mehrere Schablonen gleichzeitig anlegen. Der Daumen wird meist einzeln gemacht, weil er schräg zu den anderen Fingern steht und sich schlecht zusammen mit ihnen in die Lampe legen lässt.",
    },
  ],
  related: ["noi-mong-form-hieu-dung", "builder-gel", "dap-bot-acrylic", "fill-mong"],
};

export default article;

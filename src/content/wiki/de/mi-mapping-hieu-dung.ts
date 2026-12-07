import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-mapping-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "lash-mapping-wimpernstil-augenform",
  lesson: "mi-mapping-hieu-dung",
  category: "lash",
  title: "Lash Mapping: welcher Wimpernstil zu welcher Augenform passt und was die Biegungen J, B, C, CC, D, L bewirken",
  metaTitle: "Lash Mapping: Wimpernstil nach Augenform und Biegung",
  metaDescription:
    "Lash Mapping plant Länge und Biegung jeder Zone vor der ersten Wimper. Die fünf Hauptstile, welche Augenform zu welchem passt und wie Sie die Biegung wählen.",
  keyword: "Lash Mapping",
  keywords: [
    "Wimpernverlängerung Augenform",
    "Cat Eye Wimpern",
    "Doll Eye Wimpern",
    "Fox Eye Wimpern",
    "Lash Mapping Schlupflider",
    "Wimpern Biegung J B C CC D L",
    "Wimpernverlängerung hängende Augen",
  ],
  excerpt: "Ein Lash Mapping legt Länge und Biegung jeder Zone des Wimpernkranzes fest. Die fünf Hauptstile, zu welcher Augenform sie meist passen und wie Sie die Biegung wählen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-mi-chon-do-dai-do-cong-tren-vi-mi-de-len-ban-do"),
    alt: "Eine Wimpernstylistin mit hohem Dutt sitzt am Fenster ihres Studios, hält eine zartrosa Wimpernpalette und zeigt mit der Pinzette auf einen Streifen",
  },
  takeaways: [
    "Lash Mapping bedeutet, **Länge und Biegung für jede Zone** des Wimpernkranzes festzulegen, bevor die erste Extension sitzt.",
    "Drei Dinge bestimmen das Mapping: Augenform, Naturwimpern und der Wunsch der Kundin. Die Augenform lesen Sie, solange die Kundin **aufrecht sitzt, die Augen offen hat und geradeaus schaut**.",
    "Die fünf Hauptstile heißen Natural, Doll Eye, Cat Eye, Squirrel und Fox Eye. Sie unterscheiden sich darin, wo der **längste Punkt** liegt.",
    "Die Biegungen reichen von fast gerade (J, B) bis stark gebogen (CC, D). Gewählt wird nach der **Wuchsrichtung der Naturwimper**, damit die Basis der Extension an ihr anliegt.",
    "Welcher Stil zu welcher Augenform passt, sind übliche Tendenzen, keine Regeln. Jede Kundin muss persönlich angesehen werden.",
  ],
  intro: [
    "Was ist Lash Mapping? Es ist eine Karte des Wimpernkranzes: Sie entscheiden, welche Extension wohin kommt, bevor Sie irgendetwas ankleben. Mit denselben Händen und derselben Technik kann allein die Wahl von Länge und Biegung Zone für Zone die Augen größer, länger oder trauriger wirken lassen. Das Mapping ist der Denkteil der Wimpernarbeit.",
    "Dieser Artikel folgt der Lektion „Lash mapping: understand it to choose a style that suits the eye“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sie lernen, ein Augenpaar zu lesen, die fünf Hauptstile zu unterscheiden, zu verstehen, warum ein Cat Eye hängende Augen müder aussehen lässt, und eine Biegung zu wählen, die zur Wuchsrichtung der Naturwimpern passt.",
  ],
  sections: [
    {
      id: "was-ist-lash-mapping",
      title: "Was Lash Mapping ist und warum ein Set eine Karte braucht",
      blocks: [
        { p: "Das Mapping ist der Plan, den Sie vor der ersten Wimper machen. Die Wimpernstylistin teilt den Wimpernkranz vom inneren bis zum äußeren Augenwinkel in einige Zonen und notiert für jede zwei Dinge: wie lang die Wimpern sind und welche Biegung sie haben." },
        { p: "Mit einer Karte werden beide Augen gleich, und das Ergebnis entspricht genau dem, was Sie mit der Kundin besprochen haben. Ohne Karte arbeiten Sie nach Gefühl. Dann passiert es häufig, dass sich die Kundin am Ende aufsetzt und ein Auge länger wirkt als das andere." },
        { p: "Hier geht es um das Denken dahinter. Wie Sie die Linien auf das Augenpad zeichnen, die Längen pro Zone eintragen und die Ankerwimpern setzen, zeigt der Praxisartikel [Wimpern Mapping erstellen](lesson:mi-mapping)." },
      ],
    },
    {
      id: "augen-lesen",
      title: "Erst die Augen lesen: Augenform, Naturwimpern, Wunsch der Kundin",
      blocks: [
        { h3: "Die Augenform" },
        {
          ul: [
            "**Mandelaugen:** leicht länglich, an beiden Enden schmal zulaufend.",
            "**Runde Augen:** weit geöffnet, man sieht viel von der Iris.",
            "**Schlupflider:** Eine Hautfalte vom Brauenknochen hängt über das bewegliche Lid.",
            "**Monolid:** ein glattes Lid ohne Lidfalte.",
            "**Hängende Augen:** Der äußere Augenwinkel liegt tiefer als der innere. Bei **ansteigenden Augen** liegt er höher.",
            "**Tiefliegende Augen:** Die Augen liegen tief unter dem Brauenknochen.",
            "**Augenabstand:** eng stehend oder weit auseinander.",
          ],
        },
        { img: { src: img("dang-mat-hanh-nhan-tron-sup-mi-mot-mi"), alt: "Vier Nahaufnahmen der Augen von vier europäischen Frauen ohne Make-up, die geradeaus schauen, jede mit einer anderen Augenform", caption: "Von links nach rechts, von oben nach unten: Mandelaugen, runde Augen, Schlupflider und Monolid." } },
        { note: "Sehen Sie sich die Augenform an, solange die Kundin aufrecht sitzt, die Augen offen hat und geradeaus schaut. Liegt sie erst mit geschlossenen Augen, sehen fast alle Augen gleich aus.", kind: "tip", title: "Lesen, bevor sie sich hinlegt" },
        { h3: "Die Naturwimpern" },
        { p: "Lang oder kurz, kräftig oder fein, nach unten wachsend, gerade oder schon gebogen, mit lichten Stellen oder Lücken. Die Regel aus der [Classic Wimpernverlängerung](lesson:mi-classic-hieu-dung) steht über jedem Mapping: Eine Extension ist nie länger oder schwerer, als die Naturwimper tragen kann. Ist die Karte noch so schön und die Naturwimpern halten sie nicht, funktioniert sie nicht." },
        { h3: "Der Wunsch der Kundin" },
        { p: "Natürlich oder auffällig, Büroalltag oder bald Hochzeit. Fragen Sie auch, ob sie eine Brille trägt: Zu lange oder zu stark gebogene Wimpern stoßen an die Gläser." },
      ],
    },
    {
      id: "wimpernstile",
      title: "Die Hauptstile: Natural, Doll Eye, Cat Eye, Squirrel und Fox Eye",
      blocks: [
        { p: "Diese fünf Stile sind allgemeine Tendenzen. Studios und Wimpernmarken benennen sie etwas unterschiedlich, doch wo der längste Punkt liegt, bleibt gleich." },
        {
          table: {
            head: ["Stil", "Verteilung der Längen", "Wirkung"],
            rows: [
              ["Natural", "Folgt dem natürlichen Wimpernkranz: innen kurz, nach außen etwas länger, nur wenig länger als die Naturwimpern", "Wie die eigenen Wimpern, nur voller; passt fast allen, sichere Wahl fürs erste Set"],
              ["Doll Eye (Open Eye)", "Am längsten in der Augenmitte, direkt über der Pupille, zu beiden Enden kürzer", "Größer, runder, wacher"],
              ["Cat Eye", "Innen kurz, dann immer länger, am längsten im äußeren Augenwinkel", "Verlängert das Auge, hebt den äußeren Winkel leicht an"],
              ["Squirrel", "Am längsten bei etwa dem äußeren Drittel, ganz außen wieder etwas kürzer", "Angehoben, ohne dass der äußere Winkel nach unten gezogen wird"],
              ["Fox Eye", "Innen und Mitte eher kurz und natürlich; nur der äußerste Teil länger, meist stärker gebogen, Richtung Brauenende zeigend", "Äußerer Winkel angehoben, schmal und markant"],
            ],
          },
        },
        { img: { src: img("kieu-noi-mi-tu-nhien"), alt: "Eine blonde Kundin schaut geradeaus und trägt ein Set im Natural-Stil, die Extensions nur wenig länger als ihre eigenen und zum äußeren Winkel hin sanft länger", caption: "Natural: folgt dem eigenen Wimpernkranz der Kundin." } },
        { img: { src: img("kieu-noi-mi-bup-be-dai-nhat-o-giua-mat"), alt: "Eine blonde Kundin schaut geradeaus mit Wimpern im Doll-Eye-Stil, die längsten Extensions in der Mitte jedes Auges, sodass die Augen rund und weit offen wirken", caption: "Doll Eye: Der längste Punkt liegt in der Augenmitte über der Pupille." } },
        { img: { src: img("kieu-noi-mi-mat-meo-dai-nhat-o-duoi-mat"), alt: "Eine blonde Kundin schaut geradeaus mit Wimpern im Cat-Eye-Stil, innen kurz und im äußeren Winkel am längsten, wodurch die Augen länger wirken", caption: "Cat Eye: Der längste Punkt liegt im äußeren Augenwinkel." } },
        { img: { src: img("kieu-noi-mi-mat-cao-nang-duoi-mat"), alt: "Eine blonde Kundin schaut geradeaus mit Wimpern im Fox-Eye-Stil, die äußeren Wimpern länger und schräg nach oben zum Ende der Augenbraue gerichtet", caption: "Fox Eye: Nur der äußerste Teil ist lang und zeigt nach oben." } },
      ],
    },
    {
      id: "stil-nach-augenform",
      title: "Welcher Wimpernstil meist zu welcher Augenform passt",
      blocks: [
        { p: "Die Tabelle zeigt, was üblicherweise gilt. Sie ist ein Ausgangspunkt für die Beratung und ersetzt nie den Blick auf die echten Augen vor Ihnen." },
        {
          table: {
            head: ["Augenform", "Passt meist", "Achten Sie auf"],
            rows: [
              ["Mandelaugen, kleine Augen", "Doll Eye", "Natural bleibt die sichere Wahl fürs erste Set"],
              ["Runde Augen", "Cat Eye, weil es das Auge verlängert", "Doll Eye kann runde Augen zu rund machen"],
              ["Eng stehende Augen", "Cat Eye, weil es die Augen nach außen zieht", "Der längste Punkt liegt im äußeren Winkel"],
              ["Weit auseinander", "Betonung von innerem Winkel und Mitte", "Den äußeren Winkel nicht verlängern"],
              ["Hängende Augen", "Doll Eye oder längster Punkt Richtung Mitte, außen mehr Biegung", "Die längsten Wimpern nicht in den äußeren Winkel setzen"],
              ["Schlupflider, Monolid", "Mehr Biegung, damit die Wimpern über die Falte steigen", "Die Hautfalte verdeckt Wimpern leicht"],
              ["Tiefliegende Augen", "Mäßige Länge und Biegung", "Zu lange oder zu gebogene Wimpern stoßen beim Öffnen an Oberlid oder Brauenknochen"],
            ],
          },
        },
        { h3: "Hängende Augen und Cat Eye: eine häufige Situation" },
        { p: "Eine Kundin mit hängenden Augen sieht online ein Cat-Eye-Foto und will genau das. Setzen Sie es um, sammeln sich die längsten und schwersten Wimpern im äußeren Winkel und ziehen ihn noch weiter nach unten. Die Augen wirken müder und trauriger. Bei hängenden Augen rücken Sie den längsten Punkt näher zur Mitte und geben dem äußeren Teil mehr Biegung, damit das Auge angehoben wirkt." },
        { img: { src: img("loi-kieu-mat-meo-tren-mat-cup"), alt: "Nahaufnahme einer Frau mit hängenden Augen und sehr langen, dichten Extensions im äußeren Winkel, die über den Augenwinkel herabhängen und das Auge schwer machen", caption: "Beispiel für einen Stilfehler: lange, schwere Wimpern im äußeren Winkel ziehen hängende Augen weiter nach unten." } },
        { img: { src: img("mat-sup-mi-voi-soi-mi-noi-cong-nhieu"), alt: "Nahaufnahme einer Frau mit Schlupflidern, die geradeaus schaut; ihre Extensions biegen sich über die Hautfalte am Lid hinaus und bleiben gut sichtbar", caption: "Schlupflider: Eine stärkere Biegung lässt die Wimpern über der Falte sichtbar werden." } },
      ],
    },
    {
      id: "biegungen",
      title: "Die Biegungen J, B, C, CC, D, L und die Wuchsrichtung der Naturwimper",
      blocks: [
        { p: "Extensions werden mit Buchstaben bezeichnet, und das Prinzip ist einfach: von fast gerade bis stark gebogen." },
        {
          table: {
            head: ["Biegung", "Form", "Wirkung"],
            rows: [
              ["J, B", "Fast gerade", "Natürlicher Look"],
              ["C", "Stärker gebogen als J und B", "Die gängigste Biegung"],
              ["CC, D", "Stärker gebogen als C", "Definiertere Wimpern, offenerer Blick"],
              ["L", "Gerade Basis, dann nach oben abgeknickt", "Manche Stylistinnen wählen sie für nach unten wachsende Naturwimpern, damit die Basis anliegt"],
            ],
          },
        },
        { img: { src: img("cac-do-cong-mi-noi-tu-gan-thang-den-cong-nhieu"), alt: "Sechs schwarze Extensions gleicher Länge in sechs Reihen von der Seite gesehen, die Biegung der Spitze nimmt von der oberen zur unteren Reihe zu", caption: "Die Biegung nimmt von oben nach unten zu; die unterste Wimper hat eine gerade Basis und knickt dann wie ein L nach oben." } },
        { p: "Neben diesen sechs gibt es noch einige weitere Biegungen. Jede Marke biegt etwas anders, sodass derselbe Buchstabe bei zwei Marken nicht genau gleich aussehen muss." },
        { h3: "Warum die Naturwimper über die Biegung entscheidet" },
        { p: "Die Basis der Extension muss flach an der Naturwimper anliegen. Wächst die Naturwimper gerade oder nach unten und Sie setzen eine zu stark gebogene Extension an, berührt sie nur an einem winzigen Punkt: Sie hält schlecht, fällt früh aus und sieht geknickt aus. Bei nach unten wachsenden Wimpern greifen manche Stylistinnen zu einer Biegung mit gerader Basis wie L, damit die Basis anliegt, bevor sie nach oben geht. Umgekehrt geht es ebenfalls schief: Auf einer schon gebogenen Naturwimper steht eine zu gerade Extension ab." },
      ],
    },
    {
      id: "symmetrie-beratung",
      title: "Beide Augen ausgleichen und ehrlich beraten",
      blocks: [
        { p: "Zwei Augen sind selten gleich. Auf einer Seite können die Naturwimpern länger oder lichter sein als auf der anderen. Deshalb wird die Karte nicht eins zu eins vom einen aufs andere Auge übertragen: Ziel ist ein Ergebnis, das ausgewogen wirkt, und dafür passen Sie die Längen auf einer Seite manchmal etwas an." },
        { p: "Zeigen Sie der Kundin vor Beginn Beispielfotos und sagen Sie offen, welcher Stil zu diesen Augen passt und wie viel ihre Naturwimpern tragen können. Kopieren Sie nicht einfach das Bild, das sie mitbringt, sondern erklären Sie, ob es zu ihr passt und warum. Angefangen wird erst, wenn Sie sich einig sind." },
        { note: "Tragen Sie Stil, Länge und Biegung jeder Zone in die internen Notizen im [Kundenprofil](lesson:khach-hang) in VaraaAi ein. Beim nächsten [Auffüllen](lesson:mi-dam-thao-hieu-dung) kann jede Stylistin im Studio dieselbe Karte wiederholen, und den [Auffülltermin](lesson:lich-hen) buchen Sie, bevor die Kundin geht.", kind: "tip", title: "Die Karte aufbewahren" },
        { note: "Die Stile und Empfehlungen je Augenform sind allgemeine Tendenzen aus der Praxis, keine festen Regeln; Namen und Biegungen unterscheiden sich je nach Marke etwas. Wählen Sie immer nach den Augen und der Stärke der Naturwimpern jeder Kundin und folgen Sie den Anleitungen der Wimpern- und Kleberhersteller. Die Vorschriften für Kosmetikbehandlungen und -produkte unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "info", title: "Hinweis" },
      ],
    },
  ],
  faq: [
    {
      q: "Was ist Lash Mapping?",
      a: "Lash Mapping ist der Plan vor einem Wimpernset: Der Wimpernkranz wird vom inneren bis zum äußeren Augenwinkel in einige Zonen geteilt, und jede Zone bekommt eine Länge und eine Biegung. Mit einer solchen Karte werden beide Augen gleich, und das Ergebnis entspricht dem, was mit der Kundin besprochen wurde.",
    },
    {
      q: "Welche Wimpernverlängerung passt zu hängenden Augen?",
      a: "Bei hängenden Augen setzt man die längsten Wimpern besser nicht in den äußeren Winkel, denn lange, schwere Wimpern ziehen das Auge dort weiter nach unten. Ein Doll Eye oder ein längster Punkt näher zur Mitte, kombiniert mit mehr Biegung im äußeren Teil, lässt das Auge angehoben wirken. Das ist eine übliche Tendenz; die Stylistin muss die Augen trotzdem persönlich ansehen.",
    },
    {
      q: "Cat Eye oder Doll Eye bei runden Augen?",
      a: "Zu runden Augen passt meist ein Cat Eye, weil es das Auge verlängert. Ein Doll Eye setzt die längsten Wimpern in die Augenmitte und kann Augen, die schon rund sind, zu rund wirken lassen.",
    },
    {
      q: "Welche Biegung passt bei Schlupflidern oder Monolid?",
      a: "Bei Schlupflidern und Monolid verdeckt die Hautfalte die Wimpern leicht, deshalb brauchen sie meist mehr Biegung, um über die Falte zu steigen und sichtbar zu werden. Die genaue Biegung hängt trotzdem von der Wuchsrichtung der Naturwimpern ab, denn die Basis der Extension muss an der Naturwimper anliegen.",
    },
    {
      q: "Was ist der Unterschied zwischen J, B, C, CC, D und L Biegung?",
      a: "Die Buchstaben reichen von fast gerade bis stark gebogen: J und B sind fast gerade für einen natürlichen Look, C ist die gängigste Biegung, CC und D sind stärker gebogen und öffnen den Blick. L hat eine gerade Basis und knickt dann nach oben. Die Marken biegen ihre Wimpern etwas unterschiedlich, deshalb sieht derselbe Buchstabe nicht immer gleich aus.",
    },
    {
      q: "Kann ich mit Brille lange, stark gebogene Extensions tragen?",
      a: "Zu lange oder zu stark gebogene Wimpern stoßen an die Brillengläser. Sagen Sie Ihrer Wimpernstylistin bei der Beratung, dass Sie eine Brille tragen, damit sie Länge und Biegung passend dazu wählt.",
    },
  ],
  related: ["mi-mapping", "mi-classic-hieu-dung", "mi-hybrid-hieu-dung", "mi-mega-wispy-hieu-dung"],
};

export default article;

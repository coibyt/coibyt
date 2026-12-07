import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/do-cong-theo-mat/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpernverlaengerung-biegung-c-cc-d-l",
  lesson: "do-cong-theo-mat",
  category: "tips",
  title: "Wimpernverlängerung Biegung C, CC, D und L: welcher Schwung zu Ihrer Augenform passt",
  metaTitle: "Wimpernverlängerung Biegung: C, CC, D oder L je nach Auge",
  metaDescription:
    "Wie sich die Biegungen C, CC, D und L unterscheiden, warum runde Augen C, kleine Augen CC, Schlupflider D und Monolids L tragen und wann anders gewählt wird.",
  keyword: "Wimpernverlängerung Biegung",
  keywords: ["C oder D Biegung Wimpern", "CC Biegung was ist das", "Wimpernverlängerung Schlupflider", "Wimpernverlängerung Monolid", "L Biegung Wimpern", "Wimpernverlängerung mit Brille"],
  excerpt: "C, CC, D oder L: Jede Biegung einer Wimpernverlängerung passt zu einer Augenform. Was jede bewirkt, warum sie gewählt wird und warum auch Ihre Naturwimpern mitentscheiden.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-mi-soi-dang-mat-khach-truoc-khi-chon-do-cong"),
    alt: "Eine Wimpernstylistin mit hohem Dutt betrachtet die Augen einer blonden Kundin durch eine Lupe, die Kundin sitzt unter einem Ringlicht in einem Studio mit Marmor",
  },
  takeaways: [
    "**C** ist eine leichte Biegung wie bei frisch gebogenen Naturwimpern und reicht für große, runde Augen.",
    "**CC** biegt etwas stärker als C und lässt kleine Augen größer und wacher wirken; sie ist die beliebteste Biegung.",
    "**D** ist eine starke Biegung, die die Spitzen über die Lidfalte hebt, und passt deshalb zu Schlupflidern.",
    "**L** verläuft am Ansatz gerade und biegt erst zur Spitze nach oben, für Monolids oder gerade bzw. nach unten wachsende Naturwimpern.",
    "Das sind Richtwerte nach Augenform; vor der endgültigen Wahl prüft die Wimpernstylistin auch, wie Ihre Naturwimpern wachsen.",
  ],
  intro: [
    "Die Biegung einer Wimpernverlängerung entscheidet, wie die Wimpern an Ihrem Auge liegen, und fällt oft stärker auf als die Länge. Beim selben Set wirkt das Auge mit D statt C deutlich offener; mit der falschen Wahl verschwinden die Wimpern unter der Lidfalte oder stehen ab, als wären sie geknickt. Große runde Augen, kleine Augen, Schlupflider und Monolids haben jeweils eine Biegung, die zu ihnen passt.",
    "Dieser Artikel folgt der Lektion „Lash curls C, CC, D and L: which suits your eye shape?“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, einer Reihe kurzer Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Danach erkennen Sie Ihre Augenform, verstehen, warum die Wimpernstylistin einen bestimmten Buchstaben vorschlägt, und wissen, was Sie in der Beratung erwähnen sollten.",
  ],
  sections: [
    {
      id: "was-biegungen-sind",
      title: "Was die Biegung einer Wimpernverlängerung ist und warum sie Buchstaben trägt",
      blocks: [
        { p: "Jede Extension ist ab Werk in eine Kurve geformt, und diese Kurve trägt einen Buchstaben. Die Logik ist einfach: Die Buchstaben reichen von fast gerade bis stark gebogen. J und B sind beinahe gerade und wirken sehr natürlich. C ist die übliche Biegung. CC und danach D biegen stärker, für betonte Wimpern und offenere Augen. L fällt aus der Reihe: am Ansatz gerade, dann nach oben geknickt." },
        { img: { src: img("sau-soi-mi-noi-tu-gan-thang-den-cong-l"), alt: "Sechs gleich lange schwarze Extensions auf einem rosafarbenen Steintablett, von fast gerade bis stark gebogen, unten eine L-Biegung mit geradem Ansatz", caption: "Von fast gerade bis stark gebogen; die unterste mit geradem Ansatz ist eine L-Biegung." } },
        { note: "Jede Wimpernmarke formt ihre Extensions etwas anders, ein C von zwei Marken ist deshalb nicht unbedingt identisch. Die Wimpernstylistin schaut darum auf die tatsächlichen Wimpern auf dem Streifen, nicht nur auf den Buchstaben.", kind: "info", title: "Gleicher Buchstabe, andere Marke" },
      ],
    },
    {
      id: "augenform-erkennen",
      title: "So erkennen Sie Ihre Augenform",
      blocks: [
        { p: "Die Augenform wird beurteilt, während Sie mit offenen Augen sitzen und geradeaus schauen. Liegen Sie erst mit geschlossenen Augen auf der Liege, sehen alle Augen ziemlich gleich aus. Eine sorgfältige Wimpernstylistin sieht sich Ihre Augen deshalb an, bevor sie Sie auf die Liege bittet. Die Lektion nennt vier Formen:" },
        {
          ul: [
            "**Große, runde Augen:** weit geöffnet, viel von der Iris ist sichtbar.",
            "**Kleine Augen:** eine schmalere Öffnung, im offenen Zustand ist weniger von der Iris zu sehen.",
            "**Schlupflider:** Eine Hautfalte vom Brauenknochen legt sich über das Lid und manchmal über den Wimpernansatz.",
            "**Monolids:** ein glattes Lid ohne Lidfalte, die Naturwimpern wachsen oft gerade.",
          ],
        },
        { img: { src: img("bon-dang-mat-hanh-nhan-tron-sup-mi-mot-mi"), alt: "Vier Nahaufnahmen der Augen von vier europäischen Frauen: mandelförmige, runde Augen, Schlupflider und Monolid, alle geöffnet und geradeaus blickend", caption: "Oben links nach rechts, unten links nach rechts: mandelförmig, rund, Schlupflid, Monolid." } },
      ],
    },
    {
      id: "biegung-nach-augenform",
      title: "Die passende Biegung für Ihre Augenform",
      blocks: [
        {
          table: {
            head: ["Augenform", "Biegung", "Warum"],
            rows: [
              ["Große, runde Augen", "C", "Eine leichte Biegung genügt und macht das Auge nicht zu rund"],
              ["Kleine Augen", "CC", "Etwas mehr Biegung lässt die Augen größer und wacher wirken"],
              ["Schlupflider", "D", "Die Spitzen kommen über die Falte und bleiben sichtbar"],
              ["Monolid, nach unten wachsende Wimpern", "L", "Der gerade Ansatz folgt der Wimper, die Spitze zeigt nach oben"],
            ],
          },
        },
        { h3: "C: leicht gebogen wie mit der Wimpernzange" },
        { p: "Eine C-Biegung sieht aus wie Naturwimpern, die gerade mit der Wimpernzange gebogen wurden. Für Augen, die ohnehin groß und rund sind, reicht C. Eine stärkere Biegung kann runde Augen zu rund wirken lassen, und sie verlieren ihre Weichheit." },
        { img: { src: img("mi-noi-do-cong-c-nhe-tren-mat-mo-to"), alt: "Eine blonde Frau blickt geradeaus und trägt ein natürliches, leicht gebogenes C-Set, am inneren Augenwinkel kurz und nach außen hin länger", caption: "Eine weiche C-Biegung, wie Naturwimpern nach der Wimpernzange." } },
        { h3: "CC: die beliebteste Biegung" },
        { p: "CC biegt etwas stärker als C. Dieses kleine Mehr genügt, um die Wimpern von der Augenlinie abzuheben, sodass kleine Augen größer und wacher wirken. Die Lektion nennt CC die beliebteste Biegung, weil sie an den meisten Augen natürlich aussieht und trotzdem gut sichtbar ist." },
        { img: { src: img("mi-noi-cong-nhieu-giup-mat-to-va-sang"), alt: "Eine blonde Frau blickt geradeaus, ihre deutlich angehobenen Extensions sind in der Augenmitte am längsten und lassen die Augen größer und wacher wirken" } },
        { h3: "D: für Schlupflider" },
        { p: "D ist eine starke Biegung: Die Spitzen heben sich über die Lidfalte. Bei Schlupflidern verschwindet eine sanfte Biegung unter der Falte, und von der ganzen Arbeit sieht man nichts. Mit D kommen die Spitzen hervor, die Wimpern werden sichtbar und das Auge wirkt offener." },
        { img: { src: img("mat-sup-mi-voi-mi-noi-cong-manh-vuot-nep-da"), alt: "Eine Frau um die vierzig mit deutlichen Schlupflidern trägt stark gebogene Extensions, die bei geöffneten Augen über die Lidfalte hinausragen", caption: "Schlupflider: eine starke Biegung, damit die Spitzen über die Falte kommen." } },
        { h3: "L: gerader Ansatz, gebogene Spitze" },
        { p: "Eine L-Biegung hat einen geraden Ansatz und biegt erst kurz vor der Spitze nach oben. Sie passt gut zu Monolids und auch zu allen, deren Naturwimpern gerade wachsen oder nach unten zeigen, unabhängig von der Augenform." },
      ],
    },
    {
      id: "naturwimpern-entscheiden",
      title: "Warum Ihre Naturwimpern über den letzten Buchstaben entscheiden",
      blocks: [
        { p: "Die Tabelle oben zeigt eine allgemeine Tendenz aus der Praxis, keine feste Regel. Der Grund liegt in der Verbindung: Der Ansatz der Extension muss an der Naturwimper entlang anliegen, damit der Kleber gut hält." },
        {
          ul: [
            "Gerade oder nach unten wachsende Wimpern mit zu stark gebogener Extension: Nur ein kleiner Punkt berührt sich, die Verbindung ist schwach, die Wimper fällt früh aus und wirkt geknickt. Deshalb wählen manche Wimpernstylistinnen L, damit der gerade Ansatz an der Wimper anliegt, bevor sie nach oben biegt.",
            "Von Natur aus geschwungene Wimpern mit zu gerader Extension: Die Extension steht ab und folgt dem Wimpernkranz nicht.",
            "Tiefliegende Augen: Eine zu lange und zu stark gebogene Extension kann beim Öffnen der Augen das obere Lid oder den Brauenknochen berühren.",
            "Brille: Zu lange und zu stark gebogene Wimpern stoßen an die Gläser. Sagen Sie Bescheid, wenn Sie täglich eine Brille tragen.",
          ],
        },
        { img: { src: img("mi-that-moc-thang-truoc-khi-noi"), alt: "Nahaufnahme des geschlossenen Auges einer Kundin mit feinen, recht gerade wachsenden Naturwimpern ohne Extensions, auf einem weißen Pad", caption: "Vor der Wahl der Biegung schaut die Wimpernstylistin, wie Ihre Naturwimpern wachsen." } },
        { p: "Auch Ihre beiden Augen sind selten gleich. Auf einer Seite können die Wimpern länger oder lichter sein als auf der anderen, deshalb passt die Wimpernstylistin eine Seite manchmal leicht an, damit das Ergebnis ausgewogen wirkt. Wie Länge und Biegung Zone für Zone geplant werden, erklärt der Fachartikel [was Lash Mapping ist](lesson:mi-mapping-hieu-dung)." },
      ],
    },
    {
      id: "in-der-beratung",
      title: "In der Beratung: was Sie der Wimpernstylistin sagen sollten",
      blocks: [
        { p: "Alle Buchstaben müssen Sie nicht kennen. Ein paar Angaben reichen der Wimpernstylistin:" },
        {
          ol: [
            "Ob Sie einen natürlichen oder einen auffälligen Look möchten, und für welchen Anlass.",
            "Ob Sie eine Brille oder Kontaktlinsen tragen.",
            "Falls Sie schon Extensions hatten: ob die Wimpern verdeckt waren, abstanden oder früh ausfielen.",
          ],
        },
        { p: "Die Biegung gehört zur Art der Verlängerung. Schwanken Sie noch zwischen Classic, Hybrid, Volumen und Mega, lesen Sie zuerst [Wimpernverlängerung Arten im Vergleich](lesson:4-kieu-noi-mi). Eine Biegung, die zu Ihren Augen passt, hält außerdem besser, und eine gute Verbindung belastet Ihre Naturwimpern weniger; mehr dazu in [ist eine Wimpernverlängerung schädlich](lesson:noi-mi-co-hai-mi-that)." },
        { note: "Wachsen Ihre Naturwimpern gerade und wünschen Sie mehr Schwung, aber keine zusätzliche Länge, ist ein Wimpernlifting eine Alternative. Der Artikel [Wimpernlifting oder Wimpernverlängerung](lesson:noi-mi-vs-uon-mi) vergleicht beides.", kind: "tip" },
        { p: "Unsicher, welche Augenform Sie haben? Bei Moja Beauty sieht sich die Wimpernstylistin Ihre Augen an und wählt die Biegung für Sie; Sie können vorher nachfragen oder [bei Moja Beauty buchen](/b/moja-beauty), direkt über VaraaAi." },
      ],
    },
  ],
  faq: [
    {
      q: "Was ist der Unterschied zwischen C- und D-Biegung bei Wimpern?",
      a: "C ist eine leichte Biegung wie bei frisch gebogenen Naturwimpern und passt zu großen, runden Augen. D biegt deutlich stärker, sodass die Spitzen über die Lidfalte kommen; deshalb wird sie oft bei Schlupflidern gewählt.",
    },
    {
      q: "Was ist eine CC-Biegung?",
      a: "CC liegt zwischen C und D und biegt etwas stärker als C. Sie lässt kleine Augen größer und wacher wirken, bleibt dabei natürlich und ist die beliebteste Biegung.",
    },
    {
      q: "Welche Biegung ist bei Schlupflidern am besten?",
      a: "Zu Schlupflidern passt meist eine D-Biegung. Die Hautfalte verdeckt die Wimpern leicht, deshalb braucht die Extension eine starke Biegung, damit die Spitzen darüber hinausragen und bei offenen Augen sichtbar sind.",
    },
    {
      q: "Welche Wimpernverlängerung passt zu einem Monolid?",
      a: "Zu Monolids passt oft eine L-Biegung: Die Extension ist am Ansatz gerade und biegt erst zur Spitze nach oben. Der gerade Ansatz folgt den oft gerade wachsenden Naturwimpern, die gebogene Spitze macht die Wimpern sichtbar.",
    },
    {
      q: "Welche Biegung passt zu Wimpern, die nach unten wachsen?",
      a: "Wimpernstylistinnen wählen dann oft eine Biegung mit geradem Ansatz wie L. Eine stark gebogene Extension berührt eine nach unten wachsende Wimper nur an einem kleinen Punkt, die Verbindung ist schwach und die Wimper fällt früh aus.",
    },
    {
      q: "Kann ich mit Brille eine gebogene Wimpernverlängerung tragen?",
      a: "Ja, sagen Sie der Wimpernstylistin aber vorher Bescheid. Zu lange oder zu stark gebogene Wimpern können an die Gläser stoßen, deshalb stimmt sie Länge und Biegung aufeinander ab.",
    },
  ],
  related: ["4-kieu-noi-mi", "noi-mi-vs-uon-mi", "noi-mi-co-hai-mi-that", "mi-mapping-hieu-dung"],
};

export default article;

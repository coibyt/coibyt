import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nu-bang-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "bob-frisur-arten-a-linie-gestufter-bob",
  lesson: "cat-nu-bang-hieu-dung",
  category: "hair",
  title: "Bob Frisur: stumpfer Bob, A-Linie und gestufter Bob, und warum die Linie schief wird",
  metaTitle: "Bob Frisur: stumpfer Bob, A-Linie und gestufter Bob",
  metaDescription:
    "Was eine Bob Frisur ist, die drei gängigen Bob-Arten, die passende Länge nach Hals, Nacken und Schultern, Abhebewinkel 0° und warum ein Bob schief wird.",
  keyword: "Bob Frisur",
  keywords: [
    "Was ist ein Bob",
    "Bob Frisur Arten",
    "A-Linien-Bob",
    "gestufter Bob",
    "schulterlange Haare stehen ab",
    "Bob bei Locken",
    "Bob schief geschnitten",
  ],
  excerpt: "Ein Bob hat nur eine einzige Linie, deshalb fällt jede kleine Abweichung auf. Was ein Kompaktschnitt ist, die drei Bob-Arten und die Details, die die Linie gerade halten.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("toc-bob-bang-ngang-cam-duong-cat-thang"),
    alt: "Eine Frau mit honigblondem Haar sitzt neben einem goldgerahmten ovalen Spiegel und trägt einen stumpfen Bob mit Mittelscheitel, die Spitzen gerade knapp unter dem Kinn geschnitten",
  },
  takeaways: [
    "Kompaktschnitt heißt: Jedes Haar endet im natürlichen Fall an **derselben Linie**. Auf Kinnhöhe geschnitten, nennt man ihn meist Bob.",
    "Legen Sie die Länge mit einem **Orientierungspunkt** am Körper fest, etwa am Kinn, und nie mit Worten wie „kurz“ oder „ein bisschen“.",
    "Ein Kompaktschnitt folgt dem natürlichen Fall mit **Abhebewinkel 0°** und leichtem, gleichmäßigem Zug. Schon wenig Anheben erzeugt Stufen.",
    "Haar, das genau auf den Schultern endet, stößt dort an und dreht nach außen. Wählen Sie eine Länge darüber oder deutlich darunter.",
    "Ziehen Sie das Haar über dem Ohr nie straff, und richten Sie den Kopf der Kundin immer gerade aus, bevor Sie die Seiten vergleichen.",
  ],
  intro: [
    "Die Bob Frisur ist ein kurzer Kompaktschnitt bis etwa zum Kinn: Alles Haar fällt auf dieselbe Linie, ohne Stufen. Das klingt nach dem einfachsten Schnitt überhaupt. Gerade weil es aber nur eine einzige Linie gibt, sieht die Kundin im Spiegel sofort, wenn sie auch nur ein wenig danebenliegt.",
    "Dieser Artikel folgt der Lektion „One-length cuts and bobs: understand them for a straight, balanced line“ aus dem Friseurkurs der VaraaAi Academy, dem Theorieteil des Themas; das Video ist auf Englisch kommentiert. Danach können Sie die drei Bob-Arten unterscheiden, die Länge anhand von Hals, Nacken und Schultern der Kundin empfehlen und verstehen die kleinen Details, die über die Linie entscheiden: Abhebewinkel, Zug, Leitsträhne und Kopfhaltung. Den Schnitt selbst Schritt für Schritt finden Sie im Artikel [Bob schneiden](lesson:cat-nu-bang).",
  ],
  sections: [
    {
      id: "was-ist-ein-kompaktschnitt",
      title: "Was ist ein Kompaktschnitt, und wann ist es ein Bob",
      blocks: [
        { p: "Beim Kompaktschnitt, oft auch Blunt Cut genannt, endet jede Strähne im natürlichen Fall an derselben Linie. Diese Linie kann auf den Schultern liegen, auf Höhe des Schlüsselbeins oder so kurz wie etwa am Kinn. Auf Kinnhöhe geschnitten, spricht man in der Regel von einem Bob." },
        { p: "Eine korrekt geschnittene kompakte Linie erkennen Sie an drei Merkmalen. Von hinten verläuft sie waagerecht. Von der Seite liegt sie parallel zum Boden. Und die Spitzen wirken dicht, schwer und glänzend, weil jedes Haar an derselben Stelle aufhört." },
        { img: { src: img("toc-bob-bang-nhin-tu-phia-sau-duong-cat-ngang"), alt: "Ein honigblonder Bob gerade von hinten gesehen, die Spitzen bilden eine waagerechte Linie in der Mitte des Halses über dem Kragen eines schwarzen Umhangs", caption: "Von hinten: eine gerade, waagerechte Linie mit dichten, gleichmäßigen Spitzen." } },
      ],
    },
    {
      id: "bob-frisur-arten",
      title: "Bob Frisur Arten: stumpfer Bob, A-Linien-Bob und gestufter Bob",
      blocks: [
        { p: "Drei Bob-Formen begegnen Ihnen im Salon immer wieder. Der stumpfe Bob ist die Grundlage der beiden anderen, deshalb beginnt die Ausbildung meist mit ihm." },
        {
          table: {
            head: ["Bob-Form", "Schnittlinie", "Wirkung"],
            rows: [
              ["Stumpfer Bob", "Eine waagerechte Linie rund um den Kopf", "Klar und präzise, mit schweren Spitzen"],
              ["A-Linien-Bob", "Eine Diagonale: hinten kürzer, zum Gesicht hin länger", "Im Profil fallen die Spitzen schräg zum Kinn ab"],
              ["Gestufter (graduierter) Bob", "Der Nacken wird mit leichtem Abhebewinkel geschnitten, das Haar staffelt sich", "Rundes Volumen am Hinterkopf"],
            ],
          },
        },
        { img: { src: img("toc-bob-chu-a-sau-ngan-truoc-dai"), alt: "Eine Frau mit dunkelbraunem Haar und geradem Pony im Profil, mit einem A-Linien-Bob, der im Nacken kurz ist und zum Kinn hin länger wird", caption: "A-Linien-Bob: eine diagonale Linie, hinten kurz und vorne länger." } },
        { img: { src: img("toc-bob-xep-tang-phong-o-gay"), alt: "Eine blonde Frau im Profil mit gestuftem Bob, das Haar im Nacken kurz geschnitten und gestaffelt, sodass der Hinterkopf rund und voll wirkt", caption: "Gestufter Bob: im Nacken gestaffelt, am Hinterkopf rund." } },
        { note: "Die Namen der Bob-Formen und die Art, wie sie unterrichtet werden, unterscheiden sich zwischen Schulen und Ländern. Wünscht sich eine Kundin einen Schnitt mit einem bestimmten Namen, schauen Sie sich lieber gemeinsam ein Beispielfoto an, statt sich auf den Namen zu verlassen. Dieser Artikel ist eine Lernhilfe und ersetzt keine Berufsausbildung.", kind: "info", title: "Namen sind nicht einheitlich" },
      ],
    },
    {
      id: "bob-laenge-waehlen",
      title: "Die Bob-Länge wählen: Orientierungspunkt, Hals, Nackenwirbel und Schultern",
      blocks: [
        { p: "Von langem Haar zum Bob ist eine große Veränderung, deshalb muss die Länge sehr eindeutig vereinbart werden. Nehmen Sie eine Strähne, schlagen Sie sie genau bis zu der Stelle hoch und fragen Sie: Wir schneiden bis hierhin, auf Kinnhöhe, richtig? Wie man Längen über Orientierungspunkte festlegt, beschreibt der Artikel zur [Haarberatung](lesson:toc-tu-van-chia-vung-hieu-dung) ausführlich." },
        { img: { src: img("thong-nhat-do-dai-toc-bob-bang-diem-cham-ngang-cam"), alt: "Eine Friseurin hält die flache Hand knapp unter das Kinn einer lächelnden Kundin mit langem Haar und zeigt so die Länge, die geschnitten wird", caption: "Orientierungspunkt Kinn: die Länge an der Kundin zeigen, statt „kurz“ oder „ein bisschen“ zu sagen." } },
        { p: "Fragen Sie auch, ob die Kundin ihr Haar oft zusammenbindet oder hinter die Ohren steckt. Einen kinnlangen Bob kann man kaum noch zusammenbinden, und das muss sie wissen, bevor Sie schneiden. Danach lesen Sie ihre Proportionen:" },
        {
          ul: [
            "**Langer oder kurzer Hals.** Wo die Bob-Linie am Hals endet, bleibt auch der Blick hängen.",
            "**Ein Wirbel im Nacken.** Wächst das Haar im Nacken nach oben, steht eine dort zu kurze Bob-Linie leicht ab. Legen Sie die Linie unterhalb des Wirbels oder etwas länger.",
            "**Die Schultern.** Haar, das genau auf den Schultern endet, stößt bei jeder Bewegung an und dreht nach außen. Wählen Sie eine Länge über den Schultern oder deutlich darunter.",
          ],
        },
        { img: { src: img("xoay-o-chan-toc-gay-truoc-khi-cat-bob"), alt: "Eine Friseurin hebt das ganze blonde Haar einer Kundin mit einer Hand hoch, sodass Nacken und Haaransatz am Hinterkopf frei liegen", caption: "Haar anheben und den Nackenansatz ansehen, bevor Sie festlegen, wo die Bob-Linie sitzt." } },
      ],
    },
    {
      id: "abhebewinkel-und-zug",
      title: "Abhebewinkel 0° und Zug: warum ein Kompaktschnitt glatt nach unten gekämmt wird",
      blocks: [
        { p: "Ein Kompaktschnitt folgt dem natürlichen Fall des Haares. Sie kämmen das Haar gerade nach unten, genau dorthin, wo es fällt, mit einem Abhebewinkel von 0°, also ohne es überhaupt anzuheben. Heben Sie es auch nur ein wenig an, sind die Schichten nach dem Herunterfallen unterschiedlich lang, und aus der Linie werden Stufen. Wie der Abhebewinkel Stufen erzeugt, erklärt der Artikel [Stufenschnitt](lesson:cat-nu-tang-hieu-dung)." },
        { p: "Auch der Zug muss leicht und gleichmäßig sein. Ziehen Sie zu straff, vor allem bei nassem Haar, springt das Haar nach dem Trocknen hoch und ist kürzer als geplant und ungleichmäßig." },
        { h3: "Nasses Haar, trockenes Haar und Locken" },
        { p: "Auch glattes Haar springt beim Trocknen ein wenig hoch. Welliges und lockiges Haar springt deutlich stärker zurück. Bei Locken lässt die Friseurin das Haar deshalb länger als geplant oder schneidet es trocken, mit einer Technik, in der sie ausgebildet ist." },
        { img: { src: img("toc-xoan-khi-uot-keo-thang-dai-qua-vai"), alt: "Eine Frau mit nassen kastanienbraunen Locken, während die Friseurin eine Locke gerade nach unten zieht, die gestreckte Locke reicht über die Schulter", caption: "Locken im nassen Zustand: gestreckt reichen sie über die Schultern." } },
        { img: { src: img("toc-xoan-khi-kho-co-len-ngan-hon"), alt: "Dieselbe Frau mit trockenem Haar, die braunen Locken springen bis um Kinn und Schultern hoch, während die Friseurin eine Locke mit der Fingerspitze leicht anhebt", caption: "Dasselbe Haar trocken: Die Locken springen hoch und sind viel kürzer als im nassen Zustand." } },
      ],
    },
    {
      id: "leitstraehne-und-kopfhaltung",
      title: "Die feststehende Leitsträhne im Nacken und die Kopfhaltung der Kundin",
      blocks: [
        { p: "Ist das Haar sauber und gerade abgeteilt, beginnt die Friseurin im Nacken mit einer sehr dünnen waagerechten Partie. Das ist die **Leitsträhne**. Jede folgende Schicht wird gerade nach unten gekämmt und genau auf sie geschnitten. Die Leitsträhne bleibt an ihrem Platz, und die übrigen Schichten werden zu ihr geführt, deshalb heißt sie feststehende Leitsträhne." },
        { img: { src: img("lop-toc-chai-thang-xuong-phu-len-duong-chuan-o-gay"), alt: "Von hinten: Das Haar der Kundin ist hochgesteckt, die Friseurin hält mit einem schwarzen Kamm eine dünne, gerade nach unten gekämmte Schicht über dem Nacken, die Spitzen waagerecht geschnitten", caption: "Eine dünne Schicht gerade nach unten über dem Nacken. Bei dünnen Partien bleibt die Leitsträhne darunter sichtbar." } },
        { p: "Die Partien müssen dünn sein, weil Sie die Leitsträhne durch das Haar hindurch sehen müssen. Bei dicken Partien schneiden Sie nach Gefühl." },
        { h3: "Kinn leicht senken für den Nacken, Kopf gerade für die Seiten" },
        { p: "Für den Nacken neigt die Kundin den Kopf leicht nach vorn, das Kinn etwas gesenkt. Der Nacken wird flacher, das Haar liegt eng am Hals, und die Linie ist gut zu sehen. Wie stark sie den Kopf auch neigt, beim Aufrichten verändert sich die Linie mit. Deshalb neigt sie den Kopf nur mäßig und behält genau diese Haltung, bis der Hinterkopf fertig ist." },
        { p: "Bevor Sie zu den Seiten wechseln, bitten Sie sie, den Kopf wieder gerade zu halten, aufrecht zu sitzen und die Beine nicht übereinanderzuschlagen. Ungleiche Schultern oder ein schräger Kopf ergeben eine schiefe Linie." },
        { h3: "Die Ohren" },
        { p: "Das Ohr steht ab und drückt das Haar nach außen. Ziehen Sie das Haar straff über das Ohr und schneiden, schiebt das Ohr es nach dem Loslassen hoch, und direkt über dem Ohr entsteht eine Lücke. Kämmen Sie das Haar am Ohr deshalb in seinen natürlichen Fall und halten Sie es ganz locker, ohne Zug. Manche Friseurinnen stützen das Haar vor dem Schnitt mit dem Kamm an der Haut ab." },
      ],
    },
    {
      id: "bob-schief-kontrolle",
      title: "Bob schief geschnitten oder Spitzen stehen ab: Ursachen und Kontrolle",
      blocks: [
        {
          table: {
            head: ["Was Sie sehen", "Ursache", "So vermeiden Sie es"],
            rows: [
              ["Aus der Linie werden Stufen, dünne Spitzen", "Das Haar wurde beim Schneiden leicht angehoben", "Gerade nach unten kämmen, Abhebewinkel 0°"],
              ["Trocken kürzer und ungleichmäßig", "Nasses Haar zu straff gezogen", "Leichter, gleichmäßiger Zug; Locken länger lassen"],
              ["Lücke direkt über dem Ohr", "Haar straff über das Ohr gezogen", "Am Ohr natürlich fallen lassen, locker halten"],
              ["Eine Seite länger als die andere", "Schräger Kopf, ungleiche Schultern, übergeschlagene Beine", "Kundin sitzt gerade, Kopf aufrecht vor den Seiten"],
              ["Spitzen stehen im Nacken hoch", "Nackenwirbel und zu kurze Bob-Linie", "Linie unterhalb des Wirbels legen"],
              ["Spitzen drehen nach außen", "Haar endet genau auf den Schultern", "Über den Schultern oder deutlich darunter"],
            ],
          },
        },
        { p: "Kontrolliert wird während des ganzen Termins, nicht erst am Ende. Vergleichen Sie nach jeder Seite beide Seiten im Spiegel: Halten Sie die beiden vorderen Spitzen vor dem Gesicht auf gleicher Höhe nebeneinander. Danach schauen Sie von hinten und auf jeder Seite von der Seite. Die Linie muss durchgehend sein, ohne Ecken und ohne Stufen." },
        { img: { src: img("so-hai-duoi-toc-bob-truoc-mat-khach"), alt: "Eine Friseurin steht hinter einer Kundin, die geradeaus schaut, und hält die beiden Spitzen ihres Bobs links und rechts vom Kinn, um ihre Länge zu vergleichen", caption: "Kopf gerade, Blick nach vorn, beide Spitzen auf gleicher Höhe verglichen." } },
        { note: "Ist der Kopf auch nur leicht geneigt, wirken die Seiten ungleich, selbst wenn sie richtig geschnitten sind. Richten Sie den Kopf der Kundin immer gerade aus, bevor Sie vergleichen.", kind: "tip", title: "Aus der Praxis" },
        { p: "Nach dem Föhnen kontrollieren Sie noch einmal, denn jetzt liegt das Haar so, wie die Kundin es zu Hause sehen wird. Einzelne abstehende Härchen kürzen Sie leicht mit der Scherenspitze. Mag sie weichere Spitzen, arbeiten Sie mit Point Cut: Scherenspitzen nach oben drehen und kleine Kerben in die Spitzen schneiden, so wirkt die Linie weniger hart und behält ihre Form. Mag sie einen klaren, scharfen Bob, bleibt die Linie stumpf, ohne Point Cut." },
      ],
    },
    {
      id: "sicherheit-und-kundenkartei",
      title: "Sicherheit, Hygiene und die Länge für das nächste Mal notieren",
      blocks: [
        { note: "Beim Schneiden nah am Hals liegen Ihre Finger immer zwischen Klinge und Haut der Kundin, und die Scherenspitzen zeigen nie in Richtung ihres Gesichts. Scheren, Kämme und Clips werden nach jeder Kundin nach Herstellerangabe gereinigt und desinfiziert, Nackenpapier ist nur für den einmaligen Gebrauch. Die Vorschriften unterscheiden sich von Land zu Land; fragen Sie im Zweifel beim örtlichen Gesundheitsamt nach. Mehr dazu im Artikel [Instrumente desinfizieren](lesson:ve-sinh-dung-cu).", kind: "warn", title: "Sicherheit nah am Hals" },
        { p: "Eine schöne Bob-Linie entsteht nicht durch eine teure Schere. Sie entsteht durch dünne Partien, leichten Zug, die richtige Kopfhaltung und häufiges Kontrollieren. Notieren Sie in VaraaAi die geschnittene Länge und den Orientierungspunkt in den Notizen der [Kundenkartei](lesson:khach-hang), damit beim nächsten Mal jede Kollegin richtig schneidet. Bietet der Salon einen neuen Bob und das Nachschneiden eines Bobs an, legen Sie beides als eigene Leistungen mit eigener Dauer in der [Leistungsliste](lesson:dich-vu) an, und tragen Sie den nächsten Termin in den [Terminkalender](lesson:lich-hen) des Salons ein, solange die Kundin noch an der Kasse steht." },
      ],
    },
  ],
  faq: [
    {
      q: "Was ist eine Bob Frisur?",
      a: "Ein Bob ist ein kurzer Kompaktschnitt bis etwa zum Kinn. Kompakt bedeutet, dass jedes Haar im natürlichen Fall an derselben Linie endet, ohne Stufen. Von hinten verläuft die Linie waagerecht, von der Seite parallel zum Boden.",
    },
    {
      q: "Was ist der Unterschied zwischen stumpfem Bob, A-Linien-Bob und gestuftem Bob?",
      a: "Der stumpfe Bob hat eine waagerechte Linie rund um den Kopf. Der A-Linien-Bob hat eine diagonale Linie, hinten kürzer und zum Gesicht hin länger. Beim gestuften Bob wird der Nacken mit leichtem Abhebewinkel geschnitten, sodass sich das Haar staffelt und der Hinterkopf rundes Volumen bekommt. Die Namen können je nach Schule und Land abweichen.",
    },
    {
      q: "Warum stehen schulterlange Haare nach außen ab?",
      a: "Weil die Spitzen genau auf den Schultern enden. Bei jeder Bewegung stoßen sie an und drehen nach außen. Für einen Kompaktschnitt ist eine Länge über den Schultern oder deutlich darunter die bessere Wahl.",
    },
    {
      q: "Kann man einen Bob bei Locken schneiden?",
      a: "Ja, aber Sie müssen das Zurückspringen einplanen. Welliges und lockiges Haar springt beim Trocknen viel stärker hoch als glattes Haar. Die Friseurin lässt das Haar deshalb länger als geplant oder schneidet es trocken, mit einer Technik, in der sie ausgebildet ist. Das sollte die Kundin schon in der Beratung erfahren.",
    },
    {
      q: "Kann man einen Bob noch zusammenbinden?",
      a: "Einen kinnlangen Bob kann man kaum noch zusammenbinden. Deshalb fragt die Friseurin vor dem Schnitt, ob die Kundin ihr Haar oft zusammenbindet oder hinter die Ohren steckt, und legt erst danach die Länge fest.",
    },
    {
      q: "Warum ist der Bob auf beiden Seiten unterschiedlich lang?",
      a: "Meist liegt es an der Haltung: ein schräger Kopf, ungleiche Schultern oder übergeschlagene Beine, während die Seiten geschnitten werden. Auch straff gezogenes nasses Haar oder Haar, das straff über das Ohr gezogen wurde, ist nach dem Loslassen kürzer. Lassen Sie die Kundin gerade sitzen, arbeiten Sie mit leichtem Zug und vergleichen Sie die beiden vorderen Spitzen bei geradem Kopf.",
    },
  ],
  related: ["cat-nu-bang", "toc-tu-van-chia-vung-hieu-dung", "cat-nu-tang-hieu-dung", "cat-mai-hieu-dung"],
};

export default article;

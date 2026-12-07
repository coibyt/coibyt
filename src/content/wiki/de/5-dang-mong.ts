import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/5-dang-mong/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "nagelform-welche-passt-zu-mir",
  lesson: "5-dang-mong",
  category: "tips",
  title: "Nagelform: Welche passt zu mir? Eckig, rund, Mandel, Ballerina oder Stiletto im Vergleich",
  metaTitle: "Nagelform: Welche passt zu mir? 5 Formen im Vergleich",
  metaDescription:
    "Welche Nagelform passt zu mir? Eckig, rund, Mandel, Ballerina und Stiletto im Vergleich: welche am stabilsten ist, welche schnell bricht und wie Sie wählen.",
  keyword: "Nagelform welche passt zu mir",
  keywords: [
    "eckige oder runde Nägel",
    "Mandelform Nägel wem steht das",
    "Ballerina und Coffin Nägel Unterschied",
    "Stiletto Nägel brechen",
    "Nagelform für kurze Finger",
    "Nagelform zum Tippen",
  ],
  excerpt: "Eine andere Nagelform, und dieselbe Hand sieht ganz anders aus. Fünf beliebte Formen, welche lange halten, welche empfindlich sind und wie Sie vor der Buchung wählen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("mong-dang-hanh-nhan-tren-hai-ban-tay"),
    alt: "Die Hände einer Kundin auf einem cremefarbenen Handkissen, zehn mandelförmige Nägel in milchigem Rosa, die sich sanft zur Spitze hin verjüngen",
  },
  takeaways: [
    "**Rund** ist die stabilste Form und passt zu kurzen Nägeln und zu allen, die viel tippen oder mit den Händen arbeiten.",
    "**Mandelform** lässt die Finger länger und schlanker wirken und steht fast jeder Hand.",
    "**Eckig** wirkt an langen Fingern gepflegt und modern, sehr lang getragen bleiben die Ecken aber leicht hängen.",
    "**Ballerina** braucht Länge, damit die Form sichtbar wird; **Stiletto** ist die auffälligste Form und bricht am leichtesten.",
    "Sind Ihre Naturnägel dünn und schwach, feilen Sie sie nicht spitz; lange, spitze Formen tragen Sie besser als Modellage.",
  ],
  intro: [
    "Welche Nagelform passt zu mir? Die Antwort hängt von Ihren eigenen Händen ab, nicht von einem Musterfoto. An derselben Hand lässt schon der Wechsel von eckig zu Mandelform die Finger länger und weicher wirken. Die Form entscheidet außerdem, wie gut die Nägel durchhalten: Manche folgen der Fingerkuppe und verkraften Stöße, andere sehen umwerfend aus und brechen beim ersten Hängenbleiben an der Schranktür.",
    "Dieser Artikel folgt der Lektion „5 nail shapes on the same hand“ aus dem Moja-Beauty-Kurs der VaraaAi Academy, kurzen Videos für Kundinnen aus dem Studio Moja Beauty in Helsinki. Danach können Sie die fünf beliebten Formen unterscheiden, wissen, welche zu Ihren Fingern und Ihrer Arbeit passt, und können Ihrer Nageldesignerin erklären, was Sie möchten.",
  ],
  sections: [
    {
      id: "fuenf-nagelformen",
      title: "Fünf beliebte Nagelformen in einer Tabelle",
      blocks: [
        {
          table: {
            head: ["Form", "Wie sie aussieht", "Passt zu"],
            rows: [
              ["Eckig", "Gerade Spitze, scharfe Ecken", "Langen, schlanken Fingern; gepflegter Look"],
              ["Rund", "Folgt der Fingerkuppe, natürlich", "Kurzen Nägeln, Tippen, Handarbeit"],
              ["Mandel", "Verjüngt sich zu einer weich gerundeten Spitze", "Fast jeder Hand"],
              ["Ballerina", "Schmal zulaufend, gerade Spitze", "Langen Nägeln, elegantem Auftritt"],
              ["Stiletto", "Spitz zulaufend", "Feiern und besonderen Anlässen"],
            ],
          },
        },
        { p: "Die Merkregel der Lektion: eckig für gepflegt, rund für stabil, Mandel für schlank, Ballerina für elegant und Stiletto für den großen Auftritt. Neben diesen fünf feilen Studios oft auch Squoval und Oval, zwei Formen zwischen eckig und rund." },
      ],
    },
    {
      id: "eckig-und-rund",
      title: "Eckige oder runde Nägel: gepflegt oder stabil",
      blocks: [
        { h3: "Eckig" },
        { p: "Die Spitze wird gerade gefeilt, die Seiten laufen parallel, und beide Ecken sind scharf. Das wirkt modern und passt zu langen, schlanken Fingern. Durch die breite Spitze ist die Form recht stabil, doch an den scharfen Ecken bleibt man an Kleidung und Taschen hängen, und dort splittert es. Eckige Nägel sehen deshalb kurz oder mittellang am besten aus." },
        { img: { src: img("mong-dang-vuong-goc-sac-net"), alt: "Die Hände einer Kundin auf einem Handkissen, zehn eckige Nägel in milchigem Rosa mit gerader Spitze und zwei scharfen Ecken", caption: "Eckig: gerade Spitze, scharfe Ecken. Sehr lang getragen bleiben die Ecken leicht hängen." } },
        { p: "An kurzen Fingern mit breitem Nagelbett kann eine eckige Form die Finger kürzer wirken lassen. Gefällt Ihnen der eckige Look, haben Sie aber Sorge vor dem Hängenbleiben, bitten Sie Ihre Nageldesignerin, die Ecken zu einem Squoval abzurunden." },
        { h3: "Rund" },
        { p: "Die Spitze folgt der Rundung Ihrer Fingerkuppe, Ecken gibt es keine. Das ist die natürlichste und stabilste Form, weil sich ein Stoß nicht auf einen Punkt oder eine scharfe Ecke konzentriert. Rund passt zu kurzen Nägeln und zu allen, die den ganzen Tag tippen oder mit den Händen arbeiten." },
        { img: { src: img("mong-dang-tron-ngan-tu-nhien"), alt: "Die Hände einer Kundin auf einem cremefarbenen Handkissen, zehn kurze runde Nägel in milchigem Rosa, gleichmäßig der Fingerkuppe folgend" } },
        { img: { src: img("can-canh-mong-tron-bo-theo-dau-ngon"), alt: "Nahaufnahme einer Fingerkuppe auf der schwarz behandschuhten Hand einer Nageldesignerin, ein kurzer runder Nagel in glänzendem Rosa mit gleichmäßiger Rundung", caption: "Kurze runde Nägel bleiben seltener hängen, brechen seltener und passen zu allen, die viel mit den Händen tun." } },
      ],
    },
    {
      id: "mandel-ballerina-stiletto",
      title: "Mandelform, Ballerina und Stiletto",
      blocks: [
        { h3: "Mandelform" },
        { p: "Die Seiten laufen zur Spitze hin schmaler zu, die Spitze ist weich gerundet wie eine Mandel. Die Form streckt die Finger optisch, wirkt feminin und steht fast jeder Hand. Kurze Finger mit breiten Nägeln wirken mit Mandelform oft deutlich schlanker." },
        { p: "Gut zu wissen: Eine Form, die spitz zuläuft, lässt an der Spitze weniger Material übrig. Kräftige Naturnägel tragen eine kurze Mandelform problemlos. Sind Ihre Nägel dünn und wünschen Sie eine lange Mandel, lassen Sie sie mit Gel oder Acryl modellieren." },
        { h3: "Ballerina" },
        { p: "Der Nagel läuft wie bei der Mandel schmal zu, die Spitze wird aber gerade gefeilt, wie die Spitze eines Ballettschuhs. Manche Studios nennen die Form Coffin. Sie wirkt elegant und selbstbewusst, braucht aber Länge, bevor man sie erkennt, und wird deshalb meist als Modellage gearbeitet." },
        { img: { src: img("mong-dang-ballerina-dau-bang"), alt: "Die aufrecht über ein Handtuch gehaltenen Hände einer Kundin, zehn lange Ballerina-Nägel in milchigem Rosa mit schmal zulaufenden Seiten und gerade gefeilter Spitze", caption: "Ballerina braucht lange Nägel. An kurzen Nägeln ist die Form kaum zu sehen." } },
        { h3: "Stiletto" },
        { p: "Die Spitze läuft in einen Punkt aus. Das ist die kühnste und auffälligste Form und zugleich die, die am leichtesten bricht, weil jeder Stoß auf einem kleinen Punkt landet. Die Lektion empfiehlt sie eher für Feiern als für den Alltag." },
        { img: { src: img("can-canh-mong-dang-nhon"), alt: "Nahaufnahme eines Fingers auf der schwarz behandschuhten Hand einer Nageldesignerin, ein langer Stiletto-Nagel in milchigem Rosa, der fein spitz zuläuft" } },
        { note: "Sind Ihre Naturnägel dünn, weich oder an der Spitze eingerissen, feilen Sie sie nicht spitz und lassen Sie sie nicht lang wachsen. Eine kurze runde oder ovale Form hält länger. Möchten Sie Stiletto, lassen Sie es als Modellage arbeiten. Der Artikel [Gellack oder BIAB](lesson:gel-biab-bot-gelx) erklärt die verschiedenen Varianten.", kind: "warn", title: "Schwache Nägel und spitze Formen" },
      ],
    },
    {
      id: "nach-haenden-und-arbeit",
      title: "Die Nagelform nach Fingern und Arbeit wählen",
      blocks: [
        { p: "Bevor Sie Musterfotos ansehen, achten Sie auf drei Dinge: Ihre Finger, den Ansatz Ihres Nagels und das, was Sie den ganzen Tag tun." },
        {
          table: {
            head: ["Sie haben", "Formen zum Ausprobieren"],
            rows: [
              ["Lange, schlanke Finger", "Fast jede Form, auch eckig"],
              ["Kurze Finger, breite Nägel", "Mandel, Oval; kein langes Eckig"],
              ["Viel Tippen, Handarbeit", "Rund oder Squoval, kurz gehalten"],
              ["Dünne Nägel, die brechen", "Kurz rund oder oval"],
              ["Wunsch nach langen, auffälligen Nägeln", "Ballerina oder Stiletto als Modellage"],
            ],
          },
        },
        { img: { src: img("ban-tay-ngon-dai-thon-mong-tu-nhien"), alt: "Die Hände einer Frau mit langen, schlanken Fingern liegen auf einem cremefarbenen Handkissen auf einem Marmortisch, die Naturnägel sind unlackiert" } },
        { p: "Ein Kniff, den Nageldesignerinnen oft nutzen: Die Spitze wirkt meist am stimmigsten, wenn sie die Rundung am Nagelansatz aufgreift. Ein runder Ansatz passt zu rund oder oval, ein eher gerader Ansatz zu Squoval. Das ist ein Ausgangspunkt, keine Regel; Sie können trotzdem die Form ausprobieren, die Ihnen gefällt." },
        { note: "Manche Arbeitsplätze, etwa in Krankenhäusern oder Küchen, haben eigene Regeln für Nägel. Arbeiten Sie dort, prüfen Sie diese Regeln, bevor Sie Länge und Form wählen.", kind: "info" },
        { p: "Der Artikel über [Nagelformen](lesson:dua-form-mong-hieu-dung) aus dem Kurs für Nageldesignerinnen geht genauer auf sieben Formen ein und erklärt, warum manche stabiler sind als andere." },
      ],
    },
    {
      id: "was-sagen",
      title: "Was Sie Ihrer Nageldesignerin bei einer neuen Form sagen",
      blocks: [
        { p: "Ein Musterfoto hilft. Sagen Sie Ihrer Nageldesignerin aber auch, was Sie beruflich machen, wo Ihre Nägel meist brechen und wie lange das Ergebnis halten soll. Eine gute Nageldesignerin sagt Ihnen ehrlich, wenn die gewählte Form nicht zu Ihren Naturnägeln passt, und bietet Alternativen an: zum Beispiel eine kürzere Mandel auf den eigenen Nägeln oder eine Modellage für eine lange Form." },
        { img: { src: img("tho-nail-dua-dau-mong-tao-dang"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen feilt mit einer geraden Feile die Spitze eines Naturnagels, die Hand der Kundin liegt in einem hellen Studio auf einem Kissen", caption: "Naturnägel werden mit einer feinen Feile in eine Richtung gefeilt und nicht tief in die seitlichen Ecken, damit der Nagel nicht geschwächt wird." } },
        { p: "Alle zehn Nägel sollten gleich lang und gleich geformt sein, die Spitze mittig auf dem Finger. Schauen Sie nach dem Feilen von oben und von der Spitze her: Beide Seiten sollten gleichmäßig sein. Wirkt ein Nagel schief, sagen Sie es sofort; dann lässt es sich am leichtesten korrigieren." },
        { p: "Sie wechseln die Form und fürchten, dass sich das Gel früh löst? Lesen Sie [warum sich Gelnägel lösen: 5 Gewohnheiten](lesson:5-thoi-quen-gel-bong)." },
      ],
    },
    {
      id: "neue-form-buchen",
      title: "Termin für eine neue Nagelform buchen",
      blocks: [
        { p: "Sie können [dem Salon im Chat schreiben](lesson:chat-voi-salon), ein Foto Ihrer Hände schicken und fragen, welche Form zu Ihnen passt, und dann bei VaraaAi [online buchen](lesson:dat-lich-online): Behandlung wählen, Uhrzeit wählen, fertig. Die Lektion stammt von Moja Beauty in Helsinki; dort buchen Sie über [die Buchungsseite von Moja Beauty](/b/moja-beauty)." },
      ],
    },
  ],
  faq: [
    {
      q: "Welche Nagelform ist am stabilsten?",
      a: "Rund ist die stabilste Form, weil sie der Fingerkuppe folgt und keine Ecke oder Spitze hat, auf die sich Stöße konzentrieren. Rund, Oval und Squoval sind für Naturnägel die praktischsten Formen, besonders kurz getragen.",
    },
    {
      q: "Was sind mandelförmige Nägel und wem stehen sie?",
      a: "Bei der Mandelform laufen die Seiten zu einer weich gerundeten Spitze zu, ähnlich einer Mandel. Die Form lässt die Finger länger und schlanker wirken und steht fast jeder Hand. Sind Ihre Nägel dünn und wünschen Sie eine lange Mandel, lassen Sie sie modellieren.",
    },
    {
      q: "Sind Ballerina und Coffin Nägel dasselbe?",
      a: "Ja, das sind zwei Namen für dieselbe Form: schmal zulaufend mit gerade gefeilter Spitze, wie die Spitze eines Ballettschuhs. Sie braucht Länge, um zu wirken, und wird deshalb meist als Modellage aus Gel oder Acryl gearbeitet.",
    },
    {
      q: "Brechen Stiletto Nägel leicht?",
      a: "Ja. Stiletto ist die Form, die am leichtesten bricht, weil an der Spitze sehr wenig Material ist und jeder Stoß auf einem kleinen Punkt landet. Sie passt besser zu Feiern als zum Arbeitsalltag und sollte bei dünnen Naturnägeln als Modellage gearbeitet werden.",
    },
    {
      q: "Welche Nagelform passt zu kurzen Fingern?",
      a: "Kurze Finger mit breiten Nägeln wirken mit Mandelform oder Oval meist schlanker. Eine eckige Form, besonders lang getragen, lässt die Finger eher kürzer wirken.",
    },
    {
      q: "Welche Nagelform ist gut, wenn man viel tippt?",
      a: "Wer viel tippt oder mit den Händen arbeitet, kommt meist mit kurzen Nägeln in runder Form oder als Squoval am besten zurecht. Kurze Nägel bleiben seltener hängen, brechen seltener und stören bei der Arbeit nicht.",
    },
  ],
  related: ["gel-biab-bot-gelx", "5-thoi-quen-gel-bong", "mong-co-can-tho", "dua-form-mong-hieu-dung"],
};

export default article;

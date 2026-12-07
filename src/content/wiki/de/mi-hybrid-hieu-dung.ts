import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-hybrid-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "was-sind-hybrid-wimpern",
  lesson: "mi-hybrid-hieu-dung",
  category: "lash",
  title: "Was sind Hybrid Wimpern? Der Unterschied zu Classic und Volumen, für welche Kundinnen sie passen und wie viele Fächer hinein",
  metaTitle: "Hybrid Wimpern: Unterschied zu Classic und Volumen",
  metaDescription:
    "Hybrid Wimpern mischen Classic-Einzelwimpern und Volumenfächer an einem Auge: Spiky Look, wem sie stehen, 30–50 % Fächer als Startpunkt, Lücken, Auffüllen.",
  keyword: "Hybrid Wimpern",
  keywords: [
    "Hybrid Classic Volumen Unterschied",
    "Hybrid Wimpern Verhältnis Fächer",
    "Spiky Look Wimpern",
    "Wimpernverlängerung bei lichten Wimpern",
    "Hybrid Wimpern wie lange halten",
    "Hybridtechnik Wimpern Bedeutung",
  ],
  excerpt: "Hybrid mischt Einzelwimpern und Fächer am selben Auge zu einem fluffigen, strukturierten Wimpernkranz. Hier lesen Sie, wem die Technik steht, wie Sie nach den Naturwimpern mischen und welche Fehler Sie vermeiden.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-mi-chuan-bi-hai-vi-mi-classic-va-volume-cho-bo-hybrid"),
    alt: "Eine Wimpernstylistin mit hochgestecktem Haar und schwarzen Handschuhen sitzt mit einer Pinzette an einem weißen Steintisch, vor ihr liegen zwei zartrosa Wimpernpaletten nebeneinander",
  },
  takeaways: [
    "Hybrid Wimpern mischen **Classic-Einzelwimpern und Volumenfächer am selben Auge**; jede Naturwimper trägt trotzdem nur eines davon.",
    "Der Look ist strukturiert und leicht fluffig, oft Spiky Look genannt: voller als Classic, weicher und natürlicher als ein komplettes Volumen-Set.",
    "Ob Einzelwimper oder Fächer, entscheidet die **Stärke jeder Naturwimper**: Kräftige Wimpern tragen einen leichten Fächer, feine eine Einzelwimper, zu schwache junge Wimpern bleiben frei.",
    "Halb und halb oder etwa **30–50 %** Fächer sind ein Startpunkt, keine Regel.",
    "Verteilen Sie Fächer und Einzelwimpern gleichmäßig über den Wimpernkranz; an einer Stelle gehäufte Fächer wirken fleckig.",
  ],
  intro: [
    "Was sind Hybrid Wimpern? Es ist eine Mischtechnik: Am selben Auge tragen manche Naturwimpern eine einzelne Extension wie bei Classic, andere einen Fächer wie bei Volumen. Der fertige Wimpernkranz ist voller als Classic, aber nicht so dicht wie Volumen, mit klar definierten Wimpern zwischen weichen Fächern. Viele Kundinnen wählen Hybrid als Zwischenschritt, wenn ihnen Classic etwas zu licht wird.",
    "Dieser Artikel folgt der Lektion „Hybrid lashes: understand them for natural texture“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sie erfahren, welchen Kundinnen Hybrid steht, wie Sie entscheiden, welche Naturwimper einen Fächer und welche eine Einzelwimper bekommt, und warum ein vollkommen regelmäßiger Rhythmus die Wimpern einer Kundin trotzdem lichter machen kann.",
  ],
  sections: [
    {
      id: "was-ist-hybrid",
      title: "Was Hybrid Wimpern sind",
      blocks: [
        { p: "Hybrid heißt Mischung. Die Wimpernstylistin nutzt beides, was sie schon gelernt hat: die Einzelwimper aus der [Classic-Technik](lesson:mi-classic-hieu-dung) und den kleinen Fächer aus einigen sehr feinen Wimpern aus der [Volumentechnik](lesson:mi-volume-hieu-dung). Hier eine Einzelwimper, dort ein Fächer." },
        { img: { src: img("soi-don-classic-va-fan-volume-trong-noi-mi-hybrid"), alt: "Auf einer zartrosa Unterlage liegt links eine dicke schwarze Einzelwimper und rechts ein Fächer aus fünf sehr feinen Wimpern mit gemeinsamem Ansatz", caption: "Die beiden Bausteine von Hybrid: eine Classic-Einzelwimper und ein Volumenfächer." } },
        { note: "Jede Naturwimper trägt genau eines: entweder eine Einzelwimper oder einen Fächer. Nie beides, und nie einen Fächer, der zwei benachbarte Naturwimpern umschließt.", kind: "warn", title: "Was sich nie ändert" },
        { img: { src: img("bo-mi-hybrid-hoan-thien-soi-don-xen-fan"), alt: "Nahaufnahme eines geschlossenen Auges mit fertigem Hybrid-Set, klar definierte schwarze Einzelwimpern ragen wie Spitzen zwischen weichen Fächern hervor", caption: "Ein fertiges Hybrid-Set: definierte Einzelwimpern zwischen weichen Fächern." } },
      ],
    },
    {
      id: "hybrid-classic-volumen",
      title: "Hybrid, Classic und Volumen: der Unterschied",
      blocks: [
        { p: "In einem Hybrid-Set sind die Einzelwimpern dicker und glänzend schwarz und stehen als einzelne Wimpern heraus, wie kleine Spitzen. Die feinen Fächer füllen die Zwischenräume und geben dem Wimpernkranz Fülle und Weichheit. Im Handwerk heißt dieser Look oft Spiky Look." },
        {
          table: {
            head: ["Technik", "Jede Naturwimper trägt", "Der Look"],
            rows: [
              ["Classic", "Eine Extension", "Natürlich und getrennt, wie Mascara"],
              ["Hybrid", "Eine Einzelwimper oder einen Fächer, je nach Stärke der Wimper", "Strukturiert, leicht fluffig; voller als Classic, weicher und natürlicher als volles Volumen"],
              ["Volumen", "Einen Fächer aus einigen sehr feinen Wimpern", "Voll, weich, ein dichter, dunkler Wimpernkranz"],
            ],
          },
        },
        { img: { src: img("khach-voi-bo-mi-hybrid-toi-tu-nhien"), alt: "Nahaufnahme einer blonden Kundin mit offenen Augen und Hybrid-Set, der Wimpernkranz voller als mit Mascara, einige definierte Wimpern stehen zwischen weicheren heraus", caption: "Hybrid bei offenen Augen: voll und doch leicht, nicht wie eine geschlossene Fläche." } },
      ],
    },
    {
      id: "fuer-welche-kundinnen",
      title: "Für welche Kundinnen Hybrid Wimpern passen",
      blocks: [
        { p: "Zwei Gruppen von Kundinnen wird Hybrid oft empfohlen." },
        { p: "Die erste sind Kundinnen mit lichten Naturwimpern, mit Lücken oder mit ungleichmäßigen Wimpern, die an manchen Stellen dicht und an anderen dünn sind. Feine Fächer auf den kräftigen Wimpern rund um eine Lücke lassen den Wimpernkranz voll wirken, ohne dass schwache Wimpern das Gewicht tragen müssen." },
        { img: { src: img("mi-that-thua-khong-deu-co-khoang-trong"), alt: "Nahaufnahme eines geschlossenen Auges vor dem Set, der Naturwimpernkranz ungleichmäßig, mit einigen langen kräftigen Wimpern, vielen kurzen jungen Wimpern und einigen Lücken", caption: "Ungleichmäßige Naturwimpern mit Lücken: ein Fall, für den Hybrid gut passt." } },
        { p: "Die zweite sind Kundinnen, die Classic gewohnt sind und etwas mehr Fülle möchten, für Volumen aber noch nicht bereit sind. Viele gehen von Classic zu Hybrid und erst später zu Volumen." },
      ],
    },
    {
      id: "einzelwimper-oder-faecher",
      title: "Einzelwimper oder Fächer: Die Stärke der Naturwimper entscheidet",
      blocks: [
        { p: "Das ist der wichtigste Punkt bei Hybrid. Einzelwimpern und Fächer werden nicht nach einem festen Muster gewählt, sondern Wimper für Wimper." },
        {
          table: {
            head: ["Naturwimper", "Was darauf kommt"],
            rows: [
              ["Kräftig, lang und dick", "Kann einen leichten Fächer tragen"],
              ["Fein, kurz oder eine neue junge Wimper", "Eine sehr feine, sehr kurze Einzelwimper"],
              ["Eine junge Wimper, die zu schwach ist", "Bleibt bis zum nächsten Auffüllen frei"],
            ],
          },
        },
        { h3: "Das Verhältnis bei Hybrid Wimpern: Startpunkt, keine Regel" },
        { p: "Oft heißt es, etwa halb Einzelwimpern und halb Fächer. Manche sagen, Fächer machen etwa 30–50 % aus. Nehmen Sie das als Startpunkt. Eine Kundin mit vielen kräftigen Wimpern verträgt mehr Fächer. Eine Kundin mit schwachen Wimpern braucht mehr leichte Einzelwimpern. Die beste Zahl ist die, die ihre Naturwimpern tragen können." },
        { h3: "Der Anfängerfehler: ein starrer Rhythmus" },
        { p: "Einzelwimper, Fächer, Einzelwimper, Fächer, vollkommen regelmäßig. Das sieht ordentlich aus, doch der Rhythmus schaut nicht auf die Naturwimpern. So landet ein Fächer auf einer schwachen jungen Wimper, während die kräftige Wimper daneben nur eine Einzelwimper trägt. Ein paar Wochen später fallen diese schwachen Wimpern zu früh aus, und der Wimpernkranz wird genau dort lichter, wo die Kundin ohnehin schon wenig hatte." },
        { note: "Ein gleichmäßiger Rhythmus ist gut, aber er muss den Naturwimpern folgen. Eine Lücke füllen Sie mit Fächern auf den kräftigen Wimpern drumherum, nicht mit einem Fächer auf der jungen Wimper in der Lücke selbst.", kind: "tip", title: "Richtig denken" },
      ],
    },
    {
      id: "struktur-verteilung",
      title: "Struktur und gleichmäßige Verteilung",
      blocks: [
        { p: "Ein Teil der Struktur entsteht dadurch, wie die Längen von Einzelwimpern und Fächern gemischt werden. Es gibt zwei Wege, und beide sind richtig:" },
        {
          table: {
            head: ["Längenmischung", "Wie der Wimpernkranz wirkt"],
            rows: [
              ["Einzelwimpern etwas länger als die Fächer", "Die Einzelwimpern ragen als klare Spitzen über die Fächer; schärfer und markanter"],
              ["Einzelwimpern gleich lang wie die Fächer oder kürzer", "Die Fächer liegen oben, der Wimpernkranz wirkt weicher und fluffiger; die Einzelwimpern darunter geben Tiefe"],
            ],
          },
        },
        { img: { src: img("mi-hybrid-nhin-nghieng-soi-don-dai-hon-fan"), alt: "Das geschlossene Auge einer Kundin von der Schläfe aus gesehen, die Spitzen der Einzelwimpern ragen über die weichen Fächer und ergeben eine leicht spitze Kontur", caption: "Seitenansicht: Etwas längere Einzelwimpern als Fächer ergeben eine schärfere Kontur." } },
        { p: "Welchen Weg Sie wählen, hängt vom Look ab, den Sie mit der Kundin vereinbart haben. Halten Sie den Unterschied klein. Ist er zu groß, wirkt der Wimpernkranz unordentlich und nachlässig." },
        { p: "Fächer und Einzelwimpern müssen gleichmäßig über den ganzen Wimpernkranz verteilt sein. Sind alle Fächer an einer Stelle gehäuft und anderswo nur ein paar Einzelwimpern, wirkt der Wimpernkranz fleckig: an einer Stelle dunkel und schwer, an einer anderen licht. Arbeiten Sie deshalb Zone für Zone, treten Sie nach jeder Zone einen Schritt zurück, um das Ganze zu sehen, und vergleichen Sie beide Augen." },
        { img: { src: img("loi-fan-don-vao-giua-mat-hang-mi-loang-lo"), alt: "Nahaufnahme eines geschlossenen Auges mit einer dichten dunklen Häufung von Fächern in der Mitte des Wimpernkranzes, an beiden Augenwinkeln nur kurze, lichte Naturwimpern", caption: "Zur Veranschaulichung eines Fehlers: Fächer in der Augenmitte gehäuft, lichte Winkel. Der Wimpernkranz wirkt fleckig." } },
      ],
    },
    {
      id: "sicherheit-auffuellen",
      title: "Sicherheit und Auffüllen bei Hybrid",
      blocks: [
        { p: "Die Sicherheitsregeln sind genau dieselben wie bei Classic und Volumen:" },
        {
          ul: [
            "Jede Einzelwimper und jeder Fächer kommt auf genau eine sauber isolierte Naturwimper.",
            "Keine Stickies.",
            "Etwa 0,5–1 mm von der Lidhaut entfernt, ohne sie zu berühren.",
            "Ein sehr kleiner Klebertropfen.",
          ],
        },
        { p: "Bei Hybrid wechseln Ihre Hände ständig zwischen Einzelwimpern und Fächern, da gerät man leicht in Eile. Arbeiten Sie langsam und ruhig." },
        { p: "Naturwimpern fallen mit ihrem Lebenszyklus aus, deshalb kommen Kundinnen zum Auffüllen wieder, meist nach 2–3 Wochen. Wiederholen Sie beim Auffüllen nicht einfach, was Sie beim letzten Mal gemacht haben: Sehen Sie sich die Naturwimpern neu an. Eine junge Wimper, die Sie freigelassen oder mit einer feinen Einzelwimper versehen haben, kann jetzt stark genug für einen Fächer sein. Erinnern Sie die Kundin an die Pflege zu Hause, wie nach einem Classic-Set. Das Auffüllen hat eine eigene Lektion: [Auffüllen und Entfernen](lesson:mi-dam-thao-hieu-dung)." },
      ],
    },
    {
      id: "beratung-hybrid",
      title: "Beratung bei Hybrid: Fotos zeigen und ehrlich sein",
      blocks: [
        { p: "Zeigen Sie der Kundin vor dem Start Hybrid-Fotos und machen Sie klar, dass es ein fluffiger, strukturierter Look ist und kein geschlossener dunkler Wimpernkranz wie bei Volumen. Sind ihre Wimpern licht, sagen Sie behutsam, dass Sie diesmal mehr Einzelwimpern setzen, damit ihre Naturwimpern gesund bleiben. Eine Kundin, die das vorher versteht, ist nicht überrascht, wenn sie die Augen öffnet." },
        { p: "Notieren Sie in VaraaAi den gewählten Look im [Kundenprofil](lesson:khach-hang): Einzelwimpern länger oder kürzer als die Fächer und ungefähr wie viele Fächer. Beim nächsten Auffüllen behält das Set denselben Stil, auch bei einer anderen Wimpernstylistin. Ein Hybrid-Set und das Auffüllen funktionieren außerdem am besten als zwei getrennte [Leistungen](lesson:dich-vu), damit Kundinnen genau das buchen, was sie brauchen." },
        { p: "Die praktische Arbeit, vom Lesen der Naturwimpern Zone für Zone bis zum Vergleich beider Augen, beschreibt die [Anleitung für Hybrid Wimpern](lesson:mi-hybrid)." },
        { note: "Mischung, Längen und Wimpern pro Fächer sind in diesem Artikel allgemeine Richtwerte aus dem Handwerk, keine genauen Zahlen: Entscheiden Sie immer nach den Naturwimpern der Kundin und sehen Sie in der Tabelle des Wimpernherstellers und in der Anleitung des Kleberherstellers nach. Die Vorschriften für Kosmetikbehandlungen und -produkte unterscheiden sich von Land zu Land. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "info", title: "Hinweis" },
      ],
    },
  ],
  faq: [
    {
      q: "Was ist der Unterschied zwischen Hybrid, Classic und Volumen?",
      a: "Classic setzt eine Extension auf jede Naturwimper, Volumen einen Fächer aus einigen sehr feinen Wimpern. Hybrid mischt beides am selben Auge, der Wimpernkranz wird voller als bei Classic, bleibt aber weicher und natürlicher als ein komplettes Volumen-Set. Jede Naturwimper trägt dabei nur eines.",
    },
    {
      q: "Für wen eignen sich Hybrid Wimpern?",
      a: "Für Kundinnen mit lichten, lückenhaften oder ungleichmäßigen Naturwimpern, weil Fächer auf den kräftigen Wimpern rund um eine Lücke den Wimpernkranz voller wirken lassen. Außerdem für Kundinnen, die Classic gewohnt sind, etwas mehr Fülle möchten, aber noch nicht bereit für Volumen sind.",
    },
    {
      q: "Wie ist das Verhältnis von Einzelwimpern und Fächern bei Hybrid?",
      a: "Meist ist von etwa halb und halb die Rede oder von 30–50 % Fächern. Das ist nur ein Startpunkt. Eine Kundin mit vielen kräftigen Wimpern verträgt mehr Fächer; schwache Wimpern brauchen mehr feine Einzelwimpern.",
    },
    {
      q: "Kann eine Naturwimper eine Einzelwimper und einen Fächer tragen?",
      a: "Nein. Jede Naturwimper trägt nur eines, entweder eine Einzelwimper oder einen Fächer, und wird vor dem Ansetzen isoliert. Hybrid mischt die beiden Stile nur über das Auge verteilt.",
    },
    {
      q: "Was ist der Spiky Look bei Hybrid Wimpern?",
      a: "Das ist die strukturierte Wirkung von Hybrid: definierte schwarze Einzelwimpern, die wie kleine Spitzen zwischen weichen Fächern stehen. Sind die Einzelwimpern etwas länger als die Fächer, treten die Spitzen deutlicher hervor, und der Wimpernkranz wirkt schärfer.",
    },
    {
      q: "Wie lange halten Hybrid Wimpern bis zum Auffüllen?",
      a: "Kundinnen kommen meist nach 2–3 Wochen wieder, weil Naturwimpern mit ihrem Zyklus ausfallen und die Extensions mitnehmen. Beim Auffüllen sieht sich die Wimpernstylistin die Naturwimpern neu an: Eine junge Wimper, die beim letzten Mal frei blieb, kann jetzt stark genug für eine Einzelwimper oder einen Fächer sein.",
    },
  ],
  related: ["mi-hybrid", "mi-volume-hieu-dung", "mi-classic-hieu-dung", "mi-mapping-hieu-dung"],
};

export default article;

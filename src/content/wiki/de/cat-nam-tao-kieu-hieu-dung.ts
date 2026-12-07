import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-tao-kieu-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "maennerfrisur-nach-gesichtsform",
  lesson: "cat-nam-tao-kieu-hieu-dung",
  category: "hair",
  title: "Männerfrisur nach Gesichtsform: Seitenscheitel oder French Crop, Pomade oder matte Paste",
  metaTitle: "Männerfrisur nach Gesichtsform: Seitenscheitel, French Crop",
  metaDescription:
    "Männerfrisur nach Gesichtsform, Haardichte, Wirbeln und Morgenroutine wählen: Seitenscheitel oder French Crop, Hard Part, Pomade, matte Paste, Meersalzspray.",
  keyword: "Männerfrisur Gesichtsform",
  keywords: [
    "Männerfrisur rundes Gesicht",
    "Männerfrisur langes Gesicht",
    "was ist ein Seitenscheitel",
    "was ist ein French Crop",
    "Pomade oder Paste Unterschied",
    "Stylingprodukt feines Haar Männer",
    "was ist ein Hard Part",
  ],
  excerpt: "Eine Frisur, die auf dem Foto gut aussieht, steht nicht jedem Kunden. Wie Sie zwischen Seitenscheitel und French Crop nach Gesicht, Haar und Alltag des Kunden wählen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("kieu-toc-nam-re-ngoi-lech-side-part"),
    alt: "Ein Kunde in einem Barbierstuhl aus Leder mit Seitenscheitel: ein klar gezogener Scheitel, das Deckhaar glänzend zur Seite gekämmt, die Seiten kurz",
  },
  takeaways: [
    "Ein **Seitenscheitel** wirkt gepflegt, braucht aber jeden Morgen Föhn und etwas Stylingprodukt. Ein **French Crop** ist sehr pflegeleicht: mit dem Handtuch trocknen und etwas mattes Produkt einarbeiten.",
    "Ein rundes Gesicht gewinnt durch etwas Höhe oben; bei einem langen Gesicht nicht zu hoch gehen. Das ist Erfahrung aus dem Handwerk, keine Regel.",
    "Wird das Haar vorn lichter, passt meist ein Crop besser als ein Seitenscheitel, weil nach vorn geschobenes Haar die lichte Stelle bedeckt.",
    "Der Scheitel gehört an den **natürlichen Scheitel**: Haar anfeuchten, nach hinten kämmen, das Deckhaar nach vorn schieben und sehen, wo es sich teilt.",
    "Matte Paste oder Clay gibt Struktur ohne Glanz; Pomade gibt Glanz und einen ordentlichen Halt; feines Haar braucht leichten Halt.",
  ],
  intro: [
    "Die passende Männerfrisur nach der Gesichtsform zu wählen ist Aufgabe des Barbiers, bevor die Schere zum Einsatz kommt, und genau hier scheitern viele Schnitte, obwohl die Schneidetechnik stimmt. Derselbe Schnitt steht oder steht nicht, je nachdem, ob die richtige Frisur zum richtigen Menschen passt. Was auf dem Foto gut aussieht, sieht nicht unbedingt am Kunden gut aus, der vor dem Spiegel sitzt.",
    "Dieser Artikel folgt der Lektion „Men's styles: understand them to suit the face“ aus dem Friseurkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Im Mittelpunkt stehen zwei Frisuren, nach denen Kunden oft fragen: der klassische Seitenscheitel und der Crop (French Crop). Danach können Sie eine Frisur vorschlagen, die zu Gesicht, Haar und Alltag des Kunden passt, das Stylingprodukt wählen und dem Kunden zeigen, wie er sie zu Hause stylt. Den Schnitt selbst, Schritt für Schritt, beschreibt der Artikel [Seitenscheitel und French Crop schneiden](lesson:cat-nam-tao-kieu).",
  ],
  sections: [
    {
      id: "seitenscheitel-und-crop",
      title: "Was ein Seitenscheitel und was ein French Crop ist",
      blocks: [
        {
          table: {
            head: ["Frisur", "Was sie ist", "Jeden Morgen"],
            rows: [
              ["Seitenscheitel", "Längeres Deckhaar, vorn am längsten, mit klarem Scheitel zur Seite gekämmt. Kurze Seiten, als Taper oder Fade", "Braucht Föhn und etwas Stylingprodukt"],
              ["Crop (French Crop)", "Kurzes, strukturiertes Deckhaar nach vorn geschoben, mit kurzem Pony auf der Stirn. Seiten meist als Fade", "Nach dem Waschen mit dem Handtuch trocknen und etwas mattes Produkt einarbeiten"],
            ],
          },
        },
        { p: "Ein Seitenscheitel wirkt gepflegt und passt ins Büro und zu Anlässen. Ein Crop passt zu Menschen mit wenig Zeit und zu Sportlern. Der Unterschied im Aufwand zählt so viel wie der Unterschied in der Form, und er gehört von Anfang an ins Gespräch mit dem Kunden." },
        { img: { src: img("kieu-toc-french-crop-mai-ngan-hai-ben-fade"), alt: "Ein junger Mann mit aschblondem Haar und French Crop: kurzes, nach vorn geschobenes Deckhaar, ein kurzer Pony über der Stirn und Seiten als Fade", caption: "French Crop: kurzes, strukturiertes Deckhaar, ein kurzer Pony auf der Stirn und Seiten als Fade." } },
        { h3: "Soft Part und Hard Part" },
        { p: "Den Scheitel beim Seitenscheitel gibt es in zwei Varianten. Ein **Soft Part** ist einfach die Stelle, an der sich das Haar von selbst teilt. Ein **Hard Part** ist eine dünne, entlang des Scheitels rasierte Linie. Ein Hard Part wirkt scharf, wächst aber stoppelig nach, und der Kunde kann die Seite nicht mehr wechseln. Weil er mit dem Rasiermesser gezogen wird, kommt beim Hard Part immer eine Einwegklinge zum Einsatz, wie in der Lektion [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu)." },
        { h3: "Deckhaar und Seiten müssen zusammenpassen" },
        { p: "Ein Seitenscheitel über zu kurzen Seiten lässt das lange Deckhaar wie eine Mütze auf dem Kopf wirken. Ein Crop mit dichten Seiten macht den Kopf rund und schwer. Sprechen Sie in der Beratung deshalb immer über beides zusammen: was oben passiert und was an den Seiten passiert." },
        { img: { src: img("hai-ben-taper-nhe-cho-kieu-toc-nam-cong-so"), alt: "Ein Mann mit kurzem Bart und welligem braunem Haar im Profil: die Seiten um das Ohr leicht gekürzt, das längere Deckhaar nach hinten gekämmt", caption: "Leicht gekürzte Seiten, die noch Haar haben: eine dezente Wahl für einen Seitenscheitel. Zu Taper und Fade siehe [Fade Haarschnitt erklärt](lesson:cat-nam-fade-hieu-dung)." } },
      ],
    },
    {
      id: "gesichtsform",
      title: "Männerfrisur für ein rundes, langes oder eckiges Gesicht",
      blocks: [
        { p: "Das Gesicht ist das Erste, worauf ein Barbier schaut. Das Grundprinzip: Mit dem Haar die Proportionen ausgleichen, also Höhe dort ergänzen, wo sie fehlt, und wegnehmen, wo zu viel ist." },
        {
          table: {
            head: ["Gesichtsform", "Vorschlag"],
            rows: [
              ["Rundes Gesicht", "Oben etwas Höhe aufbauen. Ein Seitenscheitel mit etwas Volumen lässt das Gesicht länger wirken"],
              ["Langes Gesicht", "Das Haar oben nicht zu hoch stylen. Ein kurzer Pony wie beim Crop lässt das Gesicht kürzer wirken"],
              ["Eckiges oder ovales Gesicht", "Passt zu den meisten Frisuren"],
              ["Große oder etwas abstehende Ohren", "Die Seiten nicht zu kurz schneiden"],
            ],
          },
        },
        { note: "Vorschläge nach Gesichtsform sind Erfahrungswerte aus dem Handwerk, keine Regeln. Am Ende zählt, was dem Kunden gefällt, und die Aufgabe des Barbiers ist, ehrlich zu sagen, was er sieht.", kind: "info", title: "Orientierung, keine Regeln" },
      ],
    },
    {
      id: "nach-dem-haar-waehlen",
      title: "Nach dem Haar wählen: lichter Ansatz, Wirbel, dichtes Haar, Wellen",
      blocks: [
        { p: "Nach dem Gesicht kommt das Haar. Vier Punkte lohnen einen Blick, und jeder verschiebt die Wahl in Richtung einer der beiden Frisuren." },
        {
          ul: [
            "**Vorn lichter werdendes Haar.** Beim Seitenscheitel scheint entlang des Scheitels manchmal Kopfhaut durch. Ein Crop schiebt das Haar nach vorn und bedeckt lichte Stellen.",
            "**Wirbel am vorderen Haaransatz.** Dort steht das Haar ab. Ist der Pony zu kurz geschnitten, legt er sich nicht. Manchmal ist es einfacher, den Scheitel in Richtung des Wirbels zu legen.",
            "**Dichtes, kräftiges, glattes Haar.** Hält einen Crop sehr gut.",
            "**Leicht welliges Haar.** Gibt einem Seitenscheitel schöne Bewegung.",
          ],
        },
        { p: "Wie Sie Dichte, Struktur und Wuchsrichtung lesen, beschreibt der Artikel zur [Haarberatung](lesson:toc-tu-van-chia-vung-hieu-dung) ausführlich." },
      ],
    },
    {
      id: "fragen-zum-alltag",
      title: "Drei Fragen zum Morgen des Kunden",
      blocks: [
        { p: "Eine Frisur lebt mehr beim Kunden zu Hause als im Salon. Bevor Sie sich auf eine Frisur festlegen, fragen Sie: Wie viele Minuten haben Sie morgens für Ihr Haar, föhnen Sie, tragen Sie einen Helm oder eine Sportkappe?" },
        { img: { src: img("tho-tu-van-chon-kieu-toc-nam-truoc-guong"), alt: "Ein Barbier steht neben einem Kunden vor einem messinggerahmten Spiegel und hebt mit einer Hand das Deckhaar an, während der Kunde mit einer Geste beschreibt, was er möchte", caption: "Am trockenen Haar beraten: das echte Haar ansehen, dann nach der Morgenroutine fragen." } },
        { p: "Sehr häufig: Ein Kunde wählt einen Seitenscheitel, der auf dem Foto toll aussieht, föhnt zu Hause aber nie. Eine Woche später liegt das Haar flach und fällt in alle Richtungen, und der Kunde hält den Schnitt für schlecht. Schlagen Sie eine Frisur vor, die der Kunde wirklich selbst hinbekommt." },
      ],
    },
    {
      id: "techniken",
      title: "Die Techniken hinter der Frisur: Point Cut, Effilieren und der natürliche Scheitel",
      blocks: [
        { h3: "Point Cut" },
        { p: "Statt gerade in einer Linie zu schneiden, richtet der Barbier die Scherenspitzen direkt in die Haarspitzen und schneidet kleine Kerben. Die Spitzen werden weicher, bekommen Bewegung und keine harte Schnittlinie. Die Struktur eines Crops entsteht durch diese Technik." },
        { img: { src: img("cat-tia-dau-keo-tao-ket-cau-cho-toc-nam"), alt: "Ein Barbier hält eine Partie aus dem Deckhaar eines blonden Kunden zwischen zwei Fingern und richtet die Scherenspitzen schräg in die Haarspitzen, um Kerben zu schneiden", caption: "Point Cut: Die Scherenspitzen gehen in die Haarspitzen, statt gerade abzuschneiden." } },
        { h3: "Effilieren" },
        { p: "Effilieren nimmt Gewicht heraus, wo das Haar dicht ist. Bei feinem, dünnem Haar sparsam arbeiten, denn zu viel macht das Haar flach und lässt Kopfhaut durchscheinen. Nicht nah am Ansatz entlang des Scheitels oder an einem Wirbel effilieren: Diese kurzen Haare stehen dann senkrecht ab." },
        { h3: "Den natürlichen Scheitel finden" },
        { p: "Beim Seitenscheitel wählt der Barbier die Stelle für den Scheitel nicht einfach aus. Feuchten Sie das Haar an, kämmen Sie alles nach hinten und schieben Sie das Deckhaar dann mit der Handfläche sanft nach vorn. Das Haar teilt sich an einer Stelle von selbst, und das ist der natürliche Scheitel des Kunden. Liegt der Scheitel dort, fällt das Haar gut, und der Kunde kann ihn zu Hause leicht nachmachen. Trägt der Kunde seinen Scheitel seit Jahren auf einer Seite, fragen Sie ihn und sehen Sie sich an, wie das Haar zu liegen gewohnt ist." },
      ],
    },
    {
      id: "pomade-paste-meersalzspray",
      title: "Pomade oder matte Paste, und wann Meersalzspray",
      blocks: [
        { p: "Im Regal stehen viele Produktnamen, grob lassen sie sich aber nach zwei Fragen sortieren: glänzend oder matt, starker oder leichter Halt." },
        {
          table: {
            head: ["Produkt", "Was es bewirkt", "Passt zu"],
            rows: [
              ["Matte Paste oder Clay", "Struktur, kein Glanz", "Crop"],
              ["Pomade", "Glanz und eine ordentliche, feste Form. Pomaden auf Wasserbasis lassen sich leichter auswaschen", "Klassischer Seitenscheitel"],
              ["Meersalzspray", "Volumen und Griffigkeit. Wird vor dem Föhnen benutzt", "Haar, das mehr Volumen braucht"],
              ["Produkt mit leichtem Halt", "Halt, ohne das Haar zu beschweren", "Feines Haar"],
            ],
          },
        },
        { img: { src: img("pomade-sap-li-xit-muoi-bien-tao-kieu-toc-nam"), alt: "Auf einer Marmorfläche: eine Dose glänzende bernsteinfarbene Pomade, ein Tiegel graue matte Paste, zwei Sprühflaschen ohne Etikett und ein schwarzer Kamm", caption: "Von links: glänzende Pomade, matte Paste, Sprühflaschen. Jedes Produkt gibt dem Haar ein anderes Finish." } },
        { p: "Schwere Produkte drücken feines Haar platt, für feines Haar genügen deshalb Meersalzspray vor dem Föhnen und ein Produkt mit leichtem Halt. Was Sie auch verwenden, nehmen Sie wenig: eine kleine Menge auf die Fingerspitze und gleichmäßig zwischen den Handflächen verreiben, bevor es ins Haar kommt." },
        { note: "Verwenden Sie Stylingprodukte nach Herstellerangabe. Fragen Sie vor dem Auftragen, ob der Kunde eine empfindliche Kopfhaut oder Allergien hat. Vorschriften zu Produkten und Werkzeugen im Salon unterscheiden sich von Land zu Land.", kind: "warn", title: "Vor dem Auftragen fragen" },
      ],
    },
    {
      id: "kunden-anleiten",
      title: "Dem Kunden zeigen, wie er zu Hause stylt",
      blocks: [
        { p: "Ein Haarschnitt ist erst fertig, wenn der Kunde ihn am nächsten Morgen nachstylen kann. Erklären Sie beim Stylen, was Sie tun: in welche Richtung föhnen, wie viel Produkt nehmen, wie einarbeiten. Sagen Sie auch, was er vermeiden sollte. Zu viel Paste macht das Haar fettig und schwer. Ein Seitenscheitel, der an der Luft trocknet, fällt vorn meist flach." },
        { img: { src: img("tho-vuot-san-pham-tao-kieu-len-toc-nam"), alt: "Ein Barbier arbeitet mit der Hand Stylingprodukt durch das Deckhaar eines Kunden und führt es nach hinten und leicht zur Seite" } },
        { note: "Geben Sie dem Kunden den Föhn oder die Paste in die Hand und lassen Sie ihn es einmal direkt im Stuhl versuchen. Schafft er es selbst, mag er den Schnitt einen ganzen Monat lang, nicht nur einen Tag.", kind: "tip", title: "Aus der Praxis" },
        { p: "Notieren Sie in VaraaAi Frisur, Scheitelseite und das Produkt, das der Kunde benutzt, in der [Kundenkartei](lesson:khach-hang). Verkauft der Salon Paste oder Pomade, verwalten Sie sie unter [Produkte und Bestellungen](lesson:san-pham-don-hang). Ein Schnitt mit Styling sollte in der [Leistungsliste](lesson:dich-vu) genug Zeit haben, damit die paar Minuten zum Zeigen Platz finden." },
      ],
    },
  ],
  faq: [
    {
      q: "Welche Männerfrisur passt zu einem runden Gesicht?",
      a: "Aus der Erfahrung im Handwerk gewinnt ein rundes Gesicht durch etwas Höhe oben. Ein Seitenscheitel mit etwas Volumen lässt das Gesicht länger wirken. Das ist eine Orientierung und keine Regel, und Haardichte und Stylinggewohnheiten des Kunden zählen genauso.",
    },
    {
      q: "Welche Männerfrisur passt zu einem langen Gesicht?",
      a: "Bei einem langen Gesicht das Haar oben nicht zu hoch stylen. Ein kurzer Pony auf der Stirn, wie beim Crop, lässt das Gesicht kürzer wirken.",
    },
    {
      q: "Was ist ein Seitenscheitel und ist er pflegeaufwendig?",
      a: "Der Seitenscheitel ist die klassische Frisur mit längerem Deckhaar, vorn am längsten, mit klarem Scheitel zur Seite gekämmt, die Seiten als Taper oder Fade. Er wirkt gepflegt und passt ins Büro, braucht aber jeden Morgen Föhn und etwas Stylingprodukt. Trocknet er an der Luft, fällt er vorn meist flach.",
    },
    {
      q: "Was ist ein French Crop und wem steht er?",
      a: "Ein French Crop hat kurzes, strukturiertes Deckhaar, das nach vorn geschoben wird, mit einem kurzen Pony auf der Stirn und meist Seiten als Fade. Er ist sehr pflegeleicht und passt deshalb zu Menschen mit wenig Zeit und zu Sportlern. Außerdem bedeckt er vorn lichter werdendes Haar gut.",
    },
    {
      q: "Was ist der Unterschied zwischen Pomade und matter Paste?",
      a: "Pomade gibt Glanz und eine ordentliche, feste Form und passt zum klassischen Seitenscheitel; Pomaden auf Wasserbasis lassen sich leichter auswaschen. Matte Paste oder Clay gibt Struktur ohne Glanz und passt zum Crop. Beides sparsam verwenden und vorher gleichmäßig zwischen den Handflächen verreiben.",
    },
    {
      q: "Welches Stylingprodukt lässt feines Männerhaar voller wirken?",
      a: "Für feines Haar eignet sich Meersalzspray vor dem Föhnen für Volumen, zusammen mit einem Produkt mit leichtem Halt. Schwere Pasten oder viel glänzende Pomade drücken feines Haar platt.",
    },
  ],
  related: ["cat-nam-tao-kieu", "cat-nam-fade-hieu-dung", "cat-nam-co-ban-hieu-dung", "say-tao-kieu-hieu-dung"],
};

export default article;

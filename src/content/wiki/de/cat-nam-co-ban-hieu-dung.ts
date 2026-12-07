import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-co-ban-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "herrenhaarschnitt-grundlagen",
  lesson: "cat-nam-co-ban-hieu-dung",
  category: "hair",
  title: "Herrenhaarschnitt Grundlagen: Aufsteckkamm-Größen, Scherenhaltung und 6 typische Fehler",
  metaTitle: "Herrenhaarschnitt Grundlagen: Aufsteckkamm, Schere, Fehler",
  metaDescription:
    "Grundlagen des Herrenhaarschnitts: Zonen des Kopfes, Aufsteckkamm-Größen, Hebel an der Maschine, Scherenhaltung, Schere über Kamm, Übergang, Konturen, Fehler.",
  keyword: "Herrenhaarschnitt Grundlagen",
  keywords: [
    "Aufsteckkamm Größen erklärt",
    "mit welchem Aufsteckkamm anfangen",
    "Friseurschere richtig halten",
    "Schere über Kamm Technik",
    "mit oder gegen die Wuchsrichtung scheren",
    "Fehler beim Herrenhaarschnitt",
    "wie oft zum Friseur Männer",
  ],
  excerpt: "Je kürzer ein Herrenschnitt, desto deutlicher zeigt sich jeder Fehler. Was einen Herrenhaarschnitt sauber und ausgewogen macht, erklärt, bevor die Haarschneidemaschine läuft.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-cat-toc-tu-van-kieu-toc-nam-cho-khach"),
    alt: "Ein Barbier in violetter Weste steht neben einem Kunden vor einem messinggerahmten Spiegel und hebt im Gespräch das Haar auf dessen Oberkopf an",
  },
  takeaways: [
    "Der Übergang von kurz zu lang liegt meist um zwei Orientierungspunkte herum: die **Scheitelbeinlinie** und das **Hinterhauptbein**.",
    "Die Zahl auf dem Aufsteckkamm sagt nur ungefähr, wie viel Länge bleibt, und sie unterscheidet sich je nach Marke. Beginnen Sie immer mit einem **längeren Aufsatz**.",
    "Gegen die Wuchsrichtung scheren, Aufsatz flach, langsam und mit überlappenden Bahnen. Fester Druck oder eine schräg gehaltene Maschine reißt Löcher.",
    "Die heikelste Stelle ist der Übergang von den Seiten zum Deckhaar: allmählich von kurz zu lang angleichen, bis beim Hochstreichen keine Kante mehr zu spüren ist.",
    "Ein Kurzhaarschnitt hält seine Form meist etwa **3–5 Wochen**. Sagen Sie das dem Kunden, damit der nächste Termin zur richtigen Zeit gebucht wird.",
  ],
  intro: [
    "Wer die Grundlagen beim Herrenhaarschnitt lernt, hält den kurzen Schnitt oft für den einfachen. Es ist umgekehrt: Weil das Haar kurz ist, sieht man jeden Fehler. Eine Delle, eine Kante, ungleiche Koteletten, und der Kunde bemerkt es sofort im Spiegel.",
    "Dieser Artikel folgt der Lektion „Men's haircut basics: understand them for a clean, balanced cut“ aus dem Friseurkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist; es ist die Theoriehälfte des Themas. Danach können Sie die Zonen eines Herrenschnitts benennen, verstehen die Größen der Aufsteckkämme, halten die Schere richtig und finden mithilfe des Spiegels Ihre eigenen Fehler. Die Arbeit am Stuhl beschreibt der Artikel [Männer Haare schneiden Schritt für Schritt](lesson:cat-nam-co-ban).",
  ],
  sections: [
    {
      id: "zonen-herrenschnitt",
      title: "Die Zonen eines Herrenhaarschnitts und zwei wichtige Orientierungspunkte",
      blocks: [
        { p: "Barbier und Kunde können nur über einen Schnitt sprechen, wenn beide jede Zone gleich nennen. Ein kurzer Herrenschnitt hat fünf Bereiche." },
        {
          table: {
            head: ["Bereich", "Wo er liegt"],
            rows: [
              ["Deckhaar", "Oben auf dem Kopf, meist am längsten gelassen"],
              ["Seiten", "Links und rechts über den Ohren"],
              ["Hinterkopf", "Der Bereich am Hinterhauptbein"],
              ["Nacken", "Ganz unten am Hinterkopf"],
              ["Konturen", "Rund um die Ohren, an den Koteletten und an der Nackenlinie"],
            ],
          },
        },
        { img: { src: img("kieu-toc-nam-ngan-co-dien-nhin-nghieng"), alt: "Ein Kunde im Profil nach dem Schnitt: kurze Seiten gehen weich in längeres, nach hinten gekämmtes Deckhaar über, das Ohr ist frei und rundum sauber konturiert", caption: "Von der Seite sehen Sie Deckhaar, Seiten, Koteletten und die Kontur um das Ohr, ohne Linie zwischen Seiten und Deckhaar." } },
        { p: "Neben den Namen gibt es zwei Orientierungspunkte, die in jeder Lektion zum Herrenschnitt vorkommen. Die **Scheitelbeinlinie** ist die breiteste Stelle des Kopfes auf jeder Seite. Das **Hinterhauptbein** ist die Stelle, die am Hinterkopf leicht hervorsteht. Um diese beiden herum liegt meist der Übergang von kurz zu lang. Ertasten Sie sie deshalb mit den Fingern am Kopf des Kunden, bevor Sie die Maschine einschalten." },
        { img: { src: img("kieu-toc-nam-ngan-nhin-tu-phia-sau-gay-tron"), alt: "Ein Männerkopf gerade von hinten gesehen: Nacken und Hinterkopf sind kurz geschnitten und werden nach oben allmählich länger, die Nackenlinie ist abgerundet", caption: "Von hinten: unten der Nacken, darüber der Hinterkopf. Vom Nacken bis um das Hinterhauptbein herum wird das Haar länger." } },
      ],
    },
    {
      id: "aufsteckkamm-groessen",
      title: "Aufsteckkamm-Größen erklärt: Zahlen, der Hebel und warum Sie lang beginnen",
      blocks: [
        { p: "Der Aufsteckkamm ist der Kunststoffaufsatz, der auf das Schneidblatt der Haarschneidemaschine gesteckt wird. Die Zahl darauf sagt ungefähr, wie viel Länge stehen bleibt: Je größer die Zahl, desto länger das Haar. Jede Marke ist aber etwas anders, und dieselbe Zahl kann etwas mehr oder weniger übrig lassen. Maßgeblich ist die Tabelle des Herstellers Ihrer Maschine." },
        { img: { src: img("cac-cu-tong-do-tu-ngan-den-dai"), alt: "Fünf schwarze Aufsteckkämme aus Kunststoff, vom kleinsten bis zum größten aufgereiht auf einer Marmorfläche, daneben eine Haarschneidemaschine und ein schwarzer Kamm", caption: "Aufsteckkämme von kurz nach lang. Je länger die Zähne, desto mehr Haar bleibt stehen." } },
        { p: "Viele Maschinen haben außerdem einen Hebel an der Seite. Schieben Sie ihn nach oben oder unten, verschiebt sich das Schneidblatt ein wenig, und mit demselben Aufsatz bleibt das Haar etwas länger oder kürzer. Barbiere nutzen ihn oft, um zwischen zwei benachbarten Aufsatzgrößen weich anzugleichen." },
        { p: "Die wichtigste Regel zu Aufsteckkämmen ist kurz: Beginnen Sie immer mit einem längeren Aufsatz. Nachschneiden geht jederzeit. Ist es einmal zu kurz, bleibt nur Warten, bis es nachwächst." },
        { note: "Im Zweifel einen Aufsatz eine Größe länger nehmen. Mit einem kürzeren noch einmal nachzugehen dauert eine Minute; zu kurz geschnitten muss der Kunde wochenlang warten.", kind: "tip", title: "Aus der Praxis" },
      ],
    },
    {
      id: "schere-und-maschine",
      title: "Friseurschere richtig halten und die Haarschneidemaschine führen",
      blocks: [
        { h3: "Die Schere: Nur ein Blatt bewegt sich" },
        { p: "Daumen in einen Ring, Ringfinger in den anderen, der kleine Finger liegt auf der Fingerstütze. Beim Schneiden bewegt sich nur das Daumenblatt, das andere bleibt ruhig. So bleibt die Linie gerade, und das Haar wird nicht verschoben." },
        { p: "Beim Kämmen nehmen viele Barbiere den Daumen aus dem Ring und halten die Schere in der Handfläche, damit Kamm und Schere sich nicht in die Quere kommen. Ob Sie schneiden oder kämmen: Richten Sie die Spitzen nie auf das Gesicht des Kunden." },
        { h3: "Die Maschine: gegen die Wuchsrichtung" },
        { p: "Gegen die Wuchsrichtung geschoren richtet sich das Haar auf, und das Schneidblatt schneidet gleichmäßiger. Halten Sie den Aufsatz flach am Kopf und bewegen Sie die Maschine langsam und gleichmäßig, jede Bahn überlappt die vorige etwas. Im Nacken und um Wirbel wächst das Haar in mehrere Richtungen; gehen Sie diese Stellen deshalb zusätzlich aus ein paar anderen Richtungen nach." },
        { note: "Drücken Sie die Maschine fest an den Kopf oder kippen Sie sie, sodass das Schneidblatt ins Haar sticht, wird die Stelle kürzer als der Rest: ein Loch, das deutlich sichtbar ist. Eine leichte Hand und ein flacher Aufsatz genügen.", kind: "warn", title: "Der typische Anfängerfehler mit der Maschine" },
      ],
    },
    {
      id: "schere-ueber-kamm",
      title: "Schere über Kamm und Maschine über Kamm: kurz in lang übergehen lassen",
      blocks: [
        { p: "Es gibt zwei Wege, kurzes in langes Haar übergehen zu lassen, und beide beruhen auf demselben Prinzip. Der Kamm liegt nah am Kopf, die Zähne leicht nach außen geneigt. Was durch die Zähne heraussteht, wird abgeschnitten. Der Winkel des Kamms entscheidet, ob das Haar länger oder kürzer bleibt." },
        {
          table: {
            head: ["Technik", "Wie", "Ergebnis"],
            rows: [
              ["Schere über Kamm", "Das Scherenblatt läuft parallel zum Kamm", "Ein weicher Übergang"],
              ["Maschine über Kamm", "Die Maschine fährt am Kamm entlang", "Schneller und gleichmäßiger"],
            ],
          },
        },
        { img: { src: img("tong-do-tren-luoc-noi-hai-ben-len-dinh"), alt: "Ein Barbier hebt mit einem schwarzen Kamm eine Haarlage des Kunden an, während seine andere Hand eine Maschine ohne Aufsatz am Kammrücken entlangführt", caption: "Maschine über Kamm: Der Kamm hebt das Haar an, die Maschine nimmt ab, was durch die Zähne kommt." } },
        { p: "Ob mit Schere oder Maschine, der Kamm bewegt sich immer nach oben, gleichmäßig, ohne lange an einer Stelle zu verharren. Bleiben Sie stehen, entsteht eine Stufe." },
        { h3: "Die Kante zwischen Seiten und Deckhaar" },
        { p: "Am häufigsten misslingt ein Herrenschnitt dort, wo die Seiten auf das Deckhaar treffen. Die Seiten werden mit der Maschine kurz geschoren, das Deckhaar bleibt lang, und dazwischen bleibt eine harte Kante. Von der Seite sieht das aus wie eine Treppenstufe." },
        { img: { src: img("loi-duong-go-cung-giua-hai-ben-va-dinh"), alt: "Ein Mann im Profil mit sehr kurzen Seiten, die an der Schläfe in einer scharfen waagerechten Linie enden, das lange Deckhaar hängt darüber wie ein Dach", caption: "Beispiel für den Fehler: Seiten und Deckhaar nicht angeglichen, eine harte waagerechte Linie bleibt." } },
        { p: "Die Lösung ist ein allmählicher Übergang von kurz zu lang, mit Schere über Kamm oder einem längeren Aufsatz im Bereich dazwischen. Arbeiten Sie so lange weiter, bis Sie mit der Hand nach oben streichen und keine Kante mehr spüren." },
      ],
    },
    {
      id: "symmetrie-konturen-fehler",
      title: "Symmetrie, Konturen und 6 typische Fehler beim Herrenhaarschnitt",
      blocks: [
        { p: "Professionell wirkt ein Herrenschnitt durch Ausgewogenheit und Konturen. Die Linie um die Ohren ist sauber und natürlich, nicht zu hoch geschnitten. Beide Koteletten sind gleich lang. Die Nackenlinie ist eckig oder rund, wie der Kunde es möchte." },
        { p: "Ungleiche Koteletten sind ein sehr häufiger Fehler, vor allem wenn der Kunde den Kopf neigt. Halten Sie den Kopf gerade, der Kunde schaut geradeaus in den Spiegel, und legen Sie dann je einen Finger an das untere Ende jeder Kotelette, um beide gleichzeitig zu vergleichen. Prüfen Sie danach nicht nur von einer Seite: im Spiegel, von der Seite und von hinten." },
        { img: { src: img("so-hai-ben-toc-mai-bang-hai-ngon-tay"), alt: "Ein Barbier steht hinter einem geradeaus blickenden Kunden und legt beide Zeigefinger auf gleicher Höhe links und rechts an das Gesicht, um die Koteletten zu vergleichen", caption: "Kopf gerade, Blick in den Spiegel, zwei Finger vergleichen beide Seiten gleichzeitig." } },
        {
          table: {
            head: ["Fehler", "Warum er entsteht", "So vermeiden Sie ihn"],
            rows: [
              ["Loch an den Seiten oder im Nacken", "Maschine fest angedrückt oder gekippt, das Schneidblatt sticht ein", "Aufsatz flach, leichte Hand, langsam führen"],
              ["Stufe im Übergang", "Der Kamm ist an einer Stelle stehen geblieben", "Kamm gleichmäßig nach oben weiterbewegen"],
              ["Harte Kante zwischen Seiten und Deckhaar", "Kein allmählicher Übergang von kurz zu lang", "Schere über Kamm oder ein längerer Aufsatz dazwischen, bis keine Kante bleibt"],
              ["Ungleiche Koteletten", "Der Kunde hat den Kopf geneigt, der Barbier hat nur von einer Seite geschaut", "Kopf gerade, Blick in den Spiegel, mit zwei Fingern vergleichen"],
              ["Kontur am Ohr zu hoch", "Die Linie ist über den natürlichen Haaransatz gerutscht", "Der natürlichen Linie um das Ohr folgen"],
              ["Haar steht ab, wirkt borstig", "Dichtes, kräftiges Haar zu kurz geschnitten oder am Wirbel zu kurz geschoren", "Etwas länger lassen oder Volumen herausnehmen; am Wirbel nicht kurz scheren"],
            ],
          },
        },
      ],
    },
    {
      id: "maschine-reinigen",
      title: "Die Haarschneidemaschine nach jedem Kunden reinigen, und wann Sie nicht schneiden",
      blocks: [
        { p: "Bürsten Sie nach jedem Kunden die Haare aus dem Schneidblatt, desinfizieren Sie Schneidblatt und Aufsteckkämme nach Herstellerangabe und ölen Sie das Schneidblatt dann. Ein geöltes Schneidblatt läuft leichter, bleibt kühler und ziept weniger. Auch Kämme und Scheren werden nach jedem Kunden gereinigt und desinfiziert. Rasierklingen sind für den Einmalgebrauch." },
        { img: { src: img("chai-sach-toc-trong-luoi-tong-do"), alt: "Zwei Hände in schwarzen Nitrilhandschuhen bürsten mit einem kleinen Pinsel abgeschnittene Haare aus dem Schneidblatt einer Maschine auf einer Steinablage, daneben Aufsteckkämme und eine Sprühflasche", caption: "Zuerst die Haare aus dem Schneidblatt bürsten, dann desinfizieren und ölen." } },
        { note: "Eine Kopfhaut mit Wunde, Entzündung oder Läusen bedeutet: kein Haarschnitt. Hygienevorschriften für Salons unterscheiden sich von Land zu Land; fragen Sie beim zuständigen Gesundheitsamt nach, was in Ihrem Bundesland oder Kanton gilt. Die Einzelheiten stehen in den Lektionen [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu) und [Wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam).", kind: "warn", title: "Bevor der Umhang angelegt wird" },
      ],
    },
    {
      id: "haar-lesen-ehrlich-sein",
      title: "Das Haar lesen und ehrlich mit dem Kunden sprechen",
      blocks: [
        { p: "Dieselbe Frisur ergibt auf zwei verschiedenen Köpfen zwei verschiedene Ergebnisse. Lesen Sie das Haar des Kunden vor dem Schneiden, wie im Artikel zur [Haarberatung](lesson:toc-tu-van-chia-vung-hieu-dung) beschrieben." },
        {
          ul: [
            "**Dichtes, kräftiges Haar.** Zu kurz geschnitten steht es senkrecht ab und wirkt borstig. Lassen Sie es etwas länger oder nehmen Sie Volumen heraus.",
            "**Dünnes Deckhaar.** Zu lang gelassen fällt es flach, teilt sich und zeigt noch mehr Kopfhaut. Ein kürzerer Schnitt wirkt oft voller.",
            "**Wirbel am Oberkopf und im Nacken.** Dort nicht zu kurz schneiden.",
          ],
        },
        { img: { src: img("xoay-toc-o-dinh-dau"), alt: "Nahaufnahme des Oberkopfs eines Mannes von hinten, das dunkelbraune Haar wächst in einer deutlichen Spirale von einem Punkt aus", caption: "Ein Wirbel am Oberkopf. Das Haar darum wächst in mehrere Richtungen und steht ab, wenn es zu kurz geschnitten wird." } },
        { p: "Haben Sie das Haar gelesen, seien Sie ehrlich, und zwar vor dem Schnitt, nicht danach. Will der Kunde den Oberkopf sehr kurz und sitzt dort ein kräftiger Wirbel, sagen Sie ihm, dass das Haar abstehen wird. Bringt er ein Foto von jemandem mit dichtem, kräftigem Haar mit und sein eigenes ist fein und dünn, sagen Sie klar, dass Sie die Form schneiden können, das Ergebnis aber nicht genau wie auf dem Foto aussehen wird. Wünscht er eine Frisur, die jeden Morgen Stylingprodukt braucht, und er benutzt nie welches, schlagen Sie eine pflegeleichtere vor." },
        { p: "Hilfreich ist auch der Hinweis, dass ein Kurzhaarschnitt seine Form meist etwa 3–5 Wochen hält. In VaraaAi können Sie Aufsatzgröße und Länge jedes Kunden in der [Kundenkartei](lesson:khach-hang) festhalten und ihn nach ein paar Wochen mit der [Treuekarte](lesson:the-khach-quen) oder einer Nachricht an den nächsten Termin erinnern, damit der Schnitt immer gepflegt aussieht." },
      ],
    },
  ],
  faq: [
    {
      q: "Was bedeuten die Zahlen auf dem Aufsteckkamm?",
      a: "Die Zahl auf dem Aufsatz sagt ungefähr, wie viel Länge nach dem Scheren bleibt: Je größer die Zahl, desto länger das Haar. Die tatsächliche Länge bei derselben Zahl unterscheidet sich zwischen den Marken, prüfen Sie deshalb die Tabelle Ihrer Maschine. Im Zweifel mit einem längeren Aufsatz beginnen.",
    },
    {
      q: "Mit welchem Aufsteckkamm sollten Anfänger beginnen?",
      a: "Mit einem Aufsatz, der länger ist als die gewünschte Länge. Mit einem kürzeren noch einmal nachzugehen dauert eine Minute, zu kurz geschnittenes Haar braucht Wochen, bis es nachgewachsen ist. Diese Regel gilt für jede Maschinenmarke.",
    },
    {
      q: "Schert man mit oder gegen die Wuchsrichtung?",
      a: "Gegen die Wuchsrichtung. So richtet sich das Haar auf, und das Schneidblatt schneidet gleichmäßiger. Halten Sie den Aufsatz flach am Kopf, führen Sie die Maschine langsam und lassen Sie die Bahnen etwas überlappen. Im Nacken und um Wirbel wächst das Haar in mehrere Richtungen, gehen Sie dort zusätzlich aus anderen Richtungen nach.",
    },
    {
      q: "Wie hält man eine Friseurschere richtig?",
      a: "Daumen in einen Ring, Ringfinger in den anderen, der kleine Finger liegt auf der Fingerstütze. Beim Schneiden bewegt sich nur das Daumenblatt, das andere bleibt ruhig; so bleibt die Linie gerade, und das Haar wird nicht weggeschoben. Richten Sie die Spitzen nie auf das Gesicht des Kunden.",
    },
    {
      q: "Warum ist beim Herrenschnitt eine Linie zwischen Seiten und Deckhaar zu sehen?",
      a: "Weil die Seiten mit der Maschine kurz geschoren und das Deckhaar lang gelassen wurde, ohne allmählichen Übergang dazwischen. Beheben Sie es mit Schere über Kamm oder einem längeren Aufsatz im mittleren Bereich, bis Sie beim Hochstreichen keine Kante mehr spüren.",
    },
    {
      q: "Wie oft sollten Männer mit Kurzhaarschnitt zum Friseur?",
      a: "Ein Kurzhaarschnitt hält seine Form meist etwa 3–5 Wochen. Der Barbier sollte das dem Kunden nach dem Schnitt sagen, damit der nächste Termin zur richtigen Zeit gebucht wird und die Frisur gepflegt bleibt.",
    },
  ],
  related: ["cat-nam-co-ban", "toc-tu-van-chia-vung-hieu-dung", "cat-nam-fade-hieu-dung", "ve-sinh-dung-cu"],
};

export default article;

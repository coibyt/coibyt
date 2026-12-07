import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-fade-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "fade-haarschnitt-low-mid-high-skin-fade",
  lesson: "cat-nam-fade-hieu-dung",
  category: "hair",
  title: "Fade Haarschnitt: Low, Mid und High Fade, Skin Fade und Taper verständlich erklärt",
  metaTitle: "Fade Haarschnitt: Low, Mid, High, Skin Fade und Taper",
  metaDescription:
    "Was ein Fade Haarschnitt ist, wo Low, Mid und High Fade beginnen, Skin Fade oder Taper, warum ein Fade Linien zeigt, Rasur bei empfindlicher Haut und Haltbarkeit.",
  keyword: "Fade Haarschnitt",
  keywords: [
    "Low Fade Mid Fade High Fade Unterschied",
    "was ist ein Skin Fade",
    "was ist ein Taper Haarschnitt",
    "Taper oder Fade",
    "wie oft Fade nachschneiden",
    "Fade hat Linien",
    "Fade bei flachem Hinterkopf",
  ],
  excerpt: "Ein Fade ist Haar, das von oben nach unten so gleichmäßig kürzer wird, dass es wie ein Farbverlauf wirkt. Die Höhen, Skin Fade, Taper und woher die Linien im Fade kommen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("kieu-toc-fade-trung-binh-sat-da-nhin-nghieng"),
    alt: "Ein Kunde im Profil mit Mid Fade: um Ohr und Nacken bis auf die Haut, nach oben allmählich dunkler in längeres, nach hinten gekämmtes Deckhaar übergehend",
  },
  takeaways: [
    "Ein Fade ist Haar, das **nach unten hin allmählich kürzer wird**. Der Übergang muss nahtlos sein, ohne Linien und ohne Stufen.",
    "Ein Low Fade beginnt knapp über dem Ohr, ein Mid Fade etwa auf Schläfenhöhe, ein High Fade an oder über der Scheitelbeinlinie. Das sind nur Richtwerte: Zeigen Sie die Stelle am Kopf des Kunden.",
    "Beim **Skin Fade** geht der unterste Bereich bis auf die Haut. Beim **Taper** wird nur der Haaransatz an Koteletten und Nacken verlaufend gekürzt.",
    "Eine Linie wird dort entfernt, wo sie ist, mit der Zwischenlänge; schieben Sie nicht den ganzen Fade höher als versprochen.",
    "Ein Fade sieht in der ersten ein bis zwei Wochen am besten aus. Viele Kunden kommen nach etwa 2–3 Wochen wieder.",
  ],
  intro: [
    "Was ist ein Fade-Haarschnitt, der Schnitt, nach dem Männer im Barbershop heute am häufigsten fragen? Es ist ein Schnitt, bei dem das Haar von oben nach unten allmählich kürzer wird: sehr kurz im Nacken und um die Ohren, manchmal bis auf die Haut, dann nach oben immer länger. Ein guter Fade wirkt weich, als würde die Haarfarbe von hell nach dunkel verlaufen. Eine einzige waagerechte Linie oder eine fleckige Stelle, und der Kunde sieht es sofort im Spiegel.",
    "Dieser Artikel folgt der Lektion „Fades: understand them for a smooth blend without lines“ aus dem Friseurkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist; es ist die Theoriehälfte des Themas. Danach können Sie die Fade-Höhen, Skin Fade und Taper unterscheiden, die Kopfform lesen, bevor Sie einen Schnitt wählen, und verstehen, woher Linien kommen. Die Arbeit mit der Maschine beschreibt der Artikel [Fade schneiden Schritt für Schritt](lesson:cat-nam-fade).",
  ],
  sections: [
    {
      id: "was-ist-ein-fade",
      title: "Was ein Fade ist und warum er wie ein Farbverlauf aussieht",
      blocks: [
        { p: "Bei einem Fade wird kein Haar gefärbt. Den Farbverlauf erzeugt die Länge. Kurzes Haar lässt mehr Kopfhaut durchscheinen und wirkt hell. Längeres Haar deckt mehr Kopfhaut ab und wirkt dunkler. Nimmt die Länge von unten nach oben gleichmäßig zu, sieht das Auge einen weichen Verlauf von hell nach dunkel." },
        { img: { src: img("skin-fade-nhin-tu-phia-sau-gay-sat-da"), alt: "Ein Männerkopf gerade von hinten: im Nacken scheint die Haut durch, nach oben wird das Haar in einem gleichmäßigen Verlauf ohne Linien dunkler", caption: "Von hinten: hell im Nacken, nach oben dunkler, ohne eine einzige waagerechte Linie." } },
        { p: "Das Ziel des Barbiers ist damit klar: Der Übergang muss nahtlos sein. Das Schwierige an einem Fade sind nicht schnelle Hände. Es ist das Verständnis, wie viele Längen Sie erzeugen und wo jede davon am Kopf des Kunden sitzt." },
      ],
    },
    {
      id: "low-mid-high-fade",
      title: "Low Fade, Mid Fade, High Fade: wo der Übergang beginnt",
      blocks: [
        { p: "Die drei üblichen Höhen unterscheiden sich darin, wo der Übergang beginnt." },
        {
          table: {
            head: ["Schnitt", "Wo der Übergang liegt", "Wie er wirkt"],
            rows: [
              ["Low Fade", "Beginnt knapp über dem Ohr und läuft bogenförmig zum Nacken", "An den Seiten bleibt das meiste Haar stehen. Dezent; passt fürs Büro und für den ersten Fade"],
              ["Mid Fade", "Etwa auf Schläfenhöhe, zwischen Ohr und Scheitelbeinlinie", "Markanter als ein Low Fade, weicher als ein High Fade"],
              ["High Fade", "Bis nahe an oder über die Scheitelbeinlinie, wo der Kopf am breitesten ist", "Seiten fast bis auf die Haut; auffällig und scharf"],
            ],
          },
        },
        { img: { src: img("fade-thap-bat-dau-ngay-tren-tai"), alt: "Ein Kunde mit kurzem Bart und welligem Haar im Profil: Der Übergang des Fades liegt tief, knapp über dem Ohr, an den Seiten bleibt viel Haar stehen", caption: "Low Fade: Der Übergang liegt knapp über dem Ohr, die Seiten behalten ihr Haar." } },
        { img: { src: img("fade-cao-hai-ben-gan-sat-da"), alt: "Ein junger Mann mit dichtem schwarzem Haar im Profil: die Seiten fast bis auf die Haut bis zur breitesten Stelle des Kopfes, das Deckhaar lang gelassen", caption: "High Fade: Die Seiten sind bis nahe an die Scheitelbeinlinie fast bis auf die Haut gekürzt." } },
        { note: "Jeder Barbershop benennt die Höhen etwas anders, die drei Punkte oben sind deshalb nur Richtwerte. Entscheidend ist, dass Barbier und Kunde im Spiegel auf dieselbe Stelle am Kopf zeigen. Einem Kunden, der zum ersten Mal einen Fade möchte, schlagen Sie lieber etwas tiefer vor: Beim nächsten Mal höher zu gehen ist leicht, ist er einmal hoch, muss das Haar erst nachwachsen.", kind: "tip", title: "Mit dem Finger vereinbaren, nicht mit dem Namen" },
      ],
    },
    {
      id: "skin-fade-und-taper",
      title: "Taper oder Fade: was ein Skin Fade und was ein Taper ist",
      blocks: [
        { p: "Die beiden Begriffe werden oft verwechselt, dabei ergeben sie sehr unterschiedliche Ergebnisse." },
        {
          table: {
            head: ["Schnitt", "Was er ist", "Für wen er passt"],
            rows: [
              ["Skin Fade", "Der unterste Bereich wird bis auf die Haut rasiert", "Kunden, die unten Haut sehen wollen und einen scharfen Look mögen"],
              ["Taper", "Nur der Haaransatz an Koteletten und Nacken wird verlaufend gekürzt; der Rest der Seiten behält sein Haar", "Kunden, die gepflegt aussehen wollen, ohne Haut zu zeigen"],
            ],
          },
        },
        { p: "Sagt ein Kunde, er möchte einen Fade, stellen Sie deshalb eine Rückfrage: Möchten Sie unten Haut sehen? Die Antwort zeigt, ob Sie einen Skin Fade schneiden, einen Fade, der bei der kürzesten Maschineneinstellung endet, oder nur einen Taper." },
      ],
    },
    {
      id: "kopfform-lesen",
      title: "Die Kopfform lesen, bevor Sie die Höhe wählen",
      blocks: [
        { p: "Ein Fade legt die Kopfform frei, lesen Sie den Kopf also vor dem Schneiden. Legen Sie die Hände auf und ertasten Sie sanft die **Scheitelbeinlinie**, die breiteste Stelle auf jeder Seite, und das **Hinterhauptbein**, die leicht hervorstehende Stelle am Hinterkopf. Beide Orientierungspunkte stellt der Artikel [Herrenhaarschnitt Grundlagen](lesson:cat-nam-co-ban-hieu-dung) vor." },
        { img: { src: img("tho-so-dang-dau-khach-truoc-khi-cat-fade"), alt: "Ein Barbier in violetter Weste steht hinter einem Kunden und legt die Hand an dessen Hinterkopf, um die Kopfform zu ertasten, davor ein messinggerahmter Spiegel", caption: "Die Kopfform vor dem Schneiden ertasten: Scheitelbeinlinie, Hinterhauptbein und flache Stellen finden." } },
        {
          ul: [
            "**Flacher Hinterkopf.** Sehr häufig. Wird der Fade zu hoch gezogen, zeigt sich die flache Stelle, und der Kopf wirkt eingedellt. Lassen Sie über dem Hinterhauptbein etwas Länge stehen, dann wirkt der Kopf runder.",
            "**Narben auf der Kopfhaut.** Ein Skin Fade legt sie frei. Fragen Sie den Kunden vorher; manchmal ist es besser, dort etwas mehr Länge zu lassen.",
            "**Wirbel am Oberkopf und im Nacken.** Das Haar um einen Wirbel liegt in mehrere Richtungen, und ein kurzer Fade, der hindurchläuft, wird leicht fleckig. Führen Sie die Maschine an diesen Stellen aus mehreren Richtungen.",
          ],
        },
      ],
    },
    {
      id: "warum-linien",
      title: "Warum ein Fade Linien zeigt: Hebel, Zwischengrößen und Linien entfernen",
      blocks: [
        { p: "Eine Linie entsteht, wenn zwei benachbarte Längen zu weit auseinanderliegen. Ein guter Fade entsteht aus vielen kleinen Schritten, nicht aus einem großen Sprung. Die Werkzeuge für diese kleinen Schritte sind der Hebel an der Haarschneidemaschine und Aufsteckkämme in Zwischengrößen." },
        { h3: "Hebel und Zwischengrößen" },
        { p: "Der Hebel sitzt seitlich an der Maschine. Öffnen Sie ihn, rückt das Schneidblatt zurück, und das Haar bleibt etwas länger. Schließen Sie ihn, rückt das Schneidblatt vor und schneidet kürzer. Die Richtung ist von Maschine zu Maschine verschieden, probieren Sie es an Ihrer eigenen aus. Mit dem Hebel erreichen Sie die Längen zwischen zwei Aufsatzgrößen. Viele Aufsatzsets enthalten außerdem halbe Größen für sehr kleine Schritte." },
        { img: { src: img("can-gat-tren-tong-do-cat-fade"), alt: "Ein Barbier hält eine Haarschneidemaschine ohne Aufsatz mit dem Schneidblatt nach oben, sein Daumen liegt auf dem Metallhebel an der Seite des Geräts", caption: "Der Hebel an der Seite: offen ist länger, geschlossen ist kürzer. Die Richtung hängt von der Maschine ab." } },
        { h3: "In Bahnen arbeiten und aus dem Handgelenk herausdrehen" },
        { p: "Üblich ist, mit einem Aufsatz in der gewählten Höhe rund um den Kopf eine Leitlinie zu setzen. Den Bereich darunter arbeiten Sie in Bahnen: Die unterste Bahn ist die kürzeste, jede Bahn darüber bekommt eine etwas größere Länge. An jedem Endpunkt ziehen Sie die Maschine nicht gerade ab. Drehen Sie das Handgelenk und führen Sie die Maschine in einem kleinen Bogen nach außen, wie beim Schöpfen mit einem Löffel, damit der Endpunkt ausläuft, statt eine Linie zu hinterlassen." },
        { img: { src: img("vach-giua-cac-dai-khi-cat-fade"), alt: "Die Seite eines Männerkopfs mitten im Fade, im kurzen Haar sind deutliche waagerechte Linien zwischen Bahnen unterschiedlicher Länge zu sehen", caption: "Zwischenstand: Zwischen den Bahnen sind noch Linien zu sehen. Jetzt entfernt die Zwischenlänge sie." } },
        { h3: "Eine Linie dort entfernen, wo sie ist" },
        { p: "Wie sorgfältig Sie auch arbeiten, zwischen zwei Bahnen bleibt oft eine schwache Linie. Um sie zu entfernen, nehmen Sie die Länge zwischen diesen beiden Bahnen, mit halb geöffnetem Hebel oder einem Aufsatz in Zwischengröße, gehen nur entlang der Linie und drehen dann heraus. Gehen Sie nicht über den ganzen Bereich." },
        { note: "Ein sehr häufiger Fehler: Aus Angst vor Linien geht man immer höher. Der Fade wandert nach oben, höher als dem Kunden versprochen. Halten Sie an und entfernen Sie die Linie dort, wo sie ist; schieben Sie sie nicht nach oben.", kind: "warn", title: "Der Linie nicht hinterherlaufen" },
        { h3: "Licht und Blickwinkel" },
        { p: "Unter Licht von oben zeigen sich Linien und Flecken sehr deutlich. Bei gedämpftem Licht kann ein Fade glatt wirken, und der Kunde sieht das Problem erst draußen in der Sonne. Prüfen Sie deshalb bei gutem Licht: Neigen Sie den Kopf des Kunden, schauen Sie von links, von rechts, gehen Sie in die Hocke auf Augenhöhe und sehen Sie sich den Hinterkopf an. Legen Sie zum Schluss auf jeder Seite einen Finger an, um zu vergleichen, ob der Fade gleich hoch sitzt, genau wie bei den Koteletten." },
      ],
    },
    {
      id: "bis-auf-die-haut",
      title: "Bis auf die Haut: Folienrasierer, Rasiermesser und empfindliche Haut",
      blocks: [
        { p: "Beim Skin Fade wird der unterste Bereich meist mit einem Folienrasierer oder einem Rasiermesser bearbeitet. Der Folienrasierer ist schonender für die Haut. Ein Rasiermesser wird nur mit Einwegklingen benutzt, eine frische Klinge für jeden Kunden." },
        { p: "Empfindliche Haut bekommt nach der Rasur leicht rote Pickel oder Flecken. Spannen Sie bei diesen Kunden die Haut leicht, rasieren Sie mit der Wuchsrichtung und gehen Sie nicht mehrmals über dieselbe Stelle. Neigt ein Kunde zu Hautreizungen, hören Sie bei der kürzesten Maschineneinstellung auf und rasieren nicht." },
        { note: "Eine Kopfhaut mit Wunde, Entzündung oder Pusteln bedeutet: keine Rasur. Maschinen, Aufsätze, Kämme und Rasierer werden nach jedem Kunden nach Herstellerangabe gereinigt und desinfiziert. Die Vorschriften unterscheiden sich von Land zu Land; was für Sie gilt, erfahren Sie beim zuständigen Gesundheitsamt. Siehe auch [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu) und [Wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam).", kind: "warn", title: "Sicher bis auf die Haut" },
      ],
    },
    {
      id: "wie-lange-haelt-ein-fade",
      title: "Wie lange ein Fade hält und wie Sie Kunden neu buchen",
      blocks: [
        { p: "Sagen Sie dem Kunden gleich, dass ein Fade in der ersten ein bis zwei Wochen am besten aussieht. Haar wächst etwa einen Zentimeter im Monat, der hautnahe Teil wächst also schnell heraus. Viele Kunden halten ihren Fade, indem sie nach etwa 2–3 Wochen wiederkommen. Das ist eine verbreitete Gewohnheit, keine Regel, und hängt davon ab, wie scharf der Kunde ihn mag." },
        { p: "Notieren Sie nach jedem Schnitt, ob der Fade hoch oder tief war, welche Aufsätze Sie benutzt haben und wie der Hebel stand. In VaraaAi stehen diese Notizen in der [Kundenkartei](lesson:khach-hang), damit beim nächsten Mal jeder im Team genau denselben Schnitt machen kann. Schlagen Sie beim Bezahlen vor, den nächsten Termin gleich in den [Terminkalender](lesson:lich-hen) einzutragen, oder nutzen Sie die [Treuekarte](lesson:the-khach-quen) für Stammkunden." },
      ],
    },
  ],
  faq: [
    {
      q: "Was ist ein Fade Haarschnitt?",
      a: "Ein Fade ist ein Schnitt, bei dem das Haar von oben nach unten allmählich kürzer wird: sehr kurz im Nacken und um die Ohren, manchmal bis auf die Haut, nach oben hin länger. Kurzes Haar lässt Kopfhaut durchscheinen und wirkt hell, längeres Haar dunkler, deshalb sieht das Auge einen weichen Farbverlauf. Ein richtiger Fade hat keine Linien und keine Stufen.",
    },
    {
      q: "Was ist der Unterschied zwischen Low, Mid und High Fade?",
      a: "Wo der Übergang beginnt. Ein Low Fade beginnt knapp über dem Ohr und läuft bogenförmig zum Nacken. Ein Mid Fade liegt etwa auf Schläfenhöhe. Ein High Fade geht bis nahe an oder über die Scheitelbeinlinie, die Seiten fast bis auf die Haut. Barbershops benennen die Höhen etwas unterschiedlich, deshalb sollten Barbier und Kunde auf die Stelle am Kopf zeigen.",
    },
    {
      q: "Was ist der Unterschied zwischen Taper und Fade?",
      a: "Ein Taper ist weicher als ein Fade. Beim Taper wird nur der Haaransatz an Koteletten und Nacken verlaufend gekürzt, der Rest der Seiten behält sein Haar. Er passt zu Kunden, die gepflegt aussehen wollen, ohne Haut zu zeigen.",
    },
    {
      q: "Was ist ein Skin Fade?",
      a: "Ein Skin Fade ist ein Fade, dessen unterster Bereich bis auf die Haut rasiert wird, meist mit einem Folienrasierer oder einem Rasiermesser mit Einwegklinge. Kunden mit empfindlicher Haut, die nach der Rasur zu Reizungen neigen, hören besser bei der kürzesten Maschineneinstellung auf.",
    },
    {
      q: "Welcher Fade passt für das erste Mal?",
      a: "Beginnen Sie mit einem Low Fade oder etwas tiefer als der Schnitt, den Sie im Kopf haben. Ein Low Fade ist dezent, weil an den Seiten das meiste Haar stehen bleibt. Beim nächsten Mal höher zu gehen ist leicht, ist er einmal hoch geschnitten, muss das Haar erst nachwachsen.",
    },
    {
      q: "Wie oft sollte man einen Fade nachschneiden lassen?",
      a: "Ein Fade sieht in der ersten ein bis zwei Wochen am besten aus, danach wächst der hautnahe Teil heraus, denn Haar wächst etwa einen Zentimeter im Monat. Viele Kunden kommen nach etwa 2–3 Wochen wieder, damit der Fade scharf bleibt. Das ist eine verbreitete Gewohnheit, keine Regel.",
    },
  ],
  related: ["cat-nam-fade", "cat-nam-co-ban-hieu-dung", "cat-nam-tao-kieu-hieu-dung", "toc-tu-van-chia-vung-hieu-dung"],
};

export default article;

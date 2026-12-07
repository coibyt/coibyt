import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cat-nam-co-ban/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "maenner-haare-schneiden-anleitung",
  lesson: "cat-nam-co-ban",
  category: "hair",
  title: "Männer Haare schneiden: Anleitung in 12 Schritten von den Seiten mit der Maschine bis zu sauberen Konturen",
  metaTitle: "Männer Haare schneiden: Anleitung in 12 Schritten",
  metaDescription:
    "Männer Haare schneiden Schritt für Schritt: Nackenpapier, Beratung, Seiten und Nacken mit Aufsteckkamm, Schere über Kamm, Leitsträhne oben, Konturen und Nacken.",
  keyword: "Männer Haare schneiden",
  keywords: [
    "Herrenhaarschnitt Schritt für Schritt",
    "Männer Haare schneiden mit Maschine",
    "Männer Haare schneiden mit Schere",
    "klassischer Kurzhaarschnitt Herren",
    "Herrenhaare nass oder trocken schneiden",
    "Koteletten und Nackenkontur schneiden",
    "Männer Haare schneiden zu Hause",
  ],
  excerpt: "Ein klassischer kurzer Herrenschnitt in der richtigen Reihenfolge: Seiten und Hinterkopf mit der Maschine, Übergang mit Schere über Kamm, Deckhaar nach Leitsträhne, zum Schluss die Konturen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-cat-toc-nam-trong-tiem-barber-sang-trong"),
    alt: "Ein Barbier in violetter Weste hält einen Kamm hinter einem Kunden im schwarzen Umhang, in einem dunkel holzgetäfelten Barbershop mit messinggerahmten Spiegeln",
  },
  takeaways: [
    "Vier Dinge vor dem Schnitt vereinbaren: wie kurz die Seiten, wie viel oben bleibt, eckiger oder runder Nacken und wo die Koteletten enden.",
    "Mit dem vereinbarten **oder einem längeren Aufsteckkamm** scheren, flach aufgesetzt, gegen die Wuchsrichtung nach oben, an der Scheitelbeinlinie das Handgelenk nach außen drehen.",
    "Die erste Partie vorn am Deckhaar ist die **Leitsträhne**: Jede weitere Partie nimmt etwas von der vorigen mit und behält denselben Abhebewinkel.",
    "Am untersten Rand kürzer gehen oder ohne Aufsatz scheren nur, wenn der Kunde vorher zugestimmt hat.",
    "Bevor der Kunde geht: Aufsatzgröße, Längen und Nackenform in der Kartei notieren und den nächsten Termin in etwa 3–5 Wochen buchen.",
  ],
  intro: [
    "Wer lernt, Männern die Haare zu schneiden, beginnt mit dem Schnitt, den jeder Barbier im Schlaf beherrschen muss: dem klassischen Kurzhaarschnitt mit kurzen Seiten und kurzem Hinterkopf, die weich in längeres Deckhaar übergehen, und sauberen Konturen. Dafür braucht es kein besonderes Werkzeug. Es braucht die richtige Reihenfolge und eine Hand, die sich Zeit lässt.",
    "Dieser Artikel folgt dem Ablauf der Lektion „Men's haircut basics: step-by-step practice“ aus dem Friseurkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist, vom Anlegen des Nackenpapiers bis zum Fegen unter dem Stuhl. Wenn Sie ihm folgen, können Sie einen kompletten kurzen Herrenschnitt schneiden und ihn prüfen, bevor der Kunde aufsteht. Die Gründe hinter jedem Handgriff erklärt der Theorieartikel [Herrenhaarschnitt Grundlagen](lesson:cat-nam-co-ban-hieu-dung).",
  ],
  sections: [
    {
      id: "mit-dem-kunden-vereinbaren",
      title: "Der klassische kurze Herrenschnitt und vier Dinge, die Sie vereinbaren",
      blocks: [
        { p: "Bevor die Maschine läuft, müssen Sie beide denselben Schnitt vor Augen haben. Für den klassischen Kurzhaarschnitt genügen vier Fragen, wie im Artikel [Haare abteilen zum Schneiden](lesson:toc-tu-van-chia-vung) beschrieben." },
        {
          table: {
            head: ["Fragen Sie den Kunden", "Vereinbaren Sie es mit"],
            rows: [
              ["Wie kurz die Seiten", "Einer bestimmten Aufsatzgröße"],
              ["Wie viel oben bleibt", "Ihren Fingern: „etwa so viel“"],
              ["Eckiger oder runder Nacken", "Dem einen oder dem anderen, klar ausgesprochen"],
              ["Wo die Koteletten enden", "Zeigen Sie die Stelle im Gesicht des Kunden"],
            ],
          },
        },
        { p: "Fragen Sie auch, wie der letzte Schnitt gemacht wurde und ob dem Kunden etwas nicht gefallen hat. Was ihm nicht gefallen hat, sagt oft mehr als das, was ihm gefiel. Kämmen Sie das Haar während des Gesprächs in mehrere Richtungen, um Wirbel zu finden, und sehen Sie sich die Kopfhaut an." },
        { note: "Die Zahlen auf Aufsteckkämmen unterscheiden sich je nach Maschinenmarke. Nennt ein neuer Kunde eine Zahl, die er von einem anderen Barbier kennt, beginnen Sie mit einem längeren Aufsatz und arbeiten sich nach unten vor.", kind: "tip", title: "Aus der Praxis" },
      ],
    },
    {
      id: "nass-oder-trocken",
      title: "Herrenhaare nass oder trocken schneiden",
      blocks: [
        { p: "In der Lektion wird das Haar vor dem Schneiden mit feinem Sprühnebel gleichmäßig angefeuchtet. Viele Barbiere scheren dagegen sauberes, trockenes Haar mit der Maschine und feuchten es erst für die Scherenarbeit oben an. Beides ist in Ordnung, solange das Haar sauber, glatt gekämmt und frei von Knoten ist." },
        { p: "Vermeiden sollten Sie tropfnasses Haar. Kämmen Sie beim Sprühen in die natürliche Fallrichtung und hören Sie auf, sobald das Haar gleichmäßig feucht ist." },
      ],
    },
    {
      id: "vier-kontrollen",
      title: "Vier Kontrollen während eines Herrenhaarschnitts",
      blocks: [
        { p: "Anfänger schneiden oft durch und schauen erst am Ende, wenn Korrekturen schwer sind. Ein erfahrener Barbier hält nach jedem Abschnitt kurz an und prüft, und jede Kontrolle dauert nur ein paar Sekunden." },
        {
          ol: [
            "**Nach dem Scheren mit der Maschine.** Kämmen Sie das Haar nach unten und gehen Sie aus einer anderen Richtung noch einmal darüber, damit Haare, die beim ersten Mal flach lagen, nicht stehen bleiben.",
            "**Nach dem Deckhaar.** Mit Partien quer über den Kopf von Seite zu Seite gegenkontrollieren und jedes abstehende Stück nachschneiden.",
            "**Nach dem Angleichen von Deckhaar und Seiten.** Mit der Hand von unten nach oben streichen und im Profil schauen. Erst zu den Konturen übergehen, wenn keine Stufe mehr bleibt.",
            "**Nach den Konturen.** Kopf gerade, Blick in den Spiegel, mit zwei Fingern die Koteletten vergleichen. Dann den Handspiegel halten, damit der Kunde den Nacken sieht.",
          ],
        },
        { p: "Halten Sie auch in der Mitte des Deckhaars einmal an, schauen Sie in den Spiegel und fragen Sie den Kunden, ob die Länge passt. Solange das Haar noch lang ist, lässt sich alles noch ändern." },
      ],
    },
    {
      id: "nacken-eckig-oder-rund",
      title: "Nackenkontur eckig oder rund, und wann der Aufsatz unten ab darf",
      blocks: [
        { p: "Ein eckiger Nacken ist nicht richtiger als ein runder und umgekehrt. Sie machen genau das, was in der Beratung vereinbart wurde. Für die Kontur neigt der Kunde den Kopf leicht nach vorn; Sie säubern die Kante entlang des Haaransatzes und schieben die Nackenlinie nicht zu weit nach oben." },
        { img: { src: img("vien-gay-toc-nam-bang-tong-do-vien"), alt: "Ein Barbier hinter einem Kunden hält dessen leicht gesenkten Kopf mit einer Hand und säubert mit einem kleinen schwarzen Trimmer in der anderen die Nackenlinie", caption: "Der Kunde neigt den Kopf etwas nach vorn, die freie Hand des Barbiers hält ihn ruhig für die Nackenkontur." } },
        { p: "Am untersten Rand von Seiten und Nacken ist die Versuchung groß, für ein saubereres Bild kürzer zu gehen. Nehmen Sie entlang dieses Randes nur dann einen kürzeren oder gar keinen Aufsatz, wenn der Kunde vorher zugestimmt hat. Ohne diese Zustimmung lassen Sie es, denn kurz geschnittenes Haar wird nicht wieder lang." },
      ],
    },
    {
      id: "hygiene-und-sicherheit",
      title: "Werkzeughygiene und wann Sie nicht schneiden",
      blocks: [
        { p: "Haarschneidemaschine, Aufsteckkämme, Kämme und Scheren werden nach jedem Kunden gereinigt und desinfiziert, nach der Gebrauchsanweisung Ihres Desinfektionsmittels. Nackenpapier und Rasierklingen sind für den Einmalgebrauch. Das Schneidblatt wird nach dem Desinfizieren geölt, damit es beim nächsten Kunden leicht läuft." },
        { note: "Eine Kopfhaut mit Wunde, Entzündung oder Läusen bedeutet: kein Haarschnitt. Hygienevorschriften für Friseursalons unterscheiden sich von Land zu Land; was für Sie gilt, erfahren Sie beim zuständigen Gesundheitsamt. Siehe auch [Instrumente nach jedem Kunden aufbereiten](lesson:ve-sinh-dung-cu) und [Wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam).", kind: "warn", title: "Sicherheit" },
      ],
    },
    {
      id: "kundenkartei",
      title: "Festhalten, damit der Kunde nächstes Mal nur „wie letztes Mal“ sagt",
      blocks: [
        { p: "Ein zufriedener Kunde kommt meist für genau denselben Schnitt wieder. Deshalb lohnt es sich, drei Angaben des heutigen Schnitts festzuhalten: welcher Aufsatz an den Seiten, wie lang oben, eckiger oder runder Nacken. In VaraaAi notieren Sie sie in der [Kundenkartei](lesson:khach-hang). Beim nächsten Mal kann jede Kollegin im Salon den Schnitt genauso wiederholen." },
        { p: "Ein Kurzhaarschnitt hält seine Form etwa 3–5 Wochen. Buchen Sie den nächsten Termin also, solange der Kunde noch auf dem Stuhl sitzt. Sie können ihn direkt in den [Terminkalender](lesson:lich-hen) des Salons eintragen oder mit der [Treuekarte](lesson:the-khach-quen) dem Kunden einen Grund geben, regelmäßig wiederzukommen." },
      ],
    },
  ],
  howTo: {
    title: "Männer Haare schneiden: die Schritte der Reihe nach",
    id: "herrenschnitt-schritte",
    after: "mit-dem-kunden-vereinbaren",
    lead: "Die zwölf Schritte folgen der Reihenfolge des Lektionsvideos: zuerst die Maschine, dann die Schere, zuletzt die Konturen.",
    supplies: [
      "Haarschneidemaschine und Aufsteckkämme, gereinigt und desinfiziert",
      "Trimmer für die Konturen",
      "Haarschneidekamm und Schere, gereinigt und desinfiziert",
      "Sprühflasche mit feinem Sprühnebel",
      "Nackenpapier für den Einmalgebrauch und Umhang",
      "Nackenpinsel und Handspiegel",
      "Etwas Stylingprodukt",
    ],
    steps: [
      {
        name: "Hände waschen und Nackenpapier anlegen",
        text: "Waschen Sie sich die Hände und prüfen Sie, ob Maschine, Aufsätze, Kämme und Scheren seit dem letzten Kunden gereinigt und desinfiziert wurden. Legen Sie dem Kunden ein Nackenpapier um den Hals und schließen Sie erst dann den Umhang darüber. So berührt der Umhang die Haut keines Kunden direkt.",
        image: { src: img("quan-giay-co-truoc-khi-cat-toc-nam"), alt: "Ein Barbier legt einem seitlich sitzenden Kunden einen weißen Papierstreifen um den Hals, der schwarze Umhang liegt bereits über den Schultern" },
      },
      {
        name: "Beraten und Längen vereinbaren",
        text: "Stellen Sie die vier Fragen: Seiten, Deckhaar, Nackenform und Koteletten. Halten Sie die Seiten mit einer Aufsatzgröße fest und das Deckhaar mit Ihren Fingern. Kämmen Sie das Haar in mehrere Richtungen, um Wirbel zu finden, und sehen Sie sich die Kopfhaut an, bevor Sie beginnen.",
      },
      {
        name: "Das Haar anfeuchten",
        text: "Sprühen Sie gleichmäßig und kämmen Sie dabei in die natürliche Fallrichtung. Gleichmäßig feucht genügt, tropfen darf es nie. Scheren Sie lieber sauberes, trockenes Haar, verschieben Sie diesen Schritt auf kurz vor die Scherenarbeit.",
      },
      {
        name: "Die Seiten mit Aufsteckkamm scheren",
        text: "Stecken Sie den vereinbarten oder einen etwas längeren Aufsatz auf. Setzen Sie ihn am Haaransatz flach auf und fahren Sie gegen die Wuchsrichtung nach oben, langsam und gleichmäßig, jede Bahn etwas überlappend. An der Scheitelbeinlinie lassen Sie nach und drehen das Handgelenk nach außen. Am Ohr klappen Sie es mit einem Finger sanft herunter, damit es nicht im Weg ist, und drücken die Maschine nie fest an den Kopf.",
        image: { src: img("di-tong-do-co-cu-nguoc-chieu-toc-moc"), alt: "Ein Barbier fährt mit einer Haarschneidemaschine mit schwarzem Aufsteckkamm seitlich am Kopf des Kunden nach oben, die andere Hand liegt oben und hält das Haar", caption: "Aufsatz flach, Maschine nach oben. Die freie Hand hält das Deckhaar aus dem Weg der Maschine." },
      },
      {
        name: "Den Hinterkopf vom Nacken bis zum Hinterhauptbein scheren",
        text: "Der Hinterkopf geht wie die Seiten: am Haaransatz im Nacken beginnen, bis zum Hinterhauptbein hocharbeiten und das Handgelenk nach außen drehen. Nach einer Bahn das Haar nach unten kämmen und aus einer anderen Richtung noch einmal darübergehen, damit kein Haar stehen bleibt. Nur wenn Sie mit dem Kunden einen kürzeren unteren Rand vereinbart haben, wechseln Sie jetzt auf einen kürzeren Aufsatz oder nehmen ihn ab, und zwar nur an diesem unteren Rand.",
        image: { src: img("di-tong-do-tu-gay-len-xuong-cham"), alt: "Von hinten gesehen: Ein Barbier fährt mit Maschine und Aufsteckkamm den Hinterkopf des Kunden hinauf, die andere Hand liegt leicht an dessen Nacken" },
      },
      {
        name: "Mit Schere über Kamm nach oben angleichen",
        text: "Setzen Sie den Kamm dort nah am Kopf an, wo die Maschine aufgehört hat, die Zähne leicht nach außen geneigt. Schneiden Sie das Haar, das durch den Kamm kommt, mit dem Scherenblatt parallel zum Kamm. Führen Sie den Kamm allmählich nach oben und neigen Sie ihn weiter nach außen, damit das Haar nach oben hin länger wird. Arbeiten Sie rund um die Seiten und dann den Hinterkopf, und bleiben Sie nie lange an einer Stelle stehen, sonst entsteht eine Stufe.",
        image: { src: img("keo-tren-luoc-noi-toc-hai-ben"), alt: "Ein Barbier stützt mit einem schwarzen Kamm eine Haarlage des Kunden und schneidet mit der Schere das Haar, das über den Kammrücken hinausragt", caption: "Das Scherenblatt läuft parallel zum Kamm und schneidet nur, was durch die Zähne kommt." },
      },
      {
        name: "Die Leitsträhne im Deckhaar schneiden",
        text: "Teilen Sie das Deckhaar von den beiden vorderen Stirnecken nach hinten bis zum Oberkopf ab. Nehmen Sie vorn eine dünne Partie, heben Sie sie im rechten Winkel zur Kopfhaut senkrecht an, halten Sie sie zwischen Zeige- und Mittelfinger und schneiden Sie sie auf die vereinbarte Länge. Das ist Ihre Leitsträhne. Jede Partie dahinter nimmt etwas Haar der vorigen mit, im selben Abhebewinkel, bis zum Oberkopf. Am Wirbel lassen Sie etwas mehr Länge und arbeiten mit wenig Zug, damit das Haar nicht absteht.",
        image: { src: img("cat-duong-chuan-phan-dinh-toc-nam"), alt: "Ein Barbier hält eine senkrecht angehobene Partie aus dem Deckhaar des Kunden zwischen Zeige- und Mittelfinger und schneidet mit der Schere über den Fingern", caption: "Die Partie wird im rechten Winkel zur Kopfhaut angehoben und über den Fingern geschnitten." },
      },
      {
        name: "Das Deckhaar gegenkontrollieren",
        text: "Sie haben gerade von vorn nach hinten geschnitten. Kämmen Sie das Haar jetzt in waagerechten Partien von einer Seite zur anderen hoch, halten Sie jede zwischen den Fingern und prüfen Sie, ob die Länge gleichmäßig ist. Jedes abstehende Stück schneiden Sie passend nach.",
        image: { src: img("kiem-tra-cheo-phan-dinh-toc-nam"), alt: "Ein Barbier hebt mit einem Kamm eine Partie aus dem Deckhaar des Kunden hoch und hält sie zwischen den Fingern, um die Länge zu prüfen" },
      },
      {
        name: "Deckhaar und Seiten angleichen",
        text: "An der Ecke, wo Seiten und Deckhaar aufeinandertreffen, bleibt oft noch eine leichte Kante. Arbeiten Sie mit Schere über Kamm oder schneiden Sie das Haar an der Ecke nach außen heraus, bis Sie mit der Hand von unten nach oben streichen und keine Stufe mehr spüren. Prüfen Sie beide Seiten im Profil im Spiegel.",
      },
      {
        name: "Konturen an Ohren, Koteletten und Nacken schneiden",
        text: "Klappen Sie das Ohr sanft herunter und folgen Sie mit dem Trimmer einer natürlichen Rundung entlang des Haaransatzes, ohne zu hoch zu schneiden. Schneiden Sie beide Koteletten auf dieselbe Länge: Der Kunde sitzt aufrecht und schaut in den Spiegel, Sie legen je einen Finger an das untere Ende und vergleichen. Zum Schluss den Nacken eckig oder rund wie vereinbart, mit leicht nach vorn geneigtem Kopf.",
        image: { src: img("vien-toc-quanh-tai-bang-tong-do-vien"), alt: "Ein Barbier klappt mit einem Finger das Ohr des Kunden herunter und säubert mit einem kleinen Trimmer in der anderen Hand den Haaransatz daneben" },
      },
      {
        name: "Abpinseln, stylen und den Handspiegel zeigen",
        text: "Pinseln Sie lose Haare mit dem Nackenpinsel von Hals und Ohren, nehmen Sie den Umhang ab und werfen Sie das Nackenpapier weg. Arbeiten Sie etwas Stylingprodukt so ein, wie der Kunde es zu Hause machen wird, und zeigen Sie ihm, wie es geht. Halten Sie den Handspiegel hinter ihn, damit er Nacken und Seiten sieht. Möchte er etwas geändert haben, machen Sie es sofort, statt dass er erst zu Hause merkt, dass er nicht zufrieden ist.",
        image: { src: img("cho-khach-xem-gay-bang-guong-tay"), alt: "Ein Barbier hält einen runden messinggerahmten Handspiegel hinter den Kopf des Kunden, damit dieser den frisch geschnittenen Nacken sehen kann" },
      },
      {
        name: "Notieren, neu buchen und aufräumen",
        text: "Notieren Sie in der Kundenkartei, welcher Aufsatz an den Seiten, wie lang oben und ob eckiger oder runder Nacken, und buchen Sie den nächsten Termin, meist in 3–5 Wochen. Ist der Kunde gegangen, bürsten Sie die Haare aus dem Schneidblatt, desinfizieren Schneidblatt, Aufsätze, Kämme und Scheren nach Herstellerangabe, ölen das Schneidblatt und fegen die Haare unter dem Stuhl zusammen.",
      },
    ],
  },
  faq: [
    {
      q: "Welche Schritte hat ein einfacher Herrenhaarschnitt?",
      a: "Vorbereitung und Nackenpapier, Beratung, Anfeuchten, Seiten und Hinterkopf mit Maschine und Aufsteckkamm, Angleichen nach oben mit Schere über Kamm, Deckhaar nach Leitsträhne, Gegenkontrolle, Übergang von Deckhaar zu Seiten, Konturen an Ohren, Koteletten und Nacken, dann Abpinseln, Stylen und der Blick in den Handspiegel.",
    },
    {
      q: "Schneidet man zuerst die Seiten oder das Deckhaar?",
      a: "Im Ablauf der Lektion kommen zuerst Seiten und Hinterkopf mit Maschine und Aufsatz, danach werden sie mit Schere über Kamm nach oben angeglichen. Das Deckhaar wird anschließend mit der Schere geschnitten, nach einer Leitsträhne vorn. Der Übergang zu den Seiten und die Konturen kommen zuletzt.",
    },
    {
      q: "Was ist die Leitsträhne beim Schneiden des Deckhaars?",
      a: "Die erste dünne Partie vorn im Deckhaar, im rechten Winkel zur Kopfhaut angehoben und auf die vereinbarte Länge geschnitten. Jede Partie dahinter nimmt etwas von der vorigen mit und wird passend geschnitten, sodass das Deckhaar von vorn bis zum Oberkopf gleichmäßig bleibt.",
    },
    {
      q: "Wann darf der Aufsteckkamm am unteren Rand ab?",
      a: "Nur wenn Sie es vorher mit dem Kunden vereinbart haben. Kurz geschnittenes Haar wird nicht wieder lang, deshalb braucht jede Änderung der Länge seine Zustimmung. Haben Sie nicht gefragt, bleiben Sie beim vereinbarten Aufsatz.",
    },
    {
      q: "Herrenhaare nass oder trocken schneiden?",
      a: "Beides geht. In der Lektion wird das Haar vor dem Schneiden mit feinem Sprühnebel gleichmäßig angefeuchtet, viele Barbiere scheren dagegen sauberes, trockenes Haar und feuchten es nur für die Scherenarbeit an. In jedem Fall muss das Haar sauber, glatt gekämmt, ohne Knoten und nie tropfnass sein.",
    },
    {
      q: "Kann ich mit diesen Schritten Männern zu Hause die Haare schneiden?",
      a: "Die Reihenfolge der Schritte bleibt dieselbe. Einsteiger beginnen mit einem Aufsatz, der länger ist als die gewünschte Länge, halten ihn flach, drücken die Maschine nie fest an und nehmen den Aufsatz am unteren Rand nicht ab. Eine Kopfhaut mit Wunde, Entzündung oder Läusen bedeutet: kein Haarschnitt.",
    },
  ],
  related: ["cat-nam-co-ban-hieu-dung", "toc-tu-van-chia-vung", "cat-nam-fade", "cat-nam-tao-kieu"],
};

export default article;

import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cham-soc-mong-co-ban/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "manikuere-anleitung-pedikuere-schritte",
  lesson: "cham-soc-mong-co-ban",
  category: "nail",
  title: "Maniküre Anleitung mit Pediküre: 14 Schritte mit normalem Nagellack, von der Beratung bis zur Fußwanne",
  metaTitle: "Maniküre Anleitung mit Pediküre: 14 Schritte",
  metaDescription:
    "Maniküre und Pediküre Schritt für Schritt mit Nagellack: alten Lack entfernen, formen, Nagelhaut, Base und zwei Farbschichten, Fußbad, Fußnägel, Hygiene.",
  keyword: "Maniküre Anleitung",
  keywords: ["Pediküre Anleitung", "Maniküre Schritt für Schritt", "Nagellack richtig entfernen", "Nagelhaut zurückschieben", "Nagellack auftragen ohne Streifen", "Fußnägel gerade schneiden", "Fußbad Pediküre wie lange"],
  excerpt: "Erst eine Maniküre, dann eine Pediküre mit normalem Nagellack, Schritt für Schritt: Lack entfernen, feilen, Nagelhautpflege, lackieren, Fußbad, gerade schneiden, Hornhaut glätten und Hygiene nach der Kundin.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-nail-cham-soc-mong-chan-cho-khach-tai-salon"),
    alt: "Eine Fachkraft in cremefarbenem Oberteil und schwarzen Handschuhen sitzt auf einem niedrigen Hocker und macht einer Kundin im Sessel eine Pediküre, in einem Studio im Pariser Stil",
  },
  takeaways: [
    "Drei Dinge gelten durchgehend: **keine lebende Haut schneiden**, **Fußnägel gerade schneiden**, und alles, was die Kundin berührt, ist sauber.",
    "Alten Lack entfernen Sie, indem Sie ein getränktes Pad ein paar Sekunden auf den Nagel drücken und dann in eine Richtung vom Nagelansatz zur Spitze wischen, nie hin und her.",
    "Normaler Nagellack: eine dünne Base, zwei dünne Farbschichten und ein Überlack. Jede Schicht etwas anziehen lassen, bevor die nächste kommt.",
    "Pediküre: desinfizierte Wanne, neue Einlage, kurzes Fußbad, kleine gerade Schnitte, nie in die Ecken.",
    "Hornhaut bekommt nur ein paar leichte Züge mit einer feinen Fußfeile: keine Klingen, keine Raspeln.",
  ],
  intro: [
    "Eine Maniküre Anleitung mit normalem Nagellack ist der erste Ablauf, den jede Nagelschülerin auswendig können muss, und zugleich die Behandlung, die Kundinnen am regelmäßigsten buchen. Es gibt keine Lampe und kein Gel, also hängt alles an sauberen Händen, dünnen Lackschichten und der Geduld, jede Schicht anziehen zu lassen.",
    "Dieser Artikel folgt der Lektion „Manicure and pedicure: step by step“ aus dem Nagelkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Die ersten sieben Schritte sind die Maniküre, die nächsten sieben die Pediküre, bis zum Reinigen der Fußwanne, wenn die Kundin gegangen ist. Sehen Sie sich zuerst das Video unten an und nutzen Sie den Artikel dann beim Üben als Checkliste.",
  ],
  sections: [
    {
      id: "drei-regeln",
      title: "Drei Regeln vor jeder Maniküre und Pediküre",
      blocks: [
        {
          ol: [
            "**Keine lebende Haut schneiden.** Die Hautzange entfernt nur abgestorbene, abgehobene Schüppchen, auch wenn die Kundin um einen tieferen Schnitt bittet.",
            "**Fußnägel gerade schneiden.** Nie tief in die Ecken, nie in die Ecken hineinbohren.",
            "**Alles, was die Kundin berührt, ist sauber.** Gewaschene und desinfizierte Hände, Metallinstrumente aus dem Sterilisationsbeutel, eine neue Einlage in der Fußwanne.",
          ],
        },
        { p: "Die Gründe für diese drei Regeln und den Umgang mit Kundinnen mit Diabetes oder Hornhaut erklärt der Theorieartikel [Maniküre und Pediküre: Grundlagen](lesson:cham-soc-mong-co-ban-hieu-dung). In diesem hier geht es um die Handgriffe." },
        { note: "Bei normalem Nagellack dürfen Sie die Fingerspitzen kurz in warmem Wasser einweichen, um die Haut weich zu machen. Bei Gel ist es anders: Dort wird trocken vorbereitet, ohne Handbad, wie der Artikel [Gellack auftragen](lesson:son-gel) erklärt.", kind: "info", title: "Nagellack und Gel werden unterschiedlich vorbereitet" },
      ],
    },
    {
      id: "nagellack-auftragen",
      title: "Nagellack gleichmäßig auftragen: woran es meist hakt",
      blocks: [
        { p: "Normaler Nagellack trocknet an der Luft, deshalb entscheidet die Dicke jeder Schicht fast alles. Dicker Lack braucht lange zum Trocknen, bekommt leicht Dellen und verschmiert leicht." },
        {
          table: {
            head: ["Was Sie sehen", "Häufige Ursache", "Abhilfe"],
            rows: [
              ["Lack hält nicht, platzt früh ab", "Lotion und Öl nach der Massage auf dem Nagel geblieben", "Jeden Nagel mit fusselfreier Zellette und Cleaner abwischen, auch Seiten und Spitze"],
              ["Trocknet langsam, bekommt Dellen", "Schichten zu dick", "Zwei dünne Farbschichten, jede vor der nächsten anziehen lassen"],
              ["Lack auf der Haut", "Pinsel zu nah an die Haut geführt", "Am Nagelansatz einen kleinen Abstand lassen; den Rand mit einem in Entferner getauchten Holzstäbchen mit Watte säubern"],
              ["Alter Lack in die Ecken geschmiert", "Pad hin und her gerieben", "Pad ein paar Sekunden aufdrücken, dann in eine Richtung wischen; Ecken mit einem Holzstäbchen mit Watte säubern"],
              ["Dellen, nachdem die Kundin gegangen ist", "Oberfläche trocken, darunter bleibt der Lack einige Stunden weich", "Die Kundin daran erinnern, bevor sie den Tisch verlässt"],
            ],
          },
        },
        { note: "Um das Trocknen zu beschleunigen, können Sie einen Tropfen Schnelltrockner auf jeden Nagel geben, während die Kundin die Hände ruhig hält.", kind: "tip", title: "Während der Lack trocknet" },
      ],
    },
    {
      id: "wann-abbrechen",
      title: "Anzeichen, bei denen Sie vor dem Fußbad aufhören",
      blocks: [
        { p: "Bevor die Füße der Kundin in die Wanne kommen, sehen Sie sie sich genau an. Das ist keine Formalität: Manches erkennen Sie nur, solange die Haut noch trocken ist." },
        {
          ul: [
            "Haut zwischen den Zehen, die rissig, gerötet oder weißlich aufgeweicht ist.",
            "Wunden oder Geschwüre.",
            "Nägel, die verdickt, verfärbt oder in die Haut eingewachsen sind.",
          ],
        },
        { p: "Sehen Sie diese Anzeichen, arbeiten Sie an dieser Stelle nicht und raten Sie der Kundin, zu einer Ärztin, einem Arzt oder einer Fachkraft für Fußpflege zu gehen. Dasselbe gilt für sehr dicke Hornhaut oder tiefe Risse. Die vollständige Liste finden Sie im Artikel [Kontraindikationen bei der Kosmetikbehandlung](lesson:khi-nao-khong-lam)." },
        { note: "Fragen Sie bei der Beratung nach Diabetes. Bei Kundinnen mit Diabetes bleibt das Fußbad kurz und das Wasser nur lauwarm. Einweichzeiten und Anwendung der Produkte richten sich immer nach den Angaben des Herstellers.", kind: "warn", title: "Kundinnen mit Diabetes" },
      ],
    },
    {
      id: "hygiene-nach-kundin",
      title: "Hygiene nach jeder Kundin: Fußwanne, Instrumente, Einwegmaterial",
      blocks: [
        {
          table: {
            head: ["Was", "Was Sie tun, wenn die Kundin gegangen ist"],
            rows: [
              ["Einlage der Fußwanne", "Herausnehmen und entsorgen"],
              ["Fußwanne", "Reinigen, dann desinfizieren, mit der vollen Einwirkzeit laut Produkt"],
              ["Feilen, Watte, Zehenspreizer und anderes Einwegmaterial", "Entsorgen"],
              ["Hautzange und Nagelhautschieber", "Waschen, dann sterilisieren"],
            ],
          },
        },
        { img: { src: img("bo-tui-lot-bon-ngam-chan-sau-khach"), alt: "Zwei Hände in schwarzen Handschuhen heben eine gebrauchte Einlage aus einer weißen Fußwanne, daneben eine Sprühflasche mit Desinfektionsmittel und eine Schale mit Hautzangen", caption: "Eine Einlage ist nur für eine Kundin. Die Wanne wird danach trotzdem gereinigt und desinfiziert." } },
        { p: "Wie Metallinstrumente gewaschen, desinfiziert und sterilisiert werden, beschreibt der Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu)." },
        { note: "Hygienevorschriften unterscheiden sich von Land zu Land. Die Lektion folgt dem Leitfaden der Stadt Helsinki, einem Beispiel aus Finnland. In Deutschland, Österreich und der Schweiz fragen Sie beim zuständigen Gesundheitsamt nach oder informieren sich über die Regeln Ihres Landes beziehungsweise Kantons. Dieser Artikel ist eine Schulungshilfe und ersetzt keine Ausbildung.", kind: "warn", title: "Regeln sind nicht überall gleich" },
      ],
    },
    {
      id: "naechster-termin",
      title: "Den nächsten Termin buchen und die Farbe der Kundin notieren",
      blocks: [
        { p: "Maniküre und Pediküre sind Leistungen, die wiederkehren, deshalb findet der letzte Teil des Besuchs am Empfang statt. In VaraaAi buchen Sie den nächsten [Termin](lesson:lich-hen) der Kundin etwa vier Wochen im Voraus und notieren die Lackfarbe in der [Kundenkartei](lesson:khach-hang), damit sie sich die Farbe nicht merken muss. Für Kundinnen, die jeden Monat wiederkommen, kann das Studio außerdem eine [Treuekarte](lesson:the-khach-quen) nutzen." },
      ],
    },
  ],
  howTo: {
    title: "Maniküre und Pediküre mit Nagellack: die Schritte",
    id: "manikuere-pedikuere-schritte",
    after: "drei-regeln",
    lead: "Die Schritte 1 bis 7 sind die Maniküre, die Schritte 8 bis 14 die Pediküre, in derselben Reihenfolge wie im Video.",
    supplies: [
      "Hautzange und Nagelhautschieber aus Metall im Sterilisationsbeutel",
      "Feile, feiner Buffer, Holzstäbchen, Zehenspreizer: für jede Kundin ein neues Set",
      "Wattepads, fusselfreie Zelletten, Nagellackentferner und Cleaner",
      "Nagelhautweicher oder eine Schale mit warmem Wasser",
      "Lotion sowie ein Salz- oder Zuckerpeeling",
      "Base, Farblack, Überlack",
      "Desinfizierte Fußwanne, Einwegeinlagen und eine feine Fußfeile",
    ],
    steps: [
      {
        name: "Beraten und Nägel und Haut prüfen",
        text: "Waschen und desinfizieren Sie Ihre eigenen Hände und die der Kundin. Fragen Sie nach Wunschform und Farbe und nach ihrer Gesundheit: Allergien, Diabetes. Sehen Sie sich Nägel und Haut genau an; fällt Ihnen etwas Ungewöhnliches auf, führen Sie die Behandlung nicht durch.",
      },
      {
        name: "Alten Lack entfernen",
        text: "Drücken Sie ein mit Entferner getränktes Wattepad ein paar Sekunden auf den Nagel, damit der Lack weich wird, und wischen Sie dann in eine Richtung vom Nagelansatz zur Spitze. Nicht hin und her reiben, sonst verschmiert der Lack auf die Haut und in die Ecken. Reste in den Ecken entfernen Sie mit einem Holzstäbchen, um das etwas Watte gewickelt ist.",
        image: { src: img("tay-son-mong-tay-cu-bang-bong"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen drückt ein mit Entferner getränktes weißes Wattepad auf den abgesplitterten rosa Nagellack einer Kundin", caption: "Das Pad ein paar Sekunden aufdrücken, damit der Lack weich wird, dann in eine Richtung zur Spitze wischen." },
      },
      {
        name: "Bei Bedarf kürzen, dann formen",
        text: "Feilen Sie in eine Richtung, von der Seite zur Mitte, in die Form, die die Kundin gewählt hat. Wie Sie eine Form wählen und welchen Feilweg jede braucht, steht im Artikel [Nägel richtig feilen](lesson:dua-form-mong).",
      },
      {
        name: "Nagelhaut aufweichen",
        text: "Es gibt zwei Wege. Die Fingerspitzen nur kurz in warmem Wasser einweichen und danach gründlich abtrocknen. Oder einen Nagelhautweicher am Nagelansatz auftragen, genau so lange einwirken lassen, wie auf dem Produkt steht, und abwischen. Er weicht abgestorbene Haut sehr schnell auf, lassen Sie ihn also nie länger als angegeben einwirken.",
        image: { src: img("thoa-chat-lam-mem-da-o-chan-mong"), alt: "Eine Nageldesignerin trägt aus einer Tube mit feiner Spitze eine Linie klaren Nagelhautweicher auf den Ansatz des Naturnagels einer Kundin auf" },
      },
      {
        name: "Zurückschieben und nur abgestorbenes Häutchen entfernen",
        text: "Halten Sie den Schieber flach und schieben Sie die Haut am Nagelansatz ganz sanft zurück, dann entfernen Sie das dünne abgestorbene Häutchen, das noch auf der Nagelplatte haftet. Die Hautzange schneidet nur abgehobene, abgestorbene Schüppchen. Nie in den lebenden Hautwall schneiden, auch wenn die Kundin darum bittet.",
        image: { src: img("day-da-mong-tay-nhe-nhang"), alt: "Ein Nagelhautschieber aus Metall, gehalten wie ein Stift, liegt flach am Nagelansatz einer Kundin und schiebt die Haut sanft zurück", caption: "Der Schieber bleibt flach und bewegt sich ganz sanft." },
      },
      {
        name: "Leicht polieren, massieren und die Nagelplatte reinigen",
        text: "Führen Sie einen feinen Buffer ganz leicht über den Nagel, damit die Oberfläche eben und glatt wird, ohne den Nagel dünner zu machen. Etwas Lotion auftragen und Handrücken, jeden Finger und die Handfläche langsam und gleichmäßig massieren. Dann jeden Nagel gründlich mit fusselfreier Zellette und Cleaner abwischen, Seiten und Spitze eingeschlossen, denn Reste von Lotion und Öl verhindern, dass der Lack hält.",
        image: { src: img("mat-xa-tay-voi-kem-duong"), alt: "Zwei Hände in schwarzen Handschuhen halten die Hand einer Kundin und massieren etwas weiße Lotion in den Handrücken ein" },
      },
      {
        name: "Base, zwei Farbschichten, Überlack, dann trocknen lassen",
        text: "Eine dünne Base schützt den Nagel und hilft der Farbe zu haften. Dann zwei dünne Farbschichten, jede in drei Strichen: Mitte, links, rechts; am Nagelansatz einen kleinen Abstand lassen und leicht über die freie Kante streichen. Jede Schicht anziehen lassen, bevor die nächste kommt, zum Schluss der Überlack. Die Kundin hält die Hände ruhig, und Sie erinnern sie daran, dass der Lack darunter noch einige Stunden weich bleibt.",
      },
      {
        name: "Fußwanne vorbereiten und die Füße genau ansehen",
        text: "Die Wanne wurde nach der vorigen Kundin gereinigt und desinfiziert. Legen Sie eine neue Einwegeinlage ein, füllen Sie warmes Wasser ein und prüfen Sie es mit dem Handgelenk: angenehm warm, nicht heiß. Die Pediküre-Instrumente kommen aus einem Sterilisationsbeutel, den Sie vor der Kundin öffnen. Vor dem Fußbad prüfen Sie die Haut zwischen den Zehen, die Haut der Füße und die Zehennägel auf Auffälligkeiten.",
      },
      {
        name: "Die Füße ein paar Minuten baden",
        text: "Ein paar Minuten genügen, um die Haut weich zu machen. Ein langes Fußbad macht die Haut schrumpelig und zu weich, und sie wird sehr leicht verletzt. Bei Kundinnen mit Diabetes bleibt das Fußbad kurz und das Wasser nur lauwarm.",
        image: { src: img("ngam-chan-trong-bon-co-tui-lot"), alt: "Die beiden Füße einer Kundin in warmem Wasser in einer Wanne mit durchsichtiger Folieneinlage, auf der Oberfläche schwimmen ein paar Rosenblätter", caption: "Die Einlage liegt über dem Wannenrand. Ein kurzes Fußbad in angenehm warmem Wasser." },
      },
      {
        name: "Fußnägel gerade schneiden",
        text: "Setzen Sie den Nagelknipser gerade quer an die Nagelkante und schneiden Sie in kleinen Schnitten, nicht den ganzen Nagel auf einmal: So splittert der Nagel nicht, und die Linie bleibt gerade. Nicht tief in die Ecken schneiden und nicht hineinbohren. Die Nagelkante auf Höhe der Zehenkuppe ist genau richtig.",
        image: { src: img("cat-mong-chan-thang-ngang-bang-kem"), alt: "Eine Fachkraft mit schwarzen Handschuhen hält den großen Zeh einer Kundin und setzt einen Nagelknipser gerade quer an die Nagelkante, der Fuß liegt auf einem cremefarbenen Handtuch" },
      },
      {
        name: "Fußnägel gerade feilen",
        text: "Feilen Sie gerade entlang der Nagelkante und runden Sie die Ecken dann nur ganz leicht ab, damit sie nicht spitz sind. Nicht in die Ecken hinunterfeilen.",
        image: { src: img("dua-mong-chan-thang-ngang"), alt: "Eine Fachkraft mit schwarzen Handschuhen hält eine graue Feile gerade quer an die Kante des großen Zehennagels einer Kundin, mit der anderen Hand stützt sie den Zeh" },
      },
      {
        name: "Nagelhaut, Hornhaut, Peeling und Massage",
        text: "Schieben Sie die Nagelhaut wie an den Händen sanft zurück und entfernen Sie nur abgestorbenes Häutchen. Gleiten Sie mit einer feinen Fußfeile leicht über Ferse und verdickte Stellen; ein paar gleichmäßige Züge genügen, ohne Klingen und ohne Raspeln. Ein Salz- oder Zuckerpeeling sanft über Füße und Knöchel reiben, abspülen und gründlich abtrocknen, besonders zwischen den Zehen. Dann die Füße mit Lotion langsam und gleichmäßig entlang der Sohle massieren.",
      },
      {
        name: "Zehenspreizer und Lack",
        text: "Wischen Sie Lotion und Öl von den Nagelplatten und setzen Sie die Zehenspreizer ein. Base, zwei dünne Farbschichten und Überlack auftragen, genau wie an den Händen. Warten Sie, bis der Lack angezogen ist, bevor die Kundin ihre Sandalen anzieht.",
        image: { src: img("tach-ngon-va-son-mong-chan"), alt: "Weiße Zehenspreizer zwischen den Zehen einer Kundin, während eine Fachkraft mit schwarzen Handschuhen den Nagel des großen Zehs rot lackiert", caption: "Zehenspreizer sind Einwegmaterial: für jede Kundin ein neues Set." },
      },
      {
        name: "Fußwanne reinigen und Instrumente aufbereiten",
        text: "Ist die Kundin gegangen, nehmen Sie die Einlage heraus und entsorgen sie. Die Wanne reinigen und dann mit der vollen Einwirkzeit laut Produkt desinfizieren. Feilen, Watte und anderes Einwegmaterial kommen in den Müll; Hautzange und Schieber werden gewaschen und dann sterilisiert.",
      },
    ],
  },
  faq: [
    {
      q: "Welche Schritte gehören zu einer einfachen Maniküre?",
      a: "Beratung und Nagelcheck, alten Lack entfernen, formen, Nagelhaut aufweichen, zurückschieben und abgestorbenes Häutchen entfernen, leicht polieren, Handmassage, Nagelplatte reinigen, dann Base, zwei dünne Farbschichten und Überlack. Zum Schluss trocknet der Lack, und die Kundin erfährt, dass er darunter noch einige Stunden weich bleibt.",
    },
    {
      q: "Wie entfernt man Nagellack, ohne ihn auf die Haut zu schmieren?",
      a: "Drücken Sie ein mit Entferner getränktes Wattepad ein paar Sekunden auf den Nagel, damit der Lack weich wird, und wischen Sie dann in eine Richtung vom Nagelansatz zur Spitze. Hin- und Herreiben verschmiert den Lack auf die Haut und in die Ecken. Die Ecken säubern Sie mit einem Holzstäbchen, um das etwas Watte gewickelt ist.",
    },
    {
      q: "Wie viele Schichten normaler Nagellack sind richtig?",
      a: "Eine dünne Base, zwei dünne Farbschichten und ein Überlack. Jede Farbschicht wird in drei Strichen aufgetragen, und jede Schicht zieht an, bevor die nächste kommt. Dicker Lack trocknet langsam, bekommt leicht Dellen und verschmiert leicht.",
    },
    {
      q: "Wie lange sollte das Fußbad vor der Pediküre dauern?",
      a: "Ein paar Minuten genügen, um die Haut weich zu machen. Ein langes Fußbad macht die Haut schrumpelig, zu weich und sehr leicht verletzlich. Bei Kundinnen mit Diabetes bleibt das Fußbad kurz und das Wasser nur lauwarm.",
    },
    {
      q: "Warum schneidet man Fußnägel in kleinen Schnitten?",
      a: "Kleine Schnitte verhindern, dass der Nagel splittert, und helfen, eine gerade Linie über den Nagel zu halten. Wer den ganzen Nagel auf einmal schneidet, riskiert eher, dass er splittert, und der Schnitt wird schwerer gerade.",
    },
    {
      q: "Darf man bei der Pediküre Hornhaut mit einer Klinge entfernen?",
      a: "Bei einer einfachen Pediküre nicht: keine Klingen und keine Raspeln. Eine feine Fußfeile wird ein paar Mal leicht über die Haut geführt, damit sie glatter wird. Sehr dicke Hornhaut oder Hornhaut mit tiefen Rissen gehört in die Hände einer Fachkraft für Fußpflege.",
    },
  ],
  related: ["cham-soc-mong-co-ban-hieu-dung", "dua-form-mong", "son-gel", "ve-sinh-dung-cu"],
};

export default article;

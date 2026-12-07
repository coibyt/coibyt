import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/ve-sinh-dung-cu/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "instrumente-desinfizieren-sterilisieren-studio",
  lesson: "ve-sinh-dung-cu",
  category: "safety",
  title: "Instrumente desinfizieren und sterilisieren: der Ablauf nach jedem Kunden im Studio",
  metaTitle: "Instrumente desinfizieren und sterilisieren im Studio",
  metaDescription:
    "Instrumentenaufbereitung nach jedem Kunden: Reinigung, Desinfektion, Sterilisation, Lagerung, welches Werkzeug welche Stufe braucht und was nicht reicht.",
  keyword: "Instrumente desinfizieren",
  keywords: ["Instrumentenaufbereitung Nagelstudio", "Unterschied Desinfektion und Sterilisation", "Hautzange sterilisieren", "Autoklav Nagelstudio", "Hygiene im Kosmetikstudio", "Friseurwerkzeug desinfizieren"],
  excerpt: "Reinigung, Desinfektion und Sterilisation sind drei verschiedene Stufen. Hier steht, welches Werkzeug welche Stufe braucht und wie die Aufbereitung nach jedem Kunden abläuft.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-lam-dep-cam-tui-dung-cu-da-tiet-trung"),
    alt: "Eine Kosmetikerin in cremefarbenem Oberteil steht am Aufbereitungsplatz und hält einen Sterilisationsbeutel mit einer Hautzange darin",
  },
  takeaways: [
    "Es gibt drei Stufen: **Reinigung**, **Desinfektion** und **Sterilisation**. Eine höhere Stufe ersetzt nie die vorherige.",
    "Immer zuerst bürsten. Schmutz, der am Instrument bleibt, schützt die Keime und macht die beiden folgenden Schritte wirkungslos.",
    "Instrumente, die die Haut durchstechen oder verletzen können oder verletzte Haut berühren (Hautzange, Klingen, Nadeln, Komedonenquetscher, Fußpflegeinstrumente), werden **mit Hitze sterilisiert**.",
    "Einwegmaterial wie Papierfeilen, Holzstäbchen und Wimpernbürstchen kommt nach einem Kunden in den Müll.",
    "Alkohol aufsprühen und abwischen ist keine richtige Desinfektion, und eine Tauchlösung ersetzt keinen Autoklav.",
  ],
  intro: [
    "Instrumente desinfizieren gehört zu den Aufgaben, die jede Nageldesignerin, jede Kosmetikerin und jeder Friseur mehrmals am Tag erledigt, und genau hier wird am ehesten abgekürzt, wenn das Studio voll ist. Das gilt für die Hautzange ebenso wie für die Wimpernpinzette, die Haarschere oder den Komedonenquetscher. Wie geschickt Sie auch arbeiten: Sind die Instrumente nicht sauber, kann sich ein Kunde trotzdem eine Infektion holen.",
    "Dieser Artikel folgt der Lektion „Tools after every customer: the routine, step by step“ aus dem Kurs Hygiene und Sicherheit der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach können Sie die drei Stufen sicher unterscheiden, wissen, welches Werkzeug welche Stufe braucht, und haben einen festen Ablauf für die Zeit nach jedem Kunden.",
  ],
  sections: [
    {
      id: "uebertragungswege",
      title: "Wie Keime im Studio übertragen werden",
      blocks: [
        { p: "Bakterien, Pilze und Viren, darunter Hepatitisviren, gelangen auf drei Wegen von einem Kunden zum nächsten: über **Instrumente**, über die **Hände** der Behandelnden und über **Oberflächen** wie Arbeitstisch, Handauflage, Behandlungsliege und Stuhl." },
        { p: "Am größten ist das Risiko, wenn ein Instrument zerkratzte oder verletzte Haut oder eine Schleimhaut berührt, etwa den Augenbereich bei der Wimpernverlängerung. Ein kleiner Schnitt mit der Hautzange genügt, damit Erreger eindringen. Deshalb richtet sich die Aufbereitungsstufe eines Instruments danach, wo es den Kunden berührt." },
      ],
    },
    {
      id: "drei-stufen",
      title: "Unterschied zwischen Reinigung, Desinfektion und Sterilisation",
      blocks: [
        { p: "Die drei Begriffe werden oft verwendet, als bedeuteten sie dasselbe. Das tun sie nicht." },
        {
          table: {
            head: ["Stufe", "Was Sie tun", "Was es bewirkt"],
            rows: [
              ["1. Reinigung", "Mit Wasser, Seife und Bürste schrubben", "Entfernt sichtbaren Schmutz. Pflicht vor beiden anderen Stufen"],
              ["2. Desinfektion", "Vollständig in Instrumentendesinfektionsmittel einlegen, richtige Konzentration, volle Einwirkzeit", "Senkt die Zahl der Mikroorganismen auf ein sicheres Maß, tötet Sporen aber nicht unbedingt ab"],
              ["3. Sterilisation", "Hitze, im Autoklav oder im Heißluftsterilisator", "Tötet alle Mikroorganismen ab, auch Sporen"],
            ],
          },
        },
        { note: "Eine Tauchlösung, die als „sterilisierend“ verkauft wird, ersetzt weder einen Autoklav noch einen Heißluftsterilisator.", kind: "warn", title: "Verlassen Sie sich nicht auf das Etikett" },
      ],
    },
    {
      id: "welches-instrument",
      title: "Welches Werkzeug welche Stufe braucht",
      blocks: [
        { p: "Eine einfache Merkregel: Je eher ein Werkzeug die Haut verletzen kann, desto höher die Stufe." },
        {
          table: {
            head: ["Gruppe", "Beispiele", "Mindestens nach jedem Kunden"],
            rows: [
              ["Berührt den Kunden, verletzt die Haut nicht", "Kämme, Haarscheren, Haarschneidemaschinen, Wimpernpinzetten", "Reinigen und desinfizieren"],
              ["Kann die Haut durchstechen oder schneiden oder berührt verletzte Haut", "Hautzangen, Klingen, Nadeln, Komedonenquetscher, Fußpflegeinstrumente", "Reinigen, dann sterilisieren"],
              ["Einwegmaterial", "Papierfeilen, Holzstäbchen, Wimpernbürstchen, Wattestäbchen", "Entsorgen, nie wiederverwenden"],
            ],
          },
        },
        { img: { src: img("phan-loai-dung-cu-ban-va-do-dung-mot-lan"), alt: "In einer Edelstahlschale liegen benutzte Hautzange, Nagelhautschieber und Schere getrennt, während eine behandschuhte Hand Feile und Holzstäbchen in den Abfall wirft", caption: "Der Kunde ist gerade aufgestanden: Einwegmaterial in den Müll, Metallinstrumente in die Schale für Benutztes." } },
      ],
    },
    {
      id: "haende-oberflaechen",
      title: "Hände und Oberflächen: die beiden anderen Übertragungswege",
      blocks: [
        { p: "Saubere Instrumente in schmutzigen Händen nützen nichts. Waschen Sie vor jedem Kunden und vor dem Anziehen der Handschuhe die Hände mit Seife, trocknen Sie sie ab und desinfizieren Sie sie anschließend. Handschuhe schützen nur für kurze Zeit, wechseln Sie sie also oft. Mit Handschuhen fassen Sie weder Handy noch Türklinke noch Lampe an; ist es doch passiert, ziehen Sie ein frisches Paar an." },
        { p: "Nach jedem Kunden werden Tisch, Handauflage, Liege und Stuhl abgewischt und die Flächen desinfiziert, die mit der Haut des Kunden in Berührung waren. Handtücher und Papierauflagen sind für jede Person frisch. Diesem Thema ist eine eigene Lektion gewidmet: [Händehygiene, Handschuhe und Schutzkleidung](lesson:rua-tay-gang-tay)." },
      ],
    },
    {
      id: "nach-gewerk",
      title: "Hinweise für Friseur, Wimpern, Fußpflege und Acryl",
      blocks: [
        {
          ul: [
            "**Friseursalon:** ein Einweg-Nackenpapier unter dem Umhang. Kämme, Scheren und Haarschneidemaschinen werden nach jedem Kunden gereinigt und desinfiziert.",
            "**Wimpernverlängerung:** Pinzetten werden nach jeder Kundin gereinigt und desinfiziert. Wimpernbürstchen und Wattestäbchen werden nur einmal verwendet.",
            "**Fußpflege:** eine Einwegeinlage im Fußbad, und die Fußpflegeinstrumente werden getrennt von den Maniküreinstrumenten aufbewahrt.",
            "**Acrylnägel:** eine Staubabsaugung direkt am Arbeitstisch.",
          ],
        },
        { img: { src: img("giay-quan-co-dung-mot-lan-o-tiem-toc"), alt: "Ein Friseur legt einem Kunden vor dem Umhang ein weißes Einweg-Nackenpapier um den Hals, auf der Ablage steht ein Gefäß mit eingelegten Kämmen", caption: "Im Friseursalon sorgt das Einweg-Nackenpapier dafür, dass der Umhang die Haut des Kunden nicht direkt berührt." } },
      ],
    },
    {
      id: "blutung",
      title: "Wenn ein Kunde versehentlich blutet",
      blocks: [
        {
          ol: [
            "Sofort unterbrechen.",
            "Frische Handschuhe anziehen.",
            "Die Wunde reinigen, desinfizieren und mit einem Pflaster abdecken.",
            "Jede Fläche desinfizieren, an der Blut ist.",
            "Das Instrument direkt in die Aufbereitung geben; es wird erst wieder benutzt, wenn es gereinigt und sterilisiert ist.",
          ],
        },
        { p: "Zeigen Haut oder Nägel eines Kunden bereits Anzeichen einer Infektion, lehnen Sie die Behandlung höflich ab und raten Sie, zuerst einen Arzt aufzusuchen. Die Lektion [Wann Sie nicht behandeln sollten](lesson:khi-nao-khong-lam) geht genauer auf diese Fälle ein, und Zwischenfälle im Studio behandelt [Zwischenfälle: Blutungen, allergische Reaktionen, Verbrennungen](lesson:xu-ly-su-co)." },
      ],
    },
    {
      id: "vorschriften",
      title: "Vorschriften unterscheiden sich nach Land und Ort",
      blocks: [
        { p: "Jedes Land und oft jede Stadt oder Region stellt eigene Hygieneanforderungen an Beauty-Betriebe. Die Beispiele in diesem Artikel stammen aus dem Leitfaden der Stadt Helsinki in Finnland, der am Ende des Artikels als Quelle genannt ist. Dort müssen die meisten Studios, die Hautbehandlungen anbieten, die Eröffnung mindestens 30 Tage vorher der kommunalen Gesundheitsschutzbehörde melden und einen Eigenkontrollplan führen." },
        { p: "Für Deutschland, Österreich und die Schweiz gilt das nicht automatisch. Fragen Sie vor der Eröffnung bei der Gesundheitsbehörde nach, die für Ihren Standort zuständig ist, in Deutschland also beim örtlichen Gesundheitsamt, und lesen Sie die Hygienevorschriften Ihres Bundeslandes. Dort erfahren Sie, welche Anforderungen an Sterilisationsgeräte, Dokumentation und Kontrollen für Sie gelten." },
        { note: "Sauberkeit ist die beste Werbung, die ein Studio haben kann. Steht Ihr Ablauf, erwähnen Sie ihn in der Beschreibung Ihres [Salonprofils](lesson:ho-so-salon), damit Kunden schon vor der Buchung davon lesen.", kind: "tip", title: "Zeigen Sie, wie sorgfältig Sie arbeiten" },
      ],
    },
  ],
  howTo: {
    title: "Instrumente nach jedem Kunden aufbereiten: Schritt für Schritt",
    id: "aufbereitung-schritte",
    after: "welches-instrument",
    lead: "Halten Sie diese Reihenfolge bei jedem wiederverwendbaren Metallinstrument ein. Die Sterilisationsschritte gelten für die Instrumente, die die Haut verletzen können.",
    supplies: [
      "Eine eigene Schale für benutzte Instrumente",
      "Handschuhe, Bürste und Seife",
      "Instrumentendesinfektionsmittel und ein Tauchbecken mit Deckel",
      "Sterilisationsbeutel mit Indikator",
      "Autoklav oder Heißluftsterilisator",
      "Ein trockener, sauberer und staubfreier Aufbewahrungsort",
    ],
    steps: [
      {
        name: "Sortieren, sobald der Kunde aufsteht",
        text: "Einwegmaterial kommt in den Müll. Metallinstrumente kommen in eine eigene Schale für Benutztes und werden nie mit sauberen Instrumenten vermischt.",
      },
      {
        name: "Unter fließendem Wasser reinigen",
        text: "Öffnen Sie jedes Instrument mit Handschuhen vollständig und schrubben Sie es mit Bürste und Seife unter fließendem Wasser, vor allem Gelenke und Rillen. Tun Sie das sofort, bevor der Schmutz antrocknet. Anschließend mit klarem Wasser abspülen und gründlich trocknen.",
        image: { src: img("cha-rua-kem-cat-da-bang-ban-chai-duoi-voi-nuoc"), alt: "Eine Hand im schwarzen Handschuh schrubbt eine weit geöffnete Hautzange mit einer Bürste unter fließendem Wasser", caption: "Die Zange ganz öffnen, damit die Bürste das Gelenk erreicht, in dem sich Schmutz sammelt." },
      },
      {
        name: "Mit voller Einwirkzeit desinfizieren",
        text: "Legen Sie die Instrumente vollständig in ein Desinfektionsmittel, das für Instrumente bestimmt ist. Setzen Sie es in der richtigen Konzentration an und lassen Sie die Instrumente die volle Zeit laut Etikett darin, nie kürzer. Wechseln Sie die Lösung so, wie der Hersteller es vorgibt.",
        image: { src: img("ngam-dung-cu-trong-dung-dich-khu-khuan"), alt: "Ein durchsichtiger Kunststoffbehälter mit blauer Desinfektionslösung, in der Metallinstrumente vollständig liegen, daneben eine Sanduhr" },
      },
      {
        name: "Instrumente in Beutel einschweißen",
        text: "Für Instrumente, die die Haut durchstechen oder schneiden können: die sauberen, trockenen Instrumente in einen Sterilisationsbeutel geben und ihn verschließen. Ein nasses oder verschmutztes Instrument kommt nicht in den Beutel.",
        image: { src: img("cho-dung-cu-vao-tui-tiet-trung"), alt: "Eine behandschuhte Hand schiebt eine getrocknete Hautzange in einen durchsichtigen Sterilisationsbeutel" },
      },
      {
        name: "Autoklav oder Heißluftsterilisator starten",
        text: "Legen Sie die Beutel in den Autoklav oder Heißluftsterilisator und starten Sie das richtige Programm am Gerät. Auf dem Beutel sitzt meist ein Indikatorstreifen, der durch seinen Farbumschlag zeigt, dass der Zyklus erfolgreich war. Hat er sich nicht verfärbt, wird die Charge noch einmal sterilisiert.",
        image: { src: img("noi-hap-tiet-trung-dung-cu-nail"), alt: "Ein Gittereinsatz mit Instrumentenbeuteln wird in einen Autoklav auf einer Steinarbeitsplatte gestellt" },
      },
      {
        name: "Beutel datieren und getrennt lagern",
        text: "Schreiben Sie das Datum auf den Beutel und lagern Sie ihn an einem trockenen, sauberen und staubfreien Ort, getrennt von nicht sterilisierten Instrumenten.",
      },
      {
        name: "Beutel vor dem Kunden öffnen",
        text: "Öffnen Sie den Beutel erst zu Beginn der Behandlung, vor den Augen des Kunden. Wer das sieht, fühlt sich sofort gut aufgehoben.",
        image: { src: img("mo-tui-dung-cu-tiet-trung-truoc-mat-khach"), alt: "Eine Nageldesignerin reißt vor einer Kundin, die am Maniküretisch sitzt, einen Sterilisationsbeutel auf" },
      },
      {
        name: "Flächen abwischen und desinfizieren",
        text: "Wischen Sie Tisch, Handauflage, Liege und Stuhl ab und desinfizieren Sie die Flächen, die mit der Haut des Kunden in Berührung waren. Für die nächste Person liegen frische Handtücher und frisches Papier bereit.",
      },
    ],
  },
  faq: [
    {
      q: "Was ist der Unterschied zwischen Desinfektion und Sterilisation?",
      a: "Die Desinfektion senkt die Zahl der Mikroorganismen auf ein sicheres Maß, tötet Sporen aber nicht unbedingt ab. Die Sterilisation tötet alle Mikroorganismen ab, auch Sporen, und erfolgt mit Hitze im Autoklav oder im Heißluftsterilisator. Beides kommt erst, nachdem das Instrument sauber geschrubbt wurde.",
    },
    {
      q: "Reicht es, die Hautzange mit Alkohol einzusprühen?",
      a: "Nein. Kurz Alkohol aufsprühen und abwischen ist keine richtige Desinfektion. Eine Hautzange kann die Haut verletzen, deshalb wird sie sauber geschrubbt, getrocknet und anschließend im Autoklav oder Heißluftsterilisator sterilisiert.",
    },
    {
      q: "Warum müssen Instrumente vor dem Desinfizieren gereinigt werden?",
      a: "Weil Schmutz, der am Instrument bleibt, die Keime schützt; Desinfektion und Sterilisation wirken dann nicht. Reinigen Sie Instrumente direkt nach dem Gebrauch, bevor der Schmutz antrocknen kann.",
    },
    {
      q: "Kann man Papierfeilen und Holzstäbchen desinfizieren und wiederverwenden?",
      a: "Nein. Es ist Einwegmaterial, das sich nicht richtig reinigen lässt. Es kommt nach einem Kunden in den Müll.",
    },
    {
      q: "Was, wenn ein kleines Studio keinen Autoklav hat?",
      a: "Instrumente, die die Haut durchstechen oder schneiden können, müssen trotzdem mit Hitze sterilisiert werden, im Autoklav oder im Heißluftsterilisator; eine Tauchlösung ersetzt das nicht. Welche Geräte vorgeschrieben sind, unterscheidet sich nach Land und Ort. Fragen Sie bei der für Sie zuständigen Gesundheitsbehörde nach, in Deutschland beim Gesundheitsamt.",
    },
    {
      q: "Wie lagert man sterilisierte Instrumentenbeutel richtig?",
      a: "Datum auf den Beutel schreiben und ihn trocken, sauber und staubfrei lagern, getrennt von nicht sterilisierten Instrumenten. Geöffnet wird der Beutel erst, wenn die Behandlung beginnt.",
    },
  ],
  related: ["rua-tay-gang-tay", "ve-sinh-tiem", "khi-nao-khong-lam", "xu-ly-su-co"],
};

export default article;

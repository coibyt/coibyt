import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-facial/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "gesichtsbehandlung-ablauf-schritte",
  lesson: "spa-facial",
  category: "spa",
  title: "Gesichtsbehandlung: Ablauf in 14 Schritten vom Abschminken bis zum Sonnenschutz",
  metaTitle: "Gesichtsbehandlung Ablauf: die 14 Schritte im Studio",
  metaDescription:
    "Gesichtsbehandlung Ablauf Schritt für Schritt: Liege und Wagen, Augen abschminken, zweite Reinigung, Hautcheck, Peeling, warmes Tuch, Maske, Pflege, Aufräumen.",
  keyword: "Gesichtsbehandlung Ablauf",
  keywords: [
    "Gesichtsbehandlung Schritte",
    "Gesichtsbehandlung Kosmetikstudio Ablauf",
    "Augen abschminken Kosmetik",
    "Gesichtsmaske professionell auftragen",
    "nach der Gesichtsbehandlung beachten",
    "Gesichtsbehandlung für Anfänger",
  ],
  excerpt: "Eine klassische Gesichtsbehandlung von Anfang bis Ende: vierzehn Schritte vom Abwischen der Liege bis zur Notiz in der Kundenkartei, mit den Momenten, in denen Sie sanft arbeiten, einen Schritt weglassen oder aufhören.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chuyen-vien-dap-mat-na-cham-soc-da-mat-tai-spa"),
    alt: "Eine Kosmetikerin in cremefarbener Tunika hält Schale und Pinsel und trägt einer Kundin mit Wattepads auf den Augen eine Maske auf, in einem Spa-Raum mit Bogenfenstern",
  },
  takeaways: [
    "Legen Sie alles auf dem Wagen bereit, **bevor die Kundin sich hinlegt**, in der Reihenfolge, in der Sie es brauchen, damit sie nie warten muss, während Sie etwas suchen.",
    "Augen-Make-up: Pad einige Sekunden auf das geschlossene Auge legen, dann sanft nach unten wischen. Nicht reiben, die Haut nicht ziehen, kein Produkt ins Auge.",
    "Prüfen Sie die Haut nach der zweiten Reinigung kurz und vergleichen Sie mit dem Anamnesebogen. Macht Ihnen etwas Sorgen, hören Sie auf.",
    "Jedes Produkt wirkt so lange, wie der Hersteller angibt. Brennt es bei der Kundin oder rötet sich die Haut schnell, nehmen Sie es sofort ab.",
    "Ausreinigen **nur mit Ausbildung** und wenn das Studio es erlaubt. Sonst lassen Sie den Schritt weg und notieren das.",
  ],
  intro: [
    "Der Ablauf einer Gesichtsbehandlung sieht in jedem Kosmetikstudio ähnlich aus: abschminken, reinigen, Peeling, Maske, Pflege. Den Unterschied macht die Ausführung: wie leicht die Hand ist, wie lange ein Produkt einwirkt und wann ein Schritt wegfällt. Eine ruhige Behandlung, bei der die Kundin nie wartend daliegt, beginnt außerdem mit einem Wagen, der schon bereitstand, bevor sie den Raum betreten hat.",
    "Dieser Artikel folgt der Lektion „A basic facial: step by step“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Die Lektion zeigt die Behandlung an einer Kundin mit Mischhaut, die leicht feuchtigkeitsarm ist. Danach können Sie eine klassische Gesichtsbehandlung in vierzehn Schritten durchführen, wissen, wo Sie besonders sanft arbeiten, und räumen nach der Kundin auf und führen die Kundenkartei.",
  ],
  sections: [
    {
      id: "vor-dem-hinlegen",
      title: "Bevor die Kundin sich hinlegt: Liege, Wagen und Raum",
      blocks: [
        { p: "Während einer Gesichtsbehandlung verlassen Ihre Hände das Gesicht der Kundin kaum. Jedes Mal, wenn Sie sich abwenden, um einen Schrank oder eine Schublade zu öffnen, liegt die Kundin wartend da, und Ihre Hände berühren Dinge, die womöglich nicht sauber sind. Deshalb ist die gesamte Vorbereitung abgeschlossen, bevor die Kundin hereinkommt." },
        { img: { src: img("giuong-spa-va-xe-day-chuan-bi-truoc-khi-facial"), alt: "Eine Spa-Liege mit sauberer weißer Wäsche und Handtüchern in einem Raum aus cremefarbenem Stein, daneben ein Wagen mit Steinplatte, auf dem Schalen, Pinsel, Holzspatel und Produktflaschen bereitliegen", caption: "Frische Wäsche und Handtücher auf der Liege; Wattepads, Schalen, Pinsel, Spatel und Produkte auf dem Wagen." } },
        { note: "Ordnen Sie den Wagen in der Reihenfolge, in der Sie die Dinge brauchen: Make-up-Entferner zuerst, Sonnenschutz zuletzt. Die Kundin wartet nie, und Ihre Hände berühren mitten in der Behandlung weder Schrank noch Schublade.", kind: "tip", title: "Aus der Praxis" },
        { p: "Auf dem Wagen stehen die Produkte, die Sie nach Hautanalyse und Beratung ausgewählt haben, kein festes Set für jede Kundin. Wenn Sie vorher verstehen möchten, warum die Schritte in dieser Reihenfolge stehen, lesen Sie [Klassische Gesichtsbehandlung: was dazugehört und warum](lesson:spa-facial-hieu-dung)." },
      ],
    },
    {
      id: "sanft-weglassen-aufhoeren",
      title: "Wann Sie sanfter arbeiten, einen Schritt weglassen oder ganz aufhören",
      blocks: [
        { p: "Die vierzehn Schritte sind ein Gerüst. Die Haut jeder Kundin entscheidet, ob Sie alles durchgehen oder Teile weglassen. Die Tabelle fasst die Situationen zusammen, die in der Lektion vorkommen." },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Der Hautcheck zeigt Rötung, wunde oder verletzte Haut oder etwas Bedenkliches", "Aufhören und mit der Lektion [Wann Sie eine Kundin nicht behandeln](lesson:khi-nao-khong-lam) abgleichen"],
              ["Beim Peeling brennt es oder die Haut rötet sich schnell", "Produkt sofort abnehmen, ohne das Ende der Einwirkzeit abzuwarten"],
              ["Sensible oder gerötete Haut", "Warmes Tuch und Bedampfung weglassen"],
              ["Sie sind im Ausreinigen nicht ausgebildet", "Schritt weglassen und für eine qualifizierte Kollegin in der Kartei notieren"],
              ["Eine Stelle ist nach dem Abnehmen der Maske stark gerötet", "Notieren und eine sehr milde Feuchtigkeitspflege wählen"],
              ["Die Haut reagiert während der Behandlung", "Nach der Lektion [Zwischenfälle im Studio](lesson:xu-ly-su-co) vorgehen"],
            ],
          },
        },
        { note: "Ausreinigen nur mit Ausbildung und wenn die Vorschriften Ihres Arbeitsorts es erlauben; Komedonenquetscher müssen sterilisiert sein. Die Vorschriften unterscheiden sich von Land zu Land; fragen Sie beim örtlichen Gesundheitsamt nach oder informieren Sie sich über die Regeln Ihres Landes. Dieser Artikel ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Zum Ausreinigen" },
      ],
    },
    {
      id: "typische-fehler",
      title: "Kleine Fehler, die bei Gesichtsbehandlungen häufig vorkommen",
      blocks: [
        { p: "Die meisten Fehler bei einer Gesichtsbehandlung haben nichts mit den Produkten zu tun. Sie entstehen aus Gewohnheiten, mit denen man Zeit sparen will." },
        {
          table: {
            head: ["Fehler", "Warum nicht", "Stattdessen"],
            rows: [
              ["Das Wattepad hin und her über das Auge reiben", "Die Haut am Auge ist sehr dünn", "Pad einige Sekunden auflegen, damit sich die Mascara löst, dann sanft nach unten wischen"],
              ["Warmes Tuch ungeprüft auflegen", "Es kann heiß statt warm sein", "Erst am eigenen Handgelenk prüfen"],
              ["Mit dem Finger in den Cremetiegel", "Der ganze Tiegel ist für spätere Kundinnen verunreinigt", "Sauberen Spatel nehmen, Creme auf den Handrücken geben"],
              ["Mit den Fingernägeln drücken, bis es herauskommt", "Verletzt die Haut und hinterlässt Spuren", "Zellstoff um die Fingerspitzen, ganz sanft drücken, lassen, was nicht kommt"],
              ["Maske in Eile abnehmen", "Reste bleiben am Haaransatz, unter dem Kinn, neben der Nase", "Zone für Zone mit warmen Schwämmchen abnehmen, dann diese drei Stellen prüfen"],
              ["Kundin während der Einwirkzeit lange allein lassen", "Niemand achtet auf Haut und Kundin", "Im Raum bleiben; Hände oder Schultern sanft massieren"],
            ],
          },
        },
      ],
    },
    {
      id: "nach-der-behandlung",
      title: "Was nach der Gesichtsbehandlung zu beachten ist, und der nächste Termin",
      blocks: [
        { p: "Helfen Sie der Kundin, sich langsam aufzusetzen, und geben Sie ihr vier kurze Ratschläge mit, bevor sie den Raum verlässt:" },
        {
          ol: [
            "In den nächsten Tagen zu Hause kein Peeling.",
            "Sonne meiden.",
            "Jeden Morgen Sonnenschutz auftragen.",
            "Halten Rötung, Brennen oder Juckreiz an, sofort das Studio kontaktieren.",
          ],
        },
        { p: "Buchen Sie den nächsten Termin am Empfang, solange die Kundin noch da ist. In VaraaAi öffnen Sie den [Terminkalender](lesson:lich-hen) und reservieren ihr mit wenigen Klicks einen Platz, damit sie nicht später daran denken muss, Ihnen zu schreiben." },
        { img: { src: img("dat-lich-cham-soc-da-lan-sau-tai-quay"), alt: "Eine Kosmetikerin mit einem Tablet steht an einem Empfangstresen aus cremefarbenem Stein und spricht lächelnd mit einer blonden Kundin im cremefarbenen Pullover", caption: "Den nächsten Termin buchen, solange die Kundin noch am Empfang steht." } },
      ],
    },
    {
      id: "kundenkartei",
      title: "Die Kundenkartei führen: verwendete Produkte und Reaktion der Haut",
      blocks: [
        { p: "Die letzte Aufgabe der Behandlung sind ein paar Zeilen Notizen: welche Produkte Sie heute verwendet haben, wie die Haut reagiert hat, welchen Rat Sie gegeben haben. Beim nächsten Besuch öffnen Sie oder eine Kollegin die Notizen und wissen, was sich wiederholen lässt und was zu meiden ist." },
        { p: "In VaraaAi gehören diese Zeilen in die internen Notizen der Kundin in Ihrer [Kundenliste](lesson:khach-hang). Nur das Studio sieht sie." },
      ],
    },
  ],
  howTo: {
    title: "Gesichtsbehandlung: die 14 Schritte in der richtigen Reihenfolge",
    id: "gesichtsbehandlung-schritte",
    after: "vor-dem-hinlegen",
    lead: "Die vierzehn Schritte folgen der Reihenfolge im Video der Lektion. Wie lange ein Produkt auf der Haut bleibt, richtet sich immer nach der Herstellerangabe.",
    supplies: [
      "Saubere Wäsche, Handtücher und ein Haarband für die neue Kundin",
      "Wattepads, Kosmetikschwämmchen, Schalen, Pinsel und Spatel für die Creme",
      "Make-up-Entferner, Reinigung, Peeling, Maske, Gesichtswasser, Feuchtigkeitspflege und Sonnenschutz, nach der Hautanalyse ausgewählt",
      "Warme Tücher oder ein mit Wasser befülltes Bedampfungsgerät",
      "Lupenleuchte",
      "Handschuhe und weicher Zellstoff; Komedonenquetscher noch im Sterilisationsbeutel, falls Sie diesen Schritt machen dürfen",
    ],
    steps: [
      {
        name: "Liege und Wagen vorbereiten",
        text: "Wischen und desinfizieren Sie die Liege und legen Sie frische Wäsche, Handtücher und ein Haarband für die neue Kundin bereit. Stellen Sie Wattepads, Tücher, Schalen, Pinsel, Spatel und die ausgewählten Produkte auf den Wagen. Prüfen Sie, ob das Bedampfungsgerät Wasser hat, die warmen Tücher bereit sind und der Raum warm genug ist.",
      },
      {
        name: "Kundin lagern und Hände waschen",
        text: "Die Kundin liegt auf dem Rücken unter Handtuch und Decke, nur Gesicht, Hals und Schultern sind frei, ein Haarband hält die Haare zurück. Fragen Sie, ob ihr warm genug ist und das Kissen passt. Trägt sie Kontaktlinsen, bitten Sie sie, diese herauszunehmen, bevor Sie um die Augen arbeiten. Waschen Sie dann Ihre Hände mit Seife und trocknen Sie sie ab, wie in der Lektion [Händehygiene und Handschuhe](lesson:rua-tay-gang-tay).",
      },
      {
        name: "Augen und Lippen abschminken, dann das Gesicht",
        text: "Beginnen Sie mit den Augen: Legen Sie ein mit Make-up-Entferner getränktes Pad einige Sekunden auf das geschlossene Auge, damit sich die Mascara löst, und wischen Sie dann sanft nach unten. Nicht reiben, die Haut nicht ziehen und kein Produkt ins Auge laufen lassen. Danach die Lippen ganz sanft abwischen und erst dann das ganze Gesicht abschminken.",
      },
      {
        name: "Ein zweites Mal reinigen",
        text: "Nehmen Sie das Reinigungsprodukt in die Handflächen, wärmen Sie es an und tragen Sie es in kleinen Kreisen auf Gesicht und Hals auf, vom Kinn über die Wangen hinauf zur Stirn. Der Druck bleibt leicht und gleichmäßig, beide Hände arbeiten spiegelbildlich, weg von den Augen. Nehmen Sie es mit warmen, feuchten Schwämmchen ab, bis keine Reinigung mehr auf der Haut ist.",
        image: { src: img("rua-mat-lan-hai-bang-vong-tron-nho"), alt: "Von oben gesehen massieren die beiden Hände einer Kosmetikerin Reinigungsprodukt in beide Wangen einer Kundin mit weißem Haarband ein", caption: "Beide Hände bewegen sich spiegelbildlich in kleinen Kreisen, mit leichtem, gleichmäßigem Druck." },
      },
      {
        name: "Die Haut kurz unter der Lupenleuchte prüfen",
        text: "Werfen Sie auf die frisch gereinigte Haut einen kurzen Blick unter der Lupenleuchte und vergleichen Sie mit dem Anamnesebogen: Hat sich etwas verändert, gibt es heute Rötungen, wunde oder verletzte Stellen? Wie Sie jede Zone prüfen, steht im Artikel [Hautanalyse in der Kosmetik](lesson:spa-soi-da). Macht Ihnen etwas Sorgen, hören Sie hier auf.",
        image: { src: img("soi-da-nhanh-duoi-den-lup"), alt: "Eine Kosmetikerin betrachtet die Wange einer Kundin durch eine runde Lupenleuchte mit weißem Licht, die Kundin liegt mit Wattepads auf den Augen auf einer Spa-Liege" },
      },
      {
        name: "Peeling auftragen",
        text: "Wählen Sie die Art nach dem Hautcheck; für die leicht feuchtigkeitsarme Haut in der Lektion heißt das: ein sanftes Peeling. Decken Sie die Augen mit Pads ab und tragen Sie mit dem Pinsel eine dünne Schicht auf, Augen und Lippen bleiben frei. Lassen Sie es genau so lange einwirken, wie der Hersteller angibt, und beobachten Sie die Haut die ganze Zeit. Brennt es bei der Kundin oder rötet sich die Haut schnell, nehmen Sie es sofort ab. Danach mit warmen Schwämmchen abspülen.",
      },
      {
        name: "Die Haut mit Tuch oder Dampf erwärmen",
        text: "Prüfen Sie die Wärme des Tuchs an Ihrem eigenen Handgelenk und legen Sie es dann über das Gesicht der Kundin, Nase und Mund bleiben frei, damit sie gut atmen kann, und halten Sie es kurz. Arbeiten Sie mit Dampf, steht das Gerät weit genug vom Gesicht entfernt und läuft nur kurz. Bei sensibler oder geröteter Haut entfällt dieser Schritt.",
        image: { src: img("dap-khan-am-len-mat-chua-mui-mieng"), alt: "Eine Kundin liegt auf einer Spa-Liege, ein warmes weißes Tuch liegt um Stirn und Gesichtsseiten, die Hände der Kosmetikerin halten es leicht an den Wangen", caption: "Das Tuch ist warm, nicht heiß, und bedeckt nie Nase oder Mund." },
      },
      {
        name: "Ausreinigen, nur wenn Sie es dürfen",
        text: "Ziehen Sie Handschuhe an, wickeln Sie weichen Zellstoff um zwei Fingerspitzen und drücken Sie ganz sanft von beiden Seiten auf den Mitesser. Kommt er, gut; wenn nicht, lassen Sie ihn. Keine Fingernägel, kein festes Quetschen, und nur kurz. Wischen Sie die Stelle danach mit einem beruhigenden Produkt nach Herstellerangabe ab. Ein Komedonenquetscher muss sterilisiert sein und aus einem verschlossenen Beutel kommen. Sind Sie nicht ausgebildet, lassen Sie den Schritt weg und notieren es in der Kartei.",
        image: { src: img("lay-nhan-mun-bang-khan-giay-va-gang-tay"), alt: "Zwei Hände in schwarzen Handschuhen, die Fingerspitzen mit weißem Zellstoff umwickelt, drücken sanft zu beiden Seiten einer Unreinheit am Kinn einer Kundin mit geschlossenen Augen" },
      },
      {
        name: "Eine passende Maske auftragen",
        text: "Tragen Sie die Maske mit dem Pinsel gleichmäßig auf, vom Hals hinauf zu Kinn, Wangen, Nase und Stirn, Augen, Nasenlöcher und Lippen bleiben frei. Sie wirkt so lange, wie der Hersteller angibt. In der Zwischenzeit können Sie Hände oder Schultern der Kundin sanft massieren; lassen Sie sie nicht zu lange allein.",
      },
      {
        name: "Die Maske mit warmen Schwämmchen abnehmen",
        text: "Nehmen Sie die Maske sanft Zone für Zone mit warmen, feuchten Schwämmchen ab, ohne fest zu reiben. Prüfen Sie Haaransatz, den Bereich unter dem Kinn und neben der Nase, wo oft Reste bleiben. Sehen Sie sich die Haut danach noch einmal an: Notieren Sie stark gerötete Stellen und wählen Sie eine sehr milde Feuchtigkeitspflege.",
        image: { src: img("go-mat-na-bang-mut-am"), alt: "Eine Kosmetikerin wischt mit einem runden Schwämmchen grüne Tonerdemaske vom Gesicht einer Kundin, eine Gesichtshälfte ist schon sauber, die andere noch bedeckt" },
      },
      {
        name: "Gesichtswasser auftragen",
        text: "Tränken Sie ein Wattepad mit Gesichtswasser und wischen Sie damit sanft über das ganze Gesicht. Ein kurzer Schritt, bei dem Sie weder drücken noch reiben müssen.",
      },
      {
        name: "Feuchtigkeitspflege und Sonnenschutz auftragen",
        text: "Nehmen Sie die Creme mit einem sauberen Spatel aus dem Tiegel und geben Sie sie auf Ihren Handrücken; Ihre Finger kommen nie in den Tiegel. Tragen Sie sie mit leichten Streichbewegungen nach oben und außen auf. Tagsüber ist Sonnenschutz der letzte Schritt.",
        image: { src: img("thoa-kem-duong-am-vuot-len-va-ra-ngoai"), alt: "Die Hände einer Kosmetikerin streichen Feuchtigkeitscreme nach oben und außen über beide Wangen einer Kundin, die mit geschlossenen Augen entspannt", caption: "Leichte Streichbewegungen, nach oben und nach außen." },
      },
      {
        name: "Pflegetipps geben und den nächsten Termin buchen",
        text: "Helfen Sie der Kundin, sich langsam aufzusetzen. Raten Sie ihr, einige Tage zu Hause kein Peeling zu machen, die Sonne zu meiden, jeden Morgen Sonnenschutz aufzutragen und sich sofort beim Studio zu melden, wenn Rötung, Brennen oder Juckreiz anhalten. Buchen Sie dann am Empfang den nächsten Termin.",
      },
      {
        name: "Aufräumen, Kartei führen und Hände waschen",
        text: "Ziehen Sie Handschuhe an. Handtücher, Haarband und Wäsche kommen in einen Wäschebehälter mit Deckel, Wattepads, Zellstoff und Einwegspatel in einen Abfalleimer mit Deckel. Pinsel und Schalen werden gewaschen und desinfiziert, Komedonenquetscher gereinigt und sterilisiert, wie in der Lektion [Instrumente nach jeder Kundin](lesson:ve-sinh-dung-cu). Zum Schluss notieren Sie die verwendeten Produkte, die Reaktion der Haut und Ihre Ratschläge in der Kundenkartei und waschen sich die Hände.",
        image: { src: img("don-dep-sau-buoi-cham-soc-da-mat"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen wirft benutzte Handtücher in einen Weidenkorb mit Deckel und Wattepads in einen Treteimer, ein Tablett mit benutzten Pinseln steht getrennt auf dem Wagen" },
      },
    ],
  },
  faq: [
    {
      q: "Wie läuft eine Gesichtsbehandlung im Kosmetikstudio ab?",
      a: "Eine klassische Gesichtsbehandlung umfasst das Vorbereiten von Liege und Arbeitsmaterial, das Lagern der Kundin, das Abschminken von Augen, Lippen und Gesicht, eine zweite Reinigung, einen kurzen Hautcheck, Peeling, warmes Tuch oder Bedampfung, Ausreinigen, wenn die Kosmetikerin dafür ausgebildet ist, Auftragen und Abnehmen einer Maske, Gesichtswasser, Feuchtigkeitspflege und tagsüber Sonnenschutz. Danach folgen Pflegetipps, der nächste Termin und das Aufräumen.",
    },
    {
      q: "Wie werden die Augen bei einer Gesichtsbehandlung richtig abgeschminkt?",
      a: "Ein mit Make-up-Entferner getränktes Pad liegt einige Sekunden auf dem geschlossenen Auge, damit sich die Mascara löst, dann wird sanft nach unten gewischt. Nicht reiben, die Haut nicht ziehen und kein Produkt ins Auge laufen lassen, denn die Haut um das Auge ist sehr dünn. Kundinnen mit Kontaktlinsen nehmen diese vorher heraus.",
    },
    {
      q: "Wie lange bleiben Gesichtsmaske und Peeling auf der Haut?",
      a: "Genau so lange, wie der Hersteller auf dem Produkt angibt, nicht länger. Die Kosmetikerin beobachtet die Haut die ganze Zeit. Brennt es beim Peeling oder rötet sich die Haut schnell, wird es sofort abgenommen, ohne das Ende der Zeit abzuwarten.",
    },
    {
      q: "Darf man ohne Ausbildung ausreinigen?",
      a: "Nein. Falsches Ausreinigen verletzt die Haut und hinterlässt Spuren, deshalb macht es nur, wer dafür ausgebildet ist und wo die Vorschriften es erlauben. Ohne Ausbildung lassen Sie den Schritt weg und notieren das in der Kartei, damit eine qualifizierte Kollegin ihn übernehmen kann.",
    },
    {
      q: "Was sollte man nach einer Gesichtsbehandlung vermeiden?",
      a: "Einige Tage lang zu Hause kein Peeling machen, die Sonne meiden und jeden Morgen Sonnenschutz auftragen. Halten Rötung, Brennen oder Juckreiz an, melden Sie sich sofort bei dem Studio, das die Behandlung gemacht hat.",
    },
    {
      q: "Warum nimmt die Kosmetikerin die Creme mit einem Spatel statt mit den Fingern?",
      a: "Ein Finger im Tiegel verunreinigt den ganzen Tiegel für jede folgende Kundin. Richtig ist, die Creme mit einem sauberen Spatel zu entnehmen, auf den Handrücken zu geben und von dort aufs Gesicht der Kundin aufzutragen.",
    },
  ],
  related: ["spa-facial-hieu-dung", "spa-soi-da", "spa-massage-mat", "ve-sinh-dung-cu"],
};

export default article;

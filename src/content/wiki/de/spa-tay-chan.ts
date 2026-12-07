import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-tay-chan/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "kosmetische-fusspflege-ablauf-paraffinbad",
  lesson: "spa-tay-chan",
  category: "spa",
  title: "Kosmetische Fußpflege im Spa: Ablauf in 14 Schritten mit Fußbad, Massage und Paraffinbad für die Hände",
  metaTitle: "Kosmetische Fußpflege Ablauf: 14 Schritte mit Paraffinbad",
  metaDescription:
    "Kosmetische Fußpflege und Spa-Maniküre Schritt für Schritt: Wanne mit Einlage, Fußbad, Peeling, Nagelhaut, Fersen, Fußmassage, Maske, Handmassage, Paraffin.",
  keyword: "kosmetische Fußpflege Ablauf",
  keywords: [
    "Spa-Pediküre Schritte",
    "Paraffinbad Hände Anleitung",
    "Fußmassage Anleitung",
    "Handmassage Technik",
    "Fersen glätten mit Fußfeile",
    "Fußbad wie lange",
  ],
  excerpt: "Eine Spa-Behandlung für die Füße und danach für die Hände mit Paraffin, Schritt für Schritt und ohne Lack. Mit den Zeiten, die Sie kennen sollten, und sechs typischen Fehlern.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chuyen-vien-cham-soc-tay-cho-khach-ben-cua-so"),
    alt: "Eine Kosmetikerin sitzt an einem kleinen Tisch neben einem Bogenfenster und hält die Hand einer Kundin im weißen Bademantel, die barfuß in einem Sessel auf dem Steinboden sitzt",
  },
  takeaways: [
    "Die ganze Sitzung dauert je nach Behandlung meist **45 Minuten bis eine Stunde**, und es wird nicht lackiert.",
    "Eine neue Einlage in der Fußwanne; Pediküre-Instrumente aus Metall noch im verschlossenen Sterilisationsbeutel, vor der Kundin geöffnet; für jede Kundin neue Einwegfeile und neuer Buffer.",
    "Die Füße etwa fünf bis zehn Minuten in warmem Wasser baden, das Sie am eigenen Handgelenk getestet haben. Gut abtrocknen, auch zwischen den Zehen.",
    "Fersen: **wenig feilen, viel fühlen**. Glatt genügt, keine Klingen, und brennt es bei der Kundin, sind Sie zu weit gegangen.",
    "Paraffin kommt in eine eigene Schale, wird mit dem Pinsel aufgetragen und bleibt nach Herstellerangabe etwa zehn Minuten. Fühlt es sich für die Kundin zu heiß an, sofort aufhören und abziehen.",
  ],
  intro: [
    "Der Ablauf einer kosmetischen Fußpflege im Spa, wie er hier gezeigt wird, hat zwei Hälften: eine Behandlung der Füße und danach eine Behandlung der Hände mit Paraffin. Lackiert wird zu keinem Zeitpunkt. Die ganze Sitzung dauert je nach Behandlung Ihres Studios meist etwa fünfundvierzig Minuten bis eine Stunde, und die beiden Hälften greifen ineinander: Während die Füße der Kundin unter der Maske ruhen, sind Sie schon bei ihren Händen.",
    "Dieser Artikel folgt der Lektion „Spa hand and foot treatments: step by step“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach können Sie die ganze Sitzung in vierzehn Schritten durchführen, vom Einlegen der Wanneneinlage bis zum Schrubben der Wanne, wenn die Kundin gegangen ist. Zeiten und Produkte richten sich nach der Behandlung Ihres Studios und der Anleitung des Herstellers.",
  ],
  sections: [
    {
      id: "bevor-die-fuesse-ins-wasser",
      title: "Bevor die Füße der Kundin ins Wasser kommen",
      blocks: [
        { p: "Drei Dinge sind erledigt, bevor Sie das Wasser einlassen: Eine neue Einlage liegt in der Wanne, die Instrumente sind bereit, und Sie haben die Kundin nach ihrer Gesundheit gefragt. Die Frage nach Diabetes und Durchblutung prägt die ganze Sitzung, denn bei diesen Kundinnen ist das Wasser nur lauwarm, das Bad kürzer, und es gibt kein heißes Paraffin." },
        { p: "Zwei kleine Zusatzfragen machen die Sitzung angenehmer: welchen Duft sie mag und ob sie lieber plaudern oder ruhen möchte." },
        { note: "Öffnen Sie den Sterilisationsbeutel mit den Pediküre-Instrumenten direkt vor der Kundin. Das beruhigt sie, und Sie müssen nichts erklären.", kind: "tip", title: "Aus der Praxis" },
        { p: "Warum eine Wanne mit Einlage trotzdem geschrubbt werden muss, welche Zeichen an den Füßen eine Behandlung ausschließen und wie Sie Kundinnen mit Diabetes behandeln, erklärt der Artikel [Was ist eine Spa-Pediküre](lesson:spa-tay-chan-hieu-dung)." },
      ],
    },
    {
      id: "zeiten",
      title: "Die Zeiten, die Sie kennen sollten: wie lange Fußbad und Paraffinbad dauern",
      blocks: [
        {
          table: {
            head: ["Schritt", "Zeit", "Hinweis"],
            rows: [
              ["Ganze Sitzung", "Etwa 45 Minuten bis eine Stunde", "Je nach Behandlung Ihres Studios"],
              ["Fußbad", "Etwa 5–10 Minuten", "Wie die Behandlung es vorsieht; warm, nicht heiß"],
              ["Fußmaske", "Etwa 10 Minuten", "Nach Herstellerangabe"],
              ["Fingerbad", "Einige Minuten", "Eine Schale mit warmem Wasser"],
              ["Paraffin an den Händen", "Etwa 10 Minuten", "Nach Herstellerangabe; sofort aufhören, wenn es zu heiß ist"],
            ],
          },
        },
        { p: "Das sind die üblichen Werte aus der Lektion. Die richtigen Werte für Ihr Studio stehen in Ihrer Behandlungsbeschreibung und auf den Etiketten der Produkte." },
      ],
    },
    {
      id: "typische-fehler",
      title: "Sechs typische Fehler bei Spa-Pediküre und Spa-Maniküre",
      blocks: [
        {
          table: {
            head: ["Fehler", "Stattdessen"],
            rows: [
              ["Badewasser zu heiß", "Warmes Wasser, zuerst am eigenen Handgelenk getestet"],
              ["Zu lange baden", "Etwa fünf bis zehn Minuten, wie die Behandlung es vorsieht"],
              ["Die Fersen feilen, bis es bei der Kundin brennt", "Ein paar leichte Striche, fühlen, aufhören, wenn es glatt ist"],
              ["In die lebende Haut um den Nagel schneiden", "Nach dem Nagelhautentferner nur sanft zurückschieben"],
              ["Die Feile der vorherigen Kundin wiederverwenden", "Feilen und Buffer sind Einwegartikel: für jede Kundin ein neues Set"],
              ["Vergessen, zwischen den Zehen abzutrocknen", "Zwischen allen Zehen trocknen, denn feuchte Haut dort mögen Pilze besonders"],
            ],
          },
        },
        { p: "Wer diese sechs Fehler vermeidet, gibt der Kundin das Gefühl einer sauberen, sicheren Behandlung." },
      ],
    },
    {
      id: "wanne-und-instrumente",
      title: "Wanne und Instrumente nach jeder Kundin und am Ende des Tages reinigen",
      blocks: [
        { p: "Die Reihenfolge für die Wanne ändert sich nie: Einlage entfernen, mit Seife und Bürste reinigen, abspülen, dann mit der vollen Einwirkzeit laut Etikett desinfizieren. Metallinstrumente werden gereinigt und anschließend sterilisiert, nach dem Ablauf in der Lektion [Instrumente nach jeder Kundin](lesson:ve-sinh-dung-cu). Am Ende des Tages wird gründlicher gereinigt, vor allem ein Whirlpool-Fußbad, so wie der Hersteller es vorgibt." },
        { note: "Die Hygieneregeln hier nehmen die [Hygieneanleitung der Stadt Helsinki](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf) als Beispiel aus Finnland; danach werden Pediküre-Instrumente immer sterilisiert und getrennt aufbewahrt. Die Vorschriften unterscheiden sich von Land zu Land; fragen Sie beim örtlichen Gesundheitsamt nach oder informieren Sie sich über die Regeln Ihres Landes. Klingen nur, wenn Sie dafür ausgebildet sind und sie verwenden dürfen. Dieser Artikel ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Vorschriften sind von Ort zu Ort verschieden" },
      ],
    },
    {
      id: "hinweise-und-notizen",
      title: "Hinweise für die Kundin und Notizen für das nächste Mal",
      blocks: [
        {
          ul: [
            "Hände und Füße jeden Tag eincremen.",
            "Tiefe oder schmerzende Risse an den Fersen oder ein eingewachsener Zehennagel: zu einer Podologin oder einem Podologen gehen.",
          ],
        },
        { p: "In VaraaAi notieren Sie in den internen Notizen der Kundin in Ihrer [Kundenliste](lesson:khach-hang), wie die Haut aussah, welchen Druck sie mag und welche Produkte Sie verwendet haben. Wenn Sie [die Leistung anlegen](lesson:dich-vu), damit sie auf Ihrer Buchungsseite erscheint, wählen Sie eine Dauer, die Zeit zum Schrubben der Wanne nach der Kundin lässt." },
      ],
    },
  ],
  howTo: {
    title: "Spa-Pediküre und Spa-Maniküre: die Schritte in der richtigen Reihenfolge",
    id: "fusspflege-schritte",
    after: "bevor-die-fuesse-ins-wasser",
    lead: "Die vierzehn Schritte folgen der Reihenfolge im Video der Lektion: zuerst die Füße, dann die Hände, während die Füße unter der Maske ruhen, und zum Schluss werden beide fertig gemacht.",
    supplies: [
      "Eine Fußwanne und Einwegeinlagen; eine kleine Schale für das Fingerbad",
      "Pediküre-Instrumente aus Metall, sterilisiert und noch im verschlossenen Beutel",
      "Einwegfeilen und -buffer sowie eine Fußfeile",
      "Ein feines Peeling, Nagelhautentferner, Massagecreme, Feuchtigkeitspflege",
      "Eine Fußmaske, dünne Folie und warme Tücher, wenn die Behandlung sie vorsieht",
      "Paraffin, eine eigene Schale, ein Pinsel, dünne Plastikbeutel und Frotteehandschuhe",
      "Handschuhe, saubere Handtücher, ein Kissen",
    ],
    steps: [
      {
        name: "Sessel, Wanne und Instrumente vorbereiten",
        text: "Desinfizieren Sie Sessel, Tisch und Kissen und legen Sie dann eine neue Einlage in die Fußwanne. Die Pediküre-Instrumente aus Metall sind bereits sterilisiert, liegen noch im verschlossenen Beutel und werden vor der Kundin geöffnet. Feilen und Buffer sind Einwegartikel: für jede Kundin ein neues Set.",
      },
      {
        name: "Die Kundin befragen und das Wasser einlassen",
        text: "Fragen Sie, ob sie Diabetes, Durchblutungsstörungen, Allergien oder Wunden hat; fragen Sie auch, welchen Duft sie mag und ob sie plaudern oder ruhen möchte. Füllen Sie die Wanne mit Einlage mit warmem Wasser und testen Sie es am eigenen Handgelenk: warm, angenehm, nicht heiß. Bei einer Kundin mit Diabetes noch vorsichtiger sein.",
      },
      {
        name: "Die Füße prüfen, dann baden",
        text: "Waschen Sie die Hände und ziehen Sie Handschuhe an. Sehen Sie sich Füße, Sohlen und Zehenzwischenräume genau an. Schuppende oder rissige Haut zwischen den Zehen, verdickte, verfärbte Nägel oder eine Wunde bedeuten: Diese Stelle lassen Sie aus und empfehlen einen Arztbesuch. Ist alles in Ordnung, bitten Sie die Kundin, die Füße in die Wanne zu stellen, und lassen sie etwa fünf bis zehn Minuten baden, wie die Behandlung es vorsieht.",
        image: { src: img("ngam-chan-trong-bon-lot-tui-nuoc-am"), alt: "Die beiden Füße einer Kundin baden in einer weißen Porzellanwanne mit durchsichtiger Einlage, im warmen Wasser schwimmen ein paar weiße Blütenblätter, die Wanne steht auf einem weißen Handtuch", caption: "Wanne mit Einlage, warmes Wasser, etwa fünf bis zehn Minuten." },
      },
      {
        name: "Die Füße peelen",
        text: "Heben Sie einen Fuß auf ein Handtuch. Massieren Sie das Peeling in sanften Kreisen von den Zehen über den Fußrücken bis zum Knöchel ein, an der Ferse gründlicher. Verwenden Sie nur ein feines Peeling wie Zucker oder feines Salz, denn große, scharfe Körner zerkratzen die Haut leicht; verletzte Haut aussparen. In der Wanne abspülen, abtrocknen, dann der andere Fuß.",
        image: { src: img("tay-da-chet-ban-chan-xoa-vong-nhe"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen stützt den Fuß einer Kundin auf einem weißen Handtuch und massiert Peeling in den Fußrücken ein, daneben steht der Tiegel" },
      },
      {
        name: "Die Nagelhaut an den Zehen pflegen",
        text: "Trocknen Sie die Füße ab, auch zwischen den Zehen. Tragen Sie Nagelhautentferner auf, warten Sie so lange, wie der Hersteller angibt, und schieben Sie die Nagelhaut dann mit einem sterilisierten Schieber sanft zurück. Nie in lebende Haut schneiden. Sind die Nägel lang, schneiden Sie sie gerade und runden die Ecken mit der Feile leicht ab, wie im Artikel [Maniküre Anleitung mit Pediküre](lesson:cham-soc-mong-co-ban).",
      },
      {
        name: "Die Fersen glätten",
        text: "Arbeiten Sie mit einer Fußfeile leicht und gleichmäßig, wie der Hersteller es vorgibt. Ein paar Striche, die Haut fühlen, und nur weitermachen, wenn nötig: wenig feilen, viel fühlen. Glatt genügt; die Hornhaut muss nicht ganz weg, und es gibt keine Klingen. Brennt es bei der Kundin, sind Sie zu weit gegangen.",
        image: { src: img("cha-got-chan-bang-ban-cha-nhe-tay"), alt: "Eine Hand im schwarzen Handschuh hält eine Fußfeile an die Ferse der Kundin, die andere Hand stützt den Fuß auf einem cremefarbenen Handtuch", caption: "Leicht und gleichmäßig feilen und nach ein paar Strichen innehalten, um zu fühlen." },
      },
      {
        name: "Die Füße massieren",
        text: "Tragen Sie Massagecreme auf. Streichen Sie lang von den Zehen hinauf zum Knöchel und zur Wade, Richtung Herz. Ziehen Sie mit den Daumen kleine Kreise entlang der Sohle und streichen Sie dann jeden Zeh sanft aus. Fragen Sie, ob der Druck passt, und drücken Sie nie auf Krampfadern. Schließen Sie jeden Fuß mit ein paar langen, langsamer werdenden Streichungen ab und wickeln Sie ihn in ein warmes Tuch, damit die Kundin nicht friert.",
        image: { src: img("massage-ban-chan-vuot-ve-phia-tim"), alt: "Zwei Hände in schwarzen Handschuhen halten den Fuß einer Kundin auf einem cremefarbenen Handtuch, eine auf dem Fußrücken, eine stützt die Ferse, mitten in einer Streichung" },
      },
      {
        name: "Eine Fußmaske auftragen, wenn die Behandlung sie vorsieht",
        text: "Tragen Sie eine Schicht Maske auf, decken Sie die Füße mit dünner Folie ab und wickeln Sie sie dann in warme Tücher, für etwa zehn Minuten nach Herstellerangabe. Während die Kundin entspannt, gehen Sie zu ihren Händen über.",
        image: { src: img("u-mat-na-chan-boc-mang-va-khan-am"), alt: "Die beiden Füße der Kundin sind mit dünner Klarsichtfolie umhüllt, während die Kosmetikerin um jeden Fuß, der auf einem Kissen liegt, ein warmes weißes Tuch wickelt", caption: "Dünne Folie und warme Tücher; die Füße ruhen, während Sie an den Händen arbeiten." },
      },
      {
        name: "Die Hände baden und peelen",
        text: "Baden Sie die Fingerspitzen einige Minuten in einer Schale mit warmem Wasser und trocknen Sie sie dann ab. Peelen Sie leichter als an den Füßen, denn die Haut der Hände ist dünner. Danach schieben Sie die Nagelhaut wie an den Füßen sanft zurück.",
        image: { src: img("ngam-dau-ngon-tay-trong-bat-nuoc-am"), alt: "Die Fingerspitzen einer Kundin baden in einer kleinen weißen Porzellanschale mit warmem Wasser auf einem Steintisch, die andere Hand liegt auf einem cremefarbenen Handtuch, die Kosmetikerin sitzt gegenüber" },
      },
      {
        name: "Die Hände massieren",
        text: "Ziehen Sie die Handschuhe aus und waschen Sie sich die Hände. Streichen Sie mit beiden Daumen über den Handrücken, von den Knöcheln zum Handgelenk. Ziehen Sie sanfte Kreise in der Handfläche und streichen Sie dann jeden Finger von der Wurzel bis zur Spitze aus. Mittlerer Druck, langsam und gleichmäßig. Zum Schluss ein paar lange, langsamer werdende Streichungen vom Handrücken den Unterarm hinauf.",
        image: { src: img("massage-mu-ban-tay-bang-hai-ngon-cai"), alt: "Eine Kosmetikerin hält die Hand einer Kundin auf einem cremefarbenen Handtuch mit beiden Händen, ihre Daumen streichen über den Handrücken, die Kundin entspannt sich im Hintergrund" },
      },
      {
        name: "Paraffin auftragen und die Hände ruhen lassen",
        text: "Prüfen Sie die Temperatur nach Herstellerangabe und testen Sie sie dann am eigenen Handgelenk; Paraffin nur auf unverletzte Haut. Nehmen Sie Paraffin in eine eigene Schale und tauchen Sie die Hand der Kundin nie in das gemeinsame Gerät. Tragen Sie mit dem Pinsel einige Schichten auf Handrücken und Handfläche auf, ziehen Sie einen dünnen Beutel darüber und einen Frotteehandschuh und lassen Sie es etwa zehn Minuten nach Herstellerangabe wirken. Fühlt es sich für die Kundin zu heiß an, sofort aufhören und abziehen.",
        image: { src: img("u-paraffin-tay-boc-tui-va-bao-tay-bong"), alt: "Die beiden Hände einer Kundin liegen auf einem cremefarbenen Handtuch, eine steckt in einem dünnen durchsichtigen Beutel, die andere schon in einem cremefarbenen Frotteehandschuh, den die Kosmetikerin zurechtrückt", caption: "Nach dem Paraffin kommen ein dünner Beutel und dann ein Frotteehandschuh, der die Wärme hält." },
      },
      {
        name: "Das Paraffin abziehen und eincremen",
        text: "Nehmen Sie den Handschuh ab und ziehen Sie das Paraffin in einem Stück ab. Benutztes Paraffin wird entsorgt. Tragen Sie mit sanften Streichungen Handcreme auf. Wickeln Sie dann die Füße aus, nehmen Sie die Maske ab und tragen Sie Fußcreme auf. Werfen Sie einen letzten Blick auf die Haut von Händen und Füßen, ob sie irgendwo gerötet oder gereizt ist.",
        image: { src: img("boc-lop-paraffin-khoi-ban-tay"), alt: "Eine Kosmetikerin zieht eine milchig weiße Paraffinschicht in einem Stück vom Handrücken einer Kundin ab, die Hand liegt auf einem Steintisch" },
      },
      {
        name: "Hinweise geben und Notizen machen",
        text: "Raten Sie der Kundin, Hände und Füße jeden Tag einzucremen. Tiefe oder schmerzende Risse an den Fersen oder ein eingewachsener Zehennagel gehören zu einer Podologin oder einem Podologen. Notieren Sie in den Notizen der Kundin, wie die Haut aussah, welchen Druck sie mag und welche Produkte Sie verwendet haben.",
      },
      {
        name: "Aufräumen",
        text: "Entfernen Sie die Einlage, reinigen Sie die Wanne mit Seife und Bürste, spülen Sie ab und desinfizieren Sie mit der vollen Einwirkzeit laut Etikett. Metallinstrumente werden gereinigt und dann sterilisiert. Handtücher kommen in einen Wäschekorb mit Deckel. Wischen Sie den Sessel ab und [waschen Sie sich die Hände](lesson:rua-tay-gang-tay).",
      },
    ],
  },
  faq: [
    {
      q: "Wie läuft eine kosmetische Fußpflege mit Spa-Maniküre ab?",
      a: "Für die Füße: Wanne mit Einlage vorbereiten, die Kundin nach ihrer Gesundheit fragen, die Füße prüfen, baden, peelen, Nagelhaut pflegen, Fersen glätten, massieren und, wenn vorgesehen, eine Fußmaske auftragen. Für die Hände: Fingerbad, leichtes Peeling, Massage und Paraffin. Die Sitzung endet mit Feuchtigkeitspflege, Hinweisen und dem Aufräumen, und es wird nicht lackiert.",
    },
    {
      q: "Wie lange dauert eine Spa-Pediküre mit Spa-Maniküre?",
      a: "Meist etwa fünfundvierzig Minuten bis eine Stunde, je nach Behandlung des Studios. Darin baden die Füße etwa fünf bis zehn Minuten, und Fußmaske und Paraffin an den Händen dauern nach Herstellerangabe jeweils etwa zehn Minuten.",
    },
    {
      q: "Wie macht man ein Paraffinbad für die Hände im Studio?",
      a: "Die Temperatur nach Herstellerangabe prüfen und am eigenen Handgelenk testen, nur auf unverletzter Haut. Paraffin in eine eigene Schale nehmen, einige Schichten auf Handrücken und Handfläche pinseln, mit einem dünnen Beutel und einem Frotteehandschuh abdecken und etwa zehn Minuten wirken lassen. Dann in einem Stück abziehen, das benutzte Paraffin entsorgen und eincremen.",
    },
    {
      q: "Wie feilt man die Fersen, ohne dass es wehtut?",
      a: "Mit einer Fußfeile leicht und gleichmäßig arbeiten, jeweils ein paar Striche, dann innehalten und die Haut fühlen. Glatte Fersen genügen; die Hornhaut muss nicht ganz weg, und es werden keine Klingen verwendet. Brennt es bei der Kundin, wurde zu viel gefeilt.",
    },
    {
      q: "In welche Richtung streicht man bei einer Fußmassage?",
      a: "Lange Streichungen gehen von den Zehen hinauf zum Knöchel und zur Wade, Richtung Herz. Die Daumen ziehen kleine Kreise entlang der Sohle, danach wird jeder Zeh sanft ausgestrichen. Nie auf Krampfadern drücken und die Kundin fragen, ob der Druck passt.",
    },
    {
      q: "Warum muss man nach dem Fußbad zwischen den Zehen abtrocknen?",
      a: "Feuchte Haut zwischen den Zehen mögen Pilze besonders. Nach dem Bad und nach dem Abspülen des Peelings werden die Füße deshalb gründlich abgetrocknet, zwischen allen Zehen, bevor es weitergeht.",
    },
  ],
  related: ["spa-tay-chan-hieu-dung", "cham-soc-mong-co-ban", "spa-massage-body", "ve-sinh-dung-cu"],
};

export default article;

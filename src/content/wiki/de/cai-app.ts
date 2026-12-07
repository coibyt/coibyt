import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cai-app/${name}.webp`;
const shot = (name: string) => `/wiki/cai-app/en/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "beauty-buchungs-app-installieren",
  lesson: "cai-app",
  category: "booking",
  title: "Buchungs-App installieren: VaraaAi auf Android, iPhone und Computer in wenigen Schritten",
  metaTitle: "Buchungs-App installieren: VaraaAi auf Android und iPhone",
  metaDescription:
    "So installieren Sie die Buchungs-App VaraaAi auf dem Startbildschirm: eine Schaltfläche bei Android und Computer, Safari beim iPhone. Kostenlos, ohne App Store.",
  keyword: "Buchungs-App installieren",
  keywords: [
    "VaraaAi App installieren",
    "Zum Home-Bildschirm hinzufügen iPhone",
    "App ohne Google Play installieren",
    "kostenlose App für Salontermine",
    "VaraaAi auf dem Computer installieren",
    "App für Nageltermine",
  ],
  excerpt: "VaraaAi mit einem Tipp auf Android und Computer oder mit wenigen Tipps auf dem iPhone auf den Startbildschirm holen. Kostenlos und ohne App Store.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("khach-mo-app-varaaai-tren-dien-thoai-o-quan-ca-phe"),
    alt: "Eine blonde Frau mit pflaumenfarbenem Schal sitzt am Fenster eines Cafés und hält neben einer Tasse Kaffee ihr Handy in beiden Händen",
  },
  takeaways: [
    "Die VaraaAi-App wird **direkt aus dem Browser** unter varaaai.com/app installiert, ohne Google Play oder App Store, und sie ist kostenlos.",
    "**Android und Computer:** Seite in Chrome, Edge oder Samsung Internet öffnen, auf „Install the app“ drücken und dann im Browser „Installieren“ wählen.",
    "**iPhone und iPad:** Seite in Safari öffnen, auf Teilen tippen, „Zum Home-Bildschirm“ wählen und mit „Hinzufügen“ bestätigen.",
    "Die App aktualisiert sich zusammen mit der Website, eine neue Version herunterladen müssen Sie nie.",
    "Die Adresse müssen Sie sich nicht merken: Unten auf jeder VaraaAi-Seite gibt es Schaltflächen für Android, iPhone und Computer.",
  ],
  intro: [
    "Wer oft Nägel, einen Haarschnitt oder Wimpern online bucht, sollte die Buchungs-App installieren: Browser öffnen und Adresse eintippen entfällt. Bei VaraaAi braucht das auf Android einen Tipp, auf dem iPhone wenige Tipps und gar keinen App Store.",
    "Diese Anleitung folgt der Lektion „Install the VaraaAi app“ der VaraaAi Academy. Sie erfahren, welchen Browser Sie auf welchem Gerät nehmen, welche Schaltflächen Sie drücken und was zu tun ist, wenn die Schaltfläche zum Installieren nicht erscheint.",
  ],
  sections: [
    {
      id: "was-die-app-ist",
      title: "Was die VaraaAi-App ist und warum sie sich lohnt",
      blocks: [
        { p: "Die VaraaAi-App ist varaaai.com selbst, mit eigenem Symbol auf dem Startbildschirm Ihres Handys, sodass sie sich wie jede andere App öffnet. Weil sie direkt aus dem Browser installiert wird, finden Sie sie weder in Google Play noch im App Store, und ein Konto bei einem App Store brauchen Sie nicht." },
        { p: "Die Installationsseite nennt vier Gründe, alle für Menschen, die regelmäßig buchen:" },
        {
          ul: [
            "**In Sekunden buchen:** App öffnen, Ihre Salons sind gleich da; Zeit wählen und buchen, ohne eine Adresse einzutippen.",
            "**Terminerinnerungen:** Erinnerungen, Bestätigungen und Änderungen Ihres Salons kommen direkt aufs Handy.",
            "**Angebote der Salons, denen Sie folgen:** Aktionen, neue Looks und Neuigkeiten erscheinen in Ihrem Feed.",
            "**Immer aktuell:** Die App aktualisiert sich mit der Website, nichts muss neu heruntergeladen werden, und laut Installationsseite braucht sie keinen Speicherplatz.",
          ],
        },
        { img: { src: shot("why-install-the-app"), alt: "Englische Ansicht des Abschnitts mit den Gründen für die App auf einem Tablet, mit den Karten für schnelles Buchen und Terminerinnerungen", caption: "„Why install the app?“ auf der Installationsseite von VaraaAi. Die Bildschirmfotos zeigen die englische Version; die deutsche Ansicht ist genauso aufgebaut, und diese Seite erscheint dort ebenfalls auf Englisch." } },
        { p: "Ohne App können Sie wie gewohnt im Browser einen [Beauty-Termin online buchen](lesson:dat-lich-online). Die App verkürzt nur den Weg: ein Tipp auf das Symbol statt Browser öffnen, Adresse tippen und auf die Seite warten." },
      ],
    },
    {
      id: "richtiger-browser",
      title: "Den richtigen Browser für Ihr Gerät wählen",
      blocks: [
        { p: "Das Einzige, worauf es ankommt, ist der richtige Browser. Wenn jemand die Schaltfläche zum Installieren nicht sieht, liegt es meistens daran, dass die Seite in einem anderen Browser geöffnet wurde als dem, den die Anleitung nennt." },
        {
          table: {
            head: ["Gerät", "Browser", "Was Sie drücken"],
            rows: [
              ["Android-Handy", "Chrome, Edge oder Samsung Internet", "„Install the app“, dann „Installieren“"],
              ["Computer", "Chrome oder Edge", "„Install the app“, dann „Installieren“"],
              ["iPhone und iPad", "Safari", "Teilen, „Zum Home-Bildschirm“, dann „Hinzufügen“"],
            ],
          },
        },
        { note: "Tippen Sie einen VaraaAi-Link in einer Messenger- oder Social-Media-App an, öffnet sich die Seite oft im eingebauten Browser dieser App. Öffnen Sie varaaai.com/app dann noch einmal in Safari (iPhone) oder Chrome (Android), bevor Sie installieren.", kind: "tip", title: "Link aus einer anderen App geöffnet" },
        { note: "Die Bestätigungen „Installieren“, „Zum Home-Bildschirm“ und „Hinzufügen“ kommen von Ihrem Browser beziehungsweise Ihrem iPhone, nicht von VaraaAi. Auf einem Gerät mit deutscher Systemsprache erscheinen sie deshalb auf Deutsch, auch wenn die Installationsseite selbst englisch beschriftet ist.", kind: "info", title: "Deutsche und englische Beschriftungen" },
      ],
    },
    {
      id: "schaltflaechen-unten",
      title: "Die Adresse der Installationsseite vergessen?",
      blocks: [
        { p: "varaaai.com/app müssen Sie nicht auswendig kennen. Scrollen Sie auf einer beliebigen VaraaAi-Seite ganz nach unten: Dort steht der Kasten „VaraaAi-App laden“ mit drei Schaltflächen für Android, iPhone und Computer, jeweils mit „Installieren auf“ beschriftet. Drücken Sie die für Ihr Gerät, ohne zur Startseite zurückzugehen oder ein Menü zu durchsuchen." },
        { img: { src: shot("install-buttons-at-bottom-of-every-page"), alt: "Englische Ansicht des App-Kastens unten auf einer Seite mit drei dunklen Schaltflächen zum Installieren auf Android, iPhone und Computer", caption: "Die drei Schaltflächen zum Installieren stehen unten auf jeder VaraaAi-Seite." } },
        { p: "Auf der Installationsseite gibt es außerdem einen QR-Code unter der Zeile „On a computer?“. Sehen Sie sich VaraaAi am Computer an, möchten die App aber aufs Handy, scannen Sie den Code mit der Handykamera: Die Installationsseite öffnet sich auf dem Handy, ohne dass Sie die Adresse abtippen." },
      ],
    },
    {
      id: "typische-situationen",
      title: "Typische Situationen beim Installieren der VaraaAi-App",
      blocks: [
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Sie haben in Google Play oder im App Store gesucht und nichts gefunden", "Die App steht nicht in den App Stores. Öffnen Sie varaaai.com/app im Browser und installieren Sie sie dort"],
              ["Android: Sie haben „Install the app“ gedrückt, aber der Browser fragt nichts", "Prüfen Sie, ob Sie in Chrome, Edge oder Samsung Internet sind. Falls nicht, öffnen Sie die Seite in einem dieser drei"],
              ["iPhone: „Zum Home-Bildschirm“ fehlt", "Prüfen Sie, ob Sie in Safari sind, und scrollen Sie im Teilen-Menü nach unten: Die Option steht unter der ersten Reihe"],
              ["Sie wissen nicht, welche Schaltfläche Teilen ist", "Das Quadrat mit dem Pfeil nach oben, unten im Safari-Bildschirm"],
              ["Sie möchten die App auf dem Computer zu Hause oder am Empfang", "varaaai.com/app in Chrome oder Edge öffnen und wie bei Android vorgehen"],
              ["Die App ist installiert, aber Sie finden sie nicht", "Suchen Sie auf dem Startbildschirm nach dem VaraaAi-Symbol"],
            ],
          },
        },
      ],
    },
    {
      id: "nach-der-installation",
      title: "Die App nach der Installation nutzen",
      blocks: [
        { p: "Tippen Sie auf das VaraaAi-Symbol, und die App öffnet sich mit allem, was Sie von der Website kennen. Haben Sie noch kein Konto, [erstellen Sie einmal ein Konto und melden Sie sich an](lesson:tai-khoan), damit Ihre Buchungen, Treuekarten und Nachrichten mit Salons Ihnen folgen." },
        { p: "Am häufigsten werden Sie danach bei Ihrem Stammsalon buchen und unter [Meine Buchungen](lesson:lich-hen-cua-toi) die Uhrzeit Ihres Termins nachsehen. Wenn Sie [einem Salon folgen](lesson:theo-doi-salon), warten seine Angebote und neuen Looks in Ihrem Feed, sobald Sie die App öffnen." },
        { note: "Sie führen einen Salon? Ihre Kundinnen und Kunden installieren die App genau mit den Schritten dieser Anleitung. Unter [VaraaAi für Salons](/business) bringen Sie Ihren Salon kostenlos zu VaraaAi.", kind: "info", title: "Für Salonbetreiber" },
      ],
    },
  ],
  howTo: {
    title: "Die Buchungs-App VaraaAi installieren: die Schritte",
    id: "installations-schritte",
    after: "richtiger-browser",
    lead: "Die ersten zwei Schritte gelten für Android und Computer, die nächsten zwei für iPhone und iPad. Machen Sie nur den Teil, der zu Ihrem Gerät passt.",
    steps: [
      {
        name: "Android und Computer: Installationsseite öffnen",
        text: "Öffnen Sie [varaaai.com/app](/app) in Chrome, Edge oder Samsung Internet. Der Abschnitt „Install in 3 steps“ zeigt die Reihenfolge für jedes Gerät, sodass Sie lesen und gleichzeitig tippen können.",
        image: { src: shot("install-in-3-steps-android-and-computer"), alt: "Englische Ansicht des Abschnitts mit den drei Installationsschritten, die Anleitung für Android und Computer golden hervorgehoben" },
      },
      {
        name: "Auf „Install the app“ drücken und „Installieren“ wählen",
        text: "Drücken Sie oben auf der Seite die Schaltfläche „Install the app“. Ihr Browser bittet um Bestätigung; wählen Sie „Installieren“. Das VaraaAi-Symbol erscheint sofort auf dem Startbildschirm, und für Android und Computer ist alles erledigt.",
        image: { src: shot("press-install-the-app-android"), alt: "Englische Installationsseite der VaraaAi-App auf einem Tablet mit der golden hervorgehobenen Schaltfläche zum Installieren" },
      },
      {
        name: "iPhone und iPad: in Safari öffnen und auf Teilen tippen",
        text: "Öffnen Sie [varaaai.com/app](/app) in Safari. Tippen Sie auf die Teilen-Schaltfläche, das Quadrat mit dem Pfeil nach oben unten im Bildschirm. Von unten schiebt sich ein Menü mit Optionen herein.",
        image: { src: shot("iphone-tap-share-button-safari"), alt: "Englische Anleitung für iPhone und iPad auf der Installationsseite, die Zeile zum Tippen auf die Teilen-Schaltfläche golden hervorgehoben" },
      },
      {
        name: "„Zum Home-Bildschirm“ wählen und „Hinzufügen“ tippen",
        text: "Scrollen Sie im Menü nach unten, bis „Zum Home-Bildschirm“ erscheint, und tippen Sie darauf. Bestätigen Sie mit „Hinzufügen“. Das VaraaAi-Symbol liegt nun auf Ihrem Startbildschirm wie jede andere App.",
        image: { src: shot("iphone-add-to-home-screen"), alt: "Englische Anleitung für iPhone und iPad, die Zeile zum Hinzufügen zum Home-Bildschirm und Bestätigen golden hervorgehoben" },
      },
      {
        name: "Die App vom Startbildschirm öffnen",
        text: "Suchen Sie das VaraaAi-Symbol auf dem Startbildschirm und tippen Sie darauf. Ab jetzt kommen Sie ohne Browser direkt zu VaraaAi, und bis zur nächsten Buchung sind es nur wenige Tipps.",
      },
    ],
  },
  faq: [
    {
      q: "Ist die VaraaAi-App kostenlos?",
      a: "Ja. Die VaraaAi-App ist kostenlos und wird direkt unter varaaai.com/app installiert. Auch Salons suchen und buchen ist bei VaraaAi für Kundinnen und Kunden kostenlos.",
    },
    {
      q: "Warum finde ich VaraaAi nicht in Google Play oder im App Store?",
      a: "Weil die App nicht über die App Stores veröffentlicht wird. Sie installieren sie aus dem Browser: varaaai.com/app öffnen und bei Android und Computer auf „Install the app“ drücken, beim iPhone die Teilen-Schaltfläche in Safari nutzen.",
    },
    {
      q: "Wie installiere ich die VaraaAi-App auf dem iPhone?",
      a: "Öffnen Sie varaaai.com/app in Safari. Tippen Sie auf Teilen, das Quadrat mit dem Pfeil nach oben unten im Bildschirm, scrollen Sie zu „Zum Home-Bildschirm“ und tippen Sie auf „Hinzufügen“.",
    },
    {
      q: "Muss die App aktualisiert werden, und braucht sie Speicherplatz?",
      a: "Die App aktualisiert sich zusammen mit der Website, Sie haben also immer die neueste Version, ohne etwas neu herunterzuladen. Laut der Installationsseite von VaraaAi braucht sie keinen Speicherplatz.",
    },
    {
      q: "Kann ich auch ohne App buchen?",
      a: "Ja. Sie können wie gewohnt in jedem Browser auf varaaai.com buchen. Die App öffnet sich nur schneller vom Startbildschirm und bringt Terminerinnerungen aufs Handy.",
    },
    {
      q: "Kann ich die VaraaAi-App auf dem Computer installieren?",
      a: "Ja. Öffnen Sie varaaai.com/app in Chrome oder Edge, drücken Sie „Install the app“ und wählen Sie „Installieren“, wenn der Browser fragt, genau wie bei Android.",
    },
  ],
  related: ["dat-lich-online", "tai-khoan", "lich-hen-cua-toi", "theo-doi-salon"],
};

export default article;

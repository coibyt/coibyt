import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-waxing-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "heisswachs-oder-warmwachs-waxing",
  lesson: "spa-waxing-hieu-dung",
  category: "spa",
  title: "Heißwachs oder Warmwachs: welches Wachs wofür, wer nicht gewaxt wird und die Pflege danach",
  metaTitle: "Heißwachs oder Warmwachs: wer nicht waxen sollte, Pflege",
  metaDescription:
    "Heißwachs oder Warmwachs erklärt: nötige Haarlänge, Wachstemperatur, wer nicht gewaxt wird, warum nie senkrecht abgezogen wird und was nach dem Waxing tabu ist.",
  keyword: "Heißwachs oder Warmwachs",
  keywords: [
    "was ist Waxing",
    "wie lang müssen Haare zum Waxen sein",
    "wer darf nicht waxen",
    "Waxing bei Isotretinoin",
    "nach dem Waxing beachten",
    "eingewachsene Haare nach Waxing",
    "Verbrennung durch Wachs",
  ],
  excerpt: "Waxing in Eile verbrennt, schürft und rötet die Haut; richtig gemacht, schmerzt es weniger und hinterlässt glatte Haut. Dieser Artikel erklärt die kleinen Gewohnheiten, die den Unterschied machen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chuyen-vien-thoa-sap-wax-long-chan-cho-khach"),
    alt: "Eine Kosmetikerin mit schwarzen Handschuhen verteilt mit einem Holzspatel Wachs auf dem Unterschenkel einer Kundin unter einem weißen Handtuch, neben einem Wachswärmer auf einem Marmorwagen",
  },
  takeaways: [
    "Warmwachs (Streifenwachs) wird mit Vliesstreifen abgezogen und passt zu großen Flächen wie Beinen und Armen. **Heißwachs** (Hartwachs) braucht keinen Streifen, haftet weniger an der Haut und passt zu Achseln, Augenbrauen und Oberlippe.",
    "Testen Sie das Wachs vor jeder Kundin an der Innenseite Ihres eigenen Handgelenks, dann an einer kleinen Stelle der Kundin. Zu heiß verbrennt, zu kühl zerrt an der Haut.",
    "Wer **Isotretinoin** nimmt, wird nicht gewaxt. Kürzliches Peeling oder Laser, Sonnenbrand, verletzte Haut, Fieberbläschen, Ausschlag, Krampfadern: diese Stelle nicht waxen.",
    "Warmwachs wird in Wuchsrichtung aufgetragen und gegen die Wuchsrichtung abgezogen, flach und fast parallel zur Haut. Nie senkrecht nach oben ziehen.",
    "Kein Doppeleintauchen: Ein Spatel, der die Kundin berührt hat, kommt nie zurück in den Topf.",
  ],
  intro: [
    "Heißwachs oder Warmwachs: Das ist die erste Entscheidung bei jedem Waxing. Das Prinzip selbst ist einfach: Warmes Wachs kommt auf die Haut, umschließt die Haare und wird abgezogen. Im Studio ist Waxing aber die Leistung, die in Eile am ehesten verbrennt, aufschürft oder rötet. Richtig gemacht, schmerzt es weniger, die Haut wird glatt, und die Kundin kommt wieder.",
    "Dieser Artikel folgt der Lektion „Waxing: understand it for less pain and safe skin“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Es ist die Theoriehälfte des Themas. Danach wissen Sie, welches Wachs zu welchem Bereich passt, wer nicht gewaxt wird, warum die Zugrichtung zählt und was Sie der Kundin danach sagen. Die Schritte für Unterschenkel, Achseln und Augenbrauen beschreibt der Artikel [Waxing Anleitung](lesson:spa-waxing). Intimwaxing wird hier nicht behandelt.",
  ],
  sections: [
    {
      id: "warmwachs-heisswachs",
      title: "Warmwachs und Heißwachs: der Unterschied",
      blocks: [
        { p: "Im Studio werden zwei Hauptarten von Wachs verwendet. Sie unterscheiden sich darin, wie sie aufgetragen und abgenommen werden, und damit in den Bereichen, zu denen sie passen. Die Namen sind nicht einheitlich: Warmwachs heißt auch Weich- oder Streifenwachs, Heißwachs auch Hart- oder Filmwachs." },
        {
          table: {
            head: ["Vergleich", "Warmwachs (Streifenwachs)", "Heißwachs (Hartwachs)"],
            rows: [
              ["Auftrag", "Eine sehr dünne Schicht", "Dicker"],
              ["Abnahme", "Ein Vliesstreifen wird angedrückt und abgezogen", "Ohne Streifen: Es erstarrt und wird an der Kante abgehoben"],
              ["Eigenschaft", "Schnell", "Umschließt das Haar, haftet weniger an der Haut"],
              ["Passt zu", "Großen Flächen wie Beinen und Armen", "Kleinen Bereichen mit dünner Haut: Achseln, Augenbrauen, Oberlippe"],
            ],
          },
        },
        { img: { src: img("sap-mem-va-sap-cung-wax-long"), alt: "Zwei Wachstöpfe nebeneinander auf einer Steinfläche: links honigfarbenes Warmwachs mit einem Stapel Vliesstreifen, rechts rosa Heißwachs mit einem erstarrten Wachsstück", caption: "Links Warmwachs, das mit Streifen verwendet wird. Rechts Heißwachs, das zu einem Stück erstarrt, das man abhebt." } },
        { p: "Jedes Wachs ist anders, deshalb richten sich Temperatur, Zeit und Anwendung immer nach der Anleitung des Herstellers." },
      ],
    },
    {
      id: "wachstemperatur",
      title: "Die Wachstemperatur: Sicherheitsregel Nummer eins",
      blocks: [
        { p: "Zwei Unfälle sind sehr häufig, und beide beginnen am Wachstopf. Im Studio ist viel los, das Wachs ist zu heiß, die Kosmetikerin testet nicht und trägt es direkt auf das Bein der Kundin auf: Die Kundin zuckt zusammen und hat einen roten, brennenden Streifen. Oder umgekehrt: Das Wachs ist abgekühlt, die Kosmetikerin zieht langsam und senkrecht nach oben, die Haut wird mitgezogen, und am nächsten Tag ist sie blau und aufgeschürft." },
        { p: "Jedes Wachs hat seine eigene Arbeitstemperatur, die in der Herstelleranleitung steht. Verlassen Sie sich nicht nur auf Ihre Augen. Vor jeder Kundin:" },
        {
          ol: [
            "Mit einem neuen Spatel etwas Wachs nehmen und an der Innenseite des eigenen Handgelenks testen.",
            "Eine kleine Stelle auf der Haut der Kundin testen.",
            "Die Kundin fragen, ob es sich zu heiß anfühlt.",
          ],
        },
        { img: { src: img("thu-nhiet-do-sap-wax-tren-co-tay"), alt: "Eine Hand im schwarzen Handschuh hält einen Holzspatel mit gelbem Wachs und tupft etwas davon auf die Innenseite des anderen Handgelenks, daneben ein warmer Wachstopf", caption: "Zuerst an der Innenseite des eigenen Handgelenks testen, dann auf der Haut der Kundin." } },
        { p: "Wachs mit der richtigen Temperatur ist warm und fließt gleichmäßig wie Honig. Zu heiß verbrennt es. Zu kühl zerrt es an der Haut und schmerzt." },
      ],
    },
    {
      id: "haarlaenge",
      title: "Wie lang müssen die Haare zum Waxen sein, und wie wird die Haut vorbereitet",
      blocks: [
        { p: "Das Haar muss lang genug sein, damit das Wachs es greifen kann, meist etwa einen halben Zentimeter, ungefähr so lang wie ein Reiskorn." },
        {
          ul: [
            "**Zu kurz,** und das Wachs hält das Haar nicht. Hat die Kundin sich gerade rasiert, vereinbaren Sie einen Termin in einigen Wochen.",
            "**Zu lang,** und es wird vorher gekürzt, damit es weniger schmerzt.",
            "**Die Haut muss sauber und trocken sein:** keine Creme, kein Öl, kein Schweiß. Wischen Sie sie mit einem Pre-Wax-Reiniger nach Herstellerangabe ab.",
          ],
        },
      ],
    },
    {
      id: "wer-nicht",
      title: "Wer darf nicht waxen: Medikamente, Hautzustände und Gesundheit",
      blocks: [
        { p: "Fragen Sie vor dem Waxing immer nach Medikamenten, auch bei Stammkundinnen. Manche Medikamente machen die Haut so dünn und empfindlich, dass das Wachs sie abreißen kann." },
        {
          table: {
            head: ["Situation", "Was Sie tun"],
            rows: [
              ["Nimmt das Aknemedikament Isotretinoin", "Kein Waxing"],
              ["Hat Isotretinoin vor Kurzem abgesetzt", "Die Wartezeit beträgt meist etwa sechs Monate. Die Kundin fragt ihre Ärztin oder ihren Arzt, ab wann Waxing wieder sicher ist"],
              ["Verwendet Retinoidcremes oder Peeling-Säuren", "Den behandelten Bereich nicht waxen; den Rat des Wachsherstellers und der verschreibenden Ärztin befolgen"],
              ["Kürzlich Peeling oder Laser, Sonnenbrand, verletzte Haut, Fieberbläschen, Ausschlag", "Diese Stelle nicht waxen"],
              ["Krampfadern", "Nicht darüber waxen"],
              ["Diabetes, schlechte Durchblutung, dünne Haut mit leichten blauen Flecken, Blutverdünner", "Die Haut heilt langsamer: sehr vorsichtig arbeiten und vorher ärztlichen Rat empfehlen"],
            ],
          },
        },
        { p: "Zu Isotretinoin verweist die Lektion auf die [Medikamenteninformation des britischen NHS](https://www.nhs.uk/medicines/isotretinoin-capsules/common-questions-about-isotretinoin-capsules/): kein Waxing während der Behandlung. Eine Kosmetikerin stellt keine Diagnosen. Im Zweifel nicht waxen. Wie Sie höflich ablehnen, beschreibt die Lektion [Wann Sie eine Kundin nicht behandeln](lesson:khi-nao-khong-lam) ausführlicher." },
        { img: { src: img("tu-van-khach-truoc-khi-wax-long"), alt: "Eine blonde Kundin im cremefarbenen Bademantel sitzt auf der Kante einer Spa-Liege und reicht der ihr gegenübersitzenden Kosmetikerin eine Cremetube", caption: "Fragen Sie nach Medikamenten und Hautpflege, bevor Sie den Wachswärmer einschalten." } },
        { h3: "Bei Neukundinnen einen Verträglichkeitstest machen" },
        { p: "Bei einer Neukundin, bei empfindlicher Haut oder bekannten Allergien machen Sie zuerst einen Verträglichkeitstest. Viele Wachse enthalten Kolophonium, auf das manche Menschen allergisch reagieren. Testen Sie ein kleines Stück an einer unauffälligen Stelle, meist am Vortag oder wie der Hersteller es angibt. Auch ein Test ohne Rötung ist keine Garantie. Siehe auch die Lektion [Allergien und Chemikalien](lesson:di-ung-hoa-chat)." },
      ],
    },
    {
      id: "auftragen-abziehen",
      title: "Mit der Wuchsrichtung auftragen, gegen sie abziehen",
      blocks: [
        { p: "Bei der Waxing-Technik zählt die Richtung am meisten. Warmwachs wird in Wuchsrichtung aufgetragen. Abgezogen wird gegen die Wuchsrichtung: schnell und entschlossen, flach an der Haut und fast parallel zu ihr." },
        { img: { src: img("loi-giat-giay-wax-thang-len"), alt: "Eine Kosmetikerin zieht einen Wachsstreifen senkrecht nach oben vom Unterschenkel einer Kundin, die andere Hand ist erhoben und hält die Haut nicht, ein Technikfehler", caption: "Der Fehler, den Sie vermeiden: senkrecht nach oben ziehen, ohne die Haut zu spannen. Die Haut wird mitgezogen, bekommt leicht blaue Flecken und Schürfungen, und Haare brechen ab." } },
        {
          ul: [
            "**Nie senkrecht nach oben ziehen.** Die Haut wird mitgezogen, bekommt leicht blaue Flecken und Schürfungen, und die Haare brechen auf halber Höhe ab.",
            "**Die andere Hand spannt immer die Haut,** direkt neben dem Wachs. Gespannte Haut schmerzt weniger und wird nicht mitgezogen.",
            "**Gleich nach dem Abziehen die Handfläche** einige Sekunden auf die gewachste Stelle legen. Das Brennen lässt spürbar nach.",
            "**Höchstens zwei Durchgänge mit Warmwachs auf derselben Stelle.** Einzelne Haare zupfen Sie lieber, statt erneut zu waxen.",
            "**In der Achsel** wachsen die Haare in mehrere Richtungen; arbeiten Sie in kleinen Abschnitten, jeweils nach der eigenen Wuchsrichtung.",
          ],
        },
      ],
    },
    {
      id: "hygiene",
      title: "Hygiene beim Waxing: kein Doppeleintauchen",
      blocks: [
        { p: "Ein Spatel, der die Haut der Kundin berührt hat, kommt nie zurück in den Wachstopf. Für jedes Eintauchen ein neuer Spatel. Sonst wird der Topf zu einem Ort, an dem Bakterien von einer Kundin zur nächsten wandern." },
        { img: { src: img("bo-que-da-dung-lay-que-moi-khi-wax"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen wirft einen Holzspatel mit Wachsresten in einen Abfalleimer mit Deckel, die andere Hand nimmt einen neuen aus einem Glas neben dem Wachstopf", caption: "Der benutzte Spatel kommt in einen Eimer mit Deckel; für das nächste Eintauchen ein neuer Spatel." } },
        {
          ul: [
            "Herausgenommenes Wachs kommt nie zurück in den Topf.",
            "Handschuhe, frisches Liegenpapier, Einwegstreifen.",
            "Die Kundin bleibt bedeckt, nur der Bereich, der gewaxt wird, ist frei.",
            "Gesicht und Augenbrauen: Heißwachs, eine winzige Menge, sorgfältig aufgetragen und mit viel Abstand zum Auge.",
          ],
        },
        { p: "Händewaschen und Handschuhe behandelt die Lektion [Händehygiene und Handschuhe](lesson:rua-tay-gang-tay). Intimwaxing ist eine eigene Technik mit eigener Ausbildung und nicht Teil dieses Artikels." },
        { note: "Die Vorschriften für kosmetische Arbeit unterscheiden sich von Land zu Land. Fragen Sie beim örtlichen Gesundheitsamt nach oder informieren Sie sich über die Regeln Ihres Landes. Dieser Artikel ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Vorschriften sind von Land zu Land verschieden" },
      ],
    },
    {
      id: "nach-dem-waxing",
      title: "Was nach dem Waxing tabu ist, eingewachsene Haare und Verbrennungen",
      blocks: [
        { p: "Nach dem Waxing sind leichte Rötungen und ein paar kleine Pünktchen an den Haarfollikeln normal und klingen meist innerhalb weniger Stunden ab." },
        { img: { src: img("da-do-nhe-cham-nho-sau-khi-wax-long"), alt: "Nahaufnahme eines frisch gewaxten Unterschenkels einer Frau auf einer Spa-Liege, die Haut ist leicht rosa mit kleinen roten Pünktchen an den Follikeln", caption: "Leichte Rötung und kleine Pünktchen an den Follikeln direkt nach dem Waxing sind eine normale Reaktion." } },
        { h3: "Ungefähr am ersten Tag" },
        { p: "Raten Sie der Kundin, auf Sonnenbaden, Sauna, sehr heiße Bäder und parfümierte Produkte zu verzichten, nach dem Achselwaxing auch auf Deo. Gibt der Wachshersteller eigene Pflegehinweise, gelten diese." },
        { h3: "Eingewachsene Haare" },
        { p: "Danach fragen Kundinnen oft. Nach einigen Tagen ganz sanft peelen und regelmäßig eincremen. Nicht ausdrücken, nicht herauszupfen. Ist die Stelle geschwollen, schmerzhaft oder eitrig, raten Sie ihr zum Arztbesuch." },
        { h3: "Wenn das Wachs verbrennt oder die Haut abreißt" },
        { p: "Bei einer Verbrennung durch Wachs: sofort etwa zwanzig Minuten unter kühlem, fließendem Wasser kühlen. Das rät auch der [NHS zur Behandlung von Verbrennungen](https://www.nhs.uk/conditions/burns-and-scalds/treatment/), und es steht in der Lektion [Zwischenfälle im Studio](lesson:xu-ly-su-co). Hat sich Haut abgelöst: aufhören, diese Stelle nicht erneut waxen und notieren." },
        { img: { src: img("lam-mat-vet-bong-sap-duoi-voi-nuoc"), alt: "Eine Hand im schwarzen Handschuh hält den Unterarm einer Kundin unter kühles, fließendes Wasser über einem Steinbecken, an der Innenseite des Handgelenks ist eine rote Stelle", caption: "Bei einer Verbrennung: etwa zwanzig Minuten unter kühlem, fließendem Wasser kühlen." } },
        { p: "In VaraaAi notieren Sie in den internen Notizen der Kundin in Ihrer [Kundenliste](lesson:khach-hang) das verwendete Wachs, die gewaxten Bereiche und die Reaktion der Haut, damit beim nächsten Besuch jede Kollegin Bescheid weiß." },
      ],
    },
  ],
  faq: [
    {
      q: "Was ist der Unterschied zwischen Heißwachs und Warmwachs?",
      a: "Warmwachs, auch Streifenwachs genannt, wird in einer sehr dünnen Schicht aufgetragen, ein Vliesstreifen wird angedrückt und abgezogen; es ist schnell und passt zu großen Flächen wie Beinen und Armen. Heißwachs, auch Hartwachs genannt, wird dicker aufgetragen, braucht keinen Streifen, erstarrt und wird an der Kante abgehoben. Es umschließt das Haar und haftet weniger an der Haut, deshalb passt es zu kleinen Bereichen mit dünner Haut wie Achseln, Augenbrauen und Oberlippe.",
    },
    {
      q: "Was ist Waxing?",
      a: "Waxing ist Haarentfernung mit Wachs: Warmes Wachs wird in Wuchsrichtung auf die Haut aufgetragen und gegen die Wuchsrichtung abgezogen. Im Studio gibt es zwei Hauptarten, Warmwachs mit Streifen und Heißwachs ohne. Richtig gemacht, schmerzt es weniger und hinterlässt glatte Haut.",
    },
    {
      q: "Wie lang müssen die Haare zum Waxen sein?",
      a: "Meist etwa einen halben Zentimeter, ungefähr so lang wie ein Reiskorn, damit das Wachs sie greifen kann. Nach einer Rasur einige Wochen warten, bis die Haare nachgewachsen sind. Sehr lange Haare werden vor dem Waxing gekürzt, damit es weniger schmerzt.",
    },
    {
      q: "Darf man sich während einer Aknebehandlung mit Isotretinoin waxen lassen?",
      a: "Nein. Das Medikament macht die Haut dünn und empfindlich, das Wachs kann sie abreißen, und der britische NHS rät während der Behandlung vom Waxing ab. Nach dem Absetzen beträgt die Wartezeit meist etwa sechs Monate; fragen Sie Ihre Ärztin oder Ihren Arzt, ab wann Waxing wieder sicher ist.",
    },
    {
      q: "Was sollte man nach dem Waxing vermeiden?",
      a: "Ungefähr am ersten Tag auf Sonnenbaden, Sauna, sehr heiße Bäder und parfümierte Produkte verzichten, nach dem Achselwaxing auch auf Deo. Leichte Rötung und kleine Pünktchen an den Follikeln sind normal und klingen meist innerhalb weniger Stunden ab. Gibt der Wachshersteller eigene Hinweise, gelten diese.",
    },
    {
      q: "Was hilft gegen eingewachsene Haare nach dem Waxing?",
      a: "Nach einigen Tagen ganz sanft peelen und regelmäßig eincremen. Nicht ausdrücken und nicht herauszupfen. Wird die Stelle geschwollen, schmerzhaft oder eitrig, gehen Sie zur Ärztin oder zum Arzt.",
    },
  ],
  related: ["spa-waxing", "khi-nao-khong-lam", "di-ung-hoa-chat", "xu-ly-su-co"],
};

export default article;

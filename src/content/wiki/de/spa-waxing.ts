import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/spa-waxing/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "beine-waxen-achseln-augenbrauen-anleitung",
  lesson: "spa-waxing",
  category: "spa",
  title: "Beine waxen, Achseln und Augenbrauen: Anleitung in 14 Schritten mit Warmwachs und Heißwachs",
  metaTitle: "Beine waxen, Achseln, Augenbrauen: Anleitung in 14 Schritten",
  metaDescription:
    "Beine waxen Schritt für Schritt im Studio: Vorbereitung, Beratung, Temperaturtest, Warmwachs am Unterschenkel, richtig abziehen, Heißwachs an Achseln und Brauen.",
  keyword: "Beine waxen",
  keywords: [
    "Waxing Anleitung",
    "Warmwachs mit Vliesstreifen Beine",
    "Achseln waxen mit Heißwachs",
    "Augenbrauen waxen",
    "Waxing Ablauf im Studio",
    "Wachsstreifen richtig abziehen",
  ],
  excerpt: "Drei häufige Bereiche Schritt für Schritt: der Unterschenkel mit Warmwachs, die Achsel mit Heißwachs und das Korrigieren der Augenbrauen. Mit Temperaturtest, Wachsentnahme, Abziehen und fünf typischen Fehlern.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("chuan-bi-wax-long-chan-cho-khach-tai-spa"),
    alt: "Eine Kosmetikerin mit schwarzen Handschuhen steht neben einem Wachswärmer und einem Glas Holzspatel, eine Kundin liegt mit freien Beinen unter einem weißen Handtuch auf der Liege, dahinter ein Bogenfenster",
  },
  takeaways: [
    "Testen Sie das Wachs mit einem **neuen Spatel** an der Innenseite Ihres eigenen Handgelenks, dann an einer kleinen Stelle der Kundin, bevor Sie es auftragen.",
    "Warmwachs kommt sehr dünn in Wuchsrichtung auf die Haut, als Streifen von etwa einer Handlänge. Zu dick verklumpt es, schmerzt und lässt Haare stehen.",
    "Schnell abziehen, **gegen die Wuchsrichtung**, flach und fast parallel zur Haut, die andere Hand spannt die Haut. Gleich danach die Handfläche auflegen.",
    "Heißwachs an Achseln und Augenbrauen: etwas dicker, mit einem dicken Rand zum Greifen, erst abziehen, wenn es erstarrt ist (nicht mehr klebrig, aber noch biegsam).",
    "Ein Spatel, der die Kundin berührt hat, kommt nie zurück in den Topf. Für jedes Eintauchen ein neuer Spatel.",
  ],
  intro: [
    "Beine waxen lässt sich an einem Nachmittag lernen: Wachs auftragen, abziehen, aufräumen. Damit die Kundin weniger Schmerz spürt und die Haut ohne blaue Flecken und Schürfungen bleibt, brauchen Sie ein paar Gewohnheiten mehr: die Temperatur vor jeder Kundin testen, die Wuchsrichtung prüfen, bevor Sie auftragen, und immer eine Hand, die die Haut spannt.",
    "Dieser Artikel folgt der Lektion „Waxing: step by step“ aus dem Spa-Kurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Die Lektion zeigt drei Bereiche: den Unterschenkel mit Warmwachs, die Achsel mit Heißwachs und das Korrigieren der Augenbrauen. Danach können Sie alle drei in vierzehn Schritten waxen, vom Einschalten des Wachswärmers bis zum Abräumen der Liege. Temperatur, Zeiten und Produkte richten sich immer nach der Anleitung des Wachsherstellers und den Abläufen Ihres Studios. Intimwaxing wird hier nicht behandelt.",
  ],
  sections: [
    {
      id: "vor-dem-waxing",
      title: "Vor dem Waxing: alles bereitlegen und den Anamnesebogen lesen",
      blocks: [
        { p: "Haben Sie die Handschuhe an und einen warmen Spatel in der Hand, können Sie nicht mehr nach der Pinzette suchen oder einen Schrank für Streifen öffnen. Alles muss auf dem Wagen liegen, bevor sich die Kundin hinlegt, auch der Eimer mit Deckel für benutzte Spatel." },
        { img: { src: img("dung-cu-wax-long-noi-sap-que-go-giay-wax"), alt: "Ein Marmorwagen mit einem Topf gelbem Warmwachs, einem Topf rosa Heißwachs, einem Glas Holzspatel, einem Stapel Vliesstreifen, schwarzen Handschuhen, einer Flasche Öl, einem Tiegel Lotion, Watte, Pinzette und kleiner Schere", caption: "Zwei Wachstöpfe, saubere Spatel, Streifen, Handschuhe, After-Wax-Öl, beruhigende Lotion, Pinzette und kleine Schere." } },
        { p: "Die Beratung entfällt nie, auch nicht bei Stammkundinnen, denn die Medikamente einer Kundin können sich seit dem letzten Mal geändert haben. Wer nicht gewaxt wird, warum Sie nach Aknemedikamenten fragen und warum die Zugrichtung zählt, steht im Artikel [Heißwachs oder Warmwachs und wer nicht gewaxt wird](lesson:spa-waxing-hieu-dung)." },
      ],
    },
    {
      id: "warmwachs-heisswachs-praxis",
      title: "Warmwachs und Heißwachs: wo sich die Technik unterscheidet",
      blocks: [
        { p: "Die Richtung ist bei beiden gleich: mit der Wuchsrichtung auftragen, gegen sie abziehen, flach an der Haut. Die Unterschiede zeigt die Tabelle." },
        {
          table: {
            head: ["Schritt", "Warmwachs (Unterschenkel)", "Heißwachs (Achsel, Augenbrauen)"],
            rows: [
              ["Vor dem Auftragen", "Viele Hersteller empfehlen eine hauchdünne Schicht Puder", "Manche Hersteller empfehlen eine hauchdünne Schicht Öl"],
              ["Schichtdicke", "Sehr dünn und gleichmäßig", "Etwas dicker, mit einem dicken Rand am Ende"],
              ["Abgenommen mit", "Einem Vliesstreifen, mit einer freien Lasche zum Greifen", "Dem eigenen Rand des Wachses"],
              ["Wann abziehen", "Nachdem der Streifen einige Male angerieben wurde", "Wenn es erstarrt ist: nicht mehr klebrig, aber noch biegsam"],
            ],
          },
        },
        { p: "Puder oder Öl haben einen Zweck: Das Wachs soll am Haar haften, nicht an der Haut. Ob Sie sie verwenden, richtet sich nach der Anleitung des Wachsherstellers. Bei Heißwachs nicht zu lange warten: Bleibt es zu lange liegen, wird es spröde, bricht und lässt sich schwer abnehmen." },
      ],
    },
    {
      id: "schwierige-bereiche",
      title: "Schwierige Bereiche: Knie, Knöchel, Unterarme und Achseln",
      blocks: [
        {
          ul: [
            "**Knie und Knöchel.** Die Haut wirft Falten und die Knochen stehen vor; nehmen Sie kleinere Streifen und spannen Sie die Haut besonders sorgfältig.",
            "**Unterarme.** Wie am Unterschenkel, aber prüfen Sie vorher genau die Wuchsrichtung, denn sie ist bei jedem Menschen anders.",
            "**Achseln.** Die Haare wachsen in mehrere Richtungen; teilen Sie den Bereich in kleine Abschnitte und waxen Sie jeden nach seiner eigenen Wuchsrichtung.",
            "**Augenbrauen.** Die Form vorher mit der Kundin absprechen, nur eine winzige Menge Wachs, mit viel Abstand zum Auge.",
          ],
        },
        { note: "Viele Kosmetikerinnen bitten die Kundin einzuatmen und ziehen genau beim Ausatmen ab. Das fühlt sich leichter an.", kind: "tip", title: "Aus der Praxis" },
      ],
    },
    {
      id: "typische-fehler",
      title: "Fünf typische Fehler beim Waxing",
      blocks: [
        {
          table: {
            head: ["Fehler", "Folge", "Stattdessen"],
            rows: [
              ["Wachs dick auftragen, weil dick angeblich besser greift", "Schmerzt mehr und lässt Haare stehen", "Eine dünne, gleichmäßige Schicht"],
              ["Langsam oder nach oben abziehen", "Die Haut wird mitgezogen, bekommt leicht blaue Flecken und Schürfungen", "Schnell, flach und fast parallel zur Haut abziehen"],
              ["Vergessen, die Haut zu spannen", "Mehr Schmerz, die Haut wird mitgezogen", "Die andere Hand direkt neben dem Streifen spannt die Haut"],
              ["Immer wieder über dieselbe Stelle gehen", "Die Haut wird rot", "Höchstens zwei Durchgänge; einzelne Haare zupfen"],
              ["Einen benutzten Spatel erneut eintauchen", "Der Topf ist für spätere Kundinnen verunreinigt", "Für jedes Eintauchen ein neuer Spatel"],
            ],
          },
        },
      ],
    },
    {
      id: "pflege-und-notizen",
      title: "Nach dem Waxing: Hinweise für die Kundin und Notizen für das nächste Mal",
      blocks: [
        { p: "Bevor die Kundin geht, sagen Sie ihr klar, was normal ist und was sie meiden sollte:" },
        {
          ul: [
            "Etwas Rötung und ein paar kleine Pünktchen sind normal.",
            "Ungefähr am ersten Tag: Sonne, Sauna, sehr heißes Wasser und parfümierte Produkte meiden, auch Deo.",
            "Nach einigen Tagen: sanftes Peeling und Feuchtigkeitspflege helfen gegen eingewachsene Haare.",
          ],
        },
        { p: "Wird die Haut der Kundin im Studio stark rot und wund oder zeigt sie einen Ausschlag, legen Sie ein kühles Tuch auf und notieren das verwendete Produkt, wie in der Lektion [Zwischenfälle im Studio](lesson:xu-ly-su-co) beschrieben." },
        { p: "In VaraaAi notieren Sie in den internen Notizen der Kundin in Ihrer [Kundenliste](lesson:khach-hang) das verwendete Wachs, die gewaxten Bereiche und die Reaktion der Haut. Den nächsten Besuch buchen Sie, solange die Kundin noch am Empfang steht, direkt in den [Terminkalender](lesson:lich-hen) des Studios." },
        { note: "Wer Isotretinoin nimmt, wird nicht gewaxt. Die Vorschriften für kosmetische Arbeit unterscheiden sich von Land zu Land; fragen Sie beim örtlichen Gesundheitsamt nach oder informieren Sie sich über die Regeln Ihres Landes. Dieser Artikel ist eine Lernhilfe, kein Befähigungsnachweis.", kind: "warn", title: "Zwei Erinnerungen" },
      ],
    },
  ],
  howTo: {
    title: "Waxing Anleitung: Unterschenkel, Achsel und Augenbrauen Schritt für Schritt",
    id: "waxing-schritte",
    after: "vor-dem-waxing",
    lead: "Die vierzehn Schritte folgen der Reihenfolge im Video der Lektion: zuerst der Unterschenkel mit Warmwachs, dann die Achsel mit Heißwachs, zuletzt die Augenbrauen.",
    supplies: [
      "Ein Topf Warmwachs und ein Topf Heißwachs, rechtzeitig eingeschaltet, damit das Wachs gleichmäßig fließt",
      "Saubere Holzspatel in einem Glas, dazu kleine für die Augenbrauen",
      "Vliesstreifen zum einmaligen Gebrauch",
      "Handschuhe, frisches Liegenpapier und ein großes Handtuch zum Abdecken",
      "Pre-Wax-Reiniger; Puder oder Öl, wenn der Wachshersteller es empfiehlt",
      "After-Wax-Öl, beruhigende Lotion, Pinzette und kleine Schere",
      "Ein Abfalleimer mit Deckel",
    ],
    steps: [
      {
        name: "Wachswärmer, Liege und Material vorbereiten",
        text: "Schalten Sie den Wachswärmer rechtzeitig ein, damit das Wachs gleichmäßig fließt. Desinfizieren Sie die Liege und legen Sie frisches Liegenpapier auf. Stellen Sie saubere Spatel im Glas, Streifen, Handschuhe, Pre-Wax-Reiniger, After-Wax-Öl, beruhigende Lotion, Pinzette und kleine Schere bereit, und den Eimer mit Deckel für benutzte Spatel in Reichweite.",
      },
      {
        name: "Beraten, auch Stammkundinnen",
        text: "Lesen Sie den Anamnesebogen und fragen Sie erneut: Nimmt die Kundin ein Aknemedikament, verwendet sie Retinoidcremes, hatte sie kürzlich ein Peeling, Laser oder Sonne, hat sie Allergien, wie war das letzte Waxing? Sehen Sie sich die Haut an, die gewaxt werden soll: verletzte Haut, Sonnenbrand und Krampfadern auslassen. Sagen Sie ihr vorher, dass es etwas brennen wird und dass sie Bescheid geben soll, wenn es unangenehm ist.",
      },
      {
        name: "Kundin abdecken, Hände waschen, Handschuhe anziehen",
        text: "Die Kundin zieht sich ungestört um, legt sich auf die Liege und wird mit einem großen Handtuch bedeckt. Nur der Bereich, der gewaxt wird, ist frei, das Handtuch ordentlich eingeschlagen. Dann waschen und trocknen Sie die Hände und ziehen Handschuhe an, wie in der Lektion [Händehygiene und Handschuhe](lesson:rua-tay-gang-tay).",
      },
      {
        name: "Wuchsrichtung prüfen und die Haut reinigen",
        text: "Am Unterschenkel wachsen die Haare meist nach unten, zum Knöchel hin. Sehr lange Haare kürzen. Reinigen Sie die Haut mit Pre-Wax-Reiniger und warten Sie, bis sie ganz trocken ist. Bei Warmwachs empfehlen viele Hersteller eine hauchdünne Schicht Puder, damit das Wachs am Haar haftet und nicht an der Haut.",
      },
      {
        name: "Die Wachstemperatur testen",
        text: "Nehmen Sie mit einem neuen Spatel etwas Wachs und testen Sie es an der Innenseite Ihres eigenen Handgelenks: Warm und angenehm ist richtig. Testen Sie dann eine kleine Stelle auf der Haut der Kundin und fragen Sie sie. Das gilt für jede Kundin, auch wenn der Topf gerade für die vorherige benutzt wurde.",
      },
      {
        name: "Wachs mit einem neuen Spatel aufnehmen",
        text: "Tauchen Sie den Spatel ein, drehen Sie ihn leicht und streifen Sie die Unterseite am Topfrand ab, sodass nur oben eine dünne Schicht bleibt und nichts tropft. Ein Spatel, der die Haut der Kundin berührt hat, kommt nie zurück in den Topf; für jedes Eintauchen ein neuer Spatel.",
        image: { src: img("gat-que-sap-vao-mep-noi"), alt: "Eine Hand im schwarzen Handschuh hebt einen Holzspatel aus einem Topf mit gelbem Wachs und streift die Unterseite am Rand ab, daneben ein Glas mit sauberen Spateln", caption: "Die Unterseite des Spatels am Rand abstreifen, damit das Wachs nicht tropft." },
      },
      {
        name: "Warmwachs auf den Unterschenkel auftragen",
        text: "Beginnen Sie oben am Unterschenkel. Halten Sie den Spatel flach und tragen Sie eine sehr dünne Schicht in Wuchsrichtung auf: einen Streifen so breit wie der Spatel und etwa eine Handlänge lang. Eine dünne, gleichmäßige Schicht geht sauber ab. Zu dick verklumpt das Wachs, schmerzt und lässt Haare stehen.",
        image: { src: img("thoa-sap-mem-mong-theo-chieu-long-moc"), alt: "Eine Kosmetikerin mit schwarzen Handschuhen trägt mit einem Holzspatel einen dünnen Streifen gelbes Wachs am Unterschenkel einer Kundin auf, die andere Hand liegt nahe am Knie", caption: "Spatel flach gehalten, ein dünner Streifen in Wuchsrichtung." },
      },
      {
        name: "Den Streifen auflegen und anreiben",
        text: "Legen Sie einen Vliesstreifen auf das Wachs und lassen Sie am Ende eine Lasche zum Greifen frei. Reiben Sie ihn einige Male fest in Wuchsrichtung an, damit der Streifen das Wachs fasst.",
        image: { src: img("dat-giay-wax-len-lop-sap-o-cang-chan"), alt: "Zwei Hände in schwarzen Handschuhen streichen einen weißen Vliesstreifen auf dem Unterschenkel einer Kundin glatt, am Knöchelende bleibt eine freie Lasche" },
      },
      {
        name: "Die Haut spannen und abziehen",
        text: "Legen Sie die andere Hand direkt neben das Ende des Streifens und spannen Sie die Haut. Greifen Sie die Lasche und ziehen Sie sehr schnell ab, gegen die Wuchsrichtung, flach an der Haut und fast parallel zum Bein; nie senkrecht nach oben. Legen Sie sofort die Handfläche einige Sekunden auf die gewachste Stelle. Arbeiten Sie Streifen für Streifen weiter, jeder neben dem vorigen, bis der Unterschenkel fertig ist. Höchstens zwei Durchgänge auf derselben Stelle; einzelne Haare zupfen.",
        image: { src: img("giu-cang-da-giat-giay-wax-nguoc-chieu-long"), alt: "Eine behandschuhte Hand drückt die Haut nahe am Knie der Kundin, die andere hält das Ende des Vliesstreifens und zieht ihn vom Knöchel her flach an der Haut ab", caption: "Eine Hand spannt die Haut, die andere zieht flach gegen die Wuchsrichtung." },
      },
      {
        name: "Die Achsel für Heißwachs vorbereiten",
        text: "Die Kundin liegt auf dem Rücken, den Arm neben dem Kopf angehoben, die Brust bleibt bedeckt. Die Haut muss sehr trocken sein. Manche Hersteller empfehlen vorher eine hauchdünne Schicht Öl, damit das Heißwachs nicht an der Haut haftet; halten Sie sich an die Herstelleranleitung. Achselhaare wachsen in mehrere Richtungen, also teilen Sie sie in kleine Abschnitte.",
        image: { src: img("thoa-sap-cung-wax-nach"), alt: "Eine Kundin liegt auf dem Rücken, einen Arm neben dem Kopf angehoben, die Brust mit einem weißen Handtuch bedeckt, während die Kosmetikerin mit einem Holzspatel rosa Heißwachs auf die Achsel aufträgt" },
      },
      {
        name: "Heißwachs auftragen, erstarren lassen, abziehen",
        text: "Tragen Sie das Heißwachs in der Wuchsrichtung des jeweiligen Abschnitts auf, etwas dicker als Warmwachs, mit einem dicken Rand am Ende zum Greifen. Warten Sie, bis es erstarrt ist: nicht mehr klebrig, aber noch biegsam. Spannen Sie die Haut, greifen Sie den Rand und ziehen Sie schnell gegen die Wuchsrichtung ab, flach an der Haut, dann sofort die Hand auflegen. Danach folgt der nächste Abschnitt.",
        image: { src: img("giat-sap-cung-o-nach-sat-da"), alt: "Eine Hand im schwarzen Handschuh spannt die Achselhaut der Kundin, die andere greift den Rand eines erstarrten Stücks rosa Heißwachs und beginnt, es flach an der Haut abzuziehen", caption: "Erstarrtes Heißwachs: den dicken Rand greifen, die Haut spannen, flach an der Haut abziehen." },
      },
      {
        name: "Die Augenbrauen korrigieren",
        text: "Sprechen Sie die Form der Augenbrauen vor dem Beginn mit der Kundin ab. Nehmen Sie nur eine winzige Menge Heißwachs auf einen kleinen Spatel und tragen Sie es auf die einzelnen Härchen unter der Braue auf, mit viel Abstand zum Auge, während die Kundin die Augen geschlossen hat. Haut spannen, schnell abziehen und sanft andrücken. Den Rest zupfen.",
        image: { src: img("wax-chan-may-bang-sap-cung-luong-nho"), alt: "Vom Kopfende der Liege aus gesehen spannt eine behandschuhte Hand die Stirnhaut einer Kundin mit geschlossenen Augen, die andere setzt mit einem winzigen Spatel eine kleine Linie rosa Wachs unter die Braue", caption: "Eine winzige Menge Wachs unter der Braue, mit viel Abstand zum Auge und gespannter Haut." },
      },
      {
        name: "Reste entfernen, die Haut beruhigen und die Kundin beraten",
        text: "Entfernen Sie Wachsreste sanft mit After-Wax-Öl, ohne fest zu reiben, und tragen Sie dann beruhigende Lotion auf. Sagen Sie der Kundin, dass etwas Rötung und ein paar kleine Pünktchen normal sind und dass sie ungefähr am ersten Tag Sonne, Sauna, sehr heißes Wasser und parfümierte Produkte meiden soll, auch Deo. Nach einigen Tagen helfen sanftes Peeling und Feuchtigkeitspflege gegen eingewachsene Haare.",
      },
      {
        name: "Notizen machen und aufräumen",
        text: "Notieren Sie das verwendete Wachs, die gewaxten Bereiche und die Reaktion der Haut in den Notizen der Kundin. Spatel, Streifen und Handschuhe kommen in den Eimer mit Deckel. Wischen Sie den Wachstopf außen ab, desinfizieren Sie die Liege, wechseln Sie das Liegenpapier und waschen Sie sich dann die Hände.",
      },
    ],
  },
  faq: [
    {
      q: "Wie waxt man Beine mit Warmwachs?",
      a: "Die Haut reinigen und trocknen lassen, die Wachstemperatur testen, dann eine sehr dünne Schicht in Wuchsrichtung als Streifen von etwa einer Handlänge auftragen. Einen Vliesstreifen auflegen und einige Male in Wuchsrichtung anreiben. Eine Hand spannt die Haut, die andere zieht schnell gegen die Wuchsrichtung ab, flach und fast parallel zur Haut, danach sofort die Handfläche auflegen.",
    },
    {
      q: "In welche Richtung zieht man den Wachsstreifen ab, damit es weniger wehtut?",
      a: "Gegen die Wuchsrichtung, sehr schnell, flach an der Haut und fast parallel zu ihr, während die andere Hand die Haut spannt. Nie senkrecht nach oben ziehen, denn dann wird die Haut mitgezogen und bekommt leicht blaue Flecken und Schürfungen. Die Handfläche einige Sekunden auf die gewachste Stelle zu legen, lindert das Brennen.",
    },
    {
      q: "Warmwachs oder Heißwachs für die Achseln?",
      a: "Die Lektion verwendet an den Achseln Heißwachs. Achselhaare wachsen in mehrere Richtungen, deshalb wird der Bereich in kleine Abschnitte geteilt; jeder bekommt Wachs in seiner eigenen Wuchsrichtung, etwas dicker als Warmwachs, mit einem dicken Rand zum Greifen. Ist es erstarrt, nicht mehr klebrig, aber noch biegsam, wird die Haut gespannt und schnell gegen die Wuchsrichtung abgezogen.",
    },
    {
      q: "Wie lange lässt man Heißwachs vor dem Abziehen liegen?",
      a: "Eine feste Zahl gibt es nicht, denn jedes Wachs ist anders. Das Zeichen ist, dass das Wachs erstarrt ist: nicht mehr klebrig, aber noch biegsam. Bleibt es zu lange liegen, wird es spröde, bricht und lässt sich schwer abnehmen.",
    },
    {
      q: "Wie oft darf man dieselbe Stelle waxen?",
      a: "Mit Warmwachs höchstens zweimal auf derselben Stelle. Bleiben ein paar Haare stehen, zupfen Sie sie lieber, statt erneut Wachs aufzutragen, denn wiederholtes Waxen derselben Stelle rötet die Haut.",
    },
    {
      q: "Warum darf ein Wachsspatel nie zweimal eingetaucht werden?",
      a: "Ein Spatel, der die Haut einer Kundin berührt hat, trägt beim erneuten Eintauchen Bakterien in den Wachstopf, und dieser Topf wird für die folgenden Kundinnen verwendet. Deshalb gibt es für jedes Eintauchen einen neuen Spatel, und herausgenommenes Wachs kommt nie zurück in den Topf.",
    },
  ],
  related: ["spa-waxing-hieu-dung", "khi-nao-khong-lam", "rua-tay-gang-tay", "xu-ly-su-co"],
};

export default article;

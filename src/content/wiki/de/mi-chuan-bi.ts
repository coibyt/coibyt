import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/mi-chuan-bi/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "wimpernverlaengerung-vorbereitung-schritte",
  lesson: "mi-chuan-bi",
  category: "lash",
  title: "Wimpernverlängerung Vorbereitung: 11 Schritte vom Beratungsbogen bis zum Arbeitstablett",
  metaTitle: "Wimpernverlängerung Vorbereitung: 11 Schritte im Studio",
  metaDescription:
    "Wimpernverlängerung Vorbereitung: Beratungsbogen, Augencheck, Patch-Test, Liege und Lampe, Linsen raus, ölfrei abschminken, trocknen, Augenpads, Tape, Primer.",
  keyword: "Wimpernverlängerung Vorbereitung",
  keywords: ["Augenpads anlegen Wimpernverlängerung", "Wimpern reinigen vor dem Kleben", "Wimpern Primer anwenden", "untere Wimpern abkleben", "Arbeitsplatz Wimpernstylistin vorbereiten", "ölfreier Make-up-Entferner Wimpern"],
  excerpt: "Alles, was vor der ersten Extension passiert: Beratung, Augencheck, Patch-Test, Liege, Reinigung, Augenpads und Tablett, dazu die Fehler, nach denen Kundinnen über kratzende, brennende Augen klagen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("tho-noi-mi-chuan-bi-giuong-trong-studio"),
    alt: "Eine Wimpernstylistin in cremefarbenem Oberteil breitet in einem großzügigen Studio mit weißen Steinwänden und violetten Samtvorhängen einen frischen Bezug über die Liege",
  },
  takeaways: [
    "Beraten Sie, solange die Kundin die **Augen noch offen hat**, auf Papier oder am Tablet, und lassen Sie sie alles nachlesen und bestätigen.",
    "Neukundinnen: Patch-Test nach Anleitung des Kleberherstellers, oft 24 bis 48 Stunden vorher, **mit dem Kleber, den Sie auch verwenden**, und das Datum festhalten.",
    "Die Wimpern müssen fettfrei und ganz trocken sein: ölfrei abschminken, von der Wurzel zur Spitze reinigen, ausspülen, dann ein kleiner Ventilator.",
    "Augenpads decken alle unteren Wimpern ab, die Oberkante knapp unter dem unteren Wimpernkranz, **ohne die Wasserlinie zu berühren**.",
    "Tape kommt nur auf das Pad und die Wange. Pads und Tape berühren nie das Auge selbst.",
  ],
  intro: [
    "Zur Wimpernverlängerung Vorbereitung gehört alles vom Moment, in dem die Kundin hereinkommt, bis kurz vor der ersten Extension. Fotogen ist nichts davon, doch ein schief sitzendes Pad oder ein Wimpernkranz, auf dem noch Fett liegt, begleitet die Wimpernstylistin durch die nächsten zwei Stunden.",
    "Dieser Artikel folgt der Lektion „Lash preparation: step by step“ aus dem Wimpernkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Sie gehen elf Schritte in der Reihenfolge des Videos durch, vom Beratungsbogen bis zum Arbeitstablett, und hören genau dort auf, wo die Anleitung für [Classic Wimpern](lesson:mi-classic) mit dem Setzen der Extensions beginnt.",
  ],
  sections: [
    {
      id: "drei-bereiche",
      title: "Was zur Vorbereitung gehört: drei Bereiche",
      blocks: [
        { p: "Fasst man die elf Schritte zusammen, besteht die Vorbereitung aus drei Teilen. Wer sich diese drei merkt, vergisst keine Aufgabe, auch wenn ihm die genaue Reihenfolge einmal entfällt." },
        {
          table: {
            head: ["Bereich", "Was dazugehört", "Wozu"],
            rows: [
              ["Die Kundin", "Beratung, Blick auf Augen und Naturwimpern, kurze Einweisung vor dem Hinlegen, Patch-Test bei Neukundinnen", "Sie wissen, ob heute der richtige Tag ist, und die Kundin weiß, was auf sie zukommt"],
              ["Der Arbeitsplatz", "Liege abgewischt, frischer Bezug und Kopfteilauflage, Lampe, saubere Hände und neue Handschuhe, Tablett", "Alles, was die Kundin berührt, ist sauber, und Sie müssen mitten im Set nicht aufstehen"],
              ["Die Wimpern", "Linsen raus, abschminken, reinigen, trocknen, Pads, Tape, bürsten, Primer", "Wimpern fettfrei, trocken, gleichmäßig getrennt, untere Wimpern vollständig abgedeckt"],
            ],
          },
        },
        { p: "Warum Sie welche Frage stellen, wie Sie einen Patch-Test lesen und wann ein Termin verschoben wird, erklärt der Theorieartikel zu [Patch-Test und Beratung vor der Wimpernverlängerung](lesson:mi-chuan-bi-hieu-dung)." },
      ],
    },
    {
      id: "fettfrei-trocken",
      title: "Warum die Wimpern fettfrei und ganz trocken sein müssen",
      blocks: [
        { p: "Wimpernkleber haftet an einer sauberen, trockenen Wimper. Fett aus Cremes, Lidschatten oder Mascararesten schwächt die Verbindung, so sorgfältig später auch gearbeitet wird. Deshalb wird dreimal hintereinander gereinigt: Die Kundin schminkt sich ab, die Wimpernstylistin reinigt die Wimpern, danach folgt Primer, wenn der Kleberhersteller ihn empfiehlt." },
        { img: { src: img("tay-trang-mat-khong-dau-truoc-khi-noi-mi"), alt: "Eine blonde Kundin in cremefarbenem Strickpullover sitzt auf einem Stuhl und wischt sich vor dem Wimperntermin mit einem Wattepad über die Augenpartie", caption: "Lidschatten, Mascara und Creme kommen mit einem ölfreien Make-up-Entferner herunter." } },
        { p: "Der Make-up-Entferner muss ölfrei sein, sonst hinterlässt schon das Abschminken Fett auf den Wimpern. Nach dem Reinigen und Ausspülen werden die Wimpern gründlich getrocknet. Auch feuchte Wimpern halten den Kleber schlecht." },
        { img: { src: img("lam-kho-mi-bang-quat-nho"), alt: "Eine Hand in schwarzem Handschuh hält einen kleinen cremefarbenen Handventilator und trocknet die Wimpern einer Kundin, die mit geschlossenen Augen liegt", caption: "Der kleine Ventilator wird mit Abstand zum Gesicht gehalten und läuft, bis die Wimpern ganz trocken sind." } },
        { note: "Kontaktlinsen kommen zuerst heraus, denn Kleberdämpfe und Flüssigkeiten können sich unter der Linse sammeln. Fragen Sie im Beratungsbogen nach Linsen, damit die Kundin sie herausnehmen kann, bevor sie sich hinlegt.", kind: "warn", title: "Kontaktlinsen" },
      ],
    },
    {
      id: "fehler-pads-tape",
      title: "Fehler beim Anlegen von Augenpads und Tape",
      blocks: [
        { p: "Das Anlegen der Pads wird von allen Vorbereitungsschritten am häufigsten nachlässig erledigt, und die Kundin spürt es am deutlichsten." },
        {
          table: {
            head: ["Fehler", "Was passiert", "So vermeiden Sie es"],
            rows: [
              ["Pad berührt die Wasserlinie", "Kratzen, Brennen, Tränen, rote Augen nach dem Termin", "Kundin beim Anlegen leicht nach oben schauen lassen; danach fragen, ob es kratzt, und nachkorrigieren"],
              ["Pad zu tief oder schief", "Untere Wimpern ragen im äußeren Winkel heraus und werden an die oberen geklebt; beim Öffnen der Augen ziept es schmerzhaft", "Die Padkante genau prüfen, vor allem im äußeren Augenwinkel"],
              ["Tape berührt das Auge", "Kratzen und Reizung; Pads und Tape berühren nie das Auge selbst", "Tape für untere Wimpern nur auf Pad und Wange"],
              ["Tape am Lid zu straff", "Die Kundin liegt das ganze Set über unbequem", "Sanft anlegen und fragen, ob es spannt"],
            ],
          },
        },
        { note: "Sagt die Kundin, dass etwas kratzt, korrigieren Sie es sofort. Lassen Sie sie das nicht aushalten: Unbequeme Augen bewegen sich mehr, und auch das Arbeiten wird schwieriger.", kind: "tip", title: "Eine Frage nach dem Anlegen der Pads" },
      ],
    },
    {
      id: "herstelleranleitung",
      title: "Was sich immer nach dem Kleberhersteller richtet",
      blocks: [
        {
          ul: [
            "Wie der Patch-Test gemacht wird und wie lange Sie danach warten.",
            "Ob Primer verwendet wird und wie.",
            "Der Bereich für Luftfeuchtigkeit und Raumtemperatur, der zum Kleber passt.",
          ],
        },
        { p: "Ein Patch-Test garantiert nicht, dass die Kundin später nicht doch reagiert. Auch eine früher getestete Kundin wird jedes Mal gefragt, ob ihre Augen seitdem in Ordnung waren. Rote oder tränende Augen, ein Gerstenkorn, geschwollene oder verkrustete Lidränder bedeuten: aufhören, wie im Artikel [wann Sie eine Behandlung ablehnen](lesson:khi-nao-khong-lam) beschrieben." },
        { note: "Die Vorschriften für Kosmetikbehandlungen und -produkte unterscheiden sich von Land zu Land; informieren Sie sich, was dort gilt, wo Sie arbeiten, etwa beim zuständigen Gesundheitsamt. Dieser Artikel ist eine Lernhilfe und ersetzt keine Ausbildung oder Zulassung.", kind: "info", title: "Regeln je nach Land" },
      ],
    },
    {
      id: "patch-test-festhalten",
      title: "Datum und Ergebnis des Patch-Tests im Kundenprofil speichern",
      blocks: [
        { p: "Testdatum, Kleber und Ergebnis nützen nur, wenn die nächste Wimpernstylistin sie findet. In VaraaAi speichern Sie diese Angaben in den internen Notizen im [Kundenprofil](lesson:khach-hang), die nur das Studio sieht, und nur mit Einwilligung der Kundin. Patch-Test und Set lassen sich im [Kalender](lesson:lich-hen) als zwei getrennte Termine eintragen, sodass die Kundin sich den Abstand nicht merken muss." },
      ],
    },
  ],
  howTo: {
    title: "Wimpernverlängerung vorbereiten: Schritt für Schritt",
    id: "vorbereitung-schritte",
    after: "drei-bereiche",
    lead: "Elf Schritte in der Reihenfolge des Lektionsvideos. Die ersten drei finden statt, solange die Kundin noch sitzt und die Augen offen hat.",
    supplies: [
      "Beratungsbogen auf Papier oder am Tablet",
      "Desinfektionstücher, frischer Liegenbezug und Kopfteilauflage, Nackenkissen, leichte Decke",
      "Neue Handschuhe",
      "Ölfreier Make-up-Entferner",
      "Wimpernreiniger, weicher Pinsel, sauberes Wasser, Papiertücher, kleiner Ventilator",
      "Augenpads und medizinisches Papiertape",
      "Einweg-Wimpernbürstchen und Microbrushes, Primer, wenn der Kleberhersteller ihn empfiehlt",
      "Wimpernpaletten, Kleber, Jadestein und zwei desinfizierte Pinzetten",
    ],
    steps: [
      {
        name: "Kundin begrüßen und den Bogen durchgehen",
        text: "Waschen Sie sich die Hände und lassen Sie die Kundin Platz nehmen, solange ihre Augen noch offen sind. Geben Sie ihr den Beratungsbogen und fragen Sie nach Allergien, früheren Reaktionen auf Kleber oder Wimpernfarbe, Augenproblemen, einer kürzlichen Augen-OP, Kontaktlinsen, Medikamenten und Schwangerschaft. Fragen Sie nach dem gewünschten Look und lassen Sie die Kundin dann alles nachlesen und bestätigen.",
        image: { src: img("tu-van-khach-noi-mi-khi-con-mo-mat"), alt: "Eine Wimpernstylistin in cremefarbenem Oberteil sitzt einer Kundin auf dem Sofa gegenüber und schreibt während der Beratung auf ein Klemmbrett" },
      },
      {
        name: "Augen und Naturwimpern bei gutem Licht prüfen",
        text: "Gleichmäßiges Licht, die Kundin sitzt und schaut nach oben. Achten Sie auf rote oder tränende Augen, ein Gerstenkorn, geschwollene oder verkrustete Lidränder. Sehen Sie sich auch die Naturwimpern an: dicht oder licht, kräftig oder schwach, abgebrochene Wimpern oder kahle Stellen. Wirkt etwas nicht in Ordnung, hören Sie auf.",
      },
      {
        name: "Die Kundin vor dem Hinlegen einweisen",
        text: "Sagen Sie ihr, dass der Termin ein bis zwei Stunden dauern kann und sie die ganze Zeit still und mit geschlossenen Augen liegt. Brennen die Augen, fühlen sie sich sandig an oder braucht sie eine Pause, hebt sie die Hand, statt die Augen zu öffnen. Schlagen Sie vor, vorher noch zur Toilette zu gehen. Eine Kundin, die weiß, was kommt, liegt ruhiger, und ihre Augen bewegen sich weniger.",
      },
      {
        name: "Bei Neukundinnen einen Patch-Test machen",
        text: "Halten Sie sich genau an die Anleitung des Kleberherstellers, meist 24 bis 48 Stunden vor dem Set: ein paar Wimpern im äußeren Augenwinkel mit genau dem Kleber, den Sie verwenden werden, oder ein winziger Punkt Kleber nahe am Wimpernkranz. Bitten Sie die Kundin, zu Hause auf Rötung, Juckreiz oder Schwellung zu achten und sich gegebenenfalls im Studio zu melden. Halten Sie Datum, Kleber und Ergebnis fest; bei einer früher getesteten Kundin öffnen Sie das Profil, prüfen den Eintrag und fragen noch einmal nach.",
      },
      {
        name: "Liege, Lampe und Hände vorbereiten",
        text: "Wischen Sie die Liege mit einem Desinfektionstuch ab, legen Sie einen frischen Bezug, eine neue Kopfteilauflage, ein Nackenkissen und eine leichte Decke bereit. Die Lampe leuchtet die Augenpartie gleichmäßig aus, ohne der Kundin ins Gesicht zu blenden. Handy lautlos, leise Musik, angenehme Raumtemperatur. Dann Hände waschen und neue Handschuhe anziehen.",
        image: { src: img("lau-giuong-noi-mi-bang-khan-khu-khuan"), alt: "Zwei Hände in schwarzen Handschuhen wischen die cremefarbene Oberfläche einer Wimpernliege mit einem Desinfektionstuch ab, daneben liegt ein gefalteter frischer Bezug", caption: "Die Liege wird für jede Kundin abgewischt; Bezug und Kopfteilauflage sind immer frisch." },
      },
      {
        name: "Linsen heraus, ölfrei abschminken",
        text: "Die Kundin nimmt zuerst ihre Kontaktlinsen heraus, denn Kleberdämpfe und Flüssigkeiten können sich unter der Linse fangen. Augen-Make-up, Mascara und Cremes kommen mit einem ölfreien Make-up-Entferner herunter. Bleibt Fett auf den Wimpern, hält der Kleber nicht gut.",
        image: { src: img("thao-kinh-ap-trong-truoc-khi-noi-mi"), alt: "Die Hand einer Kundin legt eine Kontaktlinse in ein kleines Etui auf einem cremefarbenen Handtuch, daneben eine Flasche Pflegelösung auf einem weißen Steintisch" },
      },
      {
        name: "Wimpern reinigen, ausspülen und trocknen",
        text: "Die Kundin liegt mit geschlossenen Augen. Arbeiten Sie den Wimpernreiniger mit einem weichen Pinsel sanft von der Wurzel bis zur Spitze ein. Spülen Sie mit sauberem Wasser, das sanft von oben nach unten läuft, während ein Papiertuch am äußeren Augenwinkel liegt. Trocknen Sie gründlich mit einem kleinen Ventilator mit Abstand zum Gesicht: Nur ganz trockene Wimpern halten den Kleber gut.",
        image: { src: img("xa-nuoc-sach-sau-khi-rua-mi"), alt: "Eine Wimpernstylistin mit schwarzen Handschuhen drückt eine kleine Flasche und spült sauberes Wasser über die geschlossenen Wimpern einer Kundin, ein Papiertuch am äußeren Augenwinkel", caption: "Das Wasser läuft sanft von oben nach unten, mit einem Papiertuch am äußeren Augenwinkel." },
      },
      {
        name: "Augenpads anlegen",
        text: "Das Pad deckt alle unteren Wimpern ab, seine Oberkante liegt knapp unter dem unteren Wimpernkranz und berührt weder die Wasserlinie noch das Auge. Bitten Sie die Kundin, die Augen beim Anlegen leicht zu öffnen und nach oben zu schauen, damit sich die Kante unter die unteren Wimpern schiebt, und lassen Sie sie dann schließen. Fragen Sie, ob es kratzt, und korrigieren Sie sofort. Prüfen Sie zum Schluss die Kante entlang, vor allem im äußeren Winkel, ob keine untere Wimper heraussteht.",
        image: { src: img("dan-mieng-lot-duoi-mat-che-kin-mi-duoi"), alt: "Ein Finger in schwarzem Handschuh drückt ein weißes Augenpad unter dem geschlossenen Auge einer Kundin sanft an, das Pad deckt die unteren Wimpern vollständig ab" },
      },
      {
        name: "Tape einsetzen, wenn nötig",
        text: "Stehen noch untere Wimpern heraus, nehmen Sie ein kleines Stück medizinisches Papiertape, nur auf Pad und Wange. Bei Schlupflidern heben viele Wimpernstylistinnen die Lidhaut mit einem kleinen Stück Tape sanft an, damit der Wimpernkranz gut sichtbar ist. Kleben Sie es locker, fragen Sie, ob es spannt, und kleben Sie nie Tape auf das Auge.",
        image: { src: img("dan-bang-dinh-giay-giu-mi-duoi"), alt: "Nahaufnahme eines geschlossenen Auges mit weißem Pad, ein Finger in schwarzem Handschuh setzt nahe am äußeren Augenwinkel einen Streifen Papiertape" },
      },
      {
        name: "Bürsten und Primer, wenn der Hersteller ihn empfiehlt",
        text: "Bürsten Sie die Wimpern, damit sie sich trennen. Primer entfernt restliches Fett, damit der Kleber besser haftet, und wird nur verwendet, wenn der Kleberhersteller ihn empfiehlt. Streichen Sie ihn mit einer Einweg-Microbrush leicht über Mitte und Spitzen der Wimpern, mit deutlichem Abstand zu Wurzeln und Lidhaut. Danach noch einmal bürsten, damit sich die Wimpern gleichmäßig trennen.",
        image: { src: img("quet-primer-len-than-mi-truoc-khi-noi"), alt: "Eine kleine Einweg-Microbrush streicht leicht an den Wimpern einer Kundin mit geschlossenen Augen entlang, darunter ein weißes Pad", caption: "Primer kommt nur auf Mitte und Spitzen, nie an die Wurzeln oder auf die Lidhaut." },
      },
      {
        name: "Tablett bereitstellen und eine letzte Frage stellen",
        text: "Auf das Tablett gehören: Wimpernpaletten in der Reihenfolge des Mappings, ein Jadestein mit einem frischen Tropfen Kleber, zwei desinfizierte Pinzetten, ein Wimpernbürstchen und Einweg-Microbrushes. Verschließen Sie die Kleberflasche sofort und prüfen Sie Luftfeuchtigkeit und Raumtemperatur am Bereich des Kleberherstellers. Fragen Sie die Kundin, ob sie bequem liegt und der Nacken in Ordnung ist, und setzen Sie erst dann die erste Wimper.",
      },
    ],
  },
  faq: [
    {
      q: "Was muss man vor einer Wimpernverlängerung vorbereiten?",
      a: "Beratung und Blick auf die Augen, Patch-Test bei Neukundinnen, Liege abwischen und Bezug wechseln, Kontaktlinsen heraus und ölfrei abschminken, Wimpern reinigen und trocknen, Pads über die unteren Wimpern, bürsten und das Tablett bereitstellen. Primer kommt nur zum Einsatz, wenn der Kleberhersteller ihn empfiehlt.",
    },
    {
      q: "Muss man sich vor der Wimpernverlängerung abschminken?",
      a: "Ja. Lidschatten, Mascara und Cremes müssen mit einem ölfreien Make-up-Entferner herunter, denn Fett auf den Wimpern schwächt die Klebeverbindung. Die Wimpernstylistin reinigt die Wimpern danach zusätzlich mit Wimpernreiniger und trocknet sie vollständig.",
    },
    {
      q: "Darf man während der Wimpernverlängerung Kontaktlinsen tragen?",
      a: "Nein, die Kundin nimmt sie vor dem Termin heraus. Kleberdämpfe und Flüssigkeiten können sich unter der Linse sammeln, deshalb kommen die Linsen zum Schutz der Augen heraus.",
    },
    {
      q: "Wie legt man Augenpads für die Wimpernverlängerung richtig an?",
      a: "Das Pad deckt alle unteren Wimpern ab, die Oberkante liegt knapp unter dem unteren Wimpernkranz, ohne die Wasserlinie zu berühren. Berührt es die Wasserlinie, kratzt und brennt es, und die Augen werden rot; sitzt es zu tief, rutschen untere Wimpern heraus und werden an die oberen geklebt. Lassen Sie die Kundin beim Anlegen leicht nach oben schauen und fragen Sie, ob es kratzt.",
    },
    {
      q: "Wie wendet man Wimpern-Primer an?",
      a: "Nur wenn der Kleberhersteller ihn empfiehlt, und genau so, wie er es beschreibt. Mit einer Einweg-Microbrush leicht über Mitte und Spitzen der Wimpern streichen, weg von Wurzeln und Lidhaut, und die Wimpern danach noch einmal bürsten, damit sie sich gleichmäßig trennen.",
    },
    {
      q: "Wie macht man bei einer neuen Wimpernkundin den Patch-Test?",
      a: "Nach Anleitung des Kleberherstellers, oft 24 bis 48 Stunden vor dem Set, mit dem Kleber, der tatsächlich verwendet wird: ein paar Wimpern im äußeren Augenwinkel oder ein winziger Punkt Kleber nahe am Wimpernkranz. Die Kundin achtet auf eine Reaktion und meldet sich, das Studio hält Datum, Kleber und Ergebnis fest. Eine spätere Reaktion schließt der Test nicht aus.",
    },
  ],
  related: ["mi-chuan-bi-hieu-dung", "mi-classic", "mi-mapping", "ve-sinh-dung-cu"],
};

export default article;

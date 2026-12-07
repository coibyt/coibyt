import type { WikiArticle } from "@/lib/wiki/types";

const img = (name: string) => `/wiki/cham-soc-mong-co-ban-hieu-dung/${name}.webp`;

const article: WikiArticle = {
  locale: "de",
  slug: "manikuere-pedikuere-grundlagen-nagelhaut",
  lesson: "cham-soc-mong-co-ban-hieu-dung",
  category: "nail",
  title: "Maniküre und Pediküre: Nagelhaut, Fußnägel schneiden, Hygiene beim Fußbad und normaler Nagellack",
  metaTitle: "Maniküre und Pediküre: 7 Grundlagen, die Sie kennen sollten",
  metaDescription:
    "Maniküre und Pediküre verstehen: warum lebende Haut nicht geschnitten wird, Fußnägel gerade schneiden, Fußbad-Hygiene, Diabetes, Hornhaut, Nagellack oder Gel.",
  keyword: "Maniküre und Pediküre",
  keywords: ["Nagelhaut schneiden ja oder nein", "Fußnägel richtig schneiden", "Fußbad Hygiene Pediküre", "Pediküre bei Diabetes", "Nagellack oder Gellack Unterschied", "eingewachsener Zehennagel vermeiden", "Hornhaut entfernen oder nicht"],
  excerpt: "Eine einfache Maniküre und Pediküre mit normalem Nagellack wirkt schlicht. Sieben Dinge, die eine Nageldesignerin verstehen sollte, damit Kundinnen mit schönen Nägeln, gesunder Haut und einem guten Gefühl gehen.",
  published: "2026-12-07",
  updated: "2026-12-07",
  hero: {
    src: img("mong-tay-son-thuong-mau-do-dang-cho-kho"),
    alt: "Die beiden Hände einer Kundin liegen auf einem cremefarbenen Kissen, die Nägel frisch und glänzend rot lackiert, daneben ein Fläschchen roter Nagellack",
  },
  takeaways: [
    "Ziel der Behandlung sind **gesunde Nägel und gesunde Haut**. Die Farbe ist nur der letzte Schritt.",
    "Den lebenden Hautwall am Nagelansatz nie schneiden. Entfernt werden nur das dünne abgestorbene Häutchen auf der Nagelplatte und trockene, abstehende Hautschüppchen.",
    "Fußnägel werden **gerade geschnitten**, die Ecken nur leicht entschärft, nie in die Ecken hineingeschnitten, die Kante auf Höhe der Zehenkuppe.",
    "Für jede Kundin eine Einwegeinlage in der Fußwanne; Pediküre-Instrumente immer sterilisiert und getrennt aufbewahrt (nach dem Leitfaden der Stadt Helsinki; wo Sie arbeiten, kann anderes gelten).",
    "Fragen Sie immer nach Diabetes und Durchblutung. Geschwüre, Wunden, verdickte oder verfärbte Nägel bedeuten: keine Behandlung, sondern der Rat zum Arztbesuch.",
  ],
  intro: [
    "Maniküre und Pediküre mit normalem Nagellack gelten oft als Arbeit für Einsteigerinnen. Dabei zeigt gerade diese Behandlung einer Kundin am deutlichsten, ob Ihr Studio sorgfältig und sauber arbeitet: Sie sieht zu, wie Sie den Instrumentenbeutel öffnen, die Fußwanne auslegen und die Hautzange nah an ihre Haut führen.",
    "Dieser Artikel folgt der Lektion „Basic manicure and pedicure: understand them for healthy, beautiful hands and feet“ aus dem Nagelkurs der VaraaAi Academy, deren Video auf Englisch kommentiert ist. Danach können Sie einer Kundin erklären, warum Sie nicht tief schneiden, Fußnägel so schneiden, dass sie nicht einwachsen, die Hygieneregeln für die Fußwanne einhalten und wissen, wann Sie besonders behutsam arbeiten oder ablehnen.",
  ],
  sections: [
    {
      id: "nagelhaut-schneiden",
      title: "Nagelhaut schneiden: ja oder nein?",
      blocks: [
        { p: "Beginnen Sie beim Zweck. Bei einer einfachen Maniküre oder Pediküre kommt der Lack zuletzt. Im Mittelpunkt stehen gesunde Nägel und gesunde Haut: sauber gekürzte und gefeilte Nägel, weiche, gepflegte Haut drumherum, Füße, die sich leicht anfühlen. Eine aufmerksame Nageldesignerin bemerkt außerdem oft als Erste etwas Ungewöhnliches an Nägeln oder Haut einer Kundin und rät ihr, das ärztlich abklären zu lassen." },
        { p: "Aus diesem Zweck ergibt sich die Regel für die Haut. Der Nagel wächst aus der Nagelmatrix, unter dem Hautwall am Nagelansatz. Dieser lebende Hautwall wirkt wie eine Dichtung und hält Bakterien von der Stelle fern, an der der Nagel gebildet wird. Lebende Haut wird deshalb nicht geschnitten." },
        { img: { src: img("mat-cat-dau-ngon-tay-mam-mong-va-nep-da"), alt: "Schnittzeichnung einer Fingerkuppe mit der Nagelplatte auf dem Nagelbett und der Nagelwurzel, die unter dem Hautwall am Nagelansatz verborgen liegt", caption: "Der Nagel wächst aus der Matrix unter dem Hautwall am Nagelansatz. Der lebende Hautwall dichtet die Matrix ab und schützt sie." } },
        { p: "Die Nageldesignerin entfernt nur zweierlei: das dünne, durchsichtige abgestorbene Häutchen, das auf der Nagelplatte haftet, und trockene Hautschüppchen, die sich abgehoben haben. Ausführlicher erklärt das der Artikel [Was ist Gellack](lesson:gel-hieu-dung)." },
        { img: { src: img("kem-chi-cat-manh-da-chet-da-bong"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen schneidet mit der Spitze einer kleinen Hautzange ein trockenes, abgehobenes Hautschüppchen neben dem Naturnagel einer Kundin", caption: "Die Hautzange berührt nur das abgestorbene, abgehobene Schüppchen, nie den lebenden Hautwall." } },
        { p: "Eine häufige Situation: Eine Kundin ist gewohnt, dass ihre Nagelhaut sehr tief geschnitten wird, und möchte es noch tiefer. Ein Schnitt in lebende Haut sieht heute sauber aus. Die Haut wächst danach aber oft dicker und rauer nach, bekommt leicht Niednägel, und jeder Schnitt ist ein Einfallstor für Infektionen." },
        { note: "Besteht eine Kundin auf tiefem Schneiden, geben Sie nicht nach. Erklären Sie die Alternative: sanft zurückschieben, das abgestorbene Häutchen entfernen und jeden Tag Nagelöl verwenden. Buchen Sie sie in ein paar Wochen wieder ein, dann sieht sie selbst, wie viel weicher die Haut geworden ist.", kind: "tip", title: "Was Sie der Kundin sagen" },
      ],
    },
    {
      id: "fussnaegel-schneiden",
      title: "Fußnägel richtig schneiden: gerade, nie in die Ecken",
      blocks: [
        { p: "Für Fußnägel gilt eine goldene Regel: gerade schneiden und die Ecken nur ganz leicht abrunden. Nicht seitlich in einem tiefen Bogen nach unten schneiden, nicht in die Ecken hineinschneiden und nicht zu kurz schneiden. Die Nagelkante auf Höhe der Zehenkuppe ist genau richtig." },
        { img: { src: img("mong-chan-cat-thang-ngang-dung-cach"), alt: "Nahaufnahme von oben auf einen großen Zeh, der Naturnagel gerade geschnitten, die Kante auf Höhe der Zehenkuppe", caption: "Richtig: eine gerade Kante, die Ecken erhalten und nur so weit entschärft, dass sie nicht spitz sind." } },
        { p: "Der Grund liegt im Wachstum des Nagels. Sind die Ecken tief geschnitten, kann der Nagel beim Herauswachsen in die Haut wachsen und zu einem eingewachsenen Zehennagel werden: geschwollen, gerötet, schmerzhaft und manchmal entzündet. Ein zu kurz geschnittener Nagel kann genauso enden. Die [Seite des britischen Gesundheitsdienstes NHS zu eingewachsenen Zehennägeln](https://www.nhs.uk/conditions/ingrown-toenail/) gehört zu den Quellen, auf die sich die Lektion stützt." },
        { img: { src: img("loi-cat-mong-chan-cong-sau-vao-khoe"), alt: "Nahaufnahme eines großen Zehs, dessen Nagel halbmondförmig rund geschnitten ist, beide Ecken tief in die Seiten hineingeschnitten", caption: "Beispiel für den Fehler: ein Bogen tief in beide Ecken. Beim Wachsen kann sich die Kante leicht in die Haut drücken." } },
        { p: "Diesen Rat sollte die Kundin mit nach Hause nehmen: Wenn sie ihre Fußnägel selbst schneidet, dann gerade, und die Ecken lässt sie in Ruhe. Wächst ein Nagel in die Haut und wird die Stelle rot und schmerzhaft, sollte sie früh zum Arzt gehen." },
      ],
    },
    {
      id: "fussbad-hygiene",
      title: "Hygiene bei Fußbad und Instrumenten in der Pediküre",
      blocks: [
        { p: "Das ist der wichtigste Teil einer Pediküre. Eine warme, feuchte Fußwanne ist ein Ort, an dem Bakterien und Pilze sehr leicht wachsen, wenn sie nicht richtig behandelt wird. Die Lektion folgt dem [Hygieneleitfaden der Stadt Helsinki](https://www.hel.fi/static/liitteet-2019/Kymp/asuminen-ja-ymparisto/ymparistoterveys/Hygiene-premises-instructions.pdf), einem Beispiel aus Finnland, auf dem auch der Artikel [Instrumente nach jeder Kundin aufbereiten](lesson:ve-sinh-dung-cu) beruht." },
        {
          table: {
            head: ["Was", "Wie es behandelt wird", "Wann"],
            rows: [
              ["Fußwanne", "Einwegeinlage; Wanne gereinigt, dann desinfiziert", "Für jede Kundin eine neue Einlage; die Wanne nach jeder Kundin"],
              ["Pediküre-Instrumente", "Immer sterilisiert und getrennt aufbewahrt", "Nach jeder Kundin"],
              ["Hautzange und Nagelhautschieber aus Metall", "Gereinigt, dann sterilisiert, weil sie die Haut verletzen können", "Nach jeder Kundin"],
              ["Papierfeilen, Buffer, Holzstäbchen, Zehenspreizer", "Einweg: nach Gebrauch entsorgt", "Für jede Kundin ein neues Set"],
            ],
          },
        },
        { img: { src: img("bon-ngam-chan-lot-tui-dung-mot-lan"), alt: "Eine weiße Fußwanne mit durchsichtiger Einweg-Folieneinlage, eine Hand mit schwarzem Handschuh füllt sie mit warmem Wasser aus einer Handbrause", caption: "Für jede Kundin eine neue Einlage. Trotz Einlage wird die Wanne nach jeder Kundin gereinigt und desinfiziert." } },
        { p: "Bei der Maniküre ist es genauso: Sauberkeit ist das Erste, was eine Kundin sieht. Waschen und desinfizieren Sie vor jeder Kundin Ihre Hände und öffnen Sie den Instrumentenbeutel direkt vor ihr. Wenn Kundinnen das sehen, fühlen sie sich gut aufgehoben." },
        { img: { src: img("mo-tui-dung-cu-tiet-trung-truoc-mat-khach"), alt: "Eine Nageldesignerin mit schwarzen Handschuhen reißt vor einer lächelnden Kundin an einem Marmortisch einen Sterilisationsbeutel mit Hautzange und Schieber auf" } },
        { note: "Hygienevorschriften unterscheiden sich von Land zu Land. Die Punkte oben folgen dem Leitfaden der Stadt Helsinki. In Deutschland, Österreich und der Schweiz fragen Sie beim zuständigen Gesundheitsamt nach oder informieren sich über die Regeln Ihres Landes beziehungsweise Kantons. Dieser Artikel ist eine Schulungshilfe und ersetzt keine Ausbildung.", kind: "warn", title: "Regeln sind nicht überall gleich" },
      ],
    },
    {
      id: "pedikuere-diabetes",
      title: "Pediküre bei Diabetes oder Durchblutungsstörungen",
      blocks: [
        { p: "Bei manchen Kundinnen muss eine Nageldesignerin um ein Vielfaches vorsichtiger sein: bei Diabetes oder bei Durchblutungsstörungen in Beinen und Füßen. Fragen Sie deshalb immer, bevor Sie beginnen. Die Füße können weniger empfindlich sein, sodass die Kundin vielleicht nicht merkt, wenn das Wasser zu heiß ist oder sie sich einen Kratzer zuzieht, und schon ein kleiner Kratzer heilt lange nicht." },
        {
          ul: [
            "Nur lauwarmes Wasser.",
            "Kurzes Fußbad.",
            "Keine Haut schneiden, keine Klingen.",
            "Sehr sanft feilen.",
          ],
        },
        { img: { src: img("mong-chan-day-doi-mau-khong-nen-lam"), alt: "Nahaufnahme eines Vorfußes auf einem cremefarbenen Handtuch, der Nagel des großen Zehs ist verdickt, trüb und gelblich, anders als die übrigen Nägel", caption: "Ein verdickter, verfärbter Nagel ist ein Zeichen, nicht zu behandeln. Die Nageldesignerin stellt keine Diagnose, sie rät zum Arztbesuch." } },
        { note: "Nageldesignerinnen stellen keine Diagnosen. Geschwüre, Wunden, verdickte oder verfärbte Nägel oder ein eingewachsener Nagel bedeuten: keine Behandlung, sondern der Verweis an eine Ärztin, einen Arzt oder eine Fachkraft für Fußpflege wie eine Podologin. Der Artikel [Kontraindikationen bei der Kosmetikbehandlung](lesson:khi-nao-khong-lam) behandelt diese Fälle ausführlich.", kind: "warn", title: "Wann Sie ablehnen" },
      ],
    },
    {
      id: "hornhaut-ferse",
      title: "Hornhaut an der Ferse: glätten, nicht komplett entfernen",
      blocks: [
        { p: "Hornhaut ist Haut, die sich verdickt, um den Fuß dort zu schützen, wo er viel Druck abbekommt, etwa an Ferse und Fußsohle. Aufgabe der Nageldesignerin ist es, sie weicher und glatter zu machen, nicht, sie ganz abzutragen. Nehmen Sie eine feine Fußfeile und gleiten Sie leicht darüber, so wie es die Anleitung des Werkzeugs vorsieht." },
        { img: { src: img("dua-chan-min-lam-min-vet-chai-o-got"), alt: "Eine Fachkraft mit schwarzen Handschuhen hält mit einer Hand den Fuß einer Kundin und führt mit der anderen eine flache Fußfeile leicht über die Ferse", caption: "Eine feine Fußfeile: Ein paar leichte Züge genügen, damit sich die Haut glatter anfühlt." } },
        { p: "Hornhauthobel und Raspeln verwenden Sie nur, wenn Sie dafür ausgebildet sind und es dort, wo Sie arbeiten, erlaubt ist. Wird zu viel abgetragen, schmerzt der Fuß, wird leicht wund, und die Hornhaut wächst meist dicker nach." },
      ],
    },
    {
      id: "nagellack-oder-gel",
      title: "Normaler Nagellack oder Gellack: der Unterschied",
      blocks: [
        {
          table: {
            head: ["Punkt", "Normaler Nagellack", "Gellack"],
            rows: [
              ["Wie er trocknet", "Lösungsmittel verdunsten an der Luft, keine Lampe nötig", "Braucht eine Lampe"],
              ["Entfernen", "Mit Nagellackentferner, sehr schonend für die Nägel", "Aufwendigeres Ablösen"],
              ["Haltbarkeit", "Weicher; sieht meist ein paar Tage bis etwa eine Woche gut aus", "Hält länger"],
              ["Ganz durchgehärtet", "Oberfläche trocknet schnell, darunter dauert es einige Stunden", "Unter der Lampe ausgehärtet"],
            ],
          },
        },
        { p: "Keines von beiden ist für jede Kundin das Bessere. Helfen Sie jeder Kundin, nach ihrem Bedarf zu wählen. Entscheidet sie sich für Gel, ist die Vorbereitung etwas anders: siehe [Gellack auftragen](lesson:son-gel)." },
      ],
    },
    {
      id: "massage-nachsorge",
      title: "Massage, Pflege und was die Kundin mitnimmt",
      blocks: [
        { p: "Nehmen Sie sich Zeit für Massage und Pflege. In diesem Moment entspannt sich die Kundin am meisten und behält Ihr Studio am längsten in Erinnerung. Lotion hält die Haut weich, Nagelöl verhindert, dass die Haut rund um die Nägel austrocknet und einreißt. Ein technischer Punkt: Wischen Sie Lotion und Öl vor dem Lackieren von der Nagelplatte, sonst hält der Lack nicht." },
        { p: "Ratschläge für die Kundin, bevor sie geht:" },
        {
          ul: [
            "Nagellack braucht einige Stunden, um ganz durchzuhärten: heißes Wasser meiden und nicht sofort geschlossene Schuhe anziehen.",
            "Jeden Tag Nagelöl verwenden und beim Abwaschen und Putzen Handschuhe tragen.",
            "Auch zu Hause die Fußnägel gerade schneiden, ohne in die Ecken zu gehen.",
            "Wächst ein Nagel in die Haut und ist die Stelle rot und schmerzhaft, früh zum Arzt gehen.",
          ],
        },
        { img: { src: img("mong-chan-son-do-sau-buoi-cham-soc"), alt: "Die beiden Füße einer Kundin nebeneinander auf einem cremefarbenen Handtuch, zehn kurze Zehennägel glänzend rot lackiert, daneben die gerade abgenommenen Zehenspreizer" } },
        { p: "Eine richtig gemachte Maniküre und Pediküre ist der Grund, warum Kundinnen jeden Monat wiederkommen. In VaraaAi notieren Sie Wichtiges in der [Kundenkartei](lesson:khach-hang), etwa Diabetes, Allergien oder eine Neigung zu eingewachsenen Nägeln, damit das ganze Team Bescheid weiß und beim nächsten Mal achtsam ist. Für Stammkundinnen, die monatlich kommen, passt auch eine [Treuekarte](lesson:the-khach-quen). Jeden Handgriff vom Entfernen des alten Lacks bis zum Überlack zeigt der Praxisartikel [Maniküre Anleitung mit Pediküre](lesson:cham-soc-mong-co-ban)." },
      ],
    },
  ],
  faq: [
    {
      q: "Sollte man die Nagelhaut schneiden?",
      a: "Den lebenden Hautwall am Nagelansatz nicht, denn er dichtet die Nagelmatrix ab und schützt sie. Schieben Sie ihn sanft zurück und entfernen Sie nur das dünne abgestorbene Häutchen auf der Nagelplatte und trockene, abgehobene Schüppchen. Geschnittene lebende Haut wächst meist dicker und rauer nach, mit mehr Niednägeln, und jeder Schnitt ist ein Einfallstor für Infektionen.",
    },
    {
      q: "Wie schneidet man Fußnägel richtig?",
      a: "Gerade schneiden, die Ecken nur ganz leicht abrunden, nie in die Ecken hineinschneiden und nicht zu kurz. Richtig ist eine Nagelkante auf Höhe der Zehenkuppe. Tief geschnittene Ecken oder zu kurze Nägel wachsen leicht in die Haut ein.",
    },
    {
      q: "Dürfen Menschen mit Diabetes zur Pediküre ins Studio?",
      a: "Die Nageldesignerin muss es vorher wissen und sehr behutsam arbeiten: nur lauwarmes Wasser, kurzes Fußbad, keine Haut schneiden, keine Klingen und sehr sanft feilen. Die Füße können weniger empfindlich sein, und Kratzer heilen langsam. Geschwüre, Wunden, verdickte oder verfärbte Nägel bedeuten keine Behandlung; die Kundin sollte zu einer Ärztin, einem Arzt oder einer Fachkraft für Fußpflege gehen.",
    },
    {
      q: "Wie lange hält normaler Nagellack und wie lange braucht er zum Trocknen?",
      a: "Normaler Nagellack sieht meist ein paar Tage bis etwa eine Woche gut aus. Die Oberfläche trocknet schnell, darunter braucht er aber einige Stunden, um ganz durchzuhärten. In dieser Zeit sollte die Kundin heißes Wasser meiden und nicht sofort geschlossene Schuhe anziehen.",
    },
    {
      q: "Sollte Hornhaut an der Ferse komplett entfernt werden?",
      a: "Nein. Hornhaut ist verdickte Haut, die den Fuß dort schützt, wo er Druck abbekommt. Sie wird mit einer feinen Fußfeile nur weicher und glatter gemacht. Wird zu viel abgetragen, schmerzt der Fuß, wird leicht wund, und die Hornhaut wächst meist dicker nach. Hornhauthobel gehören nur in ausgebildete Hände, und nur dort, wo es erlaubt ist.",
    },
    {
      q: "Wie wird eine Fußwanne für die Pediküre hygienisch aufbereitet?",
      a: "Nach dem Hygieneleitfaden der Stadt Helsinki, dem die Lektion folgt, bekommt die Wanne für jede Kundin eine Einwegeinlage und wird nach jeder Kundin gereinigt und dann desinfiziert. Pediküre-Instrumente werden immer sterilisiert und getrennt aufbewahrt. Die Vorschriften unterscheiden sich von Land zu Land; fragen Sie beim zuständigen Gesundheitsamt nach, was bei Ihnen gilt.",
    },
  ],
  related: ["cham-soc-mong-co-ban", "ve-sinh-dung-cu", "khi-nao-khong-lam", "gel-hieu-dung"],
};

export default article;
